# Furniture board back end

This folder has the code behind the furniture board on our website. Everything runs on a Google Sheet, four Google Forms and one Apps Script file (`Code.gs`). There's no server and nothing to pay for.

The short version: sellers post with a form, buyers request with a form, and the script keeps the sheet up to date and sends the emails in between. The website reads one tab of the sheet (Public) to show what's available.

## Setting it up

This takes about 10 minutes the first time.

1. Make a blank Google Sheet. Ideally use a Harvard Google account so the board doesn't live in someone's personal Drive. We called ours "Furniture Board".
2. In the sheet, go to Extensions → Apps Script. Delete the sample code, paste in all of `Code.gs` and save.
3. Pick `setup` from the function dropdown and click Run. Google will ask for a bunch of permissions (the sheet, Forms, Drive, sending email, running on a schedule). If it says "Google hasn't verified this app", click Advanced and then "Go to (project name)". That warning shows up for any script you write yourself.
4. Go back to the sheet and refresh it. You should now have a "Furniture board" menu and a Settings tab with all the form links.
5. Publish the Public tab so the website can read it: File → Share → Publish to web, pick **Public** (not the whole document) and **Comma-separated values (.csv)**, then Publish. Keep that link.
6. Try it out: post something with the Sell form, request it from a teammate's Harvard email, then confirm it from the link in your email. If you want test data, use Furniture board → Add 7 sample listings. There's also a menu item to remove them again.

Setup is safe to run again. It keeps your data and only adds whatever is missing, so it's also the fix if a tab, form or trigger gets deleted.

## Connecting the website

The website gets its links from `website/assets/furniture-config.js`. There are four things to fill in:

- `csvUrl`: the published Public tab link from step 5
- `requestTemplate`: "Request link template" on the Settings tab
- `sellFormUrl`: "Sell form link" on the Settings tab
- `reportTemplate`: "Report link template" on the Settings tab (leave it empty and the Report links just won't show)

After that the furniture page shows real listings, with a Request button on each one that opens the request form with the listing ID and the student's email already filled in. The Sell tab shows the Google form, and every listing gets a small Report link.

New posts usually take about 5 minutes to show up, because Google only refreshes published sheets every few minutes. If the page can't reach the sheet, it falls back to the sample listings.

## Adding photos

Google doesn't let scripts create file upload questions, so this one has to be added by hand.

1. Open the Sell form in edit mode. The easiest way is to go to forms.google.com with the account that owns the sheet.
2. Click the "Photo link (optional)" question, then the + button in the toolbar next to it.
3. Change the new question to File upload and click Continue.
4. Title it exactly `Photos (optional)`. The script looks for that exact title.
5. Limit it to images, at most 3 files of up to 10 MB each, and leave it optional. We also added a description asking people not to include faces, mail, or anything that shows their address.

When someone uploads photos, the script renames them to the listing ID (Google names them after the person otherwise), makes them viewable by link so the website can show them, and adds a thumbnail in the Photo preview column on Listings. Once the listing ends, the photos go back to private.

A couple of things to know. People have to sign in to Google to upload anything, which is a Google rule. The photos sit in the Drive of whoever owns the form and count against that account's storage. And if a Harvard account owns the sheet and Harvard blocks "anyone with the link" sharing, photos will stay private and the cards will just show the category icon.

## Reporting a problem

Every listing has a Report link, there's a general "Report a problem" link above the board, and most of the emails have one too. They all open the Report form with the listing ID and email filled in.

Every report goes on the Reports tab and gets emailed to the address in "Team contact email" on the Settings tab. If that's blank, it goes to whoever owns the sheet. The person who reported it gets a copy.

Some reports also pause the listing, which takes it off the website until someone on the team looks at it:

- anything marked as a scam, or as rude, threatening or unsafe behavior
- any listing reported by two different students (you can change that number on the Settings tab)

We didn't want one person to be able to knock listings off the board, so a second report from the same student just gets added to their first one. A seller reporting their own buyer also doesn't pause the listing. The seller is told the listing is paused, but never why or by whom.

To deal with a paused listing, use the Furniture board menu: "Restore a listing after review" puts it back, and "Remove a listing after review" takes it down for good, cancels any open request and warns the buyer not to send money. For reports that didn't pause anything, just set the Status column to Resolved or Dismissed and leave a note.

If you want screenshots with reports, add a File upload question titled `Screenshot (optional)` to the Report form, the same way as photos. Those stay private.

## How a listing moves through the board

1. A seller posts. The listing shows up as Available, and the seller gets an email with links to mark it sold or take it down.
2. A buyer requests it. It becomes Requested, and the seller gets confirm/decline links. Neither side sees the other's email yet.
3. The seller confirms. It becomes Reserved, and both get an intro email. Hitting reply on it goes straight to the other person.
4. If the seller declines or the buyer cancels, it goes back to Available.
5. A couple of days after the buyer arrives, both get asked whether the handoff happened. A yes marks it Completed, and a no puts it back on the board if there's still time.

A daily check runs around 8am. It releases requests the seller hasn't answered in 5 days, reminds sellers 3 days before their pick-up-by date, and takes expired listings off the board. All of those numbers are on the Settings tab. The Dashboard tab keeps counts, and "Completed" is the number of items that actually changed hands.

## Privacy

Listings, Requests and Reports have students' names and emails, so only share the sheet with the team and never publish anything except the Public tab. Buyer and seller only see each other's email once the seller confirms. The links in the emails contain a private code, which is how the script knows it's really the seller or buyer clicking, so people shouldn't forward them. The Log tab only records IDs, never names or emails.

The forms check that an email ends in harvard.edu but can't prove someone owns it. If the sheet is owned by a Harvard Google Workspace account, set "Require Harvard Google sign-in" to Yes on the Settings tab before running setup and Google will check it properly.

## When something goes wrong

- Errors show up under Extensions → Apps Script → Executions.
- Don't rename form questions. The script finds answers by question title, so a renamed question just stops working. Adding new questions is fine.
- Emails are sent from the account that ran setup. A personal Gmail account can email about 100 people a day, which should be plenty for one arrival season. To send from a different account, that account has to run setup in its own sheet.

## Tests

`test/harness.js` fakes the Google services and runs the whole flow, from posting through handoffs, photos, reports and people trying to act without the right code. Run it with `node test/harness.js`. It doesn't touch the real sheet.
