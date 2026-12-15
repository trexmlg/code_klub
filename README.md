
## Requirements

- PHP 8.3 or newer with the extensions required by Laravel and Composer,
  including PDO SQLite for the default setup.
- Composer 2.
- Node.js 22.18+ (or 24.11+ / 26+) and npm.

Run the following commands in PowerShell from the project directory.
`npm.cmd` also works if PowerShell blocks the `npm.ps1` script.

## First-time setup (SQLite)

1. Install the PHP and JavaScript dependencies:

   ```powershell
   composer install
   npm.cmd ci
   ```

2. Create the local environment file and database **only if they do not
   already exist**:

   ```powershell
   if (-not (Test-Path .env)) { Copy-Item .env.example .env }
   if (-not (Test-Path database\database.sqlite)) { New-Item database\database.sqlite -ItemType File }
   ```

3. If this is a new environment and `APP_KEY` in `.env` is empty, generate a
   key. Do not regenerate the key for an existing installation: it can make
   previously encrypted data and sessions unreadable.

   ```powershell
   php artisan key:generate
   ```

4. Create the tables and build the frontend:

   ```powershell
   php artisan migrate
   npm.cmd run build
   ```

The default `.env.example` uses SQLite and stores its database in
`database\database.sqlite`. The club tables are initially empty; add plans and
events in the management area.

## Run locally

Start Laravel in one terminal:

```powershell
php artisan serve
```

In a second terminal, start Vite for live frontend updates:

```powershell
npm.cmd run dev
```

Open the address printed by `php artisan serve` (normally
`http://localhost:8000`). Ensure `APP_URL` in `.env` matches the address used
in the browser, especially when using passkeys or email verification links.
Stop each server with Ctrl+C. For a built frontend without live updates, run
`npm.cmd run build` instead of starting Vite.

## Accounts, members and administrators

An account and a club member are separate records. To register for an event:

1. Join the club on the homepage.
2. Create an account with the **same email address**, including capitalization.
3. Verify that account's email, then sign in and register for an event.

The default local mail driver writes verification messages to
`storage\logs\laravel.log` instead of sending email. Open the latest
verification link in that file while signed in. Treat these links as private.
Configure a real mail provider in `.env` before using this outside local
development.

No account is an administrator by default. After creating an account, grant it
access from a trusted terminal:

```powershell
php artisan club:admin "your-account@example.com"
```

Verify the account's email, sign in, and select **Manage club** in the
dashboard sidebar. Revoke access with:

```powershell
php artisan club:admin "your-account@example.com" --revoke
```

Only give terminal and administrator access to trusted people. The management
area contains member contact details and financial records.

## PostgreSQL

SQLite is the default. To use PostgreSQL instead, create an empty database,
enable PHP's PDO PostgreSQL extension, and set these values in `.env` for your
own database:

```dotenv
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=klubs
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password
```

Then run `php artisan config:clear` and `php artisan migrate`. Keep real
credentials out of source control. The club migration supports SQLite and
PostgreSQL.

## Tests

```powershell
php artisan test --compact
npm.cmd run types:check
```

The test configuration uses an in-memory SQLite database.

## Current limitations

- Payment entries are manual records only: the app does **not** accept online
  payments or initiate refunds. A payment provider must be selected and
  integrated before charging anyone.
- Subscription and payment statuses are maintained manually; subscriptions are
  not automatically renewed or expired. Prices have no configured currency or
  billing interval.
- Event registrations are available until the event ends. Management currently
  supports creating events, not editing or deleting them.
- These setup instructions are for local development, not a production
  deployment or security checklist.
