<div align="center">

<img src="public/img/logo.svg" alt="Wonder Resume logo" width="96" height="96" />

# 📄 Wonder Resume

### AI-powered ATS resume builder

**Build, optimise and download ATS-friendly resumes for free. Write with AI, check it for job sites (ATS), and download as PDF or Word. No sign-up.**

<br />

[![Use It Now](https://img.shields.io/badge/🚀_USE_IT_NOW-resume.wondermayank.in-573AFC?style=for-the-badge)](https://resume.wondermayank.in/)
[![Free](https://img.shields.io/badge/100%25-FREE-2ea44f?style=for-the-badge)](https://resume.wondermayank.in/)
[![No Sign-up](https://img.shields.io/badge/NO_SIGN--UP-REQUIRED-0A84FF?style=for-the-badge)](https://resume.wondermayank.in/)

[![Website](https://img.shields.io/badge/🌐_WONDERMAYANK.IN-1f2937?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/✉️_CONTACT-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![GitHub](https://img.shields.io/badge/GITHUB-wondermayank-181717?style=for-the-badge&logo=github)](https://github.com/wondermayank)

<br />

[![Tech](https://skillicons.dev/icons?i=nodejs,express,js,html,css,vercel)](#-built-with)

<br />

⭐ **If this helps you, please star the repo!** ⭐

</div>

---

## 📚 Quick links

| I want to... | Go to |
| --- | --- |
| 📝 **Use** Wonder Resume | [resume.wondermayank.in](https://resume.wondermayank.in/) |
| 🖥️ **Run** it on my computer | [Run locally](#-run-it-locally) |
| 🏠 **Host** my own copy | [Host it yourself](#-host-it-yourself) |

## ✨ Features

| | Feature | Details |
| :-: | --- | --- |
| 🎨 | **40 templates** | 34 ATS-safe templates and 6 creative ones |
| ✅ | **ATS checker** | 10 ATS compatibility checks with one-click fixes |
| 🤖 | **AI writing help** | Generate a resume, write a summary and headline, improve bullets, suggest skills and scan grammar |
| 🎯 | **Job matching** | Analyze a job post (paste text or a link), match your resume to it and optimise it |
| 📬 | **Extras** | Cover letter, LinkedIn text, interview questions and skills-gap check |
| 📤 | **Import** | Upload an old resume (PDF, DOCX or TXT) and pull out the text |
| 📥 | **Download** | PDF (real selectable text) and ATS-safe Word (DOCX) |
| 💾 | **Local-first** | Your resumes are saved in your own browser |

## 🔒 Privacy and safety

- 💾 Resumes are stored **in your browser only**
- 🤖 When you use an AI button, the text you send goes to the server and then to **Google Gemini** to get the answer
- 🔑 The API key lives only on the server and is **never sent to the browser**
- 🛡️ Strict security headers, same-origin checks, rate limits and daily AI limits
- 📎 Uploads are limited to 4 MB, checked by real file type, processed in memory and discarded
- 🌐 The job-link fetcher only allows http(s), blocks private and internal addresses, and has a 1 MB read limit

## 🖥️ Run it locally

You need [Node.js](https://nodejs.org/) and a free [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/wondermayank/resume.git
cd resume
npm install
cp .env.example .env      # then put your Gemini key in .env
npm start                 # http://localhost:3000
```

> 🔐 **Never commit your `.env` file.** It is already in `.gitignore`.

## ⚙️ Environment variables

| Variable | Purpose |
| --- | --- |
| `AI_PROVIDER` | `gemini` (more providers can be added in `server/ai/provider.js`) |
| `GEMINI_API_KEY` | Your Gemini key. Read only on the server |
| `GEMINI_MODEL` | Main model (default `gemini-flash-lite-latest`, the biggest free daily quota) |
| `GEMINI_FALLBACK_MODELS` | Comma-separated backup models used when the main one is busy (default `gemini-flash-latest`) |
| `RATE_LIMIT_PER_MINUTE` | AI requests per IP per minute (default 20) |
| `AI_DAILY_LIMIT_PER_USER` | AI requests per IP per day, resets at midnight Pacific (default 25) |
| `AI_CACHE_MINUTES` | How long the same AI request is served from cache (default 360) |
| `PORT` | Server port (default 3000) |

## 🏠 Host it yourself

The repo already has `render.yaml` and `vercel.json`.

1. Fork this repo.
2. Create a project on your host ([Render](https://render.com/) or [Vercel](https://vercel.com/)) and connect your fork.
3. In the host dashboard, add `GEMINI_API_KEY` (and any other variables above) as **environment variables**. Do not put the key in the code.
4. For production, also set `FORCE_HTTPS=1`, and `TRUST_PROXY=1` when you are behind a proxy.
5. Deploy and add your own domain.

## 🗂️ Project structure

```text
server/
  index.js              Express app, security headers, rate limits, static files
  ai/gemini.js          Gemini provider: timeouts, retries, model fallback, JSON parsing
  ai/provider.js        Provider factory (swap the AI vendor here)
  ai/prompts.js         All AI prompts and "never invent facts" rules
  routes/ai.js          /api/ai/* endpoints (plus the safe job-link fetcher)
  routes/files.js       Resume upload text extraction (PDF/DOCX/TXT) and DOCX export
  export/docx.js        ATS-safe DOCX builder
  middleware/rateLimit.js
public/
  js/schema.js          Shared resume schema (browser and server)
  js/store.js           Local-first storage (browser localStorage)
  js/render.js          Resume renderer (preview and PDF) and ATS plain text
  js/templates.js       40 templates (34 ATS-safe, 6 creative)
  js/ats.js             10 ATS checks and one-click fixes
  js/pages/*            Dashboard, onboarding, editor, analysis, tools and more
api/                    Serverless entry for hosts like Vercel
```

## 🔌 AI endpoints

All are `POST /api/ai/...`: `generate-resume`, `parse-resume`, `summary`, `headline`, `analyze-job`, `match`, `optimize`, `bullets`, `skills`, `improve`, `grammar-scan`, `cover-letter`, `linkedin`, `interview-questions`, `skills-gap` and `fetch-job`.

## 🧰 Built with

Node.js, Express, vanilla JavaScript (no build step) and Google Gemini for AI. Each keeps its own license and terms.

## 📝 Notes

- PDF download uses the browser's print engine ("Save as PDF"), so the text stays selectable and searchable.
- The ATS score comes from Wonder Resume's own checks. It does **not** guarantee results in any employer's ATS.
- Want accounts and cloud sync? Add a database-backed `store.js`.

## 📜 License and credit

The code is **dual-licensed**. You can use it under either of:

- [MIT License](LICENSE-MIT)
- [Apache License 2.0](LICENSE-APACHE)

at your option. Both let you use, modify and share the code, but you **must keep the copyright notice and license** in every copy. If you pick Apache-2.0, you must also keep the [NOTICE](NOTICE) file.

If you use or fork this project, please give credit:

> Based on [Wonder Resume](https://github.com/wondermayank/resume) by [Wondermayank](https://wondermayank.in/)

## 📬 Contact

[![Website](https://img.shields.io/badge/WEBSITE-wondermayank.in-573AFC?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/CONTACT-wondermayank.in/contact-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![Issues](https://img.shields.io/badge/OPEN_AN_ISSUE-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/wondermayank/resume/issues)

<div align="center">

Made with ❤️ in India by **[Wondermayank](https://wondermayank.in/)**

</div>
