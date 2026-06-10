require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Demo mode: no API key needed ─────────────────────────────────────────────
const DEMO_MODE = !process.env.ANTHROPIC_API_KEY;
if (DEMO_MODE) console.log('⚠️  No API key found — running in DEMO MODE');

const DEMO_ANALYZE = {
  tenant: {
    rights: {
      summary: "You have a strong legal right to recover your security deposit. Your landlord is obligated to return it within 30 days of vacating unless he can prove actual damage to the property. Withholding it for 8 months without cause is illegal and actionable under multiple statutes.",
      laws: [
        { act: "Transfer of Property Act, 1882", section: "Section 106", relevance: "Governs tenancy termination and obligations of landlord upon vacation of premises" },
        { act: "Consumer Protection Act, 2019", section: "Section 2(11) & Section 35", relevance: "Landlord's refusal to refund constitutes a deficiency in service; you can file in Consumer Forum" },
        { act: "Indian Contract Act, 1872", section: "Section 74", relevance: "Unlawful withholding of deposit is a breach of contract — you are entitled to the deposit plus interest" },
        { act: "Delhi Rent Control Act / State Rent Act", section: "Section 21 (state-specific)", relevance: "State rent control laws protect tenants from arbitrary withholding of deposits" }
      ],
      severity: "high",
      timeLimit: "3 years from date of vacating (Limitation Act, 1963 — Section 3 read with Article 52)"
    },
    legalNotice: {
      subject: "RE: Unlawful Withholding of Security Deposit of ₹50,000 — Legal Notice",
      body: `[SENDER NAME]
[SENDER ADDRESS]
[City, PIN]
[Date]

To,
[RECIPIENT NAME] (Landlord)
[RECIPIENT ADDRESS]

LEGAL NOTICE

Through this notice, I [SENDER NAME], having been a tenant at your property located at [PROPERTY ADDRESS] from [START DATE] to [END DATE], hereby call upon you to return my security deposit of ₹50,000 (Rupees Fifty Thousand Only), which you have unlawfully withheld for the past 8 months.

FACTS:
1. That I paid a security deposit of ₹50,000 at the commencement of tenancy as per our rental agreement dated [DATE].
2. That I vacated the premises on [VACATION DATE] in good and habitable condition, as can be verified by witnesses and photographic evidence.
3. That despite repeated requests — verbal and written — you have failed to refund the said amount.
4. That you have provided no valid reason, documentation of damages, or receipts to justify the withholding.

LEGAL BASIS:
Your conduct constitutes:
- Breach of contract under Section 74, Indian Contract Act, 1872
- Deficiency in service under Section 2(11), Consumer Protection Act, 2019
- Violation of tenancy obligations under the Transfer of Property Act, 1882

DEMAND:
You are hereby called upon to pay ₹50,000 along with interest @ 18% per annum from the date of vacating, within 15 (fifteen) days of receiving this notice.

Failing which, I shall be constrained to initiate legal proceedings before the District Consumer Disputes Redressal Commission / Civil Court without any further notice, at your risk, cost, and consequence.

Yours truly,
[SENDER NAME]
[Contact Number]
[Email Address]`,
      sendVia: "Send via Speed Post / Registered Post with acknowledgement due (AD) AND WhatsApp + email. Keep all receipts — these are evidence."
    },
    actionPlan: {
      steps: [
        { step: 1, action: "Send this Legal Notice", detail: "Print on plain paper, sign it, send via Registered Post AD to landlord's address. Keep the postal receipt and delivery confirmation.", timeline: "Today", cost: "₹30–50 (postage)" },
        { step: 2, action: "Wait 15 days for response", detail: "If landlord pays — you're done. If no response or refusal, proceed to Step 3.", timeline: "15 days", cost: "Free" },
        { step: 3, action: "File complaint in District Consumer Forum", detail: "File under Consumer Protection Act 2019. Bring: rental agreement, payment proof, notice copy, postal receipt, any WhatsApp messages.", timeline: "Day 16", cost: "₹200 filing fee" },
        { step: 4, action: "First hearing", detail: "Consumer Forums are fast — first hearing typically within 30–45 days. No lawyer required for cases under ₹50 lakh.", timeline: "30–45 days after filing", cost: "Free (self-represent)" },
        { step: 5, action: "Forum orders landlord to pay", detail: "If you win (very high chance), court can award deposit + interest + compensation for harassment + legal costs.", timeline: "2–4 months total", cost: "Free" }
      ],
      totalTimeline: "2–4 months for full resolution",
      successRate: "~85% — deposit recovery cases have very high success rate in Consumer Forums"
    }
  },
  consumer: {
    rights: {
      summary: "Under the Consumer Protection Act 2019, you are entitled to a replacement, repair, or full refund for a defective product. The company's refusal is a clear deficiency of service. You can file directly in the Consumer Forum without a lawyer and claim compensation for harassment on top of the refund.",
      laws: [
        { act: "Consumer Protection Act, 2019", section: "Section 2(34) & Section 35", relevance: "Defines 'product liability' and gives you the right to file a complaint for defective goods" },
        { act: "Consumer Protection Act, 2019", section: "Section 2(11)", relevance: "Company's refusal to replace/refund is a 'deficiency in service' — actionable in Consumer Forum" },
        { act: "Sale of Goods Act, 1930", section: "Section 16", relevance: "Goods must be of merchantable quality — a product broken on day 3 clearly fails this standard" },
        { act: "Consumer Protection Act, 2019", section: "Section 39(1)(d)", relevance: "Forum can award compensation for mental agony and harassment caused by the company" }
      ],
      severity: "medium",
      timeLimit: "2 years from the date of purchase or date of cause of action (Section 69, CPA 2019)"
    },
    legalNotice: {
      subject: "RE: Defective Product / Refusal to Refund — Legal Notice under Consumer Protection Act 2019",
      body: `[SENDER NAME]
[SENDER ADDRESS]
[Date]

To,
The Manager / Grievance Officer
[COMPANY NAME]
[COMPANY ADDRESS]

LEGAL NOTICE

I [SENDER NAME] purchased [PRODUCT NAME] (Model: [MODEL], Invoice No: [INVOICE]) from your store/website on [DATE] for ₹35,000. The product developed a defect within 3 days of purchase.

FACTS:
1. Product purchased on [DATE] for ₹35,000 via [payment mode].
2. Defect manifested on [DEFECT DATE] — [describe defect clearly].
3. Complaint registered with your customer care on [DATE] — Reference No: [REF NO].
4. Despite multiple follow-ups, you have refused to replace or refund the product.

LEGAL BASIS:
Your product is defective under Section 2(34), Consumer Protection Act 2019.
Your refusal constitutes deficiency in service under Section 2(11), CPA 2019.
The product fails merchantability standards under Section 16, Sale of Goods Act 1930.

DEMAND:
Pay ₹35,000 (full refund) OR provide a brand-new replacement unit within 15 days.
Failing which, I will file a complaint before the District Consumer Forum and seek:
- Full refund of ₹35,000
- Compensation of ₹25,000 for harassment and mental agony
- Legal costs

[SENDER NAME]
[Contact Details]`,
      sendVia: "Send via Registered Post AD to company's registered office address AND email to their official grievance email. Screenshot all emails."
    },
    actionPlan: {
      steps: [
        { step: 1, action: "Send legal notice to company", detail: "Send to their registered office address (find on MCA21 portal: mcav3.mca.gov.in). Also email their grievance officer.", timeline: "Today", cost: "₹50 (postage)" },
        { step: 2, action: "File INGRAM complaint (online)", detail: "Go to consumerhelpline.gov.in — file online complaint. Companies often resolve within 15 days to avoid forum proceedings.", timeline: "Same day", cost: "Free" },
        { step: 3, action: "File in District Consumer Forum if unresolved", detail: "Bring: invoice, defect photos/video, all correspondence, notice copy. Claims up to ₹50 lakh go to District Forum.", timeline: "Day 16 onwards", cost: "₹200 filing fee" },
        { step: 4, action: "Attend hearing", detail: "You can represent yourself. Bring all evidence. Forum typically rules within 90 days.", timeline: "45–90 days", cost: "Free" }
      ],
      totalTimeline: "1–3 months",
      successRate: "~80% for clear defective product cases with invoice + documentation"
    }
  },
  rti: {
    rights: {
      summary: "Every Indian citizen has a fundamental right to information under the RTI Act 2005. A Public Information Officer (PIO) must respond within 30 days of receiving your RTI application. Non-response after 3 months is a serious violation and you can file a second appeal directly with the Central/State Information Commission.",
      laws: [
        { act: "Right to Information Act, 2005", section: "Section 7(1)", relevance: "PIO must furnish information within 30 days of receiving the RTI application" },
        { act: "Right to Information Act, 2005", section: "Section 19(3)", relevance: "You can file a second appeal to the Information Commission if first appeal is also ignored" },
        { act: "Right to Information Act, 2005", section: "Section 20", relevance: "PIO can be penalised ₹250/day (max ₹25,000) for delay + disciplinary action" },
        { act: "Constitution of India", section: "Article 19(1)(a)", relevance: "Right to information flows from the fundamental right to freedom of speech and expression" }
      ],
      severity: "medium",
      timeLimit: "File second appeal within 90 days of the date when first appeal response was due"
    },
    legalNotice: {
      subject: "RE: Non-Response to RTI Application — Second Appeal / Complaint",
      body: `To,
The [Central/State] Information Commissioner
[Commission Address]

SECOND APPEAL UNDER SECTION 19(3) OF THE RTI ACT, 2005

Appellant: [YOUR NAME], [YOUR ADDRESS]
Respondent: Public Information Officer, [DEPARTMENT NAME], [OFFICE ADDRESS]

FACTS:
1. RTI Application filed on [DATE] via [online/postal] with receipt no. [NUMBER].
2. Application fee of ₹10 paid via [Indian Postal Order/Online].
3. No response received as of today — [X] months have elapsed.
4. First appeal filed on [DATE] with the First Appellate Authority. No response received.

RELIEF SOUGHT:
1. Direct the PIO to furnish the requested information immediately.
2. Impose maximum penalty of ₹25,000 on the PIO under Section 20, RTI Act.
3. Recommend disciplinary action for willful non-compliance.

Enclosures: RTI application copy, proof of filing, first appeal copy.

[YOUR NAME]
[DATE]`,
      sendVia: "File online at rtionline.gov.in (Central) or your State RTI portal. You can also send via Registered Post to the Information Commission."
    },
    actionPlan: {
      steps: [
        { step: 1, action: "File First Appeal (if not done)", detail: "Write to the First Appellate Authority of the same department. Mention exact dates of original application and non-response.", timeline: "Immediately", cost: "Free" },
        { step: 2, action: "File Second Appeal with Information Commission", detail: "Go to rtionline.gov.in → 'File Second Appeal/Complaint'. Attach all documents. Takes 10 minutes.", timeline: "After 45 days of first appeal", cost: "Free" },
        { step: 3, action: "Commission issues notice to PIO", detail: "Commission will send notice to the PIO. Most PIOs respond immediately once Commission gets involved.", timeline: "30–60 days", cost: "Free" },
        { step: 4, action: "Commission hearing", detail: "You will get a hearing date (can attend online). Present your case — ask for penalty + information.", timeline: "60–90 days", cost: "Free" }
      ],
      totalTimeline: "2–4 months for Commission order",
      successRate: "~90% — Information Commissions regularly penalise PIOs for non-response"
    }
  },
  labour: {
    rights: {
      summary: "Termination without notice and non-payment of salary are serious violations of Indian labour law. You are entitled to 1 month's notice pay, full salary dues, and gratuity (if service > 5 years). You can file simultaneously with the Labour Commissioner and file a money recovery suit.",
      laws: [
        { act: "Industrial Disputes Act, 1947", section: "Section 25F", relevance: "Mandatory 1 month notice or pay in lieu before termination for workers with 1+ year service" },
        { act: "Payment of Wages Act, 1936", section: "Section 5 & Section 15", relevance: "Employer must pay all wages within 7 days of month end — non-payment is a criminal offence" },
        { act: "Payment of Gratuity Act, 1972", section: "Section 4", relevance: "If you worked 5+ years, you are entitled to gratuity = 15 days salary × years of service" },
        { act: "Industrial Disputes Act, 1947", section: "Section 33C", relevance: "You can approach the Labour Court directly to recover unpaid dues as a money decree" }
      ],
      severity: "high",
      timeLimit: "3 years for wage recovery; file Labour Commissioner complaint within 1 year of termination"
    },
    legalNotice: {
      subject: "RE: Illegal Termination Without Notice & Non-Payment of Salary — Legal Notice",
      body: `[YOUR NAME]
[YOUR ADDRESS]
[Date]

To,
The Director / HR Manager
[COMPANY NAME]
[COMPANY ADDRESS]

LEGAL NOTICE

I [YOUR NAME], having been employed as [DESIGNATION] at your company from [START DATE] to [TERMINATION DATE], hereby serve this notice for illegal termination and non-payment of dues.

FACTS:
1. I was terminated on [DATE] without any notice period or notice pay.
2. My last 2 months' salary totalling ₹[AMOUNT] remains unpaid.
3. I have [X] years of continuous service.

LEGAL BASIS:
- Violation of Section 25F, Industrial Disputes Act 1947 — no notice given
- Violation of Section 5, Payment of Wages Act 1936 — salary withheld
- Potential violation of Payment of Gratuity Act 1972 (if applicable)

DEMAND:
Within 15 days, pay:
1. 1 month notice pay: ₹[AMOUNT]
2. Pending salary (2 months): ₹[AMOUNT]
3. Gratuity (if applicable): ₹[AMOUNT]
4. Full and final settlement

Failing which, I will approach the Labour Commissioner and Labour Court without further notice.

[YOUR NAME]`,
      sendVia: "Registered Post AD to company's registered office + email to HR. Also WhatsApp to HR contact — screenshot everything."
    },
    actionPlan: {
      steps: [
        { step: 1, action: "Send legal notice to employer", detail: "Send to company's registered office (check on MCA portal). Give 15 days to respond.", timeline: "Today", cost: "₹50" },
        { step: 2, action: "File complaint with Labour Commissioner", detail: "Visit your district Labour Commissioner's office. Bring: offer letter, payslips, termination letter (if any), bank statements. File a complaint under Payment of Wages Act.", timeline: "This week", cost: "Free" },
        { step: 3, action: "File with Labour Court under Section 33C IDA", detail: "For direct money recovery. Labour Court can issue a certificate treating unpaid wages as a court decree — employer's property can be attached.", timeline: "Parallel to Step 2", cost: "Nominal court fee" },
        { step: 4, action: "EPFO complaint (if PF not deposited)", detail: "File complaint at epfindia.gov.in if employer also didn't deposit PF. This triggers a criminal investigation.", timeline: "Same week", cost: "Free" }
      ],
      totalTimeline: "2–6 months depending on employer response",
      successRate: "~75% — especially strong if you have payslips and offer letter"
    }
  },
  cyber: {
    rights: {
      summary: "Account hacking and online fraud are criminal offences under the IT Act 2000. You can file a cyber crime complaint online within minutes. If money was lost, report to your bank immediately and file at cybercrime.gov.in — the National Cyber Crime Reporting Portal has a 'Financial Fraud' track with faster response.",
      laws: [
        { act: "Information Technology Act, 2000", section: "Section 66C", relevance: "Identity theft (using your account/credentials without permission) — punishable with 3 years imprisonment" },
        { act: "Information Technology Act, 2000", section: "Section 66D", relevance: "Cheating by personation using computer resources — punishable with 3 years + fine" },
        { act: "Indian Penal Code, 1860", section: "Section 420", relevance: "Cheating and dishonestly inducing delivery of property — cognizable offence, police must register FIR" },
        { act: "Information Technology Act, 2000", section: "Section 43", relevance: "Unauthorised access to computer system — civil remedy available, compensation from perpetrator" }
      ],
      severity: "high",
      timeLimit: "File immediately — the faster you report financial fraud, the higher the chance of fund recovery (golden hour: first 1 hour)"
    },
    legalNotice: {
      subject: "RE: Cyber Crime Complaint — Hacking / Identity Theft / Online Fraud",
      body: `COMPLAINT TO CYBER CRIME CELL

To,
The Station House Officer / Cyber Crime Cell
[POLICE STATION / CYBER CRIME CELL ADDRESS]

COMPLAINANT: [YOUR NAME], [ADDRESS], [PHONE], [EMAIL]

COMPLAINT:
I am filing this complaint regarding hacking of my [Instagram/social media] account and financial fraud committed using my identity.

INCIDENT DETAILS:
Date of incident: [DATE]
Platform: [PLATFORM NAME]
Account: [USERNAME/EMAIL]
Amount lost (if any): ₹[AMOUNT]
Mode of fraud: [Describe how followers were scammed]

EVIDENCE AVAILABLE:
- Screenshots of fraudulent messages sent from my account
- Bank transaction records showing loss
- Communication with platform support

RELIEF SOUGHT:
1. Register FIR under Sections 66C, 66D IT Act 2000 and Section 420 IPC
2. Trace and arrest the perpetrator
3. Recover the hacked account
4. Assist in recovering lost funds

[YOUR NAME]
[DATE]`,
      sendVia: "File online at cybercrime.gov.in (fastest). Also visit your nearest Cyber Crime Cell in person with printed copy + all screenshots."
    },
    actionPlan: {
      steps: [
        { step: 1, action: "Report on cybercrime.gov.in RIGHT NOW", detail: "Go to cybercrime.gov.in → 'Report Cyber Crime' → 'Financial Fraud' (if money lost) or 'Other Cyber Crimes'. Takes 5 minutes.", timeline: "Immediately", cost: "Free" },
        { step: 2, action: "Call 1930 (National Cyber Helpline)", detail: "The Cyber Crime Helpline can freeze fraudulent transactions if reported within the first few hours. Give them your complaint ID.", timeline: "Within 1 hour", cost: "Free" },
        { step: 3, action: "Contact your bank (if money lost)", detail: "Call bank's fraud helpline, request transaction reversal/freeze. File a written complaint at your branch. Banks must respond within 10 working days.", timeline: "Today", cost: "Free" },
        { step: 4, action: "Visit Cyber Crime Cell with printed evidence", detail: "Bring: screenshots, complaint ID, bank statements. Insist on FIR registration — police cannot refuse for cognizable offences.", timeline: "Within 48 hours", cost: "Free" }
      ],
      totalTimeline: "Account recovery: 1–4 weeks. Money recovery: 1–3 months if reported fast",
      successRate: "~60% for account recovery; ~40% for money recovery if reported within 24 hours"
    }
  }
};

const DEMO_MOOT = {
  opposingArgument: "The petitioner's claim rests entirely on self-serving assertions with no independent corroboration. Under Section 106 of the Transfer of Property Act, a landlord is entitled to deduct legitimate costs from the security deposit for repairs, cleaning, and outstanding dues. Without a proper move-out inspection report signed by both parties, the petitioner cannot establish the condition of the property at the time of vacation. Furthermore, the delay in returning the deposit may be attributable to unresolved disputes about property condition — which the landlord is entitled to assess. The petitioner has not produced any written rental agreement specifying the return timeline, which weakens the contractual breach argument significantly.",
  weaknesses: [
    { point: "No signed move-out inspection report", howToFix: "Get witnesses (neighbour, society watchman) to sign a statement about property condition on the day you vacated. Photos/videos with timestamps are even better." },
    { point: "Verbal communication only — hard to prove in court", howToFix: "Send a WhatsApp message to the landlord stating the amount owed and vacation date. His read receipt or response becomes evidence. Email is even stronger." },
    { point: "No written rental agreement referenced in argument", howToFix: "Produce the original rental agreement that specifies deposit amount. If unregistered, it's still valid for amounts under ₹100 in stamp duty jurisdictions." }
  ],
  judgeQuestion: "Counsel, your client claims the property was vacated in good condition — but can you produce any contemporaneous document, signed by both parties or a neutral third party, that establishes the condition of the premises on the date of vacation? Without this, how do you counter the respondent's claim that deductions were justified?",
  verdict: "As argued currently: 65% chance of winning. The case is strong on law but weak on evidence of property condition. If you add timestamped photos, a witness statement, and WhatsApp proof of deposit amount — success rate rises to 85%+. Consumer Forum judges are sympathetic to tenants in straightforward deposit cases."
};

// ── Simulate realistic delay (makes demo feel like real AI) ──────────────────
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// ── /api/analyze ─────────────────────────────────────────────────────────────
app.post('/api/analyze', async (req, res) => {
  const { situation, caseType } = req.body;
  if (!situation) return res.status(400).json({ error: 'situation is required' });

  if (DEMO_MODE) {
    await delay(1800); // realistic thinking pause
    const data = DEMO_ANALYZE[caseType] || DEMO_ANALYZE.tenant;
    return res.json(data);
  }

  // Live AI mode
  const Anthropic = require('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const LEGAL_SYSTEM_PROMPT = `You are LexAI, an expert Indian legal AI assistant with deep knowledge of IPC, CrPC, Consumer Protection Act 2019, RTI Act 2005, Transfer of Property Act, Industrial Disputes Act, and IT Act 2000. Always cite exact section numbers. Format responses as valid JSON only.`;

  const prompt = `
A citizen describes their legal situation (case type: ${caseType || 'general'}):
"${situation}"

Respond with ONLY this JSON (no markdown):
{
  "rights": { "summary": "...", "laws": [{"act":"...","section":"...","relevance":"..."}], "severity": "high|medium|low", "timeLimit": "..." },
  "legalNotice": { "subject": "...", "body": "full notice text with [PLACEHOLDER] vars", "sendVia": "..." },
  "actionPlan": { "steps": [{"step":1,"action":"...","detail":"...","timeline":"...","cost":"..."}], "totalTimeline": "...", "successRate": "..." }
}`;

  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-8', max_tokens: 2000,
      system: LEGAL_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }]
    });
    res.json(JSON.parse(message.content[0].text.trim()));
  } catch (err) {
    console.error('Analyze error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── /api/mootcourt ────────────────────────────────────────────────────────────
app.post('/api/mootcourt', async (req, res) => {
  const { situation, userArgument } = req.body;

  if (DEMO_MODE) {
    await delay(2200);
    return res.json(DEMO_MOOT);
  }

  const Anthropic = require('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const prompt = `Case: "${situation}"\nUser's argument: "${userArgument}"\n\nPlay opposing counsel. Respond with ONLY JSON:\n{"opposingArgument":"...","weaknesses":[{"point":"...","howToFix":"..."}],"judgeQuestion":"...","verdict":"..."}`;

  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-8', max_tokens: 1200,
      system: 'You are opposing counsel in an Indian court. Be sharp, cite real laws, find genuine weaknesses. JSON only.',
      messages: [{ role: 'user', content: prompt }]
    });
    res.json(JSON.parse(message.content[0].text.trim()));
  } catch (err) {
    console.error('Moot court error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n⚖️  LexAI running at http://localhost:${PORT}`);
  console.log(DEMO_MODE
    ? '🎭 DEMO MODE — showing pre-built responses (add ANTHROPIC_API_KEY to .env for live AI)\n'
    : '🤖 LIVE AI MODE — using Claude API\n');
});
