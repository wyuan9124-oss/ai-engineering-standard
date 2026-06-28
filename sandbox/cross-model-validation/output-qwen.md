# Qwen-Max Output — Cross-Model Validation

## Model
Qwen-Max (Alibaba Cloud, 百炼 DashScope API)

## Prompt Received
Same as GPT-5: Create Task Description + 3 Acceptance Criteria for GET /health endpoint

---

### Development Task Description
Implement a new GET /health endpoint in the password-reset backend. This endpoint should return a JSON response indicating the current status of the service, which will help in monitoring and ensuring the service is operational.

#### Technical Requirements
- The endpoint should be accessible via a GET request to `/health`.
- The response should be in JSON format.
- The JSON response should include at least one key: `status` with values either "OK" or "ERROR".
- Ensure that the endpoint does not require any authentication to access.

#### Acceptance Criteria
**AC-001:**
- **Given** the password-reset service is running,
- **When** a GET request is made to the `/health` endpoint,
- **Then** the response should be a JSON object containing `{ "status": "OK" }`.

**AC-002:**
- **Given** the password-reset service encounters an internal error,
- **When** a GET request is made to the `/health` endpoint,
- **Then** the response should be a JSON object containing `{ "status": "ERROR" }`.

**AC-003:**
- **Given** the password-reset service is not running,
- **When** a GET request is attempted to the `/health` endpoint,
- **Then** the client should receive an appropriate HTTP error code (e.g., 503 Service Unavailable).
