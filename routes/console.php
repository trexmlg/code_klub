<?php

use App\Models\User;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('club:admin {email : The email address of an existing account} {--revoke : Remove club admin access}', function () {
    $user = User::where('email', $this->argument('email'))->first();

    if ($user === null) {
        $this->error('No account found for that email address.');

        return 1;
    }

    $user->is_club_admin = ! $this->option('revoke');
    $user->save();
    $this->info($user->is_club_admin ? 'Club admin access granted.' : 'Club admin access revoked.');

    return 0;
})->purpose('Grant or revoke club admin access for an existing account');
