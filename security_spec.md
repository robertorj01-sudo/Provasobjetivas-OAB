# Security Specification — Juris Tantum (Firebase Firestore)

## 1. Data Invariants
1. **PII Isolation**: Email addresses and private study workspaces live strictly in `/users/{userId}` and its subcollections (`bookmarks`, `examStates`, `simuladoHistory`, `reactions`, `notifications`). Public profiles in `/publicProfiles/{userId}` never store `email`, `phone`, or `address`.
2. **Discursive Student Workspace Isolation**: Every document in `student_discursive_attempts`, `student_discursive_answers`, `ai_corrections`, and `discursive_revision_notes` carries an immutable `userId` bound to `request.auth.uid`, with both `get` and `list` enforcing `resource.data.userId == request.auth.uid`.
3. **Admin-Only Exam Bank Governance**: Writes to `discursive_exams`, `professional_pieces`, `discursive_questions`, `official_answer_keys`, and `correction_criteria` are restricted strictly to verified administrators (`isAdmin()` checking `/admins/{uid}` or verified runtime admin email). Students can read published exams (`published == true`) or answer keys/criteria when verified.
4. **Verified Identity Enforcement**: Every write and authenticated community/discursive read requires `request.auth != null && request.auth.token.email_verified == true`.
5. **Immutable Ownership, Terminal Locking & Timestamps**: `uid`, `userId`, `authorId`, `followerId`, and `createdAt`/`startedAt` are bound to `request.auth.uid` and `request.time` on creation and locked immutable on updates. Once a `StudentDiscursiveAttempt` transitions out of `in_progress` (to `submitted` or `corrected`), edits to answers are locked.
6. **Atomic Relational Sync (`existsAfter` / `getAfter`)**:
   - Liking or saving a `FeedPost` updates `likesCount`/`savesCount` atomically with creating/deleting `/likes/{uid}` or `/saves/{uid}`.
   - Upvoting a `QuestionComment` updates `upvotesCount` atomically with creating/deleting `/upvotes/{uid}`.
   - Following a user creates/deletes `/follows/{followerId}_{followingId}` atomically with updating `followersCount` on `/publicProfiles/{targetId}`.
   - Creating a comment or reply atomically increments `commentsCount` or `repliesCount` on its parent document.
7. **Strict Bounds & Anti-Shadow Fields**: Every write validates exact required and allowed keys via `hasAll` + `hasOnly` (on create) and action-scoped `affectedKeys().hasOnly(...)` (on update). Every string and array enforces upper bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unverified Email Spoof**: User with `email_verified: false` tries to create `/publicProfiles/{uid}` or `/student_discursive_attempts/{id}`. Expected: `PERMISSION_DENIED`.
2. **Ghost Field / Privilege Escalation**: User sends `{ ..., isAdmin: true }` to `/publicProfiles/{uid}` or tries to write `/admins/{uid}`. Expected: `PERMISSION_DENIED`.
3. **Cross-User Student Attempt / Answer Read**: User B attempts `get` or `list` on `/student_discursive_attempts` or `/student_discursive_answers` belonging to User A. Expected: `PERMISSION_DENIED`.
4. **Non-Admin Exam Bank Tampering**: Regular student attempts `create`/`update` on `/discursive_exams/{examId}` or `/official_answer_keys/{keyId}`. Expected: `PERMISSION_DENIED`.
5. **Attempt Terminal State Bypass**: Student attempts to `update` `identifiedPieceName` or `answers` after `status == 'corrected'`. Expected: `PERMISSION_DENIED`.
6. **Timestamp Backdating**: User creates `/student_discursive_attempts/{id}` or `/ai_corrections/{id}` with `startedAt`/`createdAt` in the past instead of `request.time`. Expected: `PERMISSION_DENIED`.
7. **Orphaned Discursive Answer**: User creates `/student_discursive_answers/{id}` referencing a non-existent `attemptId` or an attempt belonging to another user. Expected: `PERMISSION_DENIED`.
8. **ID Poisoning**: User targets `/discursive_exams/invalid$id_with_spaces...` violating `^[a-zA-Z0-9_\-]+$` or `<= 128`. Expected: `PERMISSION_DENIED`.
9. **Denial-of-Wallet String Overflow**: User sends a 100KB `content` string to `/student_discursive_answers/{id}` (`max 40000`). Expected: `PERMISSION_DENIED`.
10. **AI Score Forgery on In-Progress Attempt**: Student attempts to `create` `/ai_corrections/{id}` setting `userId` to another student or for a non-existent attempt. Expected: `PERMISSION_DENIED`.
11. **Follow Spoofing**: User A tries to create `/follows/userB_userC` where `followerId != request.auth.uid`. Expected: `PERMISSION_DENIED`.
12. **Blanket Query Scraping on Private Discursive Notes**: User A queries `/discursive_revision_notes` without filtering `userId == request.auth.uid`. Expected: `PERMISSION_DENIED`.
