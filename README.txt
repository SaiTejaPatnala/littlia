LITTLIA PRESCHOOL WEBSITE
=========================

Files in this folder
- index.html                 The main website (home page).
- learning-framework.html    The "Academic framework" page.
- admin.html                 Staff admin (DEMO: data is saved only in the browser).
- littlia-cms.js             Shared script: enquiry email + admin demo data.

Colours
- The website uses one colour theme: Jade & Tangerine.

Enquiry email
- Every enquiry form sends an email using formsubmit.co (free).
- To change the email address: open littlia-cms.js, find
      var ENQUIRY_EMAIL = 'hr@littlia.in';
  and replace only the address between the quotes.
- The first enquiry to a new address sends an "Activate Form" email. Click it once.
- Sending only works when the site is online (for example on Vercel), not from a file on your computer.

Demo tools (remove before the real launch)
- Press M: phone / tablet preview.

Still needed from the school
- More teacher photos, campus photos.
- Email must be set up for littlia.in (MX records in GoDaddy DNS) and the
  mailboxes hr@, principal@ and onlinesolutions@littlia.in created
  before the email addresses on the site can receive mail.
