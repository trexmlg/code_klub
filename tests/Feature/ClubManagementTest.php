<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;

test('only verified club admins can access management and change records', function () {
    $this->get(route('manage.index'))->assertRedirect(route('login'));
    $member = User::factory()->create();
    $this->actingAs($member)->get(route('manage.index'))->assertForbidden();
    $this->actingAs($member)->post(route('manage.plans.store'), ['name' => 'Test', 'price' => '10.00'])->assertForbidden();
    $unverifiedAdmin = User::factory()->unverified()->create(['is_club_admin' => true]);
    $this->actingAs($unverifiedAdmin)->get(route('manage.index'))->assertRedirect(route('verification.notice'));
    $admin = User::factory()->create(['is_club_admin' => true]);
    $this->actingAs($admin)->get(route('manage.index'))->assertOk();
    $this->assertDatabaseCount('plans', 0);
});

test('an admin can create plans and events and change plan availability', function () {
    $admin = User::factory()->create(['is_club_admin' => true]);
    $this->actingAs($admin);

    $this->post(route('manage.plans.store'), ['name' => 'Community', 'price' => '12.50'])->assertRedirect(route('manage.index'))->assertSessionHasNoErrors();
    $plan = DB::table('plans')->first();
    $this->patch(route('manage.plans.update', $plan->plan_id), ['is_active' => '0'])->assertRedirect();
    $this->assertDatabaseHas('plans', ['plan_id' => $plan->plan_id, 'is_active' => false]);

    $this->post(route('manage.events.store'), [
        'name' => 'Build night',
        'start_date' => '2030-01-10T18:00',
        'end_date' => '2030-01-10T20:00',
        'location' => 'Club room',
    ])->assertRedirect()->assertSessionHasNoErrors();
    $this->assertDatabaseHas('events', ['name' => 'Build night', 'start_date' => '2030-01-10 18:00:00']);
});

test('invalid plans and events are rejected', function () {
    $this->actingAs(User::factory()->create(['is_club_admin' => true]));

    $this->post(route('manage.plans.store'), ['name' => 'Plan', 'price' => '-1'])->assertSessionHasErrorsIn('plan', 'price');
    $this->post(route('manage.events.store'), [
        'name' => 'Backwards event',
        'start_date' => '2030-01-10T20:00',
        'end_date' => '2030-01-10T18:00',
    ])->assertSessionHasErrorsIn('event', 'end_date');
    $this->assertDatabaseCount('plans', 0);
    $this->assertDatabaseCount('events', 0);
});

test('an admin can record a subscription and a manual payment for its member', function () {
    $this->actingAs(User::factory()->create(['is_club_admin' => true]));
    $memberId = DB::table('members')->insertGetId(['first_name' => 'Ada', 'last_name' => 'Lovelace', 'email' => 'ada@example.com'], 'memberid');
    $otherId = DB::table('members')->insertGetId(['first_name' => 'Grace', 'last_name' => 'Hopper', 'email' => 'grace@example.com'], 'memberid');
    $planId = DB::table('plans')->insertGetId(['name' => 'Community', 'price' => 12], 'plan_id');

    $this->post(route('manage.subscriptions.store'), ['member_id' => $memberId, 'plan_id' => $planId, 'end_date' => now()->addMonth()->format('Y-m-d\TH:i')])->assertRedirect()->assertSessionHasNoErrors();
    $subscription = DB::table('subscriptions')->first();
    $this->assertDatabaseHas('subscriptions', ['subscription_id' => $subscription->subscription_id, 'member_id' => $memberId, 'status' => 'active']);
    $this->post(route('manage.payments.store'), ['subscription_id' => $subscription->subscription_id, 'member_id' => $otherId, 'amount' => '12.00', 'status' => 'pending'])->assertRedirect()->assertSessionHasNoErrors();
    $payment = DB::table('payments')->first();
    $this->assertDatabaseHas('payments', ['payment_id' => $payment->payment_id, 'member_id' => $memberId, 'amount' => 12, 'status' => 'pending']);
    $this->patch(route('manage.payments.update', $payment->payment_id), ['status' => 'paid'])->assertRedirect();
    $this->patch(route('manage.subscriptions.update', $subscription->subscription_id), ['status' => 'cancelled'])->assertRedirect();
    $this->assertDatabaseHas('payments', ['payment_id' => $payment->payment_id, 'status' => 'paid']);
    $this->assertDatabaseHas('subscriptions', ['subscription_id' => $subscription->subscription_id, 'status' => 'cancelled']);
});

test('inactive plans and invalid payment statuses are rejected', function () {
    $this->actingAs(User::factory()->create(['is_club_admin' => true]));
    $memberId = DB::table('members')->insertGetId(['first_name' => 'Ada', 'last_name' => 'Lovelace', 'email' => 'ada@example.com'], 'memberid');
    $planId = DB::table('plans')->insertGetId(['name' => 'Old', 'price' => 10, 'is_active' => false], 'plan_id');

    $this->post(route('manage.subscriptions.store'), ['member_id' => $memberId, 'plan_id' => $planId, 'end_date' => now()->addMonth()->format('Y-m-d\TH:i')])->assertSessionHasErrorsIn('subscription', 'plan_id');
    $this->post(route('manage.payments.store'), ['subscription_id' => 999, 'amount' => '10', 'status' => 'unknown'])->assertSessionHasErrorsIn('payment', ['subscription_id', 'status']);
    $this->assertDatabaseCount('subscriptions', 0);
    $this->assertDatabaseCount('payments', 0);
});

test('admin access can only be granted to an existing account from the command line', function () {
    $user = User::factory()->create();

    $this->artisan('club:admin', ['email' => $user->email])->assertExitCode(0);
    expect($user->fresh()->is_club_admin)->toBeTrue();
    $this->artisan('club:admin', ['email' => $user->email, '--revoke' => true])->assertExitCode(0);
    expect($user->fresh()->is_club_admin)->toBeFalse();
    $this->artisan('club:admin', ['email' => 'missing@example.com'])->assertExitCode(1);
});
