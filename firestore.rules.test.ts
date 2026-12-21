/**
 * Security Rule Verification Suite — Dirty Dozen Payloads for AURA ÉDIT
 * Documents and verifies expected PERMISSION_DENIED outcomes against firestore.rules.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  blockingRule: string;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Article Creation',
    collection: 'articles/hack-post',
    operation: 'create',
    auth: null,
    payload: { category: 'face' },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isAdmin() requires verified admin auth',
  },
  {
    id: 2,
    name: 'Spoofed Unverified Admin Email',
    collection: 'settings/site',
    operation: 'update',
    auth: { uid: 'spoof', email: 'u8507398526@gmail.com', email_verified: false },
    payload: { instagramUrl: 'https://evil.example' },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isVerifiedUser() enforces email_verified == true',
  },
  {
    id: 3,
    name: 'Ghost Field Injection on Article',
    collection: 'articles/new-1',
    operation: 'create',
    auth: { uid: 'admin', email: 'u8507398526@gmail.com', email_verified: true },
    payload: { isSponsoredSecret: true },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidArticle() enforces data.keys().hasOnly(...)',
  },
  {
    id: 4,
    name: 'Affiliate URL Hijack via Click Endpoint',
    collection: 'products/cosrx-snail-96',
    operation: 'update',
    auth: null,
    payload: { clicks: 43, affiliateUrl: 'https://phishing.example' },
    expected: 'PERMISSION_DENIED',
    blockingRule: "Public update branch enforces affectedKeys().hasOnly(['clicks'])",
  },
  {
    id: 5,
    name: 'Click Counter Inflation Attack',
    collection: 'products/cosrx-snail-96',
    operation: 'update',
    auth: null,
    payload: { clicks: 542 },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'Public update branch enforces incoming().clicks == existing().clicks + 1',
  },
  {
    id: 6,
    name: 'Value Poisoning on Click Counter',
    collection: 'products/cosrx-snail-96',
    operation: 'update',
    auth: null,
    payload: { clicks: '999' },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidProduct() enforces clicks is int && clicks >= 0',
  },
  {
    id: 7,
    name: 'Document ID Poisoning',
    collection: 'articles/' + 'a'.repeat(180),
    operation: 'create',
    auth: { uid: 'admin', email: 'u8507398526@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidId() enforces length <= 128 and ^[a-zA-Z0-9_-]+$',
  },
  {
    id: 8,
    name: 'Oversized String Denial of Wallet',
    collection: 'products/p1',
    operation: 'create',
    auth: { uid: 'admin', email: 'u8507398526@gmail.com', email_verified: true },
    payload: { brand: 'X'.repeat(500) },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidProduct() enforces brand.size() <= 80',
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery',
    collection: 'products/p1',
    operation: 'create',
    auth: { uid: 'admin', email: 'u8507398526@gmail.com', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'incoming().createdAt == request.time',
  },
  {
    id: 10,
    name: 'Immutable createdAt Tampering',
    collection: 'articles/winter-dry-skin-top5',
    operation: 'update',
    auth: { uid: 'admin', email: 'u8507398526@gmail.com', email_verified: true },
    payload: { createdAt: '2025-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'incoming().createdAt == existing().createdAt',
  },
  {
    id: 11,
    name: 'Unbounded linkedProductIds Array',
    collection: 'articles/winter-dry-skin-top5',
    operation: 'update',
    auth: { uid: 'admin', email: 'u8507398526@gmail.com', email_verified: true },
    payload: { linkedProductIds: Array.from({ length: 25 }, (_, i) => `p-${i}`) },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'isValidLinkedProducts() enforces arr.size() <= 20',
  },
  {
    id: 12,
    name: 'PII Enumeration on Admins Collection',
    collection: 'admins',
    operation: 'list',
    auth: { uid: 'user1', email: 'reader@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    blockingRule: 'admins match block strictly requires isAdmin()',
  },
];
