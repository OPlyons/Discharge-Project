# Discharge and Transition Project

Public site: https://dtp.lxportal.space/

The public site uses a bento layout for discharge information, carer pages and staff call forms. The Find support button beside Urgent help opens Community Navigator.

Community support has moved to [Community Navigator](https://navigator.lxportal.space/), maintained in [OPlyons/Navigator](https://github.com/OPlyons/Navigator). All Find support links and legacy `#support` bookmarks open that site. Staff area choices can be passed as a public area identifier; form details are never passed.

The directory data, search implementation, downloadable area directories and scheduled source reviews have one owner: Navigator. Older directory asset URLs redirect there. The existing same-origin API proxy remains for cached copies of the old page during the transition; its Worker is maintained in Navigator.

## Development

Use Node 24. Run `npm ci`, `npm run build`, `npm run check` and `npm test`. The browser suite checks discharge navigation, support redirects, call downloads and accessibility on desktop and phone. GitHub Actions runs the checks.

Cloudflare Pages project `cnwl-discharge-project` builds main using `npm run build && npm run check` and publishes `dist`. Preview branch deployments are disabled.

Sentry receives only sanitised technical errors. Search text, form information, replay, sessions and visitor tracking are excluded. Public source files and form downloads must not contain completed care records.

## Workbook forms

The staff guide offers two separate PDFs to print or share. The general Easy Read leaflet is a one-page A4 storyboard. The Northwick Park Hospital poster and leaflet is a separate two-page Harrow pilot resource. To revise the general leaflet, edit `site/leaflet/index.html` and run `node scripts/build-call-leaflet.mjs` with the project's Playwright Chromium installed. Check the printed page before updating its checksum.

Staff download one `Discharge_and_Transition_Form.docx` covering the offer, handover, person call and carer call. The website keeps a separate guide for each stage. Use a separate copy for each person or carer and complete the relevant call section. The form uses large headings, a pale page background and white answer boxes. Multiline Word controls sit in rows with minimum heights and may continue across pages, so longer notes are not clipped. Feedback and recording stay together, with one shared crisis appendix. Earlier asset URLs and customised templates remain available for existing links and cached pages.

Frutiger is specified in the editable documents. The supplied font files permit preview/print embedding only; they are not embedded in the editable forms or distributed by the website. Install the licensed Frutiger Light and Bold fonts locally for authoring and accurate visual checks. Word substitutes an available font when Frutiger is absent.

To regenerate the forms, use Python with `python-docx`:

```sh
python scripts/build-person-call-form.py
python scripts/build-support-workbooks.py
python scripts/build-combined-workbook.py
python scripts/rebuild-word-packs.py
npm run build
npm run check
```

The combined form is assembled from the four original DOCX files. Its build preserves the answer controls, gives each section unique control identifiers and keeps one copy of the crisis appendix. Render and inspect the combined form after layout changes, including a long-answer copy to check page flow. `word-packs.json` includes the combined form and earlier templates, with Area and Team placeholders for customised downloads. Update the asset checksum fixture after checking intentional document changes. Keep completed forms and licensed Frutiger font binaries out of the repository.

### Harrow pilot version

The staff guide and `#harrow-pilot` page offer `Harrow_Peer_Support_Follow_Up_Form_Working_Draft.docx`, based on Stuart Angus's 26 November 2026 draft for Northwick Park Hospital. Selecting Harrow also shows this separate download in every staff task. The general combined form remains available. Both downloads work without JavaScript.

The Harrow draft has four sections with named role owners, separate person/carer records, expanding Word answer controls and seven A4 pages when blank. It uses Arial and does not require the licensed Frutiger font. Rebuild it with `python scripts/build-harrow-pilot-form.py`, render and inspect every page plus a long-answer copy, then update its asset checksum. It is a static local version, not a template in `word-packs.json`. Rebuild and check it when the shared emergency or urgent wording changes; its link opens the current Harrow crisis routes on the site.

The three-attempt limit, exceptions, coordinator closure and handover-back arrangements are explicitly proposals for local agreement. They must not be presented as approved Trust-wide policy. See the [Harrow pilot editing notes](maintenance/harrow-pilot-2026-11-26.md).

## Safety and borough crisis guidance

The offer form records relevant risks, agreed safety steps and the service safeguarding lead. The coordinator confirms these with the caller. Staff enter the NHS number only for a call with the person leaving hospital and save the person's notes in SystmOne. For a carer call, leave the NHS number blank and upload the carer's notes to the Unpaid Carers Dashboard.

`config/crisis-pathways.json` holds sourced borough crisis routes and the actual source-check date. The same data builds the urgent-help page and the local crisis appendix in each customised Word download. Selecting a borough is visible in the staff workspace; generic downloads retain emergency and NHS 111 guidance. Service access rules remain explicit: walk-in alternatives are distinct from A&E-referred Lighthouse support. Check provider notices and current access before use.

After editing the forms or generic crisis appendix, regenerate the original DOCX files, the combined form and `word-packs.json`, render the blank and customised forms, inspect their page flow, and update only the intentionally changed asset checksums. Borough route text is inserted from the crisis configuration when a customised form is downloaded. For changes confined to that text, rebuild the site and verify the downloaded forms; the generic blank assets do not need regeneration.

Navigator owns the shared crisis wording. This project's `config/crisis-pathways.json` must match its reviewed copy in full. See the [3 November 2026 source review](maintenance/crisis-guidance-review-2026-11-03.md) for the eligibility decisions and supporting sources.

The read-only `Shared crisis guidance` workflow compares every field against Navigator. PR checks use the exact Navigator commit in `config/crisis-source.json` to support paired changes. Main pushes, daily runs and manual runs always compare with Navigator's current main, so an old pin cannot hide later drift. A missing source, invalid JSON or a difference fails the check; the workflow cannot edit, merge or deploy. It checks consistency rather than clinical correctness, and scheduled checks detect changes after they occur.

To update shared guidance, verify NHS/provider sources, change Navigator, copy the reviewed JSON here and record its exact Navigator commit in `config/crisis-source.json`. Open paired PRs and run the comparison locally with `node scripts/check-crisis-consistency.mjs ../navigator/config/crisis-pathways.json`. After approval, merge Navigator first, then this project, and confirm the main-branch comparison passes.

See the [workbook source check and publication steps](maintenance/crisis-pathways-sources.md) for the wider provider review. The coordinator records the safeguarding lead separately from clinical and backup contacts. DTP-specific community support advice in `config/workbook-guidance.json` supplies both the website and the blank Word appendix without changing the shared crisis dataset. Browser checks download the combined form from every staff stage for all supported areas on desktop and phone, including the blank download, the fallback after an error and expanded crisis sections.
