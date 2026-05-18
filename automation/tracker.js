const axios = require('axios');
require('dotenv').config();

/**
 * Supabase Application Tracker
 */

/**
 * Sends application data to the local Next.js API route which saves it in Supabase
 * @param {Object} data 
 * @param {string} data.company
 * @param {string} data.role
 * @param {number} data.matchScore
 * @param {string} data.jobUrl
 * @param {string} data.resumePath
 */
async function trackApplication(data) {
  try {
    const payload = {
      company: data.company,
      role: data.role,
      score: data.matchScore,
      link: data.jobUrl
    };

    // Assuming the Next.js app is running on localhost:3000 during automation
    const response = await axios.post('http://localhost:3000/api/add-job', payload);

    if (response.data.success) {
      console.log(`✅ Application for ${data.company} tracked in Supabase!`);
      return true;
    } else {
      console.warn(`⚠️ Failed to track application in Supabase:`, response.data.error);
      return false;
    }

  } catch (error) {
    // Check if the error is a connection refused (Next.js server not running)
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Could not connect to local API. Ensure `npm run dev` is running on port 3000!');
    } else {
      console.error('❌ Error appending to Supabase via API:', error.message);
    }
    return false;
  }
}

module.exports = { trackApplication };
