Conversation Share Link:
[https://chatgpt.com/share/6b328e58-9b14-83ee-a341-7b6af108329c]

# Explain Company Search Task

**User:** Anonymous  
**Created:** 12/28/2026 19:29:39  
**Updated:** 12/28/2026 22:07:04  
**Exported:** 12/31/2026 1:27:15  
**Link:** [https://chatgpt.com/c/6b326b4a-8c44-83ee-a5e7-3ef8dba764c4](https://chatgpt.com/c/6b326b4a-8c44-83ee-a5e7-3ef8dba764c4)  

## Prompt:
28/12/2026, 19:29:41

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

## Response:
28/12/2026, 19:29:45 · gpt-6

Gayatri, this is a **practical project assignment for your FileSure job application.** They want you to build a real, working company search website using AI tools such as ChatGPT, Claude or Cursor.

The good news is that you don't need advanced AI/ML knowledge for this project. You need to demonstrate your frontend development, problem-solving, AI prompting and software development skills.

Let me explain exactly what you need to do.

# 1\. What do they want you to build?

You need to build a **Company Search Website** using their dataset of 600 fictional Indian companies.

Imagine someone searches for\:

- Tata Technologies
- Tata Technlogies (spelling mistake)
- TATA TECHNOLOGIES
- An old company name
- A company registration number

Your website should still find the correct company.

[![How to navigate Firmable](https://images.openai.com/static-rsc-4/ovzBfRY3dfk1tVkyvYsbdw2r1VnBvKinz5LSA8FN2Afi2TaNykgGgzfqoIfV92Q-EjBaKUlc3xT4kaeZFVDIyc-BO3TEwucuEBeJrxvMGJH0-hXW7pV3qezSWNyQzkmucjMMGUl0xmrqQhI-0QVpOCAjFsFlaQooAb-HNAbIc3FG-Y9SDy1G4X27pgXDvPel?purpose=fullsize)](https://help.firmable.com/how-to-get-around-firmable)

# 2\. Features your website must have

There are five important requirements.

| Feature | What it means |
|--------|--------|
| Smart search | Find companies even with spelling mistakes |
| Old name search | Search using previously registered names |
| Company number | Search using company registration number |
| Filters | Filter companies by state and company status |
| No results | Show helpful messages when nothing matches |

For example\:

**User searches\:** `Relianc Industires`

**Expected result\:** The website should identify the closest matching company, even though the spelling is incorrect.

# 3\. What technology should you use?

I recommend this technology stack\:

| Technology | Purpose |
|--------|--------|
| HTML | Website structure |
| CSS | Professional design |
| JavaScript | Search functionality |
| Fuse.js | Fuzzy search and spelling mistakes |
| CSV | Store the 600 company records |
| GitHub | Store your code |
| Vercel | Deploy your website |

You don't need React or a backend for this assignment. A well-built HTML, CSS and JavaScript application is sufficient.

# 4\. How your website should look

I recommend a professional FileSure-inspired design.

[![How people use Bringo.co.uk: 3 insights from our analytics | Bringo posted on the topic | LinkedIn](https://images.openai.com/static-rsc-4/luP6H1yNSoyDXaYAC5avCohgAe66kLipg0nA1PM1by2N9uTILzlRG7C9h-CkB_8ADTy1eAgneFIwHwLirP74BM-7RJ33wlJNEgBAaZDJQ0oPYoykgVjacgtLJRhnNY9Cx4kPaWoUK3ciZz8kK2wSN2tj6X6lwOliuB9v6xZ2jKOoGJTpIqFrYz-AWRV4zM44?purpose=fullsize)](https://www.linkedin.com/posts/bringo-uk_%F0%9D%90%96%F0%9D%90%A1%F0%9D%90%9A%F0%9D%90%AD-%F0%9D%90%9A%F0%9D%90%AB%F0%9D%90%9E-%F0%9D%90%A9%F0%9D%90%9E%F0%9D%90%A8%F0%9D%90%A9%F0%9D%90%A5%F0%9D%90%9E-%F0%9D%90%AB%F0%9D%90%9E%F0%9D%90%9A%F0%9D%90%A5%F0%9D%90%A5%F0%9D%90%B2-activity-7390001257916178432-Z4M0)

[![Image](https://images.openai.com/static-rsc-4/RDJhMolyk2EpZcgTKG_rymDaRcs7AbrjM5KB8fnAmNYKa1WfjFhDAqJcBlh0IaZT2CtBeIGj69Ql_yInUJ2iL4UERD8y9BKiB2m9JxjH7-MuAwh2OCnTThiLaJg0sm7JI_JM04WBTFBv9tdIZRsaD6wwlY3GoHUVySRpdXyyBMQ1FGg6a6pMY0C2M1ksCBjl?purpose=fullsize)](https://weedoo.in/blog/how-to-access-company-details-via-mca-master-data)

[![wer-zu-wem – B2B Datenplattform für DACH | Login & Zugang](https://images.openai.com/static-rsc-4/JpBimDQYfeW9bBwBRlrExWmRzb8lSI7r-mRvsCrPgK2kx2VeDb0B8dBs6cVeaGzsG61QSBU2kjT-uVmiTquInNv9EBeyHJxjDNY3lb2aVH_lnqFs3TzoAiLqazH4KScwBR6MRaHoq6idIQTFXy19nll8M3Shc0nn90OK8gTud-bpoVdmVi4qeeZuSnNHPdzJ?purpose=fullsize)](https://zugang.wer-zu-wem.de/)

[![Complete Guide to MCA Company Search in India Using Filesure](https://images.openai.com/static-rsc-4/ep0tzXtPThhU_0QLSjRxVTzJFsNVUTCCM2E5S4jDvcAXYEkIJoj79NXd9NE3RLxO-sQKMPYReduHhugcDHbFhwc3oyq9a2j4ZeoFKqneueV2PsTUklS4eZeD1hS8Ua1vRcTQumQs0Pl_ROAHJtmZ5qWpAFxND5EwqveJgjlThl_zBkJLA-rnGlFouXXKa_xt?purpose=fullsize)](https://help.filesure.in/portal/en/kb/articles/complete-guide-to-mca-company-search-in-india-using-filesure)

[![Custom interactive maps for your business - Mapplic](https://images.openai.com/static-rsc-4/16ZxRchGUCdwt62klKkGKhryF_60PraTsD9zQaSHqL1VPg45fyRnnY8sdn39durMzpbLbfxakkjqjb8D8y0xP1vk7UysMDaFG-JflkVi80t-IKBo8BBc5RzlS3gpsxFBKCk-vu33GjWEHYZaXRWMWQSkV9PgmPnIQIlNmdgrz5I2m3ulsrlIbNQdJ96nO44H?purpose=fullsize)](https://host.mapplic.com/)

[![Lexis® Company Profiles | AI Assistant & Legal Research Platform | LexisNexis Canada](https://images.openai.com/static-rsc-4/Sf66pXWcAUAsSokm8Oa1IHPP34pmlKVoreeA8q3QcB5-SwVns7uf4ea06HL1yUan85h16TjPjWeh0X4Ag4m6_f5zn8kN8ffHVuwwRMt_t-1ZnzzcvjyUA_NUlpGVN5Bo4bOurUweqLo_5MCDgviIc6GZwPKEAYkWJh-xROWMYSiyLksauHWS2drAz1gQEcGY?purpose=fullsize)](https://www.lexisnexis.com/en-ca/products/lexis-company-profiles)

[![Next Gen MSME](https://images.openai.com/static-rsc-4/sKdrU-LreWNoutyjQP0HllO0NgRdU4lOLcwE9MI6-LJCDNRHxH_FCrvAbhHLOK2IAoSkcdB8axUiro-2LrVtKDCgax9FZIlmPIulbpQFi532_rYHIJde8ZIsiOnNbaQRzs0RBLB9753QhmUtKdU5xSmYBbYFxzn5s-nMt8YW9H6RjhmF9zoSUSmd3CQdSoop?purpose=fullsize)](https://www.nextgenmsme.com/)

[![Business Directory | FeldsparTech](https://images.openai.com/static-rsc-4/0v9x0QEl8FnEPL5FFC3Xny0DcJLJSAfKMQ4XWGUcRCQ3RdJb5KL0fjfxjukReeJy_97J4_9vaiqEsdfwwYrkiv3LXODXNrMDAmjV-uWzF_kfl0enf30C9Lo5slhwwNJrSvJNFHQn9QOplvNwshSNUzmBsoqc1iRpJuVUo2p1X-zu1L0S9MuONQ5RY_0q0mn3?purpose=fullsize)](https://www.feldspartech.com/business-directory)

[![#vendorrisk #saas #compliance #thirdpartyrisk #startup #cybersecurity #grc | Vendorfy.ai](https://images.openai.com/static-rsc-4/7xU0O0zP2OeJl6NvMcyxeSEZY2YuqqdRLJaFtOiFoZzkXBOI4oUQ9fsh5DSJjFLWenLWilGhCJYOh4Yh5ajj-zbe3xgUr0oEFJq_qLRjpKaNvwvAQJGsBxwjc7lt53LPCZ_kWvw4LT-GaWE0ccyfy-sEaJW6E4-L1LoCNzlgcQA__0-Ail99XtkxXW9cze-d?purpose=fullsize)](https://www.linkedin.com/posts/vendorfy-ai_vendorrisk-saas-compliance-activity-7378416281198284800-OeBG)

[![Kayla Shults - UX + UI for the New Search Experience on Dun&Bradstreet](https://images.openai.com/static-rsc-4/hxpWapl2mPCpiKzF3jjdKeFsUOD9KYh--G4-wXwnCk5PlmM2kyHN450jX6NyfRTjZlOxLh3GcURZydzKyPh3x72t2F6LKY4r9Hws9PFsqBg7cDqPHYqAABk5KIFlHWYMXETeNAT8CF0zxHDFZDRVMLJfGBTCCdn273KxI6-PE5iVLqxxUZEwsPNygW6-jKDx?purpose=fullsize)](https://kaylashults.com/integrated-dnb-search-experience)

[![Inc42 Datalabs: India's #1 Startup Intelligence Platform](https://images.openai.com/static-rsc-4/yFFbGRJpv2gsrOYeT8mOe2CtMmpO_DndhhCvNV8r8kihHOKgVmnQ68wU80SnoYPDHgvvoTHx0r6TT4vjNXmrQ5iEa9YdjTPSTp6QK-v-GN3zTZ6ifTT3vdxA-9WmToRLh9G-2tbDa_NK6IfGz_HHyBamwTOmwbj_nK5JSPgxemdjqwYOiHj06RibnnYO1GrC?purpose=fullsize)](https://inc42.com/datalabs/)

[![Indian Corporate Data | Planetexim.net](https://images.openai.com/static-rsc-4/SrO4i08SeDsezEHajH2FL0Ne4lu40xK0vAQtNOtTW1rVavdPajPVZZ9AaAe7BXWdk6JxUQB0WYJLKa_e89jekVGeDoYAFrHFiludCfCa-YBxLAv3lO_LmPhYl3RDX81JmcxaqryogJcmjniCPllp1DDiJHtNBaslwWmShQwigGyeRmYNQTeSczdyvMEhh05P?purpose=fullsize)](https://www.planetexim.net/indian-company-data.html)

[![OC Brethren | PBCC Business Network Intelligence | Plymouth Brethren Christian Church](https://images.openai.com/static-rsc-4/dfOpMYTBX9TSrV7KXYff5jV6RXrqiXuDAm0P72G1V8FSV95OKoudrRrKhUPe-tUETbnz8Q0xzd-fucWhtaLbDeLBPgzwrUWv88ZL9GQVsXNclrqiv0kxvQ-b8wwaYlgrV-yWtbWd5Ghja_d7MbbUWin1bgZTpskK30_0E9oz4Zpw6CKA5QD5ElkeFm6sU6e3?purpose=fullsize)](https://openandcandid.com/oc-brethren/)

[![Redrob AI | LLMs for the next billion users.](https://images.openai.com/static-rsc-4/cDeBXYqF8g_ar93Lmi8LhjJZTdcNcu8gDkSKQowlAXnJDlz1BgSZjHJhwX9UxCZVHI5wt5GBQ1DZDbnjFh64uwogtwvRGPCiQEoz0cuIZbdZ0Plc5LUhB6kpetaxakbiW3Km8cRhJkw-mWx4en18iM-eGD9RIF1Dz5JjREdSn6Moz6cwodIGgfD7IaJKW3GY?purpose=fullsize)](https://redrob.io/)

[![CleanConnect | Znajdź najlepszych profesjonalistów od sprzątania](https://images.openai.com/static-rsc-4/8GHixTnMTfj1-JXu09Mc3Gf0Wd-PewpgDxTlPkpJ4XEEz-wsm5S43c9mPTrk6wY60ydhMg5D0tw93gFjQ__s9K6zU6Wt6uRn75FYyqAYv1G70_BvOzQsmB61VC9CMFnqJQfwV_nOliuP6-ZgRHR4vRR9PzN2xCtPTjMaKrywTi_hRDYYoKKZOZunykkTvkd3?purpose=fullsize)](https://cleanconnect.pl/)

Your website should contain\:

1. **Header\:** FileSure-inspired branding.
2. **Main heading\:** Find Any Indian Company.
3. **Search bar\:** Search by company name, old name or CIN.
4. **Filters\:** State and company status.
5. **Results\:** Company name, CIN, state, status and other useful information from the CSV.
6. **Empty state\:** Helpful message if no companies match.
7. **Responsive design\:** Should work on mobile and laptop.

# 5\. What exactly must you submit?

## Submission checklist

1 **Live website link**

Your deployed website on Vercel, Netlify or GitHub Pages.

---

2 **Public GitHub repository**

Complete source code.

---

3 **AI conversation history**

Create an `ai-chats` folder and include your actual, unedited ChatGPT/Claude conversations in Markdown format. Also provide share links.

---

4 **Project demonstration video**

A 5-minute video (maximum 10 minutes) showing your face, screen and explaining your project.

**Important\:** They explicitly say that without the AI chats and demonstration video, your project will not be reviewed. Don't leave these until the last minute.

# 6\. How will they evaluate you?

## Evaluation criteria

The most interesting part is that **35% of your marks are for how you use AI.**

They want to see\:

- How clearly you explain requirements to ChatGPT.
- Whether you check the generated code.
- Whether you identify mistakes made by AI.
- Whether you correct those mistakes.
- Whether you understand your final project.

# 7\. Our development plan

Since the deadline is 31 December 2026, we should complete this in stages.

| Stage | Work |
|--------|--------|
| 1 | Download and understand the CSV |
| 2 | Plan website design and architecture |
| 3 | Build search functionality |
| 4 | Implement filters and error handling |
| 5 | Make the website professional and responsive |
| 6 | Test spelling mistakes and similar company names |
| 7 | Upload code to GitHub |
| 8 | Deploy using Vercel |
| 9 | Export AI chats and record demonstration video |

**My recommendation\:** Don't just make a basic search bar. Focus on accurate fuzzy searching, a polished interface, and proper testing. These will make your submission stronger.

---

# 8\. Let's start building it together

We'll work step by step on your MacBook using VS Code. I'll help you write the code, understand it, test it and deploy it.

**First step\:** Download the original company dataset from the assignment\:

[careers.filesure.in](https://careers.filesure.in/public/data/companies.csv?utm_source=chatgpt.com)

Once you've downloaded it, upload the CSV file here.

I'll inspect the actual 600 company records and then we'll start building your project based on the real dataset, rather than making assumptions about its columns.

**Our goal: Build a project that you can confidently demonstrate and explain in the next interview.**

## Prompt:
28/12/2026, 19:31:49

now tell me step by step what to do how to do which technology we will use first tell me everything what we are buiding and how everything

## Response:
28/12/2026, 19:32:26 · gpt-6

# FileSure Company Search - Complete Project Roadmap

Gayatri, we'll build this project from scratch, step by step, on your MacBook using VS Code.

I want you to understand not just how to build it, but also why we're using each technology, how the search works, how the files connect, and how to explain everything in your interview.

Our goal is to create a professional company-search platform that looks like a real product that could be launched on FileSure.in.

# 1\. First, understand what we are building

**Project name\:** FileSure - Smart Company Search

**Project type\:** Web Development / Smart Search Application

**Main purpose\:** Help users find Indian companies and LLPs from a database of 600 records, even when they don't know the exact registered company name.

Imagine a CA (Chartered Accountant) wants to find a company.

They enter\:

`Relianc Industires`

But the actual company name in the dataset is\:

`Reliance Industries Limited`

Our search system should understand that these names are similar and display the correct result.

It should also support searching by\:

- Current company name.
- Previous/old company name.
- Company Identification Number (CIN) or LLP Identification Number (LLPIN), depending on the dataset.
- Partial names.
- Incorrect spellings.

It should allow users to filter the results by state and company status.

## What the finished website will look like
[![Company Profile Listing Web Platform UI by Diksha Mahajan on Dribbble](https://images.openai.com/static-rsc-4/VNbr__oFlhTi5Jl5KjXbQ5g3VRHViKeoe1m4oxXjHrI3O0Z1x2ar94aySma-LG7Z_1aGI3PaX3IdRIBuAYQftzaVf7mPTd2GTC1oQIn32tW08XWKbxwQRqOba4mlLyhsFKycN1QaQy0wGPxyxK20LUbwt43SFE-ZZl-iaTaYI_-OoNYNZuHTpRjmVDADPr7a?purpose=fullsize)](https://dribbble.com/shots/25176561-Company-Profile-Listing-Web-Platform-UI)

Our website will have these sections\:

**FILESURE** (Company database)

INDIAN COMPANY INTELLIGENCE

---

# Find the right company.

Search Indian companies and LLPs by name, previous name or registration number.

Search company name or CIN...

Example: Reliance, Relianc Industries, or company number

State

**All states**

Status

**All statuses**

---

**Company results**

**Example Technologies Limited**

Registration number • Example CIN

Maharashtra

(Active)

Illustrative preview only. Actual records will come from your CSV.

This is the type of experience we'll build. The real company details will come from your supplied dataset, not from invented examples.

# 2\. Technologies we will use

I recommend a simple but professional technology stack. We don't need unnecessary complexity.

[![LalitKushwah (Lalit Kushwah) · GitHub](https://images.openai.com/static-rsc-4/bLVuMPji9euW6BqYuuX-Dx5JboLYw70L165kF94WoL9HYb548NUy7t9M4sS8MUJMh1flWOAKXSxIn8Pkk04PyuAVkOzB40kozz7R2_FjuTv8k7pmdprvZf5c1Rmn3GeyKU-HXmnFDdpyrqlW1YYgVJ8p6O7vXzr6pk3bSK-hTnr2NpaWsYTezjZMOqMgtM4T?purpose=fullsize)](https://github.com/LalitKushwah)

**HTML5**

Creates the structure of the website: headings, search bar, filters, results and buttons.

---

[![Agencia DN | Desarrollo de Software, Web y Marketing Digital en Perú](https://images.openai.com/static-rsc-4/f2htnG3zH2TovS8M5wAkZbeBvrks0su1kEbYlS4NwphUX8DFxtm56HdfJDUMqiLjbLowoYgYGcYJZIFYveGiAs_uKhM-06hnhtb6OJ5QVxZQdo2o9YxD4XTo6znLQw5rl9KFnTGKI64HrSsBIeI7qUxOLY3fd3wLPzHpIKW_uTho0-uifUsN_0orid-Csg-8?purpose=fullsize)](https://agenciadn.net.pe/)

**CSS3**

Controls colours, fonts, spacing, responsive layouts, cards and professional design.

---

[![JavaScript color icon in PNG, SVG](https://images.openai.com/static-rsc-4/U4LwHMKiRcblrxOllQIQQwQAf9-tsTNuotzxVj_GdXbaWe1a4ZVqN8qwX3xbVRdL7CehBC8NDtkFPaR1dVssngsTyVqMiOtvLgBQGMOMLWuyOjubN4l1HLSTo2O4b-XCFiG9pXlBM337VYjAPTfHSQKpjODBO1hCfO-zasHpI0Ww-6hXPpLJG6RsH08jAnea?purpose=fullsize)](https://icons8.com/icon/108784/javascript)

**JavaScript**

Handles search, filters, displaying records, validation and user interactions.

---

[![Fuse.js - Landing Page Visual by usrnk1 on Dribbble](https://images.openai.com/static-rsc-4/POYjNmvB44iaacgTopusDcNqHrv_eUUAMcTwwIeXb3dqJgGx_SRlIhAv5pPF6ipFsh_eaofIQwGu8_SDQu833mZFMoDrsGyjLuS7xHnYywW8b6lUVf90A1X20bXRczU3eH44YREv_lgu1pYPzcNruoTsprf2SjwFyV13fGtGAiGJ__8-i_WlmMN_n-aVC6pT?purpose=fullsize)](https://dribbble.com/shots/23209667-Fuse-js-Landing-Page-Visual)

**Fuse.js**

Performs fuzzy searching. It helps find results despite spelling mistakes and partial matches.

---

[![CSV File Icon. Vector File Format. CSV File Extension Modern Flat Design](https://images.openai.com/static-rsc-4/gLDD7gLs59fQSsrmyMRoRqBZWTKUyiHixMUN68r6HhxdvQjvq0JGMDFbP7o-5UppPbYyKWP-s2TSmqWe8R0l_duJlJnPzJwpbFBrqcyTHYW7fbPH6msqvfy7cl-TSYBs2RExkXthfffbzt1EqTjjnQJDjC4jjBT6l3uCu_EQya9_9_THcev9KcZsDfk9C7vL?purpose=fullsize)](https://media.gettyimages.com/id/1731606414/vector/csv-file-icon-vector-file-format-csv-file-extension-modern-flat-design.jpg?b=1&s=612x612&w=0&k=20&c=upkFa-XNBCSSMurTs1CIuj-qBEhEjrgIMkrYmIetzsU=)

**CSV dataset**

Stores the 600 company records provided by FileSure.

---

[![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/MQxBAceGnrUEa4aVYtruFN9023LDri6zwP0riUdkhozgQlDZr5pSjhV80Bw7bGSRJbX3q8HIL-_DEnJVkQp0R8Uc_BE_R-LJUvdgSIVU0wUUviW6N-SykoKlMvY_cSkwsPRwaeCKImnN-Rn-5r80G6ZcC9MFlmuAI2dkxWTMrpjpoOccSANo_rLDTpqgRwGH?purpose=fullsize)](https://www.afterdawn.com/news/article.cfm/2018/06/04/microsoft-to-acquire-github)

**GitHub**

Stores your project code in a public repository.

---

[![Image Component with Next.js](https://images.openai.com/static-rsc-4/sttmHO2ArEjoNasmTb4pqQlLLpHO-ujGN8xgKEcTF5hGMw97xtAlCyZTSIONk_zPv0w7qJ5htrPDmLtmQM3rf_nvH1JU7g4kLUMkwmmHj8rTpLps1Vpq1qPMz7vwrnY6DF9E2XBQnH5_EN76umE4gGtt2SXnJjVErcH71saQp2J-MK7nCXZ59Lh9T--MK4LE?purpose=fullsize)](https://image-component.nextjs.gallery/)

**Vercel**

Publishes your website online so the FileSure team can access it.

### Why are we using Fuse.js?

This is one of the most important decisions in our project.

Normal JavaScript search generally checks whether the entered text exists inside a string.

For example\:

- Search `Reliance` → finds `Reliance Industries`\.
- Search `Relianc` → may find it with a partial substring match.
- Search `Relience` → may not find it.

Fuse.js supports approximate matching, so it can find similar text even when the spelling is incorrect.

We'll configure it to search across company names and old names, with suitable weights and thresholds. We'll also handle registration numbers separately using exact and partial matching because numbers should not be treated like ordinary words.

# 3\. How the complete system will work

Let's understand the architecture.

**User**

Enters a company name or registration number

**Frontend - HTML, CSS, JavaScript**

Captures search input and filter selections

**CSV Data Loading**

Reads the 600 company records

**Search Engine - Fuse.js + Exact Matching**

Matches current names, old names and company numbers

**Filtering and Ranking**

Applies state/status filters and ranks relevant results

**Search Results**

Displays matching company records or helpful empty states

**Important architecture decision\:** For 600 records, we don't need a complicated backend or database server. We'll load the supplied CSV in the browser and search locally. This keeps the application lightweight, fast and easy to deploy.

# 4\. Website features we will implement

Here is the full feature list.

| Feature | How it will work |
|--------|--------|
| Smart search | Fuzzy name matching |
| Old name search | Search previous registered names |
| CIN/LLPIN search | Exact and partial number matching |
| Case-insensitive search | Reliance = RELIANCE |
| Typo tolerance | Relience = Reliance |
| State filter | Select a particular state |
| Status filter | Active, inactive, etc., based on dataset |
| Sorting | Sort results by company name or relevance |
| Result count | Show how many companies match |
| Clear search | Reset search and filters |
| Empty state | Show helpful suggestions |
| Long input handling | Handle unusually long searches safely |
| Mobile responsive | Adapt to mobile screens |

We'll also highlight the matching part of a company name and indicate when a result was matched using an old name.

# 5\. Project folder structure

We'll create a project folder named `filesure-company-search`\.

Inside it, we'll maintain this structure\:

**filesure-company-search/**

**data/**

companies.csv

**css/**

style.css

**js/**

app.js

search.js

data.js

**ai-chats/**

index.html

README.md

We'll add further files only if they are genuinely needed.

# 6\. Development plan - step by step

We'll complete the project in nine stages.

1. **Stage 1 - Dataset analysis**
   
   Download and inspect the CSV. Understand its columns, company records, old names, CIN/LLPIN, state and status fields.
   
   (Start here)
2. **Stage 2 - Project setup**
   
   Open VS Code, create the project folder, create files and connect the dataset.
3. **Stage 3 - Website design**
   
   Create the header, search area, filters, result table/cards and responsive layout.
4. **Stage 4 - Search engine**
   
   Implement exact matching, partial matching, Fuse.js fuzzy search, old-name matching and registration number search.
5. **Stage 5 - Filters and results**
   
   Add state/status filters, sorting, result counts, clear functionality and highlighted matches.
6. **Stage 6 - Testing**
   
   Test spelling errors, similar company names, empty input, invalid searches, long inputs and mobile layouts.
7. **Stage 7 - GitHub**
   
   Create a public repository and push all source files and the AI chat exports.
8. **Stage 8 - Deployment**
   
   Deploy the website on Vercel and check that it works using a public link.
9. **Stage 9 - Submission**
   
   Prepare AI conversation exports, record the project demonstration and submit all four deliverables.

# 7\. How the search engine will actually work

This is the most important technical part of your assignment. You should understand this before we start coding.

We'll use a multi-step search strategy instead of relying only on Fuse.js.

### Search process

Suppose the database contains\:

`Reliance Industries Limited`

The user enters\:

`Relience Industris`

Our search engine will\:

1. Read the user's search input.
2. Convert it to lowercase.
3. Remove unnecessary spaces and normalize punctuation.
4. Check whether it matches a company registration number.
5. Check exact and partial company-name matches.
6. Use Fuse.js to find approximate spelling matches.
7. Combine and rank the results.
8. Apply the selected state and status filters.
9. Display the best matching companies.

### How will we distinguish similar companies?

Suppose the dataset contains\:

- ABC Technologies Limited
- ABC Technologies Private Limited
- ABC Technologies LLP

We should not simply show one result and hide the others.

We'll show all relevant matches with their registration numbers, legal names, state and status. This is especially important because CAs and lawyers need to identify the correct legal entity.

### What happens when nothing matches?

We'll create helpful empty states, for example\:

**No companies found**

We couldn't find a company matching "xyz12345".

**Try these suggestions\:**

- Check the spelling.
- Try a shorter company name.
- Search using the CIN or LLPIN.
- Clear your filters and try again.
  
  Illustrative empty-state design.

We'll also handle\:

- Empty search: Show an introductory message rather than all 600 records immediately.
- Very long search: Limit or validate the input.
- Invalid characters: Handle safely without breaking the page.
- No results after filters: Suggest clearing the filters.

# 8\. How we will use AI

This assignment specifically evaluates how well you work with AI.

We'll use ChatGPT as our development assistant.

But there is an important difference between asking\:

"Make me a company search website."

And giving AI a clear development requirement.

Our approach will be\:

| Step | What we'll do |
|--------|--------|
| Understand | Explain the assignment and requirements |
| Plan | Ask AI to suggest architecture |
| Generate | Generate code for individual components |
| Review | Check the generated code |
| Test | Run actual searches against the CSV |
| Improve | Correct bugs and improve the design |
| Document | Explain architecture and decisions in README |

**One important requirement\:** Keep the actual conversations you have with ChatGPT. The company wants the unedited conversations, not a summary written by AI.

When we encounter an AI-generated mistake, we'll keep track of\:

- What AI suggested.
- What was incorrect.
- How we identified the problem.
- How we corrected it.

That gives you real examples to discuss in your demonstration.

# 9\. How we will test the project

Before deploying, we'll test it using actual company records from the CSV.

| Test | Expected behaviour |
|--------|--------|
| Exact company name | Correct company appears |
| Incorrect spelling | Similar company appears |
| Old company name | Current company record appears |
| CIN/LLPIN | Correct registration record appears |
| Partial name | Relevant matches appear |
| Different capitalization | Same relevant matches appear |
| State filter | Only selected state appears |
| Status filter | Only selected status appears |
| Wrong name | Helpful no-results message |
| Very long input | Page remains functional |
| Mobile screen | Website remains usable |

We'll also verify that the search doesn't return an unrelated company just because its name happens to be similar.

# 10\. Deployment and final submission
[![Deploying Next.js Boilerplates | Next.js Templates](https://images.openai.com/static-rsc-4/f_ehRGWpzWamua_T-v2VMjvHpS95XxMrTn_NNd_YidOHsWWarBFBdP-e-ElunpOm5ax-6_e_jPamGmArc56buSYqrzF12cvfB8kGeWQ-plHEcUYTp4X56fq_Bq1RrB9WQn0t8SaZ49ejU3znM5MitgvaLf-hbKnTVdm0pbA9DR87PAUD9olAn8QS_LjspSqH?purpose=fullsize)](https://nextjstemplates.com/docs/deploy)

We'll use\:

- **GitHub\:** Upload and maintain the source code.
- **Vercel\:** Host the website publicly.
- **README.md\:** Explain the project, technology stack, architecture, setup and search approach.
- **ai-chats\:** Store genuine Markdown exports of all AI conversations.

For the video, you'll demonstrate the live website, walk through a search from input to result, explain your design and architecture decisions, and show a genuine example of an AI mistake and how you fixed it.

Don't memorize a script. You should understand the project well enough to explain it naturally.

---

# 11\. Let's begin - Stage 1: Set up your MacBook

Don't start writing code yet. First, let's prepare everything properly.

## Step 1: Download the company dataset

1\. Open this link\:

[careers.filesure.in](https://careers.filesure.in/public/data/companies.csv?utm_source=chatgpt.com)

2. Your browser should download a file named `companies.csv`\.
3. Open your Mac's **Downloads** folder.
4. Check that `companies.csv` is present.

## Step 2: Open VS Code
[![Macで始めるClaude Code入門（VSCode完全セットアップガイド）](https://images.openai.com/static-rsc-4/WtTrSdEQvnWID354B6y6OIQZFLP2FePmuPQzjRK-QEifEAwX_f8PjD4aOHPt7Nrz24dzfPtSQkKgy6MYUT_dbY6Yu5Ih7tjvd2rh-MG7WBzXBOJEbIOZQDfxwfrCtbY-T1hSXGKvw4ZZx5S-HmIxL1QrrgHwv3252Ev7jb2HjTqyiw05iIc2vqTjaApUJWo7?purpose=fullsize)](https://zenn.dev/deepflowdesign/articles/claude-code-vscode-setup)

1. Open Visual Studio Code.
2. Click **File → Open Folder**\.
3. Create a new folder named\:
   
   `filesure-company-search`
4. Select that folder and click Open.

## Step 3: Prepare the technologies

We will use these exact technologies\:

| Technology | Our implementation |
|--------|--------|
| HTML5 | Main webpage |
| CSS3 | UI and responsive design |
| JavaScript | Application logic |
| Fuse.js | Fuzzy company-name search |
| PapaParse | Reading CSV data reliably |
| Git/GitHub | Version control and repository |
| Vercel | Public deployment |

We'll use Fuse.js and PapaParse through their browser-compatible libraries initially. This means you won't need to configure React, Node.js or a database server just to run the application.

## Step 4: Understand the files before creating them

Our initial project structure will be\:

```text
filesure-company-search/
│
├── index.html
├── README.md
│
├── data/
│   └── companies.csv
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── data.js
│   └── search.js
│
└── ai-chats/
```

We'll create these files gradually as we build each feature.

## Your first task

**Setup checklist** (/4 completed)

**After completing these steps, upload `companies.csv here`\.**

I want to inspect the actual dataset before writing the search code. We need to know the real column names, how old company names are stored, and how CIN/LLPIN and status are represented.

Then we'll build the actual website together, one file at a time. I'll explain where to click, what code to paste, how to run it, and how to test it.

**Deadline reminder\:** Thursday, 31 December 2026, 11:59 PM IST. We have three days, so we'll prioritize a fully working, tested and deployed project over unnecessary complexity.

## Prompt:
28/12/2026, 19:42:20

this is csv file company provided

[Attachment: companies.csv]

## Response:
28/12/2026, 19:42:22 · gpt-6

> **Inspecting companies dataset structure and completeness**
>
>
> **Inspected companies dataset structure and validated data quality**
>
> 
>
> Worked for 16s

Perfect, Gayatri\! I've received the **actual CSV file provided by FileSure** and inspected its contents.

This is exactly what we needed before starting development. Now we can build the project using the real company data rather than sample records.

# Stage 1: Understanding your actual dataset

**companies.csv** (Successfully read)

# 600

Total company records

---

# 7

Columns

# 10

States

# 90

Previous company names

# 4

Company statuses

## 1\. The seven columns in your CSV

Your actual CSV contains these columns\:

| Column | Meaning |
|--------|--------|
| `company_number` | Unique company registration number |
| `name` | Current registered company name |
| `old_name` | Previous company name |
| `state` | Registered state |
| `incorporated` | Date of incorporation |
| `status` | Current company status |
| `paid_up_capital_inr` | Paid-up capital in Indian rupees |

**Important\:** The dataset calls the registration identifier `company_number`\. We'll use that exact column instead of assuming it is named CIN.

## 2\. Company status distribution

Your dataset contains\:

We'll use these four actual statuses in our status filter.

## 3\. States available

Your dataset contains these 10 states\:

- Delhi
- Gujarat
- Karnataka
- Kerala
- Maharashtra
- Rajasthan
- Tamil Nadu
- Telangana
- Uttar Pradesh
- West Bengal

We'll populate the state dropdown automatically from the dataset, rather than typing state names manually.

## 4\. An important discovery

There are two details we need to handle carefully\:

- **90 records** have previous company names.
- **176 current company names** are duplicated.

This is important for our search design.

We must not assume that every company name is unique. We'll identify companies using their registration numbers and display enough information to distinguish similar or identical names.

Also, 510 records have no previous name. We'll handle these missing values safely.

# 5\. How this changes our development plan

Now that we know the actual columns, our search engine will work like this\:

| Search input | Column searched |
|--------|--------|
| Company name | `name` |
| Previous company name | `old_name` |
| Registration number | `company_number` |
| State filter | `state` |
| Status filter | `status` |

We'll also display\:

- Company name
- Company number
- Previous name (when available)
- State
- Incorporation date
- Status
- Paid-up capital

This will give users enough information to distinguish companies.

# 6\. Now do this on your MacBook

We need to place the CSV inside your project folder.

[![Discord Bot for AWS Blogs with Terraform and GitHub Actions | Cloud Native Daily](https://images.openai.com/static-rsc-4/p1fWpwocswWNXA6wH67RVdiTmLl-k7pK_ty2vQLfoyGNi3Upr5xIPgxE0kL27riXljg2OaPC2kWe35_7yej46HwOAaH02sy-cmHjRpFOzwJu23KRzOjBGNm0FPTKFMiZLfK9_ny28eAMcgd9f9SU0f_iSxsWKLxRSjkrM6ICa3bpm_A_5ydxdYP9JgPWyiGC?purpose=fullsize)](https://medium.com/cloud-native-daily/discord-bot-for-aws-blogs-leveraging-terraform-ansible-ec2-and-github-actions-b32d5a9755a7)

**Step 1.** Open VS Code.

**Step 2.** Open your `filesure-company-search` folder.

**Step 3.** In the VS Code Explorer, create a new folder called\:

`data`

**Step 4.** Open your Mac's Downloads folder (or wherever you saved the CSV).

**Step 5.** Copy `companies.csv`\.

**Step 6.** Paste it inside the `data` folder.

Your structure should now look like this\:

```text
filesure-company-search/
│
└── data/
    └── companies.csv
```

(Dataset ready for development)

# 7\. What we'll build next

Our next task is creating the actual website structure.

We'll create\:

1. `index.html` - Main website.
2. `css/style.css` - Professional FileSure-inspired design.
3. `js/data.js` - Load and process the CSV using PapaParse.
4. `js/search.js` - Smart search using Fuse.js.
5. `js/app.js` - Connect everything and handle user interactions.

We'll build and test each part before moving to the next.

**One important decision\:** We'll use HTML, CSS and JavaScript without React or a backend. For only 600 records, this is a simpler architecture and is perfectly reasonable. We'll make sure the deployed site loads the CSV correctly.

**Tell me once you've placed `companies.csv` inside the `data` folder.** Then we'll create our first file, `index.html`, and start building the real FileSure website.

## Prompt:
28/12/2026, 19:46:49

i want to ask colour of website and what are you including tell me everthing first

## Response:
28/12/2026, 19:46:50 · gpt-6

Absolutely, Gayatri. Before writing any code, let's finalize the **complete website design, colours, layout, features and user experience**\. We should make these decisions first so we don't have to redesign everything later.

My recommendation is to create a premium, professional financial-information platform rather than a basic college project.

# 1\. Website design theme

(My recommendation) **Premium Corporate - Navy Blue + White + Teal**

Why this combination?

FileSure is dealing with official company records. Its users include Chartered Accountants, lawyers, business owners and professionals. The website should communicate\:

- Trust and reliability
- Professionalism
- Accuracy
- Simplicity
- Modern technology

## Our colour palette

## FileSure brand colours

**Deep Navy**

\#142D4E

Main branding, headings

**Pure White**

\#FFFFFF

Main background

**Teal**

\#167D83

Buttons and highlights

**Light Grey**

\#F3F6FA

Page backgrounds

**Green**

\#16A36A

Active status

**Amber**

\#D97706

Warnings and inactive states

We'll use navy for authority, white for clarity and teal for interactive elements.

# 2\. Complete homepage design

This is the layout I propose.

[![~ Crunchbase Website Re-design. by OPENBASE® on Dribbble](https://images.openai.com/static-rsc-4/rFS0rm64zwhLmkLhIJbCbCLFs3XZWJzS7F2TRgtAHhAStbITyDt1O8fOM0NAp1z4Ci4mZ1jOHZhyTvurU4GDaIYGgD2HUmbNzCB11SrzNKdrqXBNvmyKeUorYZYA1f6mr2zADRrDaIBvJHX2LWT7ClNH1J3Kesx3_UYbpJLSGSsOX1ek0-MnDzFMqVceKVul?purpose=fullsize)](https://dribbble.com/shots/20837276--Crunchbase-Website-Re-design)

## Section A - Navigation bar

At the top\:

**FileSure**

Company Search About

We'll include\:

- FileSure branding.
- Company Search navigation.
- About section.
- A clean and minimal navigation bar.

We won't add unnecessary login or signup buttons because this assignment doesn't require authentication.

## Section B - Hero section

This is the most important section.

(COMPANY INTELLIGENCE)

# Find the right company. With confidence.

Search Indian companies by registered name, previous name or company registration number.

Search by company name or number...

---

Try: Reliance Industries or a company number

Find records across 600 companies and LLPs.

We'll include a large search bar with\:

- Search icon.
- Placeholder text.
- Clear button when text is entered.
- Search as the user types.
- Suggestions for example searches.

## Section C - Search filters

Below the search bar, we'll place\:

**Refine your search**

State

All states

Company status

All statuses

**Clear all filters ↗**

The dropdowns will be populated automatically from the CSV.

## Section D - Search results
[![Company Profile Listing Web Platform UI by Diksha Mahajan on Dribbble](https://images.openai.com/static-rsc-4/VNbr__oFlhTi5Jl5KjXbQ5g3VRHViKeoe1m4oxXjHrI3O0Z1x2ar94aySma-LG7Z_1aGI3PaX3IdRIBuAYQftzaVf7mPTd2GTC1oQIn32tW08XWKbxwQRqOba4mlLyhsFKycN1QaQy0wGPxyxK20LUbwt43SFE-ZZl-iaTaYI_-OoNYNZuHTpRjmVDADPr7a?purpose=fullsize)](https://dribbble.com/shots/25176561-Company-Profile-Listing-Web-Platform-UI)

Each result will show\:

| Information | Purpose |
|--------|--------|
| Company name | Identify the legal entity |
| Company number | Distinguish similar names |
| Previous name | Identify renamed companies |
| State | Registered state |
| Incorporation date | Company history |
| Status | Current company status |
| Paid-up capital | Financial context |

We'll add a company details panel when the user selects a result. This will show all seven fields clearly without navigating away from the search page.

# 3\. Status badge colours

We'll use different colours for each actual status in your dataset.

**Active** (Active)

**Amalgamated** (Amalgamated)

**Strike Off** (Strike Off)

**Under Liquidation** (Under Liquidation)

These badges will help professionals identify company status quickly.

# 4\. Additional smart features

Apart from the basic requirements, I want to include some useful features that improve the quality of the project.

| Feature | What it does |
|--------|--------|
| Fuzzy search | Finds spelling mistakes |
| Old-name matching | Finds renamed companies |
| Exact number search | Finds companies by registration number |
| Partial matching | Finds companies from incomplete names |
| Search highlighting | Highlights matching text |
| Relevance ranking | Shows better matches first |
| Result counter | Shows number of matches |
| Sorting | Sorts by name or relevance |
| Clear filters | Resets all selections |
| Company details | Shows complete record |
| Empty-state suggestions | Helps when no results appear |
| Loading indicator | Shows while data loads |
| Error handling | Explains if the CSV cannot load |

One extra feature I'd like to include is **search result explanations**\.

For example\:

**Reliance Industries Limited** (Active)

Matched using fuzzy company-name search

---

Company number Actual CSV identifier

State **Maharashtra**

(Fuzzy name match)

Illustrative result, not a verified company record.

This helps the user understand why a result appeared.

# 5\. Typography and spacing

We'll use\:

- **Font\:** Inter (clean and professional).
- **Headings\:** Bold, deep navy.
- **Body text\:** Dark grey.
- **Buttons\:** Teal with white text.
- **Cards\:** White with subtle borders.
- **Corners\:** Rounded but not excessively rounded.
- **Shadows\:** Very light shadows.
- **Spacing\:** Consistent whitespace.

We want a premium enterprise product, not a colourful student dashboard.

# 6\. Mobile website design

The website must work on mobile as well.

[![Custom interactive maps for your business - Mapplic](https://images.openai.com/static-rsc-4/16ZxRchGUCdwt62klKkGKhryF_60PraTsD9zQaSHqL1VPg45fyRnnY8sdn39durMzpbLbfxakkjqjb8D8y0xP1vk7UysMDaFG-JflkVi80t-IKBo8BBc5RzlS3gpsxFBKCk-vu33GjWEHYZaXRWMWQSkV9PgmPnIQIlNmdgrz5I2m3ulsrlIbNQdJ96nO44H?purpose=fullsize)](https://host.mapplic.com/)

On mobile\:

- Navigation will become compact.
- Search bar will use full width.
- Filters will stack vertically.
- Company results will appear as cards instead of a wide table.
- Details will open in a mobile-friendly panel.
- Buttons will be easy to tap.

# 7\. Technologies and complete project structure

Our final stack will be\:

| Technology | Usage |
|--------|--------|
| HTML5 | Structure |
| CSS3 | Design |
| JavaScript ES6+ | Functionality |
| Fuse.js | Fuzzy search |
| PapaParse | CSV parsing |
| Lucide Icons | Icons |
| Git/GitHub | Version control |
| Vercel | Deployment |

Final folder structure\:

```text
filesure-company-search/
│
├── index.html
├── README.md
│
├── data/
│   └── companies.csv
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── search.js
│   └── app.js
│
└── ai-chats/
```

# 8\. Final design decisions

Here is what I propose we finalize\:

| Design element | Our choice |
|--------|--------|
| Theme | Premium corporate |
| Primary colour | Deep navy |
| Secondary colour | Teal |
| Background | White and light grey |
| Font | Inter |
| Layout | Modern search dashboard |
| Search | Large central search bar |
| Results | Professional table/cards |
| Filters | State and status |
| Details | Expandable details panel |
| Mobile | Fully responsive |
| Framework | Vanilla JavaScript |
| Hosting | Vercel |

---

# 9\. Before we start coding - choose your design preference

I recommend the first option, but I want your opinion before we finalize the visual identity.

**1\. Which colour theme do you prefer?**

**A. Navy + White + Teal**

Premium, trustworthy, professional. My recommendation.

**B. Royal Blue + White**

Modern technology-company appearance.

**C. Dark + Gold**

Luxury, premium financial platform.

---

**2\. Which homepage layout do you prefer?**

Centered search - large heading and search bar in the middle.

Dashboard style - sidebar filters and results area.

Hybrid - centered search with filters and results below.

---

**3\. Which additional features should we include?**

All are optional enhancements beyond the required assignment.

[Confirm my website design]

My advice: choose **A + Hybrid**\. It will give FileSure a professional corporate identity while making the search experience immediately understandable to first-time visitors.

## Prompt:
28/12/2026, 19:49:56

Finalize the FileSure website design using these preferences: Colour theme: navy; Homepage layout: hybrid; Additional features: details, highlight, sorting, explanations. Now guide me step by step to implement the design.

## Response:
28/12/2026, 19:49:58 · gpt-6

Perfect, Gayatri\! We'll finalize the design with your selected preferences and start implementing it.

We'll build **FileSure Smart Company Search** using a premium navy-and-white theme with a hybrid layout.

# 1\. Finalized website design

(Design finalized)

## FILESURE

(Company Intelligence)

---

**INDIAN COMPANY DATABASE**

# Find the right company. With confidence.

Search companies by name, previous name or registration number.

Search company name or number...

600 company records · 10 states

## Explore company records

Total companies

# 600

Active companies

# 339

**Company results** Illustrative preview

**Company name**

Company number · State · Incorporation date

(Active)

Visual direction for the finished website, not actual search results.

## Final design specifications

| Element | Final decision |
|--------|--------|
| Theme | Premium corporate |
| Primary | Navy `#142D4E` |
| Secondary | Teal `#167D83` |
| Background | White `#FFFFFF` |
| Section background | `#F3F6FA` |
| Text | `#172B45` |
| Font | Inter |
| Layout | Hybrid |
| Search | Large centered search |
| Results | Professional company cards/table |
| Details | Expandable side panel |
| Responsive | Desktop, tablet and mobile |

# 2\. What exactly are we implementing?

We'll divide the website into six main areas.

**1\. Navigation bar**

FileSure logo, Company Search and About.

---

**2\. Search section**

Large search box, fuzzy matching, old-name and company-number search.

---

**3\. Filters**

State and status dropdowns, clear filters.

---

**4\. Search results**

Company name, company number, state, date, status and paid-up capital.

---

**5\. Company details**

Expandable panel with complete company information and match explanation.

---

**6\. Responsive design**

Mobile-friendly filters, cards and company details.

# 3\. Final technology stack

We'll use the following technologies\:

| Technology | Why we need it |
|--------|--------|
| HTML5 | Website structure |
| CSS3 | Navy theme and responsive design |
| JavaScript | Search and application logic |
| Fuse.js | Typo-tolerant search |
| PapaParse | Read the CSV file |
| Lucide Icons | Professional icons |
| Git/GitHub | Source code management |
| Vercel | Website hosting |

We'll use Vanilla JavaScript, not React. For 600 records, this keeps the architecture simple and efficient.

# 4\. Let's start implementation on your MacBook

We'll build the project one stage at a time. Don't skip steps.

## Stage 1 - Project setup

(Starting now)

### Step 1. Open VS Code
[![Implementing Code Splitting in Shopify Theme App Extensions using Rollup | Hallo, I'm Mitchell Mudd!](https://images.openai.com/static-rsc-4/c8e6XppNPern-mb4i2zuQosOX65SKf6ltsoaiL0zPVt8fOCO990rUzQs1T7QQUc_ob_V5-q0v6-o-bgin9TKCKRaFpY03g-k2P0yrpI1urnikbRxw4jzqBK4gZVJAbIwOvfL8giaAgCyK5YbRu_2LxaN-ZbPXKYZ-3f2cCKuZUV_-W9gzBH5INdRnNJ-IcvL?purpose=fullsize)](https://www.mitchellmudd.dev/blog/implementing-code-splitting-shopify-theme-extensions-with-rollup)

1. Open VS Code.
2. Click **File** in the top menu.
3. Select **Open Folder**\.
4. Create a new folder named\:

`filesure-company-search`

5\. Open this folder.

### Step 2. Create the project folders

In the VS Code Explorer\:

1. Right-click the project folder.
2. Select New Folder.
3. Create `data`\.
4. Create `css`\.
5. Create `js`\.
6. Create `ai-chats`\.

Your folder should look like this\:

```text
filesure-company-search/
│
├── data/
├── css/
├── js/
└── ai-chats/
```

### Step 3. Place the CSV file

Copy the CSV you downloaded from FileSure and paste it inside the `data` folder.

It should be\:

```text
data/companies.csv
```

Remember, the CSV you uploaded here has these exact seven columns\:

```text
company_number
name
old_name
state
incorporated
status
paid_up_capital_inr
```

We will use these exact names in our code.

### Step 4. Install Live Server
[![How to Set Up VS Code for Web Development in A Few Simple Steps](https://images.openai.com/static-rsc-4/AXP2ieO2rmCOYElJsVJrZIgwSR_JgcGPYWp-G2vRkkNlDw3WjLGCI9Waj2m7kUKXl1ZpiCSPEko2kGPBjSmrzFt7VxmqG431b4QWycwWbnjA-4XYBewcvhvjL_crxU2Cw1RsgWwHbzsOwNVHOn_Ub3n97qNLOAj1i5O90yOieeRY9GNVGVmDA-Xfe0FBWLYM?purpose=fullsize)](https://www.freecodecamp.org/news/how-to-set-up-vs-code-for-web-development/)

1. Open VS Code.
2. Click the Extensions icon on the left.
3. Search for `Live Server`\.
4. Find the extension by Ritwick Dey.
5. Click Install.

This will let you run your website locally and see changes in your browser.

### Step 5. Create the initial files

Create these files\:

```text
filesure-company-search/
│
├── index.html
├── README.md
│
├── data/
│   └── companies.csv
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── search.js
│   └── app.js
│
└── ai-chats/
```

Don't write any code yet. We'll create each file together and test it before proceeding.

---

# 5\. Our implementation schedule

| Stage | What we'll implement |
|--------|--------|
| 1 | Project setup and CSV |
| 2 | HTML homepage structure |
| 3 | CSS styling and complete navy theme |
| 4 | CSV loading using PapaParse |
| 5 | Smart search using Fuse.js |
| 6 | State and status filters |
| 7 | Results, highlighting and sorting |
| 8 | Company details and match explanations |
| 9 | Empty states, errors and mobile responsiveness |
| 10 | Testing, GitHub and Vercel deployment |

After that, we'll prepare your actual AI conversation exports and demonstration video.

---

## Your next task

**Complete these four steps\:**

Setup progress **/4**

**Once you've done this, send me a screenshot of your VS Code Explorer.**

Then we'll start with `index.html` and build your actual FileSure homepage, including the navigation bar, hero section and search area.

I'll explain every code section in simple language so you can confidently explain your architecture during the interview.

## Prompt:
28/12/2026, 19:58:50

### **Step 3. Place the CSV file**

Copy the CSV you downloaded from FileSure and paste it inside the `data` folder.

It should be:
```plaintext
data/companies.csv how to do tell me properly there is no paste option
```

## Response:
28/12/2026, 19:58:51 · gpt-6

No problem, Gayatri\! I'll guide you step by step on your MacBook. 😊

You can add the CSV file to VS Code using either of these two methods.

## Method 1: Using Mac Finder (easiest)
[![Updating Metadata | CollectionBuilder Documentation](https://images.openai.com/static-rsc-4/QK-bMxqrYii05PRMbx04OcJzoJOUiS39flvrxvjgv38Ex7ieuR0ac-hd0_kmX1rXNjFue27yCVcoNa125B2galsSjVQ48u7EC5mqG4SXYSlpusPF__9O-w8XpPi0W4psSViRmtrwMN253sFWOZYRGLcmD0gr0EGRMUYQMa2gkVQE_b1LA426rd-PbRMapZu3?purpose=fullsize)](https://collectionbuilder.github.io/cb-docs/docs/walkthroughs/updating-metadata/)

**Step 1.** Open Finder on your Mac.

**Step 2.** Click **Downloads** in the left sidebar.

**Step 3.** Find the file named `companies.csv`\.

**Step 4.** Right-click `companies.csv` and select **Copy** $or press `Command + C`$.

**Step 5.** Open your `filesure-company-search` project folder.

**Step 6.** Double-click the `data` folder to open it.

**Step 7.** Press `Command + V` to paste the CSV file.

Your folder should now look like\:

```text
filesure-company-search
    └── data
         └── companies.csv
```

## Method 2: Drag and drop (even easier)
[![Run your first sweep](https://images.openai.com/static-rsc-4/Y2hoo-igG_TDwuFhuxocwpnMJ8S8r4M58Kxto99NByD3WS3s20q6zuvpAK9IcVKSPXVprZJxFhCeew1F8iaSKz598Abz2-1lsWRxcgYm-ohRBWj7_F0ocQMvtmi_IbEsBm30puwnbUvFGgurnxeL_zkUwBPK_ZCCFIO5Kic1tCQPn-emDC2xO-CMaKZlDgFu?purpose=fullsize)](https://wandb.ai/carey/unused/reports/Run-your-first-sweep--Vmlldzo0NTI2NA)

1. Open Finder and locate `companies.csv` in Downloads.
2. Open your project folder in another Finder window.
3. Open its `data` folder.
4. Drag `companies.csv` from Downloads into the `data` folder.

## Method 3: Directly through VS Code

1. Open VS Code.
2. In Explorer, right-click the `data` folder.
3. Select **Reveal in Finder** if available.
4. Finder will open the actual folder.
5. Drag your CSV into that folder.

---

(Expected result)

In VS Code Explorer, you should see\:

**filesure-company-search**

**data**

companies.csv

**Try Method 1 first.** If you still cannot find the file, send me a screenshot of your Mac Finder window, and I'll show you exactly where to click.

## Prompt:
28/12/2026, 20:03:26

**Step 1.** Open Finder on your Mac.

**Step 2.** Click **Downloads** in the left sidebar.

**Step 3.** Find the file named `companies.csv`.

**Step 4.** Right-click `companies.csv` and select **Copy** (or press `Command + C`).

**Step 5.** Open your `filesure-company-search` project folder.

**Step 6.** Double-click the `data` folder to open it.

**Step 7.** Press `Command + V` to paste the CSV file. why it is not showing tell me properly

## Response:
28/12/2026, 20:03:27 · gpt-6

The problem is probably that **you are trying to paste the file inside VS Code instead of Finder**, or the `companies.csv` file is not actually in Downloads. Let's do it carefully.

### Method 1: Find and move the CSV using Finder

**1\. Open Finder** on your Mac (the blue smiling face icon in the Dock).

**2\. Press `Command + F`** to search for the file.

**3\. Search for\:**
`companies.csv`

[![Qué es “Otros” en el almacenamiento de Mac y cómo limpiarlo](https://images.openai.com/static-rsc-4/0AtzSiDsPtIA36OWudVGr3fY_WcGOF9QVB8Gqu9Nc6W2_VVlfIsuKeuSIG97icsY6kr4VbSspAMra__KX6UIOXbyS9f4GkTLleazfdDEmd_9oDGMZVT4fIfBo3UnFDQkPDk9zoCuMQO4ij95RYXVHBGFOjWix9s8O1AWZ6VX_ve8QecxHKjWKLEuH1nGXmAe?purpose=fullsize)](https://mackeeper.com/es/blog/otros-en-el-almacenamiento-de-mac-y-como-limpiarlo/)

**4\. If the file appears\:**

- Right-click it and select **Copy**\.
- Open your `filesure-company-search` folder.
- Open the `data` folder.
- Press `Command + V`\.

[![How to Pause a Copying File and Resume It Later on Mac - MacRumors](https://images.openai.com/static-rsc-4/qV6HzwDOisJHNTnCEX3JJ21qeQoHvfXIhXPv2Qsx7hKJ3LsfcfsXboxY0GC6mw4DjJS9DStkKgin_pkpXpXrZjSfAncGVXbxj2o15f7fXLd8OhNGoXPfCKM-Z88CYjw1G1YmNxHEBsSlmBuUnA8Llijov-LwJBnviXzgXyEK-rs6jakSUF5uru0Ei4g4Hyu3?purpose=fullsize)](https://www.macrumors.com/how-to/pause-copying-file-resume-it-later-monterey/)

### Method 2: If you still cannot find it

Let's use VS Code's Terminal.

1. Open your `filesure-company-search` project in VS Code.
2. Click **Terminal** in the top menu.
3. Select **New Terminal**\.
4. Enter this command\:

```bash
cp ~/Downloads/companies.csv data/companies.csv
```

5\. Press Enter.

This works if `companies.csv` is in Downloads and your VS Code terminal is opened at the project folder.

### Tell me one thing\:

When you search `companies.csv` in Finder, what happens?

- **A\:** I can see the file.
- **B\:** I cannot find the file.
- **C\:** I can see it, but copying/pasting doesn't work.

I'll guide you based on what you see.

## Prompt:
28/12/2026, 20:04:22

cp ~/Downloads/companies.csv data/companies.csv

cp: data/companies.csv: No such file or directory

## Response:
28/12/2026, 20:04:23 · gpt-6

This error means your Terminal cannot find the `data` folder inside your current project location. Don't worry, we can fix it.

### Step 1: Check your current folder

In the VS Code Terminal, enter\:

```bash
pwd
```

Press Enter.

### Step 2: Create the data folder

Enter\:

```bash
mkdir -p data
```

Press Enter.

### Step 3: Copy your CSV file

Now enter\:

```bash
cp ~/Downloads/companies.csv data/companies.csv
```

Press Enter.

### Step 4: Verify the file

Enter\:

```bash
ls data
```

You should see\:

`companies.csv`

(Expected result) Your CSV file is now inside the project's `data` folder.

**If you still get an error\:** Send me a screenshot of your VS Code Terminal after running `pwd`\. I'll tell you exactly what to type next.

## Prompt:
28/12/2026, 20:05:53

but not presnt in vs code

## Response:
28/12/2026, 20:05:55 · gpt-6

Okay\! If `companies.csv` is copied but you cannot see it in VS Code, let's refresh the VS Code Explorer.

### Step 1. Refresh VS Code

1. Open VS Code.
2. Look at the left side under **Explorer**\.
3. Find your `data` folder.
4. Right-click the `data` folder and select **Refresh** if available. Otherwise, click the Explorer refresh icon.

### Step 2. Check whether the file exists

Open the VS Code Terminal and type\:

```bash
ls -l data
```

Press Enter.

- If you see `companies.csv`, the file is copied successfully. Refresh Explorer.
- If you see `No such file or directory`, you're probably in the wrong project folder.

### Step 3. If it still doesn't appear

Please send me **one screenshot of your VS Code showing both the left Explorer panel and the Terminal**\.

I'll check your folder structure and guide you exactly where to put the CSV.

## Prompt:
28/12/2026, 20:06:14

ls -l data

total 120

-rw-r--r--@ 1 gayatri.hene  staff  61117 28 Dec 20:04 companies.csv

gayatri.hene@MacBookAir ~ %

## Response:
28/12/2026, 20:06:15 · gpt-6

Great\! Your `companies.csv` file exists, but I can see the problem.

Your Terminal shows\:

```bash
gayatri.hene@MacBookAir ~ %
```

The `~` means you are currently in your **Mac Home folder**, not inside your `filesure-company-search` project.

So the CSV was copied into the wrong location.

### Let's fix it

**Step 1.** In VS Code, open your `filesure-company-search` project.

**Step 2.** Click **Terminal → New Terminal**\.

**Step 3.** Type\:

```bash
pwd
```

Press Enter and check the folder path.

**Step 4.** Send me the output of `pwd`\.

I'll give you the exact command to move `companies.csv` into the correct project folder. Don't delete anything yet.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)