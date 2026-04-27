# UPSA E-Voting System - Official Todo List

This todo list is derived strictly from the [UPSA_EVoting_Complete_Documentation.docx](file:///c:/Users/akaye/Desktop/PROjects/UPSA%20Voting%20System/UPSA_EVoting_Complete_Documentation.docx).

## 🚀 Phase 1: Project Foundation & Design System
- [x] **Stabilize Project Structure**: Move `src` from `upsa-evoting` to root and consolidate configuration files.
- [x] **Branding Configuration**:
    - [x] Set Tailwind colors: `upsa-blue (#003366)`, `upsa-gold (#FFCC00)`, `upsa-navy (#001F3F)`.
    - [x] Import Typography: `Inter` and `Outfit` fonts for a premium look.
- [x] **Design Tokens**: Implement glassmorphism, subtle micro-animations, and responsive layouts.



## 🔒 Phase 2: Authentication & Domain Security
- [ ] **Supabase Google OAuth**: Enable and configure Google Provider.
- [ ] **Domain Lockdown (@upsamail.edu.gh)**:
    - [/] Implement `beforeSignIn` Edge Function.
    - [x] Implement Next.js Middleware domain check.
- [x] **Unified Sign-in UI**: Create a stunning, branded landing page with "Sign in with Google".


## 📊 Phase 3: Database & RLS Architecture
- [x] **PostgreSQL Schema**: Execute SQL for `students`, `elections`, `eligible_voters`, `candidates`, `votes`, `audit_logs`.
- [/] **RLS Policies**: Implement strict database-level security for each role.
- [/] **Vote Anonymization**: Ensure ballot secrecy while maintaining auditability.


## 🎫 Phase 4: Voter Eligibility Engine (The Gatekeeper)
- [x] **CSV Upload Interface**: Build a robust tool for Admins/EC to upload index numbers.
- [x] **Server-side Validation**: Strict checks for CSV formats and index number patterns.
- [ ] **Profile Linking**: Auto-link student index numbers to profiles on first sign-in.



## 🎓 Phase 5: Student Portal (The Voter Experience)
- [x] **Onboarding**: Profile completion (Dept, Hall, Year) and profile photo (Cloudinary).
- [x] **Personalized Dashboard**: View eligible, upcoming, and past elections.
- [x] **Candidate Discovery**: View manifestos, posters, and bios with modern cards.
- [x] **Secure Voting Engine**: Multi-step ballot with live countdowns and confirmation.






## ⚖️ Phase 6: EC & Admin Control Centers
- [x] **EC Dashboard**: Election lifecycle management (Create -> Nominate -> Vote -> Results).
- [x] **Candidate Verification**: Approve/Reject workflow with comments.
- [x] **Admin Dashboard**: System-wide user management and audit log viewer.
- [x] **Real-time Results**: SVG charts for live turnout and provisional results.




## 🛠️ Phase 7: Core Integrations
- [/] **Cloudinary**: Setup signed uploads for media.
- [ ] **Upstash Redis**: Implement rate-limiting for the voting API.
- [ ] **Resend**: Transactional email templates for vote receipts.


## ✅ Phase 8: Audit & Compliance
- [ ] **Audit Trail**: Record all administrative actions.
- [ ] **Compliance Check**: Final review against Ghana's Data Protection Act 2012.
- [ ] **Load Testing**: Verify 20,000+ concurrent user support.
