# 03 — Digital identity & safer accounts / الهوية الرقمية وحسابات أكثر أمانًا

**Stage:** 01 · Everyday resilience
**Guiding question:** What keeps an account recoverable as well as harder to misuse?

## Core idea

An account includes its primary sign-in, recovery channels, active sessions, trusted devices, and support path. Use unique passwords; consider a reputable password manager. Where supported, choose an appropriate multi-factor method and protect recovery codes. Passkeys can resist many phishing attacks, but device protection and recovery remain important. Never give a sign-in code to an unexpected caller or message.

يشمل الحساب تسجيل الدخول ووسائل الاسترداد والجلسات النشطة والأجهزة الموثوقة وقناة الدعم. استخدم كلمات مرور فريدة، ويمكن لمدير موثوق أن يساعدك. فعّل أسلوب مصادقة متعددة العوامل يناسبك، واحمِ رموز الاسترداد. وقد تقاوم مفاتيح المرور أنواعًا كثيرة من التصيد، لكن حماية الجهاز والاسترداد مهمان أيضًا. لا تعطِ رمز دخول لمن تواصل معك دون توقع.

## Guided practice

Using the provider’s official app or typed-in address, review one account you own: recovery email/phone, MFA availability, signed-in devices, and backup options. Do not record secrets in your notes.

## Reflection

If your phone were lost, what trusted route would let you recover the account? Is your recovery email protected as well?

## References

[CISA strong passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords) · [CISA MFA](https://www.cisa.gov/secure-our-world/turn-mfa) · [Google Safety Center: Authentication](https://safety.google/intl/en_us/safety/authentication/) · [FTC account recovery guidance](https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account)

**Source caveat:** the linked CISA awareness pages identify themselves as archived. Use them for introductory principles only and consult the service provider’s current instructions.

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** عند إعداد مفتاح المرور، ينشئ مدير المفاتيح زوجًا تشفيريًا: يحتفظ بالمفتاح الخاص، ويسجّل الموقع المفتاح العام. عند الدخول، يرسل الموقع تحديًا، فيوقّع مدير المفاتيح ردًا عليه بعد أن تفتح المفتاح ببصمة أو رمز جهازك؛ ثم يتحقق الموقع من التوقيع. ولأن بيانات الاعتماد مرتبطة بالموقع الأصلي، لا تستطيع صفحة مقلدة استخدامها لتسجيل الدخول إلى حسابك الحقيقي.

**English:** When you set up a passkey, its manager creates a key pair: it keeps the private key, while the service registers the public key. At sign-in, the service sends a challenge; after you unlock your passkey with your device’s fingerprint or PIN, the manager signs a response that the service verifies. Because the credential is scoped to the genuine site, a look-alike page cannot use it to sign in to your real account.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: يصل إلى طالب رابط يقول إنه يفتح بوابة المدرسة، لكن عنوان الصفحة مختلف عن العنوان الرسمي. يغلق الصفحة ويفتح البوابة من مدخلها المعروف، ثم يسجّل الدخول بمفتاح المرور المسجل لها.

**English:** Fictional example: A student receives a link that claims to open the school portal, but the page address differs from the official one. The student closes it, opens the portal through its known official route, and signs in with the passkey registered for it.

### Try it / تطبيق آمن

**العربية:** اختر حسابًا واحدًا وفكّر دون فتحه: ما الموقع أو التطبيق الرسمي الذي يخصه؟ وأين يُحفظ مفتاح مروره، وما طريق الاسترداد إذا فقدت الجهاز؟ لا تكتب أي سر؛ ضع علامة ذهنية على نقطة تحتاج إلى مراجعتها لاحقًا.

**English:** Pick one account and think it through without opening it: what is its official site or app, where is its passkey kept, and how could you recover the account if you lost the device? Do not write down any secret; note mentally what you may need to review later.

### Common mix-up / التباس شائع

**العربية:** مفتاح المرور ليس كلمة مرور تُكتب على الهاتف؛ ففتح الجهاز يجيز توقيعًا تشفيريًا، ولا يرسل الموقعَ المفتاحَ الخاص نفسه.

**English:** A passkey is not a password typed on your phone: unlocking the device authorizes a cryptographic signature, while the private key itself is not sent to the site.

### Quick check / سؤال سريع

**العربية:** تصل رسالة برابط إلى صفحة تشبه بوابة المدرسة، ولديك مفتاح مرور مسجل للبوابة. ما التصرف الأفضل؟

A. أدخل كلمة المرور ما دام الشعار مألوفًا.
B. افتح البوابة بعنوانها الرسمي واستخدم مفتاح المرور.
C. أرسل رمز الدخول إلى مرسل الرابط للتحقق.

**English:** A message links to a page that looks like your school portal, and you have a passkey registered for the portal. What is the best choice?

A. Enter your password if the logo looks familiar.
B. Open the portal at its official address and use the passkey.
C. Send the sign-in code to the link sender for verification.

**Answer / الإجابة:** B. الخيار الثاني يوجّهك إلى الموقع الذي سُجّل له مفتاح المرور، حيث يستطيع الموقع التحقق من توقيعه. صفحة تشبه البوابة لا تكتسب هذه القدرة بمجرد نسخ شكلها.

**Feedback:** The second choice takes you to the site for which the passkey was registered, where the service can verify its signature. A page does not gain that ability just by copying the portal’s appearance.

### Selected reference / المرجع المختار

**FIDO Passkeys: Passwordless Authentication | FIDO Alliance** — FIDO Alliance

- **Type / النوع:** مادة تعليمية / Educational resource
- **Why it supports this lesson / صلته بالدرس:** تشرح الصفحة مفاتيح المرور بوصفها بيانات اعتماد تشفيرية، وتذكر أزواج المفاتيح ومقاومة التصيد؛ لذلك تسند مباشرة شرح ارتباط المفتاح بالموقع وآلية تسجيل الدخول.
- **English:** The page explains passkeys as cryptographic credentials, including key pairs and phishing resistance, directly supporting the lesson’s explanation of site binding and sign-in.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://fidoalliance.org/passkeys/](https://fidoalliance.org/passkeys/)
