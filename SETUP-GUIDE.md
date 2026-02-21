# Ri-eat Admin Backend — One-Time Setup Guide

This guide connects your Ri-eat website to a Google Sheet so every order is
automatically saved and visible from the Admin Dashboard.

Total time: ~5 minutes.

---

## Step 1 — Create the Google Sheet

1. Go to [https://sheets.google.com](https://sheets.google.com)
2. Click **+ Blank** to create a new sheet
3. Rename it **"Ri-eat Orders"** (click the tab name at the bottom)
4. **Add headers** in Row 1 — type each value in the corresponding cell:

   | A | B | C | D | E | F | G | H |
   |---|---|---|---|---|---|---|---|
   | Order ID | Timestamp | Customer Name | Phone | Address | Items | Total (₹) | Status |

5. **Freeze Row 1**: View → Freeze → 1 row

---

## Step 2 — Open Apps Script

1. In the Google Sheet, click **Extensions → Apps Script**
2. A new tab will open with a code editor
3. **Delete all existing code** in the editor (select all → Delete)
4. **Paste the following code** exactly as shown:

```javascript
// ========= Ri-eat Order Backend — Google Apps Script =========
const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    // ── STATUS UPDATE (from admin dashboard clicking the status badge) ──────
    if (data.action === 'updateStatus') {
      const allRows = sheet.getDataRange().getValues();
      // Column A (index 0) = Order ID, Column H (index 7) = Status
      for (let i = 1; i < allRows.length; i++) {
        if (String(allRows[i][0]) === String(data.orderId)) {
          sheet.getRange(i + 1, 8).setValue(data.status); // col 8 = Status
          return ContentService
            .createTextOutput(JSON.stringify({ success: true, updated: true }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
      // Order ID not found — return gracefully, do NOT append a new row
      return ContentService
        .createTextOutput(JSON.stringify({ success: false, reason: 'Order ID not found' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // ── NEW ORDER (from customer placing an order on the website) ────────────
    sheet.appendRow([
      data.orderId || '',
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.phone || '',
      data.address || '',
      (data.items || []).map(i => `${i.name} x${i.quantity}`).join(', '),
      data.total || 0,
      'New'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  const headers = rows[0];
  const orders = rows.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
  return ContentService
    .createTextOutput(JSON.stringify({ orders }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

5. Click **Save** (Ctrl+S or the save icon) — name the project **"Ri-eat Backend"**

---

## Step 3 — Deploy as Web App

1. Click the blue **Deploy** button → **New deployment**
2. Click the gear icon ⚙ next to "Select type" → choose **Web app**
3. Fill in the settings:
   - **Description**: `Ri-eat Order Backend`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` ← **Important!**
4. Click **Deploy**
5. Click **Authorize access** → choose your Google account → Allow
6. Copy the **Web App URL** (it looks like: `https://script.google.com/macros/s/AKfycbXXXXXX.../exec`)

---

## Step 4 — Paste the URL into the Website

1. Open `d:\Ri-eat\script.js` in your editor
2. Find this line near the top of the file:

   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```

3. Replace `YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with the URL you copied

4. **Save** `script.js`

---

## Step 5 — Test It

1. Open `index-clean.html` in your browser (or your live website)
2. Add a product to the cart → fill in your name/phone/address → click **Confirm Order**
3. Open the Google Sheet — you should see a new row appear within **1–2 seconds**! 🎉

---

## Step 6 — Open the Admin Dashboard

1. Open `admin.html` in your browser
2. Enter the password: **`rieat2024`**
3. Your orders will load automatically and refresh every **15 seconds**

> **To change the admin password**, open `admin-script.js` and change the value of `ADMIN_PASSWORD`.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Orders not appearing in sheet | Check that `Who has access` is set to `Anyone` in your deployment |
| "Order sync failed" in console | Re-deploy the script (Deploy → Manage deployments → Edit → New version) |
| Admin dashboard shows no orders | Make sure the URL in `script.js` matches your deployed Web App URL |
| Permission denied error | Re-run authorization: Extensions → Apps Script → Run `doGet` manually → Authorize |

---

## Notes

- **Privacy**: Orders are stored in your private Google account. Only you can access the sheet.
- **No payment data** is stored — only name, phone, address, and items.
- **Free**: Google Apps Script is free for standard usage (up to 20,000 requests/day).
