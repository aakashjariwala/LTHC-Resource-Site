<div align="center">

<img src="public/LTHC LOGO.jpg" alt="LTHC Homeless Services logo" width="160">

# LTHC Resource Site

**A resource site for LTHC Homeless Services in Lafayette, Indiana: who qualifies for help, what services exist, and landlords to call. Staff update the whole site by uploading a PDF, with no code changes. Built by Hack the Future, a student club at Purdue.**

[Run it](#run-it) · [How it works](#how-it-works) · [Team](#team)

![React 17](https://img.shields.io/badge/React_17-20232A?logo=react&logoColor=61DAFB)
![MUI](https://img.shields.io/badge/MUI-007FFF?logo=mui&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

<img src="docs/readme/hero.png" alt="The home page on desktop and phone: the LTHC header, then Resources accordions for individuals, families and veterans" width="100%">

</div>

<sub>Screenshots use the sample PDF in <code>public/sample/</code>: made-up services and 555 phone numbers, not LTHC's real listings.</sub>

## What it does

- **Who qualifies, and for what.** Expandable sections for individuals, families and veterans, each with requirements and services.
- **Everything else people ask for.** Extra sections (like a day center), a list of additional resources, and landlord contacts grouped by type, with tap-to-call numbers.
- **Updated by uploading a PDF.** Staff edit one document, drop it on `/upload-pdf`, check the live preview, and upload it with a passphrase. The site rebuilds itself from the PDF on the next page load.

<p align="center">
  <img src="docs/readme/upload.png" alt="Upload page: a PDF is chosen and the preview below shows the site it will produce" width="49%">
  <img src="docs/readme/contacts.png" alt="Additional resources and landlord contacts, grouped into apartments and houses" width="49%">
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

**Production:** `npm run prod` builds the app in Docker and serves it with NGINX (`Dockerfile`, `nginx.conf`, `docker-compose.yml`). The GitHub Actions workflow in `.github/workflows/main.yml` deployed it to the club's server on every push to `main`.

## How it works

```mermaid
flowchart LR
  staff["LTHC staff"] -->|upload PDF + passphrase| site["React app"]
  site -->|store lthc.pdf| storage[("Firebase Storage")]
  storage -->|download on page load| site
  site -->|pdf.js text| parser["SiteData.js parser"]
  parser -->|sections| ui["MUI components"]
```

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
| `src/components/` | About header, resource accordions, sections, additional resources, landlord contacts, footer. |
| `src/hooks/useFirebase.js` | Firebase sign-in, PDF download URL and upload (and the sample-mode switch). |

## Team

Built in 2021 and 2022 by members of [Hack the Future](https://htfpurdue.org) at Purdue, including Jacob Zhang, Jsbbvk, vivCoding, hart166, ndisg, JoeySpencer26, Vincent V, devst, Pankaj and Aakash Jariwala. I worked on the frontend, the PDF parsing and the deployment.
