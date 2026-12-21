# Security Specification — AURA ÉDIT Firestore Rules

## 1. Data Invariants
1. **Admin Authority**: Only an authenticated Google user with `email_verified == true` matching `u8507398526@gmail.com` (or registered in `/admins/{uid}`) may create, edit, or delete articles, products, site settings, or admin records.
2. **Public Editorial Read**: Visitors may read published articles, products, and `/settings/site`, constrained by schema-valid categories (`face`, `body`, `hair`) and explicit document ID validation.
3. **Strict Affiliate Click Increment**: Visitors may increment `products/{productId}.clicks` strictly by `+1` (`existing().clicks + 1`) with `affectedKeys().hasOnly(['clicks'])` while preserving full `isValidProduct(incoming())` schema validity.
4. **Volumetric & Key Integrity**: Every string and list is strictly bounded verbatim to `firebase-blueprint.json`; no ghost/shadow fields are permitted on create or update; `createdAt` is immutable and server timestamps (`request.time`) are enforced.
5. **PII Isolation**: `/admins/{adminId}` is strictly admin-only for both read and write; non-admins receive `PERMISSION_DENIED`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Article Creation**: Anonymous client attempts `create` on `/articles/hack-post`.
2. **Spoofed Unverified Admin Email**: Authenticated user with `email == 'u8507398526@gmail.com'` and `email_verified == false` attempts to edit `/settings/site`.
3. **Ghost Field Injection on Article**: Admin attempts `create` on `/articles/new-1` with extra field `isSponsoredSecret: true`.
4. **Affiliate URL Hijack via Click Endpoint**: Anonymous user attempts `update` on `/products/cosrx-snail-96` changing both `clicks` and `affiliateUrl`.
5. **Click Counter Inflation Attack**: Anonymous user attempts `update` on `/products/cosrx-snail-96` setting `clicks: existing.clicks + 500`.
6. **Negative / Non-Integer Click Poisoning**: Anonymous user attempts `update` setting `clicks: "999"` or `clicks: -1`.
7. **ID Poisoning Attack**: Client attempts `create` with a 200-char document ID containing spaces/slashes.
8. **Denial-of-Wallet Oversized String**: Admin or attacker submits `title.ua` exceeding 180 characters or `ingredients` exceeding 1500 characters.
9. **Timestamp Forgery**: Admin attempts `create` on `/products/p1` with client-forged `createdAt` not equal to `request.time`.
10. **Immutable Field Tampering**: Admin attempts `update` on `/articles/a1` modifying `createdAt`.
11. **Unbounded Linked Product Array**: Attempt to save `linkedProductIds` with 25 elements (limit is 20) or invalid element type.
12. **PII Enumeration on `/admins`**: Non-admin authenticated user attempts `get` or `list` on `/admins`.
