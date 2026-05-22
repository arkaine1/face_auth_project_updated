<?php
// config/cors.php  — already exists in Laravel, just update these values:
return [
    'paths'         => ['api/*'],
    'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:5173')],
    'allowed_methods' => ['*'],
    'allowed_headers' => ['*'],
];
