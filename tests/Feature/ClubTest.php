<?php

use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;

test('the club page shows active plans and upcoming events', function () {
    DB::table('plans')->insert([
        ['name' => 'Community', 'price' => 10, 'is_active' => true],
        ['name' => 'Old plan', 'price' => 5, 'is_active' => false],
    ]);
    DB::table('events')->insert([
        ['name' => 'Build night', 'start_date' => now()->addDay(), 'end_date' => now()->addDays(2)],
        ['name' => 'Past meetup', 'start_date' => now()->subDays(2), 'end_date' => now()->subDay()],
    ]);

    $this->get(route('home'))->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('welcome')
        ->has('plans', 1)
        ->where('plans.0.name', 'Community')
        ->has('events', 1)
        ->where('events.0.name', 'Build night'));
});

test('a visitor can join the club', function () {
    $this->post(route('club.join'), [
        'first_name' => 'Ada',
        'last_name' => 'Lovelace',
        'email' => 'ada@example.com',
    ])->assertRedirect(route('home'))->assertSessionHasNoErrors();

    $this->assertDatabaseHas('members', [
        'first_name' => 'Ada',
        'last_name' => 'Lovelace',
        'email' => 'ada@example.com',
    ]);
});

test('joining requires valid details and a unique email address', function () {
    DB::table('members')->insert([
        'first_name' => 'Ada',
        'last_name' => 'Lovelace',
        'email' => 'ada@example.com',
    ]);

    $this->post(route('club.join'), [
        'first_name' => '',
        'last_name' => '',
        'email' => 'ada@example.com',
    ])->assertSessionHasErrors(['first_name', 'last_name', 'email']);

    $this->post(route('club.join'), [
        'first_name' => 'Grace',
        'last_name' => 'Hopper',
        'email' => 'not-an-email',
    ])->assertSessionHasErrors('email');

    expect(DB::table('members')->count())->toBe(1);
});

test('events must end after they start', function () {
    DB::table('events')->insert([
        'name' => 'Invalid event',
        'start_date' => now()->addDay(),
        'end_date' => now(),
    ]);
})->throws(QueryException::class);

test('an event cannot have duplicate registrations for the same member', function () {
    $memberId = DB::table('members')->insertGetId([
        'first_name' => 'Ada',
        'last_name' => 'Lovelace',
        'email' => 'ada@example.com',
    ], 'memberid');
    $eventId = DB::table('events')->insertGetId([
        'name' => 'Build night',
        'start_date' => now()->addDay(),
        'end_date' => now()->addDays(2),
    ], 'event_id');
    $registration = ['event_id' => $eventId, 'member_id' => $memberId];

    DB::table('event_registrations')->insert($registration);
    DB::table('event_registrations')->insert($registration);
})->throws(QueryException::class);
