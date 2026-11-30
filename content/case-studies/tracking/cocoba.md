---
client: "Cocoba"
slug: "cocoba"
type: "improved"
categories:
  - "Tracking"
  - "Shopify"
website: "cocobachocolate.com"
logo_file: "cocoba.jpg"
top_metrics:
  data_accuracy: "93.3%"
  accuracy_improvement: "+23.5%"
project_overview:
  meet_the_client: "Cocoba is a UK chocolate brand creating luxury chocolate gifts, from hot chocolate bombes and drinking chocolate flakes to truffles, hampers, and seasonal boxes. Alongside its online store, it runs two chocolate cafés, at Bluewater and in Maidenhead."
  challenges:
    - title: "Low Data Accuracy"
      description: "Leads to weaker ad performance and misguided decisions."
  objectives:
    - title: "High Data Accuracy"
      description: "Reliable tracking improves ad performance and enables confident decision-making."
  initial_setup:
    - title: "Tracking Configuration"
      description: "GA4 and Meta Ads used Shopify's native integrations, while Google Ads used GA4-imported conversions."
    - title: "Tracking Method"
      description: "The client relied on client-side tracking, which is vulnerable to being blocked by ad blockers, iOS privacy restrictions, and other tracking prevention mechanisms. This results in lower data accuracy and weaker attribution across marketing platforms."
  solutions:
    - title: "Tracking Configuration"
      description: "All tracking was centralized using Google Tag Manager (GTM) to manage all tracking in one place. We also leveraged Stape's app to implement e-commerce dataLayers, which relies on customer events."
    - title: "Tracking Method"
      description: "A custom server-side tracking setup was implemented using Stape. This approach enhances data accuracy, improves attribution, provides more control over data, allows for data enrichment, and even slightly improves site speed."
project_results:
  understanding_metrics:
    - description: "Data Accuracy: Measures the percentage of actual purchases that are successfully recorded in each platform. The data accuracy should be as close to 100% as possible, but we should also avoid inflated data."
    - description: "Accuracy Improvement: Shows the percentage increase in data accuracy after the project, averaged across all marketing platforms."
    - description: "Overcoming Tracking Restrictions: Represents the percentage of users who use a tracking prevention system. While not all of these users necessarily block tracking right now, it reflects the potential for data loss."
  data_accuracy:
    project_outcomes:
      - platform: "GA4"
        baseline: "69.7%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "93%"
        final_outcome_tone: "green"
        uplift: "+23.3% events"
        uplift_tone: "green"
      - platform: "Google Ads"
        baseline: "~62.8%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "~93%"
        final_outcome_tone: "green"
        uplift: "+30.2% events"
        uplift_tone: "green"
      - platform: "Meta Ads"
        baseline: "77%"
        baseline_tone: "yellow"
        project_target: "90%"
        final_outcome: "93.9%"
        final_outcome_tone: "green"
        uplift: "+16.9% events"
        uplift_tone: "green"
    industry_average_note: "* The industry average is 70%."
    business_impact:
      - title: "Ad Performance"
        description: "With more conversion data, ad platforms can optimize targeting, bidding, and delivery more effectively, maximizing return on ad spend and reducing wasted budget."
      - title: "Data Analysis"
        description: "More data ensures we get the full picture, so we don't miss important insights and can more effectively analyze and optimize marketing and website performance."
  overcoming_tracking_restrictions:
    use_tracking_prevention: "42.0%"
    use_tracking_prevention_tone: "red"
    other_tone: "green"
    note: "We bypassed these restrictions with server-side tracking."
    business_impact:
      - title: "Tracking Accuracy"
        description: "Server-side tracking bypasses current tracking restrictions, ensuring high data accuracy and attribution."
      - title: "Future Resilience"
        description: "As tracking prevention systems evolve, server-side tracking provides a future-proof solution."
  additional_improvements:
    intro: "Beyond measurable gains in tracking accuracy, attribution, tracking prevention mitigation, and site speed, the project delivered several structural and strategic improvements that significantly strengthened the overall tracking foundation."
    items:
      - title: "New Events"
        description: "Added previously untracked events to capture key user interactions across the customer journey, enabling more granular segmentation and remarketing."
      - title: "New Parameters"
        description: "Introduced additional parameters to enrich events with more context, supporting advanced remarketing and deeper analysis."
      - title: "Clean Setup"
        description: "Simplified and standardized the tracking setup by removing legacy issues, reducing complexity, and ensuring clear ownership and long-term scalability."
      - title: "Integrations"
        description: "Aligned analytics and advertising platforms to ensure consistent event logic, reliable data flow, and platform readiness."
      - title: "Data Enrichment"
        description: "Enhanced events with additional first-party and contextual data to improve attribution, audience building, and performance optimization."
client_experience:
  review_text: "Thank you Igor for helping us with our tracking and tagging. Analytics were under 70% accurate before we started with Igor and now they are up to 97%!"
  client_name: "Louise B."
  client_position: "Head of Online"
---

Case study content is generated from this Markdown file.
