import os

services = [
  {
    "id": "web-development",
    "file": "service-web-development.html",
    "title": "Website Design & Development",
    "heroDesc": "Build high-converting, blazing-fast, mobile-first websites that turn visitors into loyal customers from the very first visit.",
    "contentTitle": "Transforming Clicks into Clients",
    "contentP1": "In today's digital landscape, your website is your most powerful asset. We don't just build beautiful web pages — we design immersive digital experiences optimized for conversion, speed, and seamless user interaction.",
    "contentP2": "Whether you are launching your first site or revamping an old one, our custom development ensures you rank higher structurally, load faster globally, and scale effortlessly as your business grows.",
    "img": "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&w=800&q=80",
    "features": [
      { "t": "Custom UI/UX", "d": "Stunning layouts mapped to your brand identity." },
      { "t": "Mobile-First Build", "d": "Perfectly responsive across phones, tablets & desktops." },
      { "t": "SEO Optimized", "d": "Built with structured data and technical SEO standards." },
      { "t": "Conversion Focused", "d": "Designed strategically to maximize lead generation." }
    ],
    "iconPaths": "<rect x='2' y='3' width='20' height='14' rx='2' ry='2'></rect><line x1='8' y1='21' x2='16' y2='21'></line><line x1='12' y1='17' x2='12' y2='21'></line>"
  },
  {
    "id": "lead-generation",
    "file": "service-lead-generation.html",
    "title": "Lead Generation System",
    "heroDesc": "Full-funnel Facebook & Google Ads with intelligent lead capture to flow ideal customers directly into your pipeline.",
    "contentTitle": "Predictable Growth on Demand",
    "contentP1": "Stop relying on referrals or unpredictable organic reach. Our lead generation systems leverage data-driven psychological hooks, aggressive A/B testing, and AI-optimized ad placement to ensure you get a consistent stream of hot leads.",
    "contentP2": "We build complete funnels that qualify traffic before they even speak to your sales team, ensuring higher closing rates and lower cost-per-acquisition (CPA).",
    "img": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&w=800&q=80",
    "features": [
      { "t": "Targeted Ad Campaigns", "d": "Google, Facebook, and LinkedIn ads dialed in for ROI." },
      { "t": "High-Converting Funnels", "d": "Landing pages designed to capture contact information." },
      { "t": "Lead Qualification", "d": "Pre-screening sequences to weed out tire kickers." },
      { "t": "CRM Integration", "d": "Leads drop directly into your sales pipeline instantly." }
    ],
    "iconPaths": "<circle cx='12' cy='12' r='10'></circle><circle cx='12' cy='12' r='6'></circle><circle cx='12' cy='12' r='2'></circle>"
  },
  {
    "id": "cro",
    "file": "service-cro.html",
    "title": "Conversion Rate Optimization",
    "heroDesc": "Turn existing traffic into revenue effortlessly. Data-driven optimizations that compound your business growth without spending more on ads.",
    "contentTitle": "Maximize Every Visitor",
    "contentP1": "Why spend more money to drive new traffic when your current traffic isn't converting? CRO is the science of analyzing user behavior, identifying friction points, and tweaking the design to maximize conversions.",
    "contentP2": "We deploy heatmaps, session recordings, and A/B testing to uncover hidden revenue levers on your website, turning missed opportunities into measurable profit.",
    "img": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&w=800&q=80",
    "features": [
      { "t": "A/B Testing", "d": "Rigorous testing of headlines, CTAs, and layouts." },
      { "t": "Heatmap Analysis", "d": "Seeing exactly where users click, scroll, and drop off." },
      { "t": "Speed Optimization", "d": "Cutting load times to drastically reduce bounce rates." },
      { "t": "Friction Removal", "d": "Streamlining checkout or contact forms for higher completion." }
    ],
    "iconPaths": "<polyline points='23 6 13.5 15.5 8.5 10.5 1 18'></polyline><polyline points='17 6 23 6 23 12'></polyline>"
  },
  {
    "id": "ai-automation",
    "file": "service-ai-automation.html",
    "title": "WhatsApp & AI Automation",
    "heroDesc": "Respond instantly 24/7. Auto-replies, follow-up sequences, and booking automation so you never lose a lead while you sleep.",
    "contentTitle": "Your Business. Always Awake.",
    "contentP1": "In the modern economy, speed is everything. If you don't respond to a lead in 5 minutes, your chances of closing them drop by 80%. Our WhatsApp and AI Automation systems act as your 24/7 digital reception desk.",
    "contentP2": "From warming up cold leads to scheduling appointments directly onto your calendar, we automate repetitive tasks so your team can focus on what matters: closing deals and fulfilling services.",
    "img": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&w=800&q=80",
    "features": [
      { "t": "Instant WhatsApp Replies", "d": "Engage leads immediately where they are most active." },
      { "t": "Automated Sequences", "d": "Drip campaigns that nurture leads over weeks." },
      { "t": "Calendar Integration", "d": "Let AI book strategy calls without lifting a finger." },
      { "t": "24/7 Customer Support", "d": "Train AI on your FAQs to handle basic queries instantly." }
    ],
    "iconPaths": "<polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2'></polygon>"
  },
  {
    "id": "branding",
    "file": "service-branding-ui.html",
    "title": "Branding & UI/UX Design",
    "heroDesc": "Premium visual identity that positions your business as a top-tier market leader. Build trust before you speak a word.",
    "contentTitle": "Design That Commands Authority",
    "contentP1": "Your brand is what people say about you when you're not in the room. We craft visual identities and user interfaces that radiate premium quality, trust, and undeniable authority.",
    "contentP2": "From pixel-perfect logo design to robust design systems and intuitive user interfaces, we ensure every touchpoint your customer has with your brand is flawless and memorable.",
    "img": "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&w=800&q=80",
    "features": [
      { "t": "Visual Identity", "d": "Logos, typography, and color palettes that stand out." },
      { "t": "UI/UX Design", "d": "Intuitive interface design that users love engaging with." },
      { "t": "Brand Guidelines", "d": "Comprehensive rules to keep your visuals consistent." },
      { "t": "Asset Creation", "d": "Social media kits and digital assets ready for launch." }
    ],
    "iconPaths": "<rect x='3' y='3' width='18' height='18' rx='2' ry='2'></rect><line x1='3' y1='9' x2='21' y2='9'></line><line x1='9' y1='21' x2='9' y2='9'></line>"
  },
  {
    "id": "growth-partnership",
    "file": "service-growth-partnership.html",
    "title": "Monthly Growth Partnership",
    "heroDesc": "An active co-growth partner. Continuous optimization, scaling, and strategy refinement every single month.",
    "contentTitle": "Scaling Together, Month Over Month",
    "contentP1": "Building the system is only step one. True exponential growth requires constant monitoring, tweaking, and aggressive scaling of what works. We don't just launch and leave — we partner with you for the long haul.",
    "contentP2": "As your Monthly Growth Partner, we handle your entire digital ecosystem. From updating your site and running the ads, to optimizing your automations based on real-world closing data.",
    "img": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&w=800&q=80",
    "features": [
      { "t": "Continuous Optimization", "d": "Monthly tweaks to keep CPA low and ROI high." },
      { "t": "Strategy Calls", "d": "Monthly or bi-weekly syncs to align on business goals." },
      { "t": "Ad Scaling", "d": "Aggressively pumping budget into winning campaigns." },
      { "t": "Full Tech Support", "d": "We handle server, automation, and website maintenance." }
    ],
    "iconPaths": "<path d='M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z'></path><path d='M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z'></path><path d='M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0'></path><path d='M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'></path>"
  }
]

for s in services:
    features_html = ""
    for f in s["features"]:
        features_html += f"""
          <div class="srv-fcard">
            <div class="icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3>{f['t']}</h3>
            <p>{f['d']}</p>
          </div>
        """

    sidebar_html = ""
    for osrv in services:
        active_class = 'active' if osrv['id'] == s['id'] else ''
        sidebar_html += f"""
        <li class="srv-item {active_class}">
          <a href="{osrv['file']}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{osrv['iconPaths']}</svg>
            {osrv['title']}
          </a>
        </li>
        """

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{s['title']} | QuantSync</title>
  <meta name="description" content="{s['heroDesc']}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="styles.css" />
  <link rel="icon" type="image/svg+xml" href="web_Q_logo.svg" />
</head>
<body>

<!-- Mobile Menu -->
<nav class="mobile-menu" id="mobileMenu">
  <button class="mobile-close" id="mobileClose">&#10005;</button>
  <a href="index.html">Home</a>
  <a href="index.html#services">Services</a>
  <a href="index.html#process">Process</a>
  <a href="about.html">About</a>
  <a href="contact.html">Contact</a>
</nav>

<!-- Navbar -->
<header class="navbar" id="navbar">
  <div class="container">
    <div class="navbar-inner">
      <a href="index.html" class="logo">
        <div class="logo-mark">Q</div>
        <span class="logo-name">QuantSync</span>
      </a>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="index.html#services" class="active">Services</a></li>
        <li><a href="index.html#process">Process</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <a href="contact.html" class="nav-cta">Collaborate With Us</a>
      <button class="hamburger" id="hamburger"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>

<main>
  <!-- Hero -->
  <section class="srv-hero">
    <div class="container">
      <div class="tag">Services / {s['title']}</div>
      <h1 class="display-title">{s['title']}</h1>
      <p class="srv-desc">{s['heroDesc']}</p>
    </div>
  </section>

  <!-- Content & Sidebar -->
  <section class="container srv-layout">
    
    <!-- Left Main Content -->
    <div class="srv-main">
      <h2>{s['contentTitle']}</h2>
      <p>{s['contentP1']}</p>
      <img src="{s['img']}" alt="{s['title']} - QuantSync" />
      <p>{s['contentP2']}</p>
      
      <div style="margin-top: 60px;">
        <h2>Our Services Include</h2>
        <div class="srv-features">
          {features_html}
        </div>
      </div>
    </div>

    <!-- Right Sidebar -->
    <aside class="srv-sidebar">
      <h3 class="srv-sidebar-title">More Services:</h3>
      <ul class="srv-list">
        {sidebar_html}
      </ul>

      <div style="margin-top:40px; padding:24px; background:linear-gradient(135deg,rgba(224,92,35,0.1) 0%,rgba(224,92,35,0.03) 100%); border:1px solid rgba(224,92,35,0.2); border-radius:12px; text-align:center;">
        <h4 style="color:var(--text); font-family:var(--font-display); font-size:18px; margin-bottom:12px;">Ready to Scale?</h4>
        <p style="color:var(--text-2); font-size:13px; margin-bottom:20px;">Book a free strategy session with our experts today.</p>
        <a href="contact.html" class="btn btn-orange" style="width:100%; justify-content:center;">Book Free Call &rarr;</a>
      </div>
    </aside>

  </section>
</main>

<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo"><div class="logo-mark">Q</div><span class="logo-name">QuantSync</span></a>
        <p>Growth systems that generate customers, scale businesses, and create lasting digital advantages. Built for ambitious companies.</p>
      </div>
      <div>
        <p class="footer-head">Company</p>
        <ul class="footer-links">
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2025 QuantSync. All rights reserved.</span>
      <span>Built to help businesses grow.</span>
    </div>
  </div>
</footer>

<div id="page-overlay"></div>

<script src="script.js"></script>
</body>
</html>"""

    with open(s["file"], "w", encoding="utf-8") as f:
        f.write(html)

print("HTML files generated successfully.")
