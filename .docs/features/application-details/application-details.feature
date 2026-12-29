Feature: Application Details
  As a loan reviewer
  I want to check who applied and how much they asked to borrow
  So I can evaluate the application before making a decision.

  Background:
    Given the following pending applications are available for review:
      | Application reference | Applicant | Loan amount requested |
      | A-105                 | Alex Chen | 500                   |
      | M-104                 | Jo Patel  | 400                   |

  # Rule-001
  Rule: The application details identify the applicant

    # Example-001
    Scenario: Check who applied for the loan
      When the reviewer chooses "M-104" from the pending applications
      Then the application details show "Jo Patel" as the applicant

  # Rule-002
  Rule: The application details show the amount requested on that application

    # Example-002
    Scenario: Check how much the applicant asked to borrow
      When the reviewer chooses "M-104" from the pending applications
      Then the application details show a loan amount requested of 400
