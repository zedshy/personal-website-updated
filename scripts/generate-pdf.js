const fs = require('fs');
const path = require('path');

// Simple HTML to PDF conversion using the browser's print functionality
// This creates a downloadable HTML file that users can print to PDF

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Zeshaan Qureshi - CV</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8fafc;
        }

        .cv-container {
            max-width: 210mm;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
            min-height: 100vh;
        }

        /* Header Styles */
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            text-align: center;
        }

        .header-content {
            max-width: 800px;
            margin: 0 auto;
        }

        .name {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            letter-spacing: -0.02em;
        }

        .title {
            font-size: 1.2rem;
            font-weight: 400;
            margin-bottom: 1.5rem;
            opacity: 0.95;
            line-height: 1.4;
        }

        .contact-info {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1.5rem;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.95rem;
        }

        .contact-item a {
            color: white;
            text-decoration: none;
        }

        /* Main Content */
        .main-content {
            padding: 2rem;
        }

        .section {
            margin-bottom: 2rem;
        }

        .section-title {
            font-size: 1.4rem;
            font-weight: 600;
            color: #2d3748;
            margin-bottom: 1rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e2e8f0;
        }

        .section-content {
            line-height: 1.7;
        }

        /* Skills Grid */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
        }

        .skill-category {
            background: #f7fafc;
            padding: 1.25rem;
            border-radius: 8px;
            border-left: 4px solid #667eea;
        }

        .skill-category h4 {
            color: #2d3748;
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
        }

        .skill-category ul {
            list-style: none;
        }

        .skill-category li {
            padding: 0.25rem 0;
            color: #4a5568;
            position: relative;
            padding-left: 1rem;
        }

        .skill-category li::before {
            content: "•";
            color: #667eea;
            font-weight: bold;
            position: absolute;
            left: 0;
        }

        /* Experience Styles */
        .experience-item {
            margin-bottom: 1.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid #e2e8f0;
        }

        .experience-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }

        .experience-header {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 1rem;
            margin-bottom: 0.75rem;
        }

        .experience-header h4 {
            font-size: 1.1rem;
            font-weight: 600;
            color: #2d3748;
            flex: 1;
            min-width: 200px;
        }

        .location {
            color: #667eea;
            font-weight: 500;
            font-size: 0.9rem;
        }

        .duration {
            background: #e2e8f0;
            color: #4a5568;
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
        }

        .experience-details {
            list-style: none;
            margin-left: 0;
        }

        .experience-details li {
            padding: 0.25rem 0;
            color: #4a5568;
            position: relative;
            padding-left: 1.25rem;
        }

        .experience-details li::before {
            content: "▸";
            color: #667eea;
            font-weight: bold;
            position: absolute;
            left: 0;
        }

        /* Education Styles */
        .education-item {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            background: #f7fafc;
            border-radius: 8px;
            border-left: 4px solid #667eea;
        }

        .education-item h4 {
            font-size: 1.1rem;
            font-weight: 600;
            color: #2d3748;
            flex: 1;
            min-width: 200px;
        }

        /* Print Styles */
        @media print {
            body {
                background: white;
            }
            
            .cv-container {
                box-shadow: none;
                max-width: none;
            }
            
            .header {
                background: #667eea !important;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
            
            .section-title {
                color: #2d3748 !important;
            }
            
            .skill-category {
                background: #f7fafc !important;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
            
            .education-item {
                background: #f7fafc !important;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
        }
    </style>
</head>
<body>
    <div class="cv-container">
        <!-- Header Section -->
        <header class="header">
            <div class="header-content">
                <h1 class="name">Zeshaan Qureshi</h1>
                <h2 class="title">Business & IT Consultant | Web3 & AI Strategist | Sales & Trading Specialist</h2>
                <div class="contact-info">
                    <div class="contact-item">
                        <span>📍 Staines-upon-Thames, UK</span>
                    </div>
                    <div class="contact-item">
                        <span>📞 07951466571</span>
                    </div>
                    <div class="contact-item">
                        <span>✉️ zedshy@gmail.com</span>
                    </div>
                    <div class="contact-item">
                        <a href="https://linkedin.com/in/zeshaan-qureshi-5839aa">LinkedIn: linkedin.com/in/zeshaan-qureshi-5839aa</a>
                    </div>
                    <div class="contact-item">
                        <a href="https://github.com/zedshy">GitHub: github.com/zedshy</a>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Professional Summary -->
            <section class="section">
                <h3 class="section-title">Professional Summary</h3>
                <div class="section-content">
                    <p>Forward-thinking Business & IT Consultant with 5+ years of experience at the intersection of technology, finance, AI, and Web3. I specialize in building intelligent, scalable solutions that bridge business strategy with emerging technologies. Recently, I have made significant progress in AI development, publishing open-source projects on GitHub, and using GPT-5 with Cursor to design and build web and mobile applications. I am also advancing in generative AI image prompting (MidJourney, Nano Banana) to create impactful digital assets that support branding, education, and trading ecosystems. Currently active in the fintech and blockchain sectors, I combine sales expertise, order-flow trading analytics, and AI innovation to drive growth, enhance decision-making, and unlock new opportunities.</p>
                </div>
            </section>

            <!-- Core Skills & Tools -->
            <section class="section">
                <h3 class="section-title">Core Skills & Tools</h3>
                <div class="section-content">
                    <div class="skills-grid">
                        <div class="skill-category">
                            <h4>AI & Development</h4>
                            <ul>
                                <li>GPT-5 Prompt Engineering (Cursor)</li>
                                <li>AI Agent & Workflow Automation (Make.com, n8n)</li>
                                <li>Web & Mobile App Development (Cursor, Stitches, Streamlit)</li>
                                <li>GitHub (Open-source repositories & project collaboration)</li>
                                <li>Python (trading analytics, blockchain integrations)</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Web3 & Technology</h4>
                            <ul>
                                <li>Blockchain Ecosystems (DeFi, NFTs, Smart Contracts)</li>
                                <li>CRM Systems & API Integrations</li>
                                <li>Front-End & Back-End Troubleshooting</li>
                                <li>Web Development (Vybewire.com, Nomad Stop, DrReady platform)</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Business & Strategy</h4>
                            <ul>
                                <li>Strategic Planning, Business Development, Sales & CRM</li>
                                <li>Digital Transformation Consulting</li>
                                <li>Public Speaking & Podcast Hosting</li>
                                <li>Team Leadership</li>
                            </ul>
                        </div>
                        <div class="skill-category">
                            <h4>Analytical & Trading</h4>
                            <ul>
                                <li>Institutional Trading & Order Flow Analysis (ES, NQ1, BTCUSD, XAUUSD)</li>
                                <li>VWAP Liquidity Sweeps, Footprint Charts, Cumulative Volume Delta (CVD)</li>
                                <li>Market Research, Risk Management & Trading Psychology</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Professional Experience -->
            <section class="section">
                <h3 class="section-title">Professional Experience</h3>
                <div class="section-content">
                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>Educate2Trade – Sales & Blockchain Analyst / Podcast Host</h4>
                            <span class="location">Staines, UK</span>
                            <span class="duration">2024 – Present</span>
                        </div>
                        <ul class="experience-details">
                            <li>Recruited and onboarded traders for the E2T trading floor, identifying talent and nurturing community growth.</li>
                            <li>Co-hosted a podcast with trader Chris Pollock to educate and engage the audience on trading, blockchain trends, and order flow methodologies.</li>
                            <li>Specialized in footprint chart analysis for BTCUSD and Web3-linked assets, bringing advanced insights to strategy meetings.</li>
                            <li>Supported lead generation, client strategy, and CRM tracking to enhance performance KPIs.</li>
                        </ul>
                    </div>

                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>ro10x – Founder</h4>
                            <span class="location">London</span>
                            <span class="duration">2024 – Present</span>
                        </div>
                        <ul class="experience-details">
                            <li>Spearheaded blockchain consultancy for clients seeking digital transformation via Web3 integration.</li>
                            <li>Designed and executed innovative go-to-market strategies, resulting in successful product launches.</li>
                            <li>Built strategic partnerships and managed growth analytics.</li>
                        </ul>
                    </div>

                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>Skybridge20 Ventures – Moderator</h4>
                            <span class="location">London</span>
                            <span class="duration">2022 – Present</span>
                        </div>
                        <ul class="experience-details">
                            <li>Ensured moderation compliance for blockchain communities and DeFi spaces.</li>
                            <li>Created user manuals and onboarding guides to streamline engagement.</li>
                            <li>Delivered feedback reports and drove improvement in team practices.</li>
                        </ul>
                    </div>

                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>ArkFi – Advisor</h4>
                            <span class="location">Remote</span>
                            <span class="duration">2022 – 2024</span>
                        </div>
                        <ul class="experience-details">
                            <li>Consulted on project direction and growth, focusing on blockchain compliance and business alignment.</li>
                        </ul>
                    </div>

                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>UTP – Business Development Manager</h4>
                            <span class="location">London</span>
                            <span class="duration">2019 – 2022</span>
                        </div>
                        <ul class="experience-details">
                            <li>Led client onboarding and retention, creating revenue-generating pipelines in financial services.</li>
                            <li>Drafted and implemented marketing campaigns aligned with department objectives.</li>
                            <li>Identified market gaps and advised senior stakeholders on diversification strategies.</li>
                        </ul>
                    </div>

                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>VybeWire – Founder</h4>
                            <span class="location">London</span>
                            <span class="duration">2017 – Present</span>
                        </div>
                        <ul class="experience-details">
                            <li>Launched a tech startup focused on digital engagement and analytics.</li>
                            <li>Oversaw marketing, operations, and infrastructure management.</li>
                        </ul>
                    </div>

                    <div class="experience-item">
                        <div class="experience-header">
                            <h4>Service Desk & Infrastructure Roles</h4>
                            <span class="location">Codestone, Timeless IMS, Spelthorne Council</span>
                            <span class="duration">2018 – 2024</span>
                        </div>
                        <ul class="experience-details">
                            <li>Provided Tier 1 and Tier 2 support, infrastructure analysis, and system troubleshooting across public and private sectors.</li>
                            <li>Managed deployments, patches, and CRM integration with technical teams.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <!-- Education -->
            <section class="section">
                <h3 class="section-title">Education</h3>
                <div class="section-content">
                    <div class="education-item">
                        <h4>Middlesex University – BA International Business</h4>
                        <span class="location">London, UK | 2012 – 2013</span>
                    </div>
                </div>
            </section>
        </main>
    </div>
</body>
</html>`;

// Write the HTML file to public directory
const publicDir = path.join(__dirname, '../public');
const htmlPath = path.join(publicDir, 'Zeshaan_Qureshi_CV.html');

fs.writeFileSync(htmlPath, htmlContent);
console.log('CV HTML file created successfully at:', htmlPath);
console.log('You can now access it at: http://localhost:3000/Zeshaan_Qureshi_CV.html');
console.log('Users can print this page to PDF using their browser\'s print function.');
