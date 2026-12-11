# Hany Akl — Security and Privacy Baseline

Status: required implementation controls; not a claim that production infrastructure is configured.
Last reviewed: 2026-12-10.

## Trust boundaries

- Browser: public UI only; never trusted for authorization.
- Application server: validates input, checks identity and role, applies rate limits, and owns privileged integrations.
- Database: Row Level Security is mandatory on every exposed table.
- Storage: private by default; public buckets only for assets with approved public distribution rights.
- Third-party providers: least-privilege credentials, server-side use, documented retention and terms.

## Authentication and authorization

- Anonymous visitors may read published public content only.
- Authenticated users may read/update their own profile and manage their own saved items.
- Admin privileges must be granted by a trusted operator using a server-side process; never allow a user to set their own role.
- Every admin mutation must check the role on the server and be covered by database policy.
- Use MFA for administrator accounts when supported.
- Disable public self-registration until privacy text, support process, account deletion, and abuse controls are ready.

## Secrets

- Keep secrets in hosting provider environment settings.
- Never commit `.env`, service-role keys, database passwords, AI provider keys, payment secrets, or OAuth client secrets.
- Only explicitly public values may use a `NEXT_PUBLIC_` prefix.
- Rotate credentials immediately if exposed; removing a key from the latest commit does not erase Git history.
- Use separate development, preview, and production credentials.

## Input and abuse controls

- Validate every field on the server with strict length and format limits.
- Sanitize rendered user-generated content; do not render arbitrary HTML.
- Rate-limit contact, authentication, and AI endpoints.
- Add spam protection and safe error messages to public forms.
- Avoid logging message bodies, access tokens, secrets, or unnecessary personal data.
- Add request size limits and content-security controls before launch.

## Privacy

Before enabling accounts, publish jurisdiction-appropriate privacy and terms documents covering:
- Data controller/operator identity and contact.
- Data collected and purpose/legal basis.
- Processors and third-party integrations.
- Retention periods and deletion/export process.
- Cookies/analytics and consent where required.
- User rights and complaint/contact process.
- Cross-border transfers where applicable.

Collect the minimum data needed. Do not collect health, financial, identity-document, or other sensitive data for ordinary content features.

## AI service

- All model calls run server-side.
- Enforce per-user and per-IP quotas, request size limits, and abuse monitoring.
- Do not send private user records to a model unless necessary and disclosed.
- Clearly label generated text as AI-assisted; verify religious answers against trusted references.
- Hany AI must not issue religious rulings as authoritative; provide citations and direct users to qualified scholars for rulings.
- Never expose provider keys or privileged system prompts in client bundles.

## Release gate

A production release is blocked until:
- RLS policies are tested as anonymous, normal user, and admin.
- Secrets scanning and dependency audit pass.
- Backup and restore have been tested.
- Privacy, terms, and contact channels are approved.
- Error monitoring and incident response owner are defined.
- Accessibility, mobile, and end-to-end tests pass.
- The owner explicitly approves production deployment and any change to `main`.
