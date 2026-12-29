# Peer trial

Run by: ZHANG SHENGBAI

| Code | Date | Phone and browser | Transfer result (action + reason, out of 3) | Where they got stuck or what was unclear | One suggestion |
|---|---|---|---|---|---|
| P1 | 29/12/2026 | iPhone 15, Safari | 3/3 — Reported the storage-upgrade message because the sender domain did not match the expected service and the link led to an unfamiliar sign-in page. Correctly identified the room-reservation message as legitimate because it matched a request the participant had made. Reported the placement invitation because the request was unexpected and came from an unfamiliar domain. | The participant initially hesitated about the room-reservation message because it contained an urgent deadline, but checked the sender and confirmed that the reservation matched the original request. | Add a short comparison showing that urgency alone does not make a message suspicious. |
| P2 | 29/12/2026 | Samsung A54, Chrome | 2/3 — Correctly reported the storage-upgrade message and allowed the room-reservation message after checking the known booking details. The participant incorrectly reported the placement invitation because the unfamiliar domain made the message seem suspicious even though the invitation was expected. | The participant was unsure whether an unfamiliar domain was enough to classify a message as phishing. | Add a clearer explanation that an unfamiliar domain is a warning cue, not proof that the message is malicious. |
| P3 | 29/12/2026 | Xiaomi 13, Chrome | 2/3 — Reported the storage-upgrade message because of the sign-in request and urgent deadline. Correctly allowed the placement invitation after checking the expected organisation and context. The participant incorrectly reported the room-reservation message because the deadline and booking details looked similar to a phishing message. | The participant had difficulty distinguishing a legitimate urgent reminder from a deceptive deadline because both messages used urgent language. | Make the verification steps more prominent, especially checking whether the request matches an action the user already initiated. |

## What we should change

- The simulator should explain more clearly that urgency alone is not evidence of phishing; the participant should also check whether the message matches a request they already made.
- The Transfer check feedback should distinguish between an unfamiliar domain and a confirmed malicious sender, because one participant treated an expected placement invitation as suspicious only because of the domain.
- The mobile interface should make sender details, link destinations and the original request context easier to compare during the room-reservation case.
- The explanation after each Transfer check should explicitly connect the decision to the three cases: storage upgrade, room reservation and placement invitation.
