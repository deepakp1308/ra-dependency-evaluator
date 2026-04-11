# Q4 Integrations Dependency Requests - R&A

Source: Q4FY25 Integrations Dependency Requests - R&A.pdf

## Request 1: Loyalty Vertical - AI Agent
- **Requester:** Integrations / Ofer Frenkel
- **Ask:** Guarantee loyalty data availability in R&A + enable loyalty-driven campaigns as attribution criteria in AI Agent
- **Business case:** Rivo integration enables DSB customers to capture real-time loyalty data (points, tiers, milestones)
- **Customer problem:** DSB merchants lack visibility into loyalty program impact on marketing engagement and conversions
- **Evidence:** Rivo integration providing real-time sync of loyalty attributes via IDX/IDI
- **Quant sizing:** Not provided
- **R&A dependency:** Data availability from loyalty platforms in R&A + attribution criteria. Design needed for agent ingress points.
- **Timeline:** Q4 FY26 (June)

## Request 2: Integration Recommendation in R&A Agent
- **Requester:** Integrations / Prasad Sawant
- **Ask:** Access to Analytics Agent surface for contextual integration recommendations with semantic intent detection
- **Business case:** Surface right integration CTA when user goal requires data they haven't connected
- **Customer problem:** Users hit dead ends in agent when queries need unconnected integration data
- **Evidence:** Integrations provides Integration Recommendation Skill + Integration State Tool in Omni V2 registry
- **Quant sizing:** Not provided
- **R&A dependency:** Agent surface access, replace keyword triggers with semantic intent, instrument recommendation-to-connection funnel. No design needed.
- **Timeline:** Q4 FY26

## Request 3: Ecomm Modernization Phase 2
- **Requester:** Integrations / Louis Pan
- **Ask:** Migrate all batch aggregations, attribution logic, segmentation queries to V2 entities in CDP
- **Business case:** Migrate all ecommerce activations to V2 entities, remove all legacy monolith MySQL read dependencies
- **Customer problem:** Legacy monolith dependencies cause data inconsistency, slower performance, unreliable ecommerce reporting
- **Evidence:** Phase 1 already completed. Integrations migrating remnant monolith queries to CDP GraphQL APIs.
- **Quant sizing:** Not provided (framed as modernization/tech debt)
- **R&A dependency:** Migrate batch aggregations (total spend, order count), attribution logic, segmentation queries to V2 CDP. No design needed.
- **Timeline:** Q4 FY26

## Request 4: Subscriptions Vertical Activation
- **Requester:** Integrations / Ofer Frenkel
- **Ask:** Make subscription data available for reporting and attribution, including churn-risk signals
- **Business case:** Enable subscription merchants to measure recurring revenue, isolate marketing-driven outcomes, surface churn risk
- **Customer problem:** Subscription merchants lack recurring revenue visibility, marketing attribution for subscriptions, churn-risk signals
- **Evidence:** Integrations delivers domain events framework piping subscription data as actionable signals
- **Quant sizing:** Not provided
- **R&A dependency:** Subscription data in reporting/attribution, non-recurring revenue views, churn-risk signals. Design required.
- **Timeline:** Q4 FY26

## Request 5: Back In Stock Variant Level Reporting
- **Requester:** Integrations / Louis Pan
- **Ask:** Consume BIS variant data and surface as agentic insight/recommendation
- **Business case:** Pivot from static dashboard to agentic experience surfacing product/variant waitlist demand for restocking
- **Customer problem:** E-commerce merchants lack visibility into variant-level waitlist demand, restocking is guesswork
- **Evidence:** Integrations provides aggregate BIS requests by product/variant in queryable format
- **Quant sizing:** Not provided
- **R&A dependency:** Consume BIS data, surface as agent insight. No design needed.
- **Timeline:** Q4 FY26

## Request 6: Returns and Fulfillment Data Ingestion
- **Requester:** Integrations / Louis Pan
- **Ask:** Validate return rate baselines, measure revenue overstatement from refunds, adjust CLV models for net revenue
- **Business case:** Integrate Shopify return/refund/fulfillment data for complete post-purchase view
- **Customer problem:** Without returns data, MC overstates attributed revenue. CLV models don't reflect net revenue.
- **Evidence:** Integrations subscribes to Shopify webhooks, extends order data model with net revenue fields
- **Quant sizing:** Not provided (framed as data accuracy)
- **R&A dependency:** Validate baselines, measure overstatement, adjust CLV models.
- **Timeline:** Q4 FY26
