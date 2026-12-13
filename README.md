<div align="center">

<img src="public/LTHC LOGO.jpg" alt="LTHC Homeless Services logo" width="130">

# LTHC Resource Site

**A site for people in a housing crisis in Lafayette, Indiana: who qualifies for help, what's available, and which landlords to call. Staff at LTHC Homeless Services update all of it by uploading one PDF. Built in 2021–22 by Hack the Future, a Purdue student club, and fixed up in 2026.**

[Demo](#demo) · [Run it](#run-it) · [How it works](#how-it-works) · [Limits](#limits) · [Team](#team)

[![CI](https://github.com/aakashjariwala/LTHC-Resource-Site/actions/workflows/ci.yml/badge.svg)](https://github.com/aakashjariwala/LTHC-Resource-Site/actions/workflows/ci.yml)
![React 17](https://img.shields.io/badge/React_17-20232A?logo=react&logoColor=61DAFB)
![MUI](https://img.shields.io/badge/MUI-007FFF?logo=mui&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)

<img src="docs/readme/hero.png" alt="The home page on a computer and a phone: a blue welcome card for Homeless Services in Tippecanoe County, then Who qualifies, with the family section open" width="100%">

</div>

## Why

The people who know when a shelter's hours, programs or landlords change usually aren't programmers. Here they edit a document, and the site follows.

## Demo

<picture>
  <source type="image/avif" srcset="docs/readme/demo.avif">
  <img src="docs/readme/demo.webp" alt="Day Center hours are typed between two tags in a PDF. The upload page previews them as a section, a passphrase goes in and Upload is pressed. The section then shows on the site on a phone, which scrolls up to the welcome card" width="100%">
</picture>

<sub>The images use the sample PDF in this repo: made-up services and 555 phone numbers, not LTHC's real listings. In the film, the PDF's text is redrawn larger so you can read it.</sub>

## What it does

**Find what you qualify for.** Individuals, families and veterans each get their own requirements and services.

<img src="docs/readme/feature-qualify.png" alt="Who qualifies, with the family section open: who to call, then the services. Label on the veteran section: 'Open the one that fits'" width="100%">

**Reach a landlord.** They're grouped by type, each with a line on what they rent.

<img src="docs/readme/feature-call.png" alt="The Apartments card lists four landlords, each with a phone button. Label: 'One tap to call'" width="100%">

**Catch mistakes before they're public.** Staff see the new site, and any problem in the PDF, before they upload it.

<img src="docs/readme/feature-tags.png" alt="The upload preview with a warning above the site: Day Center ends with DayCenter, and the names have to match. Label: 'Names the tag to fix'" width="100%">

**And the rest:**
- Staff can add a section for anything, like a day center, just by naming it in the PDF.
- Sections show up in the order they have in the PDF.
- If the PDF can't be loaded, visitors get a message instead of a blank page.

## Run it

You need Node and an internet connection, on macOS or Linux (on Windows, use WSL). I tested it on Node 24.

```bash
git clone https://github.com/aakashjariwala/LTHC-Resource-Site.git
cd LTHC-Resource-Site
npm ci
NODE_OPTIONS=--openssl-legacy-provider npm start
```

Open http://localhost:3000. With no Firebase keys it runs in **sample mode**, which reads the sample PDF in `public/sample/`.

**To try the staff page,** go to http://localhost:3000/upload-pdf and pick `public/sample/lthc-sample.pdf`. Any passphrase works, and nothing is really uploaded.

**To run the tests:** `CI=true npm test`

<details>
<summary><b>Use your own Firebase project</b></summary>

<br>

Copy `.env.example` to `.env` and fill it in:

| Variable | What it's for |
|---|---|
| `REACT_APP_API_KEY`, `REACT_APP_APP_ID`, `REACT_APP_AUTH_DOMAIN`, `REACT_APP_PROJECT_ID`, `REACT_APP_STORAGE_BUCKET`, `REACT_APP_MESSAGING_SENDER_ID`, `REACT_APP_MEASUREMENT_ID` | Your Firebase project |
| `REACT_APP_USER_EMAIL`, `REACT_APP_USER_PASSWORD` | The Firebase account the site signs in with to read and save the PDF |
| `REACT_APP_LTHC_PASS` | The passphrase staff type to upload |
| `LTHC_PORT` | The port Docker serves the site on |

`npm run prod` builds the site in Docker and serves it with NGINX. That's how the club ran it. Firebase and Docker haven't been retested since 2022. The club's server is gone, so the deploy workflow only runs by hand.

Read [Limits](#limits) first. The passphrase isn't real protection.

</details>

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/architecture-dark.svg">
  <img src="docs/readme/architecture-light.svg" alt="How the parts connect: the upload page saves the PDF in Firebase. On every visit the public site downloads it, pdf.js reads the text, parseSite turns the tags into sections, and the public page shows them." width="100%">
</picture>

There's no database and no server of our own. The PDF is the only thing stored, and each visitor's browser turns it into the page. Tags in the text say what goes where:

```text
<begin:section:Day Center>
The Day Center is open every day from 7 AM to 7 PM…
<end:section:Day Center>
```

Four section names get their own layout: `about`, `resources`, `additional resources` and `contacts`. Any other name becomes a plain section. The full sample is in [`scripts/sample-content.txt`](scripts/sample-content.txt).

| Path | What it is |
|---|---|
| `src/hooks/parsePdf.js` | Pulls the text out of the PDF with pdf.js. |
| `src/hooks/parseSite.js` | Turns the tagged text into sections and lists any broken tags. Its 11 tests sit next to it. |
| `src/hooks/useFirebase.js` | Signs in, downloads and uploads the PDF. Also the switch for sample mode. |
| `src/views/Main/` | The public page. The upload preview is the same component, so they always match. |
| `src/views/UploadPdf/` | The staff page. |

## What was hard

- **Letting staff edit it.** The first version had a MongoDB database, a GraphQL server and logins. In April 2022 the team dropped all of it for one PDF. That meant no admin screens to build or learn, but it also meant a document had to act like a database.
- **Trusting tags typed by hand.** One wrong letter used to garble every section after it. The old parser searched for each end tag, and when it didn't find one, it cut the text in the wrong place. The new one keeps track of which tags are open, so it can say which one is wrong and still read the rest.
- **Reading a PDF as text.** A PDF stores pieces of text on a page, not paragraphs, so a long tag can come out split across two lines. The parser joins those back up before it compares names.

## 2026 remaster

The club's version is on the [`college`](../../tree/college) branch (tagged `college-final`). Since then I've given it a cleaner layout, sample mode, the tag checks and the tests, and fixed these:

- **Public page:** it was blank while the PDF loaded, and stayed blank if that failed.
- **Sections:** the first character after every custom section went missing.
- **Upload page:** a wrong file was dropped without a word, a failed upload left the spinner going forever, and a wrong passphrase was a browser pop-up.

## Limits

The site isn't online anymore. **Don't put it back up as it is:**

- **Uploads aren't really protected.** The passphrase and the password of the site's Firebase account are both in the JavaScript that every visitor downloads.
- **A PDF can run code on the page.** Its text is shown as HTML, so staff can use bold text and links. Together with the first problem, a stranger could change what visitors see.

Smaller things:

- The preview warns about broken tags, but doesn't stop the upload.
- Only the latest PDF is kept, so there's no undo.
- React 17 and react-scripts 4 are old, which is why Node needs the extra flag.

The first one to fix is staff logins, with Firebase rules that decide who can upload.

## Team

Built by members of [Hack the Future](https://htfpurdue.org) at Purdue, from October 2021 to May 2022. Who did what, from the commit history:

- **[Jacob Zhang](https://github.com/Jsbbvk):** project setup, the PDF reader and most of its parser, Firebase, the upload page, the deployment, and merging everyone's work.
- **[vivCoding](https://github.com/vivCoding):** the first version's database and logins, then sections that follow the PDF's order.
- **[ndisg](https://github.com/u-beep-del):** the accordions and the resources page.
- **[hart166](https://github.com/hart166):** the first welcome section.
- **JoeySpencer26:** the menu bar.
- **[devst](https://github.com/DevinVering):** the veterans' section and the landlord table.
- **[Pankaj](https://github.com/ParadoxicalNerd):** started the repo.
- **[Aakash Jariwala](https://github.com/aakashjariwala):** the design in Adobe XD, the requirements with LTHC's directors, and presenting it to the club. Then the 2026 remaster.
