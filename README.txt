LITTLIA PRESCHOOL WEBSITE
=========================

Files in this folder
- index.html                 The main website (home page).
- learning-framework.html    The "Academic framework" page.
- admin.html                 Staff admin (DEMO: data is saved only in the browser).
- littlia-cms.js             Shared script: enquiry email + admin demo data.

- robots.txt / sitemap.xml   Search engine files. When you add a new page, add its
                             address to sitemap.xml and update <lastmod>.
- googled8541293fd9acd59.html  Google Search Console verification. Do not delete.
- favicon.ico, images/brand/ Tab icons and logo used by Google and social apps.
- images/site/               Logos, sun artwork, building and teacher photos used by
                             the pages (no longer embedded inside the HTML).
- images/og/                 Share images (1200x630) shown when a page link is
                             shared on WhatsApp, Facebook, etc.

SEO
- Each page's <head> has its title, description, canonical address, Open Graph
  and Twitter tags. Change them there if the page content changes.
- index.html also has school details for Google (JSON-LD "Preschool"): phone
  numbers, address, timings, map location and Instagram. Keep it up to date.
- Location wording used for search: "Bommuru, Rajahmundry". Keep titles,
  descriptions, the visible address and the JSON-LD address the same.
- index.html JSON-LD also lists the four classes and all FAQ answers. If you
  change a FAQ answer on the page, update it in the JSON-LD too.
- admin.html is marked noindex so it never appears in search results.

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
