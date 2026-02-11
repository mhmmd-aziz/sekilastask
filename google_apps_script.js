/**
 * Google Apps Script Web App for File Upload
 * 
 * INSTRUCTIONS:
 * 1. Create a new Google Sheet or go to script.google.com
 * 2. Paste this code.
 * 3. Click "Deploy" -> "New Deployment"
 * 4. Select type "Web app"
 * 5. Description: "Sekilas Backup"
 * 6. Execute as: "Me" (your email)
 * 7. Who has access: "Anyone" (Anonymous) -> IMPORTANT so Laravel can call it without complex auth
 * 8. Copy the "Web App URL" and put it in your Laravel .env as GOOGLE_SCRIPT_URL
 */

function doPost(e) {
    try {
        // 1. Parsing Data
        var data = JSON.parse(e.postData.contents);
        var folderName = data.folderName || 'Sekilas Backup';
        var fileName = data.fileName;
        var fileData = data.fileData; // Base64 encoded string
        var mimeType = data.mimeType;

        // 2. Find or Create Folder
        var folders = DriveApp.getFoldersByName(folderName);
        var folder;

        if (folders.hasNext()) {
            folder = folders.next();
        } else {
            folder = DriveApp.createFolder(folderName);
        }

        // 3. Create File
        var decodedData = Utilities.base64Decode(fileData);
        var blob = Utilities.newBlob(decodedData, mimeType, fileName);
        var file = folder.createFile(blob);

        // 4. Set Public (Optional, easier for viewing)
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

        // 5. Return Response
        return ContentService.createTextOutput(JSON.stringify({
            status: 'success',
            fileId: file.getId(),
            webViewLink: file.getUrl(),
            folderId: folder.getId()
        })).setMimeType(ContentService.MimeType.JSON);

    } catch (err) {
        return ContentService.createTextOutput(JSON.stringify({
            status: 'error',
            message: err.toString()
        })).setMimeType(ContentService.MimeType.JSON);
    }
}
