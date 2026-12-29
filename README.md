# InboxLens

**The human side of cybersecurity.** An interactive simulator that helps students decide what to do with a suspicious email, and shows what a warning system gains and loses when its sensitivity changes.

FTSM Interactive Learning Simulator Challenge 2026 · TK2233 Cybersecurity · English interface

**[Open the simulator](https://totolindev.github.io/signallab-hci-security/)** · [Repository](https://github.com/TotoLinDev/signallab-hci-security)

## The idea

How can a security interface help people make safer decisions without interrupting them unnecessarily?

A learner first judges individual emails, then takes the designer's side and tunes the warning rule that flags them.

## What you can do

| Activity | What you do | What you learn |
|---|---|---|
| Practice (6 emails) | Inspect the sender and link, choose an action, read the explanation | Judge by evidence and known context; verify when unsure |
| Warning design | Compare three warnings on the same email | Why visible evidence and a clear next step matter |
| Warning policy (8 emails) | Predict, move the alert threshold, trace each score and cost | Fewer missed threats can mean more false alarms |
| Transfer check (3 new cases) | Choose an action and a reason without hints | Apply the ideas to unfamiliar messages |
| My notebook | Review attempts, answer recall questions, export a record | Revisit what was missed |

Difficulty suggestions adjust after two decisions in a row, and Mira offers hints.

## Learning objectives

- Tell a display name apart from the real sender or link destination.
- Explain why HTTPS or a believable story does not prove a message is genuine.
- Choose a proportionate action, including checking through a known contact.
- Trace how a warning threshold changes missed threats and false alarms.

## Run it

Open [`dist/index.html`](dist/index.html) in a modern browser. No installation, account or server is needed.

## Competition criteria

From the [official teaching kit](https://nazatulainiabdmajid.github.io/kit-cabaran-simulator-FTSM/):

| Criterion | Marks | Where to look |
|---|---:|---|
| Concept and content accuracy | 25 | Explanations, score traces, [validation record](dist/VALIDATION.md) |
| Interactivity and functionality | 25 | Evidence inspection, adjustable threshold and costs |
| Learning value | 20 | Predict, observe, explain, transfer, recall |
| Creativity and innovation | 15 | Links a personal security decision with warning design |
| Meaningful use of generative AI | 10 | [AI design log](dist/AI-DESIGN-LOG.md) |
| Documentation and video | 5 | This page and the demo video |

## Research

- Dawkins & Jacobs (2023), [NIST Phish Scale User Guide](https://doi.org/10.6028/NIST.TN.2276): message cues and recipient context.
- Jampen et al. (2020), [review of anti-phishing training](https://doi.org/10.1186/s13673-020-00237-7): contextual feedback, progression and review.
- Egelman, Cranor & Hong (2008), [You've Been Warned](https://doi.org/10.1145/1357054.1357219): security-warning interfaces.

## Use of generative AI

Generative AI helped with scenarios, interface design, implementation, illustrations and revision. The [AI design log](dist/AI-DESIGN-LOG.md) records what was asked, what was produced and what was corrected.

## Limits

- All emails, people and domains are fictional. No link opens a real site and no credentials are collected.
- Scores, costs and cue weights are teaching examples, not a real detector or NIST ratings.
- Practice results do not prove that learning improved. Course-content review and peer trials are still to be recorded.
- Progress is stored only in the browser.

## Team

| Name | Role |
|---|---|
| LIN WANZHOU | Team lead |
| ARFAN | Team member |
| ZHANG SHENGBAI | Team member |

## Demo video

A new 2–3 minute video of the final version will be added. The [earlier demo](dist/demo.html) shows a previous interface.

## For developers

Run `node scripts/check.cjs` and `node scripts/check-sky.cjs` to check the code and the policy calculations. Editable motion and style sources are in [motion/README.md](motion/README.md) and `ui/`; rebuild with `node motion/build.cjs`. The live site is served from the `gh-pages` branch.

Challenge details: [FTSM announcement](https://www.ftsm.ukm.my/cabaransimulator/).
