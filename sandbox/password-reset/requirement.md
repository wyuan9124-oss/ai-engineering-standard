# Requirement: Password Reset

## Feature

Allow users who have forgotten their password to securely reset it via email.

## User Problem

Users who forget their password cannot access their account. Currently there is no recovery mechanism — the only option is to create a new account, losing access to existing data.

## Business Context

The login-feature (v0.2.0 validation) enables email + password authentication. Without password reset, users locked out of their accounts will abandon the service. Password reset is a baseline expectation for any authentication system.

## Success Criteria

- Users can request a password reset using their registered email
- The reset process is secure (token-based, time-limited, one-time use)
- Users can set a new password after verifying their identity
- The process prevents enumeration attacks (cannot determine if an email is registered)

## Constraints

- Must integrate with the existing login-feature backend (TypeScript, Node.js)
- Must follow AES v0.4.0 Feature Workflow with all 6 Quality Gates
