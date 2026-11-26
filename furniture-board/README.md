# Furniture board back end (Google Sheets + Forms + Apps Script)

`Code.gs` turns one Google Sheet into the furniture board's back end. Run it once and it creates:

- **Three Google Forms:** *Sell or give away an item*, *Request an item*, and *Update a listing or request* (people reach the last one through links in their emails, already filled in).
- **Tabs in the sheet:** Listings, Requests, Public (safe to publish), Dashboard, Settings, Log, and one response tab per form.
- **Automatic emails and a daily check** (details below).

## Set it up (about 10 minutes)

1. **Create a blank Google Sheet.** Use a Harvard Google account if you have one, so the board belongs to Harvard rather than a personal account. Name it something like *Furniture board*.
2. **Add the script.** In the sheet, open **Extensions → Apps Script**. Delete the sample code, paste all of `Code.gs`, and click **Save**.
3. **Run setup.** In the function menu at the top, choose **setup**, then click **Run**.
   - Google asks you to approve permissions: see and edit this spreadsheet, create and edit Google Forms, send email as you, and run the script on a schedule.
   - If you see *Google hasn't verified this app*, click **Advanced → Go to (project name)**. It's your own script.
4. **Get the form links.** Go back to the sheet and open the **Settings** tab. The three form links are there. Reload the sheet to see the **Furniture board** menu.
5. **Publish only the Public tab** (for the website): **File → Share → Publish to web**, choose **Public** and **Comma-separated values (.csv)**, then **Publish**. Copy the link; the website needs it.
6. **Test it.** Post an item with the Sell form using your Harvard email, then request it from a teammate's Harvard email, and confirm it with the link in your email.

## Connect it to the website

The furniture page reads its settings from `website/assets/furniture-config.js`. Fill in these links from the Google Sheet:

| In `furniture-config.js` | Where to find it |
|---|---|
| `csvUrl` | The link from **File → Share → Publish to web** for the **Public** tab, as **Comma-separated values (.csv)** |
| `requestTemplate` | Settings tab, the value next to **Request link template** |
| `sellFormUrl` | Settings tab, the value next to **Sell form link** |
| `reportTemplate` | Settings tab, the value next to **Report link template** (leave empty to hide the Report links) |

Once those are filled in, the furniture page:

- shows real listings from the Public tab;
- marks items "On hold" or "Reserved" while a request is open;
- gives each available item a **Request this item** button that opens the request form with the listing ID and the student's signed-in Harvard email already filled in;
- shows the Google sell form on the **Sell something** tab;
- adds a **Report** link to each listing and a **Report a problem** link above the board.

New posts take a few minutes to appear, because Google refreshes published sheets every few minutes. If the sheet can't be reached, or `csvUrl` is empty, the page shows the sample listings.

If you ran setup before the request form could prefill the email, paste the newest `Code.gs` and run **setup** again. It keeps your data and forms and only refreshes the links on the Settings tab.

## Add photos (optional, about 5 minutes)

Google doesn't let scripts create upload questions, so this one is added by hand.

1. **Update the script.** In the sheet, open **Extensions → Apps Script**, replace the code with the newest `Code.gs`, and click **Save**.
2. **Approve Google Drive access.** Choose the function **setup** and click **Run**. Google asks you to approve again, this time including Google Drive. Setup keeps your data and adds a **Photo preview** column at the end of Listings.
3. **Add the upload question.** Open the **Sell** form (link on the Settings tab), then click **Edit**, which is the pencil icon.
   1. Click the **Photo link (optional)** question, then **+** in the side toolbar to add a question below it.
   2. Change the question type to **File upload** and click **Continue**.
   3. Title it exactly: `Photos (optional)`
   4. Turn on **Allow only specific file types → Image**, set **Maximum number of files** to **3**, and **Maximum file size** to **10 MB**.
   5. In the question's ⋮ menu, choose **Description** and paste: *Up to 3 photos of the item. Don't include people, mail, or anything that shows your address.*
   6. Leave the question optional.
4. **Test it.** Post an item with a photo. Within about 5 minutes you should see a thumbnail in the **Photo preview** column and the photo on the website card.

What the script does with each upload:

- **Rename:** Google names uploads after the person who sent them, so the script renames each photo to the listing ID (for example `F-009-1.jpg`).
- **Share:** it makes the photo viewable by link and saves the link in **Photo link**, which the website reads.
- **Hide:** when a listing is sold, withdrawn, completed or expired, it makes the photos private again.

Uploads are stored in a folder in the Google Drive of the account that owns the form, and they count toward that account's storage. With upload questions, sellers must sign in to Google to post. The text **Photo link** question still works for anyone who would rather paste a link. If a Harvard Google account owns the sheet and Harvard blocks "anyone with the link" sharing, photos will stay private and the website will show the category icon instead.

## Report a problem

Every listing on the website has a **Report** link, and there is a general **Report a problem** link above the board. The confirmation, request and introduction emails carry the same link. Each opens the **Report a problem** form with the listing ID and the student's Harvard email already filled in. The student picks a reason, says what happened, and says whether they are the buyer, the seller or someone else.

What the script does with a report:

| Situation | What happens |
|---|---|
| Any report | New row on the private **Reports** tab as **New**. The team gets an email with the details and the reporter gets a copy. |
| Reason is a scam or rude, threatening or unsafe behavior | The listing is **Under review** straight away, so it drops off the website. The seller is told it's paused, but not why or by whom. |
| Two different students report the same listing | Same as above. Change the number on the Settings tab. |
| The same student reports the same listing again | Added to their first report, so it doesn't count twice. |
| The seller reports the buyer on their own listing | The team is told; the listing is not paused. |
| No listing ID (for example, a website problem) | Recorded and sent to the team. |

**Reviewing a paused listing.** Look at the report on the Reports tab, then use one of these from the **Furniture board** menu:

- **Restore a listing after review** puts it back on the board, with any open request kept, and tells the seller.
- **Remove a listing after review** takes it off for good, cancels any open request (the buyer is told not to send money), makes the photos private, and tells the seller.

Both mark the listing's open reports **Resolved**. For a report that didn't pause anything, set its **Status** to **Resolved** or **Dismissed** with the dropdown and add a note in **Team notes**.

**Who gets the team email.** Reports go to **Team contact email** on the Settings tab. If that's empty, they go to the Google account that owns the sheet.

**Turning it on in an existing sheet.** Paste the newest `Code.gs` into Apps Script and run **setup** again. Setup keeps your data, adds the Reports tab and the Report form, and puts the form's links on the Settings tab. Then copy **Report link template** into `reportTemplate` in `website/assets/furniture-config.js`.

**Optional screenshot question.** Like photos, upload questions have to be added by hand. If you want one, add a **File upload** question titled exactly `Screenshot (optional)` to the Report form. Screenshots stay private; they are only renamed to the report ID.

## How it works

| Step | What happens | Who is emailed |
|---|---|---|
| Seller posts | New row on Listings as **Available**, with a private manage code | Seller: confirmation with links to mark sold or withdraw |
| Buyer requests | New row on Requests as **Pending**; the listing becomes **Requested** | Seller: confirm or decline links. Buyer: a cancel link. No emails are shared yet. |
| Seller confirms | Request **Confirmed**, listing **Reserved** | Each gets an introduction email with the other's name and email; *Reply* goes to the other person |
| Seller declines, or buyer cancels | Listing back to **Available** | The other person |
| Seller marks sold elsewhere or withdraws | Listing closed; any open request cancelled | Seller, and the buyer if there was one |
| After the buyer arrives | Daily check asks both "Did the handoff happen?" (once) | Buyer and seller |
| Someone reports the handoff | **Completed**, or back to Available if it fell through | Both |

The daily check (about 8am) also:

- **Releases unanswered requests:** a request the seller hasn't answered within 5 days goes back on the board.
- **Reminds sellers:** a seller gets one reminder 3 days before the pick-up-by date.
- **Expires listings:** a listing whose pick-up-by date has passed is taken off the board.

You can change these timings on the Settings tab. The **Dashboard** tab counts listings and requests by status. Its **Completed** count is the number of items that actually changed hands.

## Privacy

- **Private tabs:** Listings and Requests hold names, Harvard emails and manage codes. Share the spreadsheet with the team only, and never publish any tab except **Public**, which has no names, emails or codes.
- **When emails are shared:** buyer and seller see each other's email only after the seller confirms.
- **Manage links:** the links in emails contain a private code, so only the seller can change a listing and only the buyer can cancel their request. Don't forward those emails.
- **Harvard check:** the forms only accept Harvard addresses, by checking the ending. If the sheet belongs to a Harvard Google Workspace account, set *Require Harvard Google sign-in* to **Yes** on the Settings tab before running setup; Google then confirms each person's address.
- **Log tab:** records what happened by ID only, with no names or emails.
- **Reports:** the Reports tab holds the reporter's email, so it's private like Listings. The person who was reported is never told who reported them, and the Log records report IDs only.
- **Photos:** uploaded photos are public by link while the listing is on the board, and private again once it ends. Sellers are asked not to include people or anything that shows their address.

## Limits and fixes

- **Email quota:** the script sends email from the account that ran setup. Google limits how many emails a script can send each day: roughly 100 recipients for a personal account, more for Workspace. That's plenty for one arrival season.
- **Something broke:** open **Extensions → Apps Script → Executions** to see errors. **Furniture board → Run setup** repairs missing tabs, forms or triggers without deleting data.
- **Changing a form question:** don't rename questions in the forms; the script reads answers by question title. Adding new questions is fine.

## Testing

`test/harness.js` runs the whole flow against simulated Google services: setup, posting, photo uploads, reports, requests, confirm, decline, cancel, handoff, reminders, expiry, and attempts to act without the right code. Run it with `node test/harness.js`; it doesn't touch Google.
