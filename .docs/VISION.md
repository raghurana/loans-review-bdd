# Loan Applications Review System

I want to build a loan applications review system that can help streamline the process of evaluating loan applications. The system should be able to:

- list all loan applications pending review in ascending alphabetical order by application reference.
- allow reviewers to view detailed information about each application, including applicant details, loan amount requested.
- allow reviewers to approve or reject applications.

<!-- user-journey:start -->

## User journey

**Problem:** A loan reviewer needs to find pending applications and check the details before making a decision.

**Goal:** How can we help a loan reviewer evaluate each application and approve or reject it?

**Why:** To streamline the process of evaluating loan applications.

```text
START
|-- 1. Pending Applications
|   |-- View all pending applications in A–Z order by application reference.
|   |-- View each application’s reference number, name and requested amount in AUD.
|   |-- See both pending applications from the same applicant as separate entries.
|   `-- Open an application by its reference.
|-- 2. Application Details
|   |-- Review the applicant’s details.
|   `-- Check the loan amount requested.
|-- 3. Decision
|   |-- Approve the application.
|   `-- OR Reject the application.
`-- END
```

<!-- user-journey:end -->
