<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ClubManagementController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('manage', [
            'members' => DB::table('members')->orderBy('last_name')->get(),
            'plans' => DB::table('plans')->orderBy('name')->get(),
            'events' => DB::table('events')->orderByDesc('start_date')->get(),
            'registrations' => DB::table('event_registrations')
                ->join('events', 'events.event_id', '=', 'event_registrations.event_id')
                ->join('members', 'members.memberid', '=', 'event_registrations.member_id')
                ->orderByDesc('event_registrations.registered_at')
                ->get(['event_registrations.registration_id', 'events.name as event_name', 'members.first_name', 'members.last_name', 'members.email']),
            'subscriptions' => DB::table('subscriptions')
                ->join('members', 'members.memberid', '=', 'subscriptions.member_id')
                ->join('plans', 'plans.plan_id', '=', 'subscriptions.plan_id')
                ->orderByDesc('subscriptions.created_at')
                ->get(['subscriptions.*', 'members.first_name', 'members.last_name', 'plans.name as plan_name']),
            'payments' => DB::table('payments')
                ->join('members', 'members.memberid', '=', 'payments.member_id')
                ->orderByDesc('payments.payment_date')
                ->get(['payments.*', 'members.first_name', 'members.last_name']),
            'timezone' => config('app.timezone'),
        ]);
    }

    public function storePlan(Request $request): RedirectResponse
    {
        $data = $request->validateWithBag('plan', [
            'name' => ['required', 'string', 'max:100'],
            'price' => ['required', 'numeric', 'decimal:0,2', 'min:0', 'max:99999999.99'],
        ]);
        DB::table('plans')->insert($data);

        return to_route('manage.index');
    }

    public function updatePlan(Request $request, int $plan): RedirectResponse
    {
        $data = $request->validateWithBag('planUpdate'.$plan, [
            'is_active' => ['required', 'boolean'],
        ]);
        abort_unless(DB::table('plans')->where('plan_id', $plan)->exists(), 404);
        DB::table('plans')->where('plan_id', $plan)->update($data);

        return to_route('manage.index');
    }

    public function storeEvent(Request $request): RedirectResponse
    {
        $data = $request->validateWithBag('event', [
            'name' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after:start_date'],
            'location' => ['nullable', 'string', 'max:255'],
        ]);
        $data['start_date'] = Carbon::parse($data['start_date'])->toDateTimeString();
        $data['end_date'] = Carbon::parse($data['end_date'])->toDateTimeString();
        DB::table('events')->insert($data);

        return to_route('manage.index');
    }

    public function storeSubscription(Request $request): RedirectResponse
    {
        $data = $request->validateWithBag('subscription', [
            'member_id' => ['required', 'integer', Rule::exists('members', 'memberid')],
            'plan_id' => ['required', 'integer', Rule::exists('plans', 'plan_id')->where('is_active', true)],
            'end_date' => ['required', 'date', 'after:now'],
        ]);
        $data['end_date'] = Carbon::parse($data['end_date'])->toDateTimeString();
        $data['status'] = 'active';
        DB::table('subscriptions')->insert($data);

        return to_route('manage.index');
    }

    public function updateSubscription(Request $request, int $subscription): RedirectResponse
    {
        $data = $request->validateWithBag('subscriptionUpdate'.$subscription, [
            'status' => ['required', Rule::in(['active', 'expired', 'cancelled', 'upgraded'])],
        ]);
        abort_unless(DB::table('subscriptions')->where('subscription_id', $subscription)->exists(), 404);
        DB::table('subscriptions')->where('subscription_id', $subscription)->update($data);

        return to_route('manage.index');
    }

    public function storePayment(Request $request): RedirectResponse
    {
        $data = $request->validateWithBag('payment', [
            'subscription_id' => ['required', 'integer', Rule::exists('subscriptions', 'subscription_id')],
            'amount' => ['required', 'numeric', 'decimal:0,2', 'min:0', 'max:99999999.99'],
            'status' => ['required', Rule::in(['paid', 'pending', 'failed', 'refunded'])],
        ]);
        $data['member_id'] = DB::table('subscriptions')->where('subscription_id', $data['subscription_id'])->value('member_id');
        DB::table('payments')->insert($data);

        return to_route('manage.index');
    }

    public function updatePayment(Request $request, int $payment): RedirectResponse
    {
        $data = $request->validateWithBag('paymentUpdate'.$payment, [
            'status' => ['required', Rule::in(['paid', 'pending', 'failed', 'refunded'])],
        ]);
        abort_unless(DB::table('payments')->where('payment_id', $payment)->exists(), 404);
        DB::table('payments')->where('payment_id', $payment)->update($data);

        return to_route('manage.index');
    }
}
