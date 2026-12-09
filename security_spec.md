# Security Specification — AULA POWER POINT

## 1. Data Invariants
1. **Owner-Isolated Profile & PII**: `/users/{userId}` contains `email` (PII). Only the authenticated, email-verified owner (`request.auth.uid == userId`) can `get`, `create`, or `update` their own profile. Collection listing on `/users` is denied.
2. **Parent Existence (Master Gate)**: All subcollection documents (`/users/{userId}/progress/{moduleId}`, `/shortcuts/{statId}`, `/projects/{projectId}`, `/notes/{noteId}`) require the parent `/users/{userId}` document to exist and belong to `request.auth.uid`.
3. **Immutable Fields**: `uid`, `userId`, `moduleId`, `sessionId`, and `createdAt` can never be mutated after creation.
4. **Terminal State Lock on Final Project**: Once `/users/{userId}/projects/{projectId}` reaches `status == 'approved'`, no further client updates or deletes are permitted so certified project records cannot be tampered with.
5. **Strict Timestamps & Bounds**: Every `createdAt` and `updatedAt` must equal `request.time`. Every string and list enforces exact `maxLength` / `size()` limits matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Cross-User Profile Read (PII Leak)**: User B attempts `get` on `/users/userA`.
2. **Unverified Email Write (Spoof Attack)**: User A with `email_verified: false` attempts `create` on `/users/userA`.
3. **Shadow Field Injection (Ghost Field)**: User A attempts `create` on `/users/userA` with extra key `isAdmin: true`.
4. **UID Spoofing on Progress**: User A attempts `create` on `/users/userA/progress/mod-1` with `userId: "userB"`.
5. **Oversized String Poisoning**: User A attempts `create` on `/users/userA/notes/live-1` with a 3,000-char `content` string (> 2000 limit).
6. **ID Poisoning**: User A attempts `create` on `/users/userA/progress/invalid$id!with*badchars`.
7. **Quiz Score Out of Range**: User A attempts `create` on `/users/userA/progress/mod-1` with `quizScore: 150`.
8. **Client-Forged Timestamp**: User A sends `updatedAt: new Date('2020-01-01')` instead of `serverTimestamp()`.
9. **Terminal State Bypass on Final Project**: User A attempts `update` on `/users/userA/projects/final` after `status` is already `'approved'`.
10. **Array Overflow on Shortcuts**: User A sends 55 items in `completedIds` (> 40 limit) or a non-string at `completedIds[0]`.
11. **Unbounded Collection List Scrape**: User B attempts `list` on `/users/userA/progress` or `/users`.
12. **Immutable Field Tampering**: User A attempts `update` on `/users/userA` changing `createdAt` or `email`.
