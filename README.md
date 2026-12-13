# affankhan.net, version 3: how to put it live

This zip holds version 3 of the new site: version 2 plus the changes you asked for.

What changed from version 2:
- Top bar: your photo in a circle, "Affan Ahmed Khan" and "MS in AI" under it.
- Résumé is no longer in the top menu. It is in the footer as "Résumé (PDF)".
- The chat bubble and the "Talk to Affan" button are removed.
- The intro video box now has the video's own shape (16:9), so the cover is not cut off.
- The Fiverr 5.0 rating and the three client reviews sit right under your intro, then the demos.
- "Works with" is replaced by three equal boxes: AI Evaluation, Advanced AI Security, MLOps.
- Phone layout checked at 390px wide: menu, boxes, video, tables and the four steps.
Colours are your old ones: navy #0C2036, orange #C2461F, pale blue-grey #E4ECF3.

## What is in this zip

| File | What it is |
|---|---|
| index.html | The new home page ("Hi, I'm Affan" is section 2, reviews and demos right after it) |
| site.css | All the styling for every page |
| site.js | Menu, channel tabs, video window, intro video |
| case-study-email-agent.html | Email Automation Agent case study |
| case-study-forge-rag.html | Forge Physique RAG case study |
| 404.html | "Page not found" page |
| favicon.svg | Browser tab icon (navy circle, orange A) |
| og-affan.jpg | Picture shown when your link is shared on WhatsApp, LinkedIn etc. |
| robots.txt, sitemap.xml | For Google |
| README.md | This guide |

Kept from your old site, unchanged:
- Google Analytics tag G-0XQG3HQ46S

The chat widget is removed. Your `netlify` folder (the chat function) can stay; nothing calls it now.

## Files this site needs from your PC (not in the zip)

The new pages use your existing files **by the same names**. Keep them in the same folder as index.html:

- **affan-photo.jpg (new):** a square photo of your face, for the circle in the top bar and footer. Any size from 200x200 up. If it is missing, an orange "A" shows instead.
- intro-video.mp4, intro-cover.jpg
- demo-shopify.mp4, demo-shopify.jpg
- demo-whatsapp.mp4, demo-whatsapp.jpg
- demo-voice.mp4, demo-voice.jpg
- 6.jpeg, 4.jpeg, 2.jpeg (Fiverr reviews: UK, Australia, Jordan)
- Affan_Ahmed_Khan_Resume.pdf
- forge_rag_face.png, best_automation_prj_Pic.png, piplin_prj.jpg (case-study pictures)

If one is missing, the page still works; that box just stays dark navy.

---

## Step 1: Back up your current site folder

Open **PowerShell** (Start menu, type PowerShell, press Enter). Run:

```powershell
cd C:\Users\affan\Downloads\VS_Code_RAG
Copy-Item -Recurse Affan-website Affan-website-backup-v3
```

Expected output: nothing is printed. A new folder `Affan-website-backup-v3` now sits next to `Affan-website`.

## Step 2: Unzip the new files into your site folder

Put `affan-website-v3.zip` in your Downloads folder, then run:

```powershell
cd C:\Users\affan\Downloads
Expand-Archive -Path .\affan-website-v3.zip -DestinationPath .\affan-website-v3 -Force
Copy-Item -Path .\affan-website-v3\affan-website\* -Destination C:\Users\affan\Downloads\VS_Code_RAG\Affan-website -Force
```

Expected output: nothing is printed.

This replaces index.html, the two case-study pages and 404.html, and adds site.css, site.js and the rest.
It does **not** touch your mp4, jpg, jpeg, png and pdf files, your `netlify` folder (the chat function) or your `.env` file.
Your old `style.css` stays in the folder; the new pages no longer use it, so you can delete it later.

## Step 3: Check the files are there

```powershell
cd C:\Users\affan\Downloads\VS_Code_RAG\Affan-website
Get-ChildItem index.html, site.css, site.js, affan-photo.jpg, intro-video.mp4, demo-voice.mp4, 6.jpeg | Select-Object Name, Length
```

Expected output: a table with 7 rows (Name and Length). If any line shows an error "Cannot find path", that file is missing from the folder.

## Step 4: Look at it on your PC first

```powershell
cd C:\Users\affan\Downloads\VS_Code_RAG\Affan-website
python -m http.server 8000
```

Expected output: `Serving HTTP on :: port 8000 (http://[::]:8000/) ...`

Open http://localhost:8000 in Chrome. Click through: the menu, the four channel tabs, the videos, the intro video, the FAQ.
To see the phone layout, press **F12**, then **Ctrl + Shift + M**, and pick a phone size at the top.
The 404 page only looks right when the site is served like this (or on Netlify). Opened by double-click, it shows without styling. That is normal.
Press **Ctrl + C** in PowerShell to stop the preview.

## Step 5: Put it live on Netlify

**If your site is deployed with the Netlify CLI:**

```powershell
cd C:\Users\affan\Downloads\VS_Code_RAG\Affan-website
netlify deploy
```

Expected output ends with a `Website draft URL: https://....netlify.app`. Open that link and check the page.
When it looks right:

```powershell
cd C:\Users\affan\Downloads\VS_Code_RAG\Affan-website
netlify deploy --prod
```

Expected output ends with `Deploy is live!` and your site URL.

**If your Netlify site is connected to GitHub:** commit and push the changed files from this folder the way you normally do. Netlify builds it by itself in a minute or two.

**If you drag and drop on netlify.com:** open your site in the Netlify dashboard, go to **Deploys**, and drag the whole `Affan-website` folder onto the drop area. 

## Step 6: After it is live

1. Open https://affankhan.net on your phone and on your computer.
2. Share the link in a WhatsApp chat to yourself: the new preview picture (og-affan.jpg) should show. WhatsApp can keep the old picture for a day.
3. In Google Search Console, submit `https://affankhan.net/sitemap.xml` (optional).

## Going back to the old site

```powershell
cd C:\Users\affan\Downloads\VS_Code_RAG
Remove-Item -Recurse -Force Affan-website
Copy-Item -Recurse Affan-website-backup-v3 Affan-website
```

Then deploy again (Step 5).
