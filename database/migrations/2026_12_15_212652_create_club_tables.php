<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $driver = DB::getDriverName();
        $eventId = match ($driver) {
            'sqlite' => 'INTEGER PRIMARY KEY AUTOINCREMENT',
            'pgsql' => 'SERIAL PRIMARY KEY',
            default => throw new RuntimeException("Unsupported database driver for club tables: {$driver}"),
        };

        Schema::create('members', function (Blueprint $table) {
            $table->increments('memberid');
            $table->string('first_name', 100);
            $table->string('last_name', 100);
            $table->string('email', 255)->unique();
            $table->timestampTz('created_at')->useCurrent();
        });

        Schema::create('plans', function (Blueprint $table) {
            $table->increments('plan_id');
            $table->string('name', 100);
            $table->decimal('price', 10, 2);
            $table->boolean('is_active')->default(true);
        });

        Schema::create('subscriptions', function (Blueprint $table) {
            $table->increments('subscription_id');
            $table->unsignedInteger('member_id');
            $table->unsignedInteger('plan_id');
            $table->timestampTz('start_date')->useCurrent();
            $table->timestampTz('end_date');
            $table->enum('status', ['active', 'expired', 'cancelled', 'upgraded']);
            $table->timestampTz('created_at')->useCurrent();
            $table->foreign('member_id')->references('memberid')->on('members');
            $table->foreign('plan_id')->references('plan_id')->on('plans');
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->increments('payment_id');
            $table->unsignedInteger('subscription_id');
            $table->unsignedInteger('member_id');
            $table->decimal('amount', 10, 2);
            $table->timestampTz('payment_date')->useCurrent();
            $table->enum('status', ['paid', 'pending', 'failed', 'refunded']);
            $table->foreign('subscription_id')->references('subscription_id')->on('subscriptions');
            $table->foreign('member_id')->references('memberid')->on('members');
        });

        $timestamp = $driver === 'pgsql' ? 'TIMESTAMPTZ' : 'DATETIME';
        DB::statement("CREATE TABLE events (
            event_id {$eventId},
            name VARCHAR(100) NOT NULL,
            description TEXT,
            start_date {$timestamp} NOT NULL,
            end_date {$timestamp} NOT NULL,
            location VARCHAR(255),
            CHECK (end_date > start_date)
        )");

        Schema::create('event_registrations', function (Blueprint $table) {
            $table->increments('registration_id');
            $table->unsignedInteger('event_id');
            $table->unsignedInteger('member_id');
            $table->timestampTz('registered_at')->useCurrent();
            $table->foreign('event_id')->references('event_id')->on('events');
            $table->foreign('member_id')->references('memberid')->on('members');
            $table->unique(['event_id', 'member_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('event_registrations');
        Schema::dropIfExists('events');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('subscriptions');
        Schema::dropIfExists('plans');
        Schema::dropIfExists('members');
    }
};
