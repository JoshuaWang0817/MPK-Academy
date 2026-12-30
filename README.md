[README.md](https://github.com/user-attachments/files/36999805/README.md)
# MPK-Academy# MPK Academy

**SPM MCQ Practice Platform — Phase 1.1 (Beta)**

MPK Academy is an independent educational web application developed to help Malaysian secondary school students strengthen their understanding of individual topics through structured multiple-choice practice, immediate feedback and targeted revision.

The first pilot focuses on SPM Form 4 Chemistry. The platform is designed for mobile phones, tablets and computers, with an expandable subject and chapter structure.

**Status:** Development and testing. The official beta URL will be added after deployment and approval.

## Current syllabus

| Subject | Level | Chapter | Pilot question count |
| --- | --- | --- | ---: |
| Chemistry | Form 4 | Chapter 2 — Matter and the Atomic Structure | 153 |

The questions are organised into 4 textbook sections and 15 subtopics. This is a pilot selection; it is not the complete source question bank. Teacher review of content, diagrams, answers and explanations is still required before publication.

## Features

- Subject, chapter and subtopic-based practice.
- Full-chapter practice or selection of a specific question or subtopic.
- One question at a time, with direct question-number navigation.
- Fixed question and answer-option order; skip questions and return later.
- Immediate answer feedback and explanations in English or Chinese.
- Original source diagrams and tables, with image enlargement and attribution retained.
- My Mistakes: review incorrect questions individually, by subtopic or all unresolved mistakes.
- Mastery tracking: a correct retry marks a mistake as mastered; a later incorrect answer reopens it.
- Progress statistics, saved practice sessions and answer history.
- Local JSON backup export and import.
- Responsive layout with light and dark modes.

## How to practise

1. Open the published MPK Academy website.
2. Choose **Chemistry → Form 4 → Chapter 2**.
3. Select any question number, a subtopic or **Start full chapter**.
4. Choose an answer and select **Submit answer**.
5. Read the feedback and, when needed, view explanations or switch the explanation language.
6. Open **My Mistakes** to retry incorrect questions.
7. Use **Exit & save** and **Resume practice** to continue later in the same browser.

## Technical architecture

Phase 1 uses HTML, CSS, vanilla JavaScript, JSON question banks, IndexedDB and LocalStorage. It requires no application server, cloud database, account system, build command or third-party runtime library.

Answer history and unfinished practice are saved locally in the browser. Theme and explanation-language preferences are also stored locally. There is no automatic synchronisation between devices, browsers or website origins. Clearing browser data or using private browsing can result in lost progress.

Use **Settings → Export backup** to save answer history and **Import backup** to restore it. Backups merge answer records by attempt ID and do not transfer unfinished sessions or theme settings.

The static site and its answer keys are accessible to visitors who can retrieve the published files. Phase 1 is a practice tool, not a secure examination platform or a restricted student portal.

## Run locally

Extract the Phase 1.1 source-code package and open a terminal inside the `MPK_Academy` folder:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with Ctrl+C.

Use a local HTTP server rather than double-clicking `index.html`, because the app loads its question bank through JavaScript. The separate offline preview HTML is intended for convenient preliminary testing, not as the main deployed website.

## Deploy to GitHub Pages

> Before publishing: verify the rights to distribute every question and image included in the public repository, approve the pilot question bank and confirm that the site's proposed educational use complies with GitHub Pages terms. Do not upload student records or unpublished source materials.

### 1. Create a repository

- Sign in to GitHub and create a new repository. Suggested name: `mpk-academy`.
- Select repository visibility appropriate for your GitHub plan and intended publication. GitHub Free supports Pages with public repositories; a private repository does not automatically make its Pages website private.
- Use the `main` branch.

### 2. Upload website files

Extract `MPK_Academy_Phase1_1.zip`. Upload the **contents inside** the `MPK_Academy` folder, not the enclosing folder or ZIP file. Replace the existing README with this file if desired.

Your repository should have this structure:

```text
mpk-academy/
├── index.html
├── .nojekyll
├── README.md
├── assets/
│   └── original-crops/
├── styles/
│   └── main.css
├── scripts/
│   ├── app.js
│   └── storage.js
└── question-bank/
    └── chemistry/
        └── form-4/
            └── chapter-02.json
```

The entry file `index.html` must be at the repository root. Keep the existing directory structure, relative file paths and `.nojekyll` file. If it is hidden on your computer, enable the display of hidden files or create the empty file in GitHub.

Development test scripts may be kept separately or included only after reviewing them. Do not upload the teacher review queue, source PDFs, unpublished OCR drafts, student backups, confidential data or credentials.

### 3. Enable GitHub Pages

1. In your repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/(root)`.
4. Select **Save**.
5. After the deployment succeeds, open **Visit site** from the Pages settings.

For a project repository named `mpk-academy`, the standard address is typically:

```text
https://YOUR-USERNAME.github.io/mpk-academy/
```

Replace `YOUR-USERNAME` with the actual GitHub username. This address is an example, not an active deployment. A custom domain is optional.

Official guidance:
- [Configure a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages limits and permitted use](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

### 4. Test the published website

Open the actual Pages URL on desktop and mobile. Verify question loading, images, bilingual explanations, mistake review, navigation and progress persistence. Complete the separate **MPK Academy Phase 1 Testing Checklist** and resolve failed tests before inviting students to the beta.

## Updating the question bank and website

The initial question bank is stored at:

`question-bank/chemistry/form-4/chapter-02.json`

When editing content:

- Follow the textbook's chapter and subtopic sequence instead of difficulty levels.
- Retain the stable question ID for an existing question. Do not reuse it for a different question.
- Keep the answer-option order consistent with the original question, using zero-based correct-answer indexes (A = 0, B = 1, C = 2, D = 3).
- Retain source information when it is present in the original material.
- For original diagrams, tables and image-only options, use authorised crops of the supplied source instead of redrawing them; preserve existing attribution.
- Review the English and Chinese explanations, and verify correctness against the original answer key before including the question.
- Use relative image paths under `assets/`. Do not upload unused sensitive files.
- Commit the updated JSON and any associated images to the publishing branch. GitHub Pages will rebuild and publish the changes.
- Test after deployment, and keep a known-good Git revision for rollback.

Visible question numbers can change when the question bank is extended; learning records use stable question IDs.

## Testing and feedback

Current pilot: 153 question records and 67 original image crops. The original compilation produced 273 candidate records; the remaining 120 are pending review or processing, including possible duplicates. They are not part of the published pilot unless approved and added.

The development environment passed automated mocked logic and markup checks. Full real-browser end-to-end testing was not completed in that environment. Deployment and teacher acceptance testing remain pending.

For a useful bug report, include:

- Device and browser.
- Chapter, subtopic and question number, if applicable.
- Steps to reproduce.
- Expected result and actual result.
- Screenshot (remove any identifying information).

Share feedback directly with the project maintainer through the agreed channel. Do not include student names or personal learning-data backups in public GitHub issues.

For developers with the test files available locally:

```bash
node tests/logic.cjs
```

The optional browser smoke test requires Playwright and a Chromium executable. Set `CHROMIUM_PATH` to the installed executable before running `node tests/smoke.cjs`.

## Development roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Static question practice, explanations, mistake review and local progress | Beta development and testing |
| 2 | Student accounts, authorised teacher/admin functions, database, cross-device records, assignments and exam mode | Planned |
| 3 | Student learning analytics, progress trends and targeted revision | Planned |

Future phases will be separately specified, tested and approved. They are not included in Phase 1. No account credentials or secret keys are required by the current app.

## Content and attribution

MPK Academy is an independent educational project. It is not an official Ministry of Education Malaysia or SPM examination service.

Questions and source images may be attributed to their original creators and publishers, including the source compilation's Tutors In Action Malaysia attribution where present. Their respective rights remain with the relevant rights holders. The inclusion of attribution does not establish permission to republish those materials. Confirm the necessary authorisations before public distribution. No open-source or content licence is granted by this README.

---

**MPK Academy — Phase 1.1**
