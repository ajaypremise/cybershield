# CRM review and staging checklist

This branch does not change the Prisma schema, migrations, permanent customer ID generator, existing records, credentials or public landing pages. New customer records are created by the original createCustomer function. A completed purchase is recorded separately under the permanent customer ID.

Agent workspace:
- Exact registered email, customer ID or normalised phone lookup. No broad customer browsing.
- Add customer without inventing a purchase. Exact matches open the existing record.
- From a record, choose first/additional purchase (Network Security or Identity & IP Protector), an approved customer email, or purchase history.
- Confirm actual purchase details and recipient permission before sending. Service or upgrade discussions are not purchase records and cannot change coverage.
- Review personalised message and subject before sending; changed template/customer data forces another preview.
- Check provider status without sending another email. An unknown outcome is not treated as a confirmed delivery.

Admin templates:
- Three customer message templates plus two service confirmation presentation editors.
- Legacy custom HTML remains stored; publishing a structured template intentionally supersedes the previous presentation for future emails only.
- Fixed purchase details and existing PDF/agreements remain separate from editable presentation.
- Contact the administrator if provider or history status is uncertain. Reconcile the Resend message log before retrying; never create another purchase to retry an email.

Staging gate (use a separate empty database, mock or sandbox email provider, and only controlled test addresses):
1. Create a dummy customer and note generated ID. Search by all three exact identifiers; repeat add with identical details and confirm the same ID.
2. Record each service type for the same customer. Check amount, currency, dates, coverage, service and PDFs; verify purchase history.
3. Verify incorrect purchase IDs and alternate recipient validation do not send.
4. Publish each of the five templates in staging. Compare message preview and actual received email on mobile and desktop clients.
5. Simulate provider rejection, timeout, duplicate clicks, failed history writes and partial recipient acceptance. Check history before retry; never send to real customers.
6. Validate administrator-only template publication, agent permissions, expired tokens and CSRF.
7. Check provider delivery/bounce status; a restricted sender key may lack read permission. Do not change production secrets until reviewed.
8. Compare staging database record counts and permanent IDs before and after normal test operations; verify no existing rows are rewritten by deployment.

Do not merge until the staging gate passes. Automated tests cover a subset using mocks, not actual production delivery. No production migration is required by this branch.
