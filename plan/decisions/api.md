# API

- **Framework:** .NET Web API with controllers, no minimal APIs.
- **Structure:** one project, grouped by feature (`Features/Auth`), so features are easy to add or remove per client.
- **Database:** PostgreSQL with EF Core.
- **Errors:** Problem Details with an extra `code` field, such as `invalid_credentials`, so the apps don't depend on the message text.
- **Email:** SMTP with MailKit behind a small interface. Mailpit locally, any SMTP provider in production.
