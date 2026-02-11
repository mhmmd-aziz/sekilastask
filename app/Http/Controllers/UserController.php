<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        // Ambil semua user (Admin + Karyawan) beserta history tugasnya
        $employees = User::with(['cards.step'])->latest()->get();

        return Inertia::render('Admin/Team', [
            'employees' => $employees
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'role' => 'required|in:admin,employee' // Validasi Role
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role // Gunakan input role
        ]);

        return redirect()->back()->with('success', 'User berhasil ditambahkan!');
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'password' => 'nullable|min:6',
            'role' => 'required|in:admin,employee' // Validasi Role
        ]);

        if ($request->password) {
            $data['password'] = Hash::make($request->password);
        } else {
            unset($data['password']);
        }

        $user->update($data);
        return redirect()->back()->with('success', 'Data user diperbarui!');
    }

    public function destroy(User $user)
    {
        // Lepas user dari semua kartu yg dia pegang sebelum dihapus
        $user->cards()->update(['assignee_id' => null]);
        
        $user->delete();
        return redirect()->back()->with('success', 'User berhasil dihapus.');
    }
}