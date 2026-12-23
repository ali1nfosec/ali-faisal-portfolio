# Project workbook / كراسة المشروع

Use this workbook for study, a classroom activity, or a small portfolio artifact. Keep every example fictional unless you have clear permission. Do not put passwords, access tokens, personal records, internal screenshots, or details that could identify someone in a public repository.

استخدم هذه الكراسة للتعلم أو نشاط صفّي أو أثر صغير في ملف الأعمال. اجعل الأمثلة خيالية ما لم يكن لديك إذن واضح. لا تضع كلمات مرور أو رموز وصول أو سجلات شخصية أو لقطات داخلية أو تفاصيل تكشف هوية شخص في مستودع عام.

## Part A — Observe the service

**Service name:**  
**Who uses it?**  
**What task does it help them complete?**  
**What information is truly needed?**  
**What should never be collected?**  
**Which assumptions need verification?**

Describe a service such as a fictional school-club registration page, community book catalog, or appointment scheduler. Avoid cloning a real organization’s sign-in page or using its branding.

## Part B — Draw the system

Sketch the person, device/browser, network, web service, identity/session mechanism, data store, and any outside service. Draw arrows for data and label the direction and purpose. Mark trust boundaries where data enters or leaves a component. This is a conceptual model, not a real network map.

## Part C — Think about risk

| Asset | Threat or failure | Weakness or assumption | Possible impact | Safeguard | What remains uncertain? |
|---|---|---|---|---|---|
| Fictional example: appointment reminder | A message is mistaken for an official request | Sender identity is not independently verified | A person reveals account information | Official app or known contact route; avoid requesting secrets by message | What notification channel does the service actually use? |

Risk is context-specific. Avoid invented percentages or unsupported severity numbers. Explain your reasoning in words.

## Part D — Make design choices

- Which data can be avoided or deleted earlier?
- How does the service check identity, and how does it separately check permission?
- What happens after account recovery or device loss?
- Which errors are safe to show to users?
- What should be logged for response, and what personal data should not be logged?
- How can a user report a problem without exposing more information?

## Part E — Write a bounded practice plan

Use one of these: a fictional tabletop scenario, a local toy implementation, or an established learning lab. Write down the authorized environment and its rules before practicing. Define a stop condition, test accounts/data, and the minimum observation needed to answer the learning question. If the plan involves a third-party system and permission is not explicit, change the plan to a simulation.

## Part F — Publish a transparent learning note

Suggested structure:

1. **Question:** What were you trying to understand?
2. **Scope and environment:** What was simulated, owned, or explicitly authorized?
3. **Method:** What safe conceptual or practical work did you perform?
4. **Observation:** What did you actually observe?
5. **Verification:** What bounded check confirmed or refuted the observation, and what was outside its scope?
6. **Impact:** What consequence is demonstrated, and what remains only potential?
7. **Remediation or design response:** What change could address the cause, and how could an authorized person check the fix?
8. **Limitations:** What did you not test or verify?
9. **Sources:** Link the primary references and include their access date.

Do not describe a proposed improvement as implemented, or an unverified possibility as a confirmed vulnerability. A small artifact that shows careful scope, reasoning, and honest limitations is better evidence of learning than inflated claims.
