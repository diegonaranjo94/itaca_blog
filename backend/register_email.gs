function doPost(e) {
  try {
    // Parse the incoming request
    let email;
    
    if (e.postData && e.postData.contents) {
      const data = JSON.parse(e.postData.contents);
      email = data.email;
    } else if (e.parameter && e.parameter.email) {
      email = e.parameter.email;
    }
    
    // Basic validation
    if (!email || !isValidEmail(email)) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: false, error: "Invalid email" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Append to the sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([new Date(), email.trim().toLowerCase()]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Optional: test function you can run manually from the editor
function testAppend() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([new Date(), "test@example.com"]);
}