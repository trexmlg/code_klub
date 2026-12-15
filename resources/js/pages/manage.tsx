import { Form, Head } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { index } from '@/routes/manage';
import { store as storeEvent } from '@/routes/manage/events';
import {
    store as storePayment,
    update as updatePayment,
} from '@/routes/manage/payments';
import {
    store as storePlan,
    update as updatePlan,
} from '@/routes/manage/plans';
import {
    store as storeSubscription,
    update as updateSubscription,
} from '@/routes/manage/subscriptions';

type Member = {
    memberid: number;
    first_name: string;
    last_name: string;
    email: string;
};
type Plan = {
    plan_id: number;
    name: string;
    price: string | number;
    is_active: boolean | number;
};
type Event = {
    event_id: number;
    name: string;
    start_date: string;
    end_date: string;
    location: string | null;
};
type Subscription = {
    subscription_id: number;
    first_name: string;
    last_name: string;
    plan_name: string;
    end_date: string;
    status: string;
};
type Payment = {
    payment_id: number;
    subscription_id: number;
    first_name: string;
    last_name: string;
    amount: string | number;
    status: string;
};
type Registration = {
    registration_id: number;
    event_name: string;
    first_name: string;
    last_name: string;
    email: string;
};

const fieldClass =
    'w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground';
const buttonClass =
    'rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50';

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="space-y-4 rounded-xl border bg-card p-5 text-card-foreground">
            <h2 className="text-xl font-semibold">{title}</h2>
            {children}
        </section>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
            {label}
            {children}
            {error && (
                <span
                    role="alert"
                    className="text-xs text-red-600 dark:text-red-400"
                >
                    {error}
                </span>
            )}
        </label>
    );
}

function StatusUpdate({
    action,
    status,
    choices,
    bag,
}: {
    action: { action: string; method: 'post' };
    status: string;
    choices: string[];
    bag: string;
}) {
    return (
        <Form
            {...action}
            errorBag={bag}
            className="flex flex-wrap items-center gap-2"
        >
            {({ errors, processing }) => (
                <>
                    <select
                        name="status"
                        defaultValue={status}
                        aria-label="Status"
                        className={fieldClass}
                    >
                        {choices.map((choice) => (
                            <option key={choice} value={choice}>
                                {choice}
                            </option>
                        ))}
                    </select>
                    <button disabled={processing} className={buttonClass}>
                        Update
                    </button>
                    {errors.status && (
                        <span role="alert" className="text-sm text-red-600">
                            {errors.status}
                        </span>
                    )}
                </>
            )}
        </Form>
    );
}

export default function Manage({
    members,
    plans,
    events,
    registrations,
    subscriptions,
    payments,
    timezone,
}: {
    members: Member[];
    plans: Plan[];
    events: Event[];
    registrations: Registration[];
    subscriptions: Subscription[];
    payments: Payment[];
    timezone: string;
}) {
    return (
        <>
            <Head title="Manage club" />
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
                <div>
                    <h1 className="text-3xl font-semibold">Manage the club</h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage members, events, subscriptions and manual payment
                        records. Dates entered below use {timezone}.
                    </p>
                </div>
                <Section title={`Members (${members.length})`}>
                    {members.length ? (
                        <ul className="divide-y">
                            {members.map((member) => (
                                <li
                                    key={member.memberid}
                                    className="py-2 text-sm"
                                >
                                    {member.first_name} {member.last_name}{' '}
                                    <span className="text-muted-foreground">
                                        — {member.email}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No members yet. People can join from the homepage.
                        </p>
                    )}
                </Section>
                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <Section title="Membership plans">
                        <Form
                            {...storePlan.form()}
                            errorBag="plan"
                            resetOnSuccess
                            className="grid gap-3"
                        >
                            {({ errors, processing, wasSuccessful }) => (
                                <>
                                    <Field
                                        label="Plan name"
                                        error={errors.name}
                                    >
                                        <input
                                            className={fieldClass}
                                            name="name"
                                            required
                                            maxLength={100}
                                        />
                                    </Field>
                                    <Field label="Price" error={errors.price}>
                                        <input
                                            className={fieldClass}
                                            name="price"
                                            type="number"
                                            min="0"
                                            max="99999999.99"
                                            step="0.01"
                                            required
                                        />
                                    </Field>
                                    <button
                                        disabled={processing}
                                        className={buttonClass}
                                    >
                                        Add plan
                                    </button>
                                    {wasSuccessful && (
                                        <p role="status" className="text-sm">
                                            Plan added.
                                        </p>
                                    )}
                                </>
                            )}
                        </Form>
                        <ul className="divide-y">
                            {plans.map((plan) => (
                                <li
                                    key={plan.plan_id}
                                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                                >
                                    <span>
                                        {plan.name} —{' '}
                                        {Number(plan.price).toFixed(2)} (
                                        {plan.is_active ? 'active' : 'inactive'}
                                        )
                                    </span>
                                    <Form
                                        {...updatePlan.form(plan.plan_id)}
                                        errorBag={`planUpdate${plan.plan_id}`}
                                    >
                                        {({ processing }) => (
                                            <>
                                                <input
                                                    type="hidden"
                                                    name="is_active"
                                                    value={
                                                        plan.is_active
                                                            ? '0'
                                                            : '1'
                                                    }
                                                />
                                                <button
                                                    disabled={processing}
                                                    className={buttonClass}
                                                >
                                                    {plan.is_active
                                                        ? 'Deactivate'
                                                        : 'Activate'}
                                                </button>
                                            </>
                                        )}
                                    </Form>
                                </li>
                            ))}
                        </ul>
                    </Section>
                    <Section title="Events">
                        <Form
                            {...storeEvent.form()}
                            errorBag="event"
                            resetOnSuccess
                            className="grid gap-3"
                        >
                            {({ errors, processing, wasSuccessful }) => (
                                <>
                                    <Field
                                        label="Event name"
                                        error={errors.name}
                                    >
                                        <input
                                            className={fieldClass}
                                            name="name"
                                            required
                                            maxLength={100}
                                        />
                                    </Field>
                                    <Field
                                        label="Description"
                                        error={errors.description}
                                    >
                                        <textarea
                                            className={fieldClass}
                                            name="description"
                                            rows={2}
                                        />
                                    </Field>
                                    <Field
                                        label="Start"
                                        error={errors.start_date}
                                    >
                                        <input
                                            className={fieldClass}
                                            type="datetime-local"
                                            name="start_date"
                                            required
                                        />
                                    </Field>
                                    <Field label="End" error={errors.end_date}>
                                        <input
                                            className={fieldClass}
                                            type="datetime-local"
                                            name="end_date"
                                            required
                                        />
                                    </Field>
                                    <Field
                                        label="Location"
                                        error={errors.location}
                                    >
                                        <input
                                            className={fieldClass}
                                            name="location"
                                            maxLength={255}
                                        />
                                    </Field>
                                    <button
                                        disabled={processing}
                                        className={buttonClass}
                                    >
                                        Add event
                                    </button>
                                    {wasSuccessful && (
                                        <p role="status" className="text-sm">
                                            Event added.
                                        </p>
                                    )}
                                </>
                            )}
                        </Form>
                        <ul className="divide-y">
                            {events.map((event) => (
                                <li
                                    key={event.event_id}
                                    className="py-2 text-sm"
                                >
                                    <strong>{event.name}</strong>
                                    <br />
                                    <span className="text-muted-foreground">
                                        {event.start_date} – {event.end_date}
                                        {event.location
                                            ? ` · ${event.location}`
                                            : ''}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Section>
                    <Section title="Subscriptions">
                        <Form
                            {...storeSubscription.form()}
                            errorBag="subscription"
                            resetOnSuccess
                            className="grid gap-3"
                        >
                            {({ errors, processing, wasSuccessful }) => (
                                <>
                                    <Field
                                        label="Member"
                                        error={errors.member_id}
                                    >
                                        <select
                                            name="member_id"
                                            className={fieldClass}
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a member
                                            </option>
                                            {members.map((member) => (
                                                <option
                                                    key={member.memberid}
                                                    value={member.memberid}
                                                >
                                                    {member.first_name}{' '}
                                                    {member.last_name} (
                                                    {member.email})
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field
                                        label="Active plan"
                                        error={errors.plan_id}
                                    >
                                        <select
                                            name="plan_id"
                                            className={fieldClass}
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a plan
                                            </option>
                                            {plans
                                                .filter(
                                                    (plan) => plan.is_active,
                                                )
                                                .map((plan) => (
                                                    <option
                                                        key={plan.plan_id}
                                                        value={plan.plan_id}
                                                    >
                                                        {plan.name}
                                                    </option>
                                                ))}
                                        </select>
                                    </Field>
                                    <Field
                                        label="End date"
                                        error={errors.end_date}
                                    >
                                        <input
                                            className={fieldClass}
                                            type="datetime-local"
                                            name="end_date"
                                            required
                                        />
                                    </Field>
                                    <button
                                        disabled={processing}
                                        className={buttonClass}
                                    >
                                        Add subscription
                                    </button>
                                    {wasSuccessful && (
                                        <p role="status" className="text-sm">
                                            Subscription added.
                                        </p>
                                    )}
                                </>
                            )}
                        </Form>
                        <ul className="divide-y">
                            {subscriptions.map((subscription) => (
                                <li
                                    key={subscription.subscription_id}
                                    className="space-y-2 py-3 text-sm"
                                >
                                    <p>
                                        {subscription.first_name}{' '}
                                        {subscription.last_name} —{' '}
                                        {subscription.plan_name} (ends{' '}
                                        {subscription.end_date})
                                    </p>
                                    <StatusUpdate
                                        action={updateSubscription.form(
                                            subscription.subscription_id,
                                        )}
                                        status={subscription.status}
                                        choices={[
                                            'active',
                                            'expired',
                                            'cancelled',
                                            'upgraded',
                                        ]}
                                        bag={`subscriptionUpdate${subscription.subscription_id}`}
                                    />
                                </li>
                            ))}
                        </ul>
                    </Section>
                    <Section title="Payment records">
                        <p className="text-sm text-muted-foreground">
                            Record payments made elsewhere. This does not charge
                            a card or process a refund.
                        </p>
                        <Form
                            {...storePayment.form()}
                            errorBag="payment"
                            resetOnSuccess
                            className="grid gap-3"
                        >
                            {({ errors, processing, wasSuccessful }) => (
                                <>
                                    <Field
                                        label="Subscription"
                                        error={errors.subscription_id}
                                    >
                                        <select
                                            name="subscription_id"
                                            className={fieldClass}
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a subscription
                                            </option>
                                            {subscriptions.map(
                                                (subscription) => (
                                                    <option
                                                        key={
                                                            subscription.subscription_id
                                                        }
                                                        value={
                                                            subscription.subscription_id
                                                        }
                                                    >
                                                        #
                                                        {
                                                            subscription.subscription_id
                                                        }{' '}
                                                        —{' '}
                                                        {
                                                            subscription.first_name
                                                        }{' '}
                                                        {subscription.last_name}
                                                        ,{' '}
                                                        {subscription.plan_name}
                                                    </option>
                                                ),
                                            )}
                                        </select>
                                    </Field>
                                    <Field label="Amount" error={errors.amount}>
                                        <input
                                            className={fieldClass}
                                            name="amount"
                                            type="number"
                                            min="0"
                                            max="99999999.99"
                                            step="0.01"
                                            required
                                        />
                                    </Field>
                                    <Field label="Status" error={errors.status}>
                                        <select
                                            className={fieldClass}
                                            name="status"
                                            defaultValue="pending"
                                        >
                                            {[
                                                'paid',
                                                'pending',
                                                'failed',
                                                'refunded',
                                            ].map((status) => (
                                                <option
                                                    key={status}
                                                    value={status}
                                                >
                                                    {status}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <button
                                        disabled={processing}
                                        className={buttonClass}
                                    >
                                        Record payment
                                    </button>
                                    {wasSuccessful && (
                                        <p role="status" className="text-sm">
                                            Payment recorded.
                                        </p>
                                    )}
                                </>
                            )}
                        </Form>
                        <ul className="divide-y">
                            {payments.map((payment) => (
                                <li
                                    key={payment.payment_id}
                                    className="space-y-2 py-3 text-sm"
                                >
                                    <p>
                                        {payment.first_name} {payment.last_name}{' '}
                                        — {Number(payment.amount).toFixed(2)}{' '}
                                        (subscription #{payment.subscription_id}
                                        )
                                    </p>
                                    <StatusUpdate
                                        action={updatePayment.form(
                                            payment.payment_id,
                                        )}
                                        status={payment.status}
                                        choices={[
                                            'paid',
                                            'pending',
                                            'failed',
                                            'refunded',
                                        ]}
                                        bag={`paymentUpdate${payment.payment_id}`}
                                    />
                                </li>
                            ))}
                        </ul>
                    </Section>
                </div>
                <Section title="Event registrations">
                    {registrations.length ? (
                        <ul className="divide-y">
                            {registrations.map((registration) => (
                                <li
                                    key={registration.registration_id}
                                    className="py-2 text-sm"
                                >
                                    {registration.event_name} —{' '}
                                    {registration.first_name}{' '}
                                    {registration.last_name} (
                                    {registration.email})
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No registrations yet.
                        </p>
                    )}
                </Section>
            </div>
        </>
    );
}

Manage.layout = {
    breadcrumbs: [{ title: 'Manage club', href: index() }],
};
