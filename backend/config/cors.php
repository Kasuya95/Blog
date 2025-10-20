<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173','https://2495792ac975.ngrok-free.app'],
    'allowed_headers' => ['*'],
    'supports_credentials' => true,
];


