import { Form, Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowDownRight,
    ArrowRight,
    Braces,
    CalendarDays,
    Code2,
    MapPin,
    Sparkles,
    Terminal,
    UsersRound,
} from 'lucide-react';
import { join } from '@/routes/club';
import { register as registerForEvent } from '@/routes/events';
import { dashboard, login } from '@/routes';

type ClubEvent = {
    id: number;
    name: string;
    description: string | null;
    start_date: string;
    end_date: string;
    location: string | null;
};

type Plan = {
    plan_id: number;
    name: string;
    price: number | string;
};

export default function Welcome({
    events,
    plans,
}: {
    events: ClubEvent[];
    plans: Plan[];
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Programmers Klub">
                <meta
                    name="description"
                    content="A club for curious minds who love building things with code."
                />
            </Head>
            <div className="min-h-screen bg-[#f7f8f3] text-[#18271f]">
                <header className="border-b border-[#e4e9df]">
                    <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-10">
                        <a
                            href="#top"
                            className="flex items-center gap-2.5 font-bold tracking-tight"
                        >
                            <span className="grid size-9 place-items-center rounded-lg bg-[#183c2b] text-[#c5f26d]">
                                <Code2 size={20} />
                            </span>
                            <span>
                                programmers
                                <span className="text-[#608444]">.klub</span>
                            </span>
                        </a>
                        <div className="hidden items-center gap-8 text-sm font-medium text-[#526258] md:flex">
                            <a className="hover:text-[#183c2b]" href="#about">
                                The club
                            </a>
                            <a className="hover:text-[#183c2b]" href="#events">
                                Events
                            </a>
                            <a className="hover:text-[#183c2b]" href="#plans">
                                Plans
                            </a>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link
                                href={auth.user ? dashboard() : login()}
                                className="text-sm font-semibold text-[#395546] hover:text-[#183c2b]"
                            >
                                {auth.user ? 'Dashboard' : 'Log in'}
                            </Link>
                            <a
                                href="#join"
                                className="inline-flex items-center gap-2 rounded-full bg-[#183c2b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#28583d]"
                            >
                                Join the club <ArrowRight size={15} />
                            </a>
                        </div>
                    </nav>
                </header>

                <main id="top">
                    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-20 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10 lg:pt-28 lg:pb-32">
                        <div>
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dbe8cd] bg-[#edf5e6] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#446838]">
                                <span className="size-2 rounded-full bg-[#79ad4d]" />{' '}
                                A COMMUNITY FOR CURIOUS MINDS
                            </div>
                            <h1 className="max-w-2xl text-5xl leading-[1.08] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                                Good code.
                                <br />
                                Better{' '}
                                <span className="text-[#739e4c]">company.</span>
                            </h1>
                            <p className="mt-7 max-w-lg text-lg leading-8 text-[#64736a]">
                                A place for programmers to learn together, share
                                ideas, and build things worth talking about. All
                                skill levels welcome.
                            </p>
                            <div className="mt-9 flex flex-wrap items-center gap-4">
                                <a
                                    href="#join"
                                    className="inline-flex items-center gap-3 rounded-full bg-[#183c2b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#28583d]"
                                >
                                    Become a member <ArrowRight size={16} />
                                </a>
                                <a
                                    href="#about"
                                    className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-[#395546]"
                                >
                                    Get to know us <ArrowDownRight size={16} />
                                </a>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -top-5 -right-3 size-32 rounded-full bg-[#d6ecbb] blur-3xl" />
                            <div className="relative overflow-hidden rounded-2xl bg-[#19392b] p-3 shadow-[0_24px_70px_-20px_rgba(27,65,41,0.35)]">
                                <div className="rounded-xl border border-white/10 bg-[#10291f] p-6 sm:p-8">
                                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                                        <div className="flex gap-2">
                                            <span className="size-2.5 rounded-full bg-[#ed917e]" />
                                            <span className="size-2.5 rounded-full bg-[#e6c46e]" />
                                            <span className="size-2.5 rounded-full bg-[#98cf79]" />
                                        </div>
                                        <span className="font-mono text-xs text-[#89a399]">
                                            welcome.ts
                                        </span>
                                    </div>
                                    <div className="space-y-3 py-9 font-mono text-sm leading-7 sm:text-base">
                                        <p className="text-[#6e9580]">
                                            // there&apos;s always more to learn
                                        </p>
                                        <p>
                                            <span className="text-[#c2e891]">
                                                const
                                            </span>{' '}
                                            <span className="text-[#edf6e9]">
                                                club
                                            </span>{' '}
                                            <span className="text-[#91ad9a]">
                                                = {'{'}
                                            </span>
                                        </p>
                                        <p className="pl-5 text-[#cadacf]">
                                            curiosity:{' '}
                                            <span className="text-[#e7c689]">
                                                true
                                            </span>
                                            ,
                                        </p>
                                        <p className="pl-5 text-[#cadacf]">
                                            community:{' '}
                                            <span className="text-[#e7c689]">
                                                true
                                            </span>
                                            ,
                                        </p>
                                        <p className="pl-5 text-[#cadacf]">
                                            you:{' '}
                                            <span className="text-[#c2e891]">
                                                &apos;welcome&apos;
                                            </span>
                                            ,
                                        </p>
                                        <p className="text-[#91ad9a]">{'}'};</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-[#9cb6a6]">
                                        <span className="size-2 rounded-full bg-[#b7ed76]" />{' '}
                                        Ready to build something together.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        id="about"
                        className="border-y border-[#e4e9df] bg-white"
                    >
                        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
                            <p className="text-xs font-bold tracking-[0.18em] text-[#739e4c] uppercase">
                                More than a meetup
                            </p>
                            <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
                                <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
                                    Better together, one line at a time.
                                </h2>
                                <p className="max-w-sm text-sm leading-7 text-[#6a7970]">
                                    Whether you&apos;re writing your first
                                    function or your next big project,
                                    there&apos;s room for you here.
                                </p>
                            </div>
                            <div className="mt-12 grid gap-8 md:grid-cols-3">
                                {[
                                    {
                                        icon: Terminal,
                                        title: 'Learn by doing',
                                        text: 'Explore new tools, solve problems, and keep growing your skills.',
                                    },
                                    {
                                        icon: UsersRound,
                                        title: 'Meet your people',
                                        text: 'Connect with fellow developers who are just as curious as you.',
                                    },
                                    {
                                        icon: Braces,
                                        title: 'Build together',
                                        text: 'Share ideas, collaborate on projects, and make something meaningful.',
                                    },
                                ].map(({ icon: Icon, title, text }) => (
                                    <div
                                        key={title}
                                        className="rounded-2xl border border-[#e8ede5] bg-[#fafbf8] p-7"
                                    >
                                        <span className="grid size-11 place-items-center rounded-xl bg-[#e8f2de] text-[#58813f]">
                                            <Icon size={21} />
                                        </span>
                                        <h3 className="mt-6 text-lg font-semibold">
                                            {title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-7 text-[#718078]">
                                            {text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section
                        id="events"
                        className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"
                    >
                        <p className="text-xs font-bold tracking-[0.18em] text-[#739e4c] uppercase">
                            On the calendar
                        </p>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Upcoming events
                            <span className="text-[#87b35a]">.</span>
                        </h2>
                        <p className="mt-3 text-[#718078]">
                            Come for the code, stay for the conversation.
                        </p>
                        {events.length === 0 ? (
                            <div className="mt-9 rounded-2xl border border-dashed border-[#cfdccd] bg-white/70 p-9 text-center">
                                <CalendarDays
                                    className="mx-auto text-[#82a879]"
                                    size={25}
                                />
                                <p className="mt-3 font-semibold">
                                    Nothing on the calendar just yet.
                                </p>
                                <p className="mt-1 text-sm text-[#718078]">
                                    Check back soon for upcoming events.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-9 grid gap-4 md:grid-cols-2">
                                {events.map((event) => (
                                    <article
                                        key={event.id}
                                        className="rounded-2xl border border-[#e2eae0] bg-white p-7"
                                    >
                                        <p className="flex items-center gap-2 text-sm font-semibold text-[#739e4c]">
                                            <CalendarDays size={16} />{' '}
                                            {new Date(
                                                event.start_date,
                                            ).toLocaleString(undefined, {
                                                dateStyle: 'medium',
                                                timeStyle: 'short',
                                            })}
                                        </p>
                                        <h3 className="mt-4 text-xl font-semibold">
                                            {event.name}
                                        </h3>
                                        {event.description && (
                                            <p className="mt-2 text-sm leading-6 text-[#718078]">
                                                {event.description}
                                            </p>
                                        )}
                                        {event.location && (
                                            <p className="mt-5 flex items-center gap-2 text-sm text-[#64736a]">
                                                <MapPin size={16} />{' '}
                                                {event.location}
                                            </p>
                                        )}
                                        {auth.user ? (
                                            auth.user.email_verified_at ? (
                                                <Form
                                                    {...registerForEvent.form(
                                                        event.id,
                                                    )}
                                                    errorBag={`eventRegistration${event.id}`}
                                                    className="mt-5"
                                                >
                                                    {({
                                                        errors,
                                                        processing,
                                                        wasSuccessful,
                                                    }) => (
                                                        <>
                                                            <button
                                                                disabled={
                                                                    processing
                                                                }
                                                                className="rounded-full bg-[#183c2b] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                                                            >
                                                                {processing
                                                                    ? 'Registering...'
                                                                    : 'Register for event'}
                                                            </button>
                                                            {errors.event && (
                                                                <p
                                                                    role="alert"
                                                                    className="mt-2 text-sm text-red-700"
                                                                >
                                                                    {
                                                                        errors.event
                                                                    }
                                                                </p>
                                                            )}
                                                            {wasSuccessful && (
                                                                <p
                                                                    role="status"
                                                                    className="mt-2 text-sm text-[#395546]"
                                                                >
                                                                    You are
                                                                    registered
                                                                    for this
                                                                    event.
                                                                </p>
                                                            )}
                                                        </>
                                                    )}
                                                </Form>
                                            ) : (
                                                <p className="mt-5 text-sm text-[#64736a]">
                                                    Verify your account email to
                                                    register.
                                                </p>
                                            )
                                        ) : (
                                            <p className="mt-5 text-sm text-[#64736a]">
                                                <Link
                                                    href={login()}
                                                    className="font-semibold underline"
                                                >
                                                    Log in
                                                </Link>{' '}
                                                with a verified account to
                                                register.
                                            </p>
                                        )}
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>

                    <section
                        id="plans"
                        className="border-t border-[#e4e9df] bg-white"
                    >
                        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
                            <p className="text-xs font-bold tracking-[0.18em] text-[#739e4c] uppercase">
                                Membership
                            </p>
                            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                                Find your place in the klub.
                            </h2>
                            {plans.length === 0 ? (
                                <p className="mt-5 text-[#718078]">
                                    Membership plans will be announced soon.
                                    Join the community in the meantime.
                                </p>
                            ) : (
                                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {plans.map((plan) => (
                                        <div
                                            key={plan.plan_id}
                                            className="rounded-2xl border border-[#e2eae0] bg-[#fafbf8] p-7"
                                        >
                                            <h3 className="font-semibold">
                                                {plan.name}
                                            </h3>
                                            <p className="mt-3 text-3xl font-semibold">
                                                {Number(plan.price).toFixed(2)}
                                            </p>
                                            <p className="mt-2 text-sm text-[#718078]">
                                                Plan price
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    <section
                        id="join"
                        className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"
                    >
                        <div className="grid gap-10 rounded-3xl bg-[#183c2b] p-8 text-white sm:p-12 lg:grid-cols-2 lg:gap-20">
                            <div>
                                <Sparkles
                                    className="text-[#c4ed82]"
                                    size={25}
                                />
                                <p className="mt-8 text-xs font-bold tracking-[0.18em] text-[#b8df8a] uppercase">
                                    You belong here
                                </p>
                                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                                    Let&apos;s make something great.
                                </h2>
                                <p className="mt-5 max-w-md leading-7 text-[#b9cbbd]">
                                    Join the programmers klub and be part of a
                                    community that learns, shares, and builds
                                    together.
                                </p>
                            </div>
                            <Form
                                {...join.form()}
                                resetOnSuccess
                                className="flex flex-col gap-4"
                            >
                                {({ errors, processing, wasSuccessful }) => (
                                    <>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <label className="flex flex-col gap-2 text-sm font-medium">
                                                First name
                                                <input
                                                    name="first_name"
                                                    required
                                                    maxLength={100}
                                                    className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#c4ed82]"
                                                    placeholder="Ada"
                                                />
                                                {errors.first_name && (
                                                    <span className="text-xs text-[#ffc7b8]">
                                                        {errors.first_name}
                                                    </span>
                                                )}
                                            </label>
                                            <label className="flex flex-col gap-2 text-sm font-medium">
                                                Last name
                                                <input
                                                    name="last_name"
                                                    required
                                                    maxLength={100}
                                                    className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#c4ed82]"
                                                    placeholder="Lovelace"
                                                />
                                                {errors.last_name && (
                                                    <span className="text-xs text-[#ffc7b8]">
                                                        {errors.last_name}
                                                    </span>
                                                )}
                                            </label>
                                        </div>
                                        <label className="flex flex-col gap-2 text-sm font-medium">
                                            Email address
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                                maxLength={255}
                                                className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#c4ed82]"
                                                placeholder="ada@example.com"
                                            />
                                            {errors.email && (
                                                <span className="text-xs text-[#ffc7b8]">
                                                    {errors.email}
                                                </span>
                                            )}
                                        </label>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#c4ed82] px-5 py-3.5 text-sm font-bold text-[#183c2b] transition hover:bg-[#d3f5a1] disabled:opacity-60"
                                        >
                                            {processing
                                                ? 'Joining...'
                                                : 'Join the club'}{' '}
                                            <ArrowRight size={16} />
                                        </button>
                                        {wasSuccessful && (
                                            <p
                                                role="status"
                                                className="text-sm text-[#d3f5a1]"
                                            >
                                                You&apos;re in! Thanks for
                                                joining the club.
                                            </p>
                                        )}
                                        <p className="text-xs leading-5 text-[#a6bfad]">
                                            Joining adds your details to our
                                            member list. No payment is collected
                                            here.
                                        </p>
                                    </>
                                )}
                            </Form>
                        </div>
                    </section>
                </main>
                <footer className="border-t border-[#e4e9df]">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-7 text-sm text-[#718078] lg:px-10">
                        <span className="font-semibold text-[#395546]">
                            programmers.klub
                        </span>
                        <span>Made for people who love to build.</span>
                    </div>
                </footer>
            </div>
        </>
    );
}
