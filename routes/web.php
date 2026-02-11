<?php

use App\Http\Controllers\TaskController;
use App\Http\Controllers\CardController;
use App\Http\Controllers\UploadController;
use App\Http\Controllers\StepController;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {
    
    // --- PUBLIK (SEMUA BISA AKSES) ---
    // Dashboard untuk Admin ke DashboardController, Karyawan ke TaskController
    Route::get('/dashboard', function () {
        if (Auth::user()->role === 'admin') {
            return app(App\Http\Controllers\DashboardController::class)->index(request());
        }
        return app(App\Http\Controllers\TaskController::class)->index();
    })->name('dashboard');

    Route::get('/search', [App\Http\Controllers\SearchController::class, 'index'])->name('search.index');

    Route::get('/tasks/{task}', [TaskController::class, 'show'])->name('tasks.show');
    Route::get('/employee/completed-activities', [TaskController::class, 'completed'])->name('employee.completed');
    
    // --- JALUR KARYAWAN & UMUM (WAJIB DI LUAR ADMIN) ---
    // Agar Karyawan bisa upload file dan simpan link tanpa kena 403
    Route::post('/cards', [CardController::class, 'store'])->name('cards.store');
    Route::put('/cards/{card}', [CardController::class, 'update'])->name('cards.update'); 
    Route::put('/cards/{card}/move', [CardController::class, 'move'])->name('cards.move');
    Route::post('/cards/{card}/submit', [CardController::class, 'submit'])->name('cards.submit');
    Route::post('/cards/{card}/unsubmit', [CardController::class, 'unsubmit'])->name('cards.unsubmit');
    Route::post('/card-uploads', [UploadController::class, 'store'])->name('uploads.store');

    // --- AREA KHUSUS ADMIN ---
    Route::middleware(['role:admin'])->group(function () {
        // Project Management
        Route::resource('projects', App\Http\Controllers\ProjectController::class);
        
        // Legacy (Keep if needed, or remove)
        Route::post('/tasks', [TaskController::class, 'store'])->name('tasks.store');
        
        // Users
        Route::get('/team', [App\Http\Controllers\UserController::class, 'index'])->name('team.index');
        Route::post('/users', [App\Http\Controllers\UserController::class, 'store'])->name('users.store');
        Route::put('/users/{user}', [App\Http\Controllers\UserController::class, 'update'])->name('users.update');
        Route::delete('/users/{user}', [App\Http\Controllers\UserController::class, 'destroy'])->name('users.destroy');

        // Card Management (Hanya Admin yg boleh Hapus/ACC)
        Route::delete('/cards/{card}', [CardController::class, 'destroy'])->name('cards.destroy');
        Route::post('/cards/{card}/approve', [CardController::class, 'approve'])->name('cards.approve');
        Route::post('/cards/{card}/reject', [CardController::class, 'reject'])->name('cards.reject');
        Route::put('/cards/{card}/planning', [CardController::class, 'updatePlanning'])->name('cards.planning');

        // Steps
        Route::post('/steps', [StepController::class, 'store'])->name('steps.store');
        Route::put('/steps/{step}', [StepController::class, 'update'])->name('steps.update');
        Route::delete('/steps/{step}', [StepController::class, 'destroy'])->name('steps.destroy');

        // Backup
        Route::post('/backup', [TaskController::class, 'triggerBackup'])->name('backup.run');
        Route::get('/backup/status', [TaskController::class, 'checkBackupStatus'])->name('backup.status');

        // Project Status
        Route::post('/tasks/{task}/status', [TaskController::class, 'toggleStatus'])->name('tasks.status');
    
        // Project Files (Schedule)
        Route::post('/project-files', [\App\Http\Controllers\ProjectFileController::class, 'store'])->name('project-files.store');
        Route::delete('/project-files/{projectFile}', [\App\Http\Controllers\ProjectFileController::class, 'destroy'])->name('project-files.destroy');

        // Performance Dashboard
        Route::get('/performance', [\App\Http\Controllers\PerformanceController::class, 'index'])->name('performance.index');
        Route::get('/performance/export', [\App\Http\Controllers\PerformanceController::class, 'export'])->name('performance.export');

    // File Gallery
    Route::get('/files', [\App\Http\Controllers\Admin\FileController::class, 'index'])->name('admin.files.index');
    Route::post('/files/bulk-action', [\App\Http\Controllers\Admin\FileController::class, 'bulkAction'])->name('admin.files.bulk-action');
    });

    // --- PROFILE USER (SEMUA USER) ---
    Route::get('/profile', [App\Http\Controllers\ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [App\Http\Controllers\ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [App\Http\Controllers\ProfileController::class, 'destroy'])->name('profile.destroy');
});

    // Notifications
    Route::get('/notifications', [\App\Http\Controllers\NotificationController::class, 'index'])->name('notifications.index');
    Route::post('/notifications/{id}/read', [\App\Http\Controllers\NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::post('/notifications/read-all', [\App\Http\Controllers\NotificationController::class, 'markAllRead'])->name('notifications.readAll');

require __DIR__.'/auth.php';