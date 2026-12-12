# 05 — Networks: names, routes & conversations / الشبكات: أسماء ومسارات ومحادثات

**Stage:** 02 · Systems foundations  
**Guiding question:** How does a name become a request that can travel?

## Core idea

DNS returns records associated with names. IP provides addressing and packet delivery, not guaranteed application success. TCP offers a reliable ordered byte stream; UDP sends datagrams without TCP’s built-in delivery guarantees. These are different layers and trade-offs. A home router commonly connects local devices to an internet provider; its interfaces, supported features, and update process vary by model.

يعيد DNS سجلات مرتبطة بالأسماء. ويوفر IP عنونة ونقلًا للرزم، لكنه لا يضمن نجاح التطبيق. يقدم TCP تدفق بايتات مرتبًا وموثوقًا، بينما يرسل UDP رزمًا دون ضمانات TCP نفسها. هذه طبقات ومفاضلات مختلفة. ويربط راوتر المنزل الأجهزة بمزود الإنترنت عادةً؛ وتختلف واجهاته وخصائصه وتحديثاته حسب الطراز.

## Guided practice

Explain a fictional request path aloud: a person enters a domain name, a resolver finds relevant records, the device communicates through networks, and an application handles the request. Add a note that caching and protocol versions can change the details.

For a router you own, read the manufacturer’s current manual before reviewing its administrator password, firmware updates, guest network, and Wi‑Fi security options. Do not scan other networks.

## Reflection

What does “reliable delivery” mean at the transport layer, and what does it not tell us about the application’s response?

## References

[RFC 1034: DNS concepts](https://www.rfc-editor.org/rfc/rfc1034.html) · [RFC 1122: communication layers](https://www.rfc-editor.org/rfc/rfc1122.html) · [RFC 9293: TCP](https://www.rfc-editor.org/rfc/rfc9293.html) · [MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
