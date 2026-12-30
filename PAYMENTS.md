# Owner Brief payment path

The public site leads with the **$350 Owner Brief**. A visitor does not pay on arrival.

## Review path

1. The owner sends the question an insurer, a client, or a bank has already asked.
2. Erwinado confirms the brief fits, or declines.
3. After a yes, payment is by **check or bank transfer**. Jordan sends the payment instructions. This repository does not list account numbers or other payment details.
4. After payment, the meeting is scheduled.

## Online checkout

No live processor is ready. The connected Stripe account is a sandbox in test mode, with charges and payouts disabled.

`pay.html` may show an online checkout control for review. That control is a **placeholder**. It is not live, it does not open Stripe, and it cannot take a charge.

Do not paste secret keys into this repository. Do not switch Stripe out of test mode from this work. Do not point a public button at Stripe as if it were live.

## What still needs Jordan

- Confirm the brief and send check or bank-transfer instructions after a yes.
- Decide when a live processor is ready. Until then, leave online checkout marked as a placeholder.
- A refund decision if work is declined after payment. The site does not invent a refund policy.
