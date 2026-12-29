# InboxLens — Generative AI Design and Verification Log

This is a concise account of work in the originating Codex conversation. It is not a verbatim prompt transcript. Preserve the conversation or add a suitable excerpt if the organiser requests prompt evidence.

## Actual tools and sources

- **Generative AI:** Codex, used for planning, scenario and explanation drafts, interface design, implementation and revision.
- **Reference discovery:** web research and direct review of the competition teaching kit.
- **Scopus AI / NotebookLM:** used on 5 November 2026 through UKM Library and the student’s research notebook; see the research follow-up below. The initial prototype predates this step.
- **Human course validation:** pending. AI review cannot stand in for a classmate or lecturer.

## Prompt examples

These are copied from records kept in this repository.

**Literature search (Scopus AI, 5 November 2026).** The full question and the screening of its answers are in the research follow-up below.

**Image generation (8 November 2026).** Shared prompt for cases 03 and 06:

> Use case: stylized-concept. Asset: premium editorial 3D illustration for a university cybersecurity learning exhibition. Cinematic still life of beautifully crafted real objects, sophisticated product photography, crisp sculpted edges, satin metal, translucent glass and textured paper. Mature design studio aesthetic, NOT cute clay, NOT toy-like, NOT cartoon. One striking large cohesive object composition on a seamless richly colored studio backdrop and floor, subtle matching grounded shadow, directional softbox lighting with a thin rim light. Landscape composition, complete objects comfortably inside frame, generous 10% margin. No people, no faces, no typography, no readable letters, no watermarks, no warning symbols, no locks or shields, no verdict or danger cues. Subject:

Subject added for case 06:

> Cobalt blue and periwinkle studio setting. A large three-dimensional frosted glass web browser panel with a clearly separated empty address bar. A sculptural magnifying glass with chrome rim enlarges a small part of the address bar; a small glass globe with longitude latitude lines rests beside it. Browser panel and address bar are dominant, recognizable symbols of a web domain. No URL or text.

The [full prompt set](https://github.com/TotoLinDev/signallab-hci-security/blob/main/motion/assets/exhibition/README.md) is in the repository. Later versions replaced these illustrations; see the [current photo record](https://github.com/TotoLinDev/signallab-hci-security/tree/main/ui/photos).

**Simulator building.** The staged instructions (foundation, predict first, avatar, repetition, difficulty levels) are summarised in [Teacher steps](TEACHER-STEPS.md). They are summaries, not word-for-word prompts.

## Iteration record

| Stage | User intent / working instruction (paraphrase) | AI contribution | Critique or verification decision |
|---|---|---|---|
| Select scope | Build a competition simulator for cybersecurity and HCI; choose phishing recognition and security interfaces | Proposed fictional campus-email scenarios and warning comparisons | Keep one coherent concept: support for human security decisions |
| Build foundations | Make the simulator interactive and usable in English | Produced the inbox, warning styles, evidence inspection and immediate explanations | Keep message evidence fixed when presentation changes; use fictional domains |
| Add learning support | Include recall, practice records and difficulty support | Added staged cases, feedback, recall and local reporting | Preserve first attempts when retrying; report actual observations rather than generated performance gains |
| Test the first build | Exercise the learner journey and export | Assisted with browser checks and inspection of exported records | Checked six scenarios, retry, reload, recall and narrow-screen layout; corrected view-transition timing handling |
| Recheck the rubric | Optimise against the official competition requirements | Compared the prototype with the six weighted criteria | Confirmed creativity is 15 points; accuracy, functionality and learning value together are 70 |
| Strengthen the simulation | Make the causal rule and design trade-off observable | Added a policy laboratory with a finite synthetic batch, adjustable threshold, trace and costs | Expose the rule and all assumptions; never describe fixture outcomes as real detector performance |
| Improve assessment and feedback | Separate supported practice from fresh application | Added a Transfer check with new cases, action plus reason, and feedback after the full set | Keep first transfer run separate; avoid giving away the answer before recording the judgement |
| Correct oversimplified judgement | Avoid labelling reasonable safety behaviour as dangerous | Revised feedback to distinguish preferred action, safe alternative and a decision to revisit | Independent verification can be safe even when reporting is the scenario's preferred action |

## Research-to-feature decisions

- **NIST TN 2276:** prompted attention to message cues and recipient context. The implementation's levels and numerical cue weights are our teaching design, not the NIST rating method.
- **Egelman, Cranor & Hong (CHI 2008):** motivated comparison of warning interfaces. Our text variants do not reproduce the experiment, and its measured outcomes are not transferred to this app.
- **Original design decision:** connect an individual's inbox judgement with a designer's sensitivity/cost trade-off, then use a fresh transfer task to revisit the principle.

## Important limitations caught during review

1. **Guidance can reveal an answer.** A successful guided decision is practice evidence, not unaided detection ability. The fresh Transfer check withholds explanations until the set is complete.
2. **Safe alternatives exist.** Feedback distinguishes an intended target action from another reasonable way to avoid risk, rather than treating all non-target answers as unsafe.
3. **Numbers can imply unwarranted certainty.** Policy counts come only from the disclosed synthetic fixtures. Cost units reflect chosen weights; neither is a real-world risk estimate.
4. **Familiarity changes performance.** First runs and retries must remain distinguishable. A before/after difference alone is not a causal effect.
5. **AI-written content still needs course review.** Scenario rationale, terminology and the toy model's limits require verification against the actual course material.

## Evidence still to be added

- The course source that confirms each main concept.
- At least one peer observation, the change it led to and the recheck result.
- Lecturer review status and date, if a review takes place.
- The final version shown in the demo video.

## Research follow-up — 5 November 2026

Course confirmed by participant: **TK2233 Cybersecurity**. Lecture-specific coverage remains unverified.

Actual search route: UKM Library e-resources → MyLOFT → Scopus → Scopus AI. Search question: “What interactive simulation-based or gamified tools have been evaluated for teaching university students phishing recognition and human-centred cybersecurity? Which features, such as immediate feedback, URL inspection, contextual warnings and retrieval practice, improved learning or transfer, and what limitations did the studies report?”

Screening correction: Scopus AI reference 8, *Phishing URL Classification in Cybersecurity Education: A Comparative Study of RF, SVM, DT, and LR*, evaluates ML models. Its model accuracy is not evidence of human learning gains. Reference 9, Köhler et al. (2024), DOI 10.1007/978-3-031-61489-7_15, concerns a human study; only its abstract and publisher preview were inspected, so no full-text review is claimed.

Citation follow-up from reference 9 identified the open-access review **Jampen et al. (2020), DOI 10.1186/s13673-020-00237-7**. Relevant full-text sections were read. The publisher PDF was downloaded locally. NotebookLM could not import its web/PDF URLs, and direct file upload lacked browser permission. Its full PDF text was extracted without AI summarisation and imported using Copied text; one usable source was confirmed. No Libquest request was made because this review is openly available.

Research-to-design check (review sections: Feedback, Knowledge retention, Implications for anti-phishing training tools): contextual explanations support the existing decision feedback; progression supports the difficulty guidance; recurring training motivates later follow-up, which the current same-session recall does not measure. These are design links, not measured effects of InboxLens.

NotebookLM was asked to provide a cited evidence table, separate findings from design proposals, suggest three elements and finish with a five-line Prompt 1 summary. The notebook remains in the participant’s account; its contents are not publicly shared.

Extraction review: NotebookLM produced a cited table and three suggested elements, but also proposed campus-directory integration, DNS changes and a CRI diagnostic, exceeding the standalone teaching scope. Its page ranges were not independently verified. These suggestions were rejected; section names are used for verification. A follow-up asks for exactly five short lines confined to fictional, offline teaching interactions.

The revised five-line answer was received and saved as a NotebookLM note. Reviewed design bridge for the next implementation prompt:

1. Let TK2233 learners inspect fictional senders and destinations.
2. Explain the evidence after a decision.
3. Offer difficulty choices with performance-based guidance.
4. Provide recall and plan a later follow-up session.
5. Check application on fresh cases, recording actions and reasons.

These lines are reviewed design adaptations. In particular, NotebookLM suggested quarterly testing; the current app does not schedule it. A short fresh-case exercise is descriptive evidence, not a validated transfer measure. NotebookLM’s response does not establish that the paper studies TK2233 or endorses this app.

## Information observatory visual redesign — 8 November 2026

The participant requested a more distinctive visual identity and literal, case-specific images, then approved implementation of the planned redesign. Codex assisted with a dark mail-exhibit hero, editorial case composition, typography, responsive styles, GSAP transitions and original procedural Three.js geometry. The learning content and policy calculations were retained.

The built-in image-generation tool produced six new product-style illustrations from case keywords: student identity/account, library, scholarship money, timetable, research invitation and web domain. Research uses an invitation rather than assuming a laboratory discipline. Artwork is decorative and does not encode case verdicts or real destinations. It is not evidence that a sender or message is authentic. Original PNGs, optimized JPEGs and the exact prompts are in [the source image record](https://github.com/TotoLinDev/signallab-hci-security/blob/main/motion/assets/exhibition/README.md). Earlier images are preserved in the source tree.

Browser checks covered topic matching, selected practice/experiment flows, responsive widths, motion preferences and a simulated WebGL fallback. They demonstrate software behavior, not improved learning or teacher assessment. See [the validation record](VALIDATION.md) for scope and pending human review.


## Sky Cobalt redesign — 22 December 2026

The participant selected the light-blue visual direction and approved implementation following a comparison against the official challenge kit. Codex applied the approved campus-photo assets, a consistent cobalt theme, accessible focus and optional motion, a responsive route structure, practice progress and evidence feedback. The update restores visible DDA guidance, missed-item recall and practice statistics, adds clearer prediction, calculation and comparison controls, and documents validation status. Real case data, authored thresholds, warning variants, transfer scoring and the storage key remain intact. The design was implemented in the standalone application, not only a concept board. The previous video files were preserved unchanged. Actual peer/lecturer reviews and final visual browser validation remain pending.

## Desktop editorial refinement — 22 December 2026

Following the desktop interaction audit, the participant requested another refinement pass. Codex revised the typography, homepage hierarchy, experiment previews, 3D materials and the warning-policy layout to reduce visual clutter. Six new AI-generated editorial campus illustrations replace the former product-style imagery; the library illustration is retained. See [the photo record](https://github.com/TotoLinDev/signallab-hci-security/tree/main/ui/photos) for the visual briefs and provenance. The same prediction gate, score fixtures, cost controls, comparison and learning records are retained. No new competition video or learner-study result was produced in this pass.

## Interaction motion refinement — 23 December 2026

The participant requested the installed **transitions-dev** skill. Selected Transitions.dev recipes (button press/hover, sliding navigation, panel reveal, subtle digits, native accordion, dropdown, modal and toast) are integrated into InboxLens, with a two-axis FLIP adaptation for existing policy message routing. The selected CSS snippets retain their reduced-motion guards; timing and easing are shared semantic tokens. Copyright © 2026 Jakub Antalik / Transitions.dev; [terms](https://transitions.dev/terms.html). These are used within this website, not redistributed as an animation collection. The Three.js field desk and educational clue motion remain; duplicate GSAP button, warning-preview, modal and toast entrances are removed. No third-party runtime network request was introduced. Core scenarios, scoring, storage and published video are unchanged.

## Documentation tidy-up — 29 December 2026

Claude was asked to tidy the README files, this log and the product name. It shortened both READMEs, added the prompt examples above from repository records and replaced the earlier working name in documents. The simulator code and teaching content were not changed.

## Answer-option review — 29 December 2026

Claude reviewed the questions and found that in all 3 recall questions, all 3 transfer reasons and the policy prediction, the correct option was also the longest, so a learner could guess it without understanding. The team asked for a fix. Claude rewrote the options to similar length and more plausible wrong choices. Correct answers, explanations, scoring and message evidence are unchanged.

## Interface trim — 29 December 2026

The team asked for fewer helper labels and explanations, with the layout showing hierarchy instead. Claude removed repeated instructions and small labels, grouped the six practice emails into three difficulty columns, laid the transfer check out as message and questions side by side on wide screens (one column on phones), aligned the two columns of the practice page and showed the adaptive difficulty rule as a count out of 2. Answer explanations, evidence, model limits and fictional-data notices remain. After the team reported that the notebook page looked crowded, Claude widened its spacing and replaced the divider between the two case lists with space.

## Layout audit — 29 December 2026

Claude checked every page and state at 390, 768, 1147 and 1440 px wide. Fixed: the verdict scrolling out of view after an answer; a large empty area under the email while deciding; a squeezed scenario title on tablet; the scenario chooser sitting below the email on narrow Design Lab screens; a wrapping link address; uneven policy buttons and source cards; very small labels. Automated checks passed. Not tested on a physical phone.
