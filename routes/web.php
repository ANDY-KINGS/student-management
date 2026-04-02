<?php

use Illuminate\Support\Facades\Route;

// Catch-all: serve the Vue SPA for any route not handled by the API
Route::get('/{any}', function () {
    return file_get_contents(public_path('index.html'));
})->where('any', '^(?!api).*$');
