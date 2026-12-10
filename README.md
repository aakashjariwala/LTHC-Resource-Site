<div align="center">

<img src="public/LTHC LOGO.jpg" alt="LTHC Homeless Services logo" width="160">

# LTHC Resource Site

**A resource site for LTHC Homeless Services in Lafayette, Indiana: who qualifies for help, what services exist, and landlords to call. Staff update the whole site by uploading a PDF, with no code changes. Built by Hack the Future, a student club at Purdue.**

[Run it](#run-it) · [How it works](#how-it-works) · [2026 remaster](#2026-remaster) · [Team](#team)

![React 17](https://img.shields.io/badge/React_17-20232A?logo=react&logoColor=61DAFB)
![MUI](https://img.shields.io/badge/MUI-007FFF?logo=mui&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

<img src="docs/readme/hero.png" alt="The home page on desktop and phone: a blue LTHC welcome card, then the Who qualifies section with accordions for individuals, families and veterans" width="100%">

</div>

<sub>Screenshots use the sample PDF in <code>public/sample/</code>: made-up services and 555 phone numbers, not LTHC's real listings.</sub>

> **This is the 2026 remaster,** a light pass: bug fixes and a cleaner layout. The site as the club built it is kept unchanged on the [`college` branch](https://github.com/aakashjariwala/LTHC-Resource-Site/tree/college) (tag `college-final`). [What changed](#2026-remaster).

## What it does

- **Who qualifies, and for what.** Expandable sections for individuals, families and veterans, each with requirements and services.
- **Everything else people ask for.** Extra sections (like a day center), a list of additional resources, and landlord contacts grouped by type, each with a tap-to-call button.
- **Updated by uploading a PDF.** Staff edit one document, pick it on `/upload-pdf`, check the live preview, and upload it with a passphrase. The site rebuilds itself from the PDF on the next page load.

<p align="center">
  <img src="docs/readme/upload.png" alt="Upload page: the sample PDF is chosen, with a passphrase field and an Upload button, and the preview below shows the site it will produce" width="49%">
  <img src="docs/readme/contacts.png" alt="Additional resources as a list, then landlord contacts in two cards, Apartments and Houses and rooms, each with a phone button" width="49%">
</p>

## Demo

<img src="docs/readme/demo.gif" alt="Opening the family and veteran sections, then scrolling to additional resources and landlord contacts" width="100%">

## Run it

```bash
npm install
NODE_OPTIONS=--openssl-legacy-provider npm start   # Node 17+ needs the flag for react-scripts 4
```

With no Firebase keys, `npm start` runs in **sample mode**: it reads `public/sample/lthc-sample.pdf` instead of Firebase, and uploads on `/upload-pdf` only preview. To use Firebase, copy `.env.example` to `.env` and fill it in.

| Variable | What it's for |
|---|---|
| `REACT_APP_API_KEY`, `REACT_APP_APP_ID`, `REACT_APP_AUTH_DOMAIN`, `REACT_APP_PROJECT_ID`, `REACT_APP_STORAGE_BUCKET`, `REACT_APP_MESSAGING_SENDER_ID`, `REACT_APP_MEASUREMENT_ID` | Firebase project |
| `REACT_APP_USER_EMAIL`, `REACT_APP_USER_PASSWORD` | The Firebase account the site signs in as to read and write the PDF |
| `REACT_APP_LTHC_PASS` | Passphrase staff type to upload a new PDF |

**Production:** `npm run prod` builds the app in Docker and serves it with NGINX (`Dockerfile`, `nginx.conf`, `docker-compose.yml`). The GitHub Actions workflow in `.github/workflows/main.yml` deployed it to the club's server on every push to `main`. That server is gone, so since 2026 the workflow only runs when started by hand.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/architecture-dark.svg">
  <img src="docs/readme/architecture-light.svg" alt="How the parts connect: LTHC staff upload a PDF with a passphrase to the React app, which stores it in Firebase Storage and downloads it on each page load. pdf.js pulls out the text, the SiteData.js parser turns it into sections, and MUI components show them.">
</picture>

The PDF is the content management system. `src/hooks/parsePdf.js` pulls the text out with pdf.js, and `src/hooks/SiteData.js` reads tags in it to build the page, in the order they appear:

```text
<begin:section:about> ... <end:section:about>
<begin:section:resources>
  <begin:resources:Family qualifications and services> ... <end:resources:Family qualifications and services>
<end:section:resources>
<begin:section:Day Center> ... <end:section:Day Center>          (any other title becomes a plain section)
<begin:section:additional resources>
  <begin:additional resources:item> ... <end:additional resources:item>
<end:section:additional resources>
<begin:section:contacts>
  <begin:contacts:Apartments>
    <begin:contact><begin:name>...<end:name><begin:phone>...<end:phone><begin:description>...<end:description><end:contact>
  <end:contacts:Apartments>
<end:section:contacts>
```

Text inside the tags can include simple HTML like `<b>` and links. `scripts/sample-content.txt` is a full example, and `node scripts/make-sample-pdf.mjs` turns it into the sample PDF (it needs Playwright).

| Path | What it is |
|---|---|
| `src/views/Main/` | The public page: renders each parsed section with its component. |
| `src/views/UploadPdf/` | The staff page: pick a PDF, preview it, upload it. |
| `src/components/` | Header, About card, resource accordions, sections, additional resources, landlord contacts, footer. |
| `src/theme.js` | The MUI theme: LTHC's blue, a light background, rounded cards. |
| `src/hooks/useFirebase.js` | Firebase sign-in, PDF download URL and upload (and the sample-mode switch). |

## 2026 remaster

In 2026 I gave this site a light pass. It's the smallest of my college remasters: the same pages, with what was broken fixed and a cleaner layout.

**Bugs fixed**

- The public page was blank while the PDF loaded, and stayed blank for good if loading or parsing failed. It now shows a loading state, and an error if something goes wrong.
- On the upload page, a wrong passphrase was a browser `alert()`, picking a file that wasn't a PDF silently cleared it, clicking Upload with no file did nothing, and a failed upload left the spinner running forever. All of these now show a message on the page.
- The upload page's success timer checked the wrong variable, so it ran on page load instead of after an upload.
- The parser cut one character off the text after every custom section, like the Day Center, because its end tag was one character too long.
- The footer's hover styles were written as inline styles, which browsers ignore.
- Dead code: an unused nav bar from a template (a "LOGO" placeholder and a fake account menu), and three hard-coded accordions the PDF had replaced.
- The deploy workflow ran on every push to `main` and failed, since the club's server is gone. It now only runs by hand.

**UI**

A slim header with LTHC's logo, a blue welcome card for the About text, section headings with a line on what each is for, and white cards for each section. Landlord contacts are cards with a phone button for each one. The upload page is a short form with inline messages above a framed preview. It stays light, since most visitors are on a phone.

**Checked**

ESLint (with the repo's Airbnb and Prettier config) passes on every `.js` and `.jsx` file in `src/`. I clicked through the home page, the accordions, the contacts and the upload page's messages in sample mode, and retook the screenshots and demo.

**Still rough**

- The upload passphrase is compared in the browser against `REACT_APP_LTHC_PASS`, which is built into the JavaScript, and the site signs in to Firebase with an account whose password is also in the bundle. Real protection needs Firebase Auth for staff and storage rules.
- Text from the PDF is rendered as HTML, so whoever can upload can put any HTML on the page.
- It's still on React 17 and react-scripts 4, which need `--openssl-legacy-provider` on current Node.
- There are no automated tests.

## Team

Built in 2021 and 2022 by members of [Hack the Future](https://htfpurdue.org) at Purdue, including Jacob Zhang, Jsbbvk, vivCoding, hart166, ndisg, JoeySpencer26, Vincent V, devst, Pankaj and Aakash Jariwala. I worked on the frontend, the PDF parsing and the deployment. In 2026 I did the remaster above on my own.
