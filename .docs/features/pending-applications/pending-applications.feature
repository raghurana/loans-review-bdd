Feature: Pending Applications
  As a loan reviewer
  I want to find and open pending applications by reference
  So I can review applications that still need a decision.

  # Rule-001
  Rule: List all and only pending applications in A–Z order by application reference

    # Example-001
    Scenario: Pending applications appear in reference order without decided applications
      Given the following loan applications are on file:
        | Application reference | Status   |
        | Z-103                 | Pending  |
        | B-102                 | Approved |
        | A-105                 | Pending  |
        | R-101                 | Rejected |
        | M-104                 | Pending  |
      When the loan reviewer views the pending applications
      Then the reviewer sees exactly these application references in order:
        | Application reference |
        | A-105                 |
        | M-104                 |
        | Z-103                 |

    # Example-002
    Scenario: Every application has a decision
      Given the following loan applications are on file:
        | Application reference | Status   |
        | B-102                 | Approved |
        | R-101                 | Rejected |
      When the loan reviewer views the pending applications
      Then the pending application list is empty

  # Rule-002
  Rule: A loan reviewer can open a pending application from the list by its reference

    # Example-003
    Scenario: Open the chosen application rather than the first one listed
      Given the loan reviewer is viewing these pending applications:
        | Application reference |
        | A-105                 |
        | M-104                 |
      When the reviewer chooses "M-104" from the pending applications
      Then the reviewer sees the application details for "M-104"

  # Rule-003
  Rule: Each pending application shows its reference, the applicant's name and the requested amount in AUD

    # Example-004
    Scenario: The reviewer can see who requested each loan and how much they requested
      Given the following loan applications are on file:
        | Application reference | Status  | Applicant name | Requested amount (AUD) |
        | M-104                 | Pending | Priya Shah     | 18000                  |
        | A-105                 | Pending | Sam Lee        | 7500                   |
      When the loan reviewer views the pending applications
      Then the reviewer sees these pending applications in order:
        | Application reference | Applicant name | Requested amount (AUD) |
        | A-105                 | Sam Lee        | 7500                   |
        | M-104                 | Priya Shah     | 18000                  |

  # Rule-004
  Rule: Pending applications from the same applicant appear as separate entries

    # Example-005
    Scenario: One applicant has two applications awaiting a decision
      Given Sam Lee has two pending applications with references "A-105" and "M-104"
      When the loan reviewer views the pending applications
      Then the reviewer sees exactly these application references in order:
        | Application reference |
        | A-105                 |
        | M-104                 |
