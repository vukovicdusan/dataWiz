---
client: "Jottnar"
slug: "jottnar"
categories:
  - "Tracking"
  - "Shopify"
website: "jottnar.com"
logo_file: "/images/case-studies/jottnar_logo.webp"
top_metrics:
  data_accuracy: "98.5%"
  attribution_improvement: "+26.9%"
project_overview:
  meet_the_client: "Jöttnar (jottnar.com) is a British technical outdoor clothing brand founded by former Royal Marine Commandos, creating high-performance gear built for the harshest environments. Their products combine premium materials, minimalist design, and durability trusted by mountaineers, climbers, and adventurers worldwide."
  challenges:
    - title: "Broken Tracking"
      description: "Negatively impacts ad performance and leaves no visibility into performance."
    - title: "Poor Attribution"
      description: "Hurts ad performance by misrepresenting channel effectiveness, leading to poor budget allocation."
    - title: "Outdated Tracking Method"
      description: "Used a deprecated Shopify tracking setup that no longer worked."
  objectives:
    - title: "High Data Accuracy"
      description: "Reliable tracking improves ad performance and enables confident decision-making."
    - title: "Improved Attribution"
      description: "Clearer attribution shows the true value of each channel and boosts campaign performance."
    - title: "Migration to Customer Events"
      description: "Ensures tracking is reliable and future-proof within Shopify."
  initial_setup:
    - title: "Tracking Configuration"
      description: "GA4 and Google Ads used the Simprosys app."
    - title: "Tracking Method"
      description: "The client used client-side tracking, which is prone to being blocked by ad blockers, iOS restrictions, and other tracking prevention systems, resulting in worse accuracy and poorer attribution."
  solutions:
    - title: "Tracking Configuration"
      description: "All tracking was centralized using Google Tag Manager (GTM) to manage all tracking in one place. We also leveraged Stape’s app to implement e-commerce dataLayers, which relies on customer events."
    - title: "Tracking Method"
      description: "A custom server-side tracking setup was implemented using Stape. This approach enhances data accuracy, improves attribution, provides more control over data, allows for data enrichment, and even slightly improves site speed."
project_results:
  understanding_metrics:
    - description: "Data Accuracy: Measures the percentage of actual purchases that are successfully recorded in each platform. The data accuracy should be as close to 100% as possible, but we should also avoid inflated data."
    - description: "Attribution Improvement: Shows the percentage increase in properly attributed events after the project. It reflects how many more events are now correctly assigned to marketing channels instead of being classified as unattributed (e.g., Direct or Not Set)."
    - description: "Overcoming Tracking Restrictions: Represents the percentage of users who use a tracking prevention system. While not all of these users necessarily block tracking right now, it reflects the potential for data loss."
  data_accuracy:
    project_outcomes:
      - platform: "GA4"
        baseline: "0%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "98.5%"
        final_outcome_tone: "green"
        uplift: "+98.5% events"
        uplift_tone: "green"
      - platform: "Google Ads"
        baseline: "0%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "~98.5%"
        final_outcome_tone: "green"
        uplift: "+98.5% events"
        uplift_tone: "green"
    industry_average_note: "* The industry average is between 60% and 70%."
    consent_note: ""
    business_impact:
      - title: "Ad Performance"
        description: "With more conversion data, ad platforms can optimize targeting, bidding, and delivery more effectively, maximizing return on ad spend and reducing wasted budget."
      - title: "Data Analysis"
        description: "More data ensures we get the full picture, so we don’t miss important insights and can more effectively analyze and optimize marketing and website performance."
  attribution_improvement:
    project_outcomes:
      - platform: "GA4"
        health: "Direct"
        baseline: "33%"
        baseline_tone: "red"
        project_target: "<20%"
        final_outcome: "18.9%"
        final_outcome_tone: "green"
        uplift: "+25.4% attributed events"
        uplift_tone: "green"
      - platform: "GA4"
        health: "Not Set"
        baseline: "5%"
        baseline_tone: "red"
        project_target: "<3%"
        final_outcome: "1.5%"
        final_outcome_tone: "green"
        uplift: "+1.5% attributed events"
        uplift_tone: "green"
    consent_note: ""
    business_impact:
      - title: "Ad Performance"
        description: "Accurate attribution allows ad platforms to allocate credit to the right touchpoints, improving campaign targeting, bidding, and budget allocation. This leads to better return on ad spend and more effective use of marketing resources."
      - title: "Data Analysis"
        description: "When attribution is accurate, businesses can make informed decisions based on reliable data, optimizing future campaigns and improving overall marketing strategy."
  overcoming_tracking_restrictions:
    use_tracking_prevention: "45.0%"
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
  review_text: "Seriously good. Would recommend Igor/DataWiz to anyone looking for extremely accurate server-side tracking and enhanced tracking integration. Can't recommend highly enough. Great comms and just cracked on with everything needed. Very knowledgeable guy."
  client_name: "Justin G."
  client_position: "Digital & Ecommerce Manager"
---

Jottnar tracking case study content is generated from this Markdown file.
