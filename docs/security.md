# Security note

## What is stored

An account stores the email, name, company, title, phone numbers, account role, admin role, DRE number, whether that DRE is validated, and whether the person lists properties or accepted the coworking referral. An owner admin can mark the DRE validated and can verify a coworking account. A content manager cannot. The password is stored as a hash. The password itself is not stored. There is no card number field. A billing record stores a refund action and an amount. A subscription stores the plan, the status, the amount, and the Stripe customer, subscription, and Checkout ids. It does not store a card number. The account stores that status as active, past due, canceled, or comped. An owner admin can set the subscription status. A content manager cannot. A grace notice is stored in the mailbox and is not sent. The customer portal is hosted by Stripe. A Stripe coupon is applied at checkout and is not a second discount. An owner admin can record a refund in Stripe. A content manager and a moderator cannot. A comped account takes no charge and is labeled comped. Stripe webhooks update the stored status. A live mode event is refused. A signed-in member can save a listing into a folder. A signed-out visitor is asked to sign in. A printable favorites report is estimated and is not generated. A signed-in member can save a map search under a name. That name is used for the alert and for a stored message to at most five people. The alert schedule is stored. The alert sender does not run until the mailbox is connected. A broker profile stores a photo, name, title, short bio, office phone, mobile phone, email, company, DRE number, markets, and property types. The public directory lists a broker only when the DRE is validated and the $129 plan is active. A seeker, an unverified coworking provider, and a comped account with no DRE stay out. Help video slots stay empty until the files arrive. An active subscriber can submit a listing. It stays out of search and the map until a moderator or an owner approves it. Removing a listing stores leased, lost, or withdrawn. A lease removal stores who it was leased to, the amount, and the term, and does not create a lease. A moderator can approve, edit, or delete a waiting listing, read stored listing reports, and block or suspend a user. Billing stays with the owner. A coworking inquiry is stored as a referral with a status so the 10% fee can be tracked later. The provider phone and email are not stored. An owner admin can read the revenue report. A content manager and a moderator cannot. Stripe remains the accounting source.

A session lasts at most 8 hours. The site ends it after 30 minutes with no activity. Five failed sign-ins lock the account for 15 minutes. A member sees: This account is locked. Try again in 15 minutes.

Pages store the page content and the SEO fields. Listings store the listing record and point at a photo in Media. Media stores the file and its alt text. When object storage is on, Media also stores the prefix and the object key. Redirects store the old path and the new path.

The Phase 2 tables are present and empty: companies, company members, deals, deal participants, screening requests, lease drafts, and signed documents.

The audit log stores the time, the actor, the action, and the target. The actions are sign-in, role change, and delete. The target is the collection and the record id, such as `users/12`. Audit rows are kept for 24 months. A listing publish is the approval stored on the listing. Billing and admin actions that Phase D already logs stay in that log. They are not copied into the audit log.

## Who can see it

Pages and media files can be read without signing in. Listings are not public. An owner or a moderator can read and change listings. A content manager can edit pages and cannot edit listings.

An owner can read billing. Redirects and the Phase 2 tables are limited to staff: owner, content manager, and moderator.

A person can read and update their own account. An owner or a moderator can read and update any account. Only an owner can set an admin role.

Only an owner can read the audit log. Only an owner can read statistics. A content manager and a moderator cannot. Opening the statistics screen does not change a record. The admin cannot create, edit, or delete audit rows. The application writes a row when someone signs in, when a role changes, and when a record is deleted.

## How a person is deleted

An Owner or a Moderator deletes the person in the admin. The password hash and the sessions are deleted with the account.

Company member rows and deal participant rows have to be removed first. Those links are required, and the database is set to clear the link on delete, so the database refuses to delete the person while either row still points at them.

The delete writes an audit row. The target is `users/` followed by the id. The time is the row's created time. The actor is the Owner or Moderator who deleted them. If that actor is deleted later, the actor link on older audit rows is cleared and the row remains.

A deletion request removes the person's profile and their messages. Audit rows that must stay for fraud and billing remain, and the actor on those rows is cleared. Stripe keeps its own billing records.

## Backups, errors, and photos

The Neon database in the company account is backed up every day. Each backup is kept for 30 days. Backups are not copied into this repository.

Staging errors are sent to Sentry only when `SENTRY_DSN` or `NEXT_PUBLIC_SENTRY_DSN` is set. Cookies, headers, and the request body are removed before an event is sent. A visitor sees "Something went wrong" and does not see the error text.

Listing photos are stored in object storage when `S3_BUCKET` is set. The region comes from `S3_REGION` and otherwise is `us-east-2`. Without a bucket, photos stay on the server disk.

## Staging responses

The staging site does not send the Next.js server banner. Responses send `nosniff`, a strict referrer policy, and same-origin framing. Production also sends HSTS.
