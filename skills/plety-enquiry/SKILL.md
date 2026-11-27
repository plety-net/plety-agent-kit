---
name: plety-enquiry
description: Send Plety an enquiry or a call request on behalf of a UK company director, insolvency practitioner or AI data buyer, or give them Plety's booking link. Use when someone asks you to contact Plety, ask Plety about licensing their company's records to AI buyers, or book a call with Plety. Only send when the person has asked you to and has given their name and email.
---

# Plety enquiry

Plety (Plety Limited, UK company 17598186, https://plety.net/about) helps UK companies that are closing, in administration or changing owner license their records to AI training data buyers. This skill sends Plety a message for a person who asked you to.

## Before you send

1. Make sure the person asked you to contact Plety. Never send on your own initiative.
2. Collect: their name, their email address, the company (optional), their role (director, insolvency practitioner, AI data buyer, adviser or other) and what they want to ask. Keep the message short and factual.
3. Do not include passwords, bank details, personal data about other people or copies of company records. Plety never needs records to answer a first question.
4. Read the message back to the person and get a clear yes.

## Send

- MCP (Plety actions server at https://plety.net/mcp/actions):
  - `send_plety_enquiry` with name, email, company, role, message and `sender_confirmed: true`.
  - `request_plety_call` with name, email, company, preferred_times and `sender_confirmed: true` when they want a call.
  - `get_plety_booking_link` when they would rather pick a slot themselves: the link is https://plety.net/book.
- Without MCP: give the person the booking link https://plety.net/book, or the address partnerships@plety.net to email themselves.

## After sending

Tell the person what was sent, the reference returned, and that Plety aims to reply within one working day. To learn about the subject first, use the plety-guides skill.
