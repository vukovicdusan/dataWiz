---
client: "Rowen & Wren"
slug: "rowen-wren"
type: "improved"
categories:
  - "Tracking"
  - "Shopify"
website: "rowenandwren.co.uk"
logo_file: "rowen-wren.jpg"
top_metrics:
  data_accuracy: "99.0%"
  attribution_improvement: "+6.8%"
project_overview:
  meet_the_client: "Rowen & Wren is a British homeware brand offering thoughtfully designed furniture, lighting, and accessories. With a focus on timeless style, quality craftsmanship, and attention to detail, they create pieces that bring warmth and character to every home."
  challenges:
    - title: "Inflated Data"
      description: "Leads to weaker ad performance and misguided decisions."
    - title: "Lack of GDPR Compliance"
      description: "Consent signals were not implemented, leaving the setup non-compliant and causing data collection gaps across platforms."
  objectives:
    - title: "High Data Accuracy"
      description: "Reliable tracking improves ad performance and enables confident decision-making."
    - title: "GDPR-Compliant Tracking"
      description: "Proper consent management and signals ensure compliance while retaining as much data as possible."
  initial_setup:
    - title: "Tracking Configuration"
      description: "GA4 used a combination of GTM and customer events script, and Google Ads used the Simprosys app."
    - title: "Tracking Method"
      description: "The client relied on client-side tracking, which is vulnerable to being blocked by ad blockers, iOS privacy restrictions, and other tracking prevention mechanisms. This results in lower data accuracy and weaker attribution across marketing platforms."
    - title: "GDPR Compliance"
      description: "Consent was managed using OneTrust, but user choices were not respected, and consent signals were not configured correctly. As a result, the setup was not GDPR compliant and led to data collection issues."
  solutions:
    - title: "Tracking Configuration"
      description: "All tracking was centralized using Google Tag Manager (GTM) to manage all tracking in one place. We also leveraged Stape's app to implement e-commerce dataLayers, which relies on customer events."
    - title: "Tracking Method"
      description: "A custom server-side tracking setup was implemented using Stape. This approach enhances data accuracy, improves attribution, provides more control over data, allows for data enrichment, and even slightly improves site speed."
    - title: "GDPR Compliance"
      description: "Consent Mode was implemented using Cookiebot as the CMP. This ensures GDPR compliance, keeps marketing platforms functioning correctly, and retains as much data as possible."
project_results:
  understanding_metrics:
    - description: "Data Accuracy: Measures the percentage of actual purchases that are successfully recorded in each platform. The data accuracy should be as close to 100% as possible, but we should also avoid inflated data."
    - description: "Attribution Improvement: Shows the percentage increase in properly attributed events after the project. It reflects how many more events are now correctly assigned to marketing channels instead of being classified as unattributed (e.g., Direct or Not Set)."
    - description: "Overcoming Tracking Restrictions: Represents the percentage of users who use a tracking prevention system. While not all of these users necessarily block tracking right now, it reflects the potential for data loss."
  data_accuracy:
    project_outcomes:
      - platform: "GA4"
        baseline: "295.6%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "99%"
        final_outcome_tone: "green"
        uplift: "Eliminated inflation"
        uplift_tone: "green"
      - platform: "Google Ads"
        baseline: "~174.4%"
        baseline_tone: "red"
        project_target: "90%"
        final_outcome: "~99%"
        final_outcome_tone: "green"
        uplift: "Eliminated inflation"
        uplift_tone: "green"
    industry_average_note: "* The industry average is 70%."
    consent_note: "** The final outcome was calculated before consent mode implementation."
    business_impact:
      - title: "Ad Performance"
        description: "With more conversion data, ad platforms can optimize targeting, bidding, and delivery more effectively, maximizing return on ad spend and reducing wasted budget."
      - title: "Data Analysis"
        description: "More data ensures we get the full picture, so we don't miss important insights and can more effectively analyze and optimize marketing and website performance."
  attribution_improvement:
    project_outcomes:
      - platform: "GA4"
        health: "Direct"
        baseline: "26.9%"
        baseline_tone: "yellow"
        project_target: "<25%"
        final_outcome: "20.1%"
        final_outcome_tone: "green"
        uplift: "+6.8% attributed events"
        uplift_tone: "green"
    business_impact:
      - title: "Ad Performance"
        description: "Accurate attribution allows ad platforms to allocate credit to the right touchpoints, improving campaign targeting, bidding, and budget allocation. This leads to better return on ad spend and more effective use of marketing resources."
      - title: "Data Analysis"
        description: "When attribution is accurate, businesses can make informed decisions based on reliable data, optimizing future campaigns and improving overall marketing strategy."
  overcoming_tracking_restrictions:
    use_tracking_prevention: "40.0%"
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
  review_text: "We were recommended Igor's services to help fix our GA4 tracking, which was throwing up a whole host of errors and incorrect data. Igor did a deep dive into our tracking setup, identified the root cause of the problems and reconfigured our tracking setup perfectly. He also integrated server side tracking and made sure we were fully GDPR compliant by reconfiguring our consent mode. A few months later and our tracking is perfect. Igor is a very clever guy and I thoroughly recommend him to anyone looking to improve their analytics/tracking setup."
  client_name: "Joe L."
  client_position: "Digital Marketing Expert"
---

Case study content is generated from this Markdown file.
