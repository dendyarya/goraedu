# Daily news log

One entry per run (newest last): date, posts published (slug, kind, topic), documents skipped and why, sources that could not be reached.

## 2026-11-07 (first run, started by hand)

- Published: `does-epa-608-certification-expire-lost-card` (explainer, EPA 608);
  `how-cdl-entry-level-driver-training-is-reported-before-skills-test` (explainer, CDL). Each checked by a separate
  agent against eCFR and epa.gov text; fixes applied before publishing.
- Rule changes: none. Federal Register search (RULE and PRORULE, 2026-10-01 to 2026-11-07) for every CFR part in
  docs/daily-news.md returned no documents; eCFR showed only editorial (non-substantive) updates to 40 CFR 745.92,
  745.238 and 763 Subpart E Appendix E. EPA pages: 2027 HFC allowance notice (Oct 6, 2026) skipped (notice for
  producers/importers, no technician change).
- Unreachable: osha.gov, faa.gov, fmcsa.dot.gov, nrc.gov (not on the allowlist); eCFR covers their rules.

## 2026-11-07 (second run, scheduled)

- Published: nothing. The log already had an entry for 2026-11-07, so per docs/daily-news.md this run looked for
  rule changes only (no new explainers).
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-07 or later) for every CFR part in
  docs/daily-news.md returned no documents (2026-11-07 is a Saturday; the Federal Register does not publish). The
  sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Unreachable: none needed this run (www.federalregister.gov reachable).

## 2026-11-07 (third run, scheduled, 6:40 p.m. ET)

- Published (4 explainers; day total 6): `epa-609-or-608-farm-equipment-bus-air-conditioning` (explainer, EPA 609);
  `who-certifies-drinking-water-operators-epa-or-state` (explainer, Drinking water operator);
  `does-osha-require-first-aid-kit-eyewash-station` (explainer, OSHA general industry safety);
  `osha-construction-backup-alarm-reverse-signal-rule` (explainer, OSHA construction safety). Topics chosen from
  keywords with zero explainers. Each checked by a separate agent against the fetched eCFR / epa.gov text; all
  findings fixed (citations, dropped scope conditions, one non-verbatim quote, softer EPA 609 title) before
  publishing. Deploy workflow succeeded.
- Day ends at 6 posts, under the 8 to 10 target: the second run published no explainers, and this run's cap is 4.
  Not padded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-07 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents; sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Considered and dropped: EPA 609 "does certification expire" (no EPA page found stating it); FAA Part 107 sub-250 g
  and accident reporting (already covered by study guides); forklift topics (all of 1910.178 covered by study guides;
  osha.gov letters not reachable); wastewater operator certification (no epa.gov page found).
- Unreachable: www.osha.gov (403 from the shell); Federal Register full-text pages
  (redirect to unblock.federalregister.gov, refused by the proxy; the API itself works); www.govinfo.gov (refused).
  The 1999 operator certification guidelines were therefore cited only through EPA's own pages.

## 2026-11-07 (extra run, requested by the owner, about 8 p.m. ET)

- The owner asked for a news search on the keyword list and for news posts. Leads came from a web search; every post
  is built only from the Federal Register document (full text via govinfo.gov) and eCFR. These rules predate the
  news section, so earlier runs ("since the last run") did not pick them up.
- Published (4 rule changes; day total 10, the daily ceiling):
  `fmcsa-final-rule-removes-cdl-self-reporting-out-of-state-convictions` (rule-change, final, CDL; FR 2026-12449);
  `fmcsa-proposes-english-proficiency-out-of-service-rule` (rule-change, proposed, CDL; FR 2026-16288);
  `faa-proposes-inspection-rating-to-replace-mechanic-inspection-authorization` (rule-change, proposed, FAA A&P
  mechanic; FR 2026-13282); `osha-reopens-comment-on-respirator-medical-evaluation-proposal` (rule-change, proposed,
  OSHA general industry safety; FR 2026-11093 and 2025-12235). Each checked by a separate agent; all findings fixed.
- Not yet covered (for later runs, within the daily ceiling): OSHA proposed rules of July 22 and 28, 2026 on
  substance-specific standards (lead, asbestos, benzene and others, 29 CFR 1910/1926); UCMR 6 proposal (July 1, 2026,
  40 CFR 141); FAA fixed-site drone restriction comment extension (June 30, 2026); NRC radiation protection proposal
  (July 15, 2026, 10 CFR 34); FMCSA non-domiciled CDL and military exception final rules (February 2026); EPA SNAP
  supplemental proposal for MVAC (April 6, 2026, 40 CFR 82).
- Leads with no official document yet: FAA Part 108 (BVLOS) final rule; OSHA heat standard; FMCSA ELDT provider
  removals (fmcsa.dot.gov refuses the shell).
- Federal Register full-text pages (federalregister.gov/documents/full_text/...) return a "Request Access" page to
  the shell; the API and govinfo.gov work.

## 2026-11-08 (second scheduled run, started 12:39 p.m. ET, published about 5:30 p.m. ET)

- No posts were published earlier today and no first-run entry exists for 2026-11-08 (the 5:40 a.m. run left no
  log entry or commit), so this run took the full cap of 4 explainers.
- Published (4 explainers; day total 4): `part-107-remote-pilot-certificate-or-trust-recreational-drone`
  (explainer, FAA Part 107; faa.gov and eCFR 14 CFR 107.1, 107.12, 107.65);
  `aws-certified-welder-certification-continuity-every-six-months` (explainer, Welding certification; aws.org program
  page only); `nabcep-pv-installation-professional-recertification-every-three-years` (explainer, Solar PV
  certification; nabcep.org pages only); `osha-qualified-person-electrical-work-vs-electrician-license` (explainer,
  Electrician licensing; eCFR 29 CFR 1910.332, 1910.333, 1910.399, 1926.32, 1926.449; no state rules). Topics chosen
  from keywords with zero explainers. Each checked by a separate agent against the official text; all findings fixed
  before publishing (FAA: registration threshold is recreational-only, Part 91 "under waiver", 107.12 exceptions kept;
  AWS: two quotes completed, opinions removed; NABCEP: industry-activity options and employer letter restated exactly;
  OSHA: scope of 1910.332(a) and 1910.333(c)(1) added, construction definition kept separate, no claim about state
  licensing law). Deploy workflow succeeded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-07 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents (weekend); sanity check (40 CFR 84 from 2026-05-01)
  returned the two May 26, 2026 HFC documents. The backlog listed on 2026-11-07 (extra run) is still not covered.
- Considered and dropped: wastewater operator (no epa.gov page on operator certification; the CFR study guides
  already cover the 40 CFR 133/403/503 questions); forklift (1910.178 fully covered by study guides).
- Note: the electrician post overlaps the OSHA electrical study guides in its quotes; its new angle is license versus
  OSHA "qualified person". aws.org and nabcep.org were read through the web-fetch agent (they refuse the shell).
- Unreachable: www.goraedu.com from the shell (proxy refuses it), so the live pages were not fetched after deploy.

## 2026-11-10 (second scheduled run, started 12:43 p.m. ET)

- No posts were published earlier today and no first-run entry exists for 2026-11-10 (no runs logged on 2026-11-09
  either), so this run had room for 4 explainers. It published 2.
- Published (2 explainers; day total 2): `how-long-is-ase-certification-valid-recertification` (explainer, ASE
  automotive certification; ase.com pages only, plus eCFR 40 CFR 82.34 for the EPA 609 contrast);
  `texas-home-inspector-license-levels-apprentice-real-estate-professional` (explainer, Home inspector licensing; Texas
  only, trec.texas.gov pages only). Topics chosen from keywords with zero explainers. Each checked by a separate agent
  against the official pages; findings fixed (ASE: summary no longer calls every recertification test "shorter" and
  keeps the Renewal App limited to A1 to A9; one quote completed. TREC: sponsorship quote scoped to active renewal,
  "state by state" sentence aligned with lib/clusters.ts, CE timing added). Deploy workflow succeeded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-08 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents; the API itself returned other agencies' rules for
  2026-11-09/10. Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents. The backlog
  listed on 2026-11-07 (extra run) is still not covered.
- Considered and dropped: Plumbing licensing (Texas homestead exemption, Occupations Code 1301.051): the official
  statute (statutes.capitol.texas.gov) and tsbpe.texas.gov home page could not be read, so only the board's own
  "UNOFFICIAL VERSION" PDF of September 2025 was available and the license requirement (1301.351) and the board's
  current status could not be confirmed verbatim. Wastewater operator and Forklift operator: still no question not
  already answered by the study guides. Candidate questions for CDL (CLP, 383.25), EPA 609 (small cans) and OSHA
  construction (toilets, 1926.51) are already covered by guides and topic pages.
- Unreachable from the shell: trec.texas.gov, tsbpe.texas.gov and statutes.capitol.texas.gov (read through the
  web-fetch agent where possible; statutes.capitol.texas.gov and tsbpe.texas.gov failed there too); ase.com (read
  through the web-fetch agent).

## 2026-11-10 (third scheduled run, started 6:40 p.m. ET)

- 2 posts were already out today (second run), so this run had room for 4 explainers. It published 3.
- Published (3 explainers; day total 5): `washington-plumber-trainee-certificate-supervision-hours` (explainer, Plumbing
  licensing; Washington only, lni.wa.gov pages only); `washington-electrical-trainee-certificate-hours-that-count`
  (explainer, Electrician licensing; Washington only, lni.wa.gov pages only);
  `aws-certified-welding-inspector-cwi-renewal-nine-year-recertification` (explainer, Welding certification; aws.org
  CWI page only; AWS's 2013 nine-year recertification PDF was read but not used because it predates the current page).
  Plumbing licensing was the only mapped keyword with zero explainers that could be answered; Electrician and Welding
  had one each and none today. Each checked by a separate agent against the official pages; findings fixed (plumbing:
  page names corrected to "Plumber Certification" and "About the Plumber Program", "notarized" moved out of a quote,
  one period moved outside a quote, summary says "typically"; electrical: "stricter" removed, the apprenticeship
  exception to the 180-day affidavit deadline added; AWS: comma restored in the Part B quote, truncated PDH quote fixed,
  fourth option (endorsement) named, OSHA links pointed to the welding study guides). Deploy workflow succeeded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-10 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents; the API returned 108 other documents for that window.
  Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents. The backlog listed on
  2026-11-07 (extra run) is still not covered.
- Considered and dropped: Forklift operator and Wastewater operator (zero explainers, but 1910.178 and the
  40 CFR 133/403/503 questions are fully covered by the study guides); CDL, OSHA construction (competent person,
  1926.20) and OSHA general industry welding permits are already covered by guides. A fourth explainer was not written
  so as not to publish a less-verified post; the day ends at 5 posts, below the 8 to 10 target (a ceiling, not a quota).
- Unreachable from the shell: lni.wa.gov, app.leg.wa.gov (proxy refuses them) and aws.org; L&I and AWS pages were read
  through the web-fetch agent, which returns only short verbatim quotes (each quote in the posts was confirmed by the
  checking agents). The L&I trainee pages carry 2021 page-modified dates.

## 2026-11-11 (first scheduled run, started 5:40 a.m. ET)

- No posts were out today yet, so this run had room for 4 explainers. It published 3.
- Published (3 explainers; day total 3): `does-osha-require-restrooms-drinking-water-at-work` (explainer, OSHA general
  industry safety; eCFR 29 CFR 1910.141, not covered by any OSHA general industry study guide);
  `new-york-home-inspector-license-140-hour-course-or-100-inspections` (explainer, Home inspector licensing; New York
  only, dos.ny.gov pages only); `can-school-or-training-count-toward-ase-work-experience` (explainer, ASE automotive
  certification; ase.com work experience page and workexp.ase.com form instructions only; new angle on training
  substitutes, linked to the 2026-11-10 ASE post). Each checked by a separate agent against the official text; findings
  fixed (OSHA: three periods moved outside quotes, mobile-crew exception limited to (c)(1)(i), "unless otherwise
  specified" restored, unsourced Part 1926 sentence removed; NY: architect/engineer exemption attributed to the right
  FAQ answer, renewal quote attributed to the Become page, new-construction exclusion added, four periods moved outside
  quotes, "40 hours" wording softened; ASE: full "cannot be combined" sentence quoted, row and test-list text matched,
  "private, non-government" claim cut to "not a government agency", experience-must-match note added). Deploy workflow
  succeeded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-10 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents (November 11 is a federal holiday); the API returned 232
  other documents for that window. Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC
  documents. The backlog listed on 2026-11-07 (extra run) is still not covered.
- Considered and dropped: Solar PV certification (NABCEP PV Associate eligibility and renewal): nabcep.org links two
  Associate handbook versions (2.3.4 and 2.3.5); 2.3.5 could not be read (web-fetch permission timeout), so current
  rules could not be confirmed. Forklift operator and Wastewater operator: still fully covered by the study guides.
- Unreachable from the shell: dos.ny.gov, ase.com, workexp.ase.com, nabcep.org (read through the web-fetch agent,
  which returns quotes of at most 125 characters; each quote was confirmed by the checking agents). eCFR full-text API
  now needs an Accept-Encoding header (use curl --compressed).

## 2026-11-11 (second scheduled run, started 12:40 p.m. ET)

- 3 posts were already out today (first run), so this run had room for 4 explainers. It published 3.
- Published (3 explainers; day total 6): `osha-construction-fire-extinguisher-requirements-1926-150` (explainer, OSHA
  construction safety; eCFR 29 CFR 1926.150, Subpart F, which the construction general safety guide only points to);
  `cdl-transfer-moving-to-another-state-30-days` (explainer, CDL; eCFR 49 CFR 383.71(c), 383.73(c), 383.5, 383.21;
  domiciled drivers only, non-domiciled rules in 383.71(f)/383.73(f) left out);
  `drinking-water-consumer-confidence-report-deadlines` (explainer, Drinking water operator; eCFR 40 CFR 141 Subpart O
  current text and the 2024-01-01 point-in-time text of 141.155, epa.gov CCR pages). Each checked by a separate agent
  against the official text; findings fixed (OSHA: summary now keeps the 5-gallon/5-pound "being used" condition; CDL:
  eight periods/commas moved outside quotes where the source has ";" or continues, "Where to study" corrected because
  the CDL standards guide does not cover transfers; CCR: five periods/commas moved outside quotes, the December 31 quote
  ended where the source sentence continues). Deploy workflow succeeded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-11 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents; the API returned 124 other documents for that window.
  Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents. The backlog listed on
  2026-11-07 (extra run) is still not covered.
- Considered and dropped: FAA Part 107 (accident reporting 107.9, night, moving vehicles, alcohol, right-of-way are all
  covered by the study guides); EPA 608 (apprentice exemption, certificate copy, recovery equipment covered by guides
  and topic pages); EPA 609 (equipment approval covered). A fourth explainer was not written so as not to publish a
  less-verified post; Forklift operator and Wastewater operator still fully covered by the study guides.
- Unreachable: none needed this run (eCFR API, federalregister.gov API and epa.gov all reached from the shell; eCFR
  HTML pages redirect the shell to unblock.federalregister.gov, so the versioner API was used).

## 2026-11-11 (third scheduled run, started 6:39 p.m. ET)

- 6 posts were already out today (first and second runs), so this run had room for 4 explainers. It published 4; the
  day ends at 10 posts, the ceiling.
- Published (4 explainers; day total 10): `epa-disposable-refrigerant-cylinder-heel-rule-2028` (explainer, EPA 608;
  eCFR 40 CFR 84.116, 84.102, 84.3 and FR 2024-21967 via govinfo; not covered by any EPA 608 guide or topic page);
  `minnesota-journeyworker-plumber-license-experience-hours-exam` (explainer, Plumbing licensing; Minnesota only,
  dli.mn.gov pages only); `nabcep-pv-installation-professional-exam-eligibility-requirements` (explainer, Solar PV
  certification; NABCEP 2025 Certification Handbook and nabcep.org pages; nabcep.org links both the 2025 handbook
  (for PVIP eligibility) and a 2023 handbook, whose PVIP eligibility rules agree; new angle on eligibility, the earlier
  post covers recertification); `oregon-general-journeyman-electrician-license-experience-and-exam` (explainer,
  Electrician licensing; Oregon only, oregon.gov/bcd page and the state License Directory on apps.oregon.gov).
  Drafts for Minnesota, NABCEP and Oregon were written by separate agents; each of the four posts was checked by another
  separate agent against the official text; findings fixed (EPA: summary tense "still contains", 84.116(d) limited to
  the four (b) recipients, (c)(1) ignitability condition added, small-can exemption scoped to MVAC; Minnesota: the
  basics page's differing restricted-license route (restricted master plus five years) now stated alongside the
  experience page's two-year route, readers told to confirm with DLI; NABCEP: "private" removed (handbook says
  "non-profit credentialing organization"), inspection rule attributed to Section 3.4.2 with its no-permit context;
  Oregon: unsourced "set by each state (and city)" sentence removed, BCD application steps marked as general to
  electrical individual licenses). Deploy workflow succeeded.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-11 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents; the API returned 124 other documents for that window.
  Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents (note: 2026-10388, the TRU
  leak-repair exclusion, is a proposed rule). The backlog listed on 2026-11-07 (extra run) is still not covered.
- Considered and dropped: FAA Part 107 and EPA 609 (one explainer each, but every candidate question, including
  registration transfer, FRIAs, Remote ID and small cans, is covered by the study guides and topic pages); Forklift
  operator and Wastewater operator still fully covered by the study guides.
- Unreachable from the shell: dli.mn.gov, oregon.gov, apps.oregon.gov and nabcep.org (and every state board tried);
  read through WebFetch, which returns quotes in pieces of about 125 characters; checking agents re-fetched and
  confirmed each quote.

## 2026-11-12 (first scheduled run, started 5:39 a.m. ET)

- No posts were out yet today, so this run had room for 4 explainers. It published 4 (day total 4).
- Published (4 explainers): `osha-access-to-employee-exposure-and-medical-records-1910-1020` (explainer, OSHA general
  industry safety; eCFR 29 CFR 1910.1020, which the bloodborne pathogens guide lists as notCovered);
  `osha-construction-flaggers-traffic-control-signs-1926-subpart-g` (explainer, OSHA construction safety; eCFR
  29 CFR 1926.200 and 1926.201, the whole of Subpart G, not covered by any guide; the MUTCD itself is not summarized);
  `cdl-hazmat-endorsement-knowledge-test-tsa-security-threat-assessment` (explainer, CDL; eCFR 49 CFR 383.5, 383.71,
  383.93, 383.121, 383.141, 383.153; the CDL guides list the TSA assessment and endorsement knowledge as not covered);
  `how-long-must-public-water-systems-keep-records-141-33` (explainer, Drinking water operator; eCFR 40 CFR 141.33
  and 141.155). Drafts were written by separate agents from eCFR text fetched this run (versioner API, as of
  2026-11-09); each post was checked by another separate agent; findings fixed (1910.1020: ten dropped scope
  conditions restored, e.g. (c)(6)(ii)(B) identifier condition, (e)(2)(ii)(D) wording, (h)(2) no-successor notice,
  SDS footnote, and a link to the hazardous-materials guide removed because it covers only 1910.101/106; Subpart G:
  "two of its sections" corrected, unsupported Part 1910 and MUTCD descriptions removed, tag heading reworded; CDL:
  383.93 URL subpart F, H code sourced to 383.153, 383.71(a)(10) ELDT added, editorial quote removed, 383.5 definition
  kept whole; 141.33: 141.155(a)(4) website rule marked as applying from Jan 1, 2027, "community" removed, State
  sentence softened). All quotes re-verified by script against the fetched text.
- Topic choice: Forklift operator and Wastewater operator (0 explainers) and FAA Part 107 and EPA 609 (1 each) skipped
  again: candidate sections (503.17/503.18, 403.12, 82.42, 107.61/107.65/107.73/107.200/107.205, 1910.178(l)(4))
  are all covered by study guides or topic pages. Picked four topics with 2 explainers each, using eCFR-only sources.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-11 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents (124 other documents in the window, same as yesterday;
  Nov 11 was a federal holiday). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Deploy FAILED to start: GitHub Actions run 43203980997 was not started because "recent account payments have failed
  or your spending limit needs to be increased" (billing, not the code). `npm run check` and `npm run format:check`
  passed locally. The posts are on main and will go live on the first Deploy run after billing is fixed.
- Unreachable: none needed (eCFR API and federalregister.gov API reached from the shell).

## 2026-11-12 (second scheduled run, started 12:40 p.m. ET)

- 4 posts were already out today (first run), so this run had room for 4 explainers. It published 4 (day total 8).
- Published (4 explainers): `epa-hfc-leak-repair-rule-which-appliances-40-cfr-84-106` (explainer, EPA 608; eCFR
  40 CFR 84.106, 84.102, 84.3, 84.108, 82.157 and the FR API abstract of proposed rule 2026-10388 on TRUs; no guide or
  topic page covers Part 84 leak repair); `welding-galvanized-lead-cadmium-coated-metal-osha-1910-252-ventilation`
  (explainer, Welding certification; eCFR 29 CFR 1910.252(c)(5) to (c)(12), which the general industry welding guide
  lists as not covered in detail); `texas-journeyman-plumber-license-apprentice-hours-exam` (explainer, Plumbing
  licensing; Texas only, tsbpe.texas.gov pages and TSBPE's March 13, 2026 unofficial rules PDF, 22 TAC 363.2 and
  363.5); `virginia-home-inspector-license-15-points-education-experience-exam` (explainer, Home inspector licensing;
  Virginia only, DPOR board page and 18VAC15-40 Part II on law.lis.virginia.gov). Texas and Virginia drafts were
  written by separate agents; each of the four posts was checked by another separate agent against the official text;
  findings fixed (EPA: 82.157 scope now "class I or class II ... or a blend containing one", ODS-only sentence limited
  to 50 lb and 82.157 added as a source, mothballing added to the (f) sentence; welding: "taken at the welding
  location" restored, summary widened to metals containing lead or cadmium, unsourced opening sentence reworded;
  Texas: 363.5(c) program types and 363.5(d) classroom-plus-on-the-job condition restored, Plumbing Inspector
  exception added, summary lists the exact alternative credentials; Virginia: 18VAC15-40-32 quote completed, NRS CPE
  attributed to 18VAC15-40-75, NRS applicants without a license must apply for one, teaching row not limited to
  accredited institutions).
- Topic choice: Forklift operator and Wastewater operator (0 explainers) and FAA Part 107 and EPA 609 (1 each) skipped
  for the same reason as earlier runs (candidate sections all covered by study guides or topic pages). Picked four
  topics with 2 explainers each that had no post today.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-12 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Deploy FAILED to start again: run 43274857365 was not started because "recent account payments have failed or your
  spending limit needs to be increased" (GitHub billing). `npm run check` and `npm run format:check` passed locally
  (the build needed `@next/swc-linux-x64-gnu` installed with --no-save in this container). The posts are on main and go
  live on the first Deploy run after billing is fixed.
- Unreachable: www.ecfr.gov intermittently answered "Your IP address has been blocked" (Support Code 02); retries a few
  seconds later succeeded. tsbpe.texas.gov, dpor.virginia.gov and law.lis.virginia.gov were read through WebFetch.

## 2026-11-12 (third scheduled run, started 6:39 p.m. ET)

- 8 posts were already out today (first and second runs), so this run had room for 2 explainers. It published 2 (day
  total 10, the ceiling).
- Published (2 explainers): `forklift-stability-triangle-load-center-osha-1910-178-appendix-a` (explainer, Forklift
  operator; eCFR 29 CFR 1910.178 non-mandatory Appendix A, which the forklift guides list as not covered, plus
  (l)(3), (l)(8) and (o)(2)); `what-sewage-sludge-does-40-cfr-503-not-cover-503-6-exclusions` (explainer, Wastewater
  operator; eCFR 40 CFR 503.6 with 503.1 and 503.9; the biosolids guide covers only 503.6(b) and lists the other
  exclusions as not set out). These are the first explainers for both topics (fewest explainers). eCFR text fetched this
  run (versioner API, as of 2026-11-10). Each post was checked by a separate agent; findings fixed (forklift: summary
  now "3,000 pound capacity" and "almost all counterbalanced trucks", see-saw cited to A-3.1 with A-3.2's
  "counterbalanced" scope, "rule of thumb" removed, (l)(3) "not applicable" exception added, unsourced State-plan
  sentence and opening opinion removed; wastewater: summary keeps "generated at an industrial facility", "ten
  exclusions, (a) through (j)", incinerator sentence now "applies to" with the 503.6(c) co-firing exception,
  unsourced 503.32/503.33 and Subpart D descriptions removed, 503.9(f) paraphrase widened, general caution tied to
  503.6(e)'s reference to part 261). All quotes re-verified by script against the fetched text.
- Rule changes: none. Federal Register search (RULE and PRORULE, published 2026-11-12 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned no documents (124 documents in the window overall). Sanity check (40 CFR
  84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Deploy: run 43331724640 succeeded (GitHub billing problem from the earlier runs is resolved; a manual Deploy run
  43331206978 had also succeeded just before).
- Unreachable: www.ecfr.gov briefly answered "Your IP address has been blocked" (Support Code 02) and now requires
  compressed responses (`curl --compressed`, otherwise HTTP 406); retries after about 30 seconds succeeded.
  www.goraedu.com itself is not allowed by this session's egress proxy, so the live pages were not fetched.

## 2026-11-15 (scheduled run, started 2:45 a.m. ET)

- No posts were out yet today (no runs logged on 2026-11-13 or 2026-11-14), so this run had room for 4 explainers. It
  published 3 (day total 3).
- Published (3 explainers): `biosolids-land-application-notices-preparer-applier-land-owner-40-cfr-503-12` (explainer,
  Wastewater operator; eCFR 40 CFR 503.12(d) to (j) with 503.5, 503.9, 503.10 and 503.11, versioner API as of
  2026-11-10; the biosolids guide lists the 503.12(f) to (j) notices as not covered point by point);
  `what-does-ase-master-technician-status-require` (explainer, ASE automotive certification; ase.com FAQ, Certification
  Pathway and the A1-A9, T1-T8, B2-B5, H1-H8 and S1-S7 test pages); `nabcep-pv-associate-credential-who-can-take-the-exam`
  (explainer, Solar PV certification; nabcep.org Associate Program page and Associate Candidate Handbook v.2.3.5). The
  ASE and NABCEP drafts were written by separate agents from pages read with WebFetch; each of the three posts was
  checked by another separate agent (the ASE and NABCEP checkers re-read every source themselves); findings fixed
  (wastewater: summary now names who sends each State notice and limits the case-by-case override to bulk sludge and
  bulk derived material, "State permitting authority" replaced by "the permitting authority for the State" with
  503.9(p) quoted, State/permit caveat now sourced to 503.5, paragraph list now (d) to (j); ASE: "own expiration date"
  and the unsourced Renewal App mention removed; NABCEP: unsourced PV Installation Professional clause cut, summary
  credits the three-year validity to the handbook, Directory quotes attributed to the Associate Program page, handbook
  date no longer asserted, conversion CE difference quoted, heading "Did the PVA exam change?" renamed). Wastewater
  quotes re-verified by script against the fetched eCFR text.
- Topic choice: Wastewater operator (1 explainer) picked first. Forklift operator (1) skipped: every paragraph of
  1910.178 and its Appendix A is already covered by the forklift guides or the 2026-11-12 post. FAA Part 107 and EPA 609
  (1 each) skipped for the same reason as earlier runs (every candidate section, including 107.7, 107.9, 107.25 to
  107.74, 107.205 and Parts 48 and 89, is covered by study guides). Then ASE and Solar PV (2 each). A fourth explainer
  was not attempted; later runs today have room for up to 7 more posts.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-12 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Deploy: run 43692119999 succeeded.
- Unreachable: none needed (eCFR and federalregister.gov APIs reached from the shell; ase.com and nabcep.org read
  through WebFetch).

## 2026-11-15 (second run, started by hand about 2:58 a.m. ET)

- Catch-up run started manually through the scheduled task, not on its normal schedule. The trigger note says the
  scheduled runs on 2026-11-13 and 2026-11-14 did not happen because GitHub write access to the repo was lost (now
  restored). No posts were backdated; all use 2026-11-15.
- 3 posts were already out today (first run), so this run had room for 4 explainers. It published 3 (day total 6).
- Published (3 explainers): `ground-water-rule-triggered-source-water-monitoring-141-402` (explainer, Drinking water
  operator; eCFR 40 CFR 141.400, 141.402, 141.403 and 141.2; the total coliform guide mentions 141.402 only in passing);
  `cdl-skills-test-in-another-state-out-of-state-training-383-79` (explainer, CDL; eCFR 49 CFR 383.79 and 383.5; no
  guide or post covers 383.79); `pretreatment-industrial-user-data-confidential-40-cfr-403-14` (explainer, Wastewater
  operator, second today; eCFR 40 CFR 403.14, 403.3 and the title of 2.302; the pretreatment guide lists 403.14 as not
  covered). eCFR text fetched this run (versioner API, as of 2026-11-10). Each post was checked by a separate agent;
  findings fixed (water: "three things follow" replaced by the correct sequence, both 141.402(d)(1) invalidation
  conditions quoted, 30/120-day clocks tied to the specific notices, full (a)(6) treatment alternative and "one or
  more" quoted, wholesale five-sample duty added, "State" defined from 141.2, summary keeps "not invalidated" and
  representative sources; CDL: unsourced generalisation and "home State issues the license" removed, knowledge-test
  sentence limited to paragraph (a), link description to the ELDT post corrected; pretreatment: 2.302 URL corrected to
  subchapter-A, unsourced intro and "most reports" removed, effluent heading limited to data provided to the Control
  Authority, inferences ("claim made later", "cannot be shielded", "other business information") and the 403.4 sentence
  removed, advice tone and "Why this matters" replaced by a quoted summary, note that 403.14 is not in the guide).
  All quotes re-verified by script against the fetched text.
- Topic choice: Forklift operator, FAA Part 107 and EPA 609 skipped again (all candidate sections covered, see the first
  run). Wastewater operator had the fewest explainers after the first run (2) and one post today, so it got its second;
  then CDL and Drinking water operator (3 each, none today). A fourth explainer was not attempted.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-15 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (the first run covered 2026-11-12 onward).
- Deploy: run 43692742342 succeeded.
- Unreachable: none.

## 2026-11-15 (third run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 6 posts were already out today (two earlier runs), so this run had room for 4 explainers. It published 4 (day total
  10, the ceiling; later runs today publish rule changes only).
- Published (4 explainers): `powder-actuated-tools-training-daily-test-osha-1926-302-e` (explainer, OSHA construction
  safety; eCFR 29 CFR 1926.302(e), versioner API as of 2026-11-12; no page cited 1926.302);
  `which-power-tools-need-constant-pressure-switch-osha-1910-243` (explainer, OSHA general industry safety; eCFR 29 CFR
  1910.243(a)(2) and 1910.242; no page cited 1910.242 or 1910.243);
  `texas-electrician-apprentice-license-supervision-hours` (explainer, Electrician licensing; four tdlr.texas.gov pages:
  apprentice apply and renew, journeyman apply, electrical FAQ); `illinois-home-inspector-license-renewal-continuing-education`
  (explainer, Home inspector licensing; IDFPR 2026 CE fact sheet and out-of-state CE form, 68 Ill. Adm. Code 1410.160 on
  ilga.gov). The Texas and Illinois drafts were written by separate agents from pages read with WebFetch; every post was
  checked by another separate agent (the state checkers re-read every source sentence by sentence). Findings fixed:
  powder-actuated: unsourced "concrete or steel" intro and "often comes up on jobsites" removed, (e)(4) no longer says
  whose PPE, Subpart E title attributed to the eCFR table of contents, (e)(5) table row completed, ANSI note added;
  power tools: "smaller tools" replaced by "all other hand-held powered tools", saber/scroll/jig limit kept in the table,
  "bring from home" heading and unsourced intro removed, rule terms used ("lock-on control", "positive on-off control"),
  (a)(4)/(a)(5) paragraph cut to stay under 900 words; Texas: comma and period in two quotes corrected, exemptions and
  the course alternative added to the summary, unsourced claim that apprentice hours count toward the journeyman exam
  removed (heading renamed), "Submitting at least" kept, criminal-history scope completed, /electrician/ link text
  corrected, unsourced "set by each state" opener removed; Illinois: period moved outside a quote, out-of-state sentence
  now quotes "may review and recommend approval or disapproval", form requirements completed (fee named without amount),
  IDFPR described as publishing the requirements (licence issuer not stated in the sources), summary keeps the
  harassment training and the 11/30/2028 expiration, note that the exemption comes from the fact sheet, not the rule.
  eCFR quotes re-verified by script against the fetched text.
- Topic choice: EPA 609, FAA Part 107 and Forklift operator (1 explainer each) skipped again for the reasons in the first
  run. EPA 608 (3) skipped: 82.162 is reserved, technician revocation is already covered, 82.169 applies only to
  certifying programs, testing organizations and reclaimers, and 82.166 is a legacy section; every other Subpart F
  section is covered by the study guides or posts. Then four topics with 3 explainers and none today: OSHA construction
  safety, OSHA general industry safety, Electrician licensing, Home inspector licensing. North Carolina was tried first
  for the home inspector post, but no board page could be found on ncdoi.gov, so Illinois was used.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-15 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (some queries needed a retry after empty responses).
  Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Deploy: run 43706741154 succeeded.
- Unreachable: tdlr.texas.gov, idfpr.illinois.gov and www.ilga.gov are refused by the session's egress proxy from the
  shell (read through WebFetch instead); the full Part 1410 page on ilga.gov (EntirePart) could not be read, so Subpart
  F's mandatory topics are not listed. www.ecfr.gov HTML pages return 403 to the shell; the eCFR API works.
- Note: docs/news-keywords.md now marks ASE "not on the roadmap (removed Nov 15, 2026)"; the ASE post published earlier
  today (first run) predates that change and was left as is.

## 2026-11-15 (fourth run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 10 posts were already out today (three earlier runs), the daily ceiling, so this run checked rule changes only.
- Published: none.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-15 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (today is a Sunday). Sanity check (40 CFR 84 from
  2026-05-01) returned the two May 26, 2026 HFC documents.
- Unreachable: none.

## 2026-11-15 (fifth run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 10 posts were already out today (earlier runs), the daily ceiling, so this run checked rule changes only.
- Published: none.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-15 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (six queries needed a retry after empty responses).
  Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Unreachable: none.

## 2026-11-16 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- No posts were out today yet, so this run had room for 4 explainers. It published 4 (day total 4).
- Published (4 explainers): `pretreatment-net-gross-intake-water-credit-40-cfr-403-15` (explainer, Wastewater operator;
  eCFR 40 CFR 403.15 and 403.3, versioner API as of 2026-11-12; the pretreatment study guide lists 403.15 as not
  covered); `colorado-plumbing-license-renewal-continuing-education` (explainer, Plumbing licensing; dpo.colorado.gov
  Plumbing Applications and CE pages); `aws-cwi-exam-eligibility-education-experience` (explainer, Welding
  certification; AWS CWI program page); `nabcep-pv-design-specialist-exam-eligibility-requirements` (explainer, Solar PV
  certification; NABCEP Board Certifications page and Certification Handbook, 2025 Update). The Colorado, AWS and NABCEP
  drafts were written by separate agents from pages read with WebFetch; every post was checked by another separate agent
  (the eCFR checker compared every quote by script; the web checkers re-read every source and confirmed each joined
  quote). Findings fixed: 403.15: summary-table row "Who decides?" changed to who applies to whom, "last amended"
  changed to "source note"; Colorado: unsourced "(and in some places by a city)" removed, exemption lead-in matched to
  the board's wording, "certificates" changed to "CE records"; AWS: table row 3 wording matched to the page, inference
  about unfinished courses replaced by the page's "successfully completed courses", "before they start" removed,
  confirmation-letter sentence limited to booking Parts A and C with Prometric; NABCEP: quote ending punctuation made
  verbatim, nested quotes fixed, "2025 Update" attributed to the handbook cover.
- Topic choice: EPA 609, FAA Part 107 and Forklift operator (1 explainer each) and EPA 608 (3) skipped again for the
  reasons in earlier runs (candidate sections covered). Then the four topics with 3 explainers: Wastewater operator,
  Plumbing licensing, Welding certification, Solar PV certification. Oregon was tried first for plumbing, but its
  journeyman page did not list experience requirements and its CE hours table could not be read, so Colorado was used.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-15 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (run before today's 8:45 a.m. ET publication). Sanity check
  (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Deploy: run 43852392705 succeeded.
- Unreachable: dpo.colorado.gov, www.aws.org and www.nabcep.org refuse the shell (read through WebFetch; the NABCEP
  handbook PDF could not be downloaded from the shell, so its quotes were confirmed through WebFetch only).

## 2026-11-16 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 4 posts were already out today (first run), so this run had room for 4 explainers. It published 4 (day total 8).
- Published (4 explainers): `longer-combination-vehicle-lcv-training-doubles-triples-49-cfr-380` (explainer, CDL; eCFR
  49 CFR 380 Subparts A, B and D; the CDL guides do not cover Part 380); `drinking-water-compliance-samples-certified-laboratory-141-28`
  (explainer, Drinking water operator; eCFR 40 CFR 141.28, 141.89 and 142.10); `osha-safety-color-code-red-yellow-signs-tags-1910-144-145`
  (explainer, OSHA general industry safety; eCFR 29 CFR 1910.144 and 1910.145 with Appendix A to 1910.145(f));
  `osha-construction-debris-chutes-dropping-waste-1926-252` (explainer, OSHA construction safety; eCFR 29 CFR 1926.252).
  All text read from the eCFR versioner API (current to 2026-11-12). Each post was checked by a separate agent against
  the fetched text (quotes compared by script, then re-checked by script after fixes). Findings fixed: LCV: capital
  "Allow" in the 380.113 quote, "clean record" replaced by "within the rule's limits", out-of-service bullet no longer
  says "while operating a CMV", grandfathered drivers' continuing exemption added, opening sentence keeps the interstate
  and 80,000 lb scope; 141.28: "same split" for 141.89 changed to "similar split" (four of the seven measurements),
  unsourced example and "list comes from your state" removed, primacy sentence keeps the 142.10(b)(3) waiver, quote
  punctuation fixed, table labels completed (Subparts E and Z); colors: tag colors described as recommended by Appendix
  A (not "non-mandatory appendix"), "intended to cover" scope kept, ANSI incorporation credited to 1910.6, instruction
  duty limited to danger and caution signs, "Warning" tags (f)(7) added; 1926.252: "inside the building" and "open
  trough" inferences removed, barricade paraphrase matches "completely enclosed" and "debris handling ceases above",
  burning sentence no longer infers, "more than 20 feet" kept.
- Topic choice: EPA 609, FAA Part 107 and Forklift operator (1 explainer each) and EPA 608 (3) skipped again for the
  reasons in earlier runs (candidate sections covered). Then four of the six topics with 4 explainers and none today
  (CDL, Drinking water operator, OSHA general industry safety, OSHA construction safety; all eCFR-based). Electrician
  licensing and Home inspector licensing are left for the evening run.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-16 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents; today's issue (104 documents) was already in the API.
  Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Deploy: run 43922596864 succeeded.
- Unreachable: none. The eCFR API answered "Your IP address has been blocked" to a burst of requests; it worked again
  after a one-minute pause with slower requests.

## 2026-11-16 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were already out today (first and second runs), so this run had room for 2 explainers (10-post ceiling). It
  published 2 (day total 10).
- Published (2 explainers): `minnesota-journeyworker-electrician-license-experience-hours` (explainer, Electrician
  licensing; Minnesota DLI pages on electrical license experience, registered unlicensed electricians and electrical
  continuing education, and Minn. Stat. 326B.33, 2026 version); `massachusetts-associate-home-inspector-to-home-inspector-license`
  (explainer, Home inspector licensing; mass.gov associate home inspector how-to page, 266 CMR 3.00 and 4.00 (Mass.
  Register #1567, 2/13/26) and M.G.L. c. 112, § 222). Both drafts were written by separate agents from pages read with
  WebFetch; each was checked by another separate agent that re-read every source. Findings fixed: Minnesota: 2009 date
  limit added to the registration rule in the summary, school-term experience described as "no credit" (not "limits"),
  supervision quote recast as part of DLI's list of conditions with source punctuation, CE renewal sentence quoted in
  full (including "or until ..."), "The statute matches" changed to "The statute states", unsourced "(and in some places
  by a city)" removed, statute paraphrase widened to "wiring, apparatus and equipment", the 24-of-48 point labeled as
  our arithmetic, unsourced forms-page sentence and "planned topic" line removed (the /electrician/ hub is available);
  Massachusetts: wrong "does not explain indirect supervision" replaced by the 266 CMR 4.06(7) quote, one-year
  computation sentence from 266 CMR 3.01 added, mock-inspection quote made verbatim through "266 CMR 5.05", "two
  licenses" corrected (3.01(2) also has a reciprocity path), unsourced "part of the Division of Occupational
  Licensure" removed, exam advice reworded.
- Topic choice: the two remaining topics with 4 explainers and none today (Electrician licensing, Home inspector
  licensing), as planned in the second run. States not yet covered were chosen (Minnesota, Massachusetts). Minn. R.
  3800.3520 itself could not be read (WebFetch permission timed out); the age-17 and school-term limits are quoted
  from DLI's page, which restates that rule. M.G.L. c. 112, § 223 and a mass.gov "apply for a home inspector license"
  page could not be read; nothing in the post relies on them.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-16 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Deploy: run 43983102539 succeeded.
- Unreachable: www.mass.gov, www.dli.mn.gov, www.revisor.mn.gov and malegislature.gov refuse the shell (egress proxy);
  read through WebFetch. One Federal Register API call (14 CFR 43) returned an empty body and succeeded on retry.

## 2026-11-17 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 1 rule change and 4 explainers (day
  total 5).
- Published (1 rule change): `faa-proposes-electronic-payment-only-mechanic-replacement-certificate-65-16`
  (rule-change, FAA A&P mechanic; FR Doc. 2026-23397, "Modernizing to Electronic Payments", proposed rule published
  2026-11-17, comments due 2027-01-04, full text from govinfo; current 14 CFR 65.16 from the eCFR API). The post covers
  only 65.16 and the 13.18 payment method; the parts 47, 49, 61, 63, 187 and 406 changes do not touch a roadmap
  certification's rules a test-taker needs.
- Published (4 explainers): `sewage-sludge-surface-disposal-site-location-crops-grazing-40-cfr-503-24` (explainer,
  Wastewater operator; eCFR 40 CFR 503.21, 503.22 and 503.24, the 503.24 practices our biosolids guide lists as not
  covered); `oregon-journeyman-plumber-license-exam-hours-classroom-training` (explainer, Plumbing licensing; Oregon
  License Directory entry, BCD form 440-2571 and BCD journeyman plumber license page);
  `aws-certified-associate-welding-inspector-cawi-path-to-cwi` (explainer, Welding certification; aws.org CAWI and CWI
  pages); `nabcep-pv-installer-specialist-exam-eligibility-requirements` (explainer, Solar PV certification; NABCEP
  Board Certifications page and 2025 Certification Handbook, Section 6 and 2.4). The three web-sourced drafts were
  written by separate agents from pages read with WebFetch; every post was checked by another separate agent (eCFR and
  FR quotes compared by script; web pages re-read by the checker). Findings fixed: FAA: "lags its own practice"
  reworded to FAA's "diverges" sense; 503.24: "threatened" and critical habitat added to the summary, 503.22(b)
  sentence no longer adds "when the rule took effect" or floodplains, "safe" paraphrase removed, sewage sludge unit
  definition exclusion ("stored or treated") added, study-guide coverage stated precisely (storm capacity, active-unit
  methane, public access), State exam sentence matched to the hub wording, trimmed to under 900 words; Oregon:
  employer condition quoted in full ("out of business, deceased or otherwise unlocatable"), military "other reliable
  documentation" alternative added, three split quotes merged, unsourced apprentice-form advice and "set by each state
  (and in some places by a city)" replaced, straight apostrophes; AWS: summary comparison attributed to AWS's pages, not
  to AWS; NABCEP: two quote punctuation fixes, "or government equivalent" kept in the provider quote, arithmetic limited
  to 1 to 999 kW installations (under 1 kW does not count), two split quotes merged.
- Topic choice: EPA 609, FAA Part 107 and Forklift operator (1 explainer each) and EPA 608 (3) skipped again for the
  reasons in earlier runs. Then the four topics with 4 explainers (Wastewater operator, Plumbing licensing, Welding
  certification, Solar PV certification). Oregon chosen as a state not yet covered for plumbing. The Oregon BCD
  continuing-education page could not be read (WebFetch permission timed out) and OAR 918-695-0030 was found only on
  non-.gov copies; nothing in the post relies on them.
- Rule changes: Federal Register API search (RULE and PRORULE, published 2026-11-16 or later) for every CFR part in
  docs/daily-news.md plus 40 CFR 143 returned only FR Doc. 2026-23397 (14 CFR 65). Sanity check (40 CFR 84 from
  2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `next build` stopped twice with a "SecurityFatalError" upgrade reminder for Next.js 16.4.3 after all pages
  were generated; the same command passed on retry. Not upgraded (outside this run's scope); flagged to the owner.
- Deploy: run 44070083370 succeeded.
- Unreachable: www.oregon.gov, aws.org and nabcep.org refuse the shell (egress proxy); read through WebFetch. The
  Federal Register API answered "Your IP address has been blocked" after a burst of requests and empty bodies for two
  calls (40 CFR 403, 763) that succeeded on retry.

## 2026-11-17 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 5 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 9).
- Published (4 explainers): `osha-aerial-lift-rules-general-industry-1910-67` (explainer, OSHA general industry safety;
  eCFR 29 CFR 1910.67); `osha-demolition-preparatory-operations-engineering-survey-1926-850` (explainer, OSHA
  construction safety; eCFR 29 CFR 1926.850 and 1926.851); `cdl-masking-convictions-deferral-diversion-384-226`
  (explainer, CDL; eCFR 49 CFR 384.226, 384.225, 384.105, 384.101 and 383.5);
  `individual-filter-turbidity-exceedance-follow-up-141-175-141-563` (explainer, Drinking water operator; eCFR 40 CFR
  141.170, 141.174, 141.175, 141.560 to 141.564, 141.570 and 141.571). All eCFR text read from the versioner API (as of
  2026-11-13); quotes compared by script. Each post was checked by a separate agent. Findings fixed: aerial lift:
  training rule and the other (c)(2) rules now scoped to extensible and articulating boom platforms (summary and body),
  (c)(1) noted as the only ladder/tower truck rule, upper-controls quote made a full sentence, "two questions",
  electrical guide described as covering parts of Subpart S, field-modification section cut for length; demolition:
  summary keeps the "apparent or suspected" condition of (e), "Step N" headings removed and intro says which paragraphs
  are tied to the start of work; CDL: "ticket" replaced by "conviction" (title, alt, card, bullets), 384.105(a) added so
  the 383.5 definition applies to Part 384, "rebated, suspended, or probated" reading corrected, 3-year retention keeps
  "or longer" under 384.231(d), 384.225(b) wording, authorized agents, study-guide link no longer claims 383.5
  definitions, self-reporting link text narrowed (employer notice remains); water: summary allows CFE monitoring for
  two-filter small systems and "at least every 15 minutes", 0.5 NTU row wording matches 141.175(b)(2), CFE note under
  the table, lime-softening citation to both sections, study-guide description corrected (141.70 to 141.76).
- Topic choice: EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in earlier runs. The four
  topics already with an explainer today (Wastewater operator, Plumbing licensing, Welding certification, Solar PV
  certification) were left for balance; CDL, Drinking water operator, OSHA construction safety and OSHA general industry
  safety (5 each, none today) were picked as eCFR-based topics. Electrician licensing and Home inspector licensing (5
  each, none today) remain for the third run, which has room for 1 post (10 minus 9).
- Rule changes: none new. Federal Register API search (RULE and PRORULE, published 2026-11-17 or later) for every CFR
  part in docs/daily-news.md plus 40 CFR 143 returned only FR Doc. 2026-23397 (14 CFR 65), already covered this
  morning. Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: local `npm run check` stopped once with the Next.js "SecurityFatalError" upgrade reminder and passed on retry.
- Deploy: run 44141638244 FAILED at the "Security audit (fail on high or critical)" step, not at the posts: a new high
  advisory for picomatch (GHSA-fc5q-39xc-vjpf, every version affected, no fix available) reached through
  eslint-config-next, fast-glob, micromatch and tinyglobby. The four posts are on main but not live until the owner
  decides how to handle the audit gate. Dependencies were not changed (outside this run's scope).
- Unreachable: the eCFR renderer API answered "Your IP address has been blocked" once; the versioner API worked.

## 2026-11-17 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 9 posts were out today, so this run had room for 1 post. It published 0 rule changes and 1 explainer (day total 10).
- Published (1 explainer): `osha-hazardous-classified-locations-electrical-equipment-1910-307` (explainer, Electrician
  licensing; eCFR 29 CFR 1910.307 and 1910.399, read from the versioner API as of 2026-11-13). Quotes compared by
  script. Checked by a separate agent; findings fixed: opening no longer says ordinary equipment "may not be used"
  (1910.307(e) allows general-purpose equipment in Division 2 on the employer's showing), examples matched to the
  regulation's wording (gasoline dispensing, grain handling), (c)(2)(ii) described as provisions that "modify" the
  marking rule (not exceptions, since (E) adds a marking), Division 2 sentence keeps "or equipment in general-purpose
  enclosures" and drops "only". Construction (1926 Subpart K) and 1910.302 applicability not covered.
- Topic choice: EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in earlier runs. Electrician
  licensing and Home inspector licensing (5 each, none today) were the candidates; Electrician licensing picked because
  hazardous (classified) locations are explicitly listed as not covered in the OSHA construction electrical guide and
  no page or post cites 1910.307. Home inspector licensing left for tomorrow.
- Rule changes: none new. Federal Register API search (RULE and PRORULE, published 2026-11-17 or later) for every CFR
  part in docs/daily-news.md plus 40 CFR 143 returned only FR Doc. 2026-23397 (14 CFR 65), already covered this
  morning. Four empty replies (29 CFR 1926, 40 CFR 142, 403; 10 CFR 34) returned count 0 on retry. Sanity check (40 CFR
  84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `node_modules` was missing; `npm ci` run. `npm run check` and `npm run format:check` passed.
- Deploy: run 44202318116 FAILED at "Security audit (fail on high or critical)", the same picomatch advisory
  (GHSA-fc5q-39xc-vjpf, no fix available) as the second run. Local `npm audit --audit-level=high` still reports 9 high.
  The second and third runs' five posts are on main but not live until the owner handles the audit gate. Dependencies
  not changed (outside this run's scope).
- Unreachable: the eCFR versioner API answered "Your IP address has been blocked" for 1910.302 after two fetches.

## 2026-11-18 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 3 explainers (day
  total 3).
- Published (3 explainers):
  - `utah-residential-journeyman-plumber-license-hours-education-exams` (explainer, Plumbing licensing; Utah DOPL
    residential journeyman application page, exam information page and FAQ, read with the web-fetch agent). Checked
    by a separate agent; findings fixed: the FAQ's remote written / in-person practical exam statements removed (the
    FAQ says this for the Journeyman Plumber license, not the residential one), the "hours before the exam" FAQ answer
    now named as an answer about the journeyman or master exam, "paper application form" removed (not on the page),
    scheduling link reworded. The (non-residential) journeyman route was left out because DOPL's application page
    (8,000 hours) and exam page (6,000 hours) disagree; the residential pages agree (6,000 / 12,000 hours).
  - `north-carolina-home-inspector-license-200-hour-education-exam-insurance` (explainer, Home inspector licensing;
    N.C.G.S. Chapter 143 Article 9F, the Board's rules booklet effective June 1, 2026 (11 NCAC 08), OSFM apply page).
    Checked by a separate agent (all quotes confirmed under the cited sections); fix: insurance amounts now "set by the
    statute and the Board (Rule .1006(b) sets the bond amount)". No dollar amounts in the post. CE rule .1300 not read
    verbatim (booklet tail truncated), so the post gives only the statute's 12 to 20 hour range.
  - `sewage-sludge-surface-disposal-pathogens-vector-attraction-daily-cover-40-cfr-503-25` (explainer, Wastewater
    operator; eCFR 40 CFR 503.25, 503.33, 503.32, 503.21, 503.9, versioner API as of 2026-11-13). Quotes compared by
    script. Checked by a separate agent; fixes: 503.9(f) septage exclusions added, turf harvesting added to the Class B
    site restriction list, eCFR date wording clarified.
- Not published: an AWS Certified Welding Supervisor (CWS) explainer (Welding certification). The web-fetch agent got
  only navigation text from www.aws.org/certification/cws_faqs and a summary with conflicting experience figures, so
  nothing could be quoted verbatim. Solar PV certification (5 explainers) not attempted: NABCEP's eligibility and
  recertification pages are already covered. Fourth slot left empty rather than padded.
- Topic choice: EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in earlier runs. Picked
  from the five topics with 5 explainers (Home inspector licensing, Plumbing licensing, Wastewater operator, Welding
  certification, Solar PV certification).
- Rule changes: none new. Federal Register API search (RULE and PRORULE, published 2026-11-17 or later) for every CFR
  part in docs/daily-news.md plus 40 CFR 143 returned only FR Doc. 2026-23397 (14 CFR 65), already covered. Sanity check
  (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `node_modules` was missing; `npm ci` run. `npm run check` and `npm run format:check` passed.
- Deploy: run 44289163024 FAILED at "Security audit (fail on high or critical)", the same picomatch advisory
  (GHSA-fc5q-39xc-vjpf) as on 2026-11-17 (the 02:55 UTC scheduled Deploy failed the same way). Posts from the 2026-11-17
  second and third runs and this run are on main but not live until the owner handles the audit gate. Dependencies
  not changed (outside this run's scope).
- Unreachable: commerce.utah.gov, ncleg.gov and ncosfm.gov refuse the shell (read with the web-fetch agent);
  www.aws.org CWS page body unreadable through the web-fetch agent.

## 2026-11-18 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 3 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 7).
- Published (4 explainers):
  - `can-cdl-school-give-skills-test-third-party-tester-383-75` (explainer, CDL; eCFR 49 CFR 383.75, versioner API as of
    2026-11-16; the CDL standards guide lists 383.75 as not covered). Checked by a separate agent; fixes: summary "if the
    conditions ... are met", heading "the same test?" (no "easier"), school sentence limited to what (a)(7) bars plus
    "Your State's rules may say more", study note now says same version/instructions/scoring sheets on a State-approved
    route (advice removed), guide topics listed in full, bond wording "initiate and maintain", intro claims removed.
  - `when-can-concrete-forms-shores-be-removed-osha-1926-703` (explainer, OSHA construction safety; eCFR 29 CFR 1926.703
    and 1926.700, as of 2026-11-16; no guide covers Subpart Q). Checked by a separate agent; fixes: summary keeps the
    "conditions followed" and "results show sufficient strength" conditions, slabs-on-grade/slip-forms exception tied
    to (e)(1), (b)(8)(i) "whenever ... tiered" wording, full verb lists for (a)(1) and the appendix, subpart title
    replaced by 1926.700(a) wording. Card regenerated after the title overlapped the date box.
  - `resistance-spot-welding-machine-guarding-osha-1910-255` (explainer, Welding certification; eCFR 29 CFR 1910.255, as
    of 2026-11-16; the general industry welding guide quotes only its installation, voltage and maintenance rules).
    Checked by a separate agent; fixes: (b) rules scoped to nonportable spot and seam machines in summary and body,
    (c) described as all portable guns with (c)(2) limited to suspended equipment, (b)(2) restated (insulation,
    interlocks wired into the control circuit, "absolute discharge" quoted), intro no longer says certification covers
    resistance welding, heading on doors and access panels, welding hub described as available (not planned).
  - `nabcep-pv-system-inspector-pvsi-eligibility-exam-recertification` (explainer, Solar PV certification; NABCEP
    Certification Handbook 2025 Update, read with the web-fetch agent: Sections 1, 10, 14.4, 14.6, 15, 17.2, 19.8,
    20.1, 21.1.2, 21.1.4). Checked by a separate agent that re-read the handbook (all quotes confirmed); fixes: summary
    lists the recertification application and fee and the exam alternative, sixth 10.1 bullet added, "passing score is
    required" added, 17.2 named "What is Provided at the Exam", "immediately" restored for directory removal, solar
    hub described as the OSHA installer hub, "Unlike NABCEP's installer..." comparison and the ambiguous LRP/CBT
    exam-format table removed. No fee amounts.
- Topic choice: EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in earlier runs. Solar PV
  certification and Welding certification (5 each) first; then two 6-explainer topics with no post today (CDL, OSHA
  construction safety). Plumbing licensing, Home inspector licensing and Wastewater operator already had a post today.
  Welding used eCFR because 1910.252(c)(1)(iv) is already covered by the 2026-11-12 post.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-18 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (14 CFR 48 and 40 CFR 763 gave empty replies once and
  count 0 on retry). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `node_modules` was missing; `npm ci` run. `npm run check` stopped once with the Next.js security upgrade
  reminder and passed on retry (the suggested upgrade was not run: outside this run's scope). `npm run format:check`
  passed.
- Deploy: run 44363269580 succeeded (the audit step that failed on 2026-11-17 and this morning passed), so the posts
  held back since the 2026-11-17 second run are live too.
- Unreachable: the eCFR versioner API answered "Your IP address has been blocked" once (retry worked) and now requires
  `Accept-Encoding` compression (`curl --compressed`). nabcep.org read with the web-fetch agent.

## 2026-11-18 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 7 posts were out today, so this run had room for 3 explainers. It published 0 rule changes and 3 explainers (day
  total 10, the daily ceiling).
- Published (3 explainers):
  - `osha-jack-inspection-rated-load-blocking-1910-244` (explainer, OSHA general industry safety; eCFR 29 CFR 1910.244,
    version 2026-11-16; no guide or post covered it). Checked by a separate agent (all 17 quotes verified by script);
    fixes: unsourced opening sentence about where jacks are used removed, "not meant to be the only support" and "does
    not allow a delay" restated as what (a)(2)(iii) requires, "one locality" condition kept as "constant or intermittent
    use at one locality" in summary and body.
  - `uncovered-finished-water-storage-cover-or-treat-40-cfr-141-714` (explainer, Drinking water operator; eCFR 40 CFR
    141.714, 141.700, 141.721(b), 141.2, version 2026-11-16; only a definition question covered it). Checked by a
    separate agent (all 13 quotes verified by script); fixes: Subpart W named by its eCFR heading "Enhanced Treatment for
    Cryptosporidium" (the "Long Term 2" name is not in the cited text), State notification and the State-approved schedule
    alternative added to the summary and body, unsourced "once stored" opening removed, raw-water sentence marked as a
    reading of the definition. A sentence saying an open facility can stay uncovered only with the treatment option was
    removed before the check (it ignored the schedule alternative).
  - `colorado-electrician-license-renewal-continuing-education-24-hours` (explainer, Electrician licensing; Colorado
    State Electrical Board pages dpo.colorado.gov/Electrical/CE and /Electrical/Applications, read with the web-fetch
    agent). Checked by a separate agent that re-read both pages (all quotes matched); fixes: first-renewal exception
    worded as the board's "condition of issuance", unsourced "set at the state or local level" and "rules electricians
    work under" removed, curly apostrophe restored in a quote. The Applications page still shows a September 30, 2023
    expiration date, so the post gives no date and points to the online account. Card regenerated twice (title too close
    to the date box). No fee amounts.
- Topic choice: EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in earlier runs. The three
  6-explainer topics with no post today were picked (Drinking water operator, Electrician licensing, OSHA general
  industry safety).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-18 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (14 CFR 147 gave an empty reply once and count 0 on
  retry). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm run check` stopped once with the Next.js security upgrade reminder and passed on retry (the upgrade was not
  run: outside this run's scope). `npm run format:check` passed.
- Deploy: run 44423717960 succeeded.
- Unreachable: dpo.colorado.gov refuses the shell (read with the web-fetch agent).

## 2026-11-19 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- No posts were out today, so this run had room for up to 4 explainers. It published 0 rule changes and 3 explainers
  (day total 3).
- Published (3 explainers):
  - `massachusetts-journeyman-plumber-license-6800-hours-550-hours-theory` (explainer, Plumbing licensing; 248 CMR 11.00,
    Mass. Register #1559, 10/24/2025, read from mass.gov with the web-fetch agent: 11.02(1), 11.02(2), 11.02(8), 11.03).
    Checked by a separate agent that re-read the regulation (all 24 quotes reported exact); fixes: summary and heading say
    11.02(1) sets eligibility for the journeyman examination (not the license itself), the 11.02(8) exception restated as
    work under a "Public Comprehensive High School Career/Vocational Technical School Program" (no "approved"). The
    fetch returned only part of the PDF; 11.06 (tier breakdown) was not read and the post does not describe it. No fee
    amounts.
  - `arizona-home-inspector-certification-84-hours-30-parallel-inspections` (explainer, Home inspector licensing; Arizona
    State Board of Technical Registration rule R4-30-247 (Supp. 24-1, effective May 25, 2024), Home Inspections General
    Information and Home Inspector Applicant FAQ, read with the web-fetch agent). Checked by a separate agent that
    re-read all three pages (all quotes matched); fixes: "board's standards of professional practice" replaced by the
    rule's "shall meet the standards in R4-30-301.01", (B)(9) report described with its R4-30-301.01 condition and "the
    Report Checklist Supplement", comma restored in the accreditation sentence. The pages state no continuing education
    requirement for renewal, and the post says so. Card regenerated once (title too close to the date box). No fee,
    bond or insurance amounts.
  - `aws-certified-welding-supervisor-cws-eligibility-validity-renewal` (explainer, Welding certification; AWS page
    "Certified Welding Supervisor (CWS) Program", www.aws.org/certification/CWS_FAQs, read with the web-fetch agent).
    Checked by a separate agent that re-read the page (all 13 quotes matched); fix: the nine-year recertification now
    includes the listed documentation of continued welding-supervisor activity in summary and body, not only the
    exam-or-80-PDH option. The page states no question count, time or passing score, and the post says so. No fees.
- Skipped: Solar PV certification (6 explainers) was planned as a fourth post on NABCEP's PV Commissioning & Maintenance
  Specialist, but the web-fetch agent could not read the NABCEP handbook PDF (Handbook-1-23-25-V2.pdf; permission
  request not answered in time), so it was not written. Wastewater operator (6) skipped: every section of 40 CFR 133,
  403 and 503 that a practical question would rest on is already in a study guide or post. Welding used AWS because 1910
  Subpart Q and 1926 Subpart J are covered by the two OSHA welding guides and earlier posts. EPA 609, FAA Part 107,
  Forklift operator and EPA 608 skipped for the reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-18 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Build: `node_modules` was missing; `npm ci` run. `npm run check` stopped once with the Next.js security upgrade
  reminder and passed on retry (the upgrade was not run: outside this run's scope). `npm run format:check` passed.
- Deploy: run 44509498984 succeeded.
- Unreachable: www.nabcep.org handbook PDF (web-fetch permission not granted in time). mass.gov, btr.az.gov and aws.org
  refuse the shell (read with the web-fetch agent).

## 2026-11-19 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 3 posts were out today, so this run had room for up to 4 explainers. It published 0 rule changes and 4 explainers
  (day total 7).
- Published (4 explainers):
  - `nabcep-pv-commissioning-maintenance-specialist-pvcms-eligibility-exam-recertification` (explainer, Solar PV
    certification; NABCEP Certification Handbook 2025 Update (Handbook-1-23-25-V2.pdf, Sections 2.4, 7, 14.6, 15, 17.2,
    19.8, 21.1.2, 21.1.4) and the Apply Now page, read with the web-fetch agent; the PDF that failed in the first run
    was read this time). Checked by a separate agent that re-read both pages; fixes: "12 Project Credits of work on PV
    systems" changed to "12 Project Credits" (7.2/7.3 say only "systems"), three quotes ended at the source's own
    punctuation, CE exam alternative limited to before the period ends, renewal year stated as uncertified with a late
    fee (no amount). The handbook (one year) and the Apply Now page (two years) disagree on the exam eligibility window;
    the post states both and tells readers to check. No fees, no passing score (not captured).
  - `cdl-insulin-treated-diabetes-dot-medical-card-391-46` (explainer, CDL; eCFR 49 CFR 391.46 and 391.45(e), as of
    2026-11-17; the driver qualifications study guide says 391.46 is "not summarized here"). Checked by a separate
    agent (all citations correct); fixes: the medical examiner quote now includes "free of complications" scope,
    trailing punctuation moved outside eight quotes, 12-month quote completed with "allowed by § 391.45(e)".
  - `can-workers-ride-material-hoist-osha-1926-552` (explainer, OSHA construction safety; eCFR 29 CFR 1926.552, as of
    2026-11-17; no guide or post covered 1926 Subpart N hoists). Checked by a separate agent (26 quotes and all
    citations correct); fixes: summary limits competent-person supervision to the pre-service inspection, unsourced
    intro generalities removed, four quotes' end punctuation fixed.
  - `can-water-system-use-bottled-water-point-of-entry-devices-141-101-141-100` (explainer, Drinking water operator;
    eCFR 40 CFR 141.101, 141.100, 141.2, 142.57, 142.62, as of 2026-11-17). Checked by a separate agent (21 quotes
    exact); fixes: unsourced primacy sentence replaced, "FDA rules" replaced by the 21 CFR sections the rule names,
    142.62(f) added for variances, (h)(7) lead and copper scope restated with 141.83/141.84. The CFR's own
    cross-reference error in 142.57(c) ("§ 141.62(h)") is not quoted.
  - Cards: three regenerated once (title lines ran into the date box or wrapped).
- Topic choice: Solar PV certification (6 explainers) first. Wastewater operator (6) skipped again (all candidate
  sections covered, see the first run today). EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the
  reasons in earlier runs. Then three 7-explainer topics with no post today: CDL, OSHA construction safety, Drinking
  water operator.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-19 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Build: `node_modules` was missing; `npm ci` run. `npm run check` stopped once with the Next.js security upgrade
  reminder and passed on retry (the upgrade was not run: outside this run's scope). `npm run format:check` passed.
- Deploy: run 44581660908 succeeded.
- Unreachable: www.nabcep.org refuses the shell (read with the web-fetch agent). www.ecfr.gov web pages redirect the
  shell to unblock.federalregister.gov; the eCFR API was used for all text.

## 2026-11-19 (third run, scheduled 6:40 p.m. ET, started 6:40 p.m. ET)

- 7 posts were out today, so this run had room for 3 explainers. It published 0 rule changes and 3 explainers (day
  total 10).
- Published (3 explainers):
  - `does-a-lab-need-a-chemical-hygiene-plan-osha-1910-1450` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.1450, as of 2026-11-17; no guide or post cited 1910.1450). Checked by a separate agent (all 36 quotes verbatim
    by script); fixes: (a)(2) now lists all three exceptions with the "unless that particular standard states otherwise"
    qualifier, monitoring notice cited as (d)(4) with the posting alternative, unsourced intro examples (school,
    hospital, quality-control labs) removed, (g)(1)(ii) surveillance and (g)(2) physician wording added, three list
    items worded closer to (e)(3) and (f)(4).
  - `idaho-journeyman-electrician-license-apprenticeship-or-16000-hours` (explainer, Electrician licensing; Idaho Code
    54-1007, DOPL Electrical Journeyman License Application (rev. Aug 2, 2024) and Active Registration Waiver form, read
    with the web-fetch agent). Checked by a separate agent that re-read all three; fixes: waiver quote includes "and/or
    military documentation showing relevant experience", "if required by the state" restored in the hours quote, NERA
    and Oregon applicant sections named as not covered, the 8,000-hour line paraphrased (PDF layout made its heading
    placement uncertain). IDAPA 24.39.10 could not be read (files.dfm.idaho.gov permission timed out); the post says it
    does not quote the rule. DOPL proposed electrical rules dated 2026-08-13 were seen in search but not read: a lead
    for a later check (state rule, not a federal one).
  - `tennessee-home-inspector-license-90-hours-exam-32-hours-ce` (explainer, Home inspector licensing; four tn.gov Home
    Inspector Licensing Program pages: license, exam info, renewal, education, read with the web-fetch agent). Checked
    by a separate agent that re-read all four (all quotes verbatim; the writer's summary-only facts confirmed); fixes:
    "valid and current" limited to E&O coverage, sworn statement added to the inactive-to-active requirements,
    "commissioner-approved" and "certification of completion" matched to the page, general opening claim about other
    states removed. Rule 0780-05-12 and T.C.A. 62-6-3 were found only on non-.gov sites and not used. No dollar amounts.
- Topic choice: Wastewater operator (6) skipped again (all candidate sections covered, see the first run today). EPA
  609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in earlier runs. Then the 7-explainer topics
  with no post today (Electrician licensing, OSHA general industry safety) and Home inspector licensing (one today,
  new state).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-19 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Build: `node_modules` was missing; `npm ci` run. `npm run check` stopped once with the Next.js security upgrade
  reminder and passed on retry (the upgrade was not run: outside this run's scope). `npm run format:check` passed.
- Deploy: run 44641504836 succeeded.
- Unreachable: files.dfm.idaho.gov (Idaho administrative rules PDF; web-fetch permission timed out). tn.gov, dopl.idaho.gov
  and legislature.idaho.gov were read with the web-fetch agent.

## 2026-11-20 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (4 explainers, each written by a separate writer agent and checked by another agent that re-read the
  official text itself):
  - `wisconsin-journeyman-plumber-license-exam-apprenticeship-renewal` (explainer, Plumbing licensing; two Wisconsin
    DSPS journeyman plumber pages, read with WebFetch). Fixes: out-of-state route paragraph now quotes the section's
    summary and detailed list (it asks for an exam passed "in any other state") instead of judging the heading,
    "substantially similar" state condition added, recognition condition added to the out-of-state apprenticeship,
    "printed notes" added to the binder, exam-instructions sentence matched to the page, split CE quote joined. DSPS's
    "licensure by examination" page and trades FAQ (permission timed out) and docs.legis.wisconsin.gov (refused) could
    not be read; SPS 305.07 and 305.09 are named, not quoted. No fee amounts.
  - `nabcep-pv-technical-sales-professional-pvts-eligibility-exam-recertification` (explainer, Solar PV certification;
    NABCEP Certification Handbook, 2025 Update, read with WebFetch in pieces; the shell download was refused). Fixes:
    four quotes' punctuation made verbatim (Category A joined into one continuous quote, 9.5.2 "Forty" sentence, 9.7.2
    letter, 9.1 bullet). The 2022 PVTS announcement page was read but not used (its credit bands differ from the 2025
    handbook).
  - `aws-senior-certified-welding-inspector-scwi-eligibility-endorsements` (explainer, Welding certification; AWS SCWI
    page, read in full with WebFetch). Fixes: role quote completed with "(CWI) and Certified Associate Welding
    Inspectors (CAWI)", unsupported "visual acuity record" gloss of "VAR Form" removed. The page's own conflict on
    education (no requirement vs. FAQ) is quoted both ways.
  - `osha-rollover-protective-structures-rops-construction-equipment-1926-1000` (explainer, OSHA construction safety;
    eCFR 29 CFR 1926.1000-1003 and 1926.602, version 2026-11-17; no guide or post cited Subpart W). Checker confirmed
    all quotes verbatim; fixes: summary keeps the rubber-tired / wheel-type / crawler limits of 1926.1000(a), 1926.602
    described as its paragraph (a) on earthmoving equipment.
- Topic choice: Wastewater operator (6) skipped again (all candidate sections covered). EPA 609, FAA Part 107, Forklift
  operator and EPA 608 skipped for the reasons in earlier runs. Then the three 7-explainer topics (Plumbing licensing,
  Solar PV certification, Welding certification) and OSHA construction safety (8).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-19 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents (run before today's 8:45 a.m. ET publication). Sanity
  check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run. `npm run check` stopped once with the Next.js security upgrade reminder and passed on retry (the
  upgrade was not run: outside this run's scope). `npm run format:check` passed.
- Deploy: run 44723395254 succeeded.
- Unreachable: dsps.wi.gov (two pages: permission timed out), docs.legis.wisconsin.gov (refused), nabcep.org PDF from
  the shell (403; read with WebFetch). aws.org and dsps.wi.gov were read with WebFetch.

## 2026-11-20 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (4 explainers, each written by a separate writer agent and checked by another agent that re-read the
  official text itself):
  - `who-needs-hazwoper-training-osha-1910-120-hours` (explainer, OSHA general industry safety; eCFR 29 CFR 1910.120,
    fetched through the eCFR API; no guide or post covered HAZWOPER). Checker confirmed 31 quotes verbatim by script;
    fixes: three (e)(1)(i)/(e)(4) quotes no longer end with a period the source lacks, (e)(1)(i) exposure condition
    restored, (e)(6) certifier matched to the rule, (e)(9) supervised field experience added, Note (B) generator
    exemption stated as the rule words it, "HAZWOPER" presented as our label (not in the eCFR text), Appendix E noted as
    non-mandatory, trimmed under 900 words.
  - `cdl-driver-self-admission-drug-alcohol-use-382-121` (explainer, CDL; eCFR 49 CFR 382.121, 382.107, 382.103,
    382.605, 382.705; versioner API as of 2026-11-18). Checker confirmed 21 quotes and the subpart paths; fixes:
    Clearinghouse conclusion narrowed to the 382.107 definition's own exception (subpart B scope quoted), six quotes'
    end punctuation moved outside, summary now lists all four (a) conditions and "education or treatment", "drivers"
    changed to the rule's "employees". Part 40 not fetched; only its cross-reference is named.
  - `consecutive-water-system-monitoring-40-cfr-141-29` (explainer, Drinking water operator; eCFR 40 CFR 141.29, 141.2,
    141.3, 141.201, 141.152, 141.402). Checker confirmed quotes by script; fixes: two quotes' punctuation, overstated
    "monitors unless the State has modified" line reworded to what 141.29 says, 141.402(a)(4)(i) sample scope added,
    unsourced "State rules can add" removed, CCR-post link text corrected.
  - `new-hampshire-electrician-license-renewal-continuing-education-15-hours` (explainer, Electrician licensing; NH OPLC
    continuing education, FAQ and apprenticeship pages and the Elec 100-400 rules on gc.nh.gov, read with WebFetch).
    Checker re-read all four pages (exact-match checks through WebFetch; the shell could not fetch them); fixes: five
    quotes' punctuation, delivery-method question matched to the page, apprentice 30-hour scope (fifth renewal,
    schooling done, no journeyman license) added. Plc 308.04(d) is named from the board page, not read. The board's
    1-year CE cycle vs. 2-year renewal is quoted both ways without reconciling. No fee amounts.
- Topic choice: Wastewater operator (6) skipped again (all candidate sections covered). EPA 609, FAA Part 107, Forklift
  operator and EPA 608 skipped for the reasons in earlier runs. Then four 8-explainer topics with no post today (OSHA
  general industry safety, CDL, Drinking water operator, Electrician licensing). Utah (statute page shows a 2027
  version; DOPL URL returned other content) and Maine (page failed to load) were tried before New Hampshire.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-20 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Build: `npm ci` run. `npm run check` and `npm run format:check` passed (a writer saw the Next.js security upgrade
  reminder once; not run, outside this run's scope).
- Deploy: run 44787066860 succeeded.
- Unreachable: www.ecfr.gov web pages redirect automated requests to unblock.federalregister.gov (the eCFR APIs worked;
  source URLs confirmed with the structure API). oplc.nh.gov and gc.nh.gov from the shell (read with WebFetch).

## 2026-11-20 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers. It published 0 rule changes and 2 explainers (day
  total 10).
- Published (2 explainers, each written by a separate writer agent and checked by another agent that re-read the
  official text itself with WebFetch exact-match checks):
  - `south-carolina-home-inspector-license-120-hour-course-or-experience-two-part-exam` (explainer, Home inspector
    licensing; SC LLR Residential Builders Commission home inspector, instructions, FAQ and exam pages and Reg. 106-4
    on scstatehouse.gov). Checker fix: a Business Management and Law exam quote had been attached to the wrong FAQ
    answer; replaced with the sentence that follows the NHIE answer (a question about applicants licensed in another
    state), and "in place of" softened to the source's "as well as". The pages state no continuing education,
    insurance or bond requirement; the post says so. No fee amounts. WebFetch shows at most ~125 characters per quote,
    so the two longest quotes were confirmed by exact-match but not shown in full.
  - `new-hampshire-journeyman-plumber-license-600-hours-8000-hours` (explainer, Plumbing licensing; NH administrative
    rules Mec 300 on gc.nh.gov: Mec 302.02, 302.03, 304.04(a), 305.01(b), 306.01). Checker confirmed about 25 quotes by
    exact match; fixes: two statements about other states removed, (b)(1) paraphrase matched to "any information
    submitted pursuant to Mec 304.04(a)", the summary's (b)(4) wording matched to the rule, a vague "either reading"
    line clarified. RSA 153:27, the Mec 102 supervision definitions and the OPLC application pages/PDFs could not be
    read; the post names them as not covered and draws nothing from them.
- Topic choice: Wastewater operator (6) skipped again (all candidate sections covered). EPA 609, FAA Part 107, Forklift
  operator and EPA 608 skipped for the reasons in earlier runs. Home inspector licensing (8, none today) first, then
  Plumbing licensing (8, one today). States already covered were excluded.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-20 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned no documents. Sanity check (40 CFR 84 from 2026-05-01) returned the two
  May 26, 2026 HFC documents.
- Build: `npm ci` run. `npm run check` and `npm run format:check` passed.
- Deploy: run 44839612020 succeeded.
- Unreachable: llr.sc.gov, scstatehouse.gov and gc.nh.gov from the shell (read with WebFetch); oplc.nh.gov plumbing
  board page and PDFs failed in WebFetch too; RSA 153:27 (gc.nh.gov statute page) could not be fetched.

## 2026-11-21 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (4 explainers, each written by a separate writer agent and checked by another agent that re-fetched the
  official text itself):
  - `aws-certified-radiographic-interpreter-cri-validity-renewal` (explainer, Welding certification; AWS CRI program page
    on aws.org, read with WebFetch). Checker confirmed 20 quotes by exact-match questions; fixes: the writer's own
    inference that the first eye exam "cannot be reused" removed, the third renewal item (vision examination) added, a
    CWS comparison from an unfetched page removed. The QC15:2008 vs QC15-AMD1 naming is shown both ways. The CWI-page
    quote (from our Nov 10 post, not re-fetched) was removed by the orchestrator; the section now only links that post.
  - `cdl-who-can-see-drug-alcohol-test-records-382-405` (explainer, CDL; eCFR 49 CFR 382.405, 382.409, 382.401,
    382.103). Checker confirmed 19 quotes by script; fixes: unsupported "for many small carriers" removed, 382.405(g)
    "including, but not limited to" and the adulterated/substituted examples restored, a Part 40 line reduced to naming
    the cross-reference. Part 40 not fetched.
  - `nabcep-board-certification-expired-what-happens` (explainer, Solar PV certification; NABCEP Certification Handbook
    2025 Update PDF, read with WebFetch). Checker fixes: scope corrected (PVSI is a board certification with its own
    21.1.4 paragraph; PV Associate has a separate handbook), "best-known" opinion removed, a paraphrase on the new
    expiration date replaced by the full quote, a missing comma in a quote restored, an unsourced OSHA line removed. No
    fee amounts.
  - `osha-construction-flammable-liquids-indoor-storage-limits-1926-152` (explainer, OSHA construction safety; eCFR 29
    CFR 1926.152, 1926.155). Checker confirmed 30 quotes by script; fixes: "approved" agencies made examples, not a
    closed list; an unsourced "whatever the quantity" line removed.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Then the two 8-explainer topics (Welding certification, Solar PV certification), then two 9-explainer
  topics (OSHA construction safety, CDL). AWS Certified Welding Educator was tried first and dropped (its page
  contradicts itself on renewal and exam order).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-20 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned one document: FAA 2026-23786, "Miscellaneous Technical Amendments;
  Technical Amendment" (final rule, technical amendment, to be published and effective Nov 23, 2026; touches 14 CFR
  43, 48, 65 among ~60 parts). Skipped: its abstract and text (govinfo PDF) describe only non-substantive corrections
  (typographical errors, outdated references, e.g. "telegram" in 65.16(d), an omitted word in 65.101(b)). Sanity check
  (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run. `npm run check` stopped once on Next.js's "known security vulnerability" upgrade reminder
  (installed 16.4.3) and passed on retry; `npm run format:check` passed. The upgrade (`next upgrade --agent=security`)
  was not run: outside this run's scope, owner's decision.
- Deploy: run 44897099163 succeeded.
- Unreachable: www.federalregister.gov full-text pages (Request Access page; read the govinfo PDF instead); aws.org and
  nabcep.org from the shell (read with WebFetch); www.aws.org/CWI timed out in WebFetch for the checker.

## 2026-11-21 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (4 explainers, each written by a separate writer agent and checked by another agent that re-fetched the
  official text itself):
  - `drinking-water-reporting-results-violations-to-state-141-31` (explainer, Drinking water operator; eCFR 40 CFR
    141.31, 141.2, 141.33, 141.80, 141.861). Checker confirmed 19 quotes by script and fetched the July 1, 2020 and July
    1, 2024 versions of 141.31; fixes: the lead-notice timing note now quotes the July 1, 2024 141.31(d)(2) wording
    ("any Tier 1 notice", "violation or exceedance") and says the 2020 141.31(d) covers the certification step;
    "earlier one controls" matched to "shortest"; the summary's public-notice wording matched to the rule.
  - `osha-rope-descent-system-rules-anchorage-300-feet-1910-27` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.27, 1910.21, 1910.28, 1910.30). Checker confirmed 25 quotes by script; fixes: (b)(1)(ii) quote completed, the
    summary's fall-arrest wording matched to "uses a separate, independent personal fall arrest system".
  - `osha-tripped-circuit-breaker-reclosing-reenergizing-1910-334` (explainer, Electrician licensing; eCFR 29 CFR
    1910.334, 1910.333, 1910.331, 1910.399). Checker confirmed 28 quotes by script; fixes: 1910.331(a) scope
    ("working on, near, or with" the listed installations) restored, the (c)(2) "might expose an employee to injury"
    condition restored, the heading answer matched to "determined that ... can be safely energized", an unsourced "has
    its own rules" removed. Says plainly that OSHA rules are not a license and covers no state's rules.
  - `kentucky-home-inspector-license-renewal-continuing-education` (explainer, Home inspector licensing; 831 KAR 2:040
    and 2:020 on apps.legislature.ky.gov and the KBHI renewal checklist on bhi.ky.gov, read with WebFetch). Checker
    confirmed about 35 quotes by exact-match questions; fixes: the 12-month scope added to the summary, the online
    elective rule (2:040 Section 4(4)(b)) and the good-cause reinstatement rule (2:020 Section 5(2)(e)) added after
    exact-match confirmation, the five-year inactive rule attributed to 2:020 Section 7, the board-service attendance
    condition quoted, a checklist quote with altered quotation marks paraphrased. Version status: both regulations show
    "Crt to Am 3-24-2026" (intent to amend at the 7-year review); no amendment appears in the LRC proposed-regulations
    list through Nov 17, 2026, so the 2019 text is treated as current (checker's confidence moderate to high).
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. The four 9-explainer topics with no post today were picked (Drinking water operator, OSHA general
  industry safety, Electrician licensing, Home inspector licensing); Plumbing licensing (9) left for a later run.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-21 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, skipped in the first run
  today). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 44933006705 succeeded.
- Unreachable: apps.legislature.ky.gov and bhi.ky.gov from the shell (read with WebFetch); the LRC certifications page
  (legislature.ky.gov) timed out in WebFetch.

## 2026-11-21 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers (min(4, 10 - 8)). It published 0 rule changes and 2
  explainers (day total 10, the ceiling).
- Published (each written by a separate writer agent and checked by another agent that re-fetched the official text):
  - `virginia-journeyman-plumber-license-experience-education` (explainer, Plumbing licensing; Virginia Administrative
    Code 18VAC50-30-10, -30, -39, -47, -48, -50 on law.lis.virginia.gov, read with WebFetch). Checker confirmed 22
    quotes; fixes: regulation name corrected to "Individual License and Certification Regulations", DPOR's role limited
    to the 18VAC50-30-10 definition of "Department", Journeyman definition quoted in full ("and according to plans and
    specifications"), the 18VAC50-30-30 "where an exam is required" condition restored, a missing blank line before a
    heading. DPOR's PDF (A501-27TRADEREGS.pdf, "Last Updated August 1, 2025") was dropped as a source: it names the
    Department of Labor and Industry in 50 B and gives a different history note for 39 (eff. Aug 1, 2025) than the
    code site (Department of Workforce Development and Advancement; eff. April 1, 2025); the post quotes only the code
    site. No fee amounts.
  - `aws-certified-robotic-arc-welding-craw-who-can-take-renewal` (explainer, Welding certification; AWS's own CRAW
    program pages and ATC page, read with WebFetch). Checker confirmed 33 quotes; fixes: the Technician five-year
    related-experience rule now quoted, the 20% exam weight marked as AWS's "Approximate %", the renewal training
    option says "documented completion or instruction". No fees.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Plumbing licensing (9, none today) first; Welding certification (9, one today) second. Solar PV (9, one
  today) left for a later day.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-21 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, skipped in the first run
  today). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 44964144411 succeeded.
- Unreachable from the shell: law.lis.virginia.gov, www.dpor.virginia.gov and www.aws.org (read with WebFetch).
  Direct per-section URLs for 18VAC50-30-30, -47 and -48 hit a permission prompt timeout; read from the Part II page.

## 2026-11-22 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (each written by a separate writer agent and checked by another agent that re-fetched the official text):
  - `nabcep-energy-storage-installation-professional-esip-eligibility-exam-recertification` (explainer, Solar PV
    certification; NABCEP ESIP page and Certification Handbook 2025 Update, read with WebFetch). Checker confirmed all
    quotes by exact-match questions; fixes: the Section 15 exam format (70 questions, four hours) now says Section 15
    does not name ESIP, ESIP is missing from the Section 16 table and the format should be confirmed with NABCEP; the
    18-hour credit conflict (ESIP page: active PVIP; handbook 8.5.2: active PVA) kept with both quoted and the PVA named;
    the 8.2 quote joined into one; partners named; the handbook's English-only line (15.1) noted after the Spanish
    sentence; OSHA paragraph softened to a pointer. No fees.
  - `cdl-learners-permit-clp-passengers-p-s-n-endorsements-383-25` (explainer, CDL; eCFR 49 CFR 383.25, 383.93,
    383.73, 383.5). Checker confirmed 20 quotes by script; fixes: eCFR date label (up to date as of Nov 19, 2026, not
    the latest issue date), "class specific" (P only) separated from "group-specific", the unsourced "H" letter replaced
    by the hazmat endorsement wording, "four groups" count dropped, "knowledge test only" narrowed, an unsourced claim
    about what trainees ask removed.
  - `osha-construction-sling-inspection-removal-from-service-1926-251` (explainer, OSHA construction safety; eCFR 29
    CFR 1926.251). Checker confirmed 27 of 30 quotes by script and all numbers incl. Table H-1; fixes: three quotes
    with punctuation inside the marks corrected, the (b)(6)(i)(A)-(D) inspection-interval factors restated in full, the
    summary's heat rule limited to fiber core wire rope slings above 200 °F.
  - `how-often-sanitary-survey-public-water-system-142-16` (explainer, Drinking water operator; eCFR 40 CFR 142.16,
    141.401, 141.403, 141.21). Checker confirmed 19 quotes by script and every deadline; fixes: intervals worded as
    minimums ("at least"), the five-year option for community systems made the State's choice ("The State may"), "as
    applicable" added to the eight components.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Solar PV certification (9) first, then three 10-explainer topics (CDL, OSHA construction safety,
  Drinking water operator).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-21 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45014470793 succeeded.
- Unreachable from the shell: www.nabcep.org (read with WebFetch). The eCFR renderer endpoint returned 404 for one
  section; the versioner API (with `--compressed`) was used instead.

## 2026-11-22 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (each written by a separate writer agent and checked by another agent that re-fetched the official text):
  - `osha-grain-bin-entry-rules-1910-272` (explainer, OSHA general industry safety; eCFR 29 CFR 1910.272, version of
    2026-11-19). Checker confirmed 36 quotes by script; fixes: (b)(1) scope reworded to "paragraphs (a) through (n)",
    the (h) exception quote completed ("of this section"), the (g)(1)(iii)(A) "shall be continued" condition added,
    (g)(2) "equip the employee with" wording, the note's "lifeline or alternative means may be disconnected or
    removed", exam heading renamed "Key points for study".
  - `utah-journeyman-electrician-license-hours-education-exam` (explainer, Electrician licensing; Utah DOPL
    application, exam information and FAQ pages, read with WebFetch). Checker confirmed all quotes; DOPL's application
    page gives 8,000 supervised hours for the school route while its exam page prints "6.000"; the post quotes both and
    tells readers to ask DOPL. Fixes: a comma moved outside a Red Seal quote, the Red Seal one-year condition quoted in
    full and the endorsement-pathway sentence added. Utah Code 58-55-302 not used (marked superseded 1/1/2027; it
    states years, not hours); R156-55b not found on a Utah .gov site.
  - `washington-home-inspector-license-training-field-hours-exam` (explainer, Home inspector licensing; DOL "Get your
    license" page, RCW 18.280.070 and chapter PDF, WAC 308-408A-020 and -040, read with WebFetch). Checker confirmed all
    quotes; fixes: DOL exams page dropped as a source (nothing quoted from it), three periods moved outside quotes, the
    out-of-state documentation requirement added, "approval of the exam application" wording. RCW "up to forty hours"
    vs DOL/WAC "40 hours" quoted side by side. WAC 308-408A-030/-050 could not be fetched (permission prompt) and were
    not used.
  - `aws-certified-welding-educator-cwe-eligibility-renewal` (explainer, Welding certification; AWS CWE program page and
    CWE application portal page, read with WebFetch). Checker confirmed all quotes; fixes: the Part C sentence quoted in
    full, the retake training rule quoted verbatim, the "What is a CWE?" sentence completed. QC5 and B5.5:2000 named
    only (not read). No fees.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Then four 10-explainer topics with no post today: OSHA general industry safety, Electrician licensing,
  Home inspector licensing, Welding certification. Plumbing licensing (10) left for a later run.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-21 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45052270341 succeeded.
- Unreachable from the shell: commerce.utah.gov, le.utah.gov, dol.wa.gov, lawfilesext.leg.wa.gov and www.aws.org (read
  with WebFetch).

## 2026-11-22 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers (10 minus 8). It published 0 rule changes and 2
  explainers (day total 10).
- Published (each written by a separate writer agent and checked by another agent that re-fetched the official text):
  - `idaho-journeyman-plumber-license-hours-exam` (explainer, Plumbing licensing; Idaho DOPL journeyman licensing page,
    Plumbing Journeyman Application (rev. Oct 3, 2024), DOPL Plumbing FAQs, Idaho Code 54-2614 and 54-2617, read with
    WebFetch). Checker confirmed all other quotes; fixes: the 54-2617(2) renewal quote completed (it continues "by
    providing proof of completion of the continuing education requirements as established by the board"), the summary
    now puts the apprentice registration at the start of both pathways, "Yes, for hours worked in Idaho" replaced with
    the DOPL page and 54-2614 (no in-state limit), the FAQ quote framed by its own question ("What happens if I choose
    to work unlicensed?"), the CE inference removed: the statute's CE proof and the FAQ's "no Continuing Education
    Requirements" are quoted side by side with a pointer to DOPL. The page's "4 years of approved schooling" vs the
    application's "576 hours of instruction" are both quoted. No fees. IDAPA 24.39.20 could not be fetched (permission
    prompt timeout) and was not used.
  - `nabcep-exam-testing-accommodations-and-appeals` (explainer, Solar PV certification; NABCEP Certification Handbook
    2025 Update, Sections 16.2, 18.6, 19.7, 19.8, 23.1-23.3, read with WebFetch). Checker confirmed all quotes by
    exact-match questions; fixes: "no sooner than" (our wording) replaced by the handbook's "may do so fourteen (14)
    days after their failed exam", the 23.3 grievance scope listed in full, the 19.7 lead-in now "After the hand-graded
    score has been provided". Hand grading fee mentioned without an amount. The handbook resource page could not be
    fetched (permission prompt timeout) and is not listed as a source.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Plumbing licensing (10, none today) first; then Solar PV certification (10, one today, so two in the day
  is the limit). Every 11-explainer topic already had a post today.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-22 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45085837630 succeeded.
- Unreachable from the shell: dopl.idaho.gov, legislature.idaho.gov and www.nabcep.org (read with WebFetch).

## 2026-11-23 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (each written by a separate writer agent from eCFR text fetched this run, current to November 19, 2026, and
  checked by another agent that re-fetched the official text):
  - `cdl-stand-down-waiver-before-mro-verification-382-119` (explainer, CDL; eCFR 49 CFR 382.119, 382.107, 40.21).
    Checker confirmed all quotes; fixes: "before it becomes final" (not in the rule) replaced by the MRO completing
    verification, the 40.21(d) condition "in the context of the employer's organization" added, "protect effectively"
    restored in the 40.21(d)(2) paraphrase.
  - `osha-concrete-rebar-impalement-concrete-buckets-1926-701` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.700, 1926.701, Subpart Q contents). Checker confirmed all quotes; fix: the opening now says 1926.701 follows
    1926.700 (it said Subpart Q starts with 1926.701). The current 1926.701 has no lockout/tagout paragraph.
  - `can-you-remove-dot-hazmat-labels-placards-osha-1910-1201` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.1201 and 1910.1200(f)). Checker confirmed all quotes; fixes: a period moved outside a quote, the (f)(8)
    pharmacy-drug exemption named. No general industry guide covers 1910.1200, so the post links the construction
    hazard communication guide and says so.
  - `disinfection-profile-benchmark-small-surface-water-systems-141-530` (explainer, Drinking water operator; eCFR 40
    CFR 141.501, 141.530 to 141.536, 141.540 to 141.544). Checker confirmed all quotes; fixes: the "Long Term 1 Enhanced
    Surface Water Treatment Rule" label (not in any cited text) replaced by the Subpart T heading, curly quotes on "T"
    and "C", the summary's State determination wording tightened to "only if". LT2 (141.708–709) left out.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Four 11-explainer topics with eCFR sources and no post today: CDL, OSHA construction safety, OSHA general
  industry safety, Drinking water operator. 1910.242 was considered and dropped (already covered in the 1910.243 post).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-22 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45159952154 succeeded.
- Unreachable sources: none needed (all four posts use eCFR only).

## 2026-11-23 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (each written by a separate writer agent from official pages read with WebFetch this run, and checked by
  another agent that re-fetched the official text with exact-match questions):
  - `maine-journeyman-electrician-license-hours-course-exam` (explainer, Electrician licensing; Maine Electricians'
    Examining Board journeyman page on www1.maine.gov, 32 MRSA §1202-B). Checker fixes: a period removed from inside a
    quote that continues in the statute, the USDOL quote extended and "state apprenticeship agency recognized by the
    Office of Apprenticeship" restored, the early-exam condition widened to either approved course plus 4,000 hours,
    our own 7,000 = 8,000 − 1,000 arithmetic removed, the paragraph C paraphrase matched to the statute, "under the
    supervision of a master or the equivalent" added, an unsourced opening line removed.
  - `maine-journeyman-plumber-license-hours-training-exam` (explainer, Plumbing licensing; Maine Plumbers' Examining
    Board individual-licenses page and two FAQ pages, 32 MRSA §3501). Checker confirmed every quote; fixes: experience
    routes described as routes to the license (not to the exam), "submits a written application" matched to the
    statute, the "or an employer of one" option restored, "the only requirement" softened (the page also lists fees),
    the board-page vs statute course-length difference stated precisely.
  - `oregon-certified-home-inspector-national-exam-20-points-ccb-license` (explainer, Home inspector licensing; Oregon
    CCB specialty licenses page, OCHI certification application (06/2026), OAR 812-008-0030 and 812-008-0040). Checker
    fixes: the session-only OAR 812-008-0030 link replaced with the stable Division 8 rules page
    (displayDivisionRules.action?selectedDivision=3593), the section (3) exemptions and "Except as provided in section
    (3)" added, "with a passing grade" restored in 0040(3)(d), a quote's ending punctuation corrected, fees "listed" not
    "set", body trimmed to 895 words. Wisconsin was tried first (DSPS page returned a CAPTCHA), so Oregon was used.
  - `aws-certified-welding-sales-representative-cwsr-eligibility-exam-renewal` (explainer, Welding certification; AWS
    CWSR program page). Checker confirmed all 22 quotes and found nothing to fix; the page's renewal and recertification
    sections have identical text and the post says the 3-year renewal steps are not spelled out separately. QC14 and
    B5.14 were not read and are not cited. No fees.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. The five 11-explainer topics with no post today were Electrician licensing, Home inspector licensing,
  Plumbing licensing, Welding certification and Solar PV certification; Solar PV was left out (every NABCEP credential
  is already covered), leaving room for 2 posts in the evening run.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-23 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` and `npm run format:check` passed.
- Deploy: run 45232307319 succeeded.
- Unreachable from the shell: www.maine.gov, www1.maine.gov, legislature.maine.gov, www.oregon.gov,
  secure.sos.state.or.us and www.aws.org (all read with WebFetch); Wisconsin DSPS (CAPTCHA) not used.

## 2026-11-23 (third run, scheduled 6:40 p.m. ET, started 6:40 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers. It published 0 rule changes and 2 explainers (day
  total 10).
- Published (written from eCFR text fetched this run, current to November 20, 2026, and checked by a separate agent per
  post that re-fetched the eCFR text):
  - `solar-pv-systems-osha-general-industry-electrical-rule-1910-308-f` (explainer, Solar PV certification; eCFR 29 CFR
    1910.308(f), 1910.302, 1910.301, 1910.399, 1926 Subpart K). Checker confirmed all quotes, the 1910.302(b)(4)
    August 13, 2007 date, and that "photovoltaic"/"solar" do not appear in 1926 Subpart K; fixes: the unsourced line
    that installation work "is often construction work" removed, the Subpart K applicability now quotes 1926.402(a)
    (jobsite installations, not existing permanent ones), the utility exclusion's "streets, roads, etc." quoted in full.
  - `cdl-farm-vehicle-drivers-dot-medical-card-exceptions-391-2-390-39` (explainer, CDL; eCFR 49 CFR 391.2, 390.39,
    390.5, 391.67, 391.11, 391.15). Checker confirmed all quotes and subpart URLs; fixes: the covered farm vehicle weight
    test now names the greater of GVWR, GCWR, GVW or GCW, the 390.39(b) funding wording quoted and widened to other State
    minimum standards, the crop share carve-out limited to vehicles meeting the first three conditions, the summary no
    longer implies a 150 air-mile limit on every exception, an unsourced "common question" line removed.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Solar PV certification (11, none today) first, using the federal angle (1910 Subpart S) since every
  NABCEP credential is already covered; then CDL (12, one today). Cards regenerated once (title lines touched the date
  box).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-23 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45291962338 succeeded.
- Unreachable sources: none needed (both posts use eCFR only).

## 2026-11-24 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (written from eCFR text fetched this run, current to November 20, 2026, and checked by a separate agent per
  post that re-fetched the official text):
  - `osha-construction-material-storage-stacking-limits-1926-250` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.250). Checker found no issues (all quotes verbatim, Subpart H title and the 84 FR 21577 amendment confirmed; no
    guide covers 1926.250).
  - `does-osha-require-fire-brigade-training-1910-156` (explainer, OSHA general industry safety; eCFR 29 CFR 1910.156,
    1910.155; Federal Register 2023-28203, proposed Emergency Response Standard, Feb 5, 2024, abstract only, described as
    a proposal). Checker found no text issues (the fire protection guide lists 1910.156 as not covered); the card was
    not yet made at check time and was then generated.
  - `lt2-cryptosporidium-bin-classification-filtered-systems-141-710-141-711` (explainer, Drinking water operator; eCFR
    40 CFR 141.700, 141.701, 141.710, 141.711). Fixes: the "Long Term 2" name removed (not in the cited eCFR text; Subpart
    W is titled "Enhanced Treatment for Cryptosporidium"), the summary's 1-to-3-log range limited to the three named
    filtration types, the small-system E. coli opt-out (141.701(a)(3)(ii)) added, the part-year condition restored, the
    141.711 table cells made verbatim, Bin 1 for alternative filtration stated, 141.711(d) wording tightened, link text
    set to the full post title.
  - `arc-welding-machine-hookup-grounding-cable-checks-osha-1910-254` (explainer, Welding certification; eCFR 29 CFR
    1910.254, 1910.252 headings). Fixes: "before starting" limited to the (d)(2) connections check, the conduit rule
    narrowed to completing a work-lead circuit, the (c)(3)(iv) voltage wording made exact. The guide's three 1910.254
    points (voltage limits, frame grounding, 10-foot splices) are only referenced.
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. Of the eight 12-explainer topics, four with eCFR-only angles were taken (OSHA construction, OSHA general
  industry, Drinking water operator, Welding certification); Electrician, Plumbing, Home inspector and Solar PV remain for
  later runs. LT2 card regenerated once (title line touched the date box).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-23 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned only FAA 2026-23786 (technical amendment, already skipped on
  2026-11-21). Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped once on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45378175308 succeeded.
- Unreachable sources: none needed (eCFR and the Federal Register API only).

## 2026-11-24 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (checked by a separate agent per post that re-fetched the official text):
  - `massachusetts-journeyman-electrician-license-8000-hours-600-hours-education` (explainer, Electrician licensing;
    Mass.gov application page, 237 CMR 13.00 and 22.00, Electricians FAQs). Checker confirmed all quotes; fixes: the
    vocational shop credit now names DESE approval and Board approval, "as an apprentice" and "journeyman electrician"
    added to 13.03(1)(a), the master-license sentence limited to applicants already licensed as a master in another
    state (other than NH), out-of-state education quoted from the FAQ. The regulation PDF prints no effective date (the
    post says so).
  - `indiana-journeyman-plumber-license-four-years-exam-renewal` (explainer, Plumbing licensing; Indiana PLA Plumbing
    Licensing Information page only). Checker confirmed all 7 quotes; fixes: the employer affidavit applies to both
    trade options, the out-of-state license route limited to non-residents as in the quoted IC 25-28.5-1-12, the board
    steps and "appeal with a petition" wording, PROV named for exam registration, reinstatement fees and the apprentice
    sponsor form made exact. The journeyman application page (client error) and the Indiana Code PDF (JavaScript shell)
    could not be read, so the statute is described only as quoted on the PLA page. No fees in the post.
  - `indiana-home-inspector-license-course-exam-insurance-32-hours-ce` (explainer, Home inspector licensing; Indiana PLA
    licensing page, application instructions, HILB July 1, 2024 compilation of IC 25-20.2 and 878 IAC 1). Fixes: the
    exemptions' "within the scope" conditions, 5-2(a) described as including (not limited to) the listed
    qualifications, insurance "or other evidence of financial responsibility", the board-notice wording, other-state
    verification attributed correctly, 6-2(b) expiry wording, first-renewal CE from 878 IAC 1-5-1(e), record retention,
    Category I list, reinstatement section no longer limited to licenses expired over 3 years. The post notes that the
    page and the instructions differ on submission method and originals vs copies.
  - `cdl-military-drivers-knowledge-skills-test-waiver-383-77` (explainer, CDL; eCFR 49 CFR 383.77, 383.3, current to
    November 20, 2026). Checker confirmed all quotes, the eight job codes and the subparts; fixes: summary no longer
    applies the job list to every waiver, (b)(2)(i)(C) quoted in full, "any type of motor vehicle" and "military, State
    or local" traffic law restored, certify vs certify-and-evidence split, State conditions are minimums, (c)(4)(i)
    1-year period, 83 FR 48975 effective date (Nov 27, 2018), title softened to "Waived".
- Topic choice: Wastewater operator (6), EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs. The four 12-explainer topics with no post today: Electrician, Plumbing and Home inspector licensing (new
  states: Massachusetts, Indiana, Indiana); Solar PV skipped (every NABCEP credential covered, the federal angles are on
  the /solar-pv/ hub), so CDL (13, none today) was taken with 383.77 (only mentioned in passing in two posts).
  Indiana plumbing card regenerated twice (title line touched the source box).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-24 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45453424890 succeeded.
- Unreachable from the shell: www.mass.gov and www.in.gov (proxy refused; read with WebFetch). Not readable at all:
  in.gov journeyman plumber application page (client error) and iga.in.gov Indiana Code PDF (JavaScript shell).

## 2026-11-24 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers (day ceiling 10). It published 0 rule changes and 2
  explainers (day total 10).
- Published (checked by a separate agent per post that re-fetched the eCFR text for 2026-11-23):
  - `ground-water-system-4-log-virus-treatment-compliance-monitoring-141-403-b` (explainer, Drinking water operator;
    eCFR 40 CFR 141.400, 141.403(b) to (d), 141.404(c) and (d); the 141.402 post had read only 141.403(a)). Checker
    confirmed all quotes, numbers and Tier labels; fixes: "before or at the first customer" restored in the summary and
    intro, the (b)(3) scope tied to 141.403(a)(6)(iv) instead of an inference, the (b)(1)/(b)(2) headings carry the
    4-log condition, "absolute" MWCO, the State's alternative grab-sample time, and an unsourced clause on State
    certification programs removed.
  - `osha-construction-abrasive-wheels-grinder-guards-ring-test-1926-303` (explainer, OSHA construction safety; eCFR 29
    CFR 1926.303, no OSHA construction guide covers it). Checker confirmed all quotes, angles, the 1/8-inch rest and the
    58 FR 35175 citation; fixes: the (b)(2) exceptions limited to exposing the spindle end, nut and outer flange, the
    90° limit scoped to wheels used for external grinding, the 2-inch mandrel exemption scoped to portable wheels (guard
    and flange rules). ANSI B7.1-1970 is named, not summarized.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the second run. State licensing posts were tried first and dropped: Wisconsin
  journeyman electrician (docs.legis.wisconsin.gov refused WebFetch with ROBOTS_UNREACHABLE; dsps.wi.gov returned a
  CAPTCHA page or only a model summary, so nothing could be quoted) and Louisiana home inspector (the statute PDF and
  legis.la.gov loaded, but the pre-licensing training and exam rules are in the board's rules, which were not reached,
  and the PDF's 37:1479 is older than the current law). eCFR-only topics with one post today were taken instead.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-24 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45512974980 succeeded.
- Unreachable: docs.legis.wisconsin.gov (robots), dsps.wi.gov (CAPTCHA), and from the shell all .gov state sites tried
  (proxy). The eCFR versioner `full` endpoint now requires `curl --compressed`.

## 2026-11-25 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- No posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 3 explainers (day
  total 3).
- Published (each checked by a separate agent that re-read the official text):
  - `osha-fixed-fire-extinguishing-systems-inspection-alarms-1910-160` (explainer, OSHA general industry safety; eCFR 29
    CFR 1910.160, current as of November 23, 2026; the fire protection guide lists 1910.160 to 1910.163 as not
    covered). Checker confirmed all quotes and both internal links; fixes: the (a)(2) limit to (b)(4) to (b)(7) and (c)
    stated before the requirements, summary scoped (refillable vs nonrefillable containers, discharge-alarm exception,
    (c)(2) exemption), (c)(2) placed before (c)(3), closing description of the study guide corrected (fire brigades are
    not in it), intro examples replaced by the agent types of 1910.161 to 1910.163.
  - `alabama-home-inspector-license-education-exams-insurance-15-hours-ce` (explainer, Home inspector licensing; Alabama
    Administrative Code 355-17-1 via the Legislature's admincode API, DCM renewal form). Fixes: curly apostrophe and
    period in two quotes, the renewal form no longer called "2026" (only the file name says so), the 2021-license-year
    condition on 1.08(2), exam described as on the Standards of Practice and ethics. No dollar amounts (fees and
    insurance minimums left out). The Code of Alabama 34-14B was found only on a non-.gov site, so it is not used.
  - `iowa-journeyperson-plumber-license-apprenticeship-exam-renewal` (explainer, Plumbing licensing; Iowa Code 105.18 and
    105.20 (2026), four DIAL plumbing licensure pages). Fixes: "at least" four years in the title, summary names the
    master-license route, Exam Approval Letter quote credited to the Examination page, the DOL certificate condition
    and the apprentice-candidate scope restored, the South Dakota reciprocity conditions, per-attempt exam fee (no
    amount), 105.20(5)(a) quote split at its period. Dropped: the exam page's "36 months" option (conflicts with 48
    months elsewhere) and the 105.18(4) waiver (only fragments read).
- Held: Montana journeyman electrician (drafted from the Montana Electrical Board pages). Not published because the
  statute was read only in the board's unofficial 2024 booklet (mca.legmt.gov not reached), the board home page, booklet
  and FAQ give different continuing education hours, the checklist and booklet differ on the 8,000-hour route, and 2025
  bills (HB 414, HB 246, HB 497) changed parts of the law. No other Electrician licensing post this run.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Topics with 13 explainers taken: Electrician (held), Plumbing,
  Home inspector licensing, OSHA general industry safety.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-24 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run format:check`
  passed. The upgrade was not run (owner's decision). OSHA card regenerated once (line touched the date box).
- Deploy: run 45600202454 succeeded.
- Unreachable from the shell: admincode.legislature.state.al.us, dcm.alabama.gov, www.legis.iowa.gov and dial.iowa.gov
  (proxy 403; read with WebFetch). mca.legmt.gov not reached (WebFetch permission timed out).

## 2026-11-25 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 3 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 7).
- Published (each checked by a separate agent that re-fetched the eCFR text; all quotes also re-verified by script):
  - `does-welding-machine-need-own-disconnect-switch-osha-1910-306-1926-406` (explainer, Welding certification; eCFR 29
    CFR 1910.306(d), 1910.302, 1910.254, 1926.406(c), 1926.351, 1926.402; the construction welding guide lists
    1926.406(c) as not covered). Fixes: 1910.254 citation corrected to (c)(3)(i), short answer no longer blends the two
    rule texts (construction motor-generator arc welders need a disconnect even with one built in), summary limits the
    1926.406(c) rating to resistance welders, unsourced AWS sentence and "(spot, seam and similar machines)" removed.
  - `osha-swimming-pool-fountain-wiring-receptacles-gfci-1910-306-j` (explainer, Electrician licensing; eCFR 29 CFR
    1910.306(j) and 1910.302(b)). Fixes: 1910.302(b) called the extent-of-application paragraph (not scope), state
    licensing sentences reworded so they claim nothing about any state's boards or exams.
  - `cdl-driving-for-more-than-one-carrier-multiple-employer-driver-391-63-391-65` (explainer, CDL; eCFR 49 CFR 391.63,
    391.65, 390.5, 391.1; only a passing mention of 391.63 elsewhere). Fixes: summary keeps the 391.23 scope, the
    "before the driver drives" and "after employment ceases" conditions and the 391.65(a) not-our-single-employer-driver
    condition; "lent" replaced by the rule's "furnished"; certificate item (iii) added; FMCSA naming replaced by the
    regulations' own name; the "all requirements of this part" sentence now quoted. Card regenerated twice (title line
    touched the date box).
  - `osha-construction-temporary-heaters-salamanders-clearance-1926-154` (explainer, OSHA construction safety; eCFR 29
    CFR 1926.154, 1926.153 named only; no guide or post covered 1926.154). Checker found no content issues.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Welding and Electrician (13 each, none published today) taken
  through their federal eCFR angles (state board sites refuse the shell and failed in earlier runs), then CDL and OSHA
  construction (14 each, none today). Drinking water operator (14, none today) left for the third run.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-24 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` run; `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run
format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45668507019 succeeded.
- Unreachable: none needed (eCFR and federalregister.gov APIs reached from the shell).

## 2026-11-25 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 7 posts were out today, so this run had room for 3 explainers. It published 0 rule changes and 3 explainers (day
  total 10).
- Published (each checked by a separate agent that re-fetched the eCFR text; all quotes also re-verified by script):
  - `lt2-microbial-toolbox-cryptosporidium-treatment-credits-141-715` (explainer, Drinking water operator; eCFR 40 CFR
    141.715; the toolbox was only mentioned in passing in the bin post). Fixes: bank filtration's "not eligible for
    additional credit" sentence for wells sampled during source water monitoring added, summary keeps the slow sand
    secondary/primary split, watershed credit marked filtered-only, bag/cartridge credit tied to challenge testing,
    presedimentation's alternative State-approved criteria, State-approved protocol, CT table and UV dose table wording
    restored in the table.
  - `osha-manlift-inspection-every-30-days-limit-switches-1910-68` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.68; no guide or post covered it). Fixes: unsourced list of places where manlifts are used removed, "No
    materials of any kind" replaced by the rule's own list and heading no longer mentions tools, summary states the
    trained-and-authorized wording as scope, limit switch now defined from (a)(4) with the up limit stops in (c)(5)(i),
    "It is not intended that this section cover" quoted, sign wording cited to (c)(7)(i)(b). Card regenerated once
    (question mark touched the date box).
  - `osha-batteries-battery-charging-construction-1926-441` (explainer, Electrician licensing; eCFR 29 CFR 1926.441,
    1910.305(j)(7), 1910.178(g)(1); 1926.441 was in no guide or post). Fixes: unsourced intro about electricians and
    crews and the unsourced "licenses are issued by States and cities" sentence removed, floor condition ("unless
    protected from acid accumulations") and "eyes and body ... of battery handling areas" kept in the summary, "eyewash"
    replaced by the rule's "quick drenching" (slug renamed before publishing), unsealed-battery scope limited to (a)(1).
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Drinking water operator (14, none today) first, then OSHA
  general industry safety and Electrician licensing (14 each, one today) through uncovered eCFR sections. Plumbing (40
  CFR 143 Subpart B) and Home inspector (40 CFR 745 Subpart F) not taken: their federal sections are already in study
  guides.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-25 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run format:check`
  passed. The upgrade was not run (owner's decision).
- Deploy: run 45724319168 succeeded.
- Unreachable: none needed (eCFR and federalregister.gov APIs reached from the shell).

## 2026-11-26 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- No posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (each checked by a separate agent that re-fetched the official text):
  - `connecticut-home-inspector-license-intern-permit-100-inspections-20-hours-ce` (explainer, Home inspector licensing;
    Connecticut General Statutes chapter 400f (2025 edition, cga.ct.gov), DCP form HOI-01 Rev. 12/2023, DCP home
    inspector CE page). Checker verified every quote verbatim; fixes: federal employees no longer tied to the "scope of
    employment" condition (it applies only to state and local employees in 20-492(a)), exemption wording limited to
    sections 20-490 to 20-495a, board cited to 20-490a, hardship exception quoted with its verification requirement,
    summary names all three intern permit conditions. Dropped: training-program hours (only in Regs. Conn. State
    Agencies 20-491-27, no .gov copy read), insurance, intern permit time limits, fees. Card regenerated once (title
    touched the source box).
  - `connecticut-journeyperson-plumber-license-p2-apprenticeship-exam-renewal` (explainer, Plumbing licensing; four DCP
    pages, General Statutes chapter 393 (2025 edition and 2026 supplement, 20-333(b) as amended by P.A. 25-111)).
    Checker verified every quote verbatim; fixes: title no longer drops the 576 classroom hours, "rather than on their
    own" removed, P.A. 25-111 named, 30-day exam rule scoped to 20-334a apprentices, 20-334d(c) actor corrected to the
    commissioner, CE page's "unlimited journeyperson" category marked as corresponding to P-2, "firm" removed. Card
    regenerated once.
  - `oxy-fuel-welding-hose-regulator-rules-use-no-oil-300-psi-osha-1910-253-e` (explainer, Welding certification; eCFR
    29 CFR 1910.253(e); the welding guide does not cover (e)). Checker confirmed all 13 quotes; fixes: unsourced
    opening sentence removed, (e)(1) no longer said to apply to the whole paragraph, portable outlet headers named,
    study guide description completed.
  - `cdl-limb-loss-impairment-skill-performance-evaluation-spe-certificate-391-49` (explainer, CDL; eCFR 49 CFR 391.49,
    391.41; the driver qualifications guide lists 391.49 as not summarized). Checker confirmed all quotes; fixes:
    "otherwise qualified" in summary and intro, unilateral application scope, (e)(1) filing scope and (e)(3) duty, the
    pre-1986 waiver exception, unilateral employment application, renewal filing location, 391.41(a)(1)(ii) carry rule.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The three 14-explainer topics (Home inspector, Plumbing,
  Welding) first, then CDL (15). Connecticut was not yet covered for either license.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-25 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` and `npm run format:check` passed.
- Deploy: run 45805933660 succeeded.
- Unreachable: cga.ct.gov "current" statute pages refused WebFetch (robots.txt), so the 2025 edition and 2026
  supplement were used; Regs. Conn. State Agencies found only on non-.gov copies (not used).

## 2026-11-26 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (each checked by a separate agent that re-fetched the official text):
  - `osha-air-receiver-drain-valve-safety-valve-pressure-gage-1910-169` (explainer, OSHA general industry safety; eCFR
    29 CFR 1910.169, in no guide or post). Checker confirmed all 17 quotes and the scope limits; fixes: unsourced
    opening sentence replaced, summary says the receiver is drained "completely".
  - `osha-construction-woodworking-tools-circular-saw-guards-radial-saw-1926-304` (explainer, OSHA construction safety;
    eCFR 29 CFR 1926.304, in no guide or post). Fixes: unsourced opening sentence and an interpretive sentence on lower
    guards removed, (a) no longer implies portable tools are exempt, (g)(1) quote completed ("to give maximum protection
    possible for the operation being performed").
  - `drinking-water-sodium-monitoring-community-systems-141-41` (explainer, Drinking water operator; eCFR 40 CFR 141.41,
    141.42, in no guide or post). Fixes: subpart corrected to Subpart E (Special Regulations, Including Monitoring) in
    the text and source URLs, opening sentence and "does not extend" inference reworded to what the rule says, State
    extra sampling keeps "in locations where the sodium content is variable", 141.42 "other materials" quote completed.
  - `connecticut-e2-journeyperson-electrician-license-8000-hours-720-classroom` (explainer, Electrician licensing; four
    DCP pages, General Statutes chapter 393 (2025) 20-334a, Public Act 25-111 section 6 amending 20-333(b)). Fixes:
    "registered apprenticeship program (as set forth in section 31-22r)" restored, 30-day exam quote completed with "or
    a person authorized by the department", summary CE wording clarified. Not stated: the renewal/expiration date (no
    DCP page read gives it; 20-335 and 20-334d were not read verbatim) and the Electrical Work Examining Board's name.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The four 15-explainer topics with no post today (Drinking
  water operator, Electrician licensing, OSHA construction safety, OSHA general industry safety) taken. Connecticut was
  not yet covered for electricians. Considered and not taken: 40 CFR 141.43 (lead-free rules are in a water-operator
  guide), 141.111 (kept for a later run).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-26 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run format:check`
  passed. The upgrade was not run (owner's decision).
- Deploy: run 45872170118 succeeded.
- Unreachable: cga.ct.gov and prdext3.cga.ct.gov refused by the shell's proxy; the 2025 chapter 393 page and Public
  Act 25-111 were read with WebFetch from search-result URLs; the 2026 supplement was not read.

## 2026-11-26 (third run, scheduled 6:40 p.m. ET, started 6:40 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers (min(4, 10 - 8)). It published 0 rule changes and 2
  explainers (day total 10).
- Published (each checked by a separate agent that re-fetched the official text):
  - `rhode-island-home-inspector-license-100-inspections-associate-50-12-hours-ce` (explainer, Home inspector licensing;
    four CRLB pages (license, apply, FAQs, renew) and 440-RICR-10-00-5, amendment effective Feb 22, 2026). Rhode Island
    was not yet covered. Fixes: apply-page insurance quote corrected to "are required to maintain", 5.24.3(C) quote
    ends at "inspections" and keeps the delivered-only-to-the-client condition. No fees or insurance minimums.
  - `michigan-journey-plumber-license-6000-hours-written-practical-exam` (explainer, Plumbing licensing; LARA's
    journeyperson flowchart PDF and journey plumber application form BCC-329A 11/21, both read in full). Michigan was
    not yet covered. Fixes: period moved outside the flowchart's 6,000-hours quote; the "Licensure without examination"
    section now says it is the military examination waiver and needs both military/veteran/dependent status and a
    license in another state. Not used: LARA's plumbing exam page and renewals page (WebFetch returned only the first
    ~40,000 characters, so the renewal date, code-update course and exam-application validity could not be read
    verbatim); the post says the flowchart and form give no renewal date or CE hours.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Home inspector and Plumbing licensing (15 each, one post
  today) taken; Welding (15) not taken (only two slots; its eCFR sections are in the welding guides).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-26 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing); `npm run check` stopped on Next.js's security upgrade reminder and
  passed on retry; `npm run format:check` passed. The upgrade was not run (owner's decision).
- Deploy: run 45913126743 succeeded.
- Unreachable: www.michigan.gov, crb.ri.gov and rules.sos.ri.gov refused by the shell's proxy (read with WebFetch from
  search-result URLs); two michigan.gov HTML pages only partly readable (see above).

## 2026-11-27 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 4).
- Published (each checked by a separate agent that re-fetched the official text):
  - `cdl-clearinghouse-petition-correct-wrong-information-382-717` (explainer, CDL; eCFR 49 CFR 382.717, 382.707,
    382.709, in no guide or post). Checker confirmed all quotes and days (45, 14, 30). Fixes: opening sentence reworded
    to what Subpart G states, three quote-final commas moved outside the quotes, "conviction" meaning (part 383) added.
  - `osha-construction-confined-space-host-employer-controlling-contractor-1926-1203` (explainer, OSHA construction
    safety; eCFR 29 CFR 1926.1201, 1926.1202, 1926.1203; Subpart AA is in no guide or post). Fixes: intro now says the
    1201(a) note lists manholes, tanks and transformer vaults as confined spaces (not permit spaces); (b) keeps "of the
    existence and location of, and the danger posed by, each permit space"; (c) keeps the identifies-or-receives-notice
    condition; (d) keeps "implemented at the construction site" and availability; (h)(2)(ii)(C) includes the
    controlling contractor's own precautions; (h)(3)(i) "all of" restored; (h)(5) quotes completed.
  - `osha-silica-medical-exams-general-industry-30-days-action-level-1910-1053-i` (explainer, OSHA general industry
    safety; eCFR 29 CFR 1910.1053, in no general industry guide or post). Fixes: PLHCP definition quote capitalized as
    in (b); (a)(3) exception now lists both conditions; (a)(1) construction exception cites 1910.12(b).
  - `aws-certified-welding-engineer-cweng-eligibility-exam-renewal` (explainer, Welding certification; AWS's CWEng
    program page, read with the web-fetch agent from a search-result URL). Checker confirmed 15 quotes through WebFetch
    (yes/no confirmation, the tool would not return the full page). Fixes: "My AWS Portal" spelling, B5.16:2006 edition
    named. No fees or salary claims (the page has both). Not stated on the page: question count, time, passing score.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Welding certification (15) first; OSHA 1910 Subpart Q and
  1926 Subpart J are covered by guides and posts, so AWS's CWEng (not yet covered) was used. Then three 16-explainer
  topics with eCFR sources (CDL, OSHA construction, OSHA general industry), each picked from sections that no guide,
  question set or post cites (checked by script against the eCFR structure).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-26 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped on Next.js's security upgrade reminder and passed on retry; `npm run format:check`
  passed. The upgrade was not run (owner's decision). The eCFR versioner "full" endpoint now requires
  `curl --compressed` (it returns an error without an Accept-Encoding header).
- Deploy: run 45985533245 succeeded.
- Unreachable: none needed (www.aws.org read with WebFetch, as in earlier runs).

## 2026-11-27 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were out today, so this run had room for 4 explainers. It published 0 rule changes and 4 explainers (day
  total 8).
- Published (each checked by a separate agent that re-fetched the official text):
  - `acrylamide-epichlorohydrin-treatment-technique-annual-certification-141-111` (explainer, Drinking water operator;
    eCFR 40 CFR 141.111, 141.110, 141.50, Subpart Q (141.203, 141.205, Appendices A and B) and EPA's NPDWR table;
    neither contaminant is in any guide or post). Fixes: opening no longer implies these are the only two
    contaminants without an MCL; period moved outside the EPA "Sources" quote; possible primacy agency extension added
    to the list of Tier 2 conditions not covered.
  - `nebraska-journeyman-electrician-license-experience-exam-renewal` (explainer, Electrician licensing; Nebraska State
    Electrical Board pages (journeyman, exam information, CE), State Electrical Act PDF (July 2026), statutes 81-2117.01
    and 81-2118). Nebraska was not yet covered. Fixes: 81-2115 quote completed ("to insure his or her competence"),
    contact-hour quote completed with "at an approved course under a qualified instructor approved by the board" and
    cited as 81-2117.01(1)(c). 81-2118's "November 31" (source typo) not quoted; Policy 37 (retest wait) not read and
    not described.
  - `kentucky-journeyman-plumber-license-apprentice-years-exam-continuing-education` (explainer, Plumbing licensing;
    815 KAR 20:030, 815 KAR 2:010, Form PLB-2 (April 2023)). Kentucky plumbing was not yet covered. Fixes: void-
    application quote cited as Section 1(1)(b); practical-section lead-in reworded to the regulation's "demonstrate the
    ability to properly install plumbing".
  - `louisiana-home-inspector-license-130-hours-10-live-inspections-20-hours-ce` (explainer, Home inspector licensing;
    La. R.S. 37:1477 and LAC 46:XL (October 2024 edition), both read in full with WebFetch). Louisiana was not yet
    covered. The statute's "at least one hundred twenty hours" and the rule's 130 hours are both quoted as written.
    Fix: comma moved outside the 115.E insurance-waiver quote. No insurance amounts.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The four 16-explainer topics with no post today (Drinking
  water operator, Electrician, Plumbing, Home inspector licensing) taken; Welding (16, one today) left for later.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-27 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing); `npm run check` stopped on Next.js's security upgrade reminder and
  passed on retry; `npm run format:check` passed. The upgrade was not run (owner's decision). Two cards regenerated once
  (title lines touched the source box).
- Deploy: run 46045260240 succeeded.
- Unreachable from the shell: electrical.nebraska.gov, nebraskalegislature.gov, apps.legislature.ky.gov, dhbc.ky.gov,
  legis.la.gov and doa.louisiana.gov (all read with WebFetch).

## 2026-11-27 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were out today, so this run had room for 2 explainers. It published 0 rule changes and 2 explainers (day
  total 10).
- Published (each checked by a separate agent that re-fetched the official text):
  - `who-can-teach-cdl-entry-level-driver-training-instructor-rules-380-713` (explainer, CDL; eCFR 49 CFR 380.713,
    380.605, 380.703; 380.713 and the instructor definitions were cited by no guide or post). Fixes: opening now lists
    every test that entry-level driver training must come before (380.605), "not something the knowledge test is built
    around" removed, BTW paraphrase matched to "same or higher class", "vehicles" changed to "equipment" (380.711).
  - `who-can-be-a-blaster-osha-construction-qualifications-1926-901` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.901, 1926.900, 1926.909 to 1926.911, 1926.914; Subpart U is in no guide or post). Fixes: space removed before
    the dash in the 1926.914 "Blaster—" quote, summary names the employer's duty in 1926.900(a), underground scope of
    1926.909(e) stated outside the quote, link text now says Subpart C instead of "every construction site".
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Welding certification (16, one today) was tried first on
  AWS's Accredited Test Facility (ATF) page and dropped: the web-fetch agent would only return short quotes, and the
  page is mid-transition (it cites QC47:2016-AMD2, QC47:2016-AMD3 and QC4-89 for the same certificates, with legacy
  resources "until Q1 of 2027"), so the post could not be fully verified. Then two 17-explainer topics with eCFR
  sources (CDL, OSHA construction), each picked from sections that no guide, question set or post cites (checked by
  script against the eCFR structure).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-27 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` and `npm run format:check` passed.
- Deploy: run 46084492140 succeeded.
- Unreachable: none needed (www.aws.org read with WebFetch for the dropped post).

## 2026-11-28 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 3 or 4 explainers. It published 0 rule changes and 3 explainers (day
  total 3).
- Published (each checked by a separate agent that re-fetched the official text):
  - `stage-2-dbp-operational-evaluation-level-tthm-haa5-141-626` (explainer, Drinking water operator; eCFR 40 CFR
    141.626, 141.625, 141.629, 141.620, 141.64; operational evaluation levels are in no guide or post, and the DBP guide
    covers Subpart L only). Fixes: summary "results" plural, MCL citation to 141.64(b)(2)(i), "earlier warning point"
    and "not from the end of the quarter" removed (not in the text), study-guide link notes Subpart V is not covered.
  - `osha-hexavalent-chromium-exposure-monitoring-general-industry-1910-1026-d` (explainer, OSHA general industry
    safety; eCFR 29 CFR 1910.1026; the section is in no general industry guide, question set or post). Fixes: (d)(2)(ii)
    bullet limited to initial monitoring, "affected employees" in (d)(6)(i), (d)(5) trigger condition kept, summary
    names the notify-or-post choice, one quote boundary corrected after the script check. Card regenerated once (title
    line touched the date box).
  - `wisconsin-journeyman-electrician-license-8000-hours-exam-24-hours-ce` (explainer, Electrician licensing; Wis.
    Admin. Code SPS 305.44 on docs.legis.wisconsin.gov and DSPS Form #3106 (Rev. 10/2021), both read with WebFetch).
    Wisconsin electrician was not yet covered. The form's extra hour-counting methods and Iowa/New Hampshire route are
    not in SPS 305.44, so the post only says the form describes them and to check with DSPS. No fees. Fixes: (6)(a)1.
    and 2. cited separately, supervisor wording includes registration and residential master, editorial correction to
    (4) noted, OSHA link text narrowed.
- Skipped: Welding certification (16, the lowest topic) planned on AWS's Certified Resistance Welding Technician (CRWT)
  page; the web-fetch agent only got navigation verbatim and a model summary of the program text (eligibility, exam,
  five-year validity, recertification by re-exam), so nothing could be quoted or verified and the post was not written.
  A fourth explainer was not attempted; later runs today have room for up to 7 more posts.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Then three 17-explainer topics (Drinking water operator,
  OSHA general industry safety, Electrician licensing), the eCFR ones picked from sections no guide, question set or
  post cites.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-27 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing); `npm run check` and `npm run format:check` passed.
- Deploy: run 46136910933 succeeded.
- Unreachable from the shell: docs.legis.wisconsin.gov, dsps.wi.gov and www.aws.org (read with WebFetch). The DSPS
  journeyman electrician web page showed a captcha to WebFetch, so only the code and Form #3106 were used.

## 2026-11-28 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 3 posts were out today, so this run had room for 3 or 4 explainers. It published 0 rule changes and 4 explainers (day
  total 7).
- Published (each checked by a separate agent that re-fetched the official text):
  - `oxy-fuel-service-piping-materials-joints-testing-osha-1910-253-d` (explainer, Welding certification; eCFR 29 CFR
    1910.253(d); the general industry welding guide says service piping is not covered in detail, and the 1910.253(e)
    post only mentions it). Checker confirmed every quote; fix: ANSI B31.1 described as applying "except where it
    conflicts with" the two (d)(1)(i)(A) rules instead of "with two added conditions".
  - `cdl-tank-vehicle-endorsement-n-knowledge-test-383-119` (explainer, CDL; eCFR 49 CFR 383.119, 383.93, 383.5,
    383.25, 383.133, 383.135; 383.119 was cited by no guide, question set or post). Fixes: "does not set a passing score"
    replaced with the 80 percent rule in 383.135(a)(1) and the set-number-of-questions rule in 383.133(b)(2)(iv) (both
    added as sources), 383.25 added as a source with the full N limit for CLP holders, quote punctuation of
    383.93(c)(3).
  - `wisconsin-home-inspector-registration-40-hours-exam-40-hours-ce` (explainer, Home inspector licensing; Wis. Stat.
    440.972 to 440.974 on docs.legis.wisconsin.gov, read with WebFetch; Wisconsin home inspector was not yet covered).
    The statute's cross-references do not match the paragraph letters shown (440.973(3) and 440.972(1m) cite (1)(b) and
    (1)(d), which are not in the text; 440.972(1)(bg) cites 440.974(1)(ag), which is not there), so the post avoids
    those letters and says the lists do not match. Fixes: (1)(c) quoted in pieces instead of paraphrased (the and/or
    connector could not be pinned down), full 440.973(2) sentence, (1m) quote "under sub. (1)", Administrative Code
    claim removed. No fees.
  - `south-dakota-plumber-license-four-years-apprentice-1900-hours` (explainer, Plumbing licensing; ARSD 20:53:03:02 and
    20:53:03:05 on sdlegislature.gov and the DLR plumbing licensing page, read with WebFetch; South Dakota was not yet
    covered). Fixes: "journeyman" claim limited to the pages cited, apprentice sentence reworded so the exam and 3,800
    hours belong to the apprentice, kind of experience for the 3,800 hours added. Exam content and renewal/CE pages not
    read, and the post says so. No fees.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Welding certification (16) first, this time from an eCFR
  paragraph the guide leaves out instead of an AWS page; then Home inspector and Plumbing licensing (17 each) with
  states not yet covered; then CDL (18, none today), from a section no guide, question set or post cites (checked by
  script against the eCFR structure).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-28 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing). `npm run check` failed twice with a Next.js "SecurityFatalError" upgrade
  notice (Next.js 16.4.3) printed by the build itself, then passed on the third run with no change; `npm run
format:check` passed. No upgrade was run (not part of this task); the owner may want to look at the Next.js advisory.
- Deploy: run 46173272810 succeeded.
- Unreachable from the shell: docs.legis.wisconsin.gov, sdlegislature.gov and dlr.sd.gov (read with WebFetch). The
  Wisconsin statute page showed no currency date; the standalone 440.972 and 440.973 URLs failed (robots).

## 2026-11-28 (third run, scheduled 6:40 p.m. ET, started 6:40 p.m. ET)

- 7 posts were out today, so this run had room for 3 explainers. It published 0 rule changes and 3 explainers (day total
  10).
- Published (drafted by separate agents from eCFR text fetched this run via the versioner API, up to date as of
  2026-11-25; each checked by another separate agent; all quotes re-verified by script after fixes):
  - `oxygen-fuel-gas-cylinder-manifolds-capacity-limits-osha-1910-253-c` (explainer, Welding certification; eCFR 29 CFR
    1910.253(c); the general industry welding guide lists manifolds as not covered in detail, and no post cited (c)).
    Fixes: summary keeps the outdoor/separate-room exception for fuel-gas and the (c)(2)(iv) exception for oxygen
    ("generally"), "a minimum distance of 20 feet", bulk-system scope and measurement conditions from (c)(2)(v), hose
    rule limited to hose "subject to cylinder pressure", (c)(1)(iv) context on carbide storage. "Should" in (c)(2)(iv)
    kept and flagged.
  - `osha-steel-erection-fall-protection-15-feet-connectors-cdz-1926-760` (explainer, OSHA construction safety; eCFR 29
    CFR 1926.750, 1926.751, 1926.760, 1926.761; no Subpart R section was cited anywhere, and the fall protection guide
    lists steel erection as not covered). Fixes: summary says a CDZ "may be established" (permissive) and names the
    connector rule for over 15 and up to 30 feet and leading-edge workers; appendix D pointer worded as in (c)(3). Card
    regenerated once (title wrapped badly).
  - `ground-water-rule-reporting-recordkeeping-141-405` (explainer, Drinking water operator; eCFR 40 CFR 141.405,
    141.402, 141.403; 141.405 was cited by no guide, question set or post). Fixes: summary keeps the scope of (a)(1) and
    (a)(3) and says the system documents that it met the State criteria, unsourced "exams are set by States" removed,
    wholesale answer limited to systems "required to perform compliance monitoring", (a)(3) prose keeps "subject to
    141.402(a)", full "lowest daily residual disinfectant concentration".
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Welding certification (17, one today) first; then OSHA
  construction safety (18, none today); then Drinking water operator (18, one today), all from sections no guide,
  question set or post cites (checked by script against the eCFR structure).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-28 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing). `npm run check` failed once with the same Next.js "SecurityFatalError"
  advisory notice as the second run, then passed on retry with no change; `npm run format:check` passed. No upgrade was
  run; the owner may want to look at the Next.js advisory.
- Deploy: run 46203430015 succeeded.
- Unreachable: none needed (eCFR and federalregister.gov APIs reached from the shell).

## 2026-11-29 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- 0 posts were out today, so this run had room for 3 or 4 explainers. It published 0 rule changes and 3 explainers (day
  total 3).
- Published (each checked by a separate agent that re-fetched the official text; quotes script-checked for the eCFR
  posts):
  - `calcium-carbide-storage-packaging-600-5000-pounds-osha-1910-253-g` (explainer, Welding certification; eCFR 29 CFR
    1910.253(g), versioner API as of 2026-11-25; the general industry welding guide lists calcium carbide storage as not
    covered in detail, and no post cited (g)). Fixes: inner label quote uses single quotes, unsourced intro sentence on
    acetylene generators removed, summary says (g)(3)(ii) to (iv) are separate rules, not conditions.
  - `radio-frequency-radiation-protection-guide-warning-sign-osha-1910-97` (explainer, OSHA general industry safety;
    eCFR 29 CFR 1910.97, as of 2026-11-25; cited by no guide, question set or post). Fixes: "mW/cm.²" rendered with the
    source's superscript inside the quote, inner sign text in single quotes, unsourced opener reworded. "Should" in the
    radiation protection guide definition kept and flagged.
  - `nevada-certified-residential-inspector-40-hours-exam-25-observed-inspections-20-hours-ce` (explainer, Home inspector
    licensing; NAC 645D (Rev. 4/13/2026) and NRS 645D on www.leg.state.nv.us, read with WebFetch; Nevada was not yet
    covered). Drafted by a separate agent; the checker confirmed every quote verbatim on the live pages and that the 25
    inspections are observed (reports only for applicants certified in another state). Fixes: two quotes end before the
    source sentence does (period moved outside, 645D.160 quote extended), inspector half of the CE safety topic added,
    summary keeps the out-of-state alternative and "active certificate", 645D.080 added to the source title. No fee,
    insurance or penalty amounts.
- Held (not published): `montana-journeyman-electrician-license-8000-hours-exam-16-hours-ce` (Electrician licensing).
  The draft rested on the Board's laws and rules booklet ("Statute/Rules as of June 07, 2024") and the journeyman
  checklist (Rev. 07/22/2024). The checker found the booklet's ARM 24.141.2102(1) "for each year in the renewal cycle"
  appears to misprint the 2024 amendment ("during the renewal cycle"), and that 2025 HB 497 amended MCA 37-68-305(1)(a)
  and 2025 HB 414 repealed MCA 37-1-305 (temporary practice permits), so the booklet is not current; mca.legmt.gov
  (permission timed out) and rules.mt.gov (empty page) could not be read to confirm the current text. The checklist's
  residential-only wording also conflicts with the statute. Draft and card deleted; a later run can retry Montana from
  the current MCA and ARM.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The five 18-explainer topics: Welding certification, OSHA
  general industry safety (eCFR sections no guide, question set or post cites, checked by script against the eCFR
  structure), Home inspector licensing (Nevada) and Electrician licensing (Montana, held). Plumbing licensing left for a
  later run.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-28 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing). `npm run check` stopped once with the Next.js security upgrade
  recommendation, then passed on retry with no change; `npm run format:check` passed. No upgrade was run (not part of
  this task); the owner may want to look at the Next.js advisory.
- Deploy: run 46255447916 succeeded.
- Unreachable from the shell: www.leg.state.nv.us and boards.bsd.dli.mt.gov (read with WebFetch); mca.legmt.gov and
  rules.mt.gov not readable with WebFetch either.

## 2026-11-29 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 3 posts were out today, so this run had room for 3 or 4 explainers. It published 0 rule changes and 4 explainers (day
  total 7).
- Published (each checked by a separate agent that re-fetched the official text; eCFR quotes also script-checked):
  - `osha-demolition-debris-chutes-enclosed-gate-guardrail-1926-852` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.852, versioner API as of 2026-11-25; cited by no guide, question set or post, checked by script against the
    eCFR structure). Checker found no errors; links added to the related 1926.252 and 1926.850 explainers.
  - `cdl-drug-alcohol-policy-educational-materials-certificate-of-receipt-382-601` (explainer, CDL; eCFR 49 CFR 382.601,
    as of 2026-11-25; cited by no guide, question set or post). Checker found no errors; summary now says "requirements
    of Part 382" and (a)(2) wording kept to "representatives of employee organizations (such as unions)".
  - `alabama-journeyman-plumber-certificate-two-years-exam-continuing-education` (explainer, Plumbing licensing; Ala.
    Admin. Code 720-X-4-.01, 720-X-5-.01 and chapter 720-X-21 on admincode.legislature.state.al.us, the board's copy of
    chapter 720-X-21 (revised 11/14/24) and pgfb.alabama.gov pages, all read with WebFetch; Alabama was not yet
    covered). Drafted by a separate agent. The checker found the draft gave the amended r. 720-X-21-.02 (four CE hours
    per certification for dual holders; effective July 13, 2026, operative January 1, 2027) as current; fixed to quote
    the rule in force for 2026 (two hours per certification, matching the board's Q&A) and state the 2027 change. Also
    fixed: "International Plumbing Code, 2021" quoted as the page lists it, a split quote joined, exam-format sentence
    no longer limited to in-state applicants, /plumbing/ link added (cluster is available). No fee or penalty amounts.
    Code of Alabama not used (no .gov copy found).
  - `south-dakota-journeyman-electrician-license-8000-hours-exam-16-hours-ce` (explainer, Electrician licensing; ARSD
    20:44:16:03, :08, :09, :10, 20:44:17:01, :03 on sdlegislature.gov and the DLR Electrical Commission licensing and CE
    pages, read with WebFetch; South Dakota electrical not yet covered). Drafted by a separate agent. Fixes: full exam
    sentence "The questions or problems, or both, ..." quoted, lineman credit keeps "as described in § 20:44:16:13",
    transcript requirement added for BSEE and wiring school, /electrician/ link added. The commission's proposed rules
    PDF only touches fee rules, not the rules quoted. SDCL 36-16-2 and 36-16-25 could not be read and are not used.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Plumbing licensing and Electrician licensing (18 each, none
  published today) first, then OSHA construction safety and CDL (19 each, none today). Montana electrician not retried.
  OSHA 1926.952 (job briefing) was considered and dropped because the general industry power-generation guide already
  covers the matching 1910.269 text.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-29 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped once with the Next.js security upgrade recommendation, then passed on retry with no
  change; `npm run format:check` passed. No upgrade was run; the owner may want to look at the Next.js advisory.
- Deploy: run 46292533964 succeeded.
- Unreachable from the shell: admincode.legislature.state.al.us, pgfb.alabama.gov, sdlegislature.gov and dlr.sd.gov
  (read with WebFetch); sdlegislature.gov statute pages for SDCL 36-16-2 and 36-16-25 not readable with WebFetch either.

## 2026-11-29 (third run, scheduled 6:40 p.m. ET, started 6:40 p.m. ET)

- 7 posts were out today, so this run had room for 3 explainers. It published 0 rule changes and 3 explainers (day total
  10, the ceiling).
- Published (each checked by a separate agent that re-fetched the eCFR text; quotes also script-checked against the
  versioner API text as of 2026-11-25):
  - `ucmr-unregulated-contaminant-results-reporting-90-30-days-141-35` (explainer, Drinking water operator; eCFR 40 CFR
    141.35 and 141.40; 141.35 was cited by no guide, question set or post). Checker fixes: the 90/30-day steps, the
    highest-value rule and the no-previous-data rule now say they are large-system paragraphs (141.35(c)); small-system
    sentence from 141.40(a)(2)(ii) added (EPA does the analysis and reporting); intro no longer says "do not yet have a
    standard"; CCR link described as the delivery-deadlines explainer; subpart O citation added.
  - `laundry-machinery-door-hold-open-steam-pipes-7-feet-osha-1910-264` (explainer, OSHA general industry safety; eCFR
    29 CFR 1910.264, Subpart R; cited by no guide, question set or post). Checker found no factual errors; fixes: the
    (c)(2)(v) exception quotes the provisions it names, the relief-valve condition kept in the summary, "immediate"
    repairs or adjustments, "now" dropped before "[Reserved]".
  - `portable-acetylene-generator-rules-10-feet-room-size-osha-1910-253-f` (explainer, Welding certification; eCFR 29
    CFR 1910.253(f); the welding study guide lists acetylene generators as not covered in detail). Checker fixes:
    summary says "not used within 10 feet" and "salt or other corrosive chemicals"; (f)(7) no longer described as
    applying to all generators. The eCFR's "l psig" typo in (f)(2)(iii) is paraphrased as 1 psig, not quoted.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Drinking water operator (19, none today) first; then two of
  the 19-explainer topics with one post today, through eCFR sections no page cites (OSHA general industry safety,
  Welding certification). OSHA 1910.142 (temporary labor camps) considered and dropped (scope ties to 29 CFR 1928 and
  other housing rules).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-29 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing). `npm run check` stopped once with the Next.js security upgrade
  recommendation, then passed on retry with no change; `npm run format:check` passed. No upgrade was run; the owner may
  want to look at the Next.js advisory.
- Deploy: run 46325341095 succeeded.
- Unreachable sources: none (eCFR and the Federal Register API answered from the shell).

## 2026-11-30 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- No posts were out today, so this run had room for 3 or 4 explainers. It published 0 rule changes and 3 explainers (day
  total 3).
- Published (each checked by a separate agent that re-read the official text):
  - `osha-precast-concrete-lift-slab-lifting-inserts-jacks-1926-704-1926-705` (explainer, OSHA construction safety; eCFR
    29 CFR 1926.704, 1926.705 and 1926.700, versioner API as of 2026-11-25; neither section was cited by any guide,
    question set or post). Checker script-matched all 26 quotes; one fix: 1926.705(p) now keeps the employer's
    alternative ("other measures, such as the use of locking or blocking devices").
  - `oklahoma-journeyman-electrician-license-8000-hours-exam-12-hours-ce` (explainer, Electrician licensing; OAC
    158:40 as posted by the Oklahoma CIB, "Permanent Rules Effective 07/11/2026", and CIB journeyman, testing and CE
    pages, read with WebFetch; Oklahoma not yet covered). Drafted by a separate agent. Checker fix: a comma moved outside
    the 158:40-9-4(a)(1) quote. The CIB's proposed 2027 Chapter 40 amendments are described as proposed only.
  - `arkansas-journeyman-plumber-license-four-years-exam-annual-renewal` (explainer, Plumbing licensing; Arkansas
    Department of Health Plumbing Licensing Rules (eff. Sept 5, 2024), its posted copy of Ark. Code 17-38, the ADH
    plumbing page, 2026 exam application instructions and study guide outline, read with WebFetch; Arkansas not yet
    covered). Drafted by a separate agent. Checker fixes: II(a)(iii) now limited to applicants not licensed in another
    state; II(a)(iv) quoted in full; the affidavit sentence's subject is the application; the extreme-hardship waiver
    in II(a)(vi) added. The post says the rules and law set no CE hour count for journeymen (the 8 hours are for
    inspectors). Checker found no later amendment to the quoted 17-38 sections (SB493 of 2025 died in committee).
- Held (not published): Mississippi home inspector license (Home inspector licensing). New Jersey was tried first but
  N.J.A.C. 13:40-15 and the law PDF could not be read. The Mississippi draft quoted the file MHID posts as "July 1 2024 -
  License Law", which is HB 1324 (2024) "As Passed the House"; the checker found HB 1324 died in Senate committee and the
  enacted law is SB 2788 (2024), whose official text on billstatus.ls.state.ms.us could not be read (fetch blocked). Not
  published from an unofficial copy. A later run can retry with the enacted SB 2788 text.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The three 19-explainer topics (Electrician, Plumbing, Home
  inspector) first, then OSHA construction safety (20) through sections no page cites. 1926.305 (jacks) dropped because
  the 1910.244 post covers the same rules.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-29 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing). `npm run check` stopped once with the Next.js security upgrade
  recommendation, then passed on retry with no change; `npm run format:check` passed. No upgrade was run; the owner may
  want to look at the Next.js advisory.
- Deploy: run 46404580540 succeeded.
- Unreachable from the shell: oklahoma.gov/cib, healthy.arkansas.gov, mhid.ms.gov, mab.ms.gov, legislature.ms.gov (read
  with WebFetch); njconsumeraffairs.gov rules and law PDFs and billstatus.ls.state.ms.us not readable with WebFetch
  either.

## 2026-12-01 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- No posts were out today, so this run had room for 3 or 4 explainers. It committed 0 rule changes and 4 explainers (day
  total 4). **Not live yet:** the Deploy workflow (run 46633120613) failed at "Security audit (fail on high or
  critical)", before the build, because `npm audit --audit-level=high` now reports a critical advisory for
  `cross-spawn` 7.0.6 (GHSA-ghv9-86vm-4v8m, pulled in by eslint 9.39.5, dev only; `npm audit fix` is offered). The same
  step already failed on a re-run of the 2026-11-30 log commit (run 46621767953, 09:57 UTC). The posts themselves pass
  `npm run check` and `npm run format:check` locally; they go live with the first deploy after the owner fixes the
  dependency. No dependency change was made (outside this run's scope).
- Committed (each checked by a separate agent that re-read the official text):
  - `cdl-dot-medical-examiners-disagree-fmcsa-conflict-resolution-391-47` (explainer, CDL; eCFR 49 CFR 391.47, last
    amended 2023-11-17; in no guide, question set or post). Checker confirmed all quotes and cites. Fixes: (d)(2) reply
    evidence "should" include records (not "must"); (d)(3) a party "includes" (not "defines"); "each party" replies.
  - `aircraft-drinking-water-rule-disinfection-coliform-sampling-141-803` (explainer, Drinking water operator; eCFR 40 CFR
    141 Subpart X, no substantive change since 2016-12-28; Subpart X is in no guide or post). Checker confirmed 25
    quotes and the Table B-1 pairing from the raw XML. Fixes: summary keeps "board only finished water"; single-tap and
    fewer-than-three-taps exceptions added; 141.803(d) "includes, but need not be limited to" and "where feasible";
    (c)(2)(ii) "physically disconnected or shut off"; E. coli-positive repeat/follow-up cases noted.
  - `osha-rubber-plastics-mills-calenders-safety-trip-stopping-distance-1910-216` (explainer, OSHA general industry
    safety; eCFR 29 CFR 1910.216, source note last amendment 1996; in no guide or post). Checker matched all 29 quotes.
    Fixes: summary keeps "or be caught between a roll and an adjacent object"; (d) sentence now says only that (d)
    names the (b) and (c) devices. The 100 fpm example is labeled as our own arithmetic.
  - `florida-home-inspector-license-120-hours-exam-14-hours-ce` (explainer, Home inspector licensing; Florida Statutes
    Part XV of ch. 468 on flsenate.gov: 2026 text of ss. 468.8311, 468.8313, 468.8314, 468.8316; 2025 text of ss.
    468.8322, 468.831, 468.8315, 468.8319, whose 2026 pages could not be fetched; the checker found 468.8322 identical
    in 2026 and no later amendment of the others; 2026 bills SB 360 and HB 65 died 3/13/2026 and are not mentioned).
    Drafted by a separate agent. Checker fixes: 468.8314(4) keeps "any act that would constitute a violation of this
    part or chapter 455" and "disciplinary proceedings have ended"; 468.831 exemptions keep "for hire" and the
    government-employee condition; 468.8313(5) wording ("refuse to certify", "complete record of the evidence");
    fingerprint routing (FDLE state, FBI national). No fees or insurance amounts. DBPR pages and FAC 61-30 not used.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Home inspector licensing (19) first (Florida, not yet
  covered; Mississippi still held for the enacted SB 2788 text); then three 20-explainer topics with eCFR sources (CDL,
  Drinking water operator, OSHA general industry safety), each from sections no guide, question set or post cites
  (checked by script against the eCFR structure). 141.723 dropped (the 142.16 post already quotes the same 45-day
  response), 141.171 dropped (avoiding filtration is in the filtration guide).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-11-30 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped once with the Next.js security upgrade recommendation, then passed on retry; `npm run
format:check` passed. No upgrade was run.
- Unreachable from the shell: flsenate.gov (403; read with WebFetch). The 2026 flsenate.gov pages for ss. 468.8315,
  468.8319 and 468.831 could not be fetched with WebFetch either (permission not answered).

## 2026-12-01 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were already out today, so this run had room for 4 explainers. It committed 0 rule changes and 4 explainers
  (day total 8). **Not live yet:** Deploy run 46708288715 failed at "Security audit (fail on high or critical)" again
  (critical `cross-spawn` advisory via eslint, plus Next.js advisories; `npm audit` still reports 1 critical). No
  dependency change was made (outside this run's scope); the posts go live with the first deploy after the owner fixes it.
- Committed (each checked by a separate agent that re-read the official text):
  - `osha-construction-circuits-over-600-volts-1926-408` (explainer, Electrician licensing; eCFR 29 CFR 1926.408(a),
    text current to 2026-11-27, source note 1986/1996; the construction electrical guide says it does not cover special
    systems; no post cites 1926.408). Checker confirmed all quotes. Fixes: summary limits the qualified-persons-only
    open runs to non-metallic-sheathed cable, bare conductors or busbars; dropped an added "only" before the breaker
    permission; intro no longer states unsourced scope claims.
  - `welding-filter-lens-shade-number-guide-osha-1910-252-b-2` (explainer, Welding certification; eCFR 29 CFR
    1910.252(b)(2), current to 2026-11-27; the general industry welding guide says it does not reproduce the shade
    table). Checker matched all 15 table rows and every quote. Fixes: summary wording of (I) (the radiant-energy
    transmission test of any listed standard); spectacles exception in (b)(2)(i)(B) added; unsourced opening sentence
    replaced; "All operators and attendants".
  - `oklahoma-journeyman-plumber-license-3-years-exam-6-hours-ce` (explainer, Plumbing licensing; OAC 158:30 as posted
    by the CIB, "Permanent Rules Effective 10/1/2024", and CIB pages; drafted by a separate agent). Checker fixes:
    (k)(3) out-of-state route keeps the reciprocity-agreement condition; full "verifiable through apprentice
    registration" sentence; 5-1(a)(4) registration conditions (no fee amount); (n) "from a school approved by the
    Committee"; the Chapter 30 rule impact statement (HB3462) amendments called proposed, with no effective date given;
    /plumbing/ described as lead-free and trenching topics, not license exam prep.
  - `alaska-home-inspector-license-registration-exam-8-hours-ce` (explainer, Home inspector licensing, second today;
    AS 08.18 and 12 AAC 22 compilation "Rev. 12/02/2022", forms 08-4001 (Rev. 01/02/2026) and 08-4312 (Rev.
    04/20/2026), division program page; drafted by a separate agent). Checker fixes: "registered rather than licensed";
    associate supervision scope; current form names only the NHIE for existing homes (noted next to the regulation's
    three exams); bond, insurance and fees required under 12 AAC 22.010 (no amounts); renewal form sets first-renewal
    hours by first-issue date; 12 AAC 22.200(a) "may apply for renewal" with its conditions; summary adds bond,
    insurance and fees.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The three 20-explainer topics with no post today
  (Electrician, Plumbing, Welding), then Home inspector licensing (20, one today). eCFR sections picked where the
  matching study guide's notCovered text names them.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-01 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing); `npm run check` and `npm run format:check` passed.
- Unreachable from the shell: oklahoma.gov and commerce.alaska.gov (proxy 403; read with WebFetch, whose summarizer
  returns quotes in short pieces, so long quotes were verified piecewise). The end of one sentence on the CIB Continuing
  Education page could not be confirmed word for word and is kept outside quotation marks.

## 2026-12-01 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were already out today, so this run had room for 2 explainers. It committed 0 rule changes and 2 explainers
  (day total 10). **Not live yet:** Deploy run 46772949137 failed at "Security audit (fail on high or critical)" again
  (same dependency advisories as the earlier runs today). No dependency change was made (outside this run's scope); the
  posts go live with the first deploy after the owner fixes it.
- Committed (each checked by a separate agent that re-read the official text):
  - `osha-steel-erection-column-anchorage-4-anchor-rods-1926-755` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.755, 1926.752 and 1926.751 definitions, current to 2026-11-30, no eCFR version change since 2017; 1926.755 and
    1926.752 are cited by no guide or post). Checker confirmed all quotes, cites and numbers. Fixes: full 1926.751 "post"
    definition quoted; summary names the controlling contractor's duty under 752(a) and the 755(b) condition; link to
    the steel erection fall protection post added.
  - `osha-temporary-labor-camp-requirements-1910-142` (explainer, OSHA general industry safety, second today; eCFR 29 CFR
    1910.142, source note last amendment 2005; cited by no guide or post). Checker confirmed every quote, ratio and
    condition. Fixes: summary toilet ratio "of each sex"; (l)(2) report goes to the health authority and keeps the
    symptom list; (a)(2) "principal camp area ... sleeping quarters".
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. OSHA construction safety (21, none today) first; then OSHA
  general industry safety (21, one today) from an uncited 1910 section (script check of the eCFR structure). Home
  inspector licensing (two today) not eligible.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-01 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm run check` stopped once on the npm advisory lookup and passed on retry; `npm run format:check` passed.
- Unreachable: none (eCFR and the Federal Register API were reachable).

## 2026-12-02 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- No posts were out today, so this run had room for 4 explainers. It committed 0 rule changes and 4 explainers (day
  total 4). **Not live yet:** Deploy run 46865285485 failed at "Security audit (fail on high or critical)" again (same
  dependency advisories as the 2026-12-01 runs). No dependency change was made (outside this run's scope); the posts go
  live with the first deploy after the owner fixes it.
- Committed (each drafted by a separate agent and checked by another agent that re-read the official text; eCFR texts
  current to 2026-11-30):
  - `school-bus-s-endorsement-cdl-requirements-383-123` (explainer, CDL; eCFR 49 CFR 383.123, 383.117, 383.93,
    383.91; the cdl-standards study guide says it does not cover 383.115 to 383.123). Checker confirmed all 31 quotes.
    Fixes: 383.93(a)(1) scope ("persons who operate or expect to operate", in addition to the subpart G tests); dropped
    "narrow" before the 383.123(b) exception; CLP rider sentence now just points to the 383.25 post; alt text "checked".
  - `osha-construction-hazardous-classified-locations-1926-407` (explainer, Electrician licensing; eCFR 29 CFR 1926.407
    and 1926.449, source note 1986/1996; the construction electrical guide says it does not cover hazardous location
    design rules; no post cited 1926.407). Checker confirmed all 27 quotes. Fixes: unsourced "state matter" opening
    replaced; Class I Division 2 quoted with its full scope conditions; Class III "in quantities sufficient to produce
    ignitible mixtures" quoted whole; "further conditions" wording corrected; summary "four provisions that modify" the
    marking rule.
  - `welding-transmission-pipeline-piping-systems-osha-1910-252-d` (explainer, Welding certification; eCFR 29 CFR
    1910.252(d), cited by no post or guide). A first draft on 1910.252(c)(8) to (c)(13) was dropped because the
    galvanized/lead/cadmium post already answers that question. Checker confirmed all 19 quotes. Fixes: dropped the
    unsourced Part 1926 Subpart J reference; AWS "not a government agency"; "Three paragraphs of (d)(1)".
  - `radionuclide-monitoring-frequency-community-water-systems-141-26` (explainer, Drinking water operator; eCFR 40 CFR
    141.26, 141.66, 141.25; no post covered 141.26). Checker fixes: combined radium applies only to the six- and
    three-year bands ((a)(3)(ii)-(iii)), the nine-year band lists radium-226 and radium-228 separately; (c)(1) and
    (a)(3) quotes end where the source wording continues; (c)(3)(i) cited; beta screening test stated in full (running
    annual average, 50 and 15 pCi/L); summary notes State-accepted historical data.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Six topics tied at 21 explainers; four with eCFR sources
  picked (CDL, Electrician, Welding, Drinking water). Plumbing and Home inspector licensing left for later runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-01 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed (node_modules missing); `npm run check` stopped once on the npm advisory lookup and passed on
  retry; `npm run format:check` passed.
- Unreachable: none (eCFR and the Federal Register API were reachable).

## 2026-12-02 (second run, scheduled 12:40 p.m. ET, started 12:40 p.m. ET)

- 4 posts were already out today, so this run had room for 4 explainers. It committed 0 rule changes and 4 explainers
  (day total 8). **Not live yet:** Deploy run 46935057161 failed at "Security audit (fail on high or critical)" again
  (same dependency advisories as the earlier runs; the scheduled Deploy run 46929033499 failed too). No dependency
  change was made (outside this run's scope); the posts go live with the first deploy after the owner fixes it.
- Committed (each drafted by a separate agent and checked by another agent that re-fetched the official text):
  - `osha-steel-joist-erection-bridging-hoisting-cables-1926-757` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.757 and 1926.751, current to 2026-11-30; cited by no post or guide). Checker confirmed 30 quotes. Fixes:
    bridging terminus wording moved to its own definition; (d)(4) "Steel members spanning over 144 feet"; (c)(4) and
    (d)(5) added; (e)(5) cited through (e)(4)(vi).
  - `osha-commercial-diving-dive-team-qualifications-1910-410` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.401, 1910.402, 1910.410; no post or guide covered Subpart T). Checker confirmed 26 quotes. Fixes: list
    punctuation moved outside quotes; "does not name a school" sentence narrowed (the CPR/first aid course is named).
  - `maryland-journey-plumber-license-7500-hours-backflow-exam-renewal` (explainer, Plumbing licensing; Md. Code Bus.
    Occ. & Prof. 12-302 and 12-308 on mgaleg.maryland.gov, Maryland Board of Plumbing pages on labor.maryland.gov).
    Checker confirmed 17 quotes. Fixes: paragraph and source relying on the PSI candidate bulletin removed (vendor
    document, not the Board's); license name quoted as the Board's requirements page shows it.
  - `mississippi-home-inspector-license-60-hours-exam-insurance-20-hours-ce` (explainer, Home inspector licensing;
    mhid.ms.gov pages and SB 2788 (2024, As Sent to Governor) on billstatus.ls.state.ms.us, the law the Division links).
    The draft quoted an "As Passed the House" copy of HB 1324 posted on mhid.ms.gov; the checker replaced every
    section quote with the SB 2788 text and dropped that source. Checker confirmed 25 quotes. Other fixes:
    capitalization, (2)(c)-(f) cites, records-to-Division claim removed, fingerprint card credited to the instructions.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Plumbing and Home inspector licensing (21 each, none today)
  first, then OSHA construction and OSHA general industry safety (22 each, none today), from 1926/1910 sections no
  post or guide cites (script check of the eCFR structure).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-02 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` stopped once on the npm advisory lookup (Next.js security upgrade reminder,
  not run: outside this run's scope) and passed on retry; `npm run format:check` passed. Two cards regenerated (title
  ran into the date box).
- Unreachable from the shell: mhid.ms.gov, labor.maryland.gov and mgaleg.maryland.gov (proxy 403; read with WebFetch).
  The SB 2788 PDF fetch timed out on permission; its HTML version was used.

## 2026-12-02 (third run, scheduled 6:40 p.m. ET, started 6:40 p.m. ET)

- 8 posts were already out today, so this run had room for 2 explainers (min(4, 10 - 8)). It committed 0 rule changes
  and 2 explainers (day total 10). **Not live yet:** Deploy run 46997716487 failed at "Security audit (fail on high or
  critical)", the same dependency advisories as the two earlier runs today. No dependency change was made (outside this
  run's scope); the posts go live with the first deploy after the owner fixes it.
- Committed (each checked by a separate agent that re-fetched the eCFR text):
  - `lt2-source-water-monitoring-sampling-schedule-location-reporting-141-702-141-706` (explainer, Drinking water
    operator; eCFR 40 CFR 141.701 to 141.703, 141.705, 141.706, Title 40 up to date as of 2026-12-01; none of
    141.702 to 141.706 was cited by any post or guide). Checker confirmed the quotes. Fixes: backwash recycle has no
    State exception (summary); (b)(1) condition quoted in full; revised schedule goes to the State "for approval";
    present tense for the initial round; 10 L item added to 141.706(e); title names the sections covered (141.704 not
    covered, said in the intro).
  - `private-motor-carrier-of-passengers-driver-qualification-exemptions-391-68-391-69` (explainer, CDL; eCFR 49 CFR
    391.68, 391.69, 391.61, 391.11, 391.41, 391.45, 391.51, 391.23 and 390.5 definitions, Title 49 up to date as of
    2026-12-01; 391.68 and 391.69 cited by no post or guide). Checker confirmed every quote. Fixes: "What does 391.68
    not list?" instead of implying unlisted rules still apply; 391.31 sentence dropped; 391.69 relief tied to the
    driver; "not for-hire" instead of "their own passengers"; Subpart C "driving record" scope; three sources added.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Topics at 22 explainers with one post today and eCFR
  sources (Drinking water, CDL) picked; uncited sections found by script check of the eCFR structure. Candidates
  dropped: 141.802 (aircraft, already covered), 141.723 (significant deficiencies covered), 141.88 (lead and copper
  rule revisions, compliance dates not checked this run), 382.413 (overlaps 391.23 in the CDL guide), 383.72 (too thin;
  refusal already in the guide).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-02 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` stopped once on the npm advisory lookup and passed on retry;
  `npm run format:check` passed.
- Unreachable: none (eCFR and the Federal Register API were reachable).

## 2026-12-03 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- No posts were out today, so this run had room for 3 or 4 explainers. It committed 0 rule changes and 4 explainers (day
  total 4). **Not live yet:** Deploy run 47090951484 failed at "Security audit (fail on high or critical)", the same
  advisories as every run since 2026-12-01 (critical `cross-spawn` GHSA-ghv9-86vm-4v8m via eslint, plus Next.js
  16.0.0 - 16.4.4 advisories; the fix offered is next@16.5.0). No dependency change was made (outside this run's
  scope); the posts go live with the first deploy after the owner fixes it.
- Committed (each drafted by a separate agent and checked by another agent that re-fetched the official text):
  - `welding-fume-hood-airflow-100-feet-per-minute-osha-1910-252-c-3` (explainer, Welding certification; eCFR 29 CFR
    1910.252(c)(3) and 1926.353, Title 29 up to date as of 2026-12-01; the general industry guide marks the (c)(3) hood
    table "not covered in detail" and no post covered it). Checker confirmed 17 quotes and the table. Fixes: (c)(2)(ii)
    quote no longer drops the MSHA/NIOSH respirator approval condition; (c)(2)(i) conditions given in full; (c)(6)(ii)
    "base or filler metals", (c)(9)(ii) "welding (brazing)"; a period moved outside a quote that continues.
  - `north-dakota-journeyman-electrician-license-8000-hours-exam-8-hours-ce` (explainer, Electrician licensing;
    N.D.C.C. ch. 43-09 and N.D. Admin. Code ch. 24.1-03-01 and 24.1-04-01 on ndlegis.gov; the Board's own site is not
    .gov and was not used). Checker confirmed 39 quotes. Fixes: several quotes that stopped mid-sentence extended or
    closed earlier; dropped conditions restored ("or the equivalent of two years", "or as otherwise prescribed by the
    board", "in an area where electrical construction work is done"); summary says "apprentice training"; the statute's
    "each biennium" CE wording and the rule's undated 8 hours are reported side by side, not reconciled.
  - `vermont-journeyman-plumber-license-apprenticeship-exam-8-hours-ce` (explainer, Plumbing licensing; 26 V.S.A.
    §§ 2192 to 2195 on legislature.vermont.gov, Vermont Plumbing Rules and the Division of Fire Safety licensing page on
    firesafety.vermont.gov). Checker confirmed 33 quotes. Fixes: energy module is required by "the Commissioner" (not
    the Board); reinstatement within 90 days needs a reinstatement fee too (no amount given).
  - `arkansas-home-inspector-registration-80-hours-two-exams-insurance-14-hours-ce` (explainer, Home inspector licensing;
    labor.arkansas.gov Board pages, the Board's posted rules (May 2025) and statutes (2023), HB1625 / Act 974 of 2025 on
    arkleg.state.ar.us). Checker confirmed 34 quotes. Fixes: "registered rather than licensed" replaced by the
    statute's "Arkansas Home Inspectors Registration Act" wording (Act 974's title says "licensed"); the older
    "general liability insurance" copies described accurately; Act 974 used (the Board's page says "Act 947"); cite
    § 200-103(d). Insurance minimum, fees and exam providers left out. Card title shortened (ran into the date box).
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The four topics at 22 explainers (Electrician, Home
  inspector, Plumbing licensing, Welding certification), none yet today, picked; new states (North Dakota, Arkansas,
  Vermont) and an uncited 1910.252 paragraph.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-02 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` stopped once on the npm advisory lookup and passed on retry;
  `npm run format:check` passed.
- Unreachable from the shell: ndlegis.gov, legislature.vermont.gov, firesafety.vermont.gov, labor.arkansas.gov and
  arkleg.state.ar.us (proxy 403; read with WebFetch, which returns short excerpts only). eCFR and the Federal Register
  API were reachable.

## 2026-12-03 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 4 posts were already out today, so this run had room for 4 explainers (min(4, 10 - 4)). It committed 0 rule changes
  and 4 explainers (day total 8). **Not live yet:** Deploy run 47167091095 failed at "Security audit (fail on high or
  critical)", the same advisories as every run since 2026-12-01. No dependency change was made (outside this run's
  scope); the posts go live with the first deploy after the owner fixes it.
- Committed (each drafted by a separate agent and checked by another agent that re-fetched the eCFR text; Titles 29,
  40 and 49 up to date as of 2026-12-01; none of the main sections was cited by any post, guide or question file):
  - `cdl-entry-level-driver-training-provider-facilities-vehicles-380-709-380-711` (explainer, CDL; eCFR 49 CFR
    380.700, 380.703, 380.709, 380.711, 380.725, 380.605, 383.91). Checker confirmed every quote. Fixes: the 380.605
    definitions apply to subpart F only, so they are no longer used to define "group" in 380.711 (383.91 cited
    directly, saying subpart G has no definitions section); summary keeps that records are "generally" kept three years
    (380.725(c) "unless" clause).
  - `lt2-significant-change-disinfection-practice-profile-benchmark-141-708-141-709` (explainer, Drinking water
    operator; eCFR 40 CFR 141.700, 141.708, 141.709). Checker confirmed 33 quotes and the notice-not-approval reading of
    141.708(a); no changes.
  - `osha-construction-confined-space-training-records-1926-1207` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.1207 and 1926.1202). Checker confirmed 13 quotes. Fixes: summary keeps the (b)(4) "hazard ... not previously
    been trained" condition and the (b)(5) deviation trigger; first assignment is initial training, not retraining;
    closing sentence on other Subpart AA duties rests on the cited 1202 attendant definition.
  - `osha-spray-booth-requirements-flammable-finishes-ventilation-1910-107` (explainer, OSHA general industry safety;
    eCFR 29 CFR 1910.107(a), (b), (d)). Checker confirmed 28 quotes and every number. Fixes: punctuation moved outside
    four quotes that continue in the source; "listed protection" replaced by the (d)(7)(ii) wording; summary keeps the
    electrostatic "or more" condition, the aluminum exception and the shared exhaust for small cabinet booths.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. The four 23-explainer topics with no post today (CDL,
  Drinking water operator, OSHA construction safety, OSHA general industry safety) picked; uncited sections found by a
  script check of the eCFR structure against content/, lib/ and app/.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-03 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` stopped once on the npm advisory lookup and passed on retry;
  `npm run format:check` passed.
- Unreachable: none (eCFR and the Federal Register API were reachable).

## 2026-12-03 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were already out today, so this run had room for 2 explainers (min(4, 10 - 8)). It committed 0 rule changes
  and 2 explainers (day total 10) in 86b8825. **Not live yet:** Deploy run 47231093573 failed at "Security audit (fail
  on high or critical)", the same failure as every run since 2026-12-01 (`npm audit --audit-level=high`: 1 critical,
  cross-spawn 7.0.0 - 7.0.6; 8 moderate, including typescript-eslint <=8.72.2). No dependency change was made (outside
  this run's scope); the posts go live with the first deploy after the owner fixes it.
- Committed (each checked by a separate agent that did not write it):
  - `osha-construction-wet-corrosive-hot-locations-electrical-equipment-1926-432-1926-431` (explainer, Electrician
    licensing; eCFR 29 CFR 1926.432, 1926.431, 1926.400, 1926.449; Title 29 up to date as of 2026-12-02; neither 1926.431
    nor 1926.432 was cited anywhere on the site). Checker re-fetched the eCFR text and confirmed every quote; only
    finding was the missing card image (made afterwards).
  - `louisiana-journeyman-plumber-license-8000-hours-exam-3-5-hours-cpe` (explainer, Plumbing licensing; R.S. 37:1367
    and 37:1368 on legis.la.gov, LAC 46:LV (Office of the State Register, March 2025 edition) on doa.louisiana.gov). The
    State Plumbing Board's own site is not on a .gov domain, so it was not used. Drafted by one agent, checked by
    another that re-read all three sources with WebFetch. Fixes: the "4 and one half hours" quote is credited to
    §1001.A.6 only (§1002.A.5 spells it "four and one half"); missing blank line before a heading. Fee amounts left out
    (fees are mentioned only as "fees established by the board" and a "special revival fee").
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Welding certification (23) skipped this run: every
  paragraph of 1910 Subpart Q and 1926 Subpart J that could carry a new question is already covered by a post or the
  welding study guides. Electrician licensing and Plumbing licensing (23 each, one post today) picked.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-03 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from 2026-05-01) returned the two May
  26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` stopped once on the npm advisory lookup and passed on retry;
  `npm run format:check` passed.
- Unreachable from the shell: legis.la.gov and doa.louisiana.gov (proxy 403; read with WebFetch, which returns short
  excerpts only). eCFR and the Federal Register API were reachable.

## 2026-12-04 (first run, scheduled 5:40 a.m. ET, started 5:39 a.m. ET)

- No posts were out yet today, so this run had room for 4 explainers. It committed 0 rule changes and 4 explainers (day
  total 4) in 19729a9. **Not live yet:** Deploy run 47321062081 failed at "Security audit (fail on high or critical)",
  the same failure as every run since 2026-12-01 (`npm audit --audit-level=high`: 1 critical, cross-spawn 7.0.0 - 7.0.6;
  8 moderate, including minimatch and next 16.0.0 - 16.4.4). No dependency change was made (outside this run's scope);
  the posts go live with the first deploy after the owner fixes it.
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the sources; eCFR Titles 29, 40
  and 49 up to date as of 2026-12-02; none of the main sections was cited by any post, guide or question file):
  - `delaware-home-inspector-license-140-hours-75-inspections-exam-40-hours-ce` (explainer, Home inspector licensing; 24
    Del. C. ch. 41 subch. II on delcode.delaware.gov, 24 DE Admin. Code 4100 as amended through 27 DE Reg. 348
    (11/01/23) on archive.regulations.delaware.gov, and two Board pages on dpr.delaware.gov). Checker confirmed every
    quote. Fixes: "most applicants" and "Most new inspectors start as a trainee" removed (Rule 5.1 says "all
    applicants"; no source gives proportions); "Who can qualify?" now summarizes all of § 4108(a); Rule 9.3 co-signing
    conditions and the Rule 4.5.1 evidence wording added; private associations line marked as our note. Re-check of
    the revised passages found no issues. Fees left out; insurance minimums quoted from Rule 4.6.
  - `cdl-clearinghouse-prohibited-status-state-downgrade-382-725-384-235` (explainer, CDL; eCFR 49 CFR 382.725, 384.235,
    383.73, 382.501, 382.503). Checker confirmed 25 of 27 quotes. Fixes: periods/commas moved outside two quotes;
    "downgrade" lowercase as defined; summary no longer says "FMCSA reports" for the application check or
    "return-to-duty" (not in the cited text); "if permitted by State law" now attached only to 383.73(q)(1) and (q)(2),
    with (q)(3) error reinstatement having no such condition.
  - `osha-dip-tank-dipping-coating-requirements-1910-124` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.123, 1910.124, 1910.125). Checker confirmed every quote and number. Fixes: unsupported "only knowledge
    requirement" sentence removed; (c)(2) recirculation conditions, (h)(2) treatment and (j)(4) ventilation/respirators
    added; summary keeps "during operation" and the prolonged-shutdown inspection; punctuation moved outside two quotes;
    1910.125 scope reworded to the table's wording.
  - `lt2-recordkeeping-source-water-treatment-monitoring-141-722` (explainer, Drinking water operator; eCFR 40 CFR
    141.722, 141.700, 141.701, 141.712, 141.714, 141.717, 141.719, 141.720, 141.33). Checker confirmed all 12 quotes.
    Fixes: 141.33 added as a source with its 5-year (a) sentence and a plain statement that neither section says how the
    periods interact; unsourced "Your State may set its own rules" removed; lead sentence uses the rule's wording;
    141.714(c) options described correctly; link lead-in reworded.
- Held (not published): `lt2-significant-deficiency-sanitary-survey-epa-response-141-723` (Drinking water operator).
  Drafted and checked, then dropped for the same reason as on 2026-11-30 and 2026-12-01: the 142.16 sanitary survey post
  already quotes the same 45-day response. Replaced by the 141.722 post.
- Topic choice: Wastewater operator, EPA 609, FAA Part 107, Forklift operator and EPA 608 skipped for the reasons in
  earlier runs; Solar PV skipped as in the 2026-11-24 runs. Home inspector licensing (23) first (Delaware, a state not
  yet covered); Welding certification (23) skipped again (see the 2026-12-03 third run). Then three 24-explainer topics
  with uncited eCFR sections found by a script check of the eCFR structure against content/, lib/, app/ and data/ (CDL,
  OSHA general industry safety, Drinking water operator).
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-03 or later) for every CFR part
  in docs/daily-news.md plus 40 CFR 143 returned nothing (the December 4 issue was not yet out at run time). Sanity
  check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` and `npm run format:check` passed.
- Unreachable from the shell: delcode.delaware.gov and archive.regulations.delaware.gov (read with WebFetch; the full
  chapter index page timed out, so only Subchapter II was used). eCFR and the Federal Register API were reachable.

## 2026-12-04 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 4 posts were already out today, so this run had room for 4 explainers. It committed 0 rule changes and 4 explainers
  (day total 8) in 1c5d091. Deploy run 47392845527 succeeded, so this run's posts and the first run's 4 posts are live
  (the "Security audit" step no longer fails).
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the sources):
  - `osha-construction-jacks-rated-capacity-blocking-inspection-1926-305` (explainer, OSHA construction safety; eCFR 29
    CFR 1926.305, 1926.300; Title 29 up to date as of 2026-12-02; 1926.305 was cited nowhere on the site). Checker
    confirmed every quote. Fixes: scope sentence no longer says all (d)(1) rules say "all jacks" or "each jack" (only
    (a), (d)(1)(iii) and (iv) do; (d)(1)(ii) is limited to hydraulic jacks exposed to freezing); summary keeps
    "otherwise secured".
  - `vermont-journeyman-electrician-license-apprenticeship-or-12000-hours-15-hours-ce` (explainer, Electrician
    licensing; 26 V.S.A. §§ 903, 905, 908 on legislature.vermont.gov; Division of Fire Safety application instructions
    on firesafety.vermont.gov). Checker confirmed every quote. Fixes: summary keeps the "within the past 2 years" and
    New Hampshire/Maine conditions; curly apostrophes as in the statute; renewal module cited to § 905(g)(1)(B). Fee
    left out. Montana was tried first and dropped (current statute page on mca.legmt.gov unreadable; Board booklet dated
    2024 with a 2025 proposed CE rule change).
  - `montana-journeyman-plumber-license-5-years-iapmo-exam-4-hours-ce` (explainer, Plumbing licensing; Montana Board of
    Plumbers pages on boards.bsd.dli.mt.gov: Plumber Journeyman, FAQ, Exam Information, Renewal Process, Continuing
    Education, and the 6/12/2018 application checklist). Fixes: the two facts that rested only on the Department's 2019
    copy of MCA 37-69-304 (work only in a master plumber's employment; written exam wording) were removed with that
    source, because the current official statute (mca.legmt.gov) and the ARM rules (rules.mt.gov) could not be read;
    reciprocity now keeps the "apply by reciprocity" and practical-exam conditions. Fees left out (FY 2026 abatement
    not mentioned).
  - `aws-certified-welding-fabricator-cwf-facility-accreditation-audit-renewal` (explainer, Welding certification;
    aws.org CWF facility accreditation page, AWS's own program; post says AWS is a private body). Checker confirmed the
    quotes. Fixes: unsourced comparison with Certified Welder/CWI removed; code identification placed in the Quality
    Manual as the page says; pending result now includes the follow-up inspection. No fees.
- Topic choice: one post each on the four topics with the fewest explainers that still have open questions (Welding
  certification 23; Electrician licensing, Plumbing licensing and OSHA construction safety 24). Home inspector licensing
  (24) already had a post today. Wastewater operator, EPA 609, FAA Part 107, Forklift operator, EPA 608 and Solar PV
  skipped for the reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-04 or later; the December 4
  issue was indexed, 112 documents) for every CFR part in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity
  check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm run check` and `npm run format:check` passed.
- Unreachable: mca.legmt.gov and rules.mt.gov (WebFetch permission timed out); legislature.vermont.gov,
  firesafety.vermont.gov, boards.bsd.dli.mt.gov and aws.org refuse the shell (read with WebFetch). eCFR and the Federal
  Register API were reachable.

## 2026-12-04 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 8 posts were already out today, so this run had room for 2 explainers (`min(4, 10 - 8)`). It committed 0 rule changes
  and 2 explainers (day total 10) in 8e38ff3. Deploy run 47449611694 succeeded.
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the sources):
  - `ohio-home-inspector-license-80-hours-exam-10-parallel-inspections-14-hours-ce` (explainer, Home inspector
    licensing; Ohio Revised Code §§ 4764.02, 4764.07, 4764.08, 4764.09, 4764.11, 4764.99 and OAC 1301:17-1-07, -10, -13,
    -14, -15 on codes.ohio.gov; Ohio Home Inspector Board page on com.ohio.gov). Checker confirmed every quote but one.
    Fixes: 1301:17-1-15 quote corrected to the verbatim (A)(3) text, including the board-approved instructor
    alternative; report review cited to 1301:17-1-14(A)(3); summary keeps "or equivalent experience as determined by the
    board" and "work in the home inspection field"; "Yes, if you are paid" now says "for compensation or other valuable
    consideration" with the parallel-inspection and § 4764.03 exceptions; § 4764.07(E) proof of good-standing
    licensure added; CE carry-over quote now keeps "during the three-year reporting period". Fees and insurance minimums
    left out; exam provider and passing score not stated by the sources read.
  - `aws-accredited-test-facility-atf-accreditation-audit-renewal` (explainer, Welding certification; aws.org ATF
    page, AWS's own program; post says AWS is a private body). Checker confirmed all 29 quotes. Fixes: opening sentence
    reworded to the page's "test and qualify welders" wording; curly apostrophe in "certificate’s"; renewal certificate
    step now quotes the page (mailed after the invoice is paid); QC47:2016-AMD3 tied to initial accreditation (renewal
    and recertification document lists link AMD2). No fees; the page's Q1 2027 transition date left out (future date).
- Topic choice: the two topics with the fewest explainers that still have open questions (Home inspector licensing and
  Welding certification, 24 each, one post each today; Ohio not yet covered, ATF accreditation from the facility side
  not yet covered). Wastewater operator, EPA 609, FAA Part 107, Forklift operator, EPA 608 and Solar PV skipped for the
  reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-04 or later; the December 4
  issue was indexed, 112 documents) for every CFR part in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity
  check (40 CFR 84 from 2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` and `npm run format:check` passed.
- Unreachable from the shell: codes.ohio.gov (403) and aws.org (read with WebFetch). The main com.ohio.gov Home
  Inspectors page and its Approved Qualifying Education Providers page failed in WebFetch, so the post rests on the
  statute, the rules and the Board page. eCFR and the Federal Register API were reachable.

## 2026-12-05 (first run, scheduled 5:40 a.m. ET, started 5:40 a.m. ET)

- 0 posts were out today, so this run had room for 4 explainers. It committed 0 rule changes and 4 explainers (day
  total 4) in ce64096. Deploy run 47511277470 succeeded.
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the eCFR text, Titles 29, 40 and
  49 up to date as of 2026-12-03; every main section was cited nowhere on the site before):
  - `cdl-training-provider-registry-continued-listing-380-719` (explainer, CDL; eCFR 49 CFR 380.719, 380.703, 380.721,
    380.723, 380.725). Fixes: "biennially means every two years" removed (not in the text); "applicable" kept on the
    appendix criteria; no claim that the online-only exception explains "if applicable"; 380.725 self-certifications
    attributed to accepted behind-the-wheel applicants; 380.721 quote completed; 380.723 deadlines now keep the (a)/(e)
    exceptions, the affirmation date for the 60 days, removal when no response comes within 30 days.
  - `small-system-combined-filter-effluent-turbidity-limits-141-550-141-551` (explainer, Drinking water operator; eCFR 40
    CFR 141.550-141.553, 141.570, 141.73, 141.74, 141.2). Fixes: large-system sentence limited to conventional and
    direct filtration under 141.73(a)(3); 141.73(a)(4) quote placed in its paragraph; "three conditions" count dropped;
    141.74(c)(1) once-a-day State reduction added with its conditions; "Study further" line tied to 141.570(b).
  - `osha-crane-ground-conditions-controlling-entity-1926-1402` (explainer, OSHA construction safety; eCFR 29 CFR
    1926.1402, 1926.1401, 1926.1400). Fixes: summary keeps the marsh/wetlands exception, "with supporting materials if
    necessary" and the documents-or-otherwise-known scope of the hazard notice; (e) note names only "that person's
    employer"; "Study further" no longer states facts from uncited sections.
  - `osha-forging-machines-inspection-maintenance-1910-218` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.218, 1910.217). Fixes: hammer ram blocks quoted with the "should meet or exceed" Table O-11 wording (presses
    under (f) "shall"); "their rules are in 1910.218 instead" (not stated by 1910.217) reworded; trimmed to 885 words.
- Topic choice: eight topics tied at 25 explainers; the four with eCFR-only sources were taken (CDL, Drinking water
  operator, OSHA construction safety, OSHA general industry safety). Electrician, Plumbing, Home inspector licensing and
  Welding certification left for later runs today. Wastewater operator, EPA 609, FAA Part 107, Forklift operator, EPA 608
  and Solar PV skipped for the reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-04 or later; the December 4
  issue was indexed, 112 documents) for every CFR part in docs/daily-news.md plus 40 CFR 143 returned nothing; eCFR
  version history showed no amendment to those parts since 2026-11-25. Sanity check (40 CFR 84 from 2026-05-01) returned
  the two May 26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` and `npm run format:check` passed.
- Unreachable: none needed this run (eCFR and the Federal Register API were reachable; osha.gov and fmcsa.dot.gov not
  used, as they refuse the shell).

## 2026-12-05 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- 4 posts were already out today, so this run had room for 4 explainers (`min(4, 10 - 4)`). It committed 0 rule changes
  and 4 explainers (day total 8) in 7bfe093. Deploy run 47550625048 succeeded.
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the sources with WebFetch):
  - `iowa-class-a-journeyman-electrician-license-paths-exam-18-hours-ce` (explainer, Electrician licensing; IAC
    481—Chapters 401 and 403 and Iowa Code 103.12, 103.18 on legis.iowa.gov). Fixes: "most often" removed from the
    summary; 24-month exam window applies to every route; route (d) now says at least 4,000 of the 16,000 hours fall in
    the five years before applying, verified by a licensed master electrician, with category minimums; route (f) keeps
    "Holds a current license issued by the board" and master-electrician verification; 401.1(4) and (5) quotes keep the
    residential-only alternatives and the three-apprentice limit names the license classes; retake education subject
    added; former chapter 661—502 noted without "transferred". Fees left out.
  - `north-dakota-journeyman-plumber-license-four-years-7600-hours-exam-ce` (explainer, Plumbing licensing; N.D. Admin.
    Code 62-02-01 and N.D.C.C. ch. 43-18 on ndlegis.gov; State Plumbing Board FAQ and CE page on ndplumbingboard.gov).
    Fixes: 43-18-18 described as grounds on which the board may revoke a certificate; six-month application expiry
    credited to rule 62-02-01-01; screening test keeps its conditions (working in the trade where no state license is
    required, 1,900 hours a year, four affidavits); owner exception keeps minimum standards and local ordinances; FAQ
    quoted on its own wording. Fees and reciprocity details left out; the FAQ's "fourth and fifth year" apprentice
    wording (rule names only the fourth year) left out.
  - `south-dakota-home-inspector-registration-license-40-hours-exam-24-hours-ce` (explainer, Home inspector licensing;
    dlr.sd.gov How to Become, study guide, application form and renewal pages; SDCL 36-21C-5 and ARSD 20:74:04:07 on
    sdlegislature.gov). Fixes: a quote cut off on the DLR page removed; rule title corrected to
    "Requirements--Exceptions"; License Law Manual named as the guide names it; note that SDCL 36-21C-4 and 36-21C-10
    were not read. The 2014 law-book PDF (exam score 75) not used as possibly out of date. Fees left out.
  - `aws-cwi-endorsements-eligibility-exams-do-they-expire` (explainer, Welding certification; aws.org CWI and SCWI
    Endorsements page and D1.1 endorsement page, AWS's own program; post says AWS is a private body). Fixes: D1.1 quote
    joined into one sentence; unsourced "four endorsements lead to SCWI" replaced by a link to the earlier SCWI post;
    prerequisites and timing quotes completed; recertification pointer no longer claims what the pages do not say. Fees
    left out.
- Topic choice: the four topics with 25 explainers and no post today (Electrician, Plumbing and Home inspector
  licensing, Welding certification); new states Iowa, North Dakota (plumbing) and South Dakota (home inspector), and
  AWS CWI endorsements (not covered before). Wastewater operator, EPA 609, FAA Part 107, Forklift operator, EPA 608 and
  Solar PV skipped for the reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-04 or later; 214 documents
  indexed) for every CFR part in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from
  2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` and `npm run format:check` passed.
- Unreachable from the shell: legis.iowa.gov, ndlegis.gov, ndplumbingboard.gov, sdlegislature.gov and aws.org (read
  with WebFetch; it returns short quotes, so long passages were confirmed phrase by phrase). SDCL 36-21C-4 and
  36-21C-10 could not be read (WebFetch permission timed out, shell 403). eCFR and the Federal Register API were
  reachable.

## 2026-12-08 (second run, scheduled 12:40 p.m. ET, started 12:39 p.m. ET)

- No run was logged since the 2026-12-05 second run, and 0 posts were out today, so this run had room for 4 explainers.
  It committed 0 rule changes and 4 explainers (day total 4) in f7a78ee. Deploy run 48122373031 succeeded.
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the eCFR text, Titles 29, 40 and
  49 up to date as of 2026-12-04; each main section was cited nowhere, or only as "not covered", on the site before):
  - `cdl-employer-tell-driver-drug-test-result-382-411` (explainer, CDL; eCFR 49 CFR 382.411, 382.217, 382.107,
    382.301). Fixes: the 382.301(b) exception now attaches only to the pre-employment testing requirement, not to the
    verified-negative-result sentence; 382.217 quote ended at the source's colon instead of an added period.
  - `stage-2-tthm-haa5-monitoring-locations-frequency-141-621-141-622` (explainer, Drinking water operator; eCFR 40 CFR
    141.621, 141.622, 141.620, 141.2). Fixes: comma moved out of the 141.621(a)(1) quote; 141.622(c) quote no longer
    ends with a period where the sentence continues ("regarding the need for changes..." paraphrased outside it).
    Table checked row by row against 141.621(a)(2).
  - `osha-construction-conveyor-stop-switch-warning-signal-lockout-1926-555` (explainer, OSHA construction safety; eCFR
    29 CFR 1926.555, 1926.6). Fixes: summary now says lockout (or otherwise inoperable) plus a "Do Not Operate" tag,
    with the full (a)(7) condition; (a)(5) guard and sign scope restored; comma moved out of a 1926.6(a) quote.
  - `step-bolts-manhole-steps-inspection-spacing-osha-1910-24` (explainer, OSHA general industry safety; eCFR 29 CFR
    1910.24, 1910.22(d), 1910.21(b)). Fixes: removed the unsupported claim that 1910.23 does not apply to these steps;
    absence statement limited to what 1910.24 says (no inspector named, no record mentioned); "uniformly spaced" added.
- Topic choice: eight topics tied at 26 explainers; the four with eCFR-only sources were taken (CDL, Drinking water
  operator, OSHA construction safety, OSHA general industry safety). Electrician, Plumbing, Home inspector licensing and
  Welding certification left for the third run. Wastewater operator, EPA 609, FAA Part 107, Forklift operator, EPA 608
  and Solar PV skipped for the reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-05 or later; 202 documents
  indexed, the Dec 7 and Dec 8 issues included) for every CFR part in docs/daily-news.md plus 40 CFR 143 returned
  nothing. eCFR version history showed no amendment to those parts since 2026-11-20 other than the 14 CFR 43/65
  technical amendment of 2026-11-23 already logged. Sanity check (40 CFR 84 from 2026-05-01) returned the two May 26,
  2026 HFC documents.
- Build: `npm ci` needed; `npm run check` and `npm run format:check` passed.
- Unreachable: none needed this run (eCFR needs `curl --compressed`; osha.gov and fmcsa.dot.gov not used).

## 2026-12-08 (third run, scheduled 6:40 p.m. ET, started 6:39 p.m. ET)

- 4 posts were already out today, so this run had room for 4 explainers (`min(4, 10 - 4)`). It committed 0 rule changes
  and 4 explainers (day total 8) in 7520727. Deploy run 48191164695 succeeded.
- Committed (each drafted by one agent and checked by a separate agent that re-fetched the sources with WebFetch):
  - `wyoming-journeyman-electrician-license-8000-hours-576-hours-16-hours-ce` (explainer, Electrician licensing; Wyoming
    State Fire Marshal Electrical Licensing page, wsfm.wyo.gov). Fixes: the 576-hour schooling quote came from the
    reciprocal-journeyman section and was replaced by the exam section's own sentence (144 hours a year, DOL-approved
    apprenticeship); 4,000-hour school credit now keeps "exceeding the 576 hours required"; an invented word removed;
    employment quote keeps "at all times"; pass-letter wording corrected. No passing score stated (the page's 70%/75%
    apply only to reciprocity). Fees left out. Montana dropped: board pages conflict (CE 8 hours a year vs 16 per
    renewal; apprenticeship-only vs 8,000-hour path), rule notice MAR 2025-136 pending, and MCA/ARM pages could not be
    read (WebFetch permission timed out, shell blocked).
  - `new-mexico-journeyman-plumber-certificate-two-years-75-percent-exam-16-hours-ce` (explainer, Plumbing licensing;
    14.6.4 NMAC on srca.nm.gov and the CID Continuing Education page on rld.nm.gov). Fixes: eleven quote and punctuation
    corrections (B(3), C(1), C(2)(b), C(2)(d), D(5), G(1), G(2), H(3), CID page); military path eligibility made exact
    per D(2); course approval credited to subsection I. Five points first drafted from WebFetch summaries confirmed in
    the rule text. Statute 60-13 NMSA, exam content (vendor documents only) and plumber reciprocity not covered; fees
    left out. CID FAQ page could not be read (WebFetch permission timed out).
  - `oklahoma-home-inspector-license-90-hours-exam-insurance-8-hours-ce` (explainer, Home inspector licensing;
    Construction Industries Board home inspector page, Title 59 Act and OAC 158:70 PDFs, application and renewal forms,
    CIB FAQ on oklahoma.gov). The licensing body is the CIB (Act 858-629(D)), not the Health Department. Fixes:
    a misattributed Committee quote replaced; testing-vendor sentence matched to the page; insurance described as "in
    the amount required by rule" (no dollar amount); CE two-hour minimum cited as 158:70-9-5(b)(2), a provider
    requirement. Fees and insurance amount left out. Lead noted, not published (state rule, not a CFR part): CIB posted
    proposed 2027 amendments to OAC 158:70 (fees under SB1732, references and definitions; hours, exam, insurance, term
    and CE unchanged).
  - `aws-certified-resistance-welding-technician-crwt-eligibility-exam-recertification` (explainer, Welding
    certification; aws.org CRWT page, AWS's own program; post says AWS is a private body). Fixes: period moved out of a
    link-label quote; "Certification Application Portal" name kept only for recertification. Fees, the exam user guide
    and reference books left out.
- Topic choice: the four topics at 26 explainers with no post today (Electrician, Plumbing and Home inspector licensing,
  Welding certification); new states Wyoming, New Mexico and Oklahoma, and AWS CRWT (not covered before). eCFR angles
  for these topics (1926 Subpart J and K, 40 CFR 143, 745 Subpart F) are already covered by the OSHA, water-operator and
  home-inspector study guides. Wastewater operator, EPA 609, FAA Part 107, Forklift operator, EPA 608 and Solar PV
  skipped for the reasons in earlier runs.
- Rule changes: none. Federal Register API search (RULE and PRORULE, published 2026-12-08 or later; the Dec 8 issue was
  indexed) for every CFR part in docs/daily-news.md plus 40 CFR 143 returned nothing. Sanity check (40 CFR 84 from
  2026-05-01) returned the two May 26, 2026 HFC documents.
- Build: `npm ci` needed; `npm run check` and `npm run format:check` passed. Two cards were re-made with shorter
  titles after the first versions ran into the source box.
- Unreachable from the shell: wsfm.wyo.gov, *.mt.gov, srca.nm.gov, rld.nm.gov, oklahoma.gov and aws.org (read with
  WebFetch, which returns short quotes, so long passages were confirmed phrase by phrase). Not read: Montana MCA/ARM,
  Wyoming rules PDFs (Google Drive links), CID FAQ (WebFetch permission timed out). eCFR and the Federal Register API
  were reachable.
