require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { GoogleGenAI } = require('@google/genai'); // Assuming they use Gemini API since it's free

/**
 * Resume Tailoring Module
 */

async function tailorResume(jobDescription, targetRole) {
  try {
    const masterResumePath = path.join(__dirname, '..', 'data', 'master-resume.md');
    
    // Check if data dir and master resume exist
    if (!fs.existsSync(masterResumePath)) {
      console.warn('Master resume not found. Please create data/master-resume.md');
      return null;
    }

    const masterResume = fs.readFileSync(masterResumePath, 'utf8');

    // Initialize AI Client
    // Fallback if no API key is provided for demonstration
    if (!process.env.GEMINI_API_KEY) {
      console.warn('No GEMINI_API_KEY found in .env. Returning master resume.');
      return masterResume;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `
      You are an expert technical recruiter and resume writer.
      
      Task: Tailor my resume for this job description while keeping it ATS optimized and truthful.
      Do not invent experience I don't have. Highlight the skills that match the job description.
      
      Job Description:
      ${jobDescription}
      
      My Master Resume:
      ${masterResume}
      
      Output the tailored resume in Markdown format.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const tailoredResume = response.text;

    // Save the tailored resume
    const outputDir = path.join(__dirname, '..', 'data', 'tailored');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const sanitizedRole = targetRole.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const outputPath = path.join(outputDir, `tailored_${sanitizedRole}_${Date.now()}.md`);
    fs.writeFileSync(outputPath, tailoredResume);
    
    console.log(`Tailored resume saved to ${outputPath}`);
    return tailoredResume;

  } catch (error) {
    console.error('Error tailoring resume:', error);
    return null;
  }
}

module.exports = { tailorResume };
