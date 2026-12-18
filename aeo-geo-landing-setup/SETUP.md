# Connecting the landing page form (about 10 minutes, no coding)

The form on the landing page needs a place to send leads. This small script, which lives in your own
Google account, saves each lead as a row in a Google Sheet and emails it to you.

## Part 1: create the Sheet and paste the script
1. Go to https://sheets.new (this opens a blank Google Sheet in the Google account you want to own the leads).
2. Name it "AEO GEO Leads".
3. In the Sheet menu choose **Extensions > Apps Script**.
4. Delete the sample code in the editor, then open `Code.gs` (in this folder) and paste ALL of it in.
5. Check the first line `NOTIFY_EMAIL` is the address you want leads emailed to. Click the disk icon to save.

## Part 2: publish it
1. Top right, click **Deploy > New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**. ("Anyone" is needed so visitors' browsers can send the form. They can only add leads, never read them.)
4. Click **Deploy**. Google asks you to authorise it: choose your account, then **Advanced > Go to project (unsafe) > Allow**. This is normal for your own scripts.
5. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/...`).

## Part 3: connect it to the page
Send me the Web app URL (Google Analytics is already connected; send the ChatGPT Ads pixel ID when you have it) and I will
put them into the page. They go in the `RK` block near the end of `public/aeo-geo-consultant/index.html`.

## Test
Submit the live form once with your own details. You should get an email and see a new row in the "Leads" tab.
If you later edit the script, use **Deploy > Manage deployments > Edit > New version** so the change goes live.
