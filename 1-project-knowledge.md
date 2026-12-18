# Shafter Library and Learning Center website: project knowledge

Upload this file to the ChatGPT project's files (Sources), and paste the short version at the end into the project's instructions box. Everyone who works on the site works from this.

Last updated: December 18, 2026, by Daniel Morgan (consultant).

---

## 1. What this project is

The City of Shafter is moving the Shafter Library and Learning Center website off the old Squarespace site (shafterlearning.com) and onto its own city address. The new site is a small static website (plain HTML, CSS and a little JavaScript). There is no CMS and no database.

- **Owner:** City of Shafter, Community Services. The library and the Learning Center are part of Community Services.
- **Design source:** David Franz, Community Services Director, built the first homepage in Claude. That homepage is the starting design. Keep its look.
- **Name:** the site is being rebranded as the Shafter Library and Learning Center. The Learning Center is a program of the library.
- **Live address (planned):** library.shafterca.gov. Not live yet. City IT adds the DNS record at Tierra.Net when it's time to launch.
- **Target:** live by the end of January 2027.

## 2. Who does what

- **Editors (routine updates):** Rebecca and Aaron, working in this shared ChatGPT project.
- **City IT:** Johnny Rubio (IT Director) and Aaron Herrera (IT Specialist II). IT manages Cloudflare and DNS. New pages or new features go through IT.
- **Consultant:** Daniel Morgan set up the repo, Cloudflare and this project.
- **Library and Learning Center staff** don't get Cloudflare logins. They send changes to the editors.

Routine changes (hours, a photo, an announcement, a link) don't need IT approval. New pages or new features do.

## 3. How a change goes live

1. Ask for the change in this project. Codex makes it in the city's GitHub repo on the **staging** branch.
2. Cloudflare Pages builds the staging branch automatically and shows it at the test address: `staging.<project>.pages.dev` (replace `<project>` with the Pages project name).
3. Look at the test site on a phone and a computer.
4. When it looks right, merge staging into **main**. Cloudflare publishes main as the live site.

Rules:
- Never commit straight to main. Every change goes through staging first.
- One change per request, with a plain commit message that says what changed ("Update Downtown hours for holidays").
- If something breaks on live, revert the last merge on main. Cloudflare keeps every past version.

## 4. How the repo is laid out

```
/                  repo root (not published)
  AGENTS.md        rules Codex reads before every task
  README.md        how the site works and how to update it
  site/            everything inside here is published
    index.html
    css/tokens.css     brand colors, fonts, spacing
    css/site.css       all page styles
    js/                small scripts (open-now badge)
    images/
    policies/          PDFs (privacy, rules of conduct, fees, collection development)
    404.html
    robots.txt
    (sitemap.xml gets added at launch, once the live address is final)
```

Cloudflare Pages settings for this project: production branch `main`, build command `exit 0`, build output directory `site`.

## 5. Facts the site may state (do not invent others)

Use these exactly. If a fact isn't here or on the page already, leave a visible `TODO` note in the HTML comment and ask a person. Never make up hours, dates, names, prices or phone numbers.

- **Downtown Branch:** 236 James Street, Shafter, CA 93263. Monday to Friday, 8 AM to 7 PM. Phone (661) 746-5055. Learning Center classes are held here.
- **Gossamer Branch:** coming soon. Address and hours not announced yet.
- **Scoutmobile:** the library on wheels. Stops change monthly.
- **Catalog (Polaris):** https://shafter.librarycatalog.info/polaris/default.aspx?ctx=3.1033.0.0.3 . This is a separate system. The site only links to it.
- **Classes (RecDesk):** https://shafterlearning.recdesk.com/Community/Home . Separate system. Link only.
- **Bakersfield College** offers college classes and student services at the library.
- **History:** the Shafter Education Partnership was set up in 2010 by the City of Shafter and is now part of Community Services. The library won the 2023 Helen Putnam Award for Excellence from the League of California Cities.
- **Social:** Facebook https://www.facebook.com/shafterlearningcenter/ and Instagram https://instagram.com/shafterlearningcenter
- **City website:** https://www.shafterca.gov

## 6. Look and feel

Keep David's design. The colors and fonts live in `css/tokens.css` and come from the City of Shafter brand guide:

- Shafter green #36573b, dark green #1c3221, gold #ab965f, amber #e0a526, brick #963821, teal #005776.
- Fonts: Mulish (body) and Archivo (labels) from Google Fonts, standing in for the licensed Avenir and Termina.

Change colors only through `tokens.css`. Don't add new fonts, frameworks or build tools.

## 7. Rules for every change

- Plain HTML, CSS and vanilla JavaScript only. No React, no build step, no npm packages, no trackers or analytics unless city IT asks.
- Accessibility is required, not optional. City websites must meet WCAG 2.1 Level AA (DOJ ADA Title II rule; Shafter's deadline is April 26, 2028). Every image needs real alt text (or `alt=""` if it's decoration), headings go in order, color contrast passes, everything works with a keyboard, and link text says where it goes.
- Every page works on a phone at 360px wide with no sideways scrolling.
- Links to outside sites open in a new tab with `rel="noopener"`.
- Keep the Downtown hours in three places in sync: the top bar, the Downtown card, the footer, plus the hours list in the open-now script.
- Don't link to shafterlearning.com. That site is going away. Pages that still point there need a new page on this site or the link removed (ask an editor which).
- Photos must be the city's own. Don't add stock photos or AI images unless an editor says so.

## 8. Still open (as of December 18, 2026)

- The 12 photos and logos and the 4 policy PDFs David's homepage uses aren't in the repo yet. David needs to send the originals.
- Which old shafterlearning.com pages get rebuilt here (About, Scoutmobile, Printing and Computers, Little Libraries, Bakersfield College, Friends Newsletter, all services) and which links get dropped. David is reviewing.
- The Accessibility link in the footer goes nowhere yet. The city needs an accessibility statement page.
- Spanish content: not decided.
- Live address: library.shafterca.gov is the working name; confirm with IT before launch.

---

## Short version for the project instructions box

You help the City of Shafter keep the Shafter Library and Learning Center website up to date. The site is plain HTML and CSS in the city's GitHub repo, published by Cloudflare Pages. Read the file 1-project-knowledge.md before any change. Make every change on the staging branch, never on main. Keep David Franz's design and the colors in tokens.css. Use only the facts in the knowledge file or already on the page; if a fact is missing, ask instead of guessing. Every change must meet WCAG 2.1 AA and work on a phone. After each change, say in plain words what changed and give the test-site link to check before anyone merges to main.
