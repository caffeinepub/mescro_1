# MesCro

## Current State
New project with no existing application files.

## Requested Changes (Diff)

### Add
- Full marketing homepage with Hero, How It Works, Features, Benefits (MSMEs + Lenders), and CTA sections
- Login page with separate tabs for MSME and Lender login, role-based routing after auth
- MSME Dashboard: credit score gauge (300-900), loan eligibility panel, loan marketplace comparison table, financial health charts (revenue trend, cashflow, risk rating)
- Lender Dashboard: list of loan requests from MSMEs, borrower credit scores, approve/reject/propose actions
- About page, Security page, Contact page
- Footer with nav links
- Role-based access control (MSME user vs Lender user)

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: user authentication with roles (msme, lender), mock credit score data per user, mock loan offers, mock loan requests for lenders, approve/reject/propose actions
2. Frontend: multi-page React app with React Router; Homepage, Login, MSME Dashboard, Lender Dashboard, About, Security, Contact pages
3. MSME Dashboard: animated credit score gauge, eligibility card, loan comparison table with Apply Now, recharts for financial health
4. Lender Dashboard: loan request table with approve/reject/propose buttons
5. Responsive layout with top nav, footer
6. Prototype/mock data used throughout (no live integrations)
