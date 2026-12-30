<?php
// Copy this file to config.php and fill in real values.
// config.php holds the real SMTP password -- never commit it, never ship it
// in a handoff zip, never paste real values into chat/docs.

return [
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,
    'smtp_user' => 'REPLACE_ME',   // the shared mailbox, same on every site
    'smtp_pass' => 'REPLACE_ME',

    'from_email' => 'REPLACE_ME',  // same shared mailbox as smtp_user
    'from_name'  => 'Website Leads',

    // The ONE value that changes per site: the business owner's real email,
    // confirmed -- never guessed from footer/contact-page text alone.
    'recipients' => ['REPLACE_ME'],

    // Fixed on every site: internal monitoring inbox.
    'bcc' => ['REPLACE_ME'],
    'cc'  => [],

    'honeypot_field' => 'company',
];
