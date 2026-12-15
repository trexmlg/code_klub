<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class EventRegistrationController extends Controller
{
    public function store(Request $request, int $event): RedirectResponse
    {
        $clubEvent = DB::table('events')->where('event_id', $event)->first();
        abort_if($clubEvent === null, 404);

        if (now()->greaterThanOrEqualTo($clubEvent->end_date)) {
            throw ValidationException::withMessages(['event' => 'Registration for this event has closed.'])->errorBag('eventRegistration'.$event);
        }

        $member = DB::table('members')->where('email', $request->user()->email)->first();

        if ($member === null) {
            throw ValidationException::withMessages(['event' => 'Join the club using your account email before registering for an event.'])->errorBag('eventRegistration'.$event);
        }

        $inserted = DB::table('event_registrations')->insertOrIgnore(['event_id' => $event, 'member_id' => $member->memberid]);

        if ($inserted === 0) {
            throw ValidationException::withMessages(['event' => 'You are already registered for this event.'])->errorBag('eventRegistration'.$event);
        }

        return to_route('home');
    }
}
