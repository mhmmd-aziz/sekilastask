<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        // Jika user belum login atau rolenya tidak sesuai
        if (! $request->user() || $request->user()->role !== $role) {
            // Tendang balik atau kasih 403 Forbidden
            abort(403, 'AKSES DITOLAK: Anda bukan ' . ucfirst($role));
        }

        return $next($request);
    }
}