<?php
declare(strict_types=1);

// Generic contact-form backend: PHPMailer over Hostinger SMTP.
//
// name/email/message are the only fields ever hardcoded here. Anything else
// a site's form posts (phone, service, subject, ...) is picked up
// automatically and appended to the email body, labeled by its field name
// -- so adapting this to a new site's form is a matter of editing that
// site's HTML, never this file. See README.md.
//
// Stores nothing locally: a submission exists only in the configured
// inbox(es). No CSV, no database, no log of submitted content.

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;

const REQUIRED_FIELDS = ['name', 'email', 'message'];
const MAX_FIELD_LENGTH = 5000;
const MAX_EXTRA_FIELDS = 15;
const MIN_SUBMIT_SECONDS = 2;

header('Content-Type: application/json');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function respond_error(int $status, string $message): void
{
    respond($status, ['errors' => [['message' => $message]]]);
}

// A single throwable handler guarantees the client always gets JSON back --
// a missing/malformed config.php or any other unexpected failure must never
// surface as a raw PHP error page.
set_exception_handler(function (\Throwable $e): void {
    error_log('email_service/send.php: ' . $e->getMessage());
    respond_error(500, 'Sorry, something went wrong sending your message. Please try again later.');
});

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond_error(405, 'Method not allowed.');
}

// Same-origin check: send.php should only ever be called by this site's own
// form, not scripted directly at from elsewhere.
$origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && $host !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST) ?? '';
    $originPort = parse_url($origin, PHP_URL_PORT);
    $originHostPort = $originPort !== null ? "{$originHost}:{$originPort}" : $originHost;
    // $host (HTTP_HOST) includes the port when it's non-default, so compare
    // like-for-like -- comparing a bare hostname against it rejects every
    // legitimate request on a non-standard port (e.g. local dev on :8000).
    if ($originHostPort !== $host) {
        respond_error(403, 'Request origin not allowed.');
    }
}

$config = require __DIR__ . '/config.php';
foreach (['smtp_host', 'smtp_port', 'smtp_user', 'smtp_pass', 'from_email', 'recipients'] as $key) {
    if (!array_key_exists($key, $config)) {
        throw new \RuntimeException("config.php is missing required key '{$key}'.");
    }
}

$honeypotField = $config['honeypot_field'] ?? 'company';
$honeypot = trim((string) ($_POST[$honeypotField] ?? ''));
if ($honeypot !== '') {
    // Real visitors never fill this hidden field. Pretend success, send nothing.
    respond(200, ['ok' => true]);
}

$submittedAt = (int) ($_POST['ts'] ?? 0);
if ($submittedAt > 0 && (time() - (int) round($submittedAt / 1000)) < MIN_SUBMIT_SECONDS) {
    // Too fast to be a human filling in the form. Pretend success, send nothing.
    respond(200, ['ok' => true]);
}

$fields = [];
foreach ($_POST as $key => $value) {
    if ($key === $honeypotField || $key === 'ts' || !is_string($value)) {
        continue;
    }
    $trimmed = trim($value);
    if ($trimmed === '') {
        continue;
    }
    $fields[$key] = mb_substr($trimmed, 0, MAX_FIELD_LENGTH);
}

foreach (REQUIRED_FIELDS as $field) {
    if (($fields[$field] ?? '') === '') {
        respond_error(422, 'Please fill in your name, email, and message.');
    }
}

$name = $fields['name'];
$email = $fields['email'];
$message = $fields['message'];

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond_error(422, 'Please enter a valid email address.');
}

if (count($fields) - 3 > MAX_EXTRA_FIELDS) {
    respond_error(422, 'Too many fields submitted.');
}

// Everything besides name/email/message, in submitted order, becomes a
// labeled line in the email body -- this is what lets one send.php serve
// every site's form regardless of what extra fields it has.
$extraLines = [];
foreach ($fields as $key => $value) {
    if (in_array($key, REQUIRED_FIELDS, true)) {
        continue;
    }
    $label = ucwords(str_replace(['_', '-'], ' ', $key));
    $extraLines[] = "{$label}: {$value}";
}

$mail = new PHPMailer(true);

$mail->isSMTP();
$mail->Host = $config['smtp_host'];
$mail->Port = $config['smtp_port'];
$mail->SMTPAuth = true;
$mail->Username = $config['smtp_user'];
$mail->Password = $config['smtp_pass'];
$mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;

$mail->setFrom($config['from_email'], $config['from_name'] ?? $config['from_email']);
$mail->addReplyTo($email, $name);

foreach ($config['recipients'] as $recipient) {
    $mail->addAddress($recipient);
}
foreach ($config['bcc'] ?? [] as $bccAddress) {
    $mail->addBCC($bccAddress);
}
foreach ($config['cc'] ?? [] as $ccAddress) {
    $mail->addCC($ccAddress);
}

$mail->Subject = 'New lead from ' . $name;
$body = "Name: {$name}\nEmail: {$email}\n";
if ($extraLines) {
    $body .= implode("\n", $extraLines) . "\n";
}
$body .= "\nMessage:\n{$message}";
$mail->Body = $body;

$mail->send();

respond(200, ['ok' => true]);
