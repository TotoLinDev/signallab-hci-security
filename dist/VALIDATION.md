# InboxLens — Validation and Human Review Record

**Version reviewed:** SignalLab v2 development build; see the Git commit containing this record  
**Review date:** 4 November 2026  
**Software reviewer:** Codex-assisted checks; human reviewers remain pending

This record distinguishes software correctness, content review and evidence of learning. A working prototype is not proof that it improves real-world phishing detection.

## 8 November 2026 — 3D and motion follow-up

### Information observatory redesign (current)

Replaced the small desk hero with a procedural Three.js mail exhibit and a matching SVG fallback; added a dark exhibition stage, editorial case layout, system display typography and redesigned experiment illustrations. All six case artworks were regenerated as subject-specific product still lifes. Research depicts an academic invitation rather than laboratory equipment. AI image originals, exact prompts and optimized copies are preserved in the motion source directory. No authored case evidence, preferred actions or policy calculations were changed.

- Verified all six homepage images load at 1104px and each matching detail/Design Lab selection displays the corresponding new image.
- Opened the first case, inspected sender and destination, saved a cautious verification decision and advanced to the library case. Compared actionable and minimal warnings, then ran the eight-message policy experiment. No page script errors were recorded in this journey.
- Tested raycast selection on the exhibit magnifier: it opened Experiments. Equivalent visible HTML buttons remain available. Checked manual motion toggling and system reduced motion; the exhibit stays still and all six case images remain present. A simulated WebGL context loss exposes the matching mail SVG.
- Checked homepage, experiments, notebook, case detail, Design Lab and policy at widths 320, 390 and 1440. Fixed a 320px overflow in the three-step practice indicator and verified that width again. Other checked layouts had no horizontal overflow.
- Inspected integrated homepage/experiment screenshots and checked mobile layout dimensions. Browser learning records and manual motion preferences were restored after verification. Existing syntax and all 11 hand-calculated policy checks pass.

These browser checks do not certify physical-device performance or replace the pending human usability/content review below. Earlier desk, miniature and palette notes describe superseded intermediate designs.

### Multi-color palette (latest)

Applied fog-white surfaces and navy text, blue main actions, purple experiment controls, teal evidence/notebook areas, six consistent case accents, amber cautions and green completed feedback. Recolored the procedural homepage desk and its inbox texture. Original case raster illustrations remain unchanged.

Checked homepage, experiment landing, notebook and case detail at widths 320, 390 and 1440: no horizontal overflow. Exercised sender inspection, a cautious account decision and next-case navigation; opened the research preview in Design Lab and ran the policy experiment. Learning data was restored afterward. Checked primary button and six topic label color pairs against 4.5:1, correcting the library label. These are targeted checks, not a complete accessibility audit. Existing syntax and all 11 policy calculations pass.

### Keyword-image replacement (latest)

Replaced the earlier six procedural case miniatures with built-in AI-generated keyword illustrations. Verified all six homepage images load and each case detail and Design Lab selection uses its matching topic image. At browser viewport widths 320, 390 and 1440, the homepage had no horizontal overflow. Reduced-motion mode retained all six images; the separate homepage desk retained its canvas. Inspected the integrated homepage screenshot. Syntax and all 11 policy-model checks passed. This supersedes the live case-renderer behavior described in the earlier follow-up below; the old case renderer is no longer mounted.

Case-visual follow-up: verified six different rendered posters and six matching detail-page topic IDs; each homepage card entered its own live scene on hover, with at most one case canvas attached. Design Lab selecting the research case displayed the research scene. A library decision and advance to the scholarship case passed. Reduced-motion mode retained all six posters with no live case canvas. Simulated case-renderer context loss exposed all six SVG fallbacks. Homepage and library detail layouts had no horizontal overflow at widths 320, 390 and 1440. Inspected homepage and detail screenshots. Browser learning records were restored after the checks.

Checked the standalone local file after embedding Three.js and GSAP:

- The procedural desk rendered through WebGL; clicking its notebook opened My notebook. The manual animation toggle switched state correctly.
- Inspected sender and destination, saved a high-confidence decision with both inspection flags, then advanced to the next case. Both warning designs appeared in comparison mode.
- Ran the eight-message policy experiment, pinned a baseline, changed the threshold, reset and randomized it. Reset retains the experiment navigation and progressive disclosures.
- Replayed all six guided cases and all three transfer cases. Six attempts and three transfer records were saved; no page script errors were recorded in that journey. Original browser learning data was restored afterward.
- Emulated reduced motion: animation control reflected the system preference and the scene remained available as a still view. Simulated a WebGL context loss: the original SVG became visible.
- Checked homepage widths of 320, 390 and 1440 pixels: no horizontal overflow and one active scene canvas. Inspected a full-page screenshot of the narrow layout.
- Existing syntax and all 11 hand-calculated policy-threshold cases passed through `scripts/check.cjs`.

These are software checks in the integrated browser, not physical-device performance certification or evidence of learning effectiveness. Human trials remain pending.

## 1. Software checks

The earlier prototype was exercised through six scenarios, retry, persistence, recall, export and narrow-screen layout. Those checks do not validate later changes. Record the final build's results below; do not mark a check passed before running it.

| Check | Expected result | Actual result / evidence | Status |
|---|---|---|---|
| Policy threshold = 0 | Every fixture with nonnegative score triggers a warning | 8/8 warned; TP 4, FP 4, FN 0, TN 0. Browser and embedded-model check. | Passed |
| Policy threshold = 10 | No fixture with score below 10 triggers a warning | 0/8 warned; TP 0, FP 0, FN 4, TN 4. Browser and embedded-model check. | Passed |
| Score equals threshold | Warning is triggered by the displayed ≥ rule | P3 score 4 triggers at threshold 4. | Passed |
| Lower threshold, fixed batch | Warning count cannot decrease | All 11 thresholds checked by scripts/check.cjs; warning counts are monotonic. | Passed |
| Confusion-matrix totals | TP + FN = threat count; FP + TN = legitimate count | Both class totals remain 4 for every threshold. | Passed |
| Cost calculation | Missed threats × miss weight + unnecessary interruptions × interruption weight | Thresholds 4, 2, 0, 10 give 6, 2, 4, 20 at default weights; all 11 hand-counted cases pass. | Passed |
| Change cost weights only | Cost changes; classifications do not | Miss cost 5 → 10 at threshold 4 changes total 6 → 11; classifications unchanged. | Passed |
| Change warning presentation | Message evidence and ground truth do not change | — | Pending |
| Safe alternative | Independent verification is not described as a dangerous choice | Verify separately on the account case produces “A cautious alternative”, not unsafe feedback. | Passed |
| Transfer check | Three fresh cases require both action and reason; explanations wait until all are submitted | Three action + reason cases completed; explanations appeared only after the full set. | Passed |
| First run and retry | First transfer run remains distinguishable from later practice | Completed first transfer round remained visible after navigation and reload. No per-test overwrite control. | Passed |
| Empty report | No fabricated success rate or outcome is shown | — | Pending |
| Reload and export | Saved practice records restore; exported values match the report | Reload restored practice and three transfer answers. Export opened a native save dialog; saving was cancelled, so final file contents were not reverified. | Partial |
| Keyboard and phone | Inputs are labelled; controls usable without horizontal overflow | Policy sliders operated with arrows/Home/End. At the browser’s effective 520px width, scrollWidth = clientWidth = 520. 390px and real-device checks remain pending. | Partial |
| Documentation downloads | All linked files exist on the deployed site | All linked Markdown files exist locally; v2 deployment/download verification remains pending. | Partial |

### Hand-worked policy trace

Choose one message and copy its actual displayed cue values. Have another person reproduce the result.

| Trace item | Recorded value |
|---|---|
| Fixture ID / title | — |
| Ground-truth label supplied by the teaching fixture | — |
| Cue weights and sum | — |
| Threshold | — |
| Comparison: score ≥ threshold | — |
| Warning outcome | — |
| Matrix category: TP / FP / FN / TN | — |
| Contribution to illustrative cost | — |
| Matches the screen? | — |

Repeat once at a threshold boundary. These authored scores are not NIST Phish Scale scores or real-world threat probabilities.

## 2. Course-content review

**Course notes / textbook and relevant section:** —  
**Peer reviewer and date:** PENDING  
**Lecturer reviewer and date:** PENDING  
**Lecturer approval wording, if actually provided:** —

Review these specific claims:

- Familiar display names and matching sender text do not independently authenticate a message.
- HTTPS does not prove that a site belongs to the claimed institution.
- A plausible external service can require verification rather than automatic rejection.
- Continuing a corroborated routine task differs from following an unverified request.
- More warnings can catch additional threats and interrupt additional legitimate tasks in this fixture model.
- The model does not demonstrate how a real person responds, nor measure warning fatigue.
- Practice and transfer results do not support an unqualified claim of improved learning.

| Issue found | Supporting course reference | Change made | Reviewer recheck |
|---|---|---|---|
| — | — | — | — |

## 3. Small peer usability trial

Purpose: find confusing explanations and broken interactions, and collect descriptive evidence. Start with 3–5 willing classmates for a pilot; this is a practical suggestion, not a competition requirement or a statistically sufficient effectiveness study.

1. Explain the task and ask permission to record anonymous observations. Use participant codes, not names or student IDs in shared results. Allow people to stop.
2. Before training, ask each person to explain what a lower warning threshold might change. Record their words without coaching.
3. Ask them to operate one message scenario, compare warning styles and test two policy thresholds. Ask them to think aloud. Record where they hesitate or misinterpret the interface.
4. After exploration, have them complete the three-case Transfer check without assistance. The app withholds explanations until the complete set is submitted. Keep the first run separate from retries.
5. Ask them to explain one false alarm, one missed threat and why a safe verification route is useful. Record their reasoning, not just a score.
6. Ask one improvement question: “What was hardest to understand or use?” Fix a concrete issue and, if possible, ask the participant to recheck it.

Do not describe a tiny convenience sample as proof of effectiveness. Reusing the same questions, coaching and repeated exposure can inflate results. A causal comparison would need a separately designed, instructor-reviewed study with balanced conditions and equivalent unseen items.

| Anonymous code | Initial threshold explanation | Observed confusion | Transfer first run (action + reason) | Post-task explanation | Change suggested |
|---|---|---|---|---|---|
| — | — | — | — | — | — |
| — | — | — | — | — | — |
| — | — | — | — | — | — |

**Actual participants tested:** 0 recorded here  
**Results summary:** PENDING  
**Changes supported by observations:** PENDING

## 4. Submission readiness

- [ ] Participant/course details are accurate.
- [ ] Group entry arrangement is confirmed if needed; published rule says one entry per student.
- [x] Public repository and working GitHub Pages links are in README.md.
- [ ] Final 2–3 minute video shows the actual final build.
- [ ] References, AI contribution and limitations are documented honestly.
- [ ] Final software checks, peer trial and course-content review are recorded above.

Registration closes 18 December 2026; submissions are 4–17 January 2027 according to the teaching kit checked on 4 November 2026. Recheck [the official page](https://www.ftsm.ukm.my/cabaransimulator/) before submitting.

## Staged follow-up checks — 5 November 2026

See [the teacher-step execution and trace](TEACHER-STEPS.md#follow-up-verification) for the tested avatar, random input, returning recall and two-decision DDA behavior. Human review fields above remain pending.

## Demo artifact — 5 November 2026

A roughly 2 minute 54 second video presents real browser interactions with English synthetic narration, on-screen captions and focus zooms. It is a guided demonstration, not continuous screen recording or peer-study footage. [Play video](demo.html) · [Transcript](media/demo-transcript-v13.md). Participant review remains pending.

### Copy-ready peer task (about 10 minutes)

Open the simulator in a fresh browser profile, inspect one fictional message, predict the effect of lowering the threshold, compare thresholds 4 and 2, and explain one missed threat and one false alarm. Complete the three fresh cases without coaching. Record an anonymous participant code, any confusing wording, the first-run action/reason result, and one suggested improvement in the table above. Do not reset a participant’s first run during the trial.

## Sky Cobalt development update — 22 December 2026

The development copy was rebuilt and checked with:

- `node scripts/check.cjs` — PASS: JavaScript syntax, 11 hand-calculated thresholds (0–10), class totals, monotonicity, costs, invalid inputs, legacy/damaged progress and storage failure/recovery.
- `node scripts/check-sky.cjs` — PASS: all eight route templates execute against DOM-shaped test doubles, seven photo assets are embedded, five DDA cases (upgrade, downgrade, cautious alternative and both boundaries), returning recall, transfer scoring and first-attempt/missed-case statistics. This does **not** establish real browser interaction or visual layout correctness.
- Sky CSS parsed with tinycss2: 351 top-level rules, no parser errors.
- Existing MP4 compared byte-for-byte with the previous local version; unchanged.

The previous version had real-browser tests, but automated browser access to this new local development copy was not available. Before competition submission and recording, confirm the following on a desktop and a phone:

- [ ] Fresh home, all six cases, all three decisions and feedback states; verify no horizontal clipping and long email/domain text wraps.
- [ ] Design Lab profile selection, sender toggle and comparison; keyboard focus and touch controls work.
- [ ] Policy prediction gate, wrong-prediction explanation, threshold 4 vs 2 (4/8 vs 6/8 warnings, 6 vs 2 default cost points), trace for L3 and P4, cost changes and 0/10 boundaries.
- [ ] Complete/retry cases, recall missed items after reload, export and reset dialog; confirm existing stored records are preserved.
- [ ] Transfer actions and reasons, deferred results, first-round persistence; Research & guide links; system reduced-motion handling and default animation effects.
- [ ] Actual peer trial, lecture material accuracy check, optional lecturer review and participant approval.

Do not count source-level checks or historical browser checks as new peer evidence. Final demo footage is intentionally deferred.

### Published-build browser verification — 22 December 2026

GitHub main was updated through PR #1; the seven release files were matched against the development copy by Git blob hash. The first Sky Cobalt Pages deployment completed successfully. On the deployed build, the Chrome desktop home rendered all seven photographs; all six case links were present. The first case revealed both actual fictional addresses and enabled the decision stage. Experiments, Design Lab, Warning Policy, Notebook, Transfer and Research & guide opened. The policy prediction gate disabled Run before selection; the incorrect prediction prompted constructive feedback. At threshold 4, the output was 4/8 warnings and 6 cost points. Pinning 4 and testing 2 produced 6/8 warnings and 2 points, with L3 and P4 changing lanes. The empty notebook exposed three recall questions; Transfer Save was disabled before an action/reason. No sample learning answers were submitted to the user's stored record.

At a Chrome viewport of 390 × 844, switching across the eight main routes produced no document-width overflow or out-of-viewport visible buttons, selects, inputs or regions in the inspected states. The mobile navigation select was widened to accommodate long workspace names. These are selected browser and responsive checks, not full keyboard, physical-device or learner trials. Human checks and the final video remain pending.


### Full desktop regression — 22 December 2026 (post-motion update)

Scope: the published desktop simulator at commit `c096d5a`, using an independent browser profile with no existing learner record. The following are software tests, not observations of human learners. Mobile was intentionally excluded from this regression. The source-level commands were run again: `node scripts/check.cjs` and `node scripts/check-sky.cjs` (both PASS).

| Area | Observed result |
| --- | --- |
| Home and navigation | Eight main routes reached; six case links; all visible images loaded. Default motion was on with no in-app switch. Optional field desk opened and rendered a WebGL canvas, then closed. |
| Guided practice | All six cases completed via actual UI controls; both evidence addresses revealed in each case; help, hint, inspection backtracking and confidence selection exercised. Preferred, cautious and risky outcomes produced the expected feedback. |
| Adaptive difficulty | Two successive preferred decisions exercised the progression rule. Two risky choices in challenging cases produced a hint and an Applied-level recommendation; following it opened case 3. |
| Design Lab | Minimal, Clear and Actionable buttons reflected the correct selected state and layers; comparison to Minimal, full sender toggle and scenario switching worked. |
| Warning Policy | Prediction gate, incorrect-prediction explanation, 4 vs 2 pinned comparison, L3/P4 trace and cost adjustment passed. All thresholds 0–10 were independently cross-checked against the eight fixture scores using the desktop UI: warned counts 8, 7, 6, 5, 4, 3, 2, 2, 1, 1, 0; default costs 4, 3, 2, 7, 6, 11, 10, 10, 15, 15, 20. Reset returned to threshold 4 and the prediction gate. |
| Notebook and recall | Six completed cases; three preferred first decisions out of six (deliberately mixed test choices), one risky result. Correcting the risky result preserved first-attempt statistics. After answering one recall item incorrectly and reloading, that item returned for review; correcting it completed 3/3. Reset cancellation retained progress, and confirmed reset cleared practice, transfer and recall records across reload. |
| Transfer | Save required both action and reason. First two responses withheld feedback; reload restored case 2 and its saved first response. Three supported action/reason pairs produced 3/3; reload preserved the first round. |
| Export | Both Notebook and Transfer triggered the local JSON report download. |
| Research and documentation | Three research links and six project links were rendered; all six project files were confirmed present in the publishing branch. Direct opening of the Markdown file was blocked by the test browser, so end-to-end external destinations and Markdown delivery were not independently verified. |
| Desktop layouts and keyboard | No document-width overflow or broken visible image elements on the six inspected page layouts at 1024px and 1440px, or on all eight main routes during the 1280px functional run. Keyboard Enter navigation and range-slider arrow/Home controls worked. This is not a full accessibility audit. |
| Runtime | No warning/error entries were returned by the test browser console. Test records were cleared at the end; the user's separate Chrome profile was not modified. |

**Defect found and corrected:** The account-expiry card showed an incorrectly centered crop of the original six-tile campus image. Re-extracted the upper-left student-ID panel, rebuilt embedded assets and reran both regression scripts successfully. The correction changes the image only; scenario content, scores, interactions, logo and video were left unchanged.

**Still pending:** course-content review, actual peer trials, participant/lecturer review and the final competition video. System reduced-motion handling was retained in source but not independently switched during this desktop browser run.

### Exhaustive desktop interaction and design audit — 22 December 2026

The published build was exercised in an isolated desktop browser at 1280 × 720. This was an interactive software QA session, not a learner study. Results supersede the earlier documentation-link limitations.

| Area | Actual control coverage and outcome |
|---|---|
| Navigation | Main navigation, research, skip link, home action, six case cards, experiment CTAs and both laboratory tabs opened the intended views. |
| 3D field desk | Open/close, the three text shortcuts and the three object destinations worked; a click near the envelope centre unexpectedly opened experiments. Recorded as a hit-testing issue. |
| Practice | Six scenario menu entries; six email destination controls and sender controls; evidence reveal, hide and locate; help, hints, all three profiles, inline sender; all decision and confidence options; previous/next and retry, feedback and review navigation exercised. Simulated links intentionally reveal evidence rather than navigating to an external phishing address. |
| Notebook | All six completed and all six pending case rows; continued practice, missed review and exit/finish; statistics and condition disclosures; nine recall answers, missed-idea review, retry, report download, reset cancel and confirm. After confirmed reset the notebook returned to 0/6 with transfer and recall cleared. |
| Transfer | Eighteen action/reason choices and nine confidence choices exercised; Save guarded by required selections; resume preserved the first round; three explanations and learning-record download worked. |
| Warning design | Six case choices, three warning profiles, comparison toggle, inline sender toggle, both evidence reveals/hides and preview link worked. |
| Warning policy | Three predictions, Run gating, eight mail-route detail cards, threshold and both cost sliders including boundary values, comparison preset, pin, reset, alternate values and disclosures worked. Existing pin button actually replaces the reference rather than unpinning; its former label was ambiguous. |
| Research | Three external links opened NIST, the CMU-hosted PDF URL, and the DOI's correct Springer article. Four project-document downloads triggered successfully. Teacher steps opened as raw Markdown instead of downloading. |
| Previous demo | Existing 174.421-second video loaded (readyState 4); play/pause changed state, MP4 download triggered, transcript and validation links opened, and return link navigated to Home. Video content was not regenerated. |
| Runtime | No error-level console entries returned for the inspected application tab. No existing user learner record was modified. |

Visual audit: repeated homepage experiments entry, unclear field-desk wording, inconsistent document interactions, a non-linked brand, and large empty notebook columns were identified. Further refinement candidates include heavy hero typography, synthetic-looking campus imagery, repeated explanatory panels, and the long warning-policy results column. Image provenance and the AI design log remain disclosed.

Development corrections: narrowed 3D picking to actual mesh surfaces (decorative lines no longer intercept clicks) and capture the selected object at pointer-down; made the brand a conventional home link; removed the duplicate homepage experiment action; clarified the 3D instruction and the policy pin/update label (including rerender); made teacher steps download consistently; compacted the notebook's one-populated-group desktop layout. Both Node validation commands passed. The original recorded click outcomes apply to the pre-correction deployed build; deployment and targeted recheck of the corrections must be confirmed separately.

No change to authored message content, warning scores, curriculum, learning record format, or existing demonstration video. Real peer and lecturer validation remain pending.

**Published-fix recheck:** GitHub Pages build and deployment #28 completed successfully. On the corrected 1280 × 720 site: the homepage showed exactly one experiments CTA and the brand link returned Home; clicking the visible centre of the envelope opened Practice, the magnifier opened Experiments and the notebook opened the learning record. The empty notebook had one full-width column and no horizontal overflow. Pinning threshold 4, changing to 3, updating the pin, rerendering and resetting displayed the expected reference/action labels. Teacher steps triggered a download; Return to practice opened the current case. Two consecutive preferred choices enabled Try Applied, which opened the third case. Test records were cleared again, and the console returned no error-level entries. Main and Pages release files matched the corresponding local files by Git blob hash at the time of the recheck.

### Desktop editorial refinement — 22 December 2026

This pass changes typography, case illustrations, 3D materials, experiment previews and the warning-policy presentation. The warning-policy results now use a full-width metrics summary with separate routing and selected-message panels instead of a single long column. The original fixture scores, prediction options, cost arithmetic, pin behavior and local learner record remain unchanged. The six refreshed campus scenes are AI-generated illustrations, and the existing library image is retained.

The standalone build was regenerated with `node motion/build.cjs`. Both `node scripts/check.cjs` and `node scripts/check-sky.cjs` passed: all 11 hand-calculated thresholds, totals, monotonicity, boundary/cost handling, invalid inputs, storage recovery, eight route templates, embedded photos, DDA, recall, transfer scoring and practice statistics. A live desktop recheck will be recorded separately after release. No new video or human-study data was generated.

**Live recheck of the editorial build:** GitHub Pages deployment #30 (commit `df492b8`) completed successfully. At 1280 × 720, all seven home photos loaded and all eight main routes were reached. The policy prediction gate rejected a wrong prediction with the expected explanation; threshold 4 returned four warnings and six cost points, the 4→2 preset returned six warnings and two cost points, and all eight message-detail buttons selected the corresponding trace. All 11 thresholds matched the earlier hand-calculated warning counts and costs. Updating the pin, opening both cost/rule disclosures, changing cost inputs and resetting to threshold 4 worked. The policy area in the tested initial-results state was approximately 1,738 px high (formerly approximately 2,196 px in the same desktop profile). The 3D envelope opened Practice; inspection exposed both addresses and reporting the first suspicious message saved a preferred decision. Warning variants, comparison, full sender, scenario selection and evidence reveal responded; Notebook recorded 1/6 completed. Transfer required both an action and reason, advanced to case 2 and preserved the saved first response after reload. Research displayed its three source links and project links, including the AI illustration disclosure. Confirmed reset cleared the isolated practice and transfer records. No error-level browser console messages were returned. This is a targeted regression of the updated build, not a repeat of every earlier exhaustive click or a human evaluation.

The visual inspection identified mismatched preview heights on the two experiment cards. The stylesheet was corrected to align them and to retain the compact results layout at desktop widths from 1,000 px. A final recheck of these layout fixes follows deployment.

**Final layout recheck:** GitHub Pages deployment #31 (commit `fd24f33`) succeeded. At 1,024, 1,280 and 1,440 px desktop widths, both lab preview panels were exactly 200 px high and aligned. The warning-policy result grid used two side-by-side routing/detail columns plus a full-width summary at all three widths. Neither inspected route produced document-width overflow, nor did the inspected visible buttons, selects, inputs or images extend horizontally beyond the viewport. At 1,024 px the experiment again produced four warnings and six cost points at threshold 4. The isolated test browser was restored to its default viewport, and its console reported no error-level entries. Automated checks passed again on the final source and compiled page. These results do not establish course alignment or human-learning effectiveness; course/peer/lecturer review and the new video remain pending.

### Interaction motion refinement — 23 December 2026

Selected transitions-dev recipes now provide button feedback, a sliding active navigation pill, panel entrances, subtle changed policy digits, animated native disclosures/dropdowns, dialog opening/closing and report toasts. Policy mail routing uses a two-axis FLIP transition that cancels an interrupted glide before measuring the next result. The existing input/answer logic remains synchronous, and native dialog and details semantics are retained. OS reduced-motion guards are preserved; no user-facing motion switch was added. No video was regenerated.

Source and standalone build: `node motion/build.cjs`; regression: `node scripts/check.cjs` and `node scripts/check-sky.cjs` — both passed. **Live regression:** Pages deployment #33 (commit `5b04a63`) succeeded. At 1,280 × 720, navigation and all tested routes had no horizontal overflow. Help opened and closed with Escape, returning focus to Help; the hint accordion survived rapid open/close/open and settled closed on request; settings and six-case picker opened, and selecting case 2 then Previous returned to case 1. Both evidence addresses appeared (2/2), and Report message saved a preferred decision (1/6). Design Lab switched warning profiles, enabled Minimal comparison and inline sender. Policy prediction and Run produced 4 warnings and 6 cost points; continuous keyboard threshold changes covered all 11 values, matching expected warnings (8,7,6,5,4,3,2,2,1,1,0) and costs (4,3,2,7,6,11,10,10,15,15,20). Animated digits settled to their actual values; all eight cards showed their matching trace. Report export triggered a browser download, its toast was centered, and canceling reset preserved 1/6. Confirmed reset cleared only the isolated test browser record and returned to Practice (0/6). Research hid the active navigation pill. No error-level console entries appeared. A visual check caught a legacy font-size override on animated metrics; the follow-up CSS restores their original typography. Targeted desktop recheck, not a new human study; reduced-motion guard retained in code but not exercised against an OS preference.
