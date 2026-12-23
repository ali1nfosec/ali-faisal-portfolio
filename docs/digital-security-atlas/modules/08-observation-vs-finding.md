# Observation, validation, impact, and remediation / الملاحظة والتحقق والأثر والمعالجة

This companion note prevents an important reporting mistake: treating an alert, unusual response, or category label as proof of a vulnerability.

## Four distinct statements

- **Observation:** the behavior directly seen, recorded with its time and environment. An alert or unusual response is an observation, not yet a confirmed finding.
- **Validation:** what a bounded check in an authorized environment established about that behavior. State the test conditions and limits.
- **Impact:** the consequence supported by the evidence. Distinguish a demonstrated effect from a plausible but untested consequence.
- **Remediation:** a proposed or implemented change intended to address the cause. Report the fix as verified only after a separate, safe check confirms it.

هذه مراحل منفصلة: **الملاحظة** سلوك شوهد مباشرة مع وقته وبيئته؛ **التحقق** ما أثبته فحص محدود ومصرح مع بيان شروطه وحدوده؛ **الأثر** نتيجة يسندها الدليل، مع التمييز بين أثر ثبت وآخر محتمل؛ **المعالجة** تغيير مقترح أو منفذ لمعالجة السبب، ولا يوصف الإصلاح بأنه متحقق إلا بعد فحص آمن مستقل.

## Example

A fictional scanner reports a possible exposed record. Record the alert as an observation; it does not establish that another person’s information is accessible. In a designated lab, a tester may validate the behavior with synthetic data and approved accounts, then describe only the impact supported by that evidence. A proposed fix remains a proposal until a safe check verifies it. On a real service, follow the written scope and stop if sensitive data appears. Report the minimum necessary evidence and the limits of the check.

## References

[OWASP WSTG v4.2](https://wstg.owasp.org/v4.2/) · [OWASP Top 10:2025](https://top10.owasp.org/2025/en/) · [CWE](https://cwe.mitre.org/about/index.html)
