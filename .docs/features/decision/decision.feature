Feature: Decision
  As a loan reviewer
  I want to approve or reject a pending application
  So I can complete its review.

  Background:
    Given the following pending applications are available for review:
      | Application reference | Applicant | Loan amount requested |
      | A-105                 | Alex Chen | 500                   |
      | M-104                 | Jo Patel  | 400                   |
    And the loan reviewer has reviewed the application details for "M-104"

  # Rule-001
  Rule: A loan reviewer can approve a pending application

    # Example-001
    Scenario: Approve the reviewed application
      When the reviewer approves application "M-104"
      Then application "M-104" has the status "Approved"
      And only "A-105" remains on the pending application list

  # Rule-002
  Rule: A loan reviewer can reject a pending application

    # Example-002
    Scenario: Reject the reviewed application
      When the reviewer rejects application "M-104"
      Then application "M-104" has the status "Rejected"
      And only "A-105" remains on the pending application list
