# AI Job Agent 🚀

A comprehensive, locally-run AI automation bot and Next.js analytics dashboard designed to supercharge your job hunt. 

This project allows you to scrape LinkedIn for jobs, automatically score them based on your preferences, generate AI-tailored resumes for high-match jobs, and automatically track your applications in Google Sheets.

## Architecture

1. **Frontend Dashboard (`/app`)**: Built with Next.js 16 and Tailwind CSS. A beautiful glassmorphic UI to track your progress and manage your documents.
2. **Local Automation Engine (`/automation`)**: Built with Node.js and Playwright. Designed to run locally on your PC to avoid cloud-IP bans on LinkedIn.

---

## 🛠️ Step-by-Step Setup Guide

### Step 1: Install Dependencies
First, ensure you have installed all the necessary packages for both the Next.js frontend and the Node.js backend scripts.
```bash
npm install
npm install googleapis @google/genai dotenv playwright
npx playwright install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the root of your project:
```env
# AI Tailoring (Get a free API key from Google AI Studio)
GEMINI_API_KEY=your_gemini_api_key_here

# Google Sheets Tracker
GOOGLE_SHEET_ID=your_spreadsheet_id_here
```

### Step 3: Setup Google Sheets Tracker
To automatically log your applications to Google Sheets, you need a Service Account:
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project and enable the **Google Sheets API**.
3. Go to **Credentials** -> **Create Credentials** -> **Service Account**.
4. Create the account and generate a new **JSON Key**.
5. Save this downloaded file as `credentials.json` directly in the root of this project.
6. Open your Google Sheet, click **Share**, and share it with the `client_email` found inside your `credentials.json` file.

### Step 4: Create Your Master Resume
The AI needs a base resume to read from. Create a directory called `data/` in the root of your project, and add your resume as a markdown file.
```bash
mkdir data
touch data/master-resume.md
```
Paste your entire resume text into `master-resume.md`.

---

## 🚀 How to Run

### 1. View the Dashboard
To start the Next.js frontend and view your analytics dashboard:
```bash
npm run dev
```
Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) in your browser.

### 2. Run the Automation Bot
To start the LinkedIn scraper and apply bot, run:
```bash
node automation/linkedin.js
```
*Note: A Chromium browser will open. You have 10 seconds to manually log in to LinkedIn before the script begins evaluating and applying for jobs. Do not run this unattended on your primary account without extreme caution.*

---

## 🧠 Automation Modules Overview

- **`scorer.js`**: Calculates a Match Score. It adds points for tech stack keywords (React, Next.js) and instantly rejects jobs with keywords like "senior" or "5+ years".
- **`tailor.js`**: Connects to the Gemini AI API to dynamically generate a targeted, ATS-optimized version of your master resume based on the job description.
- **`tracker.js`**: Connects to Google Sheets via the `googleapis` package to log the Company, Role, Score, and Date Applied.
- **`linkedin.js`**: The orchestrator that uses Playwright to drive the browser, evaluate the jobs, and simulate the clicking of the "Easy Apply" flows.

---
*Disclaimer: Using automated scripts on LinkedIn violates their Terms of Service. Use at your own risk.*
