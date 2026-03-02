/**
 * Hiring Automation - Email Trigger Workflow
 * Built with Google Apps Script
 *
 * Triggered on Google Form submission.
 * Schedules a personalized reminder email to the applicant
 * one day before their selected orientation date.
 */

const sendEmail = e => {
  const data = e.namedValues;
  let recipientName = data['Full Name'][0];
  let recipient = data['Email Address'][0];
  let selectedDate = data['What days will you attend?'][0];

  console.log("Recipient Name:", recipientName);
  console.log("Recipient Email:", recipient);
  console.log("Selected Date:", selectedDate);

  const properties = PropertiesService.getScriptProperties();

  // Fallback to stored properties if form data is missing
  if (!recipientName) {
    recipientName = properties.getProperty('recipientName');
    console.log("Retrieved Recipient Name from Properties:", recipientName);
  }
  if (!recipient) {
    recipient = properties.getProperty('recipient');
    console.log("Retrieved Recipient Email from Properties:", recipient);
  }
  if (!selectedDate) {
    selectedDate = properties.getProperty('selectedDate');
    console.log("Retrieved Selected Date from Properties:", selectedDate);
  }

  if (!recipientName || !recipient || !selectedDate) {
    console.error("Missing required information");
    return;
  }

  const parseDate = dateString => new Date(dateString);
  const parsedDate = parseDate(selectedDate);


  if (!isNaN(parsedDate)) {
    // Schedule reminder for one day before orientation
    const triggerDate = new Date(parsedDate);
    triggerDate.setDate(triggerDate.getDate() - 1);
    console.log("Trigger Date:", triggerDate);

    // Store applicant data for use in reminder
    properties.setProperty('recipientName', recipientName);
    properties.setProperty('recipient', recipient);
    properties.setProperty('selectedDate', selectedDate);

    // Remove any existing trigger to avoid duplicates
    const existingTriggerId = properties.getProperty('triggerId');
    if (existingTriggerId) {
      const allTriggers = ScriptApp.getProjectTriggers();
      for (let i = 0; i < allTriggers.length; i++) {
        if (allTriggers[i].getUniqueId() === existingTriggerId) {
          ScriptApp.deleteTrigger(allTriggers[i]);
          break;
        }
      }
    }

    // Create new time-based trigger
    const newTrigger = ScriptApp.newTrigger('sendReminderEmail')
      .timeBased()
      .at(triggerDate)
      .create();

    properties.setProperty('triggerId', newTrigger.getUniqueId());
  } else {
    console.log("Invalid date format:", selectedDate);
  }
};

const sendReminderEmail = () => {
  const properties = PropertiesService.getScriptProperties();
  const recipientName = properties.getProperty('recipientName');
  const recipient = properties.getProperty('recipient');
  const selectedDate = properties.getProperty('selectedDate');

  console.log("Sending email to:", recipient);
  console.log("Recipient Name:", recipientName);
  console.log("Selected Date:", selectedDate);

  if (!recipientName || !recipient || !selectedDate) {
    console.error("Missing required properties");
    return;
  }

  // Replace with your company's logo URL and website
  const companyLogo = "YOUR_COMPANY_LOGO_URL";
  const companyWebsite = "YOUR_COMPANY_WEBSITE_URL";

  // Replace placeholder contact info with your own
  const hiringManagerName = "YOUR_NAME";
  const hiringManagerEmail = "you@yourcompany.com";
  const hiringManagerPhone = "YOUR_PHONE_NUMBER";
  const hiringManagerTitle = "YOUR_TITLE";
  const secondaryContactName = "SECONDARY_CONTACT_NAME";
  const secondaryContactEmail = "secondary@yourcompany.com";
  const companyName = "YOUR_COMPANY_NAME";
  const companyAddress = "YOUR_COMPANY_ADDRESS";

  const body = `
    <p>Hey there ${recipientName},</p>
    <p>My name is ${hiringManagerName}, I am responsible for overseeing our hiring process at ${companyName}. 
    I saw you submitted an application and registered for our upcoming orientation on ${selectedDate}.</p>
    <p>I am eager for you to meet our team! If you have any questions, or need to reschedule or cancel 
    your orientation, please feel free to contact me at 
    <a href="mailto:${hiringManagerEmail}">${hiringManagerEmail}</a> 
    or reach out to my associate, ${secondaryContactName}, at 
    <a href="mailto:${secondaryContactEmail}">${secondaryContactEmail}</a>.</p>
    <p>Best regards,</p>
    <div style="font-size: small;">
      <p style="color: rgb(0, 93, 171);">${hiringManagerName.toUpperCase()}, ${hiringManagerTitle.toUpperCase()}</p>
      <p>${hiringManagerPhone} | <a href="mailto:${hiringManagerEmail}">${hiringManagerEmail.toUpperCase()}</a></p>
      <p>${companyName}</p>
      <p>${companyAddress}</p>
    </div>
    <p><a href="${companyWebsite}"><img src="${companyLogo}" alt="Company Logo" width="100"></a></p>
  `;

  const options = { htmlBody: body };

  try {
    GmailApp.sendEmail(
      recipient,
      `${companyName}: Job Opportunity - We are Looking Forward to Meeting You`,
      '',
      options
    );
    console.log("Email sent successfully to:", recipient);
  } catch (error) {
    console.error("Failed to send email to:", recipient, "Error:", error.message);
  }
};
