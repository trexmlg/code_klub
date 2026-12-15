<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;

test('a verified member can register once for an event', function () {
    $user = User::factory()->create(['email' => 'ada@example.com']);
    $memberId = DB::table('members')->insertGetId(['first_name' => 'Ada', 'last_name' => 'Lovelace', 'email' => $user->email], 'memberid');
    $eventId = DB::table('events')->insertGetId(['name' => 'Build night', 'start_date' => now()->addDay(), 'end_date' => now()->addDays(2)], 'event_id');

    $this->actingAs($user)->post(route('events.register', $eventId))->assertRedirect(route('home'))->assertSessionHasNoErrors();
    $this->assertDatabaseHas('event_registrations', ['event_id' => $eventId, 'member_id' => $memberId]);
    $this->post(route('events.register', $eventId))->assertSessionHasErrorsIn('eventRegistration'.$eventId, 'event');
    $this->assertDatabaseCount('event_registrations', 1);
});

test('registration requires authentication verification and a matching club member', function () {
    $eventId = DB::table('events')->insertGetId(['name' => 'Build night', 'start_date' => now()->addDay(), 'end_date' => now()->addDays(2)], 'event_id');

    $this->post(route('events.register', $eventId))->assertRedirect(route('login'));
    $this->actingAs(User::factory()->unverified()->create())->post(route('events.register', $eventId))->assertRedirect(route('verification.notice'));
    $this->actingAs(User::factory()->create())->post(route('events.register', $eventId))->assertSessionHasErrorsIn('eventRegistration'.$eventId, 'event');
    $this->assertDatabaseCount('event_registrations', 0);
});

test('registration for a finished event is rejected', function () {
    $user = User::factory()->create(['email' => 'ada@example.com']);
    DB::table('members')->insert(['first_name' => 'Ada', 'last_name' => 'Lovelace', 'email' => $user->email]);
    $eventId = DB::table('events')->insertGetId(['name' => 'Past event', 'start_date' => now()->subDays(2), 'end_date' => now()->subDay()], 'event_id');

    $this->actingAs($user)->post(route('events.register', $eventId))->assertSessionHasErrorsIn('eventRegistration'.$eventId, 'event');
    $this->assertDatabaseCount('event_registrations', 0);
});
