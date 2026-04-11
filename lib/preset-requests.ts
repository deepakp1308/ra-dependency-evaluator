import type { DependencyRequest } from "./types";

export const PRESET_REQUESTS: DependencyRequest[] = [
  {
    id: "integ-1",
    title: "Loyalty Vertical — R&A incorporate loyalty data to AI Agent",
    requester: "Integrations",
    requesterPm: "Ofer Frenkel",
    oneLinerAsk:
      "Guarantee loyalty data availability in R&A and enable loyalty-driven campaigns as attribution criteria in the AI Agent.",
    businessCase:
      "Integrations with leading loyalty platform Rivo will enable Mailchimp's Digital Sales-Based (DSB) customers to capture and activate real-time, event-driven loyalty data — such as points, tiers, and milestones — directly within Mailchimp.",
    customerProblem:
      "DSB e-commerce merchants lack visibility into how loyalty programs impact marketing engagement and conversions. They cannot attribute campaign outcomes to loyalty events, making it impossible to measure ROI of loyalty-driven campaigns.",
    proofPoints:
      "Rivo integration providing real-time sync of loyalty profile attributes and lifecycle events (points earned, reward redeemed, tier changes, expiry dates) from Rivo into Mailchimp C2 profiles via IDX/IDI.",
    quantSizing: "Not explicitly provided in the request brief.",
    dependencySpecifics:
      "R&A must: (1) Guarantee data availability from loyalty platforms in R&A surfaces, (2) Enable loyalty-driven campaigns as attribution criteria. Design work needed to figure out ingress points to getting loyalty info in the agent.",
    requestedTimeline: "Q4 FY26 (June)",
    strategicFraming:
      "Targets DSB customers (top priority ICP). Extends attribution capabilities to new loyalty data dimension. Enhances the AI Agent with loyalty-aware insights.",
  },
  {
    id: "integ-2",
    title: "Integration Recommendation in R&A Agent",
    requester: "Integrations",
    requesterPm: "Prasad Sawant",
    oneLinerAsk:
      "Access to the Analytics Agent surface to add contextual integration recommendations with semantic intent detection.",
    businessCase:
      "A feature that adds contextual integration recommendations inside Mailchimp's AI agents, surfacing the right integration CTA at the moment a user's goal requires data they haven't connected yet.",
    customerProblem:
      "Users interacting with the AI Agent hit dead ends when their query requires data from an integration they haven't connected. There is no contextual guidance to help them bridge the gap.",
    proofPoints:
      "Integrations will provide the Integration Recommendation Skill and Integration State Tool, built as modular components in the Omni V2 registry that any agent (including R&A's Analytics Agent) can invoke.",
    quantSizing: "Not explicitly provided in the request brief.",
    dependencySpecifics:
      "R&A must provide: Access to the Analytics Agent surface to replace keyword-based triggers with semantic intent detection, and instrumentation of the full recommendation-to-connection funnel. No design needed.",
    requestedTimeline: "Q4 FY26",
    strategicFraming:
      "Enhances agent intelligence by making it context-aware of the user's integration state. Aligns with Analytics Agent GA and Omni integration.",
  },
  {
    id: "integ-3",
    title: "Ecomm Modernization Phase 2 (Activations & Migration)",
    requester: "Integrations",
    requesterPm: "Louis Pan",
    oneLinerAsk:
      "Migrate all batch aggregations, attribution logic, and segmentation queries to V2 entities in CDP.",
    businessCase:
      "This phase migrates all ecommerce activations (automations, reporting, etc.) to use the Ecommerce V2 entities in the event bus and CDP, completely removing any read dependencies on the legacy Mailchimp monolith MySQL tables.",
    customerProblem:
      "Legacy monolith dependencies create data inconsistency risks, slower query performance, and block modernization. Customers experience unreliable ecommerce reporting when legacy and modern pipelines disagree.",
    proofPoints:
      "Phase 1 already completed. Integrations team will deliver migration of all remnant monolith read queries to CDP GraphQL APIs, modernizing product block recommendations and email hydration.",
    quantSizing: "Not explicitly provided. Framed as modernization / tech debt elimination.",
    dependencySpecifics:
      "R&A Reporting team must migrate all batch aggregations (e.g., total spend, order count), attribution logic, and segmentation queries to run exclusively on the V2 entities in CDP. No design needed.",
    requestedTimeline: "Q4 FY26",
    strategicFraming:
      "Directly supports Pillar 1 (Trusted Data Foundation) by eliminating legacy monolith dependencies and ensuring data consistency across modern CDP pipelines.",
  },
  {
    id: "integ-4",
    title: "Subscriptions Vertical Activation",
    requester: "Integrations",
    requesterPm: "Ofer Frenkel",
    oneLinerAsk:
      "Make subscription data available for reporting and attribution, including churn-risk signals.",
    businessCase:
      "Integrations with leading subscription platforms will enable Mailchimp customers to bring subscription data into reporting and attribution so they can measure recurring revenue performance, isolate marketing-driven subscription outcomes, and surface churn-risk signals.",
    customerProblem:
      "Merchants with subscription businesses cannot see recurring revenue performance, cannot isolate marketing-driven subscription outcomes, and lack churn-risk signals for subscription customers.",
    proofPoints:
      "Integrations will deliver the domain events framework and integration layer that pipes subscription platform data into Mailchimp as actionable signals. Design required.",
    quantSizing: "Not explicitly provided in the request brief.",
    dependencySpecifics:
      "R&A must: Make subscription data available for reporting and attribution, including support for non-recurring revenue views and churn-risk signals that help merchants understand subscription performance beyond basic renewals. Design required.",
    requestedTimeline: "Q4 FY26",
    strategicFraming:
      "Targets DSB customers. Enables churn reduction through subscription-specific risk signals. Extends attribution to recurring revenue dimension.",
  },
  {
    id: "integ-5",
    title: "Back In Stock Variant Level Reporting",
    requester: "Integrations",
    requesterPm: "Louis Pan",
    oneLinerAsk:
      "Consume BIS variant data and surface as agentic insight/recommendation in the R&A Agent.",
    businessCase:
      "This project pivots from a static dashboard to an agentic experience where the R&A Agent proactively surfaces product and variant-level waitlist demand to help merchants with restocking decisions.",
    customerProblem:
      "E-commerce merchants lack visibility into which specific product variants have the highest waitlist demand, making restocking decisions guesswork rather than data-driven.",
    proofPoints:
      "Integrations will provide aggregate BIS requests by product/variant in a queryable format. No design required.",
    quantSizing: "Not explicitly provided in the request brief.",
    dependencySpecifics:
      "R&A must: Consume BIS variant data and surface as agentic insight/recommendation in the AI Agent. No design needed.",
    requestedTimeline: "Q4 FY26",
    strategicFraming:
      "Enhances agent with product-level intelligence for DSB merchants. Represents an Insights→Action play: data (waitlist demand) → recommendation (restock priority).",
  },
  {
    id: "integ-6",
    title: "Returns and Fulfillment Data Ingestion",
    requester: "Integrations",
    requesterPm: "Louis Pan",
    oneLinerAsk:
      "Validate return rate baselines, measure revenue overstatement from refunds, and adjust CLV models to reflect net revenue.",
    businessCase:
      "This project integrates Shopify return, refund, and fulfillment data into Mailchimp to provide a complete view of the post-purchase customer journey.",
    customerProblem:
      "Without returns and refund data, Mailchimp overstates attributed revenue, making marketing ROI reporting inaccurate. CLV models do not reflect net revenue, leading to poor targeting decisions.",
    proofPoints:
      "Integrations will provide raw data by subscribing to new Shopify webhooks and extending the order data model to include net revenue fields.",
    quantSizing: "Not explicitly provided. Framed as data accuracy improvement.",
    dependencySpecifics:
      "R&A must: Validate return rate baselines, measure the magnitude of revenue overstatement from refunds, and adjust CLV models to reflect net revenue.",
    requestedTimeline: "Q4 FY26",
    strategicFraming:
      "Directly supports Pillar 1 (Trusted Data Foundation) — fixes a known data accuracy gap in attributed revenue reporting. Improves DSB reporting credibility.",
  },
];
