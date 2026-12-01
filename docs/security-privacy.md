# Security & Privacy Boundary

## What is being protected?

In a real deployment, the important assets would include volunteer contact information, task history, initiative operations, and any beneficiary information. This prototype stores none of those real assets. It uses fictional names and fictional workflow records so the interface can be tested without creating a privacy incident.

## Threat vocabulary

- **Threat:** a person, event, or condition that could cause harm.
- **Vulnerability:** a weakness that could be exploited.
- **Risk:** the combination of likelihood and impact.
- **Impact:** the harm if the event occurs.
- **Control:** a measure that reduces likelihood or impact.

## Threat table

| Scenario | Why it matters | Prototype response | Production requirement |
|---|---|---|---|
| A viewer sees sensitive records | Privacy loss | Fictional data and visible role boundary | Server-side authorization and database row rules |
| A user enters unexpected input | Corruption or injection | Required fields, limits, escaped output | Schema validation, parameterized queries, output encoding, tests |
| Browser storage is lost | Operational loss | Reset-demo wording | Durable backup, recovery test, retention policy |
| Audit log exposes too much | Secondary privacy leak | Short fictional event text | Minimal structured logs with access control and retention |
| Shared device retains state | Next user sees prior demo | Reset control and fictional-only policy | Session management, logout, storage policy, device guidance |
| A task link is guessed | Broken access control | No real API or protected data | Enforce authorization on every server request |

## Privacy by design choices

1. **Data minimization:** the demo does not ask for identity documents, phone numbers, addresses, or beneficiary case details.
2. **Purpose limitation:** fields support volunteer operations and nothing more.
3. **Fictional data:** all seed records are invented.
4. **Separation:** the prototype does not merge volunteer operations with sensitive beneficiary records.
5. **Transparency:** the limitation appears beside the demo controls and in the documentation.
6. **User control:** reset clears the local demo state and reloads fictional seed data.

## Role-based access boundary

The role selector is a teaching device. It changes which client-side controls appear and which demo actions are accepted. It is not authentication and it is not authorization enforced by a server. A real system must authenticate the person, authorize the action on the server, validate the record again, and avoid relying on hidden buttons.

## Backups and recovery

`localStorage` is convenient for a zero-backend demonstration but can be cleared, copied by another script on the same origin, or lost with the browser profile. It is not an institutional backup. A production architecture would define recovery point objectives, retention, encryption at rest, access controls, a backup location, and a tested restoration procedure.

## Safe testing boundary

Only fictional data and local demo behavior should be tested. No one should enter a real password, OTP, identity document, beneficiary record, or private organization data into this prototype.
