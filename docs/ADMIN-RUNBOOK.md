# Hany Akl — Administrator Runbook

Status: operating procedure draft; use only after backend and admin area are implemented.

## Access and roles

- Admin: manage users/roles, content, media approvals, settings, and audit records.
- Editor: create/review/publish editorial content and manage approved media metadata.
- Member: manage own profile and saved items.
- Visitor: read published public content only.

Never grant an admin role through a client-side form. Initial admin provisioning must be performed through an owner-authorized, server-side operation with a recorded operator and date.

## Publishing workflow

1. Editor creates a draft with complete Arabic source and metadata.
2. Editor attaches source URLs, exact identifiers, rights status, and attribution.
3. A reviewer checks religious accuracy, translation, media rights, and formatting.
4. Reviewer marks the entry approved.
5. Authorized publisher schedules or publishes it.
6. The system records actor, action, record ID, and timestamp.
7. Corrections create a traceable review history.

## Media approval

Before allowing an embed:
- Confirm the exact URL belongs to the claimed provider/creator.
- Review provider embed terms and the individual asset's rights.
- Record the license, attribution, and date checked.
- Set `embed_allowed` only when permission is clear.
- If uncertain, use a link-only record or keep it unpublished.

## Incident handling

For exposed credentials:
1. Revoke/rotate the credential at its provider immediately.
2. Review audit and provider access logs.
3. Remove the secret from active code and repository history as appropriate.
4. Check for unauthorized changes and notify the owner.
5. Record the incident and corrective action.

For incorrect religious content:
1. Unpublish the item promptly.
2. Preserve the original record and audit history.
3. Verify the correct source and exact wording.
4. Obtain independent editorial review.
5. Republish only after approval and document the correction.

## Backup and recovery

- Schedule database backups according to the provider plan and business needs.
- Keep storage metadata and object backups consistent.
- Test restoration to a separate environment before launch and periodically thereafter.
- Restrict backup access to designated operators.
- Never treat an untested backup as a verified recovery plan.
