# API

- **Framework:** .NET with minimal APIs, no controllers.
- **Structure:** one project, grouped by feature. Each feature has its own file with endpoints, such as `Features/Auth/AuthEndpoints.cs`, so features are easy to add or remove per client.
- **Database:** PostgreSQL with EF Core.
- **Errors:** Problem Details with an extra `code` field, such as `invalid_credentials`, so the apps don't depend on the message text.
- **Email:** SMTP with MailKit behind a small interface. Mailpit locally, any SMTP provider in production.
