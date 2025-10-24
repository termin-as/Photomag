<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Middleware\IsAdmin;

Route::get('/', function () {
    return Inertia::render('index');
})->name('indexPage');

Route::get('/catalog', function () {
    return Inertia::render('main');
})->name('main');
Route::get('/api/products', [ProductController::class,'getProducts'])->name('getProducts');
Route::get('/api/brands', [ProductController::class,'getBrands'])->name('getBrands');
Route::post('/check-rule', [AdminController::class, 'checkRule'])->name('checkRule');
Route::post('/send-mail', [ProductController::class, 'sendMessage']);

Route::middleware(IsAdmin::class)->group(function () {
    Route::get('admin', function () {
        return Inertia::render('admin');
    })->name('admin');
    Route::delete('api/products/{id}', [ProductController::class, 'delete']);
    Route::put('api/products/{id}', [ProductController::class, 'update']);
    Route::post('/admin/products', [AdminController::class, 'createProduct']);
    Route::post('/admin/brands', [AdminController::class, 'createBrand']);
});

// require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
