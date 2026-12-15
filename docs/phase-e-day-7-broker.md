# Phase E day 7 broker

Tuesday, December 15, 2026.

The broker test uses the Stripe test card. A different card number is refused. No live card is used.

An active subscription can add a listing. A past-due subscription cannot open the add-listing wizard.

A failed payment is a test event. It sets the subscription past due. The listing stays visible while payment retries continue. The check that the listing hides stays open.

The listing slug is unchanged, so a later return uses the same URL.
