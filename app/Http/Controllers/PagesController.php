<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PagesController extends Controller
{
    public function saloes()
    {
        return Inertia::render('saloes');
    }

    public function show($id)
    {
        return Inertia::render('salaoDetalhes', [
            'id' => $id,
        ]);
    }

    public function booking($id)
    {
        return Inertia::render('booking', [
            'id' => $id,
        ]);
    }
}
