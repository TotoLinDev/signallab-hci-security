# Hand-checked trace table

Checked by: ZHANG SHENGBAI  
Date: 29/12/2026

Weights: unfamiliar domain +3, sign-in or sensitive detail +3, urgent deadline +1, unexpected task +2.  
Rule: warn when score >= threshold.

| Email | My score (by hand) | Warn at 4? | Warn at 2? | Same as screen? |
|---|---:|:---:|:---:|:---:|
| P1 | 3 + 3 + 1 + 2 = 9 | Yes | Yes | Yes |
| L1 | 0 + 0 + 0 + 0 = 0 | No | No | Yes |
| P2 | 3 + 3 + 1 + 0 = 7 | Yes | Yes | Yes |
| L2 | 0 + 0 + 1 + 0 = 1 | No | No | Yes |
| P3 | 3 + 0 + 1 + 0 = 4 | Yes | Yes | Yes |
| L3 | 0 + 3 + 0 + 0 = 3 | No | Yes | Yes |
| P4 | 0 + 0 + 0 + 2 = 2 | No | Yes | Yes |
| L4 | 3 + 0 + 0 + 2 = 5 | Yes | Yes | Yes |

## Threshold summary

| Threshold | Threats warned | Threats missed | False alarms | Cost (miss 5, interruption 1) | Same as screen? |
|---:|---:|---:|---:|---:|:---:|
| 4 | 3: P1, P2, P3 | 1: P4 | 1: L4 | 1 × 5 + 1 × 1 = 6 | Yes |
| 2 | 4: P1, P2, P3, P4 | 0 | 2: L3, L4 | 0 × 5 + 2 × 1 = 2 | Yes |

At threshold 4, P4 is missed because its score is 2 and the rule uses `score >= threshold`. P3 is warned because its score is exactly 4. L4 is a false alarm because its score is 5, even though it is legitimate.

At threshold 2, P4 is warned because its score is exactly 2. L3 is also warned because its score is 3. L4 remains a false alarm. Therefore, lowering the threshold from 4 to 2 catches P4, but it also adds one new false alarm: L3.

## Boundary cases

| Setting | What I expected | What the screen showed |
|---|---|---|
| Threshold 0 | Every message should be warned because every score is at least 0. This gives 4 threats warned, 0 threats missed, 4 false alarms and cost 4 × 1 = 4. | All 8 messages are warned. The result is 4 threats warned, 0 threats missed, 4 false alarms and cost 4. |
| Threshold 10 | No message should be warned because the highest score is 9. This gives 0 threats warned, 4 threats missed, 0 false alarms and cost 4 × 5 = 20. | No message is warned. The result is 0 threats warned, 4 threats missed, 0 false alarms and cost 20. |
| Both costs 1 | With threshold 4, the cost is 1 missed threat × 1 + 1 false alarm × 1 = 2. With threshold 2, the cost is 0 × 1 + 2 × 1 = 2. | Threshold 4 gives cost 2, and threshold 2 also gives cost 2. |
| Both costs 10 | With threshold 4, the cost is 1 × 10 + 1 × 10 = 20. With threshold 2, the cost is 0 × 10 + 2 × 10 = 20. | Threshold 4 gives cost 20, and threshold 2 also gives cost 20. |

## Observation

The threshold affects the trade-off between missed threats and unnecessary interruptions. Lowering the threshold from 4 to 2 catches P4, but it also adds L3 as a false alarm. This happens because L3 contains a sign-in or sensitive-detail cue worth 3 points, even though the password reset was requested by the user and is legitimate.

The scoring rule is based only on visible surface cues. P4 has a compromised familiar account, but that hidden fact is not included in the score. Conversely, L4 is an approved survey on an unfamiliar platform, so the rule treats it as suspicious even though it is legitimate.

Therefore, a warning score is evidence for further checking, not proof that a message is phishing.
