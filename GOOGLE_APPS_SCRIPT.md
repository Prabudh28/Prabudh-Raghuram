# Google Apps Script for Portfolio Contact Form → Google Sheets

## Setup Instructions

1. Create a Google Sheet named **"Portfolio Contact Responses"**
2. Add these headers in Row 1: `Timestamp | Name | Email | Message | Source`
3. Go to **Extensions → Apps Script**
4. Paste the code below and save
5. Click **Deploy → New deployment → Web app**
6. Set: Execute as **Me**, Who has access **Anyone**
7. Copy the Web App URL

## Apps Script Code

```javascript
/**
 * Google Apps Script - Portfolio Contact Form Handler
 * Paste this into the Script editor of your Google Sheet
 * Sheet name: "Portfolio Contact Responses"
 */

function doPost(e) {
  try {
    // Parse the incoming JSON
    var data = JSON.parse(e.postData.contents);
    
    // Extract fields with defaults
    var name = data.name || "Unknown";
    var email = data.email || "No email provided";
    var message = data.message || "No message";
    var source = data.source || "Portfolio";
    
    // Open the active spreadsheet and get the first sheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Append a new row
    sheet.appendRow([
      new Date(),   // Timestamp
      name,         // Name
      email,        // Email
      message,      // Message
      source        // Source
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", message: "Data saved" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Test function
function testDoPost() {
  var e = {
    postData: {
      contents: JSON.stringify({
        name: "Test User",
        email: "test@example.com",
        message: "This is a test message",
        source: "Portfolio"
      })
    }
  };
  var result = doPost(e);
  Logger.log(result.getContent());
}
```

## Frontend Integration (Optional)

If you want to also send to Google Sheets alongside MongoDB, add this to your contact form:

```javascript
// Replace with your deployed Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE";

// Send to Google Sheets (fire and forget, alongside MongoDB)
fetch(GOOGLE_SCRIPT_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  mode: "no-cors",
  body: JSON.stringify({ name, email, message, source: "Portfolio" })
});
```
