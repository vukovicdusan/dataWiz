---
client: "Premier Seeds"
slug: "premier-seeds"
categories:
  - "Tracking"
  - "Custom Site"
website: "premierseedsdirect.com"
logo_file: "/images/case-studies/premier_seeds_logo.webp"
top_metrics:
  data_accuracy: "99.4%"
  accuracy_improvement: "+31.6%"
project_overview:
  meet_the_client: "Premier Seeds Direct (premierseedsdirect.com) is a UK-based seed supplier offering a wide range of affordable, high-quality seeds for vegetables, herbs, and flowers. With a focus on value and reliability, they serve gardeners of all levels through their online store."
  challenges:
    - title: "Low Data Accuracy"
      description: "Leads to weaker ad performance and misguided decisions."
    - title: "Double Counting Purchases"
      description: "Inflated data with duplicates, making performance analysis unreliable."
    - title: "Missing Google Ads Tracking"
      description: "Prevented campaign performance measurement and optimization."
    - title: "Incomplete Consent Mode Compliance"
      description: "Setup was active but not fully aligned with requirements, risking compliance issues and data gaps."
  objectives:
    - title: "High Data Accuracy"
      description: "Reliable tracking improves ad performance and enables confident decision-making."
    - title: "GDPR-Compliant Tracking"
      description: "Implemented proper consent management and signals, ensuring compliance while retaining as much data as possible."
  initial_setup:
    - title: "Tracking Configuration"
      description: "GA4 used Google Tag Manager (GTM), and Google Ads was missing tracking."
    - title: "Tracking Method"
      description: "The client relied on client-side tracking, which is vulnerable to being blocked by ad blockers, iOS privacy restrictions, and other tracking prevention mechanisms. This results in lower data accuracy and weaker attribution across marketing platforms."
    - title: "GDPR Compliance"
      description: "Consent was managed using OneTrust, but user choices were not respected, and consent signals were not configured correctly. As a result, the setup was not GDPR compliant and led to data loss."
  solutions:
    - title: "Tracking Configuration"
      description: "All tracking was centralized using Google Tag Manager (GTM) to manage all tracking in one place. We also leveraged Stape’s app to implement e-commerce dataLayers."
    - title: "Tracking Method"
      description: "A custom server-side tracking setup was implemented using Stape. This approach enhances data accuracy, improves attribution, provides more control over data, allows for data enrichment, and even slightly improves site speed."
    - title: "GDPR Compliance"
      description: "Consent Mode was implemented using Cookiebot as the CMP. This ensures GDPR compliance, keeps marketing platforms functioning correctly, and retains as much data as possible."
project_results:
  understanding_metrics:
    - description: "Data Accuracy: Measures the percentage of actual purchases that are successfully recorded in each platform. The data accuracy should be as close to 100% as possible, but we should also avoid inflated data."
    - description: "Accuracy Improvement: Shows the percentage increase in data accuracy after the project, averaged across all marketing platforms."
    - description: "Overcoming Tracking Restrictions: Represents the percentage of users who use a tracking prevention system. While not all of these users necessarily block tracking right now, it reflects the potential for data loss."
  data_accuracy:
    project_outcomes:
      - platform: "GA4: No Duplicates"
        baseline: "67.8%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "99.4%"
        final_outcome_tone: "green"
        uplift: "+31.6% events"
        uplift_tone: "green"
      - platform: "GA4: With Duplicates"
        baseline: "178.1%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "99.4%"
        final_outcome_tone: "green"
        uplift: "Eliminated inflation"
        uplift_tone: "green"
      - platform: "Google Ads"
        baseline: "0%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "~99.4%"
        final_outcome_tone: "green"
        uplift: "+99.4% events"
        uplift_tone: "green"
    industry_average_note: "* The industry average is between 60% and 70%."
    consent_note: "** The final outcome was calculated before consent mode implementation."
    business_impact:
      - title: "Ad Performance"
        description: "With more conversion data, ad platforms can optimize targeting, bidding, and delivery more effectively, maximizing return on ad spend and reducing wasted budget."
      - title: "Data Analysis"
        description: "More data ensures we get the full picture, so we don’t miss important insights and can more effectively analyze and optimize marketing and website performance."
  overcoming_tracking_restrictions:
    use_tracking_prevention: "31.0%"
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
  review_text: "After struggling with inaccurate data on Google Analytics, we were recommended Igor who performed an audit and delivered a clear and detailed overview for next steps. Igor then implemented changes and optimised our tracking swiftly ensuring that data was accurate. Highly recommend Datawiz for anyone with a similar problem!"
  client_name: "Lauren H."
  client_position: "Project Manager"
---

Premier Seeds tracking case study content is generated from this Markdown file.
