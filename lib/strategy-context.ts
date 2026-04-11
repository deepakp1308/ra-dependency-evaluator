export const Q4_STRATEGY_CONTEXT = `
# Mailchimp Reporting & Analytics: Q4 FY26 Roadmap — Strategic Context

## THE STUBBORN CUSTOMER PROBLEM
Mailchimp customers face three interconnected analytics challenges:
1. **Data lacks business context and trust.** Critical gaps in source attribution and e-commerce funnel analytics. 80% of high-value customers check metrics daily but waste time. High-risk CSAT scores correlate with increased churn. 65% of analytics feedback relates to performance and usability issues.
2. **Reporting just metrics, not intelligence.** Without advanced analytics, predictive guidance, or recommendations, 53% of users manually investigate unusual performance and 38% dedicate weekly time to analyzing campaigns instead of growing their business.
3. **Analytics is disconnected from workflows.** Rigid analytics prevent tailoring data views. Reports live in isolation rather than embedded in campaign, segmentation, and automation workflows.

## BUSINESS IMPACT
These friction points result in (a) low adoption (b) questioned platform value and (c) higher churn and reduced MRR. R&A is the intelligence layer that must convert data into decisions.

## VISION
Enable SMBs to achieve sustainable growth by turning data into intelligence and coordinated AI-driven action. Data automatically translates into clear intelligence about what is happening, why it matters, and what to do next.

## STRATEGIC PILLARS
### Pillar 1: Trusted Data Foundation & Quality at Scale
Ensuring customers can trust the numbers and confidently act on them. Addresses data accuracy, platform reliability, and modernization gaps.

### Pillar 2: Advanced Analytics & AI-Powered Insights
Turning passive metrics into decision-ready, predictive intelligence. Moves reporting from dashboards to active decision support with agentic AI.

### Pillar 3: Platform Intelligence Across MC & QuickBooks
Unlocking differentiated insights by combining Mailchimp marketing data with QuickBooks business data — a moat competitors cannot replicate.

## Q4 COMMITTED WORK (DO NOT DISPLACE)

### Pillar 1 — Trusted Data Foundation
- Complete modernization of outstanding surface areas (API with bot filter, new attribution, SMS/WhatsApp)
- Modernize Classic Automation report
- Strengthen QA practices: regression test coverage, metric quality checks, upstream data quality, AI-driven QA automation
- PM drivers: Saikat Mukherjee, Nicole Jayne, Stephen Yu

### Pillar 2 — Advanced Analytics & AI-Powered Insights
- **Analytics Agent GA**: Graduate from beta to GA with enhanced UI. Establish holdout group. Evaluate GenUX to Omni UX transition. Decompose into skills for Omni orchestration. Evaluate deliverability agent integration.
- **Actionable Intelligence**: Marketing Diagnostics (individual item reports, checklist, Ecomm + Pro Services ICP questions). Segments in Custom Reports. Marketing Performance Calculator/Benchmarks estimator.
- **Omnichannel**: Cross-channel intelligence + WhatsApp insights for July GA. Channel affinity predictions. Messaging ROI metrics. Purchase propensity scoring.
- **Contextual Insights Everywhere**: LLM-powered insights in onboarding, cancellation flow, campaign creation.
- PM drivers: Stephen Yu, Nicole Jayne

### Pillar 3 — Platform Intelligence (MC & QBO)
- **GBSG BI Platform POC**: Launch key Mailchimp reports (email, SMS, Marketing ROI) on GBSG BI platform. Phase 1 in early May. Fast-follows: Automation reporting, Audience analytics, A/B testing, comparative reporting.
- **L2C Reporting**: Funnel chart (campaign send → conversion/invoice paid), Data well component, support for new L2C customers beyond existing 60K.
- **Omni Integration**: Integrate Mailchimp Analytics Agent as sub-agent within Intuit Intelligence (Project Omni). Expose tools and skills. Define data access strategy. Establish guardrails. Automated regression testing.
- PM drivers: Nicole Jayne, Stephen Yu

## FORECASTED Q4 TARGETS
| Metric | Current (Mar '26) | FY26 Target | Gap |
|--------|-------------------|-------------|-----|
| R&A Engaged | 84% | 90.2% | -6.2 pts |
| Insights-to-Action (Campaign) | 19.89% | 22.00% | -2.11 pts |
| % MC Attributed Revenue (DSB) | 30.56% | 22.23% | +8.33 pts |
| CSAT & -ve VOC | 47%/11 | 75%/0 | -28 pts/-11 |

## PRIORITY ICPs
1. **Digital Sales-Based E-commerce (DSB)** — Top priority
2. **Mid-market** — Cross-cutting layer
3. **Secondary segments** — Where strategic only

## KEY Q4 INITIATIVES (CAPACITY COMMITTED)
- Analytics Agent GA rollout (beta → GA)
- Omni Integration (Project Omni sub-agent)
- GBSG BI Platform POC (L2C reporting)
- Actionable Intelligence for DSB
- Omnichannel WhatsApp GA
- Contextual Insights scaling
- Modernization completion
- QA & Data Quality foundation

## CAPACITY POSTURE
Engineering capacity is fully committed to the above Q4 initiatives. Any new dependency requests must demonstrate outsized strategic value to justify displacement, or propose a scoped-down version / Q1 FY27 deferral.
`;
