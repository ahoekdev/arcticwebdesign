# Auth

ASP.NET Core Identity with its bearer and refresh tokens, for both web and mobile.

## Where the tokens live

- **Web:** in HTTP-only, `Secure`, `SameSite` cookies, set by the Next.js server. Browser JavaScript never sees them.
- **Mobile:** in the device's secure storage.

Next.js therefore runs as a server, refreshes the tokens, and checks for CSRF on requests that change data.

## Our own `AuthController`

Used instead of `MapIdentityApi`, so client projects can change routes, responses and registration fields. Identity still handles password hashing, tokens and lockout.

## Never reveal whether an account exists

- **Login:** unknown email, wrong password and locked account all return `invalid_credentials`.
- **Email not confirmed:** returned only after the correct password. Identity checks this before the password by default, so we reverse it and still count wrong attempts towards the lockout.
- **Register:** same response for an existing email. The owner gets an email saying they already have an account.
- **Password reset:** same response for an unknown email.
- **Response time:** same amount of work whether or not the account exists.
- **Rate limiting** on all auth endpoints.
