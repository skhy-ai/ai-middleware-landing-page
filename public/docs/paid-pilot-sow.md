# AI Middleware — Paid Pilot SOW: 30-Day Sovereign Deployment Sprint

**Document:** Statement of Work (Paid Pilot) · **Version:** 1.0 · 2026-12-27
**Provider:** SKAND TECHNOLOGIES SDN BHD (Reg: 202601038169 / 1700264-U), Kuala Lumpur, Malaysia ("Provider")
**Customer:** the contracting organisation ("Customer")
**Software:** AI Middleware (Vidur AI Gateway, DataC, DataS, Orchestrator) — proprietary commercial software, EULA v2026.1

## 1. Engagement & Fee

Provider will deploy one (1) sovereign AI Middleware node for Customer
in a fixed **30-day sprint** for a fee of **USD $4,500** ("Sprint Fee"),
payable before sprint kickoff (≈ RM 20K / ₹3.8L reference pricing where
applicable). The sprint is startable from the standard installers; no
pre-purchase of a Commercial license is required.

**Day-1 annual credit (binding):** 100% of the Sprint Fee is credited
toward Year-1 Commercial Sovereign Node License fees
(USD $18,000/yr list → **USD $13,500 net** for Year-1) when Customer
converts to Commercial within the sprint term. The credit is applied on
Day 1 of the Commercial term — it is not contingent on renewal.

## 2. Scope (Sprint Deliverables)

1. Install and configure one sovereign node (chosen hardware tier/OS installer) in **air-gapped** mode.
2. Configure Vidur model routing for Customer's agreed models/tasks; attach agreed skills/MCP servers.
3. Enable DataC ingestion/quarantine for one agreed source set; DataS streaming for one agreed telemetry source (where in scope).
4. Verify rolling chat context behaviour against each routed model's context window.
5. Acceptance testing per §3 and a handover session with operator notes.

Out of scope: model fine-tuning, data migration beyond §2.3, third-party
cloud spend, and any SKHY defense-model assets (separate, not licensed
hereunder — see §6).

## 3. Objective Acceptance Criteria & Money-Back Technical SLA

Acceptance is measured objectively on Customer's hardware, together:

**(a) Air-gap criteria.** With the node in air-gapped mode for a
continuous 24-hour observation window: (i) no outbound connections
except Customer-approved loopback/LAN endpoints appear in firewall/
packet logs; (ii) inbound non-loopback ports (8000–8003 and gateway
ports) refuse external connections; (iii) model inference completes
with WAN disconnected.

**(b) Latency criteria.** Using the benchmark scripts agreed at kickoff
(recorded in Annex A: model, hardware, prompt set, sample count):
first-token latency and tokens/sec meet the Annex A baseline targets
for the agreed hardware tier over ≥ 95% of samples.

**Money-back SLA:** if (a) or (b) is not met and cannot be cured within
five (5) business days of written notice during the sprint, Customer
may terminate the sprint and receive a **100% refund of the Sprint Fee**
(Sprint Fee = USD $4,500). This is the Provider's sole financial remedy
for sprint acceptance failure; the 100% Year-1 credit in §1 lapses only
if the fee is refunded.

## 4. Term, Licensing & EULA

The sprint includes a signed 30-day Sprint AIMK license token and EULA
acceptance at install. Continued production use after the sprint
requires conversion to Commercial ($18,000/yr; $13,500 net Year-1 after
credit) or Agency Partner Wholesale terms ($12,000/yr, ≤ 3 client nodes,
15–20% rev-share) as applicable. Trial nodes hard-stop at day 30;
converted nodes resume seamlessly on token install.

## 5. Customer Responsibilities

Provide target hardware/OS access, network/firewall change window,
named engineering counterpart, and one agreed benchmark prompt set.
Delays caused by Customer access extend the schedule day-for-day.

## 6. IP & Defense-Model Carve-Out

AI Middleware core is licensed as above. Proprietary SKHY defense
models and related assets are **separate** from the Software, are not
delivered or licensed under this SOW, and remain Provider confidential
trade secrets — consistent with the mutual-NDA clarification that the
core runtime is commercially licensable while defense models are not
part of this offering.

## 7. Liability

Provision is AS IS except for the express money-back SLA in §3. To the
extent permitted by law, neither party is liable for indirect or
consequential damages; liability is capped at fees paid under this SOW.

---

**Annex A (completed at kickoff):** hardware tier/OS · models & tasks ·
benchmark prompt set · latency baselines · observation window dates ·
named contacts.

Agreed for Provider: ______________________  Date: __________
Agreed for Customer: ______________________  Date: __________
