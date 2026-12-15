# Phase E day 6

Monday, December 14, 2026.

The security note records what is stored, who can see it, and how deletion works. It records the rules already in the product.

Passwords are hashed. Five failed sign-ins lock the account for 15 minutes. A session ends after 8 hours and after 30 minutes with no activity. Card numbers are not stored.

The product keeps a record of a sign-in, a role change, a listing publish, a listing delete, a subscription change, a refund, and a redirect. Each audit entry has the time, the actor, the action, and the target. Audit rows are kept for 24 months. Opening the statistics screen does not change a record.

A deletion request removes the person's profile and messages. Audit rows that must stay for fraud and billing remain, with the actor cleared. Stripe keeps its own billing records. Billing and admin actions that Phase D already logs stay in that log.

The note does not contain Terms or Privacy copy. The designer reads it for the words a member would see. There is no second public page.
