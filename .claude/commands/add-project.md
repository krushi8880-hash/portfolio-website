---
description: Add a new project to the portfolio (asks for facts, creates files, builds, shows the result)
---

Read CLAUDE.md and HOW_TO_UPDATE.md first. Then add a new project to the site:

1. Ask me, in one message, for: project name; slug (suggest one); location; year (as I want it shown); type and size; status (installed, installed-artificial, plan, concept, under-design or visualisation); my role; software; one-line scope; the brief (optional); what I did; categories (corporate, residential, terrace, drawings); which pictures I have (hero, gallery-01…, drawing-…, before-01/after-01). Never fill a fact I did not give: leave a `# TODO` comment instead and list it at the end.
2. Create `src/content/projects/<slug>/index.md` following an existing project's frontmatter, with `order` after the last project, and an empty `images/` folder.
3. Add the project's rows to `scripts/slots.mjs` and create `D:\Oasis_Application\7_Website_Photos\<slug>\`.
4. Run `npm run photos`, then `npm run build`. Report filled and missing slots.
5. Start `npm run preview`, give me the local link to the new page, and wait for my approval.
6. Only after I approve: run `/impeccable audit` on the new page, fix what it finds, then commit and push.
