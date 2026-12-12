# Observation, validation, impact, and remediation / الملاحظة والتحقق والأثر والمعالجة

This companion note prevents an important reporting mistake: treating an alert, unusual response, or category label as proof of a vulnerability.

## Four distinct statements

- **Observation:** what was directly seen, with time and environment.
- **Validation:** what a bounded, authorized check established about the behavior.
- **Impact:** what could happen to a person or system, supported by evidence rather than imagination.
- **Remediation:** a design or operational change intended to address the underlying cause, followed by a safe verification of the fix.

هذه مفاهيم مختلفة: **الملاحظة** ما شوهد مباشرة؛ **التحقق** ما أثبته فحص محدود ومصرح؛ **الأثر** ما قد يحدث بدليل لا بتخمين؛ **المعالجة** تغيير يعالج السبب ويتبعه تحقق آمن من الإصلاح.

## Example

A fictional scanner reports a possible exposed record. That message is an observation, not proof that another person’s information is accessible. In a designated lab, a tester may verify the condition with synthetic data and approved accounts. On a real service, follow the written scope and stop if sensitive data appears. Report the minimum necessary evidence and state what has not been verified.

## References

[OWASP WSTG v4.2](https://wstg.owasp.org/v4.2/) · [OWASP Top 10:2025](https://top10.owasp.org/2025/en/) · [CWE](https://cwe.mitre.org/about/index.html)
