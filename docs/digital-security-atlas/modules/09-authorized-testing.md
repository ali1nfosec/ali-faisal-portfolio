# 09 — Authorized testing & bug bounty / الاختبار المصرّح وصيد الثغرات

**Stage:** 03 · Authorized testing  
**Guiding question:** Who authorized this work, and exactly what did they authorize?

## Core idea

A penetration test is a bounded assessment performed under an agreement. A bug-bounty or vulnerability-disclosure program publishes its own scope, eligibility rules, prohibited activities, reporting channel, and disclosure expectations. Permission is not inferred from a public website or a brand name. Scope may be limited to named domains, dates, accounts, or methods; ask before interacting with an ambiguous asset.

اختبار الاختراق تقييم محدود يجري بموجب اتفاق. ينشر برنامج صيد الثغرات أو الإفصاح نطاقه وشروط الأهلية والأنشطة الممنوعة وقناة الإبلاغ وتوقعات الإفصاح. لا يُستنتج الإذن من ظهور الموقع للعامة أو اسم العلامة. قد يقتصر النطاق على نطاقات أو تواريخ أو حسابات أو أساليب مسماة؛ اسأل قبل التعامل مع أصل غير واضح.

## Guided practice

Read a program policy without touching its target. Write the in-scope assets, exclusions, allowed process, stop conditions, and reporting route. Cite the policy date or version. Treat any uncertainty as a reason to pause.

## Reflection

What would you do if a test unexpectedly revealed another person’s data? How could a report prove the issue without copying sensitive records?

## References

[HackerOne Safe Harbor FAQ](https://docs.hackerone.com/en/articles/8494502-safe-harbor-overview-faq) · [NASA VDP example](https://bugcrowd.com/engagements/nasa-vdp) · [OWASP WSTG](https://wstg.owasp.org/v4.2/)
