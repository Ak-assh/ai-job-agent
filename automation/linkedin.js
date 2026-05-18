const { chromium } = require('playwright');
const { calculateMatchScore } = require('./scorer');
const { tailorResume } = require('./tailor');
const { trackApplication } = require('./tracker');
require('dotenv').config();

/**
 * Main LinkedIn Automation Script
 */

async function runLinkedInAutomation() {
  console.log('🚀 Starting AI Job Agent...');
  
  const browser = await chromium.launch({
    headless: false // Keep true for background, false to watch it work
  });
  
  // Use persistent context to keep login state if needed, but for now we use newContext
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Navigating to LinkedIn...');
    await page.goto('https://www.linkedin.com/jobs/search/?keywords=React%20Developer&f_AL=true');
    
    // NOTE: In a real scenario, you need to log in manually first, or load cookies.
    // Assuming the user handles login or we pause here for manual login:
    console.log('⚠️ Please ensure you are logged in. Waiting 10 seconds...');
    await page.waitForTimeout(10000);

    // MOCK DATA for demonstration purposes (since scraping live without auth is flaky)
    // In production, we would use page.$$() to extract these from the DOM.
    const mockJobs = [
      {
        company: 'Vercel',
        role: 'Frontend Engineer',
        url: 'https://linkedin.com/jobs/view/9999',
        description: 'Looking for a React and Next.js expert to join our team. TypeScript is required. Great opportunity for a fresher looking to build fast web apps.',
      },
      {
        company: 'Tech Startup Inc',
        role: 'Frontend React Developer',
        url: 'https://linkedin.com/jobs/view/1234',
        description: 'We are looking for a fresher or entry-level React and Next.js developer. No experienced engineers.',
      },
      {
        company: 'Enterprise Corp',
        role: 'Senior Java Developer',
        url: 'https://linkedin.com/jobs/view/5678',
        description: 'Requires 5+ years of Java-only experience. React is a plus.',
      }
    ];

    for (const job of mockJobs) {
      console.log(`\n🔍 Evaluating: ${job.role} at ${job.company}`);
      
      // 1. Score the Match
      const { score, rejected, reason } = calculateMatchScore(job.role, job.description);
      
      if (rejected) {
        console.log(`❌ Rejected: ${reason}`);
        continue;
      }

      console.log(`✅ Passed! Match Score: ${score}/100`);

      // 2. Tailor Resume (if API key exists)
      console.log('🤖 Tailoring resume via AI...');
      const tailoredResume = await tailorResume(job.description, job.role);
      
      let resumePath = 'default';
      if (tailoredResume) {
        resumePath = `data/tailored/tailored_${job.role.replace(/\s+/g, '_').toLowerCase()}.md`;
      }

      // 3. Easy Apply Automation (Placeholder for Playwright clicking logic)
      console.log('🖱️ Clicking Easy Apply (Simulation)...');
      await page.waitForTimeout(1000);
      console.log('📝 Auto-filling forms (Simulation)...');
      await page.waitForTimeout(1000);
      
      // 4. Track in Google Sheets
      console.log('📊 Logging to Google Sheets...');
      await trackApplication({
        company: job.company,
        role: job.role,
        matchScore: score,
        jobUrl: job.url,
        resumePath: resumePath
      });

      console.log(`🎉 Application for ${job.company} completed successfully!`);
    }

  } catch (error) {
    console.error('❌ Error during LinkedIn automation:', error);
  } finally {
    console.log('\nClosing browser...');
    await browser.close();
  }
}

if (require.main === module) {
  runLinkedInAutomation();
}

module.exports = { runLinkedInAutomation };
