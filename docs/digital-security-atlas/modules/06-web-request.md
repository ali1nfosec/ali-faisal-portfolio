# 06 — The web request: browser to service and back / طلب الويب من المتصفح إلى الخدمة والعودة

**Stage:** 02 · Systems foundations  
**Guiding question:** Which component should enforce each rule?

## Core idea

A browser sends an HTTP request and interprets a response. A web service applies application rules and may consult a database or another service. A cookie may carry a browser-side identifier; a server may associate it with a session. Authentication identifies an account; authorization checks allowed actions. Every sensitive server-side action should enforce an appropriate permission rather than trusting the interface alone.

يرسل المتصفح طلب HTTP ويفسر الاستجابة. تطبق خدمة الويب قواعد التطبيق وقد تتصل بقاعدة بيانات أو خدمة أخرى. وقد يحمل الـCookie معرّفًا في المتصفح يربطه الخادم بجلسة. تحدد المصادقة الحساب، أما التفويض فيحدد ما يجوز له فعله. يجب أن يفرض الخادم الصلاحيات المناسبة عند كل إجراء حساس، لا أن يثق بواجهة المستخدم فقط.

## Guided practice

Draw a fictional library-booking system with browser, application, session, permission check, and data store. Mark where input is validated and where the server decides whether a user may view or change a record.

## Reflection

If a button is hidden in the browser, does that prove the server blocks the action? What additional evidence would be needed in an authorized test environment?

## References

[MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [MDN: Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) · [MDN: Authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication) · [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)
