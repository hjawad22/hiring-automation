# Hiring Automation — Email Trigger Workflow

A Google Apps Script automation built for a client to streamline their hiring process. When a candidate submits a Google Form to register for an orientation session, the script automatically schedules and sends a personalized reminder email one day before their selected date.

> **Note:** This project was built for a real client. All sensitive information (names, emails, company details) has been replaced with placeholders to protect privacy.

---

## What It Does

- Listens for Google Form submissions via an `onFormSubmit` trigger
- Extracts applicant name, email, and selected orientation date
- Schedules a time-based trigger to fire one day before the orientation
- Sends a personalized HTML email reminder to the applicant
- Manages trigger lifecycle to prevent duplicate emails

---

## Problem It Solved

The client was manually following up with every job applicant who registered for orientation — a slow, inconsistent process that relied on someone remembering to send emails. This automation eliminated that manual step entirely, ensuring every applicant received a timely, professional reminder without any human intervention.

---

## Tech Stack

- **Google Apps Script** (JavaScript)
- **Google Forms** — form submission trigger
- **Gmail API** via `GmailApp`
- **PropertiesService** — persists applicant data between trigger executions
- **ScriptApp** — manages time-based triggers dynamically

---

## How It Works

```
Applicant submits Google Form
        ↓
Form response is saved to linked Google Sheet
        ↓
sendEmail() fires via onFormSubmit trigger
        ↓
Applicant data extracted from Sheet via namedValues object
        ↓
Applicant data stored in ScriptProperties
        ↓
Time-based trigger created for 1 day before orientation date
        ↓
sendReminderEmail() fires on scheduled date
        ↓
Personalized HTML email sent to applicant via GmailApp
```

---

## Setup

1. Open [Google Apps Script](https://script.google.com) and create a new project
2. Paste the contents of `Code.gs` into the editor
3. Replace all placeholder values (marked with `YOUR_...`) with your own:
   - Company name, logo URL, website
   - Hiring manager name, email, phone, title
   - Secondary contact name and email
   - Company address
4. Link the script to your Google Form:
   - In the Apps Script editor go to **Triggers** → **Add Trigger**
   - Set function to `sendEmail`
   - Set event source to **From spreadsheet** or **From form**
   - Set event type to **On form submit**
5. Grant the required permissions when prompted

---

## Author

Built by Houda Jawad — [LinkedIn](https://www.linkedin.com/in/houda-jawad/)
