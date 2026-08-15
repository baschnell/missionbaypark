import type { ContentMeta, ContentSection, HeadlineStat } from "./types";

export const headlineStats: HeadlineStat[] = [
  { label: "Mission Bay FY27 proposed cut", value: "−14.5 FTE", note: "Nearly 2× last year's proposal" },
  { label: "Front-line share of cut", value: "100%", note: "Of Mission Bay's FY27 cut hits front-line workers — zero managers" },
  { label: "Admin Services growth", value: "+3.48 FTE", note: "Admin Services growing in FY27 while every operating division is cut" },
  { label: "Department-wide spending", value: "+$4.7M", note: "Department-wide spending UP in FY27 even as front-line FTE falls" },
  { label: "Restrooms in draft package", value: "25", note: "13 Mission Bay + 5 Shoreline + 7 Fiesta Island portables (draft proposal)" },
];

export const meta: ContentMeta = {
  title: "Three-Year Budget Trajectory: Proposed vs. Adopted",
  subtitle: "Three Years of Pressure. Time to Step Up.",
  date: "May 6, 2026",
  historicalNote: "This report was published May 6, 2026 ahead of the FY2027 adoption vote. Verified afterward: June 9 Council unanimously adopted FY2027 without restoring Mission Bay restroom cuts (official Parks lines: close 13 Mission Bay restrooms −5.68 GMW2 / −$546,996; reduce 7 Fiesta Island portables −$17,640); Gloria signed June 10; FY27 began July 1; early July closures followed; Aug 12–14 temporary reopen of the 13 named Mission Bay facilities funded $200k only through Dec. 31, 2026 (Fiesta Island portables not restored). This page preserves the original proposed-budget analysis; see Progress for the dated outcome log.",
};

export const sections: ContentSection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    bodyHtml: `<p>San Diego is navigating a structural budget deficit that is forcing real tradeoffs across every department, including public safety. Mission Bay's day-to-day operations had appeared in three straight cycles of proposed reductions. This report compares Proposed and Adopted budgets across FY2025, FY2026, and FY2027 — and made the case that civic partnership, not blame, is what closes the gap.</p>
<p><em>Archival note: At publication, the FY2027 draft proposed −14.5 FTE and 25 restrooms affected (13 Mission Bay + 5 Shoreline + 7 Fiesta Island portables). Council unanimously adopted FY2027 on June 9, 2026 without restoring Mission Bay restroom cuts (official Parks lines: −5.68 GMW2 / −$546,996 for 13 Mission Bay restrooms; −$17,640 for 7 Fiesta Island portables). Gloria signed June 10; FY27 began July 1; early July closures followed. Aug 12–14: temporary reopen of the 13 named Mission Bay facilities funded $200k only through Dec. 31, 2026; Fiesta Island portables not restored. See the Progress log for named facilities and funding split.</em></p>`,
  },
  {
    id: "headline-finding",
    heading: "The headline finding",
    bodyHtml: `<p>Mission Bay's FY2027 Proposed Budget reduced 14.5 front-line positions and affected 25 restrooms across the bay system — nearly double the reduction proposed the prior year, which Council had restored at adoption. The City was operating under genuine fiscal pressure. The Conservancy had launched to bring partnership capacity to the gap that pressure created.</p>`,
  },
  {
    id: "iba-cross-reference",
    heading: "Both analyses, same conclusions",
    bodyHtml: `<p><strong>Independently Confirmed · IBA Report, April 29, 2026</strong></p>
<p>The Conservancy's analysis and the City's own independent budget analyst documented the same numbers and the same structural pattern.</p>
<p>The Office of the Independent Budget Analyst (IBA) released its FY2027 budget review on April 29, 2026. Two independent analyses, one day apart, reached the same conclusions about Mission Bay — and the IBA added equity, capital-fund, and Charter-mechanism context that the Conservancy report did not otherwise have.</p>
<table>
<caption>Cross-Reference · Conservancy Report ↔ IBA Report (Apr 29, 2026)</caption>
<thead>
<tr><th>Finding</th><th>This report</th><th>IBA confirmation</th></tr>
</thead>
<tbody>
<tr><td>Division-level FTE cut</td><td>113.60 → 99.10 (−14.50 FTE)</td><td>113.60 FY26 Adopted → 99.10 FY27 Proposed — the single largest divisional cut in the entire Parks &amp; Recreation General Fund proposal</td></tr>
<tr><td>13 Mission Bay restrooms closed</td><td>−5.68 FTE / −$547,357</td><td>5.68 FTE / $547k — IBA p. 239/235 (13 of 28 Mission Bay restrooms; nearly half)</td></tr>
<tr><td>5 Shoreline Beach restrooms closed</td><td>−1.82 FTE / −$155,859</td><td>1.82 FTE / $156k — all five Shoreline Beach restrooms (except partial at Children's Pool)</td></tr>
<tr><td>7 Fiesta Island portables eliminated</td><td>−$17,640 (non-personnel)</td><td>7 of 14 portable restrooms removed — half the Fiesta Island portable inventory</td></tr>
<tr><td>25-restroom total</td><td>13 + 5 + 7 = 25</td><td>Aligns precisely — Mission Bay + Shoreline Beach + Fiesta Island</td></tr>
<tr><td>100% front-line</td><td>Every Mission Bay position cut is field staff; zero managers</td><td>IBA confirms: Grounds Maintenance Worker 2, Beach Maintenance Team (6.00 FTE), Carpenter (1.00 FTE) — no admin or analyst grades</td></tr>
<tr><td>Department-wide direction</td><td>−94 FTE with +$4.7M spending</td><td>−93.68 FTE with +$4.68M — Administrative Services growing +3.48 FTE while operations shrink</td></tr>
<tr><td>Ratchet pattern (2 cycles)</td><td>FY26 7.5 FTE proposed → FY27 14.5 FTE proposed</td><td>IBA notes this is the second consecutive year a similar restroom mitigation package was proposed; FY26's 7.5 FTE version was restored by Council, FY27's is nearly double and hits Mission Bay harder</td></tr>
</tbody>
</table>
<h3>What the IBA adds beyond the figures</h3>
<p>Three IBA findings are not in the Conservancy report and bear directly on Mission Bay's operational and capital reality:</p>
<ul>
<li><strong>Race &amp; Equity flag.</strong> The City's Division of Race &amp; Equity flags disproportionate impacts on certain communities and park users from the proposed reductions. The cuts do not fall evenly across San Diegans — and that finding comes from the City itself, not from advocates.</li>
<li><strong>Mission Bay Park Improvement Fund (MBIF) capital pressure.</strong> The IBA projects a significant revenue drop (~$13.2M+ in some tables) tied to lower-than-expected rents and concessions, plus the $20M General Fund threshold under City Charter §55.2. Capital reinvestment capacity is being squeezed alongside the operating budget.</li>
<li><strong>Charter §55.2 revenue split documented.</strong> ~$41.4M in Mission Bay rents and concessions budgeted; ~$21.4M above the $20M threshold flows 65% to MBIF / 35% to the Regional Parks Improvement Fund — the underlying Charter mechanism that makes Mission Bay's revenue performance a citywide capital question.</li>
</ul>
<p><em>Archival note: At publication, Council had not yet voted on FY2027. The IBA documented alternatives Council could adopt before June 9, 2026. Council adopted the budget on June 9 with Mission Bay closures largely intact (Shoreline restroom staffing restored in the May Revise).</em></p>`,
  },
  {
    id: "scale-figures",
    heading: "What $19.24M needs to cover",
    bodyHtml: `<p>The "why parks instead of public safety, libraries, or anything else" question deserves a direct answer. Mission Bay's General Fund operating budget has to cover a 4,235-acre park visited by tens of millions of San Diegans and out-of-town guests every year. Here is what that scale looks like in unit terms, calculated from publicly available figures.</p>
<ul>
<li><strong>$9,162</strong> — FY27 General Fund operating $ per acre of Mission Bay park land (~2,100 acres)</li>
<li><strong>$1.28</strong> — Operating $ per visitor, against the commonly cited 15M+ annual visitor estimate</li>
<li><strong>$52,712</strong> — Daily operating cost to run all of Mission Bay &amp; Shoreline Beaches — for 100,000+ peak-day visitors</li>
<li><strong>&lt; 1%</strong> — Mission Bay's $19.24M as a share of the City of San Diego's ~$2B+ FY27 General Fund</li>
</ul>
<p>A note on peer comparisons. The comparisons readers will reasonably want to draw — against police and fire overtime, library hours, infrastructure backlog, or other line items — require their own peer-budget analysis, which this report doesn't attempt. The numbers above are the Conservancy's own scale figures; we are happy to support a peer-line-item review on request. Visitor figures are commonly cited estimates and have not been independently audited; the per-visitor metric is therefore an order-of-magnitude indication, not a precise unit cost.</p>`,
  },
  {
    id: "year-over-year-pressure",
    heading: "How year-over-year pressure compounds",
    bodyHtml: `<p>The same restroom maintenance staff had appeared in proposed reductions two cycles in a row — a pattern the IBA's April 29, 2026 review independently confirmed. That is not an indictment of City staff or leadership — it reflects how a constrained General Fund pushes the same operationally vulnerable line items back to the surface each cycle. Even when Council restores positions at adoption, the cumulative pressure builds.</p>
<h3>How the pattern compounds</h3>
<p>Every spring, the City develops a draft budget that has to balance public safety, libraries, recreation, parks, and infrastructure inside a finite General Fund. When the structural deficit is large, day-to-day park operations are among the items that show up as candidates for reduction. Public input and Council action soften many of those proposals at adoption. But the pressure doesn't disappear — it returns the following spring, often deeper. The pattern below is documented across three Park &amp; Recreation Board presentations.</p>
<ul>
<li><strong>FY26</strong> — April 2025 — Proposed: 7.50 FTE reduction to Mission Bay &amp; Shoreline restroom staffing (3.50 GMW1 Hourly + 4.00 GMW2). Same line item also reduced Balboa Park by 5.50 FTE. June 2025 — Adopted: Council restored the positions. Mission Bay FTE actually grew by 1.0 (113.60 vs. 112.60 baseline). Public input worked.</li>
<li><strong>FY27</strong> — April 2026 — Proposed: 14.50 FTE reduction to Mission Bay — nearly double last year. Restroom-specific reductions return at the same level (5.68 + 1.82 = 7.50 FTE), now joined by the 6.00 FTE Beach Maintenance Team and the 1.00 FTE Mission Bay &amp; Shoreline Carpenter. Plus 7 Fiesta Island portables. At publication, the adoption decision was pending.</li>
<li><strong>FY28</strong> — April 2027 — Forecast: Every FTE not restored in FY27 lowers the FY28 starting line. The next cycle begins on whatever Council adopts. That is precisely why civic partnership matters — helping the City protect operations is much cheaper than reversing the trajectory later.</li>
</ul>
<p><em>Archival update: Council adopted FY2027 on June 9, 2026. The adopted package retained Mission Bay restroom closures (13 of 28), Beach Maintenance Team and Carpenter reductions, and seven Fiesta Island portable eliminations, while the May Revise restored Shoreline Parks restroom staffing.</em></p>`,
  },
  {
    id: "proposed-vs-adopted",
    heading: "Mission Bay & Shoreline Beaches — Proposed vs. Adopted",
    bodyHtml: `<p>The division was carved out as its own line in FY2025 with 112.60 FTE and a $17.5M operating budget. Below is what was proposed in each April Board presentation, and what was adopted by Council in June.</p>
<table>
<caption>General Fund · Mission Bay Park &amp; Shoreline Beaches</caption>
<thead>
<tr><th>Cycle</th><th>Stage</th><th>FTE</th><th>Operating $</th><th>Year-over-year</th></tr>
</thead>
<tbody>
<tr><td>FY25</td><td>Proposed (Apr 2024)</td><td>112.60</td><td>$17,817,106</td><td>Division created</td></tr>
<tr><td>FY25</td><td>Adopted</td><td>112.60</td><td>$17,479,908</td><td>Baseline established</td></tr>
<tr><td>FY26</td><td>Proposed (Apr 2025)</td><td>105.10</td><td>$17,962,840</td><td>−7.50 FTE (restrooms targeted)</td></tr>
<tr><td>FY26</td><td>Adopted</td><td>113.60</td><td>$18,817,401</td><td>Cut reversed + 1.0 FTE added</td></tr>
<tr><td>FY27</td><td>Proposed (Apr 2026)</td><td>99.10</td><td>$19,241,793</td><td>−14.50 FTE (~2× FY26 ask)</td></tr>
<tr><td>FY27</td><td>Adopted (Jun 9, 2026)</td><td colspan="2">See note</td><td>Council unanimously adopted FY2027; Mission Bay restroom cuts not restored. Official Parks lines: −5.68 GMW2 / −$546,996 (13 Mission Bay restrooms) and −$17,640 (7 Fiesta Island portables). Gloria signed June 10. Exact division-wide adopted FTE totals are not re-sourced here. Aug 12–14: temporary reopen of the 13 named Mission Bay facilities ($200k through Dec. 31 only); Fiesta Island portables not included.</td></tr>
</tbody>
</table>
<p><em>Sources: prbr20240418a-item202 (FY25 deck), prbr20250417a-item205 (FY26 deck), April 16, 2026 P&amp;R Board deck (FY27 proposed). FY27 adopted FTE reflects 113.60 − 5.68 (Mission Bay restrooms) − 6.00 (Beach Maintenance Team) − 1.00 (Carpenter), with 1.82 Shoreline restroom FTE restored per May Revise. Operating $ is proposed plus Shoreline restoration ($155,859). City Summary of FY2027 Budget Changes (June 2026) documents adopted Mission Bay reductions.</em></p>
<h3>Mission Bay's FY27 proposed cut, line by line</h3>
<p>Every position eliminated in the FY27 Mission Bay reduction was field staff — people who clean, repair, or maintain something the public touches. Zero were managerial.</p>
<table>
<caption>FY27 Draft · Mission Bay Reductions (proposed April 2026)</caption>
<thead>
<tr><th>Reduction</th><th>FTE</th><th>$</th><th>Visible impact</th></tr>
</thead>
<tbody>
<tr><td>Mission Bay restrooms (GMW2)</td><td>−5.68</td><td>−$547,357</td><td>13 restrooms closed seasonally</td></tr>
<tr><td>Beach Maintenance Team</td><td>−6.00</td><td>−$687,369</td><td>All SD beach &amp; shoreline maintenance</td></tr>
<tr><td>Shoreline Parks restrooms (GMW2)</td><td>−1.82</td><td>−$155,859</td><td>5 restrooms closed in winter (restored in May Revise / not in final adopted package)</td></tr>
<tr><td>Mission Bay &amp; Shoreline Carpenter</td><td>−1.00</td><td>−$135,800</td><td>All asset repair across the bay</td></tr>
<tr><td>Fiesta Island portables (non-personnel)</td><td>0.00</td><td>−$17,640</td><td>7 portable restrooms eliminated</td></tr>
<tr><td><strong>Total Mission Bay impact (draft)</strong></td><td><strong>−14.50</strong></td><td><strong>−$1,544,025</strong></td><td>25 restrooms in draft package; 100% front-line</td></tr>
<tr><td><strong>Verified adopted outcomes</strong></td><td colspan="2">See note</td><td>13 Mission Bay restrooms closed (July 2026) then announced for reopening (from Aug 14, 2026); 7 Fiesta Island portables in the cut package; Shoreline Parks restrooms restored in May Revise. Exact net FTE not independently re-sourced here.</td></tr>
</tbody>
</table>`,
  },
  {
    id: "department-wide-trajectory",
    heading: "Department-wide trajectory",
    bodyHtml: `<p>The Parks &amp; Recreation Department's overall direction has shifted year to year — but Mission Bay has absorbed an outsized and growing share of the cuts in each cycle.</p>
<table>
<caption>General Fund · Parks &amp; Recreation Department Total</caption>
<thead>
<tr><th>Cycle</th><th>Stage</th><th>FTE</th><th>Operating $</th><th>Net direction</th></tr>
</thead>
<tbody>
<tr><td>FY25</td><td>Proposed</td><td>1,105.48</td><td>$188.48M</td><td>+45 FTE / +$10.2M</td></tr>
<tr><td>FY25</td><td>Adopted</td><td>1,120.56</td><td>$184.24M</td><td>Council added 15 FTE beyond proposal</td></tr>
<tr><td>FY26</td><td>Proposed</td><td>975.57</td><td>$178.69M</td><td>−145 FTE / −$5.9M</td></tr>
<tr><td>FY26</td><td>Adopted</td><td>1,039.77</td><td>$188.75M</td><td>Council restored 64 FTE</td></tr>
<tr><td>FY27</td><td>Proposed</td><td>946.09</td><td>$193.43M</td><td>−94 FTE with +$4.7M</td></tr>
<tr><td>FY27</td><td>Adopted (Jun 9, 2026)</td><td colspan="2">See note</td><td>Council unanimously adopted FY2027 on June 9, 2026. Department-wide adopted FTE totals are not independently re-sourced here. Verified: Mission Bay restroom closures were included; some library and recreation-center hours were restored elsewhere in the budget debate.</td></tr>
</tbody>
</table>
<h3>Mission Bay's share of the citywide cut is growing</h3>
<ul>
<li><strong>5.2%</strong> — FY26 Mission Bay share of dept-wide FTE cut</li>
<li><strong>15.5%</strong> — FY27 Mission Bay share — tripled in one year</li>
<li><strong>19.5%</strong> — Two-year cumulative cut to Mission Bay if both drafts had been adopted</li>
</ul>`,
  },
  {
    id: "where-dollars-go",
    heading: "Where the dollars are going",
    bodyHtml: `<p>Department-wide spending was going UP $4.7 million in FY27 even as 94 front-line positions were reduced in the draft proposal. That isn't a contradiction — it's how municipal budgets work under fiscal pressure: rising mandatory costs (salary &amp; benefit adjustments, retiree healthcare, utilities, insurance) consume the available dollars, and the place that gets squeezed is discretionary front-line capacity. Understanding this helps explain why even good-faith budget management produces the operational gap the Conservancy sought to help fill.</p>
<p>A note on administrative growth. Administrative capacity has grown alongside the department's expanding portfolio — new facilities, contracting, compliance, and reporting requirements that legitimately need staffing. The point of this report is not that admin growth is illegitimate, but that the ratio of overhead to field staff is shifting in a direction that affects daily park service.</p>
<table>
<caption>Administrative Services Division · Three-year FTE trajectory</caption>
<thead>
<tr><th>Cycle</th><th>Stage</th><th>Admin FTE</th><th>Δ from prior adoption</th></tr>
</thead>
<tbody>
<tr><td>FY24</td><td>Adopted (baseline)</td><td>33.75</td><td>—</td></tr>
<tr><td>FY25</td><td>Proposed</td><td>41.81</td><td>+8.06</td></tr>
<tr><td>FY25</td><td>Adopted</td><td>39.81</td><td>+6.06</td></tr>
<tr><td>FY26</td><td>Proposed</td><td>36.77</td><td>−3.04</td></tr>
<tr><td>FY26</td><td>Adopted</td><td>36.77</td><td>−3.04</td></tr>
<tr><td>FY27</td><td>Proposed</td><td>40.25</td><td>+3.48</td></tr>
</tbody>
</table>
<p>Administrative Services net change FY24 → FY27 (proposed): +6.50 FTE. Reflects the centralized work required to run a department under increasing fiscal complexity.</p>
<h3>Where the $4.7M department-wide increase is going (FY27 General Fund)</h3>
<p>Pulled directly from the FY27 Significant Budget Adjustments slides — mostly mandatory or contractual:</p>
<ul>
<li>+$7.09M Salary &amp; Benefit Adjustments (negotiated raises, retirement contributions, retiree healthcare)</li>
<li>+$6.64M Non-Discretionary Adjustment (utilities, insurance, rent)</li>
<li>+$649K Mandatory General Benefit Contribution (state-mandated MAD funding)</li>
<li>+$633K Animal Services contract restoration</li>
<li>+$1.29M Tram Services restructure</li>
<li>+$1.55M 13 new Grounds Maintenance Worker 2 positions for new facilities opening elsewhere in the city</li>
</ul>
<p>Most of this dollar growth is non-discretionary — the City has limited room to redirect it. Of the discretionary share, the City is appropriately staffing newly-opening parks across San Diego. The result is that Mission Bay's existing operations don't gain the new resources, even as the dept's total budget grows. That gap is where the Conservancy comes in.</p>`,
  },
  {
    id: "risk-register",
    heading: "Risk register & service-level impact",
    bodyHtml: `<p><strong>The service-level impact is real and structural — and that is exactly the kind of gap a conservancy is built to help close.</strong></p>
<p>Eliminated FTE positions are not "paused." Closed restrooms are not "seasonal" in any conventional sense — they are unstaffed because the funded staff no longer exists. Within a constrained General Fund, Mission Bay's day-to-day operations are competing with public safety, libraries, recreation, and new facility openings elsewhere in the city. That competition is structural, and it isn't anyone's moral failing. The pattern below is what the math compounds into without civic capacity coming in alongside it.</p>
<table>
<caption>FY27 Operational Risk Register · Mission Bay &amp; Shoreline (draft proposal)</caption>
<thead>
<tr><th>Risk</th><th>Impact on the park</th><th>Severity</th></tr>
</thead>
<tbody>
<tr><td>Cumulative 13.5 FTE loss (net FY25 baseline → FY27 proposed)</td><td>Reduced daily maintenance, slower response to issues, lower cleanliness standards across the entire bay system. Permanent loss of institutional knowledge.</td><td>High</td></tr>
<tr><td>25 restrooms affected (13 + 5 + 7 closures or eliminations in draft)</td><td>Reduced visitor experience, potential public health concerns, increased complaints, longer lines at remaining facilities, accelerated wear on whatever stays open.</td><td>High</td></tr>
<tr><td>Budget increases consumed by mandatory costs</td><td>Salary &amp; benefit adjustments, retiree healthcare, utilities, insurance, and rent absorb the +$4.7M dept-wide growth. Less and less money is available for actual park operations year after year.</td><td>High</td></tr>
<tr><td>No dedicated Mission Bay operations funding source</td><td>Day-to-day operations rely entirely on the General Fund, with creative use of the Mission Bay Park Improvement (capital) Fund to plug gaps. Vulnerable to every citywide budget cycle. No structural insulation.</td><td>Medium-High</td></tr>
<tr><td>New facilities opening elsewhere in the city</td><td>FY27 adds 13 Grounds Maintenance Worker 2 positions at new parks across San Diego. Resources stretched thinner as the city expands acreage without proportional staffing increases — and Mission Bay loses share.</td><td>Medium</td></tr>
</tbody>
</table>
<h3>The 25-restroom cascade (draft proposal)</h3>
<p>Closing or eliminating 25 restrooms in one of the most heavily visited public parks in California is not a "cleanliness adjustment." It cascades through the visitor experience, the leasehold businesses that depend on park traffic, and the maintenance staff still on the job:</p>
<ul>
<li>Significantly reduces visitor comfort and convenience — especially for families, children, and elderly visitors who can't simply "wait until later" or walk further.</li>
<li>Increases pressure on the remaining open restrooms: longer lines, faster wear-and-tear, more stress on neighboring businesses and leaseholds whose customers default to them when the City facilities are locked.</li>
<li>Drives more complaints, negative reviews, and potential public health concerns — all of which land on the Conservancy, the leaseholders, and the Council members fielding the calls.</li>
<li>Further strains the already-reduced maintenance staff. The remaining 5.68 FTE in the Mission Bay restroom pool is not enough to maintain the surviving facilities at current cleanliness standards — the workload doesn't disappear when the doors lock; it relocates and concentrates.</li>
</ul>
<p><em>Archival update: Council adopted closures affecting 13 Mission Bay restrooms and seven Fiesta Island portables. Those Mission Bay restrooms closed in July 2026 and were announced for reopening from August 14, 2026 through the remainder of the fiscal year.</em></p>`,
  },
  {
    id: "why-fy27-matters",
    heading: "Why FY27 matters more than the last two combined",
    bodyHtml: `<p><strong>If the pattern compounds, Mission Bay loses ground every year — and the City loses a partner.</strong></p>
<p>FY26 saw the proposed cut restored at adoption. FY27 came in twice as large. If FY27 partially adopts the proposed reductions, the FY28 starting line opens lower — and the same dynamic begins again on a smaller base. The City is doing its job inside a real fiscal squeeze. Mission Bay's job — and the Conservancy's job — is to make sure civic capacity shows up to keep the park functional through the squeeze.</p>
<h3>What partnership looks like in FY27</h3>
<p>Mission Bay's adopted FTE could return to the FY26 baseline (113.60), with the City and Conservancy publishing a shared service-level standard tied to the 1994 Master Plan ahead of the next budget cycle. The Conservancy fields volunteer crews to relieve pressure on the staff that remains. Founding donors fund adopt-a-restroom and adopt-a-cleanup partnerships. We work alongside Parks &amp; Recreation, not in opposition to it.</p>
<h3>What we were trying to avoid</h3>
<p>The avoidable outcome isn't political — it's operational: 25 restrooms locked for visitors with no civic capacity ready to step in, the Carpenter and Beach Maintenance Team not backed by adopt-an-asset partnerships, the FY28 baseline opening lower with a fresh round of pressure on top. None of that is what anyone — the City, the Conservancy, the public — wants for Mission Bay. The point of launching in spring 2026 was to build the partnership before the gap widened.</p>
<h3>The Conservancy's role</h3>
<p>The Mission Bay Park Conservancy launched in 2026 because the FY2027 budget window was open and because the City needs partners. Through May and into June 2026, public input on the budget mattered. Beyond that, the Conservancy fields volunteer crews, funds adopt-a-restroom partnerships, and builds the endowment that supplements (never replaces) City resources for day-to-day operations.</p>
<p><em>Archival note: Council adopted the FY2027 budget on June 9, 2026. Mission Bay restroom closures took effect in July 2026; the City later announced reopening of those Mission Bay restrooms from August 14, 2026 pending further budget review.</em></p>`,
  },
  {
    id: "sources",
    heading: "Sources & methodology",
    bodyHtml: `<ol>
<li>City of San Diego, Parks &amp; Recreation Department. Fiscal Year 2025 Proposed Operating Budget — Parks &amp; Recreation Board Presentation, Item #202, April 18, 2024 (prbr20240418a-item202).</li>
<li>City of San Diego, Parks &amp; Recreation Department. Fiscal Year 2026 Draft Budget — Parks &amp; Recreation Board Presentation, Item #205, April 17, 2025 (prbr20250417a-item205).</li>
<li>City of San Diego, Parks &amp; Recreation Department. Fiscal Year 2027 Draft Budget — Parks &amp; Recreation Board Presentation, April 16, 2026.</li>
<li>City of San Diego, Office of the Independent Budget Analyst (IBA). FY2027 Proposed Budget Review — published April 29, 2026. Cross-references to Mission Bay restroom mitigation appear at p. 239/235; the citywide restroom mitigation package and Race &amp; Equity Division equity analysis are documented in the same report.</li>
<li>City of San Diego. Summary of Fiscal Year 2027 Budget Changes for Parks and Recreation by Fund (June 2026) — adopted budget adjustments.</li>
<li>FY26 Adopted figures sourced from the FY27 deck's "FY 2026 Adopted" baseline column (the Department's own reconciliation of what Council actually approved versus what was proposed).</li>
<li>"Front-line" classification based on position titles in the proposed reductions: Grounds Maintenance Worker (1, 2, 3), Custodian, Carpenter, Equipment Operator/Technician, Park Ranger, Tree Maintenance, Beach Maintenance — all are field-classified roles, not management or analyst grades.</li>
<li>Mission Bay restroom counts: 13 Mission Bay seasonal closures + 5 Shoreline Parks winter closures + 7 Fiesta Island portables eliminated = 25 in the April 2026 draft package, drawn directly from FY27 deck reduction line items.</li>
</ol>
<p>For source PDFs or additional briefings, contact <a href="mailto:press@missionbaypark.org">press@missionbaypark.org</a>.</p>`,
  },
];
