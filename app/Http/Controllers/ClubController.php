<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ClubController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('welcome', [
            'events' => DB::table('events')
                ->where('end_date', '>', now())
                ->orderBy('start_date')
                ->get()
                ->map(fn (object $event): array => [
                    'id' => $event->event_id,
                    'name' => $event->name,
                    'description' => $event->description,
                    'start_date' => Carbon::parse($event->start_date)->toIso8601String(),
                    'end_date' => Carbon::parse($event->end_date)->toIso8601String(),
                    'location' => $event->location,
                ]),
            'plans' => DB::table('plans')
                ->where('is_active', true)
                ->orderBy('price')
                ->get(['plan_id', 'name', 'price']),
        ]);
    }

    public function join(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:members,email'],
        ]);

        DB::table('members')->insert($validated);

        return to_route('home');
    }
}
