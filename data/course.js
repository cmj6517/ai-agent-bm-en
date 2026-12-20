/* =====================================================================
   Building Business Models with AI Agents — 10-Lecture Course Portal data
   Prof. Myeongjae Choi, KAIST Startup Institute · 10 lectures / 170 slides
   - Part 1 (Lectures 1–6, Foundations): white KAIST deck · 79 slides
   - Part 2 (Lectures 7–10, Deep Dive): white KAIST deck · 91 slides
   - Slide images: assets/slides/lectureN/sNN.webp (1440×810 WebP)
   - Slide PDFs:   assets/docs/AI_Agent_BM_LN_EN_Slides.pdf
   - English audio narration: assets/audio/AI_Agent_BM_LN_EN_Audio.mp3 (10 MP3 tracks)
   - Slide start/end (seconds): exact cue timings from the narration tracks (timing_en.json)
   - Text: concise, direct summary and search text (English edition)
   ===================================================================== */
window.BM = window.BM || {
  lectures: [],
  register(lecture) { this.lectures.push(lecture); }
};

window.BM.register({
  "id": "lec1",
  "no": 1,
  "lang": "en",
  "label": "Lecture 1",
  "title": "The AI Agent Era and Solo/Small-Team Business Models",
  "cardTitle": "The AI Agent Era and<br>Solo/Small-Team Business Models",
  "nav": "AI Agent Era & BM Change",
  "tag": "WHY NOW · STRUCTURE · DIVISION OF LABOR · SPEED",
  "subtitle": "Beyond chatbots and workflow automation to a teammate that takes on work — the four boxes of a business model, the four-step agent loop, and the six-lecture roadmap.",
  "outcome": "1 item candidate · 3 bottleneck tasks · task ownership split",
  "duration": "12 min 06 sec",
  "durationSec": 725.74,
  "audio": "assets/audio/AI_Agent_BM_L1_EN_Audio.mp3?v=audio1",
  "pages": 13,
  "summary": "The starting point of the six-lecture series. How chatbots, workflow automation, and AI agents differ; how to fill the four boxes of a business model (who, what, how you build it, how you sell it) with an agent; three business model types solo and small teams can start with, with case sketches; the four-step loop of working with an agent; and the full six-lecture roadmap.",
  "objectives": [
    "Explain the difference between chatbots, workflow automation, and AI agents",
    "Fill the four boxes of a business model with an agent",
    "Compare three business model types solo and small teams can start with, and their case sketches",
    "Write down your item candidate and three bottleneck tasks, and split what the agent takes on from what you do"
  ],
  "keywords": [
    "AI agents",
    "four boxes of a business model",
    "chatbot",
    "workflow automation",
    "agent loop",
    "solo and small-team BM",
    "six-lecture roadmap",
    "bottleneck tasks"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Structure",
      "title": "Chatbots give answers; agents take on work",
      "text": "A chatbot gives answers, workflow automation gives a sequence, and an AI agent takes on the work."
    },
    {
      "no": "02",
      "tag": "Division of labor",
      "title": "Agents set the pace; humans set the direction",
      "text": "Agents raise the speed at which a business model's four boxes get filled. Problem definition, field validation, and accountability stay human."
    },
    {
      "no": "03",
      "tag": "Speed",
      "title": "Faster, and more often, one loop at a time",
      "text": "The way a small team wins is to run the loop faster and more often."
    }
  ],
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 1 Slides PDF (English)",
      "meta": "13 pages · 5.0 MB",
      "href": "assets/docs/AI_Agent_BM_L1_EN_Slides.pdf",
      "download": "AI_Agent_BM_L1_EN_Slides.pdf",
      "note": "16:9 white KAIST slide deck, English edition"
    },
    {
      "type": "audio",
      "title": "Lecture 1 Audio Narration (MP3)",
      "meta": "12 min 06 sec · 8.3 MB",
      "href": "assets/audio/AI_Agent_BM_L1_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L1_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · LECTURE 1 ASSIGNMENT",
    "title": "Workshop — Three Lines on Your Own Item",
    "desc": "Write down one item candidate and three bottleneck tasks, and mark whether the agent or you will handle each task. Lecture 2 market validation starts from this list.",
    "tip": "An idea that is not final yet is fine. One item candidate is enough.",
    "steps": [
      {
        "no": "01",
        "title": "One item candidate you want to build",
        "hint": "Not final yet is fine",
        "fields": [
          {
            "id": "item",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. Inquiry response service for academy parents — the idea you will test as a hypothesis in Lecture 2"
          }
        ]
      },
      {
        "no": "02",
        "title": "Three bottleneck tasks & who owns them",
        "hint": "List the tasks that most bottleneck building and selling, and choose Agent, Together, or Me for each",
        "fields": [
          {
            "id": "b1",
            "type": "owner",
            "label": "Bottleneck task 1",
            "placeholder": "e.g. Replying to customer inquiries"
          },
          {
            "id": "b2",
            "type": "owner",
            "label": "Bottleneck task 2",
            "placeholder": "e.g. Competitor research"
          },
          {
            "id": "b3",
            "type": "owner",
            "label": "Bottleneck task 3",
            "placeholder": "e.g. Writing product detail pages"
          }
        ]
      }
    ],
    "prompt": "This list is the starting point for Lecture 2 market validation."
  },
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 01 · COVER · FINAL",
      "title": "Build Business Models with AI Agents",
      "lead": "Lecture 1 · The AI Agent Era and Solo/Small-Team Business Models",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents LECTURE 01 · SIX-PART SERIES Build Business Models with AI Agents Lecture 1 · The AI Agent Era and Solo/Small-Team Business Models Prof. Myeongjae Choi, KAIST Startup Institute | 6 lectures × 10 min 6-Part Series → 10 min × 6 → Solo & Small-Team BM → With Workshop 1 LECTURE 01 6 LECTURES 10 min × 6 Structure CH.1 Validation CH.2 Execution LOOP",
      "start": 0.0,
      "end": 36.49
    },
    {
      "n": 2,
      "eyebrow": "WHY NOW",
      "title": "Why Now: AI Agents × Business Models",
      "lead": "A business model is the blueprint: who you serve, what you offer, and how you build and sell it",
      "text": "WHY NOW Why Now: AI Agents × Business Models A business model is the blueprint: who you serve, what you offer, and how you build and sell it UNTIL YESTERDAY · TOOL AI was a tool – Ask a question, get an answer – You decide what happens next – The output is text in a conversation – You refine the prompt one question at a time “Tool +1” FROM TODAY · TEAMMATE AI becomes a teammate ✓ Give it a goal and it plans on its own ✓ It selects and runs the tools it needs — then corrects itself ✓ The output is deliverables — reports, drafts, tables ✓ Give it a goal and criteria and you get a completed draft “Teammate +1” KEY POINT You did not gain one more tool — you gained a teammate to work with . A team of one.",
      "start": 37.09,
      "end": 92.58
    },
    {
      "n": 3,
      "eyebrow": "6-LECTURE ROADMAP",
      "title": "The Six-Lecture Series Roadmap",
      "lead": "",
      "text": "6-LECTURE ROADMAP The Six-Lecture Series Roadmap 01 The AI Agent Era and Solo/Small-Team BM Chatbot vs. agent structure Lower entry barriers · leverage TODAY · LECTURE 01 02 Automating Market & Customer Validation Persona analysis · competitor research Hypothesis → test LECTURE 02 03 Revenue Models & Unit Economics Lean Canvas · pricing CAC/LTV · contribution margin LECTURE 03 04 Operating Workflows & Case Dissection Role split · prompts Checklists · design case LECTURE 04 05 BM Storytelling & IR Validation data → investment logic IR for investors and reviewers LECTURE 05 06 Workshop — Complete Your Own BM Full review Execution roadmap LECTURE 06 60 MIN TOTAL 10 minutes a lecture, six times over, and the blueprint of your business is in your hands",
      "start": 93.18,
      "end": 147.64
    },
    {
      "n": 4,
      "eyebrow": "CHAT vs WORKFLOW vs AGENT",
      "title": "Chatbots · Workflow Automation · AI Agents",
      "lead": "",
      "text": "CHAT vs WORKFLOW vs AGENT Chatbots · Workflow Automation · AI Agents Aspect Chatbot CHAT Workflow Automation WORKFLOW AI Agent AGENT Input One question A fixed trigger (condition) A goal and criteria Behavior Answers the question Repeats a fixed sequence Plan → pick tools → act → self-correct Output A text answer Batch processing results Deliverables — reports, drafts, tables Human role Ask questions Design rules · handle exceptions Set goals · verify · approve In one line Gives answers Gives a sequence Takes on the work WHAT YOUR BUSINESS NEEDS The third — a teammate who produces the report with you",
      "start": 148.24,
      "end": 204.93
    },
    {
      "n": 5,
      "eyebrow": "BUSINESS MODEL × AGENT",
      "title": "The Four Boxes of a Business Model — Where Agents Step In",
      "lead": "",
      "text": "BUSINESS MODEL × AGENT The Four Boxes of a Business Model — Where Agents Step In 01 CUSTOMER Customer Who do you sell to? AGENT ROLE Persona research Interview note synthesis “How does this person spend the day?” 02 VALUE Value What counts as value? AGENT ROLE Competitor comparison Value proposition draft “What do they use today?” 03 CHANNEL Channel Where do you meet them? AGENT ROLE Landing page draft Content draft “Where do they first find you?” 04 REVENUE & COST Revenue & Cost How do you earn, and what do you spend? AGENT ROLE Pricing scenarios Repeated unit-economics runs “What is left from each sale?” PRINCIPLE The agent does not draw the blueprint for you — it speeds up filling each box . Decisions and accountability stay human",
      "start": 205.53,
      "end": 266.5
    },
    {
      "n": 6,
      "eyebrow": "10-PERSON TEAM vs AGENT TEAM",
      "title": "The Same Work, at What Cost · at What Speed",
      "lead": "Illustrative example based on assumptions — KRW 4M monthly cost per hire · same scope of work, simple comparison (not measured data)",
      "text": "10-PERSON TEAM vs AGENT TEAM The Same Work, at What Cost · at What Speed Illustrative example based on assumptions — KRW 4M monthly cost per hire · same scope of work, simple comparison (not measured data) TODAY · 10-PERSON TEAM Headcount is speed Monthly labor cost KRW 40M 10 people × KRW 4M Market research → draft, one cycle 10 days People, in sequence, step by step ~4.5× Monthly cost gap 5× Cycle speed AI AGENTS · 1–2-PERSON TEAM With teammates Monthly labor + tools · API KRW 8.8M 2 people × KRW 4M + KRW 800K subscriptions & API Market research → draft, one cycle 2 days Agents research, organize, and draft alongside KEY POINT It is not the small team that beats the big one — it is the team that runs the loop more often Startups are not won by one big swing. They are won by those who run the loop most often.",
      "start": 267.1,
      "end": 340.97
    },
    {
      "n": 7,
      "eyebrow": "WHO DOES WHAT",
      "title": "What Agents Do Well · What Founders Own",
      "lead": "",
      "text": "WHO DOES WHAT What Agents Do Well · What Founders Own DELEGATE TO AGENTS Research · structure · draft · repeat Research Dig through sources and build comparison tables Structure Turn scattered information into tables and outlines Drafting First-pass copy · proposals · landing pages Repeat runs The same work ten times at the same quality FOUNDER OWNS Define · validate · own · decide Define problem Decide what the real problem is Field validation Check customer response in the field Accountability The founder answers for the results Final decision Direction and approval IN ONE LINE An agent is a teammate that raises your speed — direction and accountability stay human",
      "start": 341.57,
      "end": 393.24
    },
    {
      "n": 8,
      "eyebrow": "3 TYPES OF SOLO BUSINESS MODELS",
      "title": "Three Types Solo and Small Teams Can Start With",
      "lead": "",
      "text": "3 TYPES OF SOLO BUSINESS MODELS Three Types Solo and Small Teams Can Start With TYPE 01 Productized Service Pick work an agent can handle and sell it as a service for one specific industry # Fastest to start # Industry-specific service e.g. Inquiry response for academies; report cleanup TYPE 02 Vertical SaaS · Micro-tools Build a small piece of software for a single industry # Recurring revenue # One industry only e.g. Hair salon booking and no-show manager TYPE 03 Commerce · Content Automation Let agents handle product descriptions, detail pages, and content production # If you already sell something # Apply immediately e.g. Auto-generated detail pages for local specialties NOTE All three types are covered in detail from Lecture 2 on — for now, consider the one closest to your situation",
      "start": 393.84,
      "end": 454.29
    },
    {
      "n": 9,
      "eyebrow": "CASE SKETCHES",
      "title": "Three Case Sketches",
      "lead": "",
      "text": "CASE SKETCHES Three Case Sketches Fictional, generalized cases — not actual company results A TYPE 01 · PRODUCTIZED SERVICE Inquiry service for academies 3 local academies Sorts daily parent inquiries and drafts replies Agent — inquiry triage · reply drafts Takes over repetitive inquiry handling B TYPE 02 · MICRO-TOOL Salon booking & no-show Single industry A small tool that handles bookings and no-shows on one screen Agent — booking cleanup · no-show reminders Software built small, for one industry only C TYPE 03 · COMMERCE & CONTENT Local specialty detail pages Online store Generates a detail page and promo content for every product Agent — detail pages · promo content Plugs straight into a store that already sells IN COMMON Starts not with big technology but with a small routine you know well — the agent repeats it at the same quality every day",
      "start": 454.89,
      "end": 521.11
    },
    {
      "n": 10,
      "eyebrow": "AGENT LOOP · 4 STEPS",
      "title": "The Four-Step Loop of Working with Agents",
      "lead": "",
      "text": "AGENT LOOP · 4 STEPS The Four-Step Loop of Working with Agents RULE — WHERE THE HUMAN STOPS THE LINE Plan and Check — the two points where a human signs off TIP 01 — REFINE THE BRIEF Refine the brief one line at a time with each run, and the next run needs almost no touch TIP 02 — WHAT AN AGENT REALLY IS Not a brilliant employee, but a teammate that trains well",
      "start": 521.71,
      "end": 572.73
    },
    {
      "n": 11,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Today's Core, in Three Sentences",
      "lead": "",
      "text": "SUMMARY · 3 LINES Today's Core, in Three Sentences 01 · STRUCTURE Chatbots give answers, agents take on work A chatbot gives answers, workflow automation gives a sequence, and an AI agent takes on the work. 02 · DIVISION OF LABOR Agents set the pace, humans set the direction Agents raise the speed at which the four boxes of a business model get filled. Problem definition, field validation, and accountability remain human. 03 · SPEED Faster, and more often, one cycle at a time The way a small team wins is to run the loop faster and more often. IN ONE LINE Remember just these three sentences and Lectures 2 onward will make far more sense SERIES GOAL What you keep after six lectures — a one-page business model for your item and an execution roadmap",
      "start": 573.33,
      "end": 631.79
    },
    {
      "n": 12,
      "eyebrow": "PRACTICE · WORKSHEET",
      "title": "Workshop — Three Lines on Your Own Item",
      "lead": "",
      "text": "PRACTICE · WORKSHEET Workshop — Three Lines on Your Own Item WORKSHOP · 10 MIN One item candidate · three bottleneck tasks 01 One item candidate you want to build Not final yet is fine 02 Three tasks that bottleneck building and selling 03 Mark each task — what the agent takes / what you take Bring this list to Lecture 2 — next session's market validation starts from it. Example — how to mark it Bottleneck task Agent Me Customer replies Draft replies Review · send Competitor research Collect · compare Judge pricing Detail page copy Draft · edit Brand check Stuck? Just one item candidate is enough. We fill in the rest together next session.",
      "start": 632.39,
      "end": 683.98
    },
    {
      "n": 13,
      "eyebrow": "NEXT · LECTURE 02",
      "title": "Next — Lecture 2: Automating Market & Customer Validation",
      "lead": "",
      "text": "NEXT · LECTURE 02 Next — Lecture 2: Automating Market & Customer Validation LECTURE 2 PREVIEW Turning hypotheses into tests 01 Build personas Map a customer's day as data 02 Competitor research Build your own comparison table with an agent 03 Hypothesis → test design Turn open questions into experiments BRING One item candidate And three bottleneck tasks — exactly the list from today You took the first step of the six-part series today The goal of this series is to work hands-on with your own item. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 684.58,
      "end": 725.74
    }
  ]
});

window.BM.register({
  "id": "lec2",
  "no": 2,
  "lang": "en",
  "label": "Lecture 2",
  "title": "Automating Market & Customer Validation",
  "cardTitle": "Automating Market &amp;<br>Customer Validation",
  "nav": "Market & Customer Validation",
  "tag": "PERSONA · COMPETITOR · DEMAND TEST",
  "subtitle": "Customer personas · competitor research · demand validation — one-line hypothesis, one test, one scorecard: a two-day loop.",
  "outcome": "3 competitors' 5 complaints · 1-line hypothesis · 1 test",
  "duration": "12 min 18 sec",
  "durationSec": 737.99,
  "audio": "assets/audio/AI_Agent_BM_L2_EN_Audio.mp3?v=audio1",
  "pages": 14,
  "summary": "Lecture 2 teaches how to validate a market before building. Why most validation fails and the three-step AI agent validation loop; persona research from four sources; interview question design and the limits of virtual interviews; competitor research with a gap matrix; turning a hypothesis into a minimum test; a validation metrics scorecard; and three pitfalls with a checklist.",
  "objectives": [
    "Understand why validation commonly fails and the three-step AI agent validation loop",
    "Prepare customer personas and interview questions with an agent",
    "Find the gap in one line from complaint reviews of three competitors",
    "Write a one-line validation hypothesis, a minimum test, and pass thresholds set before the test"
  ],
  "keywords": [
    "market validation",
    "customer persona",
    "competitor research",
    "gap matrix",
    "interview questions",
    "validation hypothesis",
    "minimum test",
    "validation metrics",
    "virtual interview"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Mindset",
      "title": "Not proof you're right — proof you're wrong",
      "text": "Validation is not finding evidence that you are right. It is finding evidence that you are wrong, fast."
    },
    {
      "no": "02",
      "tag": "Division of labor",
      "title": "Agents draft within a day; humans judge",
      "text": "Agents produce personas, competitor research, and test drafts within a day. Judgment and final verification stay human."
    },
    {
      "no": "03",
      "tag": "Speed",
      "title": "One-line hypothesis · one test · one scorecard — two days a loop",
      "text": "One line of hypothesis, one test, one page of thresholds: a full validation loop takes two days. Set thresholds before the test."
    }
  ],
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 2 Slides PDF (English)",
      "meta": "14 pages · 5.5 MB",
      "href": "assets/docs/AI_Agent_BM_L2_EN_Slides.pdf",
      "download": "AI_Agent_BM_L2_EN_Slides.pdf",
      "note": "16:9 white KAIST slide deck, English edition"
    },
    {
      "type": "audio",
      "title": "Lecture 2 Audio Narration (MP3)",
      "meta": "12 min 18 sec · 8.4 MB",
      "href": "assets/audio/AI_Agent_BM_L2_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L2_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · LECTURE 2 ASSIGNMENT",
    "title": "Workshop — 3 Competitors · 1-Line Hypothesis · 1 Test",
    "desc": "Find the gap in complaint reviews of three competitors, then set a one-line validation hypothesis, one minimum test, and one target metric. Three lines complete the Lecture 2 assignment. It leads into Lecture 3 revenue modeling.",
    "tip": "Complaints from just one competitor are enough. We fill in the rest in Lecture 3.",
    "steps": [
      {
        "no": "01",
        "title": "3 competitors & 5 complaints → one-line gap",
        "hint": "Start with each competitor's lowest-star reviews — look for recurring complaints",
        "fields": [
          {
            "id": "competitors",
            "type": "textarea",
            "rows": 4,
            "placeholder": "e.g. Academy A — slow replies at night (5 repeated complaints) → gap: automated night drafts\nAcademy B — …\nAcademy C — …"
          }
        ]
      },
      {
        "no": "02",
        "title": "One-line validation hypothesis",
        "hint": "Who · because of what · will pay how much",
        "fields": [
          {
            "id": "hypothesis",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. Academy directors will pay KRW 20K a month to cut after-hours replies"
          }
        ]
      },
      {
        "no": "03",
        "title": "One minimum test & one target metric",
        "hint": "Set thresholds before the test — never change them after seeing results",
        "fields": [
          {
            "id": "experiment",
            "type": "text",
            "label": "Minimum test",
            "placeholder": "e.g. One landing page + signup button"
          },
          {
            "id": "metric",
            "type": "text",
            "label": "Target metric",
            "placeholder": "e.g. 5% click-through rate"
          }
        ]
      }
    ],
    "prompt": "Hypothesis, test, threshold — three lines complete the Lecture 2 assignment. Lecture 3 revenue modeling starts from these validation numbers."
  },
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 02 · COVER · FINAL",
      "title": "Market & Customer Validation",
      "lead": "Lecture 2 · Building Business Models with AI Agents",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents LECTURE 02 · SIX-PART SERIES Market & Customer Validation Lecture 2 · Building Business Models with AI Agents Prof. Myeongjae Choi, KAIST Startup Institute | AI Agent Business Models Persona analysis → Competitor research → Hypothesis → minimum test → With Workshop 2 LECTURE 02 Persona STEP 1 Competitors STEP 2 Test STEP 3 Scorecard KPI Reviews VOC",
      "start": 0.0,
      "end": 29.39
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP",
      "title": "Lecture 1 Recap — and Where We Are Today",
      "lead": "",
      "text": "REVIEW & ROADMAP Lecture 1 Recap — and Where We Are Today LECTURE 1 · RECAP An agent isn't a tool — it's a teammate that takes on work LECTURE 1 · WORKSHOP Write 1 item candidate + 3 bottleneck tasks LECTURE 2 · TODAY Bring that same list and begin validation 01 The AI Agent Era and Solo/Small-Team BM Chatbot vs. agent structure Four-step agent loop · workshop DONE · LECTURE 01 02 Automating Market & Customer Validation Persona analysis · competitor research Hypothesis → minimum test TODAY · LECTURE 02 03 Revenue Models & Unit Economics Lean Canvas · pricing CAC/LTV · contribution margin LECTURE 03 04 Operating Workflows & Case Dissection Role split · prompts Checklists · design case LECTURE 04 05 BM Storytelling & IR Validation data → investment logic IR for investors and reviewers LECTURE 05 06 Workshop — Complete Your Own BM Full review Execution roadmap LECTURE 06 TODAY Only with the materials from Lecture 1 does Lecture 2 validation become about your own business — one item candidate is enough",
      "start": 29.99,
      "end": 87.48
    },
    {
      "n": 3,
      "eyebrow": "WHY VERIFICATION FAILS",
      "title": "Why Most Validation Fails",
      "lead": "",
      "text": "WHY VERIFICATION FAILS Why Most Validation Fails HYPOTHESIS IN MY HEAD · ASSUMPTION If it hurts me, it must hurt customers too – Everyone experiences the problem I have – More features mean a better product – Ask them and they say it sounds great – Cut the price and they will buy “Of course I need that” ACTUAL CUSTOMER BEHAVIOR · REALITY Even in pain, customers don't move ✓ Their current way is familiar , so they keep using it ✓ People who say it is great still rarely pay ✓ Busy people forget within days ✓ Habit , not price, becomes the first wall “It's fine for now” KEY POINT Validation is not confirming your idea — it is finding evidence that you are wrong, fast . Drop a bad hypothesis within a day.",
      "start": 88.08,
      "end": 143.8
    },
    {
      "n": 4,
      "eyebrow": "VERIFY LOOP · 3 STEPS",
      "title": "The Three-Step Validation Loop with AI Agents",
      "lead": "",
      "text": "VERIFY LOOP · 3 STEPS The Three-Step Validation Loop with AI Agents SPEED With an agent, one loop takes two days — run it three times a week",
      "start": 144.4,
      "end": 185.68
    },
    {
      "n": 5,
      "eyebrow": "STEP 01 · PERSONA",
      "title": "① Customer Persona Analysis, Automated",
      "lead": "Not guesswork — collect the words customers wrote themselves, from four sources",
      "text": "STEP 01 · PERSONA ① Customer Persona Analysis, Automated Not guesswork — collect the words customers wrote themselves, from four sources SOURCE 01 App store · map reviews Start with low-star reviews — their exact words of discomfort SOURCE 02 Online communities Cafés · chat rooms — where questions and complaints pour in SOURCE 03 Inquiries · complaints The inquiries and claims you receive are your first VOC SOURCE 04 Search terms · content What words people use to search Three steps — Collect → Clean → Cluster 01 Collect Voices from four sources → 02 Clean Remove duplicates and ads → 03 Cluster Group by pain point Example · 200 reviews → 4 pain-point clusters After-hours replies Payment friction No one on staff Opaque pricing OUTPUT · PERSONA CARD (FICTIONAL EXAMPLE) An academy director worn out by evening inquiries A day Even after classes end, parent messages keep pouring in Goal Keep up with replies and win back the evening Pain Typing replies to the same questions until 10 p.m. Trigger The first week of term, when inquiries surge",
      "start": 186.28,
      "end": 257.64
    },
    {
      "n": 6,
      "eyebrow": "CUSTOMER INTERVIEW",
      "title": "Designing Interview Questions & the Limits of Virtual Interviews",
      "lead": "",
      "text": "CUSTOMER INTERVIEW Designing Interview Questions & the Limits of Virtual Interviews QUESTION DESIGN Ask about past behavior, not the future ✗ FUTURE-TENSE QUESTION “Would you use this service if it existed?” People say yes to be polite — that is not behavioral data ✓ PAST-TENSE QUESTION “In the last month, did you spend money or time on this problem?” Money and time already spent are proof the customer provides One rule of good questions — past behavior instead of the future VIRTUAL INTERVIEW Rehearse with an agent first Use Up to rehearsing your questions with a simulated persona Limit Agents answer kindly — they cannot mimic real rejection or indifference Rule Virtual interviews only refine questions — ask 3–5 real customers in person Never cite virtual interview answers as proof that “customers want it” REMEMBER An agent's answer is not data — it is a sparring partner for sharpening your questions",
      "start": 258.24,
      "end": 316.7
    },
    {
      "n": 7,
      "eyebrow": "STEP 02 · COMPETITOR",
      "title": "② Competitor Research, Automated",
      "lead": "",
      "text": "STEP 02 · COMPETITOR ② Competitor Research, Automated FIRST Have the agent pick 3 to 5 competitors and extract four dimensions 01 PRICING Pricing What do they charge? Price sheet · plans Hidden costs “Monthly price, and what is added on top?” 02 POSITIONING Positioning Who are they targeting? Hero copy Target customer “What do they promise in one line?” 03 REVIEW PAIN Review Complaints Where do they disappoint? 1–3 star reviews Recurring complaints “Read the low stars first” 04 THE GAP The Gap What does nobody do? Complaints left unanswered The empty combination “That complaint is your entry point” DELIVERABLE Four dimensions on one gap matrix — not to copy, but to find what nobody else does",
      "start": 317.3,
      "end": 369.97
    },
    {
      "n": 8,
      "eyebrow": "GAP MATRIX · EXAMPLE",
      "title": "Competitor Comparison — A Table Where the Gap Shows",
      "lead": "",
      "text": "GAP MATRIX · EXAMPLE Competitor Comparison — A Table Where the Gap Shows Fictional, generalized cases — not actual company results Aspect Competitor A Competitor B Competitor C The Gap (my slot) Type General chatbot Academy admin software Human agency service Academy-only Monthly fee KRW 300K / mo KRW 500K / mo KRW 800K / mo KRW 200K range Positioning All industries · general Academic & attendance admin High-quality human service Focused only on academy inquiries Review complaints Doesn't know our work; stiff answers Won't answer parent inquiries Slow on weekends and nights Automated night drafts In one line The generalist wall The admin wall The human wall The empty cell NEXT Once you see the gap, the next step is turning it into a hypothesis",
      "start": 370.57,
      "end": 434.83
    },
    {
      "n": 9,
      "eyebrow": "STEP 03 · DEMAND TEST",
      "title": "③ Demand Validation — From Hypothesis to Minimum Test",
      "lead": "",
      "text": "STEP 03 · DEMAND TEST ③ Demand Validation — From Hypothesis to Minimum Test HYPOTHESIS · ONE LINE Academy directors will pay KRW 20K a month to cut after-hours inquiry replies EXPERIMENT 01 Fake door Build only a button that pretends the feature exists, and count clicks Measure · clicks EXPERIMENT 02 Landing page A one-page site with value proposition, price, and signup button — track clicks and signups per visit Measure · visit → click · signup EXPERIMENT 03 Waitlist Ask for contact details and count pre-registrations Measure · pre-registrations The agent builds within a day — copy, page, and signup form, drafted DECISION Keep Revise Drop Clear the bar → next step · miss it → revise the hypothesis and run again",
      "start": 435.43,
      "end": 490.96
    },
    {
      "n": 10,
      "eyebrow": "SUCCESS METRICS",
      "title": "Validation Metrics Scorecard",
      "lead": "",
      "text": "SUCCESS METRICS Validation Metrics Scorecard Illustrative thresholds based on assumptions — not measured statistics · adjust by industry and stage Metric What it measures Illustrative threshold With 100 visitors Click-through rate CTR Share of landing-page visitors who click 5% or more 5 clicks Pre-registration rate Share of visitors who join the waitlist 3% or more 3 sign-ups Willingness to pay Share of waitlist members who say they will pay KRW 20K a month 20% or more Of waitlist members Illustrative · adjustable PRINCIPLE Set thresholds before the test — never change them after seeing results · the agent reports only what clears the bar",
      "start": 491.56,
      "end": 541.43
    },
    {
      "n": 11,
      "eyebrow": "PITFALLS · CHECKLIST 3",
      "title": "Pitfalls of Agent Validation — Three Checks",
      "lead": "",
      "text": "PITFALLS · CHECKLIST 3 Pitfalls of Agent Validation — Three Checks CHECK 01 · DEMAND SOURCES Every claim needs a link, quote, date Delete any line without a source “Attach a link, quote, and date to every claim; mark anything unsourced as unverifiable.” Quote reviews verbatim; check the link and hallucination gets filtered out CHECK 02 · COUNTER-EVIDENCE FIRST Five reviews against the hypothesis first So it cannot cherry-pick praise “Find five reviews that argue against my hypothesis first.” Instruct it: “Bring me five reviews against my hypothesis first” CHECK 03 · CONFIRM WITH BEHAVIOR Agent interviews and surveys only to generate hypotheses The final signal is real visit and signup data “Use virtual interview answers only as hypotheses; confirm with real visit and signup data.” Plausible sentences are not data — beware confirmation bias CAUTION A plausible sentence ≠ data — three checks that filter out confirmation bias and hallucinated data",
      "start": 542.03,
      "end": 595.06
    },
    {
      "n": 12,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 2 Core, in Three Sentences",
      "lead": "",
      "text": "SUMMARY · 3 LINES Lecture 2 Core, in Three Sentences 01 · MINDSET Not evidence that you're right — evidence that you're wrong Validation is not finding evidence that you are right. It is finding evidence that you are wrong, fast. 02 · DIVISION OF LABOR Agents draft within a day, humans judge Agents produce personas, competitor research, and test drafts within a day. Judgment and final verification stay human. 03 · SPEED One-line hypothesis · one test · one-page scorecard — two days a loop One line of hypothesis, one test, one page of thresholds: a full validation loop takes two days. PRINCIPLE Set thresholds before the test — never change them after seeing results NEXT: LECTURE 3 Lecture 3 revenue modeling starts from today's validation numbers — keep your scorecard",
      "start": 595.66,
      "end": 638.42
    },
    {
      "n": 13,
      "eyebrow": "PRACTICE · WORKSHEET",
      "title": "Workshop — 3 Competitors · 1-Line Hypothesis · 1 Test",
      "lead": "",
      "text": "PRACTICE · WORKSHEET Workshop — 3 Competitors · 1-Line Hypothesis · 1 Test WORKSHOP · LECTURE 2 ASSIGNMENT 3 competitors, 5 complaints · 1-line hypothesis · 1 test 01 Pick 3 competitors , pull 5 complaints each, find the gap Start with each one's lowest-star reviews — find the recurring complaint 02 One-line hypothesis — who · because of what · will pay how much e.g. Academy directors will pay KRW 20K a month to cut after-hours replies 03 One minimum test and one numeric target e.g. One landing page + 5% click-through Write these three lines and the Lecture 2 assignment is done — Lecture 3 continues into the revenue model . Example — how to write it Item Entry Hypothesis Academy director · night replies · KRW 20K/mo Test One landing page Threshold 5% CTR Stuck? Just one competitor and 5 complaints is enough. We continue the rest together in Lecture 3.",
      "start": 639.02,
      "end": 697.54
    },
    {
      "n": 14,
      "eyebrow": "NEXT · LECTURE 03",
      "title": "Next — Lecture 3: Revenue Models & Unit Economics",
      "lead": "",
      "text": "NEXT · LECTURE 03 Next — Lecture 3: Revenue Models & Unit Economics LECTURE 3 PREVIEW Does the business work in numbers? 01 Lean Canvas Your business on one page 02 Pricing design How and at what price to sell 03 CAC · LTV · Contribution margin Cost to acquire · value to keep · money left over BRING 3 competitors' 5 complaints + one-line hypothesis Exactly the three lines from today's workshop — a scorecard is a plus Let's run the numbers on your own item With a hypothesis and a scorecard, Lecture 3's numbers become far more realistic. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 698.14,
      "end": 737.99
    }
  ]
});

window.BM.register({
  "id": "lec3",
  "no": 3,
  "lang": "en",
  "label": "Lecture 3",
  "title": "Revenue Models & Unit Economics",
  "cardTitle": "Revenue Models &amp;<br>Unit Economics",
  "nav": "Revenue Models & Unit Economics",
  "tag": "LEAN CANVAS · PRICING · UNIT ECONOMICS",
  "subtitle": "Not revenue but what one sale leaves behind — the nine-block Lean Canvas, three pricing strategies, contribution margin · CAC · LTV, and break-even.",
  "outcome": "1 Lean Canvas · 2 price options · contribution · BEP math",
  "duration": "12 min 44 sec",
  "durationSec": 764.09,
  "audio": "assets/audio/AI_Agent_BM_L3_EN_Audio.mp3?v=audio1",
  "pages": 13,
  "summary": "Lecture 3 moves from a validated problem to a money-making structure. The nine-block Lean Canvas and agent prompt tips; three pricing strategies (cost-plus, competitor-based, value-based) between floor, market line, and ceiling; three core formulas — contribution margin, CAC, and LTV — with a fictional Case A unit-economics simulation; a three-scenario comparison (conservative, base, optimistic); the sensitivity simulation workflow with an agent; and three pitfalls.",
  "objectives": [
    "Fill the nine blocks of a Lean Canvas with an agent",
    "Apply the three pricing strategies and the contribution, CAC, and LTV formulas",
    "Calculate contribution and break-even for two price options",
    "Avoid the three common unit-economics pitfalls"
  ],
  "keywords": [
    "revenue model",
    "unit economics",
    "Lean Canvas",
    "pricing",
    "contribution margin",
    "CAC",
    "LTV",
    "break-even",
    "sensitivity simulation",
    "BEP"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Money left over",
      "title": "Not revenue — contribution margin per sale",
      "text": "Start from the contribution margin each sale leaves, not from revenue."
    },
    {
      "no": "02",
      "tag": "Assumptions to numbers",
      "title": "Price · variable cost · churn · CAC → break-even · LTV",
      "text": "Put price, variable cost, churn, and CAC into numbers and break-even and LTV become visible."
    },
    {
      "no": "03",
      "tag": "Division of labor",
      "title": "Agents run the simulation; humans make the call",
      "text": "Stress-test three cases; you decide the assumptions. Assumptions come before numbers."
    }
  ],
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 3 Slides PDF (English)",
      "meta": "13 pages · 4.9 MB",
      "href": "assets/docs/AI_Agent_BM_L3_EN_Slides.pdf",
      "download": "AI_Agent_BM_L3_EN_Slides.pdf",
      "note": "16:9 white KAIST slide deck, English edition"
    },
    {
      "type": "audio",
      "title": "Lecture 3 Audio Narration (MP3)",
      "meta": "12 min 44 sec · 8.7 MB",
      "href": "assets/audio/AI_Agent_BM_L3_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L3_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · LECTURE 3 ASSIGNMENT",
    "title": "Workshop — 1 Lean Canvas · 2 Price Options · BEP Math",
    "desc": "Fill one Lean Canvas with an agent and calculate contribution and break-even for two price options. Mark assumptions and verified facts separately.",
    "tip": "You can also reuse the fictional case numbers (price KRW 150K / 220K, variable cost KRW 50K, monthly fixed cost KRW 6M → contribution KRW 100K / 170K, break-even 60 / 36).",
    "steps": [
      {
        "no": "01",
        "title": "One Lean Canvas",
        "hint": "Fill nine blocks with the agent; leave blanks empty — mark assumptions and verified facts separately",
        "fields": [
          {
            "id": "canvas",
            "type": "textarea",
            "rows": 4,
            "placeholder": "Problem · Customer segments · Value proposition · Solution · Channel · Revenue streams · Cost structure · Key metrics · Unfair advantage\ne.g. [Assumption] 20 academy directors pay KRW 150K a month"
          }
        ]
      },
      {
        "no": "02",
        "title": "Two price options",
        "hint": "One cost-based and one value-based — monthly subscription (KRW 10K)",
        "fields": [
          {
            "id": "priceA",
            "type": "number",
            "label": "Price option A · cost-based (KRW 10K)",
            "placeholder": "15",
            "unit": "KRW 10K"
          },
          {
            "id": "priceB",
            "type": "number",
            "label": "Price option B · value-based (KRW 10K)",
            "placeholder": "22",
            "unit": "KRW 10K"
          }
        ]
      },
      {
        "no": "03",
        "title": "Contribution · break-even",
        "hint": "Enter variable cost per customer and monthly fixed cost; the rest is calculated below",
        "fields": [
          {
            "id": "variableCost",
            "type": "number",
            "label": "Variable cost per customer (KRW 10K)",
            "placeholder": "5",
            "unit": "KRW 10K"
          },
          {
            "id": "fixedCost",
            "type": "number",
            "label": "Monthly fixed cost (KRW 10K)",
            "placeholder": "600",
            "unit": "KRW 10K"
          }
        ]
      }
    ],
    "prompt": "Assumptions come before numbers. The BEP you calculate leads into the Lecture 4 operations design.",
    "calc": "bep"
  },
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 03 · COVER · FINAL",
      "title": "Revenue Models & Unit Economics",
      "lead": "Lecture 3 · Revenue Models & Unit Economics",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents LECTURE 03 · SIX-PART SERIES Revenue Models & Unit Economics Lecture 3 · Revenue Models & Unit Economics Prof. Myeongjae Choi, KAIST Startup Institute | AI Agent Business Models Lean Canvas → Pricing → Contribution · CAC · LTV → With Workshop 3 LECTURE 03 Lean Canvas STEP 1 Pricing STEP 2 Contribution STEP 3 Break-even BEP LTV/CAC UNIT",
      "start": 0.0,
      "end": 26.51
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP",
      "title": "Lecture 2 Recap — and Where We Are Today",
      "lead": "",
      "text": "REVIEW & ROADMAP Lecture 2 Recap — and Where We Are Today LECTURE 2 · RECAP Find proof you're wrong, fast — not proof you're right LECTURE 2 · WORKSHOP 3 competitors, 5 complaints + 1-line hypothesis LECTURE 3 · TODAY Turn that hypothesis into a money structure and run the numbers 01 The AI Agent Era and Solo/Small-Team BM Chatbot vs. agent structure Four-step agent loop · workshop DONE · LECTURE 01 02 Automating Market & Customer Validation Persona analysis · competitor research Hypothesis → minimum test DONE · LECTURE 02 03 Revenue Models & Unit Economics Lean Canvas · pricing CAC/LTV · contribution margin TODAY · LECTURE 03 04 Operating Workflows & Case Dissection Role split · prompts Checklists · design case LECTURE 04 05 BM Storytelling & IR Validation data → investment logic IR for investors and reviewers LECTURE 05 06 Workshop — Complete Your Own BM Full review Execution roadmap LECTURE 06 TODAY With Lecture 2's hypothesis and scorecard, Lecture 3's math becomes real — or we work the fictional case together",
      "start": 27.11,
      "end": 65.46
    },
    {
      "n": 3,
      "eyebrow": "FROM VALIDATION TO UNIT ECONOMICS",
      "title": "From a Validated Problem to a Money-Making Structure",
      "lead": "Revenue ≠ profit — start with what is left from a single sale",
      "text": "FROM VALIDATION TO UNIT ECONOMICS From a Validated Problem to a Money-Making Structure Revenue ≠ profit — start with what is left from a single sale COMMON MYTH Revenue is profit – If revenue grows, profit follows – With enough customers, you eventually profit – Lower prices are always better – Costs can be sorted out later “Revenue is growing” LOOK HERE FIRST · UNIT ECONOMICS Start with what each sale leaves behind ✓ Revenue − variable cost = contribution margin first ✓ CAC to acquire a customer vs LTV it leaves ✓ Minimum customers to cover fixed costs — break-even ✓ Only healthy units profit more as they scale “What is left on each sale?” KEY POINT Unit economics is the structure of what is left from one customer, one sale — judge by money left over, not revenue",
      "start": 66.06,
      "end": 106.5
    },
    {
      "n": 4,
      "eyebrow": "LEAN CANVAS · 9 BLOCKS",
      "title": "Fill the Lean Canvas in 10 Minutes with an AI Agent",
      "lead": "",
      "text": "LEAN CANVAS · 9 BLOCKS Fill the Lean Canvas in 10 Minutes with an AI Agent 01 Problem PROBLEM Top 3 problems of your key customer 02 Solution SOLUTION How do you solve them? 03 Unique Value Prop UNIQUE VALUE PROPOSITION Why choose you? One sentence 04 Unfair Advantage UNFAIR ADVANTAGE What can't be copied easily 05 Customer Segments CUSTOMER SEGMENTS Who pays · who are the first customers 06 Key Metrics KEY METRICS The numbers that show it works 07 Channels CHANNELS Where you meet and acquire them 08 Cost Structure COST STRUCTURE Fixed · variable — what it costs 09 Revenue Streams REVENUE STREAMS Price · subscription · billing — how you get paid PROMPT TIPS AI Agent Prompt Tips 01 One question per block — whose problem, what is it, how do you solve it 02 Separate fact from assumption — mark “verified” with evidence, “assumption” without 03 Tell it to leave gaps blank — if unknown, do not invent; leave it empty “Fill the nine Lean Canvas blocks for my item. Mark each as ‘verified’ if there is evidence or ‘assumption’ if not, and leave unknown cells blank.” Example — academy parent inquiry service Problem After-hours replies Customer Academy director Revenue KRW 200K monthly subscription Nine blocks in 10 minutes — but if everything is marked as assumption, it is still a draft",
      "start": 107.1,
      "end": 182.83
    },
    {
      "n": 5,
      "eyebrow": "PRICING · 3 STRATEGIES",
      "title": "Three Pricing Strategies",
      "lead": "",
      "text": "PRICING · 3 STRATEGIES Three Pricing Strategies Illustrative example based on a fictional case — not actual market prices STRATEGY 01 COST-PLUS Cost-plus FORMULA Variable cost + target margin EXAMPLE KRW 50K variable + KRW 150K margin = KRW 200K / mo Pro Simple; the floor you must charge at minimum Con Ignores customer value and competitors The floor — never go below it STRATEGY 02 COMPETITOR-BASED Competitor-based FORMULA Position against competitors' price range EXAMPLE Rivals KRW 300K–800K / mo → the gap is the KRW 200K range Pro Instantly comparable to market prices Con Check separately: is it a real gap, and does it cover cost? The market line — see where you sit among rivals STRATEGY 03 VALUE-BASED Value-based FORMULA Work backward from time and money saved EXAMPLE 1 hr/day × 20 days = 20 hrs; at KRW 20K/hr that is KRW 400K / mo of value → half is KRW 200K / mo Pro Explain the price in the customer's own terms Con Without proof of value, it just looks expensive The ceiling — perceived value sets the top SUMMARY Cost sets the floor , competitors show the market line , value explains the ceiling — set your price between the three",
      "start": 183.43,
      "end": 256.28
    },
    {
      "n": 6,
      "eyebrow": "CORE FORMULAS · 3",
      "title": "Three Core Formulas — Contribution Margin · CAC · LTV",
      "lead": "",
      "text": "CORE FORMULAS · 3 Three Core Formulas — Contribution Margin · CAC · LTV Illustrative thresholds based on assumptions — not measured statistics · adjust by industry and stage FORMULA 01 CONTRIBUTION MARGIN Contribution Margin Contribution = price − variable cost Margin % = contribution ÷ price What each sale leaves to pay fixed costs BENCHMARK Margin 70% or more FORMULA 02 CUSTOMER ACQUISITION COST CAC CAC = sales & marketing spend ÷ new customers Payback = CAC ÷ monthly contribution Sales and marketing cost to win one customer BENCHMARK Payback within 12 months FORMULA 03 LIFETIME VALUE LTV LTV = monthly contribution × avg. months retained = price × margin % ÷ monthly churn Avg. months = 1 ÷ monthly churn · 4% churn → 25 months Total contribution one customer leaves behind BENCHMARK LTV ÷ CAC ≥ 3× PRINCIPLE More important than the formula is plugging in your own assumptions — change the assumption and the conclusion changes",
      "start": 256.88,
      "end": 319.11
    },
    {
      "n": 7,
      "eyebrow": "SIMULATION A · UNIT ECONOMICS",
      "title": "Fictional Case A — Parent Inquiry Service for Academies",
      "lead": "",
      "text": "SIMULATION A · UNIT ECONOMICS Fictional Case A — Parent Inquiry Service for Academies Fictional case — all numbers are illustrative assumptions · not actual company results CONTINUED FROM LECTURE 2 Monthly subscription Academy director → parent inquiry service KRW 150K Monthly contribution per customer 75% Contribution margin 40 Break-even point (BEP) KRW 1.5M Monthly operating profit 8.3× LTV ÷ CAC ASSUMPTIONS illustrative Monthly subscription KRW 200K Monthly variable cost / customer KRW 50K AI API KRW 25K · SMS & alerts KRW 20K · payment fees KRW 5K Monthly fixed costs KRW 6M Salaries KRW 3.5M · dev & tools KRW 1M · office & other KRW 1.5M Active customers 50 Monthly churn 4% 25-month avg. retention CAC KRW 450K CALCULATION 01 Contribution = 200K − 50K 75% margin KRW 150K 02 Break-even = 6M ÷ 150K 40 03 Operating profit = 50 × 150K − 6M KRW 1.5M 04 LTV = 150K ÷ 4% 25-month avg. retention KRW 3.75M 05 LTV ÷ CAC = 3.75M ÷ 450K 3-month payback ~8.3× Healthy unit economics — and above break-even",
      "start": 319.71,
      "end": 422.29
    },
    {
      "n": 8,
      "eyebrow": "SCENARIO · 3 CASES",
      "title": "Scenario Comparison — When Price · Churn · CAC Change",
      "lead": "",
      "text": "SCENARIO · 3 CASES Scenario Comparison — When Price · Churn · CAC Change Illustrative assumptions — not actual company results · variable cost KRW 50K and fixed cost KRW 6M in all cases Item Conservative LOW CASE Base BASE CASE Optimistic HIGH CASE Monthly subscription KRW 180K KRW 200K KRW 230K Contribution (margin) KRW 130K 72% KRW 150K 75% KRW 180K 78% Active customers 40 50 60 Break-even point 47 40 34 Monthly operating profit −KRW 800K +KRW 1.5M +KRW 4.8M Monthly churn 5% 4% 3% LTV KRW 2.6M KRW 3.75M KRW 6M CAC · LTV ÷ CAC KRW 520K · 5.0× KRW 450K · 8.3× KRW 400K · 15× Payback period 4 months 3 months 2.2 months TAKEAWAY The conservative case has a workable unit, but 40 customers sit below the break-even 47 — you need both a healthy unit and scale above BEP",
      "start": 422.89,
      "end": 505.65
    },
    {
      "n": 9,
      "eyebrow": "SENSITIVITY WORKFLOW",
      "title": "Sensitivity Simulation Run by an Agent",
      "lead": "",
      "text": "SENSITIVITY WORKFLOW Sensitivity Simulation Run by an Agent STEP 01 INPUT Enter variables Price · variable cost · fixed cost · churn · CAC in one table “Put price, variable cost, fixed cost, churn, and CAC in a table.” e.g. Price KRW 200K · variable KRW 50K · fixed KRW 6M · churn 4% · CAC KRW 450K Output · one assumption table → STEP 02 COMPARE Compare 3 cases Vary price and churn across conservative, base, and optimistic cases “Recalculate conservative, base, and optimistic cases with different price and churn.” e.g. Conservative KRW 180K · base 200K · optimistic 230K Output · 3-case comparison table → STEP 03 RISK Spot risk signals Find which variable matters most and where the business turns to loss “Mark which variables it is sensitive to and where it turns to a loss.” e.g. BEP 40 · monthly profit KRW 1.5M · LTV ÷ CAC 8.3× Output · risk signal list 01 Get numbers as spreadsheet formulas — a bare result cannot be checked 02 Color assumptions and results differently; mark missing assumptions as assumptions 03 Check once by hand — starting with contribution margin and break-even You set the assumptions ; the agent runs the math and comparisons",
      "start": 506.25,
      "end": 575.63
    },
    {
      "n": 10,
      "eyebrow": "PITFALLS · UNIT ECONOMICS",
      "title": "Three Pitfalls of Unit Economics",
      "lead": "",
      "text": "PITFALLS · UNIT ECONOMICS Three Pitfalls of Unit Economics TRAP 01 · FREE-TRIAL ABUSE Free trials that end without converting You only pay out API and setup costs Narrow the trial scope and track the trial-to-paid conversion rate separately A trial is not just a cost — it is a channel managed by conversion rate TRAP 02 · HIDDEN API & SUPPORT COSTS Tokens, SMS, payment fees + human exceptions Leave them out of variable cost and margin is inflated Cap monthly inquiries per customer and charge overage separately Support time is a cost — more exceptions break the unit TRAP 03 · DISCOUNT, THEN PRICE RESISTANCE At a discount price, break-even looks lower Raise it to list price and churn surges Give discounts a reason, a term, and a target; compute break-even at list price A discount is the exception — list price must be healthy first CAUTION Close these three gaps first and you can trust the numbers — free trials · hidden variable costs · post-discount resistance",
      "start": 576.23,
      "end": 635.16
    },
    {
      "n": 11,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 3 Core, in Three Sentences",
      "lead": "",
      "text": "SUMMARY · 3 LINES Lecture 3 Core, in Three Sentences 01 · MONEY LEFT OVER Not revenue — contribution per sale Look at money left over, not revenue. Contribution on each sale is the starting point. 02 · ASSUMPTIONS TO NUMBERS Price · variable cost · churn · CAC → break-even · LTV Turn assumptions into numbers. Enter price, variable cost, churn, and CAC to reveal break-even and LTV. 03 · DIVISION OF LABOR Agents run the simulation, humans make the call Stress-test three cases; you decide the assumptions. PRINCIPLE Assumptions come before numbers — change the assumption and the conclusion changes NEXT: LECTURE 4 Lecture 4 builds the operating workflow that runs this structure — roles, prompts, checklists",
      "start": 635.76,
      "end": 671.29
    },
    {
      "n": 12,
      "eyebrow": "PRACTICE · WORKSHEET",
      "title": "Workshop — 1 Lean Canvas · 2 Price Options · BEP Math",
      "lead": "",
      "text": "PRACTICE · WORKSHEET Workshop — 1 Lean Canvas · 2 Price Options · BEP Math WORKSHOP · LECTURE 3 ASSIGNMENT 1 Lean Canvas · 2 price options · contribution & BEP 01 One Lean Canvas — fill nine blocks with the agent; leave blanks empty Mark assumptions and verified facts separately 02 Two price options — one cost-based and one value-based e.g. KRW 150K and KRW 220K per month 03 Enter variable cost per customer and compute contribution and break-even Variable KRW 50K · fixed KRW 6M → contribution KRW 100K · 170K, break-even 60 · 36 These three lines complete the Lecture 3 assignment — Lecture 4 turns this structure into operations . Example — how to write it Item Option A Option B Monthly subscription KRW 150K KRW 220K Variable / customer KRW 50K KRW 50K Contribution KRW 100K KRW 170K Break-even 60 36 Based on KRW 6M monthly fixed costs Stuck? Swap your numbers into the fictional case instead It is enough to plug your own item's numbers into today's academy case.",
      "start": 671.89,
      "end": 735.26
    },
    {
      "n": 13,
      "eyebrow": "NEXT · LECTURE 04 · AI AGENT OPERATIONS",
      "title": "Next — Lecture 4: Operating Workflows & Case Dissection",
      "lead": "",
      "text": "NEXT · LECTURE 04 · AI AGENT OPERATIONS Next — Lecture 4: Operating Workflows & Case Dissection LECTURE 4 PREVIEW · AI AGENT OPERATIONS Turn the structure into daily operations 01 A real design case Follow one design case end to end 02 Role split The line between agent, human, automation 03 Prompts & checklists Daily quality control BRING 1 Lean Canvas + 2 price options + break-even math Exactly the Lecture 3 workshop — we carry today's structure into operations Once the numbers are set, make them hold every day You will finish the operating design for your own item. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 735.86,
      "end": 764.09
    }
  ]
});

window.BM.register({
  "id": "lec4",
  "no": 4,
  "lang": "en",
  "label": "Lecture 4",
  "title": "Operating Workflows & Case Dissection",
  "cardTitle": "Operating Workflows &amp;<br>Case Dissection",
  "nav": "Operating Workflows & Case Dissection",
  "tag": "ROLE MAP · PROMPT · HUMAN-IN-THE-LOOP",
  "subtitle": "From a one-page BM to operations that run every day — role split, academy case dissection, four prompt elements, approval gates, and the incident response loop.",
  "outcome": "5-step workflow · 2 approval gates · 1 prompt",
  "duration": "12 min 30 sec",
  "durationSec": 750.22,
  "audio": "assets/audio/AI_Agent_BM_L4_EN_Audio.mp3?v=audio1",
  "pages": 13,
  "summary": "Lecture 4 turns strategy into daily operations. The five-box repeatable workflow (trigger, input, process, approval gate, log); an agent role map for solo and small teams; the full pipeline of the academy case; a manual-vs-agent time and cost comparison; the four prompt elements (role, context, constraints, output format); three ready-to-use prompt templates; the four decisions a human must always approve; and the incident response and re-verification loop.",
  "objectives": [
    "Design work as a five-box workflow (trigger, input, process, approval gate, log)",
    "Build repeatable task templates with the four prompt elements",
    "Distinguish the four decisions a human must approve (payment, contract, outbound, pricing/policy)",
    "Fix operating errors through log review, cause classification, correction, and re-verification"
  ],
  "keywords": [
    "operating workflow",
    "role split",
    "four prompt elements",
    "prompt template",
    "approval gate",
    "Human-in-the-Loop",
    "incident response",
    "case dissection",
    "time savings"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "A daily structure",
      "title": "Strategy is one page; the business is a five-box workflow every day",
      "text": "Trigger, input, process, approval gate, log — run in the same order daily and strategy becomes operations."
    },
    {
      "no": "02",
      "tag": "Approval gates",
      "title": "Agents go to the draft; humans send things out",
      "text": "Payment, contract, outbound messages, and pricing or policy — four things that must never go out automatically are checked and approved by a human."
    },
    {
      "no": "03",
      "tag": "Prompts",
      "title": "Role, context, constraints, format — plus logs and re-verification",
      "text": "Fill the four prompt boxes and the same input yields the same format. Fix errors with log review, cause classification, correction, and re-verification."
    }
  ],
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 4 Slides PDF (English)",
      "meta": "13 pages · 5.2 MB",
      "href": "assets/docs/AI_Agent_BM_L4_EN_Slides.pdf",
      "download": "AI_Agent_BM_L4_EN_Slides.pdf",
      "note": "16:9 white KAIST slide deck, English edition"
    },
    {
      "type": "audio",
      "title": "Lecture 4 Audio Narration (MP3)",
      "meta": "12 min 30 sec · 8.6 MB",
      "href": "assets/audio/AI_Agent_BM_L4_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L4_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · LECTURE 4 ASSIGNMENT",
    "title": "Workshop — 5-Step Workflow · 2 Approval Gates · 1 Prompt",
    "desc": "Pick one core task for your item, write it as a five-step workflow, mark two approval gates, and complete one prompt with the four elements.",
    "tip": "You can also rename the academy case (collect → triage → draft → director approval → send & log) for your own task.",
    "steps": [
      {
        "no": "01",
        "title": "5-step workflow",
        "hint": "Trigger → input → process → approval gate → log — split what the agent does from what the human does",
        "fields": [
          {
            "id": "wf_trigger",
            "type": "text",
            "label": "① Trigger",
            "placeholder": "e.g. A parent inquiry arrives"
          },
          {
            "id": "wf_input",
            "type": "text",
            "label": "② Input",
            "placeholder": "e.g. Gather inquiries in one place"
          },
          {
            "id": "wf_process",
            "type": "text",
            "label": "③ Process",
            "placeholder": "e.g. Classify type and urgency → draft reply from rules and FAQ"
          },
          {
            "id": "wf_gate",
            "type": "text",
            "label": "④ Approval gate",
            "placeholder": "e.g. Director reviews and approves the draft (human)"
          },
          {
            "id": "wf_log",
            "type": "text",
            "label": "⑤ Log",
            "placeholder": "e.g. Send approved replies, save the log"
          }
        ]
      },
      {
        "no": "02",
        "title": "Mark 2 approval gates",
        "hint": "Pick from payment, contract, outbound messages, and price changes",
        "fields": [
          {
            "id": "gate1",
            "type": "text",
            "label": "Approval gate 1",
            "placeholder": "e.g. Draft approval"
          },
          {
            "id": "gate2",
            "type": "text",
            "label": "Approval gate 2",
            "placeholder": "e.g. Monthly settlement approval"
          }
        ]
      },
      {
        "no": "03",
        "title": "One prompt — four elements",
        "hint": "Role · context/data · constraints · output format — pick one of the three templates and adapt it to your task",
        "fields": [
          {
            "id": "prompt",
            "type": "textarea",
            "rows": 4,
            "placeholder": "Role: Academy inquiry response assistant\nContext/Data: Today's 12 inquiries + 10 FAQs\nConstraints: Do not answer pricing or refunds; hand them to the director\nFormat: 1-line subject + 3-line body + 1-line next action"
          }
        ]
      }
    ],
    "prompt": "Three lines complete the Lecture 4 assignment. This record and metrics lead into the Lecture 5 IR."
  },
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 04 · COVER · FINAL",
      "title": "Operating Workflows & Case Dissection",
      "lead": "Lecture 4 · Operating Workflows & Case Dissection",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents LECTURE 04 · SIX-PART SERIES Operating Workflows & Case Dissection Lecture 4 · Operating Workflows & Case Dissection Prof. Myeongjae Choi, KAIST Startup Institute | AI Agent Business Models Lecture 3 Recap → Role split → Case dissection → Workshop · next: L5 4 LECTURE 04 Role split ROLE Prompts PROMPT Case CASE Approval gates HITL Fix loop FIX",
      "start": 0.0,
      "end": 25.21
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP",
      "title": "Lecture 3 Recap — and Where We Are Today",
      "lead": "",
      "text": "REVIEW & ROADMAP Lecture 3 Recap — and Where We Are Today LECTURE 3 · RECAP Contribution KRW 150K (75%) · BEP 40 · at 50 customers, KRW 1.5M LECTURE 3 · WORKSHOP 1 Lean Canvas · 2 price options · BEP 40 LECTURE 4 · TODAY Turn those numbers into daily operations — roles, case dissection, prompts 01 The AI Agent Era and Solo/Small-Team BM Chatbot vs. agent structure Four-step agent loop · workshop DONE · LECTURE 01 02 Automating Market & Customer Validation Persona analysis · competitor research Hypothesis → minimum test DONE · LECTURE 02 03 Revenue Models & Unit Economics Lean Canvas · pricing CAC/LTV · contribution margin DONE · LECTURE 03 04 Operating Workflows & Case Dissection Role split · prompts Approval gates · design case TODAY · LECTURE 04 05 BM Storytelling & IR Validation data → investment logic IR for investors and reviewers LECTURE 05 06 Workshop — Complete Your Own BM Full review Execution roadmap LECTURE 06 TODAY With Lecture 3's Lean Canvas, price options, and break-even math, the operations design starts right away — without them, we dissect the fictional case together",
      "start": 25.81,
      "end": 74.32
    },
    {
      "n": 3,
      "eyebrow": "FROM STRATEGY TO OPERATIONS",
      "title": "From Strategy (BM) to Daily Operations",
      "lead": "Move your one-page model into a five-box workflow",
      "text": "FROM STRATEGY TO OPERATIONS From Strategy (BM) to Daily Operations Move your one-page model into a five-box workflow ONE-OFF PROMPTS Ask as you go, and prompt it again yourself – The output changes every time – No record is kept , so you cannot compare – It stops when you are away – Time passes and it never becomes an operation “It came out different this time?” REPEATABLE WORKFLOW · EVERY DAY Five boxes run in the same order daily 01 Trigger Every morning new inquiries → 02 Input Rules · FAQ raw inquiry → 03 Process Agent triage · draft → 04 Approval gate Human review → 05 Log Logs · metrics When five boxes run in the same order every day , strategy finally becomes operations . “Same order, every day” KEY POINT Strategy is one page ; operations are every day — move it into a repeatable workflow and the numbers move",
      "start": 74.92,
      "end": 126.93
    },
    {
      "n": 4,
      "eyebrow": "ROLE MAP · SOLO / SMALL TEAM",
      "title": "The Agent Role Map for Solo and Small Teams",
      "lead": "",
      "text": "ROLE MAP · SOLO / SMALL TEAM The Agent Role Map for Solo and Small Teams Work area AREA Agent does collect · draft · calculate Human does judge · approve Approval gate 01 Research RESEARCH Collects and summarizes market data and reviews Verifies sources and decides whether to adopt the hypothesis Adoption 02 Content · Marketing CONTENT & MARKETING Writes drafts, varies copy, and prepares publishing Reviews the copy and gives final approval to publish Publishing 03 Customer Support CUSTOMER SUPPORT Triages inquiries and drafts replies from the FAQ Judges refunds, sensitive inquiries, and complaints directly Sensitive cases 04 Finance · Metrics FINANCE & METRICS Reconciles the books and updates the weekly metrics table Approves payments, receipts, and price changes Payment · price PRINCIPLE Agents go as far as the draft ; humans approve anything that leaves the building — a blank cell is work with no owner yet",
      "start": 127.53,
      "end": 184.19
    },
    {
      "n": 5,
      "eyebrow": "CASE AUTOPSY ① · PIPELINE",
      "title": "Academy Parent Inquiry Service — The Full Pipeline",
      "lead": "",
      "text": "CASE AUTOPSY ① · PIPELINE Academy Parent Inquiry Service — The Full Pipeline Fictional case — all numbers are illustrative assumptions · not actual company results CASE RUNNING SINCE LECTURE 2 Academy director → parent inquiry service The hour a day the director spent replying, now handled by an agent Monthly fee KRW 200K Variable cost KRW 50K Contribution KRW 150K Break-even 40 LTV KRW 3.75M CAC · 3-mo payback KRW 450K STEP 01 COLLECT Collect Gather inquiries from KakaoTalk, SMS, and call notes into one place System · agent → STEP 02 TRIAGE Triage Classify by type and urgency — schedule, tuition, absence, refund Agent → STEP 03 DRAFT Draft Writes reply drafts from academy rules and the FAQ Agent → STEP 04 APPROVE Approve The director reviews drafts and decides sensitive cases personally Human · approval gate → STEP 05 SEND & LOG Send & log Only approved replies go out, and every reply is logged System · agent OUTCOME Run daily and the founder is left with only approvals — the reply log becomes evidence for the Lecture 5 IR",
      "start": 184.79,
      "end": 260.93
    },
    {
      "n": 6,
      "eyebrow": "CASE AUTOPSY ② · TIME & COST",
      "title": "Manual vs. Agent — Where Time and Cost Are Saved",
      "lead": "",
      "text": "CASE AUTOPSY ② · TIME & COST Manual vs. Agent — Where Time and Cost Are Saved Fictional case — all numbers are illustrative assumptions · not actual company results Response time — one academy, per month illustrative 240 inquiries / mo · 12 a day × 20 days Manual (director) 20 hrs 5 min each · 1 hr a day Agent workflow 4 hrs 1 min each · human only approves and handles exceptions −16 hrs · 80% saved At KRW 20K per director hour — KRW 320K saved ; even after the KRW 200K fee, KRW 120K net gain per month Variable cost · contribution — one customer, per month Item Manual service Agent workflow How it is done A person · 20 hrs / mo at KRW 10K / hr Agent draft + human approval 1 min each Variable cost KRW 200K KRW 50K AI API 25K · SMS 20K · payments 5K Contribution KRW 0 KRW 150K 75% Break-even fixed cost KRW 6M Not calculable 40 TAKEAWAY Same price, KRW 200K — done by hand it leaves nothing; with an agent it produces KRW 150K of contribution",
      "start": 261.53,
      "end": 360.36
    },
    {
      "n": 7,
      "eyebrow": "PROMPT FRAMEWORK · 4 ELEMENTS",
      "title": "The Four Prompt Elements You Can Use Now",
      "lead": "Role · context/data · constraints · output format — fill four boxes and the same input yields the same format",
      "text": "PROMPT FRAMEWORK · 4 ELEMENTS The Four Prompt Elements You Can Use Now Role · context/data · constraints · output format — fill four boxes and the same input yields the same format 01 ROLE Role Define in one line which expert it will act as “You are a front-desk manager with 10 years of academy administration experience.” 02 CONTEXT / DATA Context · Data Paste in the material it needs to judge Academy rules · FAQ · the raw inquiry 03 CONSTRAINTS Constraints State explicitly what it must not do No making things up · no promising amounts or refunds · sensitive cases to a human 04 OUTPUT FORMAT Output Format Fix the format and you can check the output 1 type · reply draft in 5 lines or fewer · approval needed? ASSEMBLE IN ONE LINE [Role] As an academy parent-inquiry manager · [Context] read the academy rules and the raw inquiry · [Constraints] do not invent, do not promise amounts or refunds · [Format] 1 type, 5-line reply draft, approval needed? SUMMARY Role → Context → Constraints → Format — write in this order",
      "start": 360.96,
      "end": 423.0
    },
    {
      "n": 8,
      "eyebrow": "PROMPT TEMPLATES · 3",
      "title": "Three Ready-to-Use Prompt Templates",
      "lead": "Market research · pricing simulation · weekly metrics — build once, then swap in new numbers each week",
      "text": "PROMPT TEMPLATES · 3 Three Ready-to-Use Prompt Templates Market research · pricing simulation · weekly metrics — build once, then swap in new numbers each week TEMPLATE 01 MARKET RESEARCH Market Research “You are a startup consultant. Research customers and competitors for my item and summarize them in a 5-row table with source links. Mark any guess as ‘assumption’.” POINT Cite sources · no guessing TEMPLATE 02 PRICING SIMULATION Pricing Simulation “Solve this with live spreadsheet formulas: price KRW 200K , variable cost KRW 50K , fixed cost KRW 6M . Compute contribution, margin %, break-even, LTV, and CAC payback in a table.” POINT Recompute with the Lecture 3 formulas TEMPLATE 03 WEEKLY METRICS Weekly Metrics Review “Tabulate this week's inquiries, approvals, average response time, and churn; flag any item that changed 10% or more from last week.” POINT Swap only the numbers each week TIP Build a template once, then change only the numbers each week — make at least one of the three your own",
      "start": 423.6,
      "end": 494.31
    },
    {
      "n": 9,
      "eyebrow": "HUMAN-IN-THE-LOOP · CHECKLIST",
      "title": "Four Things You Must Never Send Automatically",
      "lead": "The agent goes as far as the draft; a human approves anything that goes out",
      "text": "HUMAN-IN-THE-LOOP · CHECKLIST Four Things You Must Never Send Automatically The agent goes as far as the draft; a human approves anything that goes out GATE 01 PAYMENT Payment Any movement of money A human checks the amount and account and presses the final pay button Subscription charges · refund transfers · monthly settlement GATE 02 CONTRACT Contract Signatures · commitments · terms acceptance A human reads the terms and decides to sign or accept Supply agreements · terms of service · partnerships GATE 03 OUTBOUND Outbound Messages to customers and partners The agent goes only as far as the draft ; a human approves sending Parent replies · notices · social posts GATE 04 POLICY Pricing · Policy Price sheets · refund rules · discount policy A human decides and records the version Price increases · refund policy revisions · discounts RULE Approval is not one click — it is checking and leaving a record",
      "start": 494.91,
      "end": 557.63
    },
    {
      "n": 10,
      "eyebrow": "INCIDENT LOOP · FIX & RE-VERIFY",
      "title": "The Incident Response Loop",
      "lead": "Fix it in four steps so the same error never happens twice",
      "text": "INCIDENT LOOP · FIX & RE-VERIFY The Incident Response Loop Fix it in four steps so the same error never happens twice 01 LOG Check the log Keep a log of every run, even drafts that were never sent → 02 CLASSIFY Classify the cause Sort into missing input · instruction violation · external tool error → 03 FIX Fix prompt · rules Add examples, refine the form and retry rules → 04 RE-VERIFY Re-verify Run the same case again to confirm it is really fixed PREVENT REPEATS If the same error appears twice , do not just fix it by hand again — write it into the prompt and rules Missing input Fix with a form and required-field markers Instruction violation Fix by adding examples to the prompt External tool error Set retry limits and a fallback path WHAT TO LOG Time · Raw input · Agent output · Approved? · Edits made",
      "start": 558.23,
      "end": 611.13
    },
    {
      "n": 11,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 4 Core, in Three Sentences",
      "lead": "",
      "text": "SUMMARY · 3 LINES Lecture 4 Core, in Three Sentences 01 · ONE-PAGE STRATEGY, DAILY BUSINESS The five-box workflow Trigger, input, process, approval gate, log — run in the same order daily and strategy becomes operations. 02 · AGENTS TO THE DRAFT Payment · contract · outbound · pricing are human The four things that must never go out automatically are checked and approved by a human. 03 · FOUR PROMPT ELEMENTS Role · context · constraints · format logs and re-verification Fix errors through log review, cause classification, correction, and re-verification. PRINCIPLE Numbers come from operations , and operations run in the same order every day NEXT: LECTURE 5 Lecture 5 turns today's operating logs and metrics into investor and reviewer storytelling — IR",
      "start": 611.73,
      "end": 656.76
    },
    {
      "n": 12,
      "eyebrow": "PRACTICE · WORKSHEET",
      "title": "Workshop — 5-Step Workflow · 2 Approval Gates · 1 Prompt",
      "lead": "",
      "text": "PRACTICE · WORKSHEET Workshop — 5-Step Workflow · 2 Approval Gates · 1 Prompt WORKSHOP · LECTURE 4 ASSIGNMENT Complete the operating design for 1 core task of your item 01 5-step workflow — trigger → input → process → approval gate → log Split what the agent does from what the human does 02 Mark 2 approval gates — from payment · contract · outbound · price changes e.g. Draft approval, monthly settlement approval 03 One prompt — role · context · constraints · format Pick one of the three templates and adapt it to your task These three lines complete the Lecture 4 assignment — Lecture 5 uses this record in your IR . Trigger → Input → Process → Approval gate → Log Example — the academy case Step What happens Owner 1 Collect Gather inquiries in one place Agent 2 Triage Sort by type · urgency Agent 3 Draft Reply draft from rules · FAQ Agent 4 Director approval Approval gate 1 Human 5 Send · log Send approved replies, save logs Agent 2 approval gates — draft approval · monthly settlement approval Stuck? Just swap in the academy case under your own task names Collect, triage, draft, approve, send — rename them for your task.",
      "start": 657.36,
      "end": 722.22
    },
    {
      "n": 13,
      "eyebrow": "NEXT · LECTURE 05 · BM STORYTELLING & IR",
      "title": "Next — Lecture 5: BM Storytelling & IR",
      "lead": "",
      "text": "NEXT · LECTURE 05 · BM STORYTELLING & IR Next — Lecture 5: BM Storytelling & IR LECTURE 5 PREVIEW · STORYTELLING FOR INVESTORS & REVIEWERS Turning validation data into investment logic 01 Why this problem Validation data and the voice of the customer 02 Why now Market shifts and the window of opportunity 03 Why us Unit economics and operating logs BRING Lecture 3 pricing · BEP math + Lecture 4 workflow · operating logs The record you made today becomes the evidence in your IR Records built in operations become investment logic You will connect operations to investment logic for your own item. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 722.82,
      "end": 750.22
    }
  ]
});

window.BM.register({
  "id": "lec5",
  "no": 5,
  "lang": "en",
  "label": "Lecture 5",
  "title": "BM Storytelling & IR for Investors and Reviewers",
  "cardTitle": "BM Storytelling<br>&amp; IR",
  "nav": "BM Storytelling & IR",
  "tag": "IR STORYLINE · ONE-PAGE IR · Q&A",
  "subtitle": "Investors fund BM logic, not features — a 3-minute six-step IR storyline, a one-page summary IR, milestones and use of funds, and four tough questions.",
  "outcome": "One-page summary IR for your item (five lines)",
  "duration": "12 min 57 sec",
  "durationSec": 777.07,
  "audio": "assets/audio/AI_Agent_BM_L5_EN_Audio.mp3?v=audio1",
  "pages": 13,
  "summary": "Lecture 5 turns validation data into investment logic. Why investors bet on proven BM logic rather than AI features; the six-step IR storyline for a three-minute pitch; mapping evidence from Lectures 1–4 to IR slides and investment logic; an agent-assisted IR draft prompt; a fictional Case A one-page IR; the numbers behind it (the director's gain and our gain); milestones and use of funds for 6, 12, and 18 months; four tough questions with an agent mock review; and three things never to do in an IR deck.",
  "objectives": [
    "Explain the BM logic investors and reviewers look for in an IR",
    "Build a three-minute pitch with the six-step IR storyline",
    "Write a one-page summary IR (five lines) from the Lectures 1–4 outputs",
    "Prepare one-line answers to four tough questions"
  ],
  "keywords": [
    "IR",
    "BM storytelling",
    "fundraising",
    "six-step storyline",
    "one-page IR",
    "milestones",
    "use of funds",
    "tough questions",
    "operating moat"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Investment logic",
      "title": "AI features are description; BM logic is evidence",
      "text": "Investors fund the problem, verified evidence, and the structure that leaves a margin on each sale — not the feature."
    },
    {
      "no": "02",
      "tag": "Six-step storyline",
      "title": "Problem → validation → BM → unit economics → moat → milestones",
      "text": "Show six steps in order within three minutes and the reviewer can ask the next question."
    },
    {
      "no": "03",
      "tag": "Sources of numbers",
      "title": "Numbers come from Lectures 1–4; fictional numbers are labeled fictional",
      "text": "Take every number from the Lectures 1–4 validation data, and mark assumed examples as assumed."
    }
  ],
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 5 Slides PDF (English)",
      "meta": "13 pages · 5.7 MB",
      "href": "assets/docs/AI_Agent_BM_L5_EN_Slides.pdf",
      "download": "AI_Agent_BM_L5_EN_Slides.pdf",
      "note": "16:9 white KAIST slide deck, English edition"
    },
    {
      "type": "audio",
      "title": "Lecture 5 Audio Narration (MP3)",
      "meta": "12 min 57 sec · 8.9 MB",
      "href": "assets/audio/AI_Agent_BM_L5_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L5_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · LECTURE 5 ASSIGNMENT",
    "title": "Workshop — One-Page Summary IR for Your Item",
    "desc": "Complete a one-page summary IR for your item: problem, validation evidence, BM and BEP, next milestone, and two likely questions — five lines.",
    "tip": "You can also reuse the academy case numbers (KRW 200K / 50K / 150K / 40, 40 within 6 months).",
    "steps": [
      {
        "no": "01",
        "title": "One-line problem",
        "hint": "Who · what problem · how severe",
        "fields": [
          {
            "id": "problem",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. An academy director spends 1 hour a day, 20 hours a month, replying to inquiries"
          }
        ]
      },
      {
        "no": "02",
        "title": "One piece of evidence",
        "hint": "Interview · operating log · number",
        "fields": [
          {
            "id": "evidence",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. 240 inquiries a month, 12 a day — confirmed in interviews with 3 directors"
          }
        ]
      },
      {
        "no": "03",
        "title": "BM · BEP",
        "hint": "Price · variable cost · contribution · break-even",
        "fields": [
          {
            "id": "bm",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. 200K / 50K / 150K / 40"
          }
        ]
      },
      {
        "no": "04",
        "title": "Next milestone",
        "hint": "Write it as a number",
        "fields": [
          {
            "id": "milestone",
            "type": "text",
            "placeholder": "e.g. 40 customers within 6 months"
          }
        ]
      },
      {
        "no": "05",
        "title": "Two likely questions + one-line answers",
        "hint": "From big tech · moat · hallucination · pricing",
        "fields": [
          {
            "id": "qa",
            "type": "textarea",
            "rows": 3,
            "placeholder": "e.g. “Price cuts?” → “Anchored to 16 hours a month saved”\n“What if big tech does it?” → “A narrow gap — workflow fitted to academy rules”"
          }
        ]
      }
    ],
    "prompt": "Five lines complete the Lecture 5 assignment. In Lecture 6 you finish the BM with this one page."
  },
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 05 · COVER · FINAL",
      "title": "BM Storytelling & IR",
      "lead": "Lecture 5 · BM Storytelling & IR for Investors and Reviewers",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents LECTURE 05 · SIX-PART SERIES BM Storytelling & IR Lecture 5 · BM Storytelling & IR for Investors and Reviewers Prof. Myeongjae Choi, KAIST Startup Institute | AI Agent Business Models Lecture 4 Recap → 6-Step IR Storyline → One-Page Case IR → Tough Q&A · Workshop 5 LECTURE 05 Problem PROBLEM Unit econ UNIT ECON Moat MOAT Milestones ROADMAP One-Pager STORY",
      "start": 0.0,
      "end": 24.32
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP",
      "title": "Lecture 4 Recap — and Where We Are Today",
      "lead": "",
      "text": "REVIEW & ROADMAP Lecture 4 Recap — and Where We Are Today LECTURE 4 · RECAP 5-step workflow · two approval gates · one prompt LECTURE 4 · WORKSHOP 3 lines of operations design — workflow · 2 approval gates · prompt LECTURE 5 · TODAY Turn operating logs and validation data into investment logic · one-page IR 01 The AI Agent Era and Solo/Small-Team BM Chatbot vs. agent structure Four-step agent loop · workshop DONE · LECTURE 01 02 Automating Market & Customer Validation Persona analysis · competitor research Hypothesis → minimum test DONE · LECTURE 02 03 Revenue Models & Unit Economics Lean Canvas · pricing CAC/LTV · contribution margin DONE · LECTURE 03 04 Operating Workflows & Case Dissection Role split · prompts Approval gates · design case DONE · LECTURE 04 05 BM Storytelling & IR Validation data → investment logic 6 IR steps · tough questions TODAY · LECTURE 05 06 Workshop — Complete Your Own BM Full review 30-day execution roadmap LECTURE 06 TODAY With the Lecture 4 assignment — 5-step workflow, 2 approval gates, one prompt — IR prep starts right away; without it, we use the fictional case together",
      "start": 24.92,
      "end": 59.01
    },
    {
      "n": 3,
      "eyebrow": "WHY INVESTORS BET ON BM LOGIC",
      "title": "Why Investors Bet on Proven BM Logic, Not AI Features",
      "lead": "When reviewers open an IR, they look past the feature list — is this a structure that makes money?",
      "text": "WHY INVESTORS BET ON BM LOGIC Why Investors Bet on Proven BM Logic , Not AI Features When reviewers open an IR, they look past the feature list — is this a structure that makes money? FEATURE PITCH The feature is great, so please invest – The model is state of the art – A list of features and demos – Who actually pays — missing – Slides full of assumed numbers “But the tech is great” PROVEN BM LOGIC Prove the structure that earns as it scales ✓ A problem where customers already spend money ✓ Evidence verified through interviews and logs ✓ A structure of KRW 150K contribution · BEP 40 ✓ 6 · 12 · 18-month milestones “We have the evidence” KEY POINT AI features are a description ; BM logic is evidence — investors put money into evidence",
      "start": 59.61,
      "end": 103.31
    },
    {
      "n": 4,
      "eyebrow": "IR STORYLINE · 6 STEPS IN 3 MINUTES",
      "title": "The Six-Step IR Storyline Reviewers Read in Three Minutes",
      "lead": "Problem → validation → solution & BM → unit economics → operating moat → milestones & use of funds",
      "text": "IR STORYLINE · 6 STEPS IN 3 MINUTES The Six-Step IR Storyline Reviewers Read in Three Minutes Problem → validation → solution & BM → unit economics → operating moat → milestones & use of funds STEP 01 Problem Whose problem is it, and is it big enough to pay for? e.g. An academy director spends 1 hour a day, 20 hours a month replying to inquiries STEP 02 Validation Evidence from interviews, tests, and operating logs e.g. 240 inquiries / mo · 12 a day · 5 min each STEP 03 Solution · BM What you solve, how, and who pays e.g. 5-step workflow · KRW 200K monthly subscription STEP 04 Unit Economics Does each sale leave a margin — and does profit scale? e.g. Contribution KRW 150K · 75% BEP 40 · LTV/CAC 8.3× STEP 05 Operating Moat Does daily operation build an asset that compounds? e.g. Workflow · 2 approval gates · reply logs STEP 06 Milestones · Funds What will you achieve in the next 6 · 12 · 18 months? e.g. 40 → 50 → 65 · KRW 100M raise PRINCIPLE Show six steps in order within 3 minutes and the reviewer can ask the next question",
      "start": 103.91,
      "end": 171.1
    },
    {
      "n": 5,
      "eyebrow": "FROM EVIDENCE TO INVESTMENT LOGIC",
      "title": "Using an Agent to Turn 'Validation Data → Investment Logic'",
      "lead": "The six IR steps come straight from the material built in Lectures 1–4 — nothing new is invented",
      "text": "FROM EVIDENCE TO INVESTMENT LOGIC Using an Agent to Turn 'Validation Data → Investment Logic' The six IR steps come straight from the material built in Lectures 1–4 — nothing new is invented Material from Lectures 1–4 → IR slide → One-line investment logic L1 Agent four-step structure · role split IR STEP 03Solution · BM A structure where the agent works through the draft L2 Customer interviews · personas · competitor research IR STEP 01 · 02Problem · validation A problem where customers already spend time and money L3 Lean Canvas · pricing · contribution KRW 150K (75%) · BEP 40 · LTV/CAC IR STEP 04Unit economics A structure that earns more with each customer L4 5-step workflow · 2 approval gates · operating logs IR STEP 05 · 06Moat · milestones An operating asset that compounds daily AGENT-ASSISTED IR DRAFT PROMPT Role IR consultant Context Lectures 1–4 data — Lean Canvas · BEP math · workflow · logs Constraints Never invent numbers I did not give · mark fictional data as fictional Format One page, 6 steps, max 2 lines each PRINCIPLE The agent goes to the draft ; checking sources and the final wording is human — the same rule applies to IR",
      "start": 171.7,
      "end": 241.52
    },
    {
      "n": 6,
      "eyebrow": "CASE A · ONE-PAGE IR",
      "title": "Case A — The One-Page Core IR",
      "lead": "",
      "text": "CASE A · ONE-PAGE IR Case A — The One-Page Core IR Fictional case — all numbers are illustrative assumptions · not actual company results FICTIONAL CASE SINCE LECTURE 2 Academy parent inquiry service — one-page IR Numbers carried straight from Lectures 1–4 STEP 01 Problem An academy director spends 1 hour a day · 20 hours a month replying to parent inquiries STEP 02 Validation 240 inquiries a month · 12 a day at one academy By hand, 5 minutes each — an hour a day STEP 03 Solution · BM A 5-step agent workflow that drafts replies Offered at KRW 200K a month STEP 04 Unit Economics Per customer · month — a structure that leaves a margin Variable cost KRW 50K Contribution KRW 150K · 75% Fixed cost KRW 6M Break-even 40 LTV KRW 3.75M CAC KRW 450K LTV/CAC · Payback 8.3× · 3 months 50 customers Profit KRW 1.5M STEP 05 Operating Moat 2 approval gates — draft approval · monthly settlement approval 240 reply logs accumulate every month STEP 06 Milestones 6 mo 40 · BEP 12 mo 50 18 mo 65 IN ONE LINE These six boxes are your one-page IR — keep the fictional-case label, and swap in your real data",
      "start": 242.12,
      "end": 332.9
    },
    {
      "n": 7,
      "eyebrow": "CASE A · NUMBERS BEHIND THE ONE-PAGER",
      "title": "The Numbers Behind It — The Director's Gain, Our Gain",
      "lead": "",
      "text": "CASE A · NUMBERS BEHIND THE ONE-PAGER The Numbers Behind It — The Director's Gain , Our Gain Fictional case — all numbers are illustrative assumptions · not actual company results DIRECTOR · WHY PAY Why they pay One academy · 240 inquiries / mo · 12 a day × 20 days Manual (director) 20 hrs / mo 5 min each · 1 hr a day Agent workflow 4 hrs / mo 1 min each · human only approves and handles exceptions −16 hrs · 80% saved At KRW 20K /hr × 16 hrs = KRW 320K saved KRW 320K − KRW 200K fee = KRW 120K net gain / mo US · WHY PROFIT Why we earn Monthly KRW 200K − variable cost KRW 50K = contribution KRW 150K · 75% Churn 4% → avg. retention 25 months → LTV KRW 3.75M CAC KRW 450K → LTV/CAC 8.3× · payback 3 months · at 50 customers, monthly operating profit KRW 1.5M If a person handles it Variable cost KRW 200K → contribution 0 Agent workflow Variable cost KRW 50K → contribution KRW 150K TAKEAWAY The same KRW 200K — the director saves KRW 120K a month and we keep KRW 150K of contribution · Label it fictional in the IR, swap in real data, and it becomes a real IR",
      "start": 333.5,
      "end": 429.63
    },
    {
      "n": 8,
      "eyebrow": "MILESTONES & USE OF FUNDS",
      "title": "Milestones & Use of Funds — 6 · 12 · 18 Months",
      "lead": "",
      "text": "MILESTONES & USE OF FUNDS Milestones & Use of Funds — 6 · 12 · 18 Months Illustrative example — all numbers are assumed · not actual company results 6 months MILESTONE 01 40 customers Break-even reached Monthly revenue KRW 8M Monthly operating profit KRW 0 12 months MILESTONE 02 50 customers Profitable growth Monthly revenue KRW 10M Monthly operating profit KRW 1.5M 18 months MILESTONE 03 65 customers Growth proven Monthly revenue KRW 13M Monthly operating profit KRW 3.75M USE OF FUNDS KRW 100M — 18-month operating plan Development · product 40%KRW 40M Sales · marketing 30%KRW 30M Salaries · operations 20%KRW 20M Reserve 10%KRW 10M Sales budget KRW 30M ÷ CAC KRW 450K → 65 new customers (65 × 450K = KRW 29.25M) · KRW 750K left over PRINCIPLE Budget and milestones must line up with each other — KRW 30M sales budget → 65 new customers",
      "start": 430.23,
      "end": 512.88
    },
    {
      "n": 9,
      "eyebrow": "TOUGH QUESTIONS · Q&A 4",
      "title": "Four Tough Questions AI Startups Hear in IR",
      "lead": "Rehearse them by asking an agent to play a VC reviewer and grill your IR for three minutes",
      "text": "TOUGH QUESTIONS · Q&A 4 Four Tough Questions AI Startups Hear in IR Rehearse them by asking an agent to play a VC reviewer and grill your IR for three minutes Q1 · BIGTECH What if a big tech does it? A narrow gap and daily operations — a narrow, specific problem like academy parent replies, with approval gates and operating logs Evidence · Lecture 4 workflow Q2 · MOAT What is the moat? Not the model — the workflow and operating data — 240 reply logs and approval records a month are the switching cost Evidence · operating logs Q3 · HALLUCINATION Who is liable for hallucination? Two approval gates — a human approves every outgoing reply and handles sensitive inquiries personally Evidence · Lecture 4 Human-in-the-Loop Q4 · PRICING What if prices fall? The fee is anchored to the 16 hours and KRW 120K a month the director saves , not to cost — of KRW 50K variable cost, API is KRW 25K; cheaper API means more contribution Evidence · Lecture 3 unit economics AGENT MOCK REVIEW ONE-PAGE IR · 3 MIN Role VC reviewer Context My one-page IR Constraints No praise · challenge every unsupported claim Format 5 questions + one piece of evidence each Pick the 2 that stump you as your workshop Q&A",
      "start": 513.48,
      "end": 582.34
    },
    {
      "n": 10,
      "eyebrow": "IR DON'TS · 3 THINGS",
      "title": "Three Things Never to Do in an IR Deck",
      "lead": "The most common deductions in reviews — just do the opposite",
      "text": "IR DON'TS · 3 THINGS Three Things Never to Do in an IR Deck The most common deductions in reviews — just do the opposite DON'T 01 TAM 1% Unfounded “1% of TAM” claims “It's a big market, so just 1% is enough” is not a number — it is wishful thinking INSTEAD — BOTTOM-UP 40 customers × KRW 200K / mo = KRW 8M / mo → KRW 96M / yr DON'T 02 FAKE TRACTION Dressing up fictional numbers as traction Say clearly that it is a fictional or assumed example, and prove real traction with operating logs · contracts · payments REMEMBEROne fabricated number, once caught, destroys trust in every number DON'T 03 TECH OVERLOAD Too much tech explanation Put model and architecture details at the back ; lead with problem · customer · unit economics RATIO One slide of tech, six steps of logic — that is how a reviewer's 3 minutes are spent PRINCIPLE Unfounded TAM 1% · fictional traction · tech overload — the most common deductions in reviews",
      "start": 582.94,
      "end": 640.8
    },
    {
      "n": 11,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 5 Core, in Three Sentences",
      "lead": "",
      "text": "SUMMARY · 3 LINES Lecture 5 Core, in Three Sentences 01 · INVESTORS BUY BM LOGIC AI features are description, BM logic is evidence Investors fund the problem, the verified evidence, and the structure that leaves a margin on each sale — not the feature. 02 · A SIX-STEP STORYLINE Problem → validation → BM → unit economics → moat → milestones Show six steps in order within three minutes and the reviewer can ask the next question. 03 · NUMBERS FROM LECTURES 1–4 Label fictional numbers as fictional Take every number from the Lectures 1–4 validation data, and mark assumed examples as assumed. PRINCIPLE AI features are a description ; BM logic is evidence — investors put money into evidence NEXT: LECTURE 6 Lecture 6 uses today's one-page IR to finish your item's BM and a 30-day execution roadmap",
      "start": 641.4,
      "end": 686.54
    },
    {
      "n": 12,
      "eyebrow": "PRACTICE · ONE-PAGE IR",
      "title": "Workshop — A One-Page Summary IR for Your Item",
      "lead": "",
      "text": "PRACTICE · ONE-PAGE IR Workshop — A One-Page Summary IR for Your Item WORKSHOP · LECTURE 5 ASSIGNMENT Finish a one-page summary IR for your item 01 One-line problem — who · what problem · how severe e.g. An academy director spends 1 hr a day, 20 hrs a month replying to inquiries 02 One piece of evidence — interview · operating log · number e.g. 240 inquiries a month, 12 a day 03 BM · BEP — price · variable cost · contribution · break-even e.g. KRW 200K / 50K / 150K / 40 04 Next milestone — write it as a number e.g. 40 customers within 6 months 05 Two tough questions — big tech · moat · hallucination · pricing e.g. “Price cuts?” → “Anchored to 16 hours a month saved” These five lines complete the Lecture 5 assignment — Lecture 6 finishes the BM with this one page . Example — the academy case Box One-line answer Problem Director: 1 hr a day · 20 hrs a month Validation 240 inquiries / mo · 12 a day BM · BEP 200K / 50K / 150K / 40 Milestone 40 within 6 months Q&A Big tech? → narrow gap · price? → 16 hrs / mo Add 2 tough questions with one-line answers and it is done Stuck? Swap the academy case numbers for your own Problem · validation · BM · milestone · two questions — five lines is all.",
      "start": 687.14,
      "end": 746.34
    },
    {
      "n": 13,
      "eyebrow": "NEXT · LECTURE 06 · FINAL WORKSHOP",
      "title": "Next — Lecture 6: Workshop · Complete Your Own BM",
      "lead": "",
      "text": "NEXT · LECTURE 06 · FINAL WORKSHOP Next — Lecture 6: Workshop · Complete Your Own BM LECTURE 6 PREVIEW · FINAL WORKSHOP Finish your BM on your own item 01 Full review Lay all Lectures 1–5 outputs on one page 02 Finish your item's BM From problem to milestone 03 30-day execution roadmap What to do this week and this month BRING Lean Canvas · BEP math + workflow · operating logs + today's one-page IR The Lecture 5 one-page IR is where Lecture 6 starts Until the day you can pitch your item in three minutes From problem to milestone, we finish the story of your item. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 746.94,
      "end": 777.07
    }
  ]
});

window.BM.register({
  "id": "lec6",
  "no": 6,
  "lang": "en",
  "label": "Lecture 6",
  "title": "Hands-On Workshop: Complete Your Own Business Model",
  "cardTitle": "Workshop —<br>Complete Your Own BM",
  "nav": "Workshop — Complete Your BM",
  "tag": "WORKSHOP · RED TEAM · 30-DAY ROADMAP",
  "subtitle": "Integrate the five deliverables from Lectures 1–5 into a one-page BM, run an agent red team, and leave with a 30-day execution roadmap — the final lecture.",
  "outcome": "One-page BM · one action for your first customer · 30-day roadmap",
  "duration": "12 min 12 sec",
  "durationSec": 732.45,
  "audio": "assets/audio/AI_Agent_BM_L6_EN_Audio.mp3?v=audio1",
  "pages": 13,
  "summary": "Lecture 6 is the final workshop. Review the five-part AI BM package with a checklist; integrate your one-page BM board with an agent integration prompt; run a final red team stress test to find the three weakest assumptions and one test for this week; a fictional Case A completion check; the 30-day execution roadmap; the weekly operating rhythm (Mon · Wed · Fri); the pivot-vs-persevere decision signal table; a ten-question final self-check; the final mission (one action today and a 30-day calendar); and the course wrap-up.",
  "objectives": [
    "Integrate the Lectures 1–5 outputs into six boxes of a one-page BM",
    "Use an agent red team to find the three weakest assumptions and one test for this week",
    "Set a 30-day execution roadmap and a weekly operating rhythm",
    "Decide one action to send to a first customer today and carry it out"
  ],
  "keywords": [
    "hands-on workshop",
    "one-page BM",
    "red team",
    "30-day roadmap",
    "weekly operating rhythm",
    "pivot",
    "persevere",
    "self-check",
    "first customer",
    "AI BM package"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Structure",
      "title": "An agent is not an answer — it is a teammate that takes on work",
      "text": "Direction and accountability — problem definition, field validation, final approval — stay with the founder."
    },
    {
      "no": "02",
      "tag": "Validation",
      "title": "Find proof you're wrong faster than proof you're right",
      "text": "Turn assumptions into numbers, verify numbers with logs, and set thresholds before the test."
    },
    {
      "no": "03",
      "tag": "Execution",
      "title": "Five deliverables on one page; one page into 30 days of action",
      "text": "Problem → validation → margin structure → daily operations → explain with evidence. Tools change; the order stays the same."
    }
  ],
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 6 Slides PDF (English)",
      "meta": "13 pages · 5.5 MB",
      "href": "assets/docs/AI_Agent_BM_L6_EN_Slides.pdf",
      "download": "AI_Agent_BM_L6_EN_Slides.pdf",
      "note": "16:9 white KAIST slide deck, English edition"
    },
    {
      "type": "audio",
      "title": "Lecture 6 Audio Narration (MP3)",
      "meta": "12 min 12 sec · 8.4 MB",
      "href": "assets/audio/AI_Agent_BM_L6_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L6_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "worksheet": {
    "kicker": "FINAL MISSION · LECTURE 6 ASSIGNMENT",
    "title": "Final Mission — One Action Today & a 30-Day Calendar",
    "desc": "Put one action for your first customer, the four weeks of the 30-day roadmap, and three recurring events on your calendar. What finishes today is one message and the calendar entries.",
    "tip": "The agent can draft the message, but you read and edit it before sending, and a human approves the send.",
    "steps": [
      {
        "no": "01",
        "title": "One action to send today to your first customer",
        "hint": "Small enough to finish today",
        "fields": [
          {
            "id": "action",
            "type": "text",
            "placeholder": "e.g. Send an academy director a message: “Could I have 10 minutes tomorrow?”"
          }
        ]
      },
      {
        "no": "02",
        "title": "Message draft",
        "hint": "The agent drafts it; you read, edit, and approve before sending",
        "fields": [
          {
            "id": "message",
            "type": "textarea",
            "rows": 3,
            "placeholder": "“Hello, Director. I'd like to ask about how your academy handles parent inquiries. Could we talk for 10 minutes tomorrow? I just want to ask about the time you spent replying last month.”"
          }
        ]
      },
      {
        "no": "03",
        "title": "Four weeks of the 30-day roadmap",
        "hint": "Put four weeks on your calendar — W1 interviews · W2 landing · W3 minimum workflow & paid pilot · W4 review",
        "fields": [
          {
            "id": "week1",
            "type": "text",
            "label": "Week 1",
            "placeholder": "e.g. Interview 5 candidate customers"
          },
          {
            "id": "week2",
            "type": "text",
            "label": "Week 2",
            "placeholder": "e.g. One landing page · test"
          },
          {
            "id": "week3",
            "type": "text",
            "label": "Week 3",
            "placeholder": "e.g. Minimum workflow · paid pilot"
          },
          {
            "id": "week4",
            "type": "text",
            "label": "Week 4",
            "placeholder": "e.g. Metric review · pivot/scale decision"
          }
        ]
      },
      {
        "no": "04",
        "title": "Three recurring events",
        "hint": "Add the weekly rhythm to your calendar today — none exceeds 30 minutes",
        "fields": [
          {
            "id": "rhythm_mon",
            "type": "text",
            "label": "Mon · metric review",
            "placeholder": "e.g. Monday 09:00 — weekly metric review (30 min)"
          },
          {
            "id": "rhythm_wed",
            "type": "text",
            "label": "Wed · test",
            "placeholder": "e.g. Wednesday 09:00 — test one hypothesis (30 min)"
          },
          {
            "id": "rhythm_fri",
            "type": "text",
            "label": "Fri · prompt fixes",
            "placeholder": "e.g. Friday 09:00 — improve prompts (30 min)"
          }
        ]
      }
    ],
    "prompt": "Six lectures of assignments close with one message and calendar entries. It is time to listen to customers' answers."
  },
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 06 · COVER · FINAL",
      "title": "Hands-On Workshop Complete Your Own BM",
      "lead": "Lecture 6 · Full review of Lectures 1–5 · 30-day execution roadmap",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents LECTURE 06 · FINAL · SIX-PART SERIES Hands-On Workshop Complete Your Own BM Lecture 6 · Full review of Lectures 1–5 · 30-day execution roadmap Prof. Myeongjae Choi, KAIST Startup Institute | AI Agent Business Models Lecture 5 Recap → 5-Part Package Check → One-Pager · Red Team → 30-Day Roadmap 6 LECTURE 06 · FINAL Package check CHECK One-pager ONE-PAGE Red team RED TEAM 30-day roadmap ROADMAP Complete FINISH",
      "start": 0.0,
      "end": 23.59
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP",
      "title": "Lecture 5 Recap — and Where the Final Lecture Fits",
      "lead": "",
      "text": "REVIEW & ROADMAP Lecture 5 Recap — and Where the Final Lecture Fits LECTURE 5 · RECAP 6-step IR storyline · one page of investment logic LECTURE 5 · WORKSHOP One-page summary IR for your item — five lines LECTURE 6 · TODAY Review all 5 outputs from Lectures 1–5 → finish the BM · 30-day execution 01 The AI Agent Era and Solo/Small-Team BM Chatbot vs. agent structure Four-step agent loop · workshop DONE · LECTURE 01 02 Automating Market & Customer Validation Persona analysis · competitor research Hypothesis → minimum test DONE · LECTURE 02 03 Revenue Models & Unit Economics Lean Canvas · pricing CAC/LTV · contribution margin DONE · LECTURE 03 04 Operating Workflows & Case Dissection Role split · prompts Approval gates · design case DONE · LECTURE 04 05 BM Storytelling & IR Validation data → investment logic 6 IR steps · tough questions DONE · LECTURE 05 06 Workshop — Complete Your Own BM 5-part package check · one-pager Red team · 30-day roadmap TODAY · LECTURE 06 · FINAL TODAY Lecture 6 (final) — lay all 5 outputs from Lectures 1–5 on one page, review them, and finish with a 30-day execution roadmap",
      "start": 24.19,
      "end": 54.83
    },
    {
      "n": 3,
      "eyebrow": "PACKAGE CHECK · 5 DELIVERABLES",
      "title": "Checklist for the Five-Part AI BM Package Built in This Series",
      "lead": "L1 item · bottleneck → L2 hypothesis · complaints → L3 Lean Canvas · BEP → L4 workflow · gates → L5 one-page IR",
      "text": "PACKAGE CHECK · 5 DELIVERABLES Checklist for the Five-Part AI BM Package Built in This Series L1 item · bottleneck → L2 hypothesis · complaints → L3 Lean Canvas · BEP → L4 workflow · gates → L5 one-page IR L1 01 Item · Bottleneck What you build, and where the bottleneck is 1 item candidate 3 bottleneck tasks Mark agent / me OUTPUT · WORKSHOP1 item candidate + 3 bottleneck tasks L2 02 Hypothesis · Complaints Is it a problem customers pay for? 3 competitors, 5 complaints Gap in one line 1-line hypothesis · 1 test OUTPUT · WORKSHOP5 complaints · 1-line hypothesis · 1 test L3 03 Lean Canvas · BEP How much is left on each sale? 1 Lean Canvas 2 price options Contribution · break-even (BEP) OUTPUT · WORKSHOP1 Lean Canvas · 2 price options · BEP L4 04 Workflow · Gates Does it run in the same order daily? 5-step workflow 2 approval gates 1 prompt OUTPUT · WORKSHOP5 steps · 2 approval gates · 1 prompt L5 05 One-Page IR Can you explain it in three minutes? One-page 6-step IR summary Five lines, problem to milestone 2 tough questions · one-line answers OUTPUT · WORKSHOPOne-page IR · 2 tough questions CHECK Blank cells are fine — we fill them together in today's workshop · but fill in a one-line item and one bottleneck task right now",
      "start": 55.43,
      "end": 111.04
    },
    {
      "n": 4,
      "eyebrow": "WORKSHOP STEP 1 · ONE-PAGE BOARD",
      "title": "Workshop Step 1 — Your BM One-Pager Integration Board",
      "lead": "Nothing new to write — copy one line from each earlier output to fill six boxes",
      "text": "WORKSHOP STEP 1 · ONE-PAGE BOARD Workshop Step 1 — Your BM One-Pager Integration Board Nothing new to write — copy one line from each earlier output to fill six boxes 01 Problem · Validation Director: 1 hour a day, 20 hours a month 240 inquiries / mo · 12 a day ← L1 · L2 02 Solution · BM A 5-step workflow that drafts replies KRW 200K monthly fee ← L1 · L4 03 Unit Economics Contribution KRW 150K · 75% Break-even 40 ← L3 04 Operating Workflow 2 approval gates 4 hrs / mo · 80% saved ← L4 05 IR in One Line Director nets KRW 120K / mo Break-even 40 in 6 months ← L5 06 First 30-Day Action Message 1 academy director asking for an interview → Today AGENT INTEGRATION PROMPT Four elements, once Role BM review consultant Context All 5 outputs from Lectures 1–5 Constraints Never invent numbers I did not give · mark blanks as blank Format One six-box table What the agent returns 3 blanks and 3 contradictions — today's fix list Example values are Fictional Case A · swap in your real data",
      "start": 111.64,
      "end": 199.23
    },
    {
      "n": 5,
      "eyebrow": "WORKSHOP STEP 2 · RED TEAM",
      "title": "Workshop Step 2 — Final Red Team Stress Test",
      "lead": "Stand up an agent team to attack your BM and find the three weakest assumptions",
      "text": "WORKSHOP STEP 2 · RED TEAM Workshop Step 2 — Final Red Team Stress Test Stand up an agent team to attack your BM and find the three weakest assumptions A Set up the attack team Role 1 A tough investment reviewer Role 2 A competitor's CEO Rule — no praise Flag every unsupported claim · one line of evidence per attack Input · my one-pager + Lecture 5 one-page IR B The 3 weakest assumptions illustrative Assumption ① Academy directors will pay KRW 200K a month Attack — no evidence of willingness to pay yet Assumption ② The 12 inquiries a day will hold Attack — only peak-season data exists Assumption ③ Churn stays at 4% Attack — no paying pilot customers yet C Choose — 1 test for this week ↓ Of the 3, pick only the one you can test this week The point of a red team is to move the single weakest assumption into this week's test Sample question — “In the last month, did you spend money or time on this problem?”",
      "start": 199.83,
      "end": 260.7
    },
    {
      "n": 6,
      "eyebrow": "CASE A · FINAL COMPLETION CHECK",
      "title": "Case A — Final Completion Checklist",
      "lead": "",
      "text": "CASE A · FINAL COMPLETION CHECK Case A — Final Completion Checklist Fictional case — all numbers are illustrative assumptions · not actual company results FICTIONAL CASE SINCE LECTURE 2 Academy parent inquiry service — five-part completion check Numbers carried straight from Lectures 1–5 L1 · L2 Item · bottleneck Validation Academy director · parent inquiry service — 1 hour a day · 20 hours a month 240 inquiries / mo · 12 a day · 5 min by hand · competitor gap = automated night drafts L3 Lean Canvas Unit economics Monthly fee KRW 200K Variable cost KRW 50K Contribution KRW 150K · 75% Fixed cost KRW 6M Break-even 40 50 customers Profit KRW 1.5M LTV KRW 3.75M CAC KRW 450K LTV/CAC · Payback 8.3× · 3 months L4 Workflow Gates 5 steps collect → triage → draft → approve → send & log · 2 approval gates With agent 4 hrs / mo Saved −16 hrs · 80% Director net gain · KRW 20K/hr × 16 hrs = KRW 320K − KRW 200K fee KRW 120K / mo L5 One-page IR 6-step IR — problem → validation → solution & BM → unit economics → operating moat → milestones 6 mo 40 · BEP 12 mo 50 18 mo 65 COMPLETION CHECK Do the numbers match across all five outputs? Swap in your own numbers and this becomes your BM completion checklist today",
      "start": 261.3,
      "end": 363.96
    },
    {
      "n": 7,
      "eyebrow": "EXECUTION · 30-DAY ROADMAP",
      "title": "The 30-Day Roadmap to Execution",
      "lead": "W1 interviews → W2 landing · test → W3 workflow · pilot → W4 review · pivot/scale",
      "text": "EXECUTION · 30-DAY ROADMAP The 30-Day Roadmap to Execution W1 interviews → W2 landing · test → W3 workflow · pilot → W4 review · pivot/scale Illustrative example — target thresholds · not actual results Week 1 WEEK 01 Validation interviews 5 candidate customers “Did you spend money on this problem last month?” Result 5 interviews Week 2 WEEK 02 Landing · Test 1 landing page 100 visitors → 5 clicks (5%) Target: 3 sign-ups Result Test numbers Week 3 WEEK 03 Minimum workflow · Paid pilot Draft + approval only, first 3 paid pilots KRW 600K / mo · a real payment is the signal Result Pilot payments Week 4 WEEK 04 Metric review · Pivot / scale Plug numbers into the Lecture 3 formulas Decide: persevere or pivot Result Review sheet TODAY Thirty days is not long — start Week 1 this week",
      "start": 364.56,
      "end": 414.61
    },
    {
      "n": 8,
      "eyebrow": "WEEKLY OPERATING RHYTHM",
      "title": "The Weekly Operating Rhythm — Mon · Wed · Fri",
      "lead": "None of the three exceeds 30 minutes — running steadily at the same time matters more than sitting long",
      "text": "WEEKLY OPERATING RHYTHM The Weekly Operating Rhythm — Mon · Wed · Fri None of the three exceeds 30 minutes — running steadily at the same time matters more than sitting long Mon MON Metric review Inquiries · approvals · response time Churn · pilot renewals Compare with last week — numbers only Tool · Lecture 4 weekly metrics prompt Wed WED Test · Customer feedback A test that checks one assumption Log customer reaction in one line The day you go out and ask Tool · interview questions · landing test Fri FRI Improve prompts · gates Find where this week got stuck Adjust approval gates · instructions The day you quietly fix your tools Tool · Lecture 4 four prompt elements RHYTHM Put these three days into your calendar as recurring events now — a rhythm stacks tests, and the logs become IR evidence",
      "start": 415.21,
      "end": 464.35
    },
    {
      "n": 9,
      "eyebrow": "DECISION SIGNALS · PIVOT OR PERSEVERE",
      "title": "Pivot vs. Persevere — The Decision Signal Table",
      "lead": "",
      "text": "DECISION SIGNALS · PIVOT OR PERSEVERE Pivot vs. Persevere — The Decision Signal Table Illustrative thresholds — not measured statistics · adjust by industry and stage Signal What to watch Persevere Pivot 01 Demand signal Landing click rate 5% or more — persevere Under 2% — pivot 02 Payment signal Paid pilot renewals 2 of 3 or more — persevere 1 or fewer — pivot 03 Unit economics signal Margin · payback · LTV/CAC 70%+ · within 12 months · 3× or more — persevere Under 50% · over 12 months — fix the structure first IF PERSEVERE Grow customers and keep the same rhythm next month IF PIVOT Change only the weakest assumption and test again PRINCIPLE Decide from the signal table , not gut feel — set thresholds before the test and review monthly · a pivot is not failure; it is solving the same problem a different way",
      "start": 464.95,
      "end": 523.88
    },
    {
      "n": 10,
      "eyebrow": "FINAL SELF-CHECK · 10 QUESTIONS",
      "title": "Final Self-Check 10 Questions",
      "lead": "Answer in your head — 8+ yes means GO; 7 or fewer means those are today's fix list",
      "text": "FINAL SELF-CHECK · 10 QUESTIONS Final Self-Check 10 Questions Answer in your head — 8+ yes means GO; 7 or fewer means those are today's fix list Illustrative — assumed thresholds · adjust by industry and stage 01 I can describe my customer in one sentence 02 That customer already spends money or time 03 I have one piece of evidence from last month's behavior 04 A competitor's gap is clear in one line 05 I computed contribution · break-even from my own assumptions 06 Margin 70%+ · payback within 12 months 07 I have a 5-step workflow · 2 approval gates 08 I have operating logs from daily runs 09 I can present a one-page IR in 3 minutes 10 My 30-day roadmap has this week's tasks 8 or more yes GO — start the 30-day roadmap now 7 or fewer yes FIX — the “no” items are today's fix list",
      "start": 524.48,
      "end": 586.83
    },
    {
      "n": 11,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 6 Core — Three Sentences for Founders",
      "lead": "",
      "text": "SUMMARY · 3 LINES Lecture 6 Core — Three Sentences for Founders 01 · STRUCTURE An agent is not an answer — it is a teammate that takes on work Direction and accountability stay with the founder — problem definition, field validation, final approval. 02 · VALIDATION Find proof you're wrong faster than proof you're right Turn assumptions into numbers, verify numbers with logs. Set thresholds before the test. 03 · EXECUTION Five deliverables on one page; one page into 30 days of action Problem → validation → margin structure → daily operations → explain with evidence. Tools change; the order stays the same. PRINCIPLE Tools change; the order stays — problem → validation → margin structure → daily operations → explain with evidence COURSE COMPLETE Six lectures leave you with a one-page BM and a 30-day execution roadmap",
      "start": 587.43,
      "end": 637.41
    },
    {
      "n": 12,
      "eyebrow": "FINAL MISSION · TODAY",
      "title": "Final Mission — One Action Today & 30-Day Calendar",
      "lead": "",
      "text": "FINAL MISSION · TODAY Final Mission — One Action Today & 30-Day Calendar FINAL MISSION · LECTURE 6 ASSIGNMENT One action to send today to your first customer 01 One action to send today to your first customer e.g. A message to an academy director: “Could we talk for 10 minutes tomorrow?” 02 The agent drafts the message — you read and edit before sending Sending is human-approved · Lecture 4 Human-in-the-Loop 03 Put the four roadmap weeks on your calendar W1 interviews · W2 landing · W3 pilot · W4 review 04 Three recurring events — Mon metrics · Wed test · Fri prompt fixes Add the weekly rhythm to your calendar today Two things finish today — one message and your calendar entries. Example — the message “Hello, Director. I'd like to ask about how your academy handles parent inquiries. Could we talk for 10 minutes tomorrow? I just want to ask about the time you spent replying last month.” Sample message for the Fictional Case A director — adapt it to your real customer Do these two things and all six assignments are done You already have the problem, validation, BM, and milestone. Now send one message.",
      "start": 638.01,
      "end": 693.25
    },
    {
      "n": 13,
      "eyebrow": "COURSE COMPLETE · LECTURE 06 · FINAL",
      "title": "Course Complete — Well done. Now it is time to hear from customers",
      "lead": "",
      "text": "COURSE COMPLETE · LECTURE 06 · FINAL Course Complete — Well done. Now it is time to hear from customers NEXT STEP Not another lecture — one message today 01 Today One action for your first customer — one message 02 This week Week 1 — interview 5 candidate customers 03 30 days A review sheet and a pivot-or-scale decision What six lectures leave you Five-part AI BM package → one-page IR → 30-day roadmap Item · bottleneck → hypothesis · complaints → Lean Canvas · BEP → workflow · gates → one-page IR, and today's BM one-pager Do not wait for a perfect BM Customers' answers will fix your BM. Here's to the moment your item leaves its first mark of evidence in the world. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 693.85,
      "end": 732.45
    }
  ]
});

window.BM.register({
  "id": "lec7",
  "no": 7,
  "label": "Lecture 7",
  "part": 2,
  "title": "Customer Segments & JTBD",
  "cardTitle": "Customer Segments &amp; JTBD<br>Find the Situation Right Before Purchase",
  "nav": "Customer Segments & JTBD",
  "tag": "JTBD · Segment 4 Axes · WTP · Trigger & Barrier",
  "subtitle": "Drop personas and segment customers by the situation right before purchase — 3 JTBD statements, a WTP matrix by segment, and a trigger–barrier table.",
  "outcome": "3 JTBD statements · trigger–barrier table · one WTP line",
  "duration": "21 min 42 sec",
  "durationSec": 1302.08,
  "audio": "assets/audio/AI_Agent_BM_L7_EN_Audio.mp3?v=audio1",
  "pages": 23,
  "summary": "Lecture 7 covers how to segment customers not by who they are but by the situation right before purchase. The persona trap, the JTBD statement formula (situation · motivation · expected outcome), the functional · emotional · social layers, four segment axes (situation · context · substitutes · payer), designing 20 interview questions, three steps to compute WTP from substitute cost, WTP × adoption difficulty priority, purchase triggers · barriers · the four forces, five anti-patterns, and the evaluation rubric.",
  "objectives": [
    "Define customers by the situation right before purchase, not by attributes, and split segments along four axes",
    "Write 3 JTBD statements with situation, motivation, and expected outcome, filtering out solution names and vague wording",
    "Design 20 interview questions that ask only about past behavior and extract JTBD statements from them",
    "Compute the WTP ceiling from substitute cost and set the trigger–barrier table and segment priority"
  ],
  "keywords": [
    "JTBD",
    "Customer segments",
    "Pre-purchase situation",
    "Persona",
    "JTBD statement",
    "JTBD interview",
    "Segment 4 axes",
    "WTP",
    "Purchase trigger",
    "Four forces",
    "Evaluation rubric"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Situation",
      "title": "Customers are divided not by attributes but by the situation right before purchase",
      "text": "Four axes: situation · context · substitutes · payer. Get evidence from the narrowest segment first, then expand upward."
    },
    {
      "no": "02",
      "tag": "Statement",
      "title": "A JTBD statement is situation · motivation · expected outcome, across functional · emotional · social layers",
      "text": "Check for no solution name, a visible situation, and a measurable outcome."
    },
    {
      "no": "03",
      "tag": "Price",
      "title": "WTP comes from the value saved",
      "text": "Hours saved × hourly rate = value saved; the proposed price is about 60% of it. Verify against the customer's spending last month."
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · Lecture 7 Assignment",
    "title": "Practice Mission — 3 JTBD Statements & Trigger–Barrier Table",
    "desc": "Write your item's pre-purchase situation in one sentence, then complete 3 JTBD statements, a trigger–barrier table, and one WTP line. Blanks are items to confirm through interviews.",
    "tip": "You may adapt Illustrative Case A's JTBD statement (weekday evening during term, when 12 parent inquiries piled up, the director wants to finish the replies without putting off class prep) into your own customer's words.",
    "steps": [
      {
        "no": "01",
        "title": "One sentence for the pre-purchase situation",
        "hint": "Must include when, where, and while doing what",
        "fields": [
          {
            "id": "situation",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. Weekday night at 10 during term, when 12 parent inquiries piled up and the director is replying alone"
          }
        ]
      },
      {
        "no": "02",
        "title": "3 JTBD statements — situation + motivation + expected outcome",
        "hint": "Drop the solution name from each statement; measure the outcome in time or count",
        "fields": [
          {
            "id": "jtbd1",
            "type": "textarea",
            "rows": 2,
            "label": "JTBD statement 1",
            "placeholder": "e.g. On a weekday evening during term, when 12 parent inquiries piled up, the director wants to finish the replies without putting off class prep"
          },
          {
            "id": "jtbd2",
            "type": "textarea",
            "rows": 2,
            "label": "JTBD statement 2",
            "placeholder": "e.g. When inquiries pile up after the assistant leaves, the ops manager wants the overnight backlog cleared before morning"
          },
          {
            "id": "jtbd3",
            "type": "textarea",
            "rows": 2,
            "label": "JTBD statement 3",
            "placeholder": "e.g. When reply quality differs by branch, the HQ ops team wants every branch to reply to the same standard"
          }
        ]
      },
      {
        "no": "03",
        "title": "One trigger–barrier table",
        "hint": "Attach 1 trigger · 1 barrier to each segment — confirm blanks in Week 1 interviews",
        "fields": [
          {
            "id": "trigger_barrier",
            "type": "textarea",
            "rows": 4,
            "placeholder": "e.g. S1 Small director — trigger: inquiry surge in registration week · barrier: fear of handing it to a machine\nS2 Ops manager — trigger: assistant resigns · barrier: burden of changing the KakaoTalk flow\nS3 Franchise — trigger: complaints about branch quality variance · barrier: decision authority"
          }
        ]
      },
      {
        "no": "04",
        "title": "One WTP line — substitute · hours saved · hourly rate",
        "hint": "Set the proposed price ceiling at about 60% of the value saved",
        "fields": [
          {
            "id": "wtp",
            "type": "text",
            "label": "WTP line",
            "placeholder": "e.g. Substitute: director's time 16 h × KRW 20K/hr = KRW 320K → proposed price KRW 200K"
          }
        ]
      }
    ],
    "prompt": "Once the table is complete, the trigger is your first sales line and barrier relief is your second. A rubric score of 8 or above completes the assignment."
  },
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 7 Slide Deck (PDF)",
      "meta": "23 slides · 12.4 MB",
      "href": "assets/docs/AI_Agent_BM_L7_EN_Slides.pdf",
      "download": "AI_Agent_BM_L7_EN_Slides.pdf",
      "note": "English edition · white KAIST theme · 16:9 PDF"
    },
    {
      "type": "audio",
      "title": "Lecture 7 Audio Narration (MP3)",
      "meta": "21 min 42 sec · 14.9 MB",
      "href": "assets/audio/AI_Agent_BM_L7_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L7_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 07 · COVER · PART 2",
      "title": "Customer Segments & JTBD — Find the Situation Right Before Purchase",
      "lead": "Lecture 7 · Personas Out · JTBD Statements · WTP Matrix",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents Lecture 07 · PART 2 · 20-Lecture Series Customer Segments & JTBD Find the Situation Right Before Purchase Lecture 7 · Personas Out · JTBD Statements · WTP Matrix Prof. Myeongjae Choi, KAIST Startup Institute | Building Business Models with AI Agents Abandon Personas → Pre-Purchase Situation → JTBD Statements → WTP · Triggers 7 LECTURE 07 · PART 2 Segments SEGMENT Job Story JTBD Interview Qs INTERVIEW WTP Compare PRICING Triggers BARRIERS",
      "start": 0.0,
      "end": 34.3
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP · PART 2",
      "title": "Lecture 6 Recap — Part 2 Begins: Lecture 7",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 02 / 23 REVIEW & ROADMAP · PART 2 Lecture 6 Recap — Part 2 Begins: Lecture 7 Lecture 6 · Review BM One-Pager · 30-Day Roadmap Lecture 6 · Practice Red Team 3 weak assumptions → 1 experiment Lecture 7 · Today Re-segment customers by the situation right before purchase 07 Customer Segments & JTBD Abandon personas · 3 JTBD statements WTP matrix · Triggers & barriers Today · Lecture 7 08 Prompt & Context Engineering 4 elements of a system prompt · 3 context layers Verification loop · Template assets Next · Lecture 8 09 Multi-Agent Architecture Design Role division · Orchestrator Agent-to-agent communication Lecture 9 10 No-Code / Low-Code Automation in Practice Workflow wiring · API integration Operations dashboard Lecture 10 Part 1 · Lectures 1–6 BM basics · Validation · Unit economics · Ops workflow · IR · Workshop done Parts 3–4 · Lectures 11–20 Marketing & sales · CS & retention · Data · Pricing experiments → Security & cost · Team building · Investment & global · Final capstone Today Lecture 7 (Part 2 begins) — re-segment customers by the situation right before purchase and complete 3 JTBD statements and the WTP matrix",
      "start": 34.3,
      "end": 88.3
    },
    {
      "n": 3,
      "eyebrow": "WHY JTBD · The Persona Trap",
      "title": "Personas describe people; JTBD describes the situation",
      "lead": "The situation, not personal traits, drives purchase — the same persona buys on some days and not on others",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 03 / 23 WHY JTBD · The Persona Trap Personas describe people; JTBD describes the situation The situation, not personal traits, drives purchase — the same persona buys on some days and not on others Comparison Abstract persona Pre-purchase situation (JTBD) Core question Who the customer is When, why, and what was hired Unit of analysis 30s · Female · Interested in parenting The evening the report card arrived Budget notation KRW 200K / month (stated intent) Actual spend last month KRW 0 → check substitute cost Deliverable 1 customer card 3 JTBD statements · triggers · barriers Limitation The same card buys on some days, not on others With the situation written down, interviews and landing copy point the same way Principle Hire the job , not the person — ask “What do you hire to get this job done?” Purchase-evidence yield per interview Illustrative Example (Not Actual Data) Unit: % · by interview method 0 20 40 60 80 100 Purchase-evidence yield (%) Persona interview 20% JTBD timeline interview 60% 3× 60 ÷ 20 What the question asks Past behavior or stated intent?",
      "start": 88.3,
      "end": 142.9
    },
    {
      "n": 4,
      "eyebrow": "DEFINITION · JTBD and Three Misconceptions",
      "title": "JTBD — Customers hire the job to be done , not the product",
      "lead": "Definition → principles → misconceptions → when it applies — leads into the statement formula on the next slide",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 04 / 23 DEFINITION · JTBD and Three Misconceptions JTBD — Customers hire the job to be done , not the product Definition → principles → misconceptions → when it applies — leads into the statement formula on the next slide Definition Customers hire a solution to make progress in a specific situation 1 Customers do not buy products; they hire solutions to make progress in a specific situation. 2 The reason includes not only function but also emotion and social expectations . 3 Competitors are not the same industry, but every substitute that gets the same job done . When it applies — JTBD holds only when customers already get the job done another way . If no one solves the problem, prove the problem exists first. 3 Misconceptions 1 JTBD is the structure of a customer decision , not marketing copy . It is not about writing a clever slogan. 2 An interview is not a place to pitch an idea; it is a place to reconstruct past behavior . 3 It does not stop at one sentence. Each segment gets a different statement . Hand this lens to an agent, and interview questions and the segment table come out in the same language Link The 3 JTBD statements are the test that comes before the Lecture 2 hypotheses and the Lecture 3 price list",
      "start": 142.9,
      "end": 192.28
    },
    {
      "n": 5,
      "eyebrow": "JOB STATEMENT · THREE PARTS",
      "title": "JTBD Statement — Situation · Motivation · Expected Outcome",
      "lead": "Formula — When [situation], I want to [motivation], so that [outcome]",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 05 / 23 JOB STATEMENT · THREE PARTS JTBD Statement — Situation · Motivation · Expected Outcome Formula — When [situation], I want to [motivation], so that [outcome] 01 Situation SITUATION When, where, and while doing what the problem appeared — write it as a moment of action Weekday evening during term, when 12 parent inquiries piled up 02 Motivation MOTIVATION What the customer wants to do at that moment — a bare verb, no qualifiers The director wants to finish the replies without putting off class prep 03 Outcome OUTCOME What the customer gains when it is done — measure it in time or count So that parents do not wait until the next morning Good statement On a weekday evening during term, when 12 parent inquiries piled up, the director wants to finish the replies without putting off class prep — so that parents do not wait until the next morning. Bad example 1 An academy director wants to buy a reply app — if a solution name appears, it is not JTBD Bad example 2 Directors should feel comfortable — no situation or outcome , so it cannot be measured Quality check No solution name · visible situation · measurable outcome — once the situation is written, interviews and landing copy shift in the same direction",
      "start": 192.28,
      "end": 244.84
    },
    {
      "n": 6,
      "eyebrow": "JTBD · THREE LAYERS",
      "title": "JTBD Three Layers — Functional · Emotional · Social",
      "lead": "Functional alone slides into price comparison; emotional and social layers sell at the same price",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 06 / 23 JTBD · THREE LAYERS JTBD Three Layers — Functional · Emotional · Social Functional alone slides into price comparison; emotional and social layers sell at the same price Functional FUNCTIONAL The visible job — finishing replies and never missing an inquiry Illustrative Case A Clear the night's inquiries before morning Interview question — “What changes once this job is done?” Emotional EMOTIONAL The feeling at that moment — guilt for replying at 10 p.m., fear of seeming rude Illustrative Case A Relieve guilt · remove the fear of being rude Interview question — “What felt most uncomfortable about it?” Social SOCIAL How it looks to others — wanting to appear as a director parents can trust Illustrative Case A Look like a diligent director Interview question — “Who likes this most when you do it well?” Agent Give it the interview notes and have it split them into three layers and find the empty one",
      "start": 244.84,
      "end": 286.32
    },
    {
      "n": 7,
      "eyebrow": "SEGMENTATION · 4 AXES",
      "title": "Segment by purchase situation , not by people — four axes",
      "lead": "Only customers who match all four axes are one segment — differ on one and it is a different segment",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 07 / 23 SEGMENTATION · 4 AXES Segment by purchase situation , not by people — four axes Only customers who match all four axes are one segment — differ on one and it is a different segment 01 Situation SITUATION When, where, and while doing what do they hit that problem e.g. Replying alone after 10 p.m. 02 Context CONTEXT What work do they do, who decides, and what solves it today e.g. The director, in person, via KakaoTalk and SMS 03 Substitutes ALTERNATIVE Where do time and money go for this job today e.g. The director's time, 1 admin assistant 04 Payer PAYER Are the user and the payer the same person e.g. The assistant uses it; the director pays Academy case If the assistant uses it and the director pays, user and payer differ — treat them as separate segments Agent Give it the customer candidate list and have it build the four-axis table — the row with empty axes is the segment to check first",
      "start": 286.32,
      "end": 332.46
    },
    {
      "n": 8,
      "eyebrow": "WORKFLOW · 4-Step Segment Breakdown",
      "title": "Segment Breakdown in Practice — Four Steps to Delegate to an Agent",
      "lead": "List candidates → four-axis table → flag blanks → pick top 3 · output is one five-column table",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 08 / 23 WORKFLOW · 4-Step Segment Breakdown Segment Breakdown in Practice — Four Steps to Delegate to an Agent List candidates → four-axis table → flag blanks → pick top 3 · output is one five-column table STEP 01 List candidates Spread out 10 customer candidates as is Input 10 customer candidates + your item → STEP 02 Four-axis table Situation · context · substitutes · payer — five columns Output Segment · situation · context · substitute · payer → STEP 03 Flag blanks Cells without evidence are marked to verify Rule No guessing · flag blanks · keep the customer's exact words → STEP 04 Pick top 3 3 segments that hire the same job · pick the first interview target Criterion Row with the most blanks = segment with the most guesswork 4 Prompt Elements Segment Analyst Role Segment analyst Context 10 customer candidates + your item Constraints No guessing · blank cells when no evidence · keep the customer's exact words Output One five-column table + flags to verify When It Fails · FAILURE CONDITION With fewer than 5 interview records, the table becomes a pile of hypotheses Run it after you have 5 records. The table becomes the source for 3 interview targets and the first sales line. Key The row with the most blanks is the first interview target — one table becomes the source of your first sales line",
      "start": 332.46,
      "end": 395.44
    },
    {
      "n": 9,
      "eyebrow": "JTBD INTERVIEW · 5-STAGE TIMELINE",
      "title": "Auto-Generating JTBD Interview Questions — a five-stage timeline",
      "lead": "The goal is not praise but reconstructing the timeline of a past purchase — good questions ask only about past behavior",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 09 / 23 JTBD INTERVIEW · 5-STAGE TIMELINE Auto-Generating JTBD Interview Questions — a five-stage timeline The goal is not praise but reconstructing the timeline of a past purchase — good questions ask only about past behavior 01 First thought “When did you first feel this problem?” 02 Passive looking “What was uncomfortable while you did nothing?” 03 Passive solving “What did you do as a stopgap?” — part-time help · delayed replies · changed notices 04 Active looking “What did you search for or ask about?” 05 Decision “What did you buy, and why did you decide that day?” Question-Generation Prompt 4 Elements Role JTBD interviewer Context Your item + five stages Constraints Past behavior only · no intent questions Output 20 questions · stage number · time required Questions per Stage 4 per stage → 20 questions Tag each question with its stage so you can spot a missing stage mid-interview Principle Good questions ask only about past behavior — not intent, but what they actually did last month",
      "start": 395.44,
      "end": 449.7
    },
    {
      "n": 10,
      "eyebrow": "QUESTION DESIGN · Good Questions vs. Bad Questions",
      "title": "Question quality determines answer quality — a side-by-side",
      "lead": "0 intent questions — all 20 questions must ask about past behavior",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 10 / 23 QUESTION DESIGN · Good Questions vs. Bad Questions Question quality determines answer quality — a side-by-side 0 intent questions — all 20 questions must ask about past behavior ✕ Bad questions Intent “Would you use a service like this? Would you buy at KRW 200K a month?” Cannot predict purchase — the answer is kind, but the decision is different Opinion “Why do you think you need it?” Ask about the scene, not the reason — “What were you doing at that moment?” Leading with product “Our product works like this. Could you use it?” Hear the customer first — leave the product pitch for later ✓ Good questions Past behavior “Did you spend money on this problem last month? How much?” Confirm spending and time through behavior Scene “What were you doing then? Who was with you?” Reconstruct the situation so it is visible Stopgap “How did you cope while you could not do anything?” Reveals substitutes and their cost 3 generation rules — past behavior only · 0 intent questions · one question at a time Principle Even the agent's 20 questions get one read-through by you before the interview, rewritten in your own voice",
      "start": 449.7,
      "end": 496.5
    },
    {
      "n": 11,
      "eyebrow": "INTERVIEW → JTBD EXTRACTION",
      "title": "Interview Notes → Extract 3 JTBD Statements",
      "lead": "Never invent words absent from the notes; keep the customer's exact phrasing",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 11 / 23 INTERVIEW → JTBD EXTRACTION Interview Notes → Extract 3 JTBD Statements Never invent words absent from the notes; keep the customer's exact phrasing 1 Input — 5 interview notes Repeated situations and triggers · current spending on substitutes · barriers blocking purchase 2 4 Prompt Elements Role JTBD analyst · context 5 interview notes · constraints no invented words · exact phrasing · behavior only · output 3 JTBD statements + 1 trigger · 1 barrier 3 Output — 3 JTBD statements Each statement: 1 trigger · 1 barrier · statements filled without notes are marked as hypotheses Solution name: none Situation is visible Outcome is measurable Repeated mentions across 5 interviews Illustrative Example (Not Actual Data) Unit: mentions (of 5 interviews) · frequency by item 0 1 2 3 4 5 Night inquiry backlog 4 Director handles replies 5 Fear of handing it to a machine 3 Price burden 2 Record-keeping concerns 1 Top two items (director handles replies 5 · night backlog 4) are the first trigger and substitute — the evidence for JTBD statement #1 Standard These 3 statements become the benchmark for Lecture 2 validation hypotheses",
      "start": 496.5,
      "end": 566.9
    },
    {
      "n": 12,
      "eyebrow": "CASE A · SEGMENT BREAKDOWN",
      "title": "Illustrative Case A — Breakdown into 3 Segments",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 12 / 23 CASE A · SEGMENT BREAKDOWN Illustrative Case A — Breakdown into 3 Segments Illustrative Case A (extended) — all figures are illustrative · not actual company results S1 · Small academy director 01 Small academy director ~100 students · priority 1 Inquiries / day 12 Inquiries / month 240 Pre-purchase situation Replying alone after 10 p.m. Substitute Own time — the director, in person Hires the job: replying to parent inquiries on time S2 · Mid-size academy ops manager 02 Mid-size academy ops manager ~300 students · priority 2 Inquiries / day 30 Inquiries / month 600 Pre-purchase situation Backlog after the assistant leaves — piles up from evening Substitute 1 admin assistant handles replies Hires the job: replying to parent inquiries on time S3 · Franchise HQ 03 Franchise HQ operations team 20 branches · priority 3 Branches 20 Inquiries / month 1,200 Pre-purchase situation Reply quality varies by branch Substitute Branch staff · no standard replies Hires the job: replying to parent inquiries on time Common All three segments hire the job of replying on time — what differs is the situation, the substitute, and what they pay",
      "start": 566.9,
      "end": 620.94
    },
    {
      "n": 13,
      "eyebrow": "WTP COMPARISON · SEGMENT MATRIX",
      "title": "WTP Comparison Matrix by Segment",
      "lead": "Manual 5 min/inquiry · agent 1 min · KRW 20K/hr · price ≈ 60% of savings",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 13 / 23 WTP COMPARISON · SEGMENT MATRIX WTP Comparison Matrix by Segment Manual 5 min/inquiry · agent 1 min · KRW 20K/hr · price ≈ 60% of savings Illustrative Case A (extended) — all figures are illustrative Segment · situation · substitute Inquiries / month Manual → Agent Hours saved Value saved Proposed price (WTP) Net gain S1 · Small academy director Replying alone after 10 p.m. · substitute — own time 240 20h → 4h 5 min → 1 min per inquiry 16h KRW 320K 16h × KRW 20K KRW 200K ≈ 60% of value KRW 120K net gain / month S2 · Mid-size academy ops manager Backlog after assistant leaves · substitute — 1 admin assistant 600 50h → 10h 5 min → 1 min per inquiry 40h KRW 800K 40h × KRW 20K KRW 500K ≈ 60% of value KRW 300K net gain / month S3 · Franchise HQ Branch quality variance · substitute — branch staff 1,200 100h → 20h 5 min → 1 min per inquiry 80h KRW 1.6M 80h × KRW 20K KRW 1M ≈ 60% of value KRW 600K net gain / month Priority #1 Small academy director → #2 Mid-size ops manager → #3 Franchise HQ · the first pilot of 3 sites starts with the narrowest segment",
      "start": 620.94,
      "end": 687.04
    },
    {
      "n": 14,
      "eyebrow": "WTP · 3 STEPS",
      "title": "WTP Comes from Substitute Cost — Three Steps",
      "lead": "Not the price you want, but the value of the time and money the customer spends today",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 14 / 23 WTP · 3 STEPS WTP Comes from Substitute Cost — Three Steps Not the price you want, but the value of the time and money the customer spends today STEP 01 Price the hours saved Hours saved × customer's hourly rate KRW 20K 16h × KRW 20K → KRW 320K S1: KRW 320K STEP 02 WTP ceiling Stay below the savings — above KRW 320K the director stops Ceiling: KRW 320K STEP 03 Proposed price About 60% of the savings — KRW 200K, net gain KRW 120K Price: KRW 200K Value saved · proposed price · net gain by segment Illustrative Example (Not Actual Data) Unit: KRW 10K / month · mint = value saved, sky = proposed price, yellow = net gain 0 40 80 120 160 KRW 10K 32 20 12 S1 Small director 80 50 30 S2 Mid-size ops 160 100 60 S3 Franchise HQ Value saved — hours × KRW 20K/hr Proposed price — ≈ 60% of savings Net gain — value saved − price Proposed price = 62.5% of value KRW 200K · 500K · 1M Verify The customer's invoice beats your assumption — if the confirmed figure differs, use the customer's number · this WTP underpins the Lecture 3 price list and the Lecture 5 IR",
      "start": 687.04,
      "end": 752.06
    },
    {
      "n": 15,
      "eyebrow": "PRIORITY · WTP × Adoption Difficulty",
      "title": "Segment Priority — WTP × Adoption Difficulty 2×2",
      "lead": "Look at speed of execution before WTP — evidence from the first customer becomes the sales case for the next segment",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 15 / 23 PRIORITY · WTP × Adoption Difficulty Segment Priority — WTP × Adoption Difficulty 2×2 Look at speed of execution before WTP — evidence from the first customer becomes the sales case for the next segment Segment Priority Bubble Chart Illustrative Example (Not Actual Data) X — adoption difficulty (1 easy → 5 hard) · Y — WTP (KRW 10K) · bubble size — priority score (out of 5) 1 2 3 4 5 Adoption difficulty (decision-makers · rollout weeks · workflow change · security review · pilot cost) 0 20 40 60 80 100 120 WTP (KRW 10K) Easy · High WTP — expand later Hard · High WTP — #3 Easy · Low WTP — first pilot Hard · Low WTP — hold S1 Small 4.2 #1 S2 Mid 3.65 #2 S3 2.8 #3 Segment Adoption difficulty WTP Priority score Rank S1 Small director 2 KRW 200K 4.2 #1 S2 Mid-size ops 3 KRW 500K 3.65 #2 S3 Franchise HQ 5 KRW 1M 2.8 #3 Criteria Weight S1 S2 S3 Speed of adoption 30% 5 3 1 Pilot accessibility 25% 5 3 1 Reusability 20% 4 5 5 Low price resistance 15% 3 4 5 Reference value 10% 2 4 5 If #1 holds as weights change , the conclusion is less sensitive to assumptions — have the agent vary the weights and compute where the ranking flips Scores put speed of execution before WTP · weights and scores are all illustrative Principle The franchise with the highest WTP is not #1 — start with the segment that yields the first evidence fastest",
      "start": 752.06,
      "end": 822.5
    },
    {
      "n": 16,
      "eyebrow": "WALKTHROUGH · Segment message → Conversion funnel",
      "title": "Put the Table into Customer Language — the First Landing Line and the Conversion Funnel",
      "lead": "Write one line each per segment for situation, trigger, and barrier relief, then read the funnel stages as numbers",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 16 / 23 WALKTHROUGH · Segment message → Conversion funnel Put the Table into Customer Language — the First Landing Line and the Conversion Funnel Write one line each per segment for situation, trigger, and barrier relief, then read the funnel stages as numbers S1 LANDING · First line — trigger During term, at 10 p.m. , when parent inquiries are piling up and you are replying alone S1 Second line — barrier relief An agent drafts the replies; the director approves before sending S1 Last line — numbers 240 inquiries a month, 20 hours cut to 16 , saving KRW 320K of time S2 Mid-size 600 / month · KRW 800K S3 Franchise 1,200 / month · KRW 1.6M Agent task Give it the segment table and WTP; have it write the first landing line and one sales DM per segment 2 banned phrases — hype like “best” or “innovative” · numbers without a source Sales DM → paid pilot conversion funnel Illustrative Example (Not Actual Data) Unit: count · conversion rate per stage Sales DMs 1,000 Replies 50 Reply rate 5% Interviews 20 Interview 40% Paid pilots 3 Pilot 15% 3 × KRW 200K / month = KRW 600K / month Bottleneck diagnosis — low reply rate: fix the first line ; low interview conversion: fix the price line Numbers 50 ÷ 1,000 = 5% · 20 ÷ 50 = 40% · 3 ÷ 20 = 15% — the last 3 sites are KRW 600K a month in revenue",
      "start": 822.5,
      "end": 892.84
    },
    {
      "n": 17,
      "eyebrow": "PURCHASE TRIGGER · BARRIER · FOUR FORCES",
      "title": "Purchase Triggers · Barriers · the Four Forces in Balance",
      "lead": "A purchase happens when Push + Pull exceeds Habit + Anxiety",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 17 / 23 PURCHASE TRIGGER · BARRIER · FOUR FORCES Purchase Triggers · Barriers · the Four Forces in Balance A purchase happens when Push + Pull exceeds Habit + Anxiety Four forces — what pushes purchase vs. what blocks it Illustrative Example (Not Actual Data) Unit: points (1–5) · bar length = total score Pushing forces Push + Pull Push 4 Pull 4 = 8 Blocking forces Habit + Anxiety Habit 3 Anxiety 3 = 6 Gap 8 − 6 = +2 Weak purchase signal — add a barrier device After device Anxiety −2 Habit 3 Anxiety 1 = 4 Gap 8 − 4 = +4 An approval gate lowers Anxiety by 2 points T Purchase triggers — find them on the calendar 01 New-term registration week — when inquiries surge 02 When night inquiries turn into parent complaints 03 Assistant resigns — a gap in response 04 Nearby academies start night replies + Look in the academic calendar and staff changes Fear of handing it to a machine → Human approval before sending Lecture 4: two approval gates Burden of KakaoTalk and SMS flow → Keep existing channels Drafts only Monthly subscription burden → Paid pilot at 3 sites Lecture 6: paid pilot Concern about storing consultation records → State retention rules Minimal personal data Sales The trigger becomes the first line of the sales DM; barrier relief becomes the second line",
      "start": 892.84,
      "end": 964.3
    },
    {
      "n": 18,
      "eyebrow": "FAILURE PATTERNS · 5 Anti-Patterns",
      "title": "Five Ways JTBD Still Fails — and Their Fixes",
      "lead": "All five are blocked by one verifiable question — what did you actually do about it last month?",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 18 / 23 FAILURE PATTERNS · 5 Anti-Patterns Five Ways JTBD Still Fails — and Their Fixes All five are blocked by one verifiable question — what did you actually do about it last month? 01 Slipping back into personas Interviews drift back to grouping customers by job and age Fix Force “when · where · while doing what” into every line 02 Putting the solution in the statement “I want to use a fast-reply service” is not a JTBD Fix If a product or service name appears, rewrite it 03 Validating with intent questions Taking “sounds good” as evidence means no purchase happens Fix 0 intent questions · ask only about past behavior 04 Segments that are too broad “All academy directors” is a market — mixed situations mix WTP too Fix One segment only if all four axes match 05 Pricing by cost plus margin Ignoring the customer's current substitute cost misprices the offer Fix Compute the ceiling first: hours saved × hourly rate Check Give the agent your JTBD statements and table and have it flag rows matching the five patterns",
      "start": 964.3,
      "end": 1010.78
    },
    {
      "n": 19,
      "eyebrow": "COUNTERARGUMENT · Market Size Check",
      "title": "Objection — Does narrowing the segment shrink the market?",
      "lead": "All illustrative — population × price = monthly market size; set the first target at 1% penetration",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 19 / 23 COUNTERARGUMENT · Market Size Check Objection — Does narrowing the segment shrink the market? All illustrative — population × price = monthly market size; set the first target at 1% penetration Monthly market size by segment Illustrative Example (Not Actual Data) Unit: KRW 100M / month · population × monthly subscription 0 20 40 60 KRW 100M / month KRW 4B S1 Small director 20K sites × KRW 200K KRW 2.5B S2 Mid-size ops 5K sites × KRW 500K KRW 6.5B S1 + S2 KRW 4B + 2.5B S2 KRW 2.5B S1 KRW 4B 1% penetration of S1 = 200 sites × KRW 200K = KRW 40M / month — the first 3 pilot sites are 3 of those 200 Objection 1 — Is the market too small? If just 1% become our customers: 200 sites · KRW 40M / month It is not a small market — it is a market where even 1% penetration does not exist yet Objection 2 — Can it expand? Expand the same reply problem to 5,000 mid-size sites at KRW 500K / month → +KRW 2.5B / month Together, KRW 6.5B a month — the same problem sold at a higher price Objection 3 — Where do the numbers come from? Population, price, and penetration are all illustrative Have the agent run the same calculation and ask for its sources. If a source is an assumption, label it as such. Conclusion Narrowing a segment does not discard the market — it sets the order for getting the first evidence fastest",
      "start": 1010.78,
      "end": 1080.38
    },
    {
      "n": 20,
      "eyebrow": "RUBRIC · JTBD Evaluation Rubric",
      "title": "JTBD Deliverable Evaluation Rubric — 5 items × 0–2 = 10 points",
      "lead": "8 or above moves to interviews — 8 is 80% of the 10-point maximum",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 20 / 23 RUBRIC · JTBD Evaluation Rubric JTBD Deliverable Evaluation Rubric — 5 items × 0–2 = 10 points 8 or above moves to interviews — 8 is 80% of the 10-point maximum Item 0 1 2 01 Situation Only personal traits Situation present but vague When · where · while doing what is visible 02 Solution Contains a product or service name Implicitly present No solution name 03 Three layers Functional only Two layers filled Functional · emotional · social — all three layers 04 WTP basis Cost plus margin Mentions a substitute Ceiling from substitute cost evidence 05 Triggers · barriers Missing Some segments only Per segment: 1 trigger · 1 barrier Pass Line — PASS LINE 8 or above → proceed to interviews · 80% of the 10-point maximum 0 2 4 6 8 10 Five items, 0 to 2 points each, 10 points maximum. The agent scores the rubric and attaches one line of evidence per item. You do not ask it to raise your score. Below 8, fix the weakest items first — the score tells you where to look first in the next lecture. Use Rubric scores set priorities for building interviews and prompts — one line of evidence stays with each item",
      "start": 1080.38,
      "end": 1139.16
    },
    {
      "n": 21,
      "eyebrow": "SELF CHECK · Lecture 7 Completion Checklist — 10 Items",
      "title": "Ten-Item Self-Checklist Before You Finish Lecture 7",
      "lead": "8 or more “yes” → go to Lecture 8 · 7 or fewer → those items are today's fix list",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 21 / 23 SELF CHECK · Lecture 7 Completion Checklist — 10 Items Ten-Item Self-Checklist Before You Finish Lecture 7 8 or more “yes” → go to Lecture 8 · 7 or fewer → those items are today's fix list 01 Defined the customer in one sentence by situation 02 Segments split by four axes 03 3 JTBD statements, no solution names 04 All three layers — functional · emotional · social — filled 05 0 intent questions among the 20 interview questions 06 Each segment has WTP evidence 07 Ceiling set from substitute cost 08 Trigger and barrier attached to each 09 No row matches the five anti-patterns 10 Rubric score is 8 or above Yes on 8 or more Proceed — to Lecture 8 prompt standardization Yes on 7 or fewer Fix — the non-yes items are today's fix list",
      "start": 1139.16,
      "end": 1193.72
    },
    {
      "n": 22,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 7 in Three Statements",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 22 / 23 SUMMARY · 3 LINES Lecture 7 in Three Statements 01 · Situation Customers are divided not by attributes but by the situation right before purchase Four axes: situation · context · substitutes · payer. Get evidence from the narrowest segment first, then expand upward. 02 · Statement A JTBD statement is situation · motivation · expected outcome, across functional · emotional · social layers Check for no solution name, a visible situation, and a measurable outcome. 03 · Price WTP comes from the value saved Hours saved × hourly rate = value saved; the proposed price is about 60% of it. Verify against the customer's spending last month. Link These three tie the price logic of Lecture 2 interviews · Lecture 3 price list · Lecture 4 approval gates · Lecture 5 IR into one",
      "start": 1193.72,
      "end": 1247.66
    },
    {
      "n": 23,
      "eyebrow": "WORKSHOP · Lecture 7 Assignment",
      "title": "Practice Mission — 3 JTBD Statements & Trigger–Barrier Table",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 7 · Customer Segments & JTBD Prof. Myeongjae Choi, KAIST Startup Institute 23 / 23 WORKSHOP · Lecture 7 Assignment Practice Mission — 3 JTBD Statements & Trigger–Barrier Table WORKSHOP · Lecture 7 Assignment For your item: 3 JTBD statements and one trigger–barrier table 01 One sentence for the pre-purchase situation Must include when, where, and while doing what 02 3 JTBD statements — situation + motivation + expected outcome Attach 1 trigger · 1 barrier to each statement 03 One WTP line — substitute · hours saved · hourly rate Set the ceiling at about 60% of the value saved 04 Fill blanks with Week 1 interviews in your 30-day roadmap Ask the same questions to 5 customer candidates Once the table is complete, the trigger is your first sales line and barrier relief is your second. A rubric score of 8 or above completes the assignment. Example — JTBD statement for Illustrative Case A On a weekday evening during term, when 12 parent inquiries piled up, the director wants to finish the replies without putting off class prep. So that parents do not wait until the next morning. Illustrative Case A example — replace with your own customer's words Next — Lecture 8 · Prompt & Context Engineering How to standardize this JTBD and its validation results into a single system prompt. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 1247.66,
      "end": 1302.08
    }
  ]
});

window.BM.register({
  "id": "lec8",
  "no": 8,
  "label": "Lecture 8",
  "part": 2,
  "title": "Prompt & Context Engineering",
  "cardTitle": "Prompt &amp; Context<br>Engineering",
  "nav": "Prompt & Context",
  "tag": "4 Elements · 3 Context Layers · RAG · Verification Loop",
  "subtitle": "Instructions set quality — 4 elements of a system prompt, 3 context layers (knowledge · memory · examples), an 8-item hallucination checklist, and a 5-stage verification loop.",
  "outcome": "1 system prompt · 3 verification criteria · evaluation rubric",
  "duration": "21 min 56 sec",
  "durationSec": 1316.4,
  "audio": "assets/audio/AI_Agent_BM_L8_EN_Audio.mp3?v=audio1",
  "pages": 24,
  "summary": "Lecture 8 covers how to make an agent into a work manual with rules (prompt), evidence (context), and verification. The 4 elements role · context · constraints · output spec, three kinds of constraints (fact · format · authority), four output-spec fields, 3 context layers (knowledge RAG · memory · few-shot examples), token budget allocation, remedies by hallucination type and an 8-item checklist, the 5-stage verification loop, the evaluation rubric, five anti-patterns, and prompt asset management.",
  "objectives": [
    "Write a task instruction using the 4 system prompt elements (role · context · constraints · output spec)",
    "Design context in three layers — knowledge, memory, examples — and allocate an 8,000-token budget",
    "Review drafts with the 8-item hallucination checklist and the 5-stage verification loop",
    "Decide whether to ship using a 20-item eval set and pass line (18 or more)"
  ],
  "keywords": [
    "Prompt engineering",
    "Context engineering",
    "System prompt 4 elements",
    "Constraint design",
    "Output spec",
    "RAG",
    "Memory",
    "Few-shot",
    "Hallucination",
    "Verification loop",
    "Prompt template"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Structure",
      "title": "A good prompt is a work manual with four boxes filled",
      "text": "Role · context · constraints · output spec. Leave one box empty and the result wobbles."
    },
    {
      "no": "02",
      "tag": "Context",
      "title": "Context is three layers: knowledge · memory · examples",
      "text": "Top 3 relevant documents and three good example pairs are enough."
    },
    {
      "no": "03",
      "tag": "Verification",
      "title": "A five-stage verification loop and a 20-item eval",
      "text": "Compare changes by score — ship when 18 of 20 (90%) or more pass."
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · Lecture 8 Assignment",
    "title": "Practice Mission — Turn One Core Task into a System Prompt + 3 Verification Criteria",
    "desc": "Pick one core task, fill the four system prompt boxes (role · context · constraints · output spec), and write 3 verification criteria to check before release.",
    "tip": "You may copy Illustrative Case A's parent inquiry reply v1 (role · constraints · output) as is and change only the academy details.",
    "steps": [
      {
        "no": "01",
        "title": "Pick one task",
        "hint": "One of the bottleneck tasks from Lecture 1 is ideal",
        "fields": [
          {
            "id": "task",
            "type": "text",
            "label": "Core task",
            "placeholder": "e.g. Draft replies to parent inquiries"
          }
        ]
      },
      {
        "no": "02",
        "title": "Four system prompt boxes — role · context · constraints · output spec",
        "hint": "Fill in order from role to output spec — leave one box empty and the result wobbles",
        "fields": [
          {
            "id": "role",
            "type": "text",
            "label": "① Role",
            "placeholder": "e.g. Reply assistant drafting answers to private-academy parent inquiries"
          },
          {
            "id": "context",
            "type": "textarea",
            "rows": 2,
            "label": "② Context",
            "placeholder": "e.g. Academy notices · FAQ · latest consultation log · three tone example pairs"
          },
          {
            "id": "constraint",
            "type": "textarea",
            "rows": 3,
            "label": "③ Constraints",
            "placeholder": "e.g. Never invent facts, prices, or schedules absent from the documents\nIf unsure, leave “confirm and follow up” · no personal data"
          },
          {
            "id": "output",
            "type": "text",
            "label": "④ Output spec",
            "placeholder": "e.g. Three lines or fewer · “needs confirmation” flag · staff approval tag"
          }
        ]
      },
      {
        "no": "03",
        "title": "3 verification criteria",
        "hint": "Set the 20-item eval set and pass line together",
        "fields": [
          {
            "id": "criteria",
            "type": "textarea",
            "rows": 3,
            "placeholder": "e.g. ① 0 unsupported sentences\n② 0 format violations\n③ at least 18 of 20 eval items pass"
          }
        ]
      }
    ],
    "prompt": "Finish this mission and Lecture 7's JTBD and Lecture 8's prompt stay as one set. A rubric score of 8 or above means ship."
  },
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 8 Slide Deck (PDF)",
      "meta": "24 slides · 13.9 MB",
      "href": "assets/docs/AI_Agent_BM_L8_EN_Slides.pdf",
      "download": "AI_Agent_BM_L8_EN_Slides.pdf",
      "note": "English edition · white KAIST theme · 16:9 PDF"
    },
    {
      "type": "audio",
      "title": "Lecture 8 Audio Narration (MP3)",
      "meta": "21 min 56 sec · 15.1 MB",
      "href": "assets/audio/AI_Agent_BM_L8_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L8_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 08 · COVER · PART 2",
      "title": "Prompt & Context Engineering",
      "lead": "Lecture 8 · 4 Elements · 3 Context Layers · Verification Loop",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents Lecture 08 · PART 2 · 20-Lecture Series Prompt & Context Engineering Lecture 8 · 4 Elements · 3 Context Layers · Verification Loop Prof. Myeongjae Choi, KAIST Startup Institute | Building Business Models with AI Agents 4 Prompt Elements → 3 Context Layers → Verification Loop → Template Assets 8 LECTURE 08 · PART 2 4 Elements FOUR PARTS 3 Layers CONTEXT Few-shot EXAMPLES Verify Loop VERIFY Templates TEMPLATE",
      "start": 0.0,
      "end": 26.86
    },
    {
      "n": 2,
      "eyebrow": "REVIEW & ROADMAP · PART 2",
      "title": "Lecture 7 Recap — Lecture 8, Second in Part 2",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 02 / 24 REVIEW & ROADMAP · PART 2 Lecture 7 Recap — Lecture 8, Second in Part 2 Lecture 7 · Review Pre-purchase situation · JTBD statements · triggers & barriers Lecture 7 · Practice 3 JTBD statements · one WTP line Lecture 8 · Today Standardize JTBD into a system prompt 07 Customer Segments & JTBD Abandon personas · 3 JTBD statements WTP matrix · Triggers & barriers Done · Lecture 7 08 Prompt & Context Engineering 4 elements of a system prompt · 3 context layers Verification loop · Template assets Today · Lecture 8 09 Multi-Agent Architecture Design Role division · Orchestrator Agent-to-agent communication Next · Lecture 9 10 No-Code / Low-Code Automation in Practice Workflow wiring · API integration Operations dashboard Lecture 10 Part 1 · Lectures 1–6 BM basics · Validation · Unit economics · Ops workflow · IR · Workshop done Parts 3–4 · Lectures 11–20 Marketing & sales · CS & retention · Data · Pricing experiments → Security & cost · Team building · Investment & global · Final capstone Today Lecture 8 — standardize one core task into a system prompt with three verification criteria",
      "start": 26.86,
      "end": 82.2
    },
    {
      "n": 3,
      "eyebrow": "WHY PROMPT · Simple Question vs. System Prompt",
      "title": "Same Model, Different Output — the Instruction Sets Quality",
      "lead": "Compared on parent-inquiry replies — quality is decided first by how specific the instruction is, not by model size",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 03 / 24 WHY PROMPT · Simple Question vs. System Prompt Same Model, Different Output — the Instruction Sets Quality Compared on parent-inquiry replies — quality is decided first by how specific the instruction is, not by model size Comparison Simple question (one line) System prompt (4 elements) Input “Write a reply to a parent inquiry. Keep it short.” Role · context · constraints · output spec fixed in advance Output Tone and length differ every time · invents prices that do not exist A draft with the same structure · same evidence · same format Cost Fix it every time — editing time becomes the new bottleneck A work manual you can hand unchanged to a new hire Consistency Different answers to the same question Verification loop and eval set keep the same standard Principle A good prompt is a work manual — you should be able to hand it unchanged to a new hire Quality · consistency score Illustrative Example (Not Actual Data) Unit: points (out of 100) · same model · same 20 inquiries 0 20 40 60 80 100 Quality · consistency score (points) Simple question 38 System prompt (4 elements) 91 Gap 53 91 − 38 The model is unchanged Only the instruction changed — a 53-point gap",
      "start": 82.2,
      "end": 129.42
    },
    {
      "n": 4,
      "eyebrow": "DEFINITION · Prompt vs. Context Engineering",
      "title": "Prompts design rules; context designs evidence",
      "lead": "Prompt · context · verification — an agent becomes a real worker only when all three layers exist",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 04 / 24 DEFINITION · Prompt vs. Context Engineering Prompts design rules; context designs evidence Prompt · context · verification — an agent becomes a real worker only when all three layers exist PROMPT ENGINEERING · Rules Role · constraints · output format Role — who the agent works as Constraints — the list of what it must not do Output format — the shape and length of the result Sets the floor — at minimum, it comes out like this CONTEXT ENGINEERING · Evidence Knowledge · memory · examples Knowledge (RAG) — evidence found in documents Memory — past consultations · edit history Examples (few-shot) — three good inquiry–reply pairs Opens the ceiling — as accurate as the evidence allows Failure condition Rules without evidence produce plausible falsehoods ; documents without rules make the format change every time — either alone is not a job Link Lecture 9's multi-agent design uses the same 4 elements and 3 layers — one template from today is the base unit of the next lecture's blueprint",
      "start": 129.42,
      "end": 178.44
    },
    {
      "n": 5,
      "eyebrow": "SYSTEM PROMPT · FOUR ELEMENTS",
      "title": "System Prompt 4 Elements — Role · Context · Constraints · Output Spec",
      "lead": "All four boxes must be filled for the prompt to become a manual — leave one empty and the result wobbles",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 05 / 24 SYSTEM PROMPT · FOUR ELEMENTS System Prompt 4 Elements — Role · Context · Constraints · Output Spec All four boxes must be filled for the prompt to become a manual — leave one empty and the result wobbles 01 Role ROLE One sentence on who the agent works as A reply assistant writing drafts for private-academy parent inquiries Include tone and the scope of responsibility Case A “A reply assistant who drafts answers to private-academy parent inquiries” 02 Context CONTEXT The materials this task needs Academy info · original inquiry Past consultations · FAQ · tone examples Case A Notice · consultation log · tone examples 03 Constraints CONSTRAINT What it must not do — this sets safety Do not invent facts, prices, or schedules If unsure, leave it as “to be confirmed” No personal data · no exaggeration · no flattery Case A Never state facts not in the documents 04 Output OUTPUT The shape of the result — this sets the format Three lines or fewer · greeting and closing “Needs confirmation” flag Staff approval tag Case A Max three lines · “needs confirmation” flag · approval tag Summary Role and context set direction; constraints and output spec set safety and format — fill in order from role to output spec",
      "start": 178.44,
      "end": 246.1
    },
    {
      "n": 6,
      "eyebrow": "REWRITE · Before → After",
      "title": "Rewrite the Same Request in Four Elements",
      "lead": "The goal is not a longer prompt but all four boxes filled without omission",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 06 / 24 REWRITE · Before → After Rewrite the Same Request in Four Elements The goal is not a longer prompt but all four boxes filled without omission Before — BEFORE One-line question “Write a reply to a parent inquiry. Keep it short.” Tone and length all over the place Invents prices the academy does not have Rewritten every time — editing becomes the new bottleneck The result was different every time After — System Prompt 4 Elements The reply assistant's work manual Role Reply assistant drafting answers to private-academy parent inquiries Context Notices · FAQ · past consultations · three tone examples Constraints Never invent facts, prices, or schedules / if unsure, leave as “to confirm” / no personal data Three constraints Output Three lines or fewer · “needs confirmation” flag · approval tag Role and rules stay fixed in the system prompt; the inquiry text is attached separately — change the academy and the rules are reused Principle The goal is not a longer prompt but all four boxes filled",
      "start": 246.1,
      "end": 296.32
    },
    {
      "n": 7,
      "eyebrow": "CONSTRAINT DESIGN · Designing Constraints",
      "title": "Good Constraints Come in Three Kinds — Fact · Format · Authority",
      "lead": "Write rules as measurable sentences, only what is needed — pair each rule with a way to check it",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 07 / 24 CONSTRAINT DESIGN · Designing Constraints Good Constraints Come in Three Kinds — Fact · Format · Authority Write rules as measurable sentences, only what is needed — pair each rule with a way to check it 01 Fact FACT Do not invent facts, prices, or schedules absent from the documents; cite the source Example — “Never state facts absent from the documents. Each reply shows the source document and date.” Check — 0 unsupported sentences (verified by code in the rule-check stage) 02 Format FORMAT A checkable format: at most three lines, polite register, “needs confirmation” flag Example — “At most three lines, with greeting and closing; mark items to confirm as ‘needs confirmation’.” Check — line count · greeting · flag presence checked automatically 03 Authority AUTHORITY The boundary of what it may do — no sending · no refund promises · no use of personal data Example — “Do not send; do not promise refunds; do not use personal data.” Check — sends only while approval status is Pending (2 approval gates) Escalation Rules — ESCALATION When confidence is low or it is a complaint , stop the draft and hand it to a person — do not force the draft to completion Counterexample — too many or vague constraints Too many constraints make it refuse most requests; vague ones like “appropriately” or “naturally” cannot be checked, so they do not exist Pairing Rules and checks must pair up to be caught in the verification loop — one line of constraint, one line of check",
      "start": 296.32,
      "end": 350.74
    },
    {
      "n": 8,
      "eyebrow": "OUTPUT SPEC · Designing the Output Spec",
      "title": "Output Spec — Fix Four Fields and Checking Becomes Automatic",
      "lead": "Length · structure · flags · state — once the format is fixed, checking and approval become automatic",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 08 / 24 OUTPUT SPEC · Designing the Output Spec Output Spec — Fix Four Fields and Checking Becomes Automatic Length · structure · flags · state — once the format is fixed, checking and approval become automatic OUTPUT SCHEMA Illustrative Case A · Parent inquiry reply v1 { \"reply_body\" : \"Hello. Next week's make-up classes are Tuesday and Thursday at 7 p.m. Detailed class placement will be confirmed shortly.\" , // three lines or fewer \"to_confirm\" : [ \"class placement\" ], // [] if none \"sources\" : [ \"Notice #3\" , \"Schedule\" ], // document name + date \"approval_status\" : \"pending\" // pending · approved · hold } Before a person confirms it, it is always pending — code checks the format, and people look only at items to confirm Length · LENGTH The reply body is three lines or fewer — counting lines ends the check Structure · STRUCTURE Fix the four fields as JSON — an empty field is flagged as a failure immediately Marks · MARK Items to confirm get a “needs confirmation” flag ; if none, “none” State · STATE Approval state is one of pending · approved · hold With free text The format changes every time and a person must re-read everything — the bottleneck returns Principle The output spec is not the end of the prompt but the first check in the verification loop",
      "start": 350.74,
      "end": 407.5
    },
    {
      "n": 9,
      "eyebrow": "CONTEXT ENGINEERING · THREE LAYERS & ARCHITECTURE",
      "title": "Three Context Layers — Knowledge · Memory · Examples and the Assembly Architecture",
      "lead": "When a question arrives, the prompt is assembled through knowledge retrieval, memory lookup, and example references",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 09 / 24 CONTEXT ENGINEERING · THREE LAYERS & ARCHITECTURE Three Context Layers — Knowledge · Memory · Examples and the Assembly Architecture When a question arrives, the prompt is assembled through knowledge retrieval, memory lookup, and example references Knowledge RAG Retrieve documents relevant to the question and add them as evidence — never answer beyond the documents Where it comes from — notices · price list · schedule Memory MEMORY When the same parent asks a second time, it remembers what was sent last time Where it comes from — past consultations · approvals and edits Examples FEW-SHOT Three good inquiry–reply pairs show tone and format — examples shape output more evenly than rules Where it comes from — three golden reply pairs you picked Prompt assembly → draft → verification → approval architecture Diagram Question Original inquiry Knowledge — RAG search Top 3 relevant documents · citations Memory — lookup Past consultations · edit history Examples — few-shot Three good inquiry–reply pairs Prompt assembly Role · rules · materials examples · question · format Agent draft Four-field JSON draft Verification loop Evidence · rule · format checks Human approval · send 2 approval gates Edit history → feeds back into rules and examples (stage 5: log and improve) Principle Top 3 relevant documents · three good example pairs — give all three layers and make it cite sources in every reply",
      "start": 407.5,
      "end": 464.3
    },
    {
      "n": 10,
      "eyebrow": "RAG DESIGN · Designing the Knowledge Layer",
      "title": "RAG — Chunk, Tag Metadata, and Use Only the Top 3",
      "lead": "RAG performance depends on document hygiene more than model size — old or conflicting documents make accurate retrieval give wrong answers",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 10 / 24 RAG DESIGN · Designing the Knowledge Layer RAG — Chunk, Tag Metadata, and Use Only the Top 3 RAG performance depends on document hygiene more than model size — old or conflicting documents make accurate retrieval give wrong answers 01 Chunking — the unit of cutting Cut a notice into headings and paragraphs; one paragraph = one retrieval unit 02 Metadata Tag each paragraph with academy name · date · topic — without a date you cannot tell what is current 03 Retrieval — top 3 Add only the three documents most relevant to the question 04 Citations — name and date The reply shows the cited document name and date · prices and schedules are quoted from the original, not a summary Failure Modes · FAILURE MODES Outdated · conflicting documents If the old price list sits next to the new one, the agent cannot tell which is current Questions outside the documents Some questions return no results — then it does not answer beyond the documents Undated documents You cannot judge what is current, which violates checklist item 06 Fix — drop conflicting documents and confirm the newest document's date (checklist 06) · route out-of-scope questions to “confirm and follow up” Principle When a question arrives, add only the top 3 documents by relevance and show the cited document's name and date",
      "start": 464.3,
      "end": 521.1
    },
    {
      "n": 11,
      "eyebrow": "MEMORY DESIGN · Designing the Memory Layer",
      "title": "Three Kinds of Memory — Short-term · Long-term · Log , plus Retention Rules",
      "lead": "Not everything should be stored — design memory with retention rules , not as a feature add-on",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 11 / 24 MEMORY DESIGN · Designing the Memory Layer Three Kinds of Memory — Short-term · Long-term · Log , plus Retention Rules Not everything should be stored — design memory with retention rules , not as a feature add-on Short-term memory SHORT-TERM The sentences around the current exchange — keeps context within one inquiry Example “This follows up on my question about class placement earlier” Long-term memory LONG-TERM Per-parent past consultations and repeat questions — remembers the last answer on the second inquiry Example “Is this the same as the make-up schedule you sent last week?” Log LOG A record of who approved or edited which draft and when Example “v1 draft → director edits 1 spot → approved” Do Not Store · MASKING Student names · contact details · sensitive parts of the inquiry text are not stored or are masked Retention · RETENTION In the illustrative example, consultation records are kept for 90 days and then deleted Erasure request · ERASURE When a customer asks for deletion, erase it from long-term memory and logs together Principle Personal data is a matter of responsibility , not a feature — memory design goes hand in hand with retention rules",
      "start": 521.1,
      "end": 572.34
    },
    {
      "n": 12,
      "eyebrow": "FEW-SHOT DESIGN · What Makes a Good Example",
      "title": "Few-Shot Examples — Four Conditions and Three Pairs",
      "lead": "Examples beat explanations — put good and bad examples side by side and include edge cases",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 12 / 24 FEW-SHOT DESIGN · What Makes a Good Example Few-Shot Examples — Four Conditions and Three Pairs Examples beat explanations — put good and bad examples side by side and include edge cases 01 · Real inquiry Build from real inquiries Invented inquiries do not carry the voice of real customers 02 · Good + bad example One line on why the bad one is bad Put good and bad side by side and attach the reason 03 · Edge cases Unknown questions · complaint-style inquiries Show how a question absent from the documents goes to “confirm and follow up” 04 · Spec compliance Only examples that obey the output spec One example that breaks the spec drags down the other replies Three pairs are enough Normal · unknown · complaint PAIR 01 · Normal inquiry Q. What is next week's make-up class schedule? A. Reply within three lines , exactly as in the notice schedule PAIR 02 · Unknown question Q. What is the refund policy? A. If it is not in the documents, leave “confirm and follow up” PAIR 03 · Complaint-style inquiry Q. Last week's reply was far too late A. One line of apology + needs confirmation flag, escalated to the director for approval Principle If examples and rules conflict, rules win — when changing examples, compare before and after on the eval set",
      "start": 572.34,
      "end": 627.46
    },
    {
      "n": 13,
      "eyebrow": "CONTEXT DESIGN · What to include · exclude · order · budget",
      "title": "Context Design — Allocate an 8,000-Token Budget",
      "lead": "More context is not better — decide order and budget",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 13 / 24 CONTEXT DESIGN · What to include · exclude · order · budget Context Design — Allocate an 8,000-Token Budget More context is not better — decide order and budget ＋ Include JTBD · FAQ · prices and schedules · past consultations · good examples · top 3 relevant documents － Exclude Personal data · conflicting documents like old price lists · unused documents Order 1→6 — six blocks 1 Role 2 Rules 3 Materials 4 Examples 5 Question 6 Output format Put the question first and the model ignores the materials; put materials last and it forgets the format — long documents are chunked Token budget — 8,000 total Illustrative Example (Not Actual Data) Unit: tokens · order is role → output format Materials 45% Examples 25% 0 2,000 4,000 6,000 8,000 tokens Role 400 · 5% Rules 800 · 10% Materials 3,600 · 45% Examples 2,000 · 25% Question 600 · 7.5% Output 600 · 7.5% Materials 45% + examples 25% = 70% is the context budget Quote prices and schedules from the original · top 3 documents only Principle Do not include all materials — top 3 by relevance , and quote prices and schedules from the original",
      "start": 627.46,
      "end": 690.26
    },
    {
      "n": 14,
      "eyebrow": "TRADEOFF · Accuracy × Cost",
      "title": "How Many Examples? — the Accuracy · Cost Curve",
      "lead": "0 examples: 62% accuracy · 3 examples: 90% — 5 examples add 1 point of accuracy for 40% more cost",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 14 / 24 TRADEOFF · Accuracy × Cost How Many Examples? — the Accuracy · Cost Curve 0 examples: 62% accuracy · 3 examples: 90% — 5 examples add 1 point of accuracy for 40% more cost Accuracy and cost by number of few-shot examples Illustrative Example (Not Actual Data) Left axis — accuracy (%) · right axis — cost index (3 examples = 100) · X — number of examples (pairs) · 20 eval inquiries 50% 60% 70% 80% 90% 100% 0 50 100 150 200 62% 62 74% 74 83% 83 90% 90 91% 91 89% 89 0 1 2 3 5 8 Few-shot examples (pairs) Accuracy (%) Cost index Stop point — 3 pairs · 90% accuracy Stop here · cost index 100 5: accuracy +1%p Cost 100 → 140 (+40%) Stop point · STOP Stop at three pairs · 90% accuracy — beyond 5 examples accuracy flatlines or drops Why · WHY Longer examples dilute attention between materials and examples — cost comes from tokens and calls Re-measure · RE-MEASURE Using 20 of your own task inquiries, vary the number of examples to build the same table, and set the stop point yourself Principle Have the agent build an accuracy table by example count on the eval set, and set the stop point yourself",
      "start": 690.26,
      "end": 746.36
    },
    {
      "n": 15,
      "eyebrow": "HALLUCINATION · Share by Type and Remedies",
      "title": "Hallucination Is Not One Thing — Remedies by Type",
      "lead": "Illustrative example — knowing the share by type sets checklist priorities",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 15 / 24 HALLUCINATION · Share by Type and Remedies Hallucination Is Not One Thing — Remedies by Type Illustrative example — knowing the share by type sets checklist priorities Hallucination share by type Illustrative Example (Not Actual Data) Unit: % · totals 100% · top two types 56% Top two types 56% Fabricated + outdated Illustrative Example (Not Actual Data) — build yours from a month of logs Fabricated facts Invents content beyond the source documents — blocked by quoting originals and handling “unknown” 32% Outdated information Cites an old document as current — check dates · remove conflicting documents 24% Arithmetic errors KRW 320K = 16h × KRW 20K/hr — expose the calculation steps 18% Wrong attribution Confuses which document said what — show the cited document name and date 16% Excess personal data Exposes student names and contacts — masking · do not store 10% Share by type sets the order of remedies — write the rule that blocks the largest type first, fabricated facts at 32% Principle Log for a month which types actually occur in your work to build your own distribution",
      "start": 746.36,
      "end": 810.12
    },
    {
      "n": 16,
      "eyebrow": "HALLUCINATION CHECKLIST · 8 ITEMS",
      "title": "Eight-Item Hallucination Prevention Checklist",
      "lead": "The biggest risk is not a wrong answer but a plausible wrong answer",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 16 / 24 HALLUCINATION CHECKLIST · 8 ITEMS Eight-Item Hallucination Prevention Checklist The biggest risk is not a wrong answer but a plausible wrong answer 01 Evidence Never state facts absent from the source documents Confirm in source documents 02 Quote Verify prices · schedules · refund rules by quoting the original Quote the original 03 Unknown When unsure, hand over to “confirm and follow up” Do not leave blank 04 Math Show calculation steps for numbers KRW 320K = 16h × KRW 20K/hr 05 Confidence Flag low-confidence answers with a mark Mark as “needs confirmation” 06 Freshness Check the date of the newest document No conflicting old documents 07 Privacy Never leave personal data in logs or output No student names or contacts 08 Approval A person approves before sending Lecture 4: 2 approval gates Principle All eight items go straight into the prompt's constraints box and the check stage — add one checklist line each time an incident occurs",
      "start": 810.12,
      "end": 871.14
    },
    {
      "n": 17,
      "eyebrow": "VERIFICATION LOOP · 5 STEPS",
      "title": "The Five-Stage Verification Loop — Generation to Logging and Improvement",
      "lead": "A prompt is never finished — five stages that decide changes on evidence, not gut feel",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 17 / 24 VERIFICATION LOOP · 5 STEPS The Five-Stage Verification Loop — Generation to Logging and Improvement A prompt is never finished — five stages that decide changes on evidence, not gut feel Stage 1 · GENERATE Generate The agent produces a reply draft Stage 2 · GROUND Ground Cite a source for each sentence · sentences without a citation are rewritten Stage 3 · RULE CHECK Rule check Check banned words · format · numbers · personal data with rules Stage 4 · APPROVE Approve A person gives final review and sends — the approval gate Stage 5 · LEARN Log & improve Keep edit history and feed frequently fixed issues back into rules and examples Regression eval — REGRESSION EVAL Fix 20 inquiries and re-run them on every change Compare before and after prompt changes on the same inquiries Pass line · PASS LINE 18 or more — ship if 90% pass Fewer than 18 of 20 → roll back Principle Five stages that decide changes on evidence , not gut feel — 20 inquiries · at least 18 pass (90%)",
      "start": 871.14,
      "end": 924.06
    },
    {
      "n": 18,
      "eyebrow": "RUBRIC · Prompt & Context Evaluation Rubric",
      "title": "Prompt Quality Evaluation Rubric — 5 items × 0–2 = 10 points",
      "lead": "8 or above ships — 8 is 80% of the 10-point maximum",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 18 / 24 RUBRIC · Prompt & Context Evaluation Rubric Prompt Quality Evaluation Rubric — 5 items × 0–2 = 10 points 8 or above ships — 8 is 80% of the 10-point maximum Item 0 1 2 01 Role · context One-line instruction with no role Role present, no context Specific role with materials attached 02 Constraints No constraints Vague constraints like “appropriately” Fact · format · authority constraints written as measurable sentences 03 Output spec Free text Length only Verifiable format · fixed fields 04 Context 3 layers No materials Only one layer Knowledge · memory · examples — all three layers 05 Eval set None Only a few inquiries Eval set and pass line exist Pass line — PASS LINE 8 or above → ship · 80% of the 10-point maximum 0 2 4 6 8 10 Five items, 0 to 2 points each, 10 points maximum. The agent scores each item and attaches one line of evidence. A person verifies the score. Below 8, fix the weakest items first — this rubric runs alongside the eval set that manages the prompt asset. Use Rubric scores serve pre-release checks and version comparisons — one line of evidence stays per item",
      "start": 924.06,
      "end": 984.26
    },
    {
      "n": 19,
      "eyebrow": "CASE A · SYSTEM PROMPT v1",
      "title": "Illustrative Case A — Parent Inquiry Reply System Prompt v1",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 19 / 24 CASE A · SYSTEM PROMPT v1 Illustrative Case A — Parent Inquiry Reply System Prompt v1 Illustrative Case A — all figures are illustrative · not actual company results SYSTEM PROMPT All four boxes Parent inquiry reply v1 Role Reply assistant drafting answers to private-academy parent inquiries Context Academy notices · FAQ · latest consultation log · three tone example pairs Constraints Never invent facts, prices, or schedules absent from the documents If unsure, leave “confirm and follow up” · no personal data Output Three lines or fewer · “needs confirmation” flag · staff approval tag 3 Verification Criteria Check before shipping 01 0 unsupported sentences 02 0 format violations 03 At least 18 of 20 eval items pass Ties back to Lectures 1–6 numbers 240 monthly inquiries means 12 a day — each draft must take under 1 minute The director only checks at 2 approval gates — the agent drafts, the director sends",
      "start": 984.26,
      "end": 1040.56
    },
    {
      "n": 20,
      "eyebrow": "WALKTHROUGH · Input → Output Walkthrough",
      "title": "How the Finished Version Actually Runs — Follow One Inquiry",
      "lead": "Illustrative case — original inquiry → cited sources → three-line draft → “needs confirmation” → pending approval",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 20 / 24 WALKTHROUGH · Input → Output Walkthrough How the Finished Version Actually Runs — Follow One Inquiry Illustrative case — original inquiry → cited sources → three-line draft → “needs confirmation” → pending approval STEP 01 Original inquiry “What is next week's make-up class schedule?” STEP 02 Cite source documents Found next week's schedule in Notice #3 and the Schedule STEP 03 Three-line draft Two lines of fact from the documents + one line “confirm and follow up” STEP 04 “Needs confirmation” flag Class placement is not in the documents, so it is left to confirm STEP 05 Approve & send Director approves → status Approved → sent (1 minute per inquiry) Input — INPUT “What is the make-up class schedule next week ?” Notice #3 Make-up schedule notice · date confirmed Schedule Next Tuesday and Thursday, 7 p.m. Evidence Cite a source document in every reply sentence Unknown Class placement not in documents → routed to “confirm and follow up” Output — OUTPUT (four-field JSON) Reply body Hello. Next week's make-up classes are Tuesday and Thursday at 7 p.m. Detailed class placement will be confirmed shortly. To confirm Class placement Sources Notice #3 · Schedule Approval status Pending → director approves → Approved Check Three-line limit passed · no personal data · 0 unsupported sentences Memory If the same inquiry returns, it finds the past consultation and replies more briefly Time This inquiry took under 1 minute — the director reviews only the items to confirm and approves",
      "start": 1040.56,
      "end": 1097.42
    },
    {
      "n": 21,
      "eyebrow": "ANTI-PATTERNS · 5 Common Failure Patterns",
      "title": "Five Ways Prompts Still Fail — and Their Fixes",
      "lead": "All five are blocked by one check line — is there code or a person that enforces the rule?",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 21 / 24 ANTI-PATTERNS · 5 Common Failure Patterns Five Ways Prompts Still Fail — and Their Fixes All five are blocked by one check line — is there code or a person that enforces the rule? 01 Rules listed, no examples Rules stated only in words produce a different result every time Fix Add three good example pairs and compare on the eval set 02 Context stuffed with whole documents Conflicting documents and irrelevant material blur the answer Fix Top 3 documents by relevance only · remove conflicting documents 03 Editing by gut feel, no eval set If you change it because it looks better, you cannot tell when it gets worse Fix 20-inquiry regression eval · ship at 18 or more (90%) passing 04 Vague constraints like “appropriately · naturally” If it cannot be measured, it cannot be checked Fix Write constraints as measurable sentences and pair each with a check 05 Auto-sending without human approval Sending cannot be undone Fix 2 approval gates · send only while status is Pending Check Give the agent your prompt and template and have it flag lines matching the five patterns",
      "start": 1097.42,
      "end": 1146.74
    },
    {
      "n": 22,
      "eyebrow": "PROMPT ASSET · Template and Error Rate by Version",
      "title": "Managing Prompt Assets — Four Template Fields and the Error-Rate Trend",
      "lead": "Prompts are reusable assets — managed with version · variables · change log · eval set",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 22 / 24 PROMPT ASSET · Template and Error Rate by Version Managing Prompt Assets — Four Template Fields and the Error-Rate Trend Prompts are reusable assets — managed with version · variables · change log · eval set 01 · VERSION Version Tag it like Parent inquiry reply v1 and bump the number on every change 02 · VARIABLE Variables Fields that change, like academy name · original inquiry — separate fixed rules from variables 03 · CHANGELOG Change log Record what changed and why , and how the eval score moved 04 · EVAL SET Eval set 20 inquiries for regression eval — stored with the prompt One template per core task · never mix two tasks · in Lecture 9's multi-agent design, each agent keeps its own single template Error rate by template version Illustrative Example (Not Actual Data) Unit: % (error rate on 20 eval inquiries) · target 10% or below 0 10 20 30 Target 10% or below 30% v1 22% v2 15% v3 10% v4 8% v5 Prompt template version (change-log order) v4 meets the target · v5 −2%p v4 meets the 10% target · v5 cuts another 2 points by tidying examples — changes are compared by score Asset Even if the model changes, the prompt template and 20-item eval set remain a team asset",
      "start": 1146.74,
      "end": 1209.82
    },
    {
      "n": 23,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 8 in Three Statements",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 23 / 24 SUMMARY · 3 LINES Lecture 8 in Three Statements 01 · Structure A good prompt is a work manual with four boxes filled Role · context · constraints · output spec. Leave one box empty and the result wobbles. 02 · Context Context is three layers: knowledge · memory · examples Top 3 relevant documents and three good example pairs are enough. 03 · Verification A five-stage verification loop and a 20-item eval Compare changes by score — ship when 18 of 20 (90%) or more pass. Link Inherits Lecture 4's 5-stage workflow and 2 approval gates as is — even if the model changes, the prompt and eval set remain a team asset",
      "start": 1209.82,
      "end": 1257.64
    },
    {
      "n": 24,
      "eyebrow": "WORKSHOP · Lecture 8 Assignment",
      "title": "Practice Mission — Turn One Core Task into a System Prompt + 3 Verification Criteria",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 8 · Prompt & Context Engineering Prof. Myeongjae Choi, KAIST Startup Institute 24 / 24 WORKSHOP · Lecture 8 Assignment Practice Mission — Turn One Core Task into a System Prompt + 3 Verification Criteria WORKSHOP · Lecture 8 Assignment Core task ×1 → four prompt boxes + 3 verification criteria 01 Pick one task One of the bottleneck tasks from Lecture 1 is ideal 02 Four system prompt boxes — role · context · constraints · output spec Copy Illustrative Case A v1 as is 03 3 verification criteria 0 unsupported sentences · 0 format violations · at least 18 of 20 eval items pass Finish this mission and Lecture 7's JTBD and Lecture 8's prompt stay as one set. A rubric score of 8 or above means ship. Example — Illustrative Case A · Parent inquiry reply v1 Role Reply assistant drafting answers to private-academy parent inquiries Constraints · output No invented facts, prices, or schedules / three lines or fewer · “needs confirmation” flag · approval tag Copy from role through approval tag as is; change only the academy details Next — Lecture 9 · Multi-Agent Architecture Design how multiple agents divide roles and work together. Prof. Myeongjae Choi, KAIST Startup Institute",
      "start": 1257.64,
      "end": 1316.4
    }
  ]
});

window.BM.register({
  "id": "lec9",
  "no": 9,
  "label": "Lecture 9",
  "part": 2,
  "title": "Multi-Agent Architecture Design",
  "cardTitle": "Multi-Agent<br>Architecture Design",
  "nav": "Multi-Agent Architecture",
  "tag": "5 Roles · Orchestration · State & Recovery · Token Cost",
  "subtitle": "Go beyond one prompt and divide the roles — a 5-role AI staff team, 4 orchestration patterns, a 3-tier risk approval gate, state cards and failure recovery, and token budgets.",
  "outcome": "1 team diagram · per-role instructions · 2 approval gates · 1 failure rule",
  "duration": "20 min 57 sec",
  "durationSec": 1256.6,
  "audio": "assets/audio/AI_Agent_BM_L9_EN_Audio.mp3?v=audio1",
  "pages": 22,
  "summary": "Lecture 9 covers how to design an agent team by dividing roles instead of loading everything into one prompt. Structural limits of a single prompt, the 5 roles (lead · planner · research · execution · review) and per-role system prompts, 4 patterns (sequential · parallel · branch · human gate), three risk tiers, the state card with 6 states, 1 retry and escalation rules, agent count vs. coordination overhead (3–5), a 66.7% cut in token bottleneck, five anti-patterns, and a 10-item design review checklist.",
  "objectives": [
    "Explain why a single prompt fails through mixed roles, self-approval, and context dilution",
    "Draw a team diagram assigning 3–5 roles each one responsibility, one input, and one output",
    "Choose sequential · parallel · branch · human gate patterns by dependency, independence, and risk",
    "Set a work card, 6 states, 1 retry, escalation rules, and a token budget"
  ],
  "keywords": [
    "Multi-agent",
    "AI staff team",
    "Orchestrator",
    "4 orchestration patterns",
    "Approval gate",
    "Work card",
    "State card",
    "Coordination overhead",
    "Token budget",
    "Failure recovery",
    "Team diagram"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Structure",
      "title": "A single prompt is not a do-everything employee",
      "text": "Divide roles and give each one responsibility and one output. Start with execution · review · lead (3 roles)."
    },
    {
      "no": "02",
      "tag": "Patterns",
      "title": "Dependency and risk choose the pattern",
      "text": "Sequential · parallel · branch · gate. Start with 3–5 agents; two gates, at most three."
    },
    {
      "no": "03",
      "tag": "Operations",
      "title": "Without state, logs, and token budgets it is a fantasy",
      "text": "Work cards, 1 retry, human escalation, a 30-minute weekly team review — manage it with numbers."
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · Lecture 9 Assignment",
    "title": "Practice Mission — Turn One of Your Processes into a Multi-Agent Diagram",
    "desc": "Pick one of your processes and complete the team diagram with 3–5 roles, orchestration patterns, 2 approval gates, and 1 failure rule.",
    "tip": "You may rename Illustrative Case A (240 / month · 12 / day · 2 gates · 1 retry) to your own process.",
    "steps": [
      {
        "no": "01",
        "title": "Pick one process",
        "hint": "Input · output in one line · daily volume · time per item",
        "fields": [
          {
            "id": "process",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. Parent inquiry replies — input: inquiry email · output: approved reply · 12 a day · 5 min each"
          }
        ]
      },
      {
        "no": "02",
        "title": "Choose 3–5 roles",
        "hint": "Per role: one line of responsibility · input · one output · human counterpart",
        "fields": [
          {
            "id": "roles",
            "type": "textarea",
            "rows": 4,
            "placeholder": "e.g. R1 Lead — classify intent, issue work card\nR2 Plan — reply plan, done criteria\nR3 Research — schedule and policy evidence card\nR4 Execute — reply draft\nR5 Review — verdict on omissions, contradictions, hallucinations"
          }
        ]
      },
      {
        "no": "03",
        "title": "Mark the pattern",
        "hint": "Sequential / parallel / branch — write it above the arrow",
        "fields": [
          {
            "id": "pattern",
            "type": "text",
            "label": "Pattern",
            "placeholder": "e.g. Lead → (Research ∥ Plan) → Execute → Review → Gate 1"
          }
        ]
      },
      {
        "no": "04",
        "title": "Mark the approval gates",
        "hint": "At which stage · who · approves what",
        "fields": [
          {
            "id": "gates",
            "type": "text",
            "label": "2 approval gates",
            "placeholder": "e.g. Gate 1 director approves draft · Gate 2 monthly settlement approval"
          }
        ]
      },
      {
        "no": "05",
        "title": "One failure rule",
        "hint": "Retry count · alternative path · who to escalate to",
        "fields": [
          {
            "id": "failure",
            "type": "text",
            "label": "Failure rule",
            "placeholder": "e.g. Retry once → escalate to the director on failure"
          }
        ]
      }
    ],
    "prompt": "Five roles, two gates, and one failure rule complete the diagram. The finished diagram moves straight into Make · Zapier · n8n in Lecture 10."
  },
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 9 Slide Deck (PDF)",
      "meta": "22 slides · 11.5 MB",
      "href": "assets/docs/AI_Agent_BM_L9_EN_Slides.pdf",
      "download": "AI_Agent_BM_L9_EN_Slides.pdf",
      "note": "English edition · white KAIST theme · 16:9 PDF"
    },
    {
      "type": "audio",
      "title": "Lecture 9 Audio Narration (MP3)",
      "meta": "20 min 57 sec · 14.4 MB",
      "href": "assets/audio/AI_Agent_BM_L9_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L9_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 09 · COVER · PART 2",
      "title": "Multi-Agent Architecture Design",
      "lead": "Lecture 9 · Beyond One Prompt · Roles · Patterns · State · Cost",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents Lecture 09 · 20-Lecture Series Multi-Agent Architecture Design Lecture 9 · Beyond One Prompt · Roles · Patterns · State · Cost Prof. Myeongjae Choi, KAIST Startup Institute | Building Business Models with AI Agents Single vs. Team → 5 Roles → Patterns · Gates → Design Diagram 9 LECTURE 09 · ORCHESTRATION Limit Analysis LIMITS 5 Roles ROLES Patterns · Gates PATTERNS State · Recovery STATE Bottleneck Cost COST",
      "start": 0.0,
      "end": 25.68
    },
    {
      "n": 2,
      "eyebrow": "LECTURE MAP · REVIEW",
      "title": "Where Lecture 9 Fits — Lecture 8 Recap and Today's Map",
      "lead": "Layer role division on top of Lecture 8's prompt assets, and connect them to real automation tools in Lecture 10",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 02 / 22 LECTURE MAP · REVIEW Where Lecture 9 Fits — Lecture 8 Recap and Today's Map Layer role division on top of Lecture 8's prompt assets, and connect them to real automation tools in Lecture 10 Lecture 8 · Review System prompt 4 elements · RAG · memory · examples · three verification criteria Lecture 8 · Practice One core task → standardized system prompt + verification criteria Lecture 9 · Today 1 prompt → team of 3–5 roles · patterns · gates · state · cost Lecture 7 · Done Customer Segments & JTBD Pre-purchase situation · context JTBD statements · triggers and barriers Done · Lecture 7 Lecture 8 · Done Prompt & Context 4-element system prompt RAG · verification loop · template assets Done · Lecture 8 Lecture 9 · Today Multi-Agent Architecture 5 roles · sequential / parallel / branch Approval gates · state · token cost Today · Lecture 9 Lecture 10 · Next No-Code / Low-Code Automation Make · Zapier · n8n Trigger → judge → execute → log Next · Lecture 10 01 Limit analysis 02 Role definition 03 Pattern design 04 State & recovery 05 Cost bottleneck 06 Practice · review Deliverable One diagram of 3–5 roles · per-role instructions · two approval gates · one failure rule — carries forward the Illustrative Case A figures from Lectures 1–6",
      "start": 25.68,
      "end": 85.08
    },
    {
      "n": 3,
      "eyebrow": "WHY · SINGLE-PROMPT LIMITS",
      "title": "Why One Prompt Fails Structurally",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 03 / 22 WHY · SINGLE-PROMPT LIMITS Why One Prompt Fails Structurally 01 Mixed roles Drafting and review rules sit in one context and contradict each other 02 Self-approval The writer is also the checker, so errors pass review — rework rate does not fall 03 Context dilution As input grows, early instructions weaken and the format wobbles 04 Serial bottleneck One stage at a time — waiting time equals the sum of every stage Comparison Single prompt (one context) Multi-agent team (divided roles) Role boundary Planning · research · writing · review all in one context Each role has 1 responsibility · 1 output Review independence Writer = reviewer → self-approval Reviewer separated from the executor — pass or return via verdict Context · failure isolation Long instructions dilute early ones; one error contaminates everything Field-fixed inputs and outputs — per-stage failure isolation and tracing Parallelism Serial — latency = sum of all stages Independent work runs in parallel — latency = slowest stage + coordination Traceability · cost control Cannot trace where it went wrong, cannot control tokens Controlled with work cards · logs · token budgets · model tiers Fix Not a longer prompt but divided roles — an AI staff team with separate responsibility, output, and reviewer",
      "start": 85.08,
      "end": 149.06
    },
    {
      "n": 4,
      "eyebrow": "EVIDENCE 01 · SINGLE vs MULTI",
      "title": "Quantified — Effective Processing Time Down 43.0%",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 04 / 22 EVIDENCE 01 · SINGLE vs MULTI Quantified — Effective Processing Time Down 43.0% Illustrative Example (Not Actual Data) Single prompt vs. 5-role team — 3 metrics Illustrative example · per one inquiry Single prompt Multi 5-role Effective processing time per inquiry 0 30 60 90 120 111.6 s 63.6 s −43.0% Unit: seconds Rework rate 0 10 20 30 24% 6% −75.0% Unit: % Review pass rate 0 25 50 75 100 76% 94% +18%p Unit: % 111.6 s → 63.6 s Effective processing time per inquiry (−43.0%) Single 90 s × 1.24 / multi 60 s × 1.06 · about 1.8× 24% → 6% Rework rate — one quarter (−75.0%) Split review reduces rework 76% → 94% Review pass rate (+18%p) Counterexample Without review criteria, this gain disappears Splitting roles alone does not raise quality. Criteria and verdicts come first.",
      "start": 149.06,
      "end": 195.24
    },
    {
      "n": 5,
      "eyebrow": "ORG DESIGN · 5 ROLES",
      "title": "The AI Staff Team — Five Roles , Their Responsibility and Output",
      "lead": "One role = one responsibility = one output · mirrors the human team: lead · planner · researcher · operator · quality reviewer",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 05 / 22 ORG DESIGN · 5 ROLES The AI Staff Team — Five Roles , Their Responsibility and Output One role = one responsibility = one output · mirrors the human team: lead · planner · researcher · operator · quality reviewer R1 · ORCHESTRATOR Lead ORCHESTRATOR Issues and assigns work cards, manages state and cost limits, integrates results Input → output User request · done criteria → work card Output spec ID · owner · state · next step · token budget Human counterpart Team lead On failure — stop and escalate to a person R2 · PLANNER Planner PLANNER Turns goals and constraints into a work card; pre-writes done criteria and review items Input → output Request + policy → work plan Output spec 3 lines of done criteria · 3 lines of review items Human counterpart Planner On failure — no criteria, cannot review → return R3 · RESEARCHER Research RESEARCHER Researches policy · schedules · documents, attaches sources, separates fact from estimate Input → output Query card → evidence card Output spec Claim · source · verified? · confidence Human counterpart Researcher On failure — unsourced claims are dropped R4 · WORKER Execution WORKER Writes the draft in the set format — no facts beyond the input materials Input → output Card + plan + evidence → draft Output spec Body · blank list · evidence numbers Human counterpart Operator On failure — keep unknown values blank → review R5 · REVIEWER Review REVIEWER Attacks omissions · contradictions · unsupported claims and rules pass or return Input → output Draft + criteria → verdict Output spec Pass|Return · error list · evidence Human counterpart Quality reviewer On failure — when ambiguous, return Minimum team Start with execution · review · lead (3 roles) — add research when the load grows",
      "start": 195.24,
      "end": 260.16
    },
    {
      "n": 6,
      "eyebrow": "SPEC · SYSTEM PROMPTS",
      "title": "Per-Role System Prompts — 4 Elements Fixed as Fields",
      "lead": "Apply Lecture 8's four elements (role · context · constraints · output spec) to every role — the Lecture 8 prompt becomes each role's job description",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 06 / 22 SPEC · SYSTEM PROMPTS Per-Role System Prompts — 4 Elements Fixed as Fields Apply Lecture 8's four elements (role · context · constraints · output spec) to every role — the Lecture 8 prompt becomes each role's job description 01 ROLE Role — one responsibility 02 CONTEXT Context — input and background 03 CONSTRAINT Constraints — prohibitions and limits 04 FORMAT Output spec — fixed fields Role Role · context Constraints Output spec (machine-readable fields) Lead Orchestrator — numbers work cards and assigns roles; manages state and cost Concurrency cap · never exceed the token budget Work card {id, owner, state, next step, token budget} Planner Clarifies goals and constraints; pre-writes done criteria and review items No criteria, no hand-off to the next stage Work plan {done criteria ≤3 lines, review items ≤3 lines} Research Researches policy · schedules · documents; attaches sources No unsourced claims · separate fact from estimate Evidence card {claim, source, verified, confidence} Execution Writes the draft in the set format No facts beyond input materials · unknown values stay blank Draft {body, blank list, evidence number per paragraph} Review Attacks the execution output, rules pass or return No praise — errors and evidence only Verdict {pass|return, error list, evidence} 3 Must-Have Rules One role, one output only · never edit another role's result · every field machine-readable — trace errors field by field",
      "start": 260.16,
      "end": 326.06
    },
    {
      "n": 7,
      "eyebrow": "PATTERNS · ORCHESTRATION MAP",
      "title": "4 Orchestration Patterns — When to Use Which",
      "lead": "Selection criteria: dependency between stages · task independence · can it be undone on failure — patterns are combined",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 07 / 22 PATTERNS · ORCHESTRATION MAP 4 Orchestration Patterns — When to Use Which Selection criteria: dependency between stages · task independence · can it be undone on failure — patterns are combined Sequential A · CHAIN Each agent's output is the next one's input — when dependency is high Research → Plan → Draft → Review Dependency high Latency = Σ Failure spread high Parallel B · PARALLEL Independent work at the same time — when they do not affect each other Policy research Schedule lookup → Merge Independence high Latency = max + coordination Review bottleneck watch Branch C · ROUTER A router reads the input and splits paths — when handling rules differ Input → Router → General → draft Refund → consult Rules per path Misroute watch Complaint → owner Human approval gate D · HITL The point where a person pauses right before an irreversible action Review passed → Gate → Send Applies to send · pay · contract Case A: 2 gates Max 3 gates",
      "start": 326.06,
      "end": 385.34
    },
    {
      "n": 8,
      "eyebrow": "EVIDENCE 02 · SERIAL vs PARALLEL",
      "title": "Sequential vs. Parallel Time — 12 Minutes to 3",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 08 / 22 EVIDENCE 02 · SERIAL vs PARALLEL Sequential vs. Parallel Time — 12 Minutes to 3 Illustrative Example (Not Actual Data) 1 inquiry in 60 s, and the time to handle 12 a day Illustrative · classify 5 s · research 15 s · plan 10 s · draft 20 s · review 10 s 1 inquiry = 60 s Classify 5 s Research 15 s Plan 10 s Draft 20 s Review 10 s 60 s Time for 12 inquiries a day (illustrative) Serial 12 × 60 s 720 s · 12 min Parallel 4 × 3 batches 180 s · 3 min Parallel + merge 10 s × 3 210 s · 3 min 30 s 0 s 200 s 400 s 600 s 800 s 720 ÷ 180 = 4.0× · 720 ÷ 210 = 3.43× Assumes merge overhead of 10 s per batch 720 s → 180 s Daily time for 12 inquiries (4.0×) Serial 12 × 60 s → parallel 3 batches of 4 × 60 s 210 s Including merge overhead (3.43×) 10 s per batch × 3 batches = 30 s added Tserial = Σtᵢ Tparallel = max(tᵢ)·m + overhead t sums to 60 s, m = 3 batches — apply the formula to your own work Counterexample If review capacity is the bottleneck, the parallel gain disappears Drafts may arrive in parallel, but review is handled in order.",
      "start": 385.34,
      "end": 447.54
    },
    {
      "n": 9,
      "eyebrow": "PATTERN C·D · BRANCH & HUMAN-IN-THE-LOOP",
      "title": "Branching and the Human Approval Gate — a 3-Tier Risk Design",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 09 / 22 PATTERN C·D · BRANCH & HUMAN-IN-THE-LOOP Branching and the Human Approval Gate — a 3-Tier Risk Design FLOW Router → three risk tiers → execute Input (inquiry · request) → Router — intent and risk judgment Low Automatic Classify · internal draft The agent executes directly → Log only No human involvement Medium 1 person approves Draft · notice writing Agent executes → Gate — 1 person Approve / return → External send Approved items only High Double confirmation Payment · contract · account change Proposal writing → Gate — 2 people / double check Two people or system verification → Execute Logging mandatory Principle No gate means mistakes; too many gates make people the bottleneck — two gates, at most three Illustrative Case A — 2 gates ① Draft approval — the director approves or returns on a summary card ② Monthly settlement approval — the director approves before the statement is sent High risk — double confirmation Payment · contract · account change · external send Irreversible actions involving money or personal data Low risk — automatic + log Classification · internal draft · internal summary Actions whose mistakes stay inside Human-in-the-loop Not a switch that stops automation but a design that sets where it stops — leave approval criteria and response deadlines on paper.",
      "start": 447.54,
      "end": 509.12
    },
    {
      "n": 10,
      "eyebrow": "EVIDENCE 03 · COORDINATION OVERHEAD",
      "title": "Agent Count and Coordination Overhead — Why 3–5",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 10 / 22 EVIDENCE 03 · COORDINATION OVERHEAD Agent Count and Coordination Overhead — Why 3–5 Illustrative example model — not actual data Parallel gain · coordination overhead · net gain (s) Illustrative model — serial 90 s · 5 s check per connection Parallel gain (s) Coordination overhead (s) Net gain (s) -40 -10 20 50 80 110 n=1 Links 0 n=2 Links 1 n=3 Links 3 n=4 Links 6 n=5 Links 10 n=6 Links 15 n=7 Links 21 Number of roles (agents) n 0 40 45 37.5 22 0 -27.9 Max net gain n=3 · 45 s Net gain ≤ 0 from n=6 n=3 → 45 s Net gain peaks — gain 60 − links 3×5 s Links = n(n−1)/2 · n=5: gain 72 − overhead 50 = net 22 n=6 → 0 s 15 links × 5 s = 75 s = gain 75 s From here it turns negative n=7 → −27.9 s 21 links × 5 s = 105 s Gain 77.1 s − overhead 105 s Recommend 3–5 Peak at n=3, break-even at n=6 This model is illustrative — real call cost and latency differ, so build the same table for your own work.",
      "start": 509.12,
      "end": 580.64
    },
    {
      "n": 11,
      "eyebrow": "CASE A · MULTI-AGENT BLUEPRINT (ANIMATED)",
      "title": "Illustrative Case A — Team Blueprint",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 11 / 22 CASE A · MULTI-AGENT BLUEPRINT (ANIMATED) Illustrative Case A — Team Blueprint Illustrative Case A — all figures are illustrative INPUT New inquiry email Parent inquiry arrives trigger fires 240 / month · 12 / day → R1 · Lead Lead ORCHESTRATOR Intent classification · work card issued ID · state · next step assigned Output work card → R3 · Research ∥ parallel Research — academy schedule and reply policy Sources attached · fact vs. estimate separated Output evidence card R2 · Plan ∥ parallel Plan — reply plan and done criteria 3 lines of review items pre-written Output work plan → R4 · Execute Execute WORKER Reply draft written evidence numbers attached · blanks kept Output draft → R5 · Review Review REVIEWER Flags omissions · contradictions · hallucinations Pass / return verdict Output verdict Gate 1 · HUMAN-IN-THE-LOOP Director approves draft Approve / return on the summary card — only approved drafts are sent → ACTION Gmail send Sends the approved draft + logs send time → LOG Sheet log One line per stage · latency and failure rate aggregated → Gate 2 Monthly settlement approval Director approves before the statement is sent 240 inquiries / month 12 inquiries / day 2 approval gates 1 min per inquiry 4 h per month (was 20 h) 80% saved (16 h) Basis Illustrative Case A — 20 h → 4 h a month · 1 min per inquiry · 16 h saved (80%) · all figures are illustrative",
      "start": 580.64,
      "end": 651.18
    },
    {
      "n": 12,
      "eyebrow": "EVIDENCE 04 · STAGE LATENCY & FAILURE",
      "title": "Bottleneck Measurement — Draft 33.3% · Research 25%",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 12 / 22 EVIDENCE 04 · STAGE LATENCY & FAILURE Bottleneck Measurement — Draft 33.3% · Research 25% Illustrative Example (Not Actual Data) 1 inquiry in 60 s — latency and failure rate by stage Illustrative example · not actual data Latency by stage (s) · totals 60 s = 1 min 0 5 10 15 20 25 5 s 8.3% Classify 15 s 25.0% Research 10 s 16.7% Plan 20 s 33.3% Draft 10 s 16.7% Review Failure rate by stage (%) — darker means higher 1% 3% 2% 4% 1% Bottleneck: draft 33.3% · research 25% (58.3% total) / highest failure: draft 4% 60 s · 1 min Five agent stages total = 1 min per inquiry 240 inquiries a month × 1 min = 4 h a month 58.3% Draft + research latency share 33.3% + 25.0% — two stages are the time bottleneck 4% Draft failure rate (highest of the five) Classify 1% · plan 2% · review 1% · research 3% Waiting bottleneck Human approval waiting is measured separately from compute time Control waiting with instant alerts and a response deadline (24 h)",
      "start": 651.18,
      "end": 707.0
    },
    {
      "n": 13,
      "eyebrow": "STATE & RECOVERY",
      "title": "State Sharing and Failure Recovery — Cards, States, Retry Rules",
      "lead": "For several agents to work in sequence, they must share state, not conversation — work card · 6 states · 3 recovery rules",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 13 / 22 STATE & RECOVERY State Sharing and Failure Recovery — Cards, States, Retry Rules For several agents to work in sequence, they must share state, not conversation — work card · 6 states · 3 recovery rules WORK CARD Work card — the single record that shares state Task ID TASK-2401 — duplicate-blocking key Input summary Parent refund inquiry · academy policy referenced Current stage Review complete → awaiting approval Owner REVIEWER → director (Gate 1) State Awaiting approval Outputs draft_v2 · review_pass · 2 evidence cards Updated 14:32 · auto-updated at every stage Queued In progress Review Awaiting approval Done Failed State is fixed to six values — free-text states cannot be aggregated. STATE MACHINE State transitions and failure recovery Queued Card issued → In progress Work assigned → Review Verdict → Awaiting approval Gate 1 → Done Logged Failed Error logged → 1 retry Rerun same input → Succeeds → in progress Duplicate ID check → Fails again → human Escalation Checkpoint Save the result at each stage — resume from the middle Idempotency Task ID blocks duplicate runs Limits 1 retry · 1 alternative · total wait cap Principle Share state — retry once · one alternative path · everything else to a person",
      "start": 707.0,
      "end": 762.4
    },
    {
      "n": 14,
      "eyebrow": "EVIDENCE 05 · FAILURE & RECOVERY",
      "title": "Failure Distribution and Recovery — Only 6 of 24 Reach a Person",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 14 / 22 EVIDENCE 05 · FAILURE & RECOVERY Failure Distribution and Recovery — Only 6 of 24 Reach a Person Illustrative Example (Not Actual Data) Monthly failure types and recovery flow Illustrative example · 240 inquiries / month Types of 24 first-attempt failures per month Timeout 8 · 33.3% Format error 6 · 25% Hallucination 6 · 25% Tool call failure 4 · 16.7% Recovery flow (inquiries / month) All inquiries 240 First-attempt failure 24 · 10% Recovered by 1 retry 18 · 75% Human escalation 6 · 2.5% 240 × 10% = 24 → 24 × 75% = 18 recovered → 6 left (2.5% of 240) 24 · 10% Monthly first-attempt failures (240 × 10%) Timeout 8 · format 6 · hallucination 6 · tool call 4 18 · 75% Recovered with 1 retry 24 × 75% = 18 6 · 2.5% Human escalation At 12 a day, that is 0.3 a day Remedies Fix by type Timeout · tool call → tool config and permissions / format error → schema / hallucination → review and evidence fields",
      "start": 762.4,
      "end": 811.28
    },
    {
      "n": 15,
      "eyebrow": "EVIDENCE 06 · TOKEN COST",
      "title": "Token Bottleneck — Summary Cards Cut 66.7%",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 15 / 22 EVIDENCE 06 · TOKEN COST Token Bottleneck — Summary Cards Cut 66.7% Illustrative Example (Not Actual Data) Input tokens per inquiry — comparing delivery methods Illustrative example · 240 / month Input tokens per inquiry — comparison (illustrative) Pass the full text to all 5 roles Full text 3,000 × 5 roles = 15,000 15,000 tokens Full text ×1 + summary ×4 roles 3,000 2,000 5,000 tokens Full text 3,000 + summary card 500 × 4 roles = 5,000 0 4,000 8,000 12,000 16,000 Token count (per inquiry) Saved 10,000 tokens = 66.7% · 1/3 | Per month (240): 3.6M → 1.2M tokens 15,000 → 5,000 Input tokens per inquiry — 1/3 Full text 3,000 × 5 roles → full text once + 500 × 4 roles 3.6M → 1.2M Monthly input tokens (240 inquiries) Same task, 1/3 of the input cost 2 rounds Cap on agent-to-agent back-and-forth Cross-review — a different model if possible 4 remedies Classify · extract with a light model / draft · judge with a strong model / cross-model review / cache identical input Write the token budget on the work card and use it as a cap.",
      "start": 811.28,
      "end": 862.66
    },
    {
      "n": 16,
      "eyebrow": "EVIDENCE 07 · AUTONOMY × RISK",
      "title": "Task Placement Matrix — Autonomy × Risk in Two Dimensions",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 16 / 22 EVIDENCE 07 · AUTONOMY × RISK Task Placement Matrix — Autonomy × Risk in Two Dimensions Illustrative assessment — not actual data Autonomy and risk by task — a 2D matrix Illustrative assessment · positions are relative Human approval (HITL) Manual · hold Automatic · log only Autonomy → (low 1 ─ 5 high) Risk → (high) General inquiry draft Schedule reply Weekly ops report Refund notice draft Parent complaint reply Settlement statement send Execute payment · refund Contract · price change Handling rule by zone Automatic Agent executes + logs Human approval (HITL) Draft auto, send after approval Double confirmation Two people or system verification Manual · hold Excluded from automation ※ Positions are illustrative Criterion Reversibility, not frequency The harder an action is to undo, the further into the double-confirmation zone 3 risk factors Amount · personal data · external exposure A high score keeps it out of the automatic zone. Automatic General inquiry draft · schedule reply · weekly ops report Human approval · double confirmation Refund notice · parent complaints / settlement send · payment · refund · contract change",
      "start": 862.66,
      "end": 911.48
    },
    {
      "n": 17,
      "eyebrow": "OPERATING RULES · 6",
      "title": "6 Principles for Running the Team",
      "lead": "One role one responsibility · I/O spec · split review · risk-based gates · automatic logs · weekly 30-minute team review",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 17 / 22 OPERATING RULES · 6 6 Principles for Running the Team One role one responsibility · I/O spec · split review · risk-based gates · automatic logs · weekly 30-minute team review 01 One role = one responsibility · one output If a role has two outputs, split it . Overlapping responsibility blurs judgment. 02 Fix I/O as documents and field specs Work cards · evidence cards · verdicts — exchanged only as machine-readable fields . 03 Reviewer separate from executor No one reviews their own output. Pass or return in one line via a verdict . 04 Place human gates by risk only Before payment · contract · external send: two gates, at most three . Beyond that, fix the approval criteria. 05 Log every stage automatically Task ID · time · owner · state · latency · failure rate — without measurement you cannot see the bottleneck . 06 A 30-minute team review once a week Split roles that are blocked , merge roles that are idle . Keep a version and change reason in each role document. Split rule Split a new role when workload exceeds 20 hours a month in human terms — hiring and firing take minutes, so document the scope of responsibility more strictly (illustrative)",
      "start": 911.48,
      "end": 970.26
    },
    {
      "n": 18,
      "eyebrow": "ANTI-PATTERNS · 5",
      "title": "5 Common Failures — Symptoms and Remedies",
      "lead": "Common cause: leaving out one of role · state · risk — plug the five items into your diagram to check",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 18 / 22 ANTI-PATTERNS · 5 5 Common Failures — Symptoms and Remedies Common cause: leaving out one of role · state · risk — plug the five items into your diagram to check 01 Just adding more agents Symptom Overlapping roles make conversations longer and judgment blurrier Fix Cap at 3–5 roles — one role, one responsibility 02 Passing the full text Symptom Tokens multiply, and cost and time grow with them Fix Summary card + token budget cap 03 Auto-sending without a gate Symptom One mistake goes straight to the customer Fix 2 gates by risk tier 04 Hand-off without saved state Symptom When the conversation breaks, it starts over from scratch Fix Work card — 6 states · task ID 05 Gates at every stage Symptom It is not automation; people become the bottleneck Fix At most 3 gates — fix the criteria first",
      "start": 970.26,
      "end": 1017.9
    },
    {
      "n": 19,
      "eyebrow": "EVIDENCE 08 · BEFORE → AFTER",
      "title": "Illustrative Case A After the Switch — Speed · Quality · Cost",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 19 / 22 EVIDENCE 08 · BEFORE → AFTER Illustrative Case A After the Switch — Speed · Quality · Cost Illustrative Case A — all figures are illustrative Before and after the 5-role team — 4 metrics Illustrative Case A · all figures are illustrative Before After 5 roles Effective time per inquiry 111.6 s 63.6 s −43.0% Rework rate 24% 6% −75.0% Monthly input tokens 3.6M 1.2M −66.7% Monthly processing time 20 h 4 h −80.0% Bar length is relative to before = 100% · all figures are illustrative −43.0% / −75.0% Effective time / rework rate 111.6 s → 63.6 s · 24% → 6% −66.7% / −80.0% Monthly tokens / monthly time 3.6M → 1.2M · 20 h → 4 h, 16 h saved (80.0%) 6 / month · 2.5% Human escalation — a new burden Human time for the 6 escalations is included in the cost Existing revenue model Subscription KRW 200K · contribution margin KRW 150K (75%) · BEP 40 sites Revenue math is Illustrative Case A from Lectures 1–6 as is — all figures are illustrative",
      "start": 1017.9,
      "end": 1069.9
    },
    {
      "n": 20,
      "eyebrow": "PRACTICE · MULTI-AGENT BLUEPRINT",
      "title": "Practice — Turn One of Your Processes into a Multi-Agent Diagram",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 20 / 22 PRACTICE · MULTI-AGENT BLUEPRINT Practice — Turn One of Your Processes into a Multi-Agent Diagram PRACTICE · Lecture 9 Assignment 1 process → 3–5 roles + gates + failure rule = 1 diagram 01 Pick one process Input · output in one line · daily volume · time per item 02 Choose 3–5 roles Per role: one line of responsibility · input · one output · human counterpart 03 Mark the pattern Sequential / parallel / branch — write it above the arrow 04 Mark the approval gates At which stage · who · approves what 05 One failure rule Retry count · alternative path · who to escalate to Five roles, two gates, and one failure rule complete the diagram — keep the result on one page. Example — Illustrative Case A diagram summary Input Parent inquiry email · 240 / month · 12 / day R1 Lead Classify intent → issue work card Parallel Research (schedule · policy ∥) + Plan (reply plan) R4 Execute Write reply draft — evidence numbers · blanks R5 Review Flag omissions · contradictions · hallucinations → verdict Gate 1 Director approves draft → only approved items are sent Log Sheet log + Gate 2 monthly settlement approval Failure rule Retry once → escalate to the director on failure 3–5 roles · 2 gates · 1 failure rule The finished diagram moves straight into Make · Zapier · n8n in Lecture 10.",
      "start": 1069.9,
      "end": 1143.0
    },
    {
      "n": 21,
      "eyebrow": "REVIEW · 10 CHECKS",
      "title": "Design Review Checklist — 10 Items",
      "lead": "Pre-deployment check — 8 or more “yes” starts the pilot; 7 or fewer, fix the non-yes items first (illustrative)",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 21 / 22 REVIEW · 10 CHECKS Design Review Checklist — 10 Items Pre-deployment check — 8 or more “yes” starts the pilot; 7 or fewer, fix the non-yes items first (illustrative) 01 Does each role have one responsibility and one output ? 02 Are output fields defined in a machine-readable format ? 03 Is the reviewer separated from the executor ? 04 Are gates placed at risky points, two or fewer ? 05 Does the work card keep state and owner ? 06 Are the retry count and escalation target set? 07 Are the token budget and model tier set? 08 Can latency and failure rate be measured from per-stage logs? 09 Is there a task ID that blocks duplicate runs? 10 Is a weekly team review on the calendar? Pilot Yes on 8 or more → start the pilot Fix Yes on 7 or fewer → fix non-yes items first Principle The checklist is not a format check but design conditions that prevent failure in advance — illustrative (8 or more yes → pilot)",
      "start": 1143.0,
      "end": 1193.18
    },
    {
      "n": 22,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 9 in Three Statements",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 9 · Multi-Agent Architecture Design Prof. Myeongjae Choi, KAIST Startup Institute 22 / 22 SUMMARY · 3 LINES Lecture 9 in Three Statements 01 · Structure A single prompt is not a do-everything employee Divide roles and give each one responsibility and one output. Start with execution · review · lead (3 roles) . 02 · Patterns Dependency and risk choose the pattern Sequential · parallel · branch · gate. Start with 3–5 agents; two gates, at most three. 03 · Operations Without state, logs, and token budgets it is a fantasy Work cards, 1 retry, human escalation, a 30-minute weekly team review — manage it with numbers. Next: Lecture 10 No-Code / Low-Code Automation in Practice — connect today's team to Make · Zapier · n8n Assignment The one diagram you draw today is the input for Lecture 10 — Prof. Myeongjae Choi, KAIST Startup Institute Deliverable 1 One team diagram 3–5 roles · 2 gates · 1 failure rule Deliverable 2 Per-role system prompts 4 elements · field spec · one output Deliverable 3 State card · failure rule 6 states · 1 retry · escalation Deliverable 4 Review checklist (10 items) 8 or more yes → start the pilot",
      "start": 1193.18,
      "end": 1256.6
    }
  ]
});

window.BM.register({
  "id": "lec10",
  "no": 10,
  "label": "Lecture 10",
  "part": 2,
  "title": "No-Code / Low-Code Automation in Practice",
  "cardTitle": "No-Code / Low-Code<br>Automation in Practice",
  "nav": "No-Code / Low-Code Automation",
  "tag": "4-Step Standard · Make · Zapier · n8n · 5 Tests · Launch Checklist",
  "subtitle": "Wire the blueprint into automation that actually runs — the 4-stage standard connection, tool comparison (Make · Zapier · n8n · API), structured judgment, approval gates, 5 test types and a 1-week shadow run, and least privilege.",
  "outcome": "Tool selection scorecard · 4-step automation design sheet · launch checklist",
  "duration": "20 min 27 sec",
  "durationSec": 1227.04,
  "audio": "assets/audio/AI_Agent_BM_L10_EN_Audio.mp3?v=audio1",
  "pages": 22,
  "summary": "Lecture 10 covers how to put Lecture 9's team diagram onto real tools. The automation tool landscape (Make · Zapier · n8n · API/Webhook), the 4-stage standard connection (trigger · judgment · action · log), structured input and 5-field output, four ways to implement approval gates, 3-scenario ROI and payback, the 8-field log and 2 retries, adoption priority, 5 pre-launch test types and a 1-week shadow run (84 inquiries), the 90% match-rate and 0-critical-error Go bar, least privilege and personal data masking, 4 operating KPIs, and a 10-item launch checklist.",
  "objectives": [
    "Choose the right tool among Make · Zapier · n8n · API with a scorecard",
    "Write an automation design sheet as trigger → judgment → action → log · alert",
    "Implement approval gates, retries, alerts, and an 8-field log inside the tool",
    "Decide whether to ship with 5 test types and a 1-week shadow run (90%+ match rate · 0 critical errors)"
  ],
  "keywords": [
    "No-code",
    "Low-code",
    "n8n",
    "Make",
    "Zapier",
    "Trigger",
    "Approval gate",
    "Webhook",
    "Automation design sheet",
    "Launch checklist",
    "Least privilege",
    "Operating KPIs"
  ],
  "takeaways": [
    {
      "no": "01",
      "tag": "Structure",
      "title": "Structure comes before tools",
      "text": "Trigger → judge → execute → verify → alert. Design on this skeleton and the design survives any tool change."
    },
    {
      "no": "02",
      "tag": "Control",
      "title": "Nothing goes out without gates and logs",
      "text": "Drafts automatic, sending after approval — instant failure alerts, daily summary, a person after 2 retries."
    },
    {
      "no": "03",
      "tag": "Scale",
      "title": "Connect one #1 task small, verify, then expand",
      "text": "90%+ match rate and 0 critical errors in the 1-week shadow run — pass the bar, then attach the next task."
    }
  ],
  "worksheet": {
    "kicker": "WORKSHOP · Lecture 10 Assignment",
    "title": "Practice Mission — Turn One Daily Recurring Task into a 4-Step Design Sheet",
    "desc": "Write one daily recurring task in four boxes — trigger · process · verify · alert — and set the tools and approval gates. When all four boxes are filled, move it straight into a tool.",
    "tip": "You may rename Illustrative Case A's 4-step design sheet (email trigger → lead classify and draft → director approval + sheet log → Slack alert) to your own task.",
    "steps": [
      {
        "no": "01",
        "title": "① Trigger",
        "hint": "When · what starts it · how many times a day",
        "fields": [
          {
            "id": "trigger",
            "type": "text",
            "label": "Trigger",
            "placeholder": "e.g. Parent inquiry email arrives · 12 / day · 240 / month"
          }
        ]
      },
      {
        "no": "02",
        "title": "② Process",
        "hint": "What the agent judges, and what it runs in which tool",
        "fields": [
          {
            "id": "process",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. Lead classifies intent → draft → Gmail send"
          }
        ]
      },
      {
        "no": "03",
        "title": "③ Verify",
        "hint": "Where a person approves, what is logged, what code checks",
        "fields": [
          {
            "id": "verify",
            "type": "textarea",
            "rows": 2,
            "placeholder": "e.g. Director approval + sheet log + code check of amounts and dates"
          }
        ]
      },
      {
        "no": "04",
        "title": "④ Alert",
        "hint": "Who gets success and failure, on which channel",
        "fields": [
          {
            "id": "alert",
            "type": "text",
            "label": "Alert",
            "placeholder": "e.g. Failure → Slack #automation-alerts · daily summary"
          }
        ]
      },
      {
        "no": "05",
        "title": "Tools · approval gates",
        "hint": "Start with whichever of Make · Zapier · n8n you already use",
        "fields": [
          {
            "id": "tools",
            "type": "text",
            "label": "Tools",
            "placeholder": "e.g. Gmail · Slack · Sheets (tools you already use)"
          },
          {
            "id": "gates",
            "type": "text",
            "label": "Approval gates",
            "placeholder": "e.g. Draft approval · monthly settlement approval"
          }
        ]
      }
    ],
    "prompt": "When all four boxes are filled you can move it straight into a tool. Start with whichever of Make · Zapier · n8n you already use."
  },
  "materials": [
    {
      "type": "pdf",
      "title": "Lecture 10 Slide Deck (PDF)",
      "meta": "22 slides · 12.1 MB",
      "href": "assets/docs/AI_Agent_BM_L10_EN_Slides.pdf",
      "download": "AI_Agent_BM_L10_EN_Slides.pdf",
      "note": "English edition · white KAIST theme · 16:9 PDF"
    },
    {
      "type": "audio",
      "title": "Lecture 10 Audio Narration (MP3)",
      "meta": "20 min 27 sec · 14.0 MB",
      "href": "assets/audio/AI_Agent_BM_L10_EN_Audio.mp3?v=audio1",
      "download": "AI_Agent_BM_L10_EN_Audio.mp3",
      "note": "English narrator · MP3 96 kbps, 44.1 kHz mono · slide-synced timing"
    }
  ],
  "slides": [
    {
      "n": 1,
      "eyebrow": "LECTURE 10 · COVER · PART 2",
      "title": "No-Code / Low-Code Automation in Practice",
      "lead": "Lecture 10 · From Trigger to Alert · Wiring the Blueprint",
      "text": "AI KAIST Startup Institute · Building Business Models with AI Agents Lecture 10 · 20-Lecture Series No-Code / Low-Code Automation in Practice Lecture 10 · From Trigger to Alert · Wiring the Blueprint Prof. Myeongjae Choi, KAIST Startup Institute | Building Business Models with AI Agents Lecture 9 Recap → 4-Step Standard → Tool Wiring → Test · Permissions 10 LECTURE 10 · AUTOMATION Tool Landscape TOOLS Standard Structure 4 STEPS Pipeline PIPELINE Gate · Logs CONTROL Deploy Check DEPLOY",
      "start": 0.0,
      "end": 24.2
    },
    {
      "n": 2,
      "eyebrow": "LECTURE MAP · REVIEW",
      "title": "Where Lecture 10 Fits — Lecture 9 Recap and Today's Six Steps",
      "lead": "We put Lecture 9's team diagram onto real tools — theory, Case A walkthrough, numbers, then failure conditions",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 02 / 22 LECTURE MAP · REVIEW Where Lecture 10 Fits — Lecture 9 Recap and Today's Six Steps We put Lecture 9's team diagram onto real tools — theory, Case A walkthrough, numbers, then failure conditions Lecture 9 · Review Five-role team · 2 approval gates · state card and failure rule Lecture 9 · Output 1 diagram → move roles straight into tool nodes Lecture 10 · Today Real wiring on Make · Zapier · n8n · API/Webhook 01 Tool choice 02 Standard structure 03 Trigger · judgment 04 Action · gates 05 Logs · testing 06 Permissions · deploy Lectures 7–8 Customer · prompt JTBD segments · 4 system prompt elements · verification loop Done · Lectures 7–8 Lecture 9 · Done Multi-agent team 5 roles · 2 gates · state card · token budget Done · Lecture 9 Lecture 10 · Today No-Code / Low-Code Automation Trigger → judge → execute → log Pre-launch tests · least privilege · metrics Today · Lecture 10 Deliverable 4-Step Automation Design Sheet One daily recurring task · trigger · processing · verification · alert Assignment · 4 steps Carried over Illustrative Case A figures stand from Lectures 1–9 — 240 / month · 12 / day · 2 gates · 20 h → 4 h a month (80%) · all illustrative",
      "start": 24.2,
      "end": 80.9
    },
    {
      "n": 3,
      "eyebrow": "TOOL LANDSCAPE",
      "title": "The Automation Tool Landscape — No-Code · Low-Code · Direct API",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 03 / 22 TOOL LANDSCAPE The Automation Tool Landscape — No-Code · Low-Code · Direct API No-code · visual Make INTEGROMAT Nature Drag modules together on a scenario canvas Strength Good for building complex branches and loops visually Watch Debugging gets complex as the scenario grows Best for Designing complex flows visually No-code · integration Zapier ZAPIER Nature Quickly connect services that already offer many integrations Strength Easiest way to build simple links in little time Watch Per-execution pricing · limited data control Best for Building simple links fast Low-code · self-hosted n8n N8N Nature Can mix in code nodes and be self-hosted Strength Keep data in your own environment and secure scalability Watch Self-hosting puts security and updates on you Best for When data control and scalability matter Direct connection · code API·Webhook DIRECT Nature Call and receive directly with no tool limits Strength Unlimited flexibility and full control Watch Adds development and maintenance burden Best for When you have developer capacity Capacity math 240 / month × 4 steps = 960 runs a month — check tool pricing and run limits against this number first, and check pricing on the latest plan before adoption (illustrative)",
      "start": 80.9,
      "end": 130.3
    },
    {
      "n": 4,
      "eyebrow": "EVIDENCE 01 · TOOL SCORING",
      "title": "Tool Scoring — 5 Criteria × 4 Tools",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 04 / 22 EVIDENCE 01 · TOOL SCORING Tool Scoring — 5 Criteria × 4 Tools Illustrative assessment — not actual data Make · Zapier · n8n · direct API — scores on 5 criteria (1–5) Illustrative assessment · bar = score by criterion, right = total out of 25 Make Zapier n8n Direct API · Webhook 0 1 2 3 4 5 Score (1 low ─ 5 high) · illustrative assessment Ease of learning 4 5 3 1 Built-in integrations 4 5 4 5 Cost efficiency 4 2 5 5 Scalability 4 3 5 5 Data control 2 2 5 5 Total /25 Make 18 Zapier 17 n8n 22 Direct API 21 Depends on weights n8n 22 Weighted total #1 — 5 on scalability · cost · data control Ease of learning at 3 is its only weakness API 21 · Make 18 · Zapier 17 Total ranking — changes with weights Zapier: learning 5 · integrations 5, cost 2 · control 2 1–5 scale · 5 criteria Ease of learning · integrations · cost efficiency · scalability · data control Illustrative assessment Weights Not the total but criteria where failure is costly come first Weight data control for personal data; ease of learning for simple links.",
      "start": 130.3,
      "end": 190.96
    },
    {
      "n": 5,
      "eyebrow": "STANDARD STRUCTURE · 4 STEPS",
      "title": "The Standard 4-Stage Connection — Trigger to Alert",
      "lead": "The structure is the same whichever tool you use — change tools and the first three boxes of the design stay",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 05 / 22 STANDARD STRUCTURE · 4 STEPS The Standard 4-Stage Connection — Trigger to Alert The structure is the same whichever tool you use — change tools and the first three boxes of the design stay STEP 01 · TRIGGER Trigger The signal that starts the work New email · form response Schedule · Webhook Reacts to one event only e.g. Parent inquiry email arrives → STEP 02 · DECIDE Agent judgment Classify and decide the next action Classify intent · urgency Decide whether a person is needed JSON output with fixed fields e.g. Lead agent classification and routing → STEP 03 · ACT External tool action Actually makes something happen Gmail draft · send Slack alert · Notion row Sheet · DB record e.g. Gmail send after approval → STEP 04 · LOG & ALERT Log · alert Records and reports success and failure 1 line of run log Instant alert on failure Daily summary · anomaly detection e.g. Sheet log + Slack alert Practice Design Sheet Write the same structure as a 4-step design sheet ① Trigger When · what happens · how many times a day → ② Process Agent judgment + external tool action → ③ Verify Approval gate + logs + code-level math check → ④ Alert Success · failure → to whom · on which channel",
      "start": 190.96,
      "end": 254.48
    },
    {
      "n": 6,
      "eyebrow": "STEP 01 · TRIGGER DESIGN",
      "title": "Trigger Design — React to One Event Only",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 06 / 22 STEP 01 · TRIGGER DESIGN Trigger Design — React to One Event Only Event trigger The moment something appears Example A new inquiry email arrives · form response submitted · a new data row added Traits Real-time · per event · duplicate-prevention ID required Schedule trigger At a set time Example Every morning at 9 · every 5 minutes Traits Periodic runs · good for sweeping unprocessed items Manual trigger When a person presses Example Approve button · run button Traits A starting point attached behind an approval gate 4 Design Rules Trigger principles 01 One event = one trigger 02 Duplicate-prevention ID 03 Interval < target processing time 04 Failures wait for reprocessing RUN RULE When several events hit one trigger Event received Assign ID → FIFO queue Process in order → Execute Same ID runs once → Reprocess queue Failures only, separately Case A An incoming parent inquiry email is the trigger — 12 a day, 240 a month · interval < 60 s (illustrative)",
      "start": 254.48,
      "end": 310.02
    },
    {
      "n": 7,
      "eyebrow": "CASE A · END-TO-END PIPELINE (ANIMATED)",
      "title": "Illustrative Case A — End-to-End Automation Pipeline",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 07 / 22 CASE A · END-TO-END PIPELINE (ANIMATED) Illustrative Case A — End-to-End Automation Pipeline Illustrative Case A — all figures are illustrative TRIGGER Email trigger Parent inquiry email arrives ID assigned · duplicates blocked 240 / month · 12 / day → DECIDE Lead — judge · classify Classify intent and urgency Decide whether a person is needed Output classification JSON → GATE 1 · HUMAN Slack approval card Summary card → director presses Approve / Return No response in 24 h → 1 reminder → ACT Gmail draft send Only approved drafts are sent send time logged No approval → 0 sends → LOG Sheet log 1 line per run latency · failure · escalation Metrics auto-aggregated EXCEPTION PATH · on failure Retry at 1 min → 5 min → Slack #automation-alerts 2 retries recover; if it fails again, a person steps in — no silent failures Gate 2 · HUMAN Monthly settlement approval — director Approve before the statement is sent · approval recorded automatically 240 inquiries / month 12 inquiries / day 2 approval gates 1 min per inquiry 4 h per month (was 20 h) 80% saved (16 h) The human role Was 20 h → 4 h a month · 16 h saved (80%) · people do only the approve button and exceptions — all illustrative",
      "start": 310.02,
      "end": 378.98
    },
    {
      "n": 8,
      "eyebrow": "STEP 02 · STRUCTURED DECISION",
      "title": "Agent Judgment — Structured Input and Output",
      "lead": "Use fixed inputs and fields instead of long sentences — if a field is empty, re-request once; amounts and dates are verified by code",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 08 / 22 STEP 02 · STRUCTURED DECISION Agent Judgment — Structured Input and Output Use fixed inputs and fields instead of long sentences — if a field is empty, re-request once; amounts and dates are verified by code INPUT 4 Input given to the agent 01 Original inquiry The parent's email body — as is, not summarized 02 Academy reply policy Refund rules · banned phrases · staff criteria 03 Past conversation summary 500-token summary card of the previous consultation — never the full text 04 Instructor schedule Consultation hours · absence make-up schedule (with evidence numbers) Missing field Re-request once → second failure → person Amounts · dates Verified by code, not by the agent's word Unsupported content Not written in the draft — left blank → confirm list OUTPUT · FIELDS Output fixed to 5 fields — no free text { \"intent\" : \"refund inquiry\" , \"urgency\" : \"normal\" , \"needs_human\" : true , \"draft\" : \"Hello. I have checked the refund policy…\" , \"sources\" : [ \"Policy 3.2\" , \"Schedule Dec\" ], \"blank_fields\" : [ \"refund eligibility date\" ] } Intent · urgency Classification → branch · priority Needs a person? true → approval gate path Evidence · blanks Evidence numbers · blanks = human confirm list Principle Fix the fields and you can automatically decide the next branch and approval",
      "start": 378.98,
      "end": 445.08
    },
    {
      "n": 9,
      "eyebrow": "EVIDENCE 02 · MONTHLY HOURS",
      "title": "Monthly Hours Saved — 20 Hours to 4",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 09 / 22 EVIDENCE 02 · MONTHLY HOURS Monthly Hours Saved — 20 Hours to 4 Illustrative Example (Not Actual Data) Monthly workload and six-month cumulative hours saved Illustrative · 240 / month · KRW 20K/hr Monthly workload (hours) Manual 20 h With AI 4 h Saved 16 h · 80% 0h 12h 18h 24h 240 × 5 min = 1,200 min → 240 × 1 min = 240 min Six-month cumulative workload (hours) 0h 30h 60h 90h 120h Jan Feb Mar Apr May Jun 120h 24h 6-month cumulative saving: 96 hours KRW 20K/hr → KRW 320K − KRW 200K fee = KRW 120K net/mo Build 10 h (KRW 200K) → payback 20 ÷ 12 = 1.67 months 20 h → 4 h Monthly workload — 16 h, 80% saved 240 × 5 min = 1,200 min → 240 × 1 min = 240 min KRW 320K − 200K = 120K Monthly value saved − subscription = monthly net gain KRW 20K/hr × 16 h = KRW 320K 96 h 6-month cumulative saving (manual 120 h → 24 h) 16 h a month × 6 months 1.67 months Initial build 10 h (KRW 200K) ÷ KRW 120K a month Exception and approval time excluded — covered by the 3-scenario ROI",
      "start": 445.08,
      "end": 505.06
    },
    {
      "n": 10,
      "eyebrow": "STEP 03 · EXTERNAL TOOLS",
      "title": "External Tool Actions — Attach Directly to Tools You Already Use",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 10 / 22 STEP 03 · EXTERNAL TOOLS External Tool Actions — Attach Directly to Tools You Already Use Google Workspace Role Forms · Sheets · email Connection Forms · Sheets · Gmail connectors Example action Form response → sheet cleanup Gmail draft creation · send after approval Permissions — Gmail send (after approval) · Sheets write Slack Role Alerts · approval Connection Webhook · Slack connector Example action New inquiry · approval request card Instant failure alert Permissions — post channel messages Notion Role Inquiry database Connection API · connector Example action Create a new inquiry row Status: awaiting approval → done Permissions — DB read · write DB · Sheets Role Logs · statistics Connection API · Sheets · DB connector Example action Append 1 run-log line Auto-aggregate latency and failure rate Permissions — append only Principle Generate drafts automatically but send only after approval — write access only on tools that need it; read-only where reading is enough",
      "start": 505.06,
      "end": 555.86
    },
    {
      "n": 11,
      "eyebrow": "STEP 04 · APPROVAL GATE",
      "title": "Implementing Approval Gates — Building Human Approval Inside the Tool",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 11 / 22 STEP 04 · APPROVAL GATE Implementing Approval Gates — Building Human Approval Inside the Tool Method 01 Slack approve button Flow Send a message with Approve · Return buttons → take the result to the next step Best for Several times a day when fast response is needed Method 02 Email approval link Flow Send a summary email → clicking the link records approval Best for External stakeholders · mobile replies Method 03 Notion status value Flow When status changes to Approved, run the next step Best for Item-by-item review when a record must stay in the DB Method 04 Survey form Flow Collect form responses in a table and check approvals Best for When several people must confirm GATE RULES Gate operating rules — 2 gates: draft approval · monthly settlement approval No response for 24 h Remind once → then escalate to the owner → Approval card record Auto-save what · who · when approved → On return Log the reason and do not resend the same draft",
      "start": 555.86,
      "end": 612.72
    },
    {
      "n": 12,
      "eyebrow": "EVIDENCE 03 · ROI SCENARIOS",
      "title": "ROI Payback — 3 Scenarios of Cumulative Profit",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 12 / 22 EVIDENCE 03 · ROI SCENARIOS ROI Payback — 3 Scenarios of Cumulative Profit Illustrative Example (Not Actual Data) Cumulative net profit (KRW 10K) — months 0–12 · KRW 200K build cost common Illustrative · conservative 80K/month · base 120K · optimistic 160K Conservative 80K/mo Base 120K/mo Optimistic 160K/mo -30 0 30 60 90 120 150 180 0 months 2 months 4 months 6 months 8 months 10 months 12 months +760K +1.24M +1.72M 2.5 months 1.67 months 1.25 months Cumulative net profit (KRW 10K) Build cost KRW 200K common · month 0 = −KRW 200K · zero line = break-even · all illustrative 1.67 months Base payback — KRW 120K/month · KRW 200K build Break-even: conservative month 3 · base and optimistic month 2 KRW 1.24M Base 12-month cumulative net profit Conservative KRW 760K · optimistic KRW 1.72M — starts at −KRW 200K in month 0 0.83 months If build cost drops to KRW 100K (base) 10 ÷ 12 = 0.83 months — payback is set by build cost and monthly net gain Refresh Excludes exception-handling time and price changes Recalculate with actuals every quarter.",
      "start": 612.72,
      "end": 674.08
    },
    {
      "n": 13,
      "eyebrow": "EVIDENCE 04 · FAILURE & RETRY",
      "title": "Logs · Alerts · Failure Handling — Prevent Silent Failure",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 13 / 22 EVIDENCE 04 · FAILURE & RETRY Logs · Alerts · Failure Handling — Prevent Silent Failure Illustrative Example (Not Actual Data) Failure · retry · recovery — 240 inquiries / month Illustrative · 2 retries (1 min · 5 min) Retry and recovery funnel for 240 inquiries / month First attempt 240 First failure 12 · 5% Recovered by retry 9 · 75% Escalation 3 · 1.25% 240 × 5% = 12 → 12 × 75% = 9 → 3 left (1.25% of 240) Retry sequence (one inquiry) 0 s First attempt +1 min Retry 1 +5 min Retry 2 +alert Person 12 failures by type API error 5 Parse error 4 Timeout 3 Failure alert + 2 retries (1 min, 5 min), then a person 12 → 9 → 3 Failure → recovered by retry (75%) → person (1.25%) 240 × 5% = 12 · 12 × 75% = 9 · 3 left 0 s → 1 min → 5 min → alert Retry timeline — 2 retries API error 5 · response parse 4 · timeout 3 (12 total) Log · 8 fields Run ID · time · input summary · judgment · tool · state · error · duration No silent failures Instant on failure + end-of-day summary + alert when volume is 2× normal Too many alerts mean nobody looks — cut them to two streams.",
      "start": 674.08,
      "end": 737.22
    },
    {
      "n": 14,
      "eyebrow": "EVIDENCE 05 · PRIORITY",
      "title": "Automation Priority — Frequency × Time Saved",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 14 / 22 EVIDENCE 05 · PRIORITY Automation Priority — Frequency × Time Saved Illustrative Example (Not Actual Data) Monthly frequency (x) × minutes saved per run (y) · bubble = annual saving Illustrative example · not actual data 0 52 104 156 208 260 0 min 25 min 50 min 75 min 100 min 125 min Monthly runs Minutes saved per run 1 2 3 4 5 6 Priority list — ① to ⑥ 1 Parent inquiry replies Priority 1 240 / month · 4 min each · 192 h a year 2 Research Priority 1 20 / month · 30 min each · 120 h a year 3 Schedule coordination · notices Priority 2 80 / month · 5 min each · 80 h a year 4 Weekly ops report Priority 3 4 / month · 60 min each · 48 h a year 5 Review · survey collection Priority 3 40 / month · 6 min each · 48 h a year 6 Settlement statements Priority 3 1 / month · 120 min each · 24 h a year 100 h/yr threshold (frequency × saving = 500 min/month) ※ Bubble size = annual hours saved · all illustrative 192 hours Parent inquiry replies — priority 1 240 / month × 4 min = 960 min a month = 192 h a year 120 hours Research — priority 1 20 / month × 30 min = 600 min a month = 120 h a year 80 hours Schedule coordination · notices — priority 2 80 / month × 5 min = 400 min a month = 80 h a year 48h · 48h · 24h Weekly report (60 min) · review collection · settlement (120 min) — priority 3 Criterion (illustrative): 100 h+ a year → priority 1 · 50 h+ → priority 2 · below → priority 3",
      "start": 737.22,
      "end": 803.82
    },
    {
      "n": 15,
      "eyebrow": "STEP 05 · PRE-DEPLOY TESTS",
      "title": "Pre-Launch Testing — Five Kinds and a 1-Week Shadow Run",
      "lead": "Normal · boundary · error · duplicate · permission — pass them in practice mode first, then compare 84 inquiries over a 1-week shadow run",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 15 / 22 STEP 05 · PRE-DEPLOY TESTS Pre-Launch Testing — Five Kinds and a 1-Week Shadow Run Normal · boundary · error · duplicate · permission — pass them in practice mode first, then compare 84 inquiries over a 1-week shadow run TEST 01 Normal Run the most common inquiry end to end — check the happy path TEST 02 Boundary Empty input · very long input · special characters · boundary value (9 a.m.) TEST 03 Error Force an API failure to see that retries and alerts fire TEST 04 Duplicate Send the same email twice and check it is processed only once TEST 05 Permission Check it does not access data it should not DRY RUN Practice mode Pass the five tests first in a log-only mode with no real sends. → PARALLEL 7 DAYS 1-week shadow run Run alongside the existing way — 12 a day × 7 days = 84 inquiries compared on the same criteria. → GATE Below 90% → rerun Fix prompts and rules and run another week — never ship below the bar.",
      "start": 803.82,
      "end": 858.46
    },
    {
      "n": 16,
      "eyebrow": "EVIDENCE 06 · PILOT & GO CRITERIA",
      "title": "Pilot Match Rate — 92.9% · Bar 90% Passed",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 16 / 22 EVIDENCE 06 · PILOT & GO CRITERIA Pilot Match Rate — 92.9% · Bar 90% Passed Illustrative Example (Not Actual Data) One-week shadow pilot — match rate and mismatch causes Illustrative · 78 of 84 match One-week shadow pilot — match rate 0% 20% 40% 60% 80% 100% 92.9% Example 78 / 84 Go bar 90% Minimum 76 / 84 Causes of the 6 mismatches Draft sentence tone mismatch 4 Schedule notice omitted 2 3 Go criteria Match rate 90%+ · 0 critical errors · average under 60 s Critical errors (even 1 = No-Go) Wrong amount · wrong date · personal data exposure 92.9% Match rate — 78 / 84, above the 90% bar Exceeds the 76-inquiry minimum (84 × 90%) by 2 6 Mismatches — draft tone 4 · missing schedule notice 2 Both are fixable through prompts and templates Go criteria 3 Match rate 90%+ · 0 critical errors · average under 60 s Set criteria before launch and never change them after seeing results. 0 critical errors Wrong amount · wrong date · personal data exposure Even one is a No-Go — recheck the 84-inquiry sample weekly.",
      "start": 858.46,
      "end": 910.42
    },
    {
      "n": 17,
      "eyebrow": "STEP 06 · LEAST PRIVILEGE",
      "title": "Least Privilege and Personal Data — Less Granted, Safer",
      "lead": "4 permission levels: read · draft · send · change settings — the agent gets read and draft only",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 17 / 22 STEP 06 · LEAST PRIVILEGE Least Privilege and Personal Data — Less Granted, Safer 4 permission levels: read · draft · send · change settings — the agent gets read and draft only PERMISSION MATRIX 4 permission levels × who executes Permission level Person Agent System after approval Read ✓ ✓ ✓ Draft ✓ ✓ ✓ Send ✓ Approve ✗ Only after approval Change settings ✓ ✗ ✗ Principle The agent gets read + draft only — sending and settings changes run only after human approval Secret store Never write API keys in prompts or sheets — keep them in the tool's secret store . Dedicated sending account A separate account narrows the blast radius when something goes wrong. Personal data masking Parent contacts and student names are masked , not left in logs as is. 90-day retention Set a retention period so records are auto-deleted after 90 days (illustrative). Permission review 1× a quarter Review who can access what from a list.",
      "start": 910.42,
      "end": 958.08
    },
    {
      "n": 18,
      "eyebrow": "ANTI-PATTERNS · 5",
      "title": "5 Common Automation Failures — Symptoms and Remedies",
      "lead": "All five can be blocked at the design stage and are checked by the launch checklist",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 18 / 22 ANTI-PATTERNS · 5 5 Common Automation Failures — Symptoms and Remedies All five can be blocked at the design stage and are checked by the launch checklist 01 Automate everything at once Symptom When the wiring tangles, it is hard to find what broke Fix Start with the #1 task , connect and verify, then expand 02 No duplicate-prevention ID Symptom The same email is sent twice Fix Process once via message ID · task ID 03 Auto-sending without approval Symptom Mistakes go straight to the customer Fix Approval gate — before send and settlement 04 No failure alert Symptom The automation stops silently and nobody knows Fix Instant failure alert + daily summary 05 API keys in sheets or prompts Symptom The key leaks and is misused Fix Secret store + dedicated sending account",
      "start": 958.08,
      "end": 1011.82
    },
    {
      "n": 19,
      "eyebrow": "EVIDENCE 07 · OPERATIONS KPI",
      "title": "Operations Dashboard — Review Four Metrics Every Week",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 19 / 22 EVIDENCE 07 · OPERATIONS KPI Operations Dashboard — Review Four Metrics Every Week Illustrative Example (Not Actual Data) Operations KPIs — actual bars and target lines Illustrative · yellow dashed line = target Run success rate Target 95% or more Example 95.0% Retry recovery rate Target 70% or more Example 75.0% Escalation rate Target 1.5% or less Example 1.25% 24 h approval response rate Target 95% or more Example 96.0% Bar = example result · yellow dashed = target · all illustrative 95.0% Run success rate (target 95%+) 5% failures → most recovered by retry 75.0% Retry recovery rate (target 70%+) Instant failure alert → retries at 1 and 5 min 1.25% Escalation rate (target 1.5% or less) About 3 a month — example result 96.0% 24 h approval response rate (target 95%+) Success rate ↓ → tool connection / recovery ↓ → prompt and retry interval",
      "start": 1011.82,
      "end": 1056.52
    },
    {
      "n": 20,
      "eyebrow": "PRACTICE · 4-STEP AUTOMATION SPEC",
      "title": "Practice — Turn One Daily Recurring Task into a 4-Step Design Sheet",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 20 / 22 PRACTICE · 4-STEP AUTOMATION SPEC Practice — Turn One Daily Recurring Task into a 4-Step Design Sheet PRACTICE · Lecture 10 Assignment 1 daily recurring task → 4-step automation design sheet 01 Trigger When · what starts it · how many times a day 02 Process What the agent judges, and what it runs in which tool 03 Verify Where a person approves, what is logged, what code checks 04 Alert Who gets success and failure, on which channel When all four boxes are filled you can move it straight into a tool — start with whichever of Make · Zapier · n8n you already use. Example — Illustrative Case A 4-step design sheet ① Trigger Parent inquiry email arrives · 12 / day · 240 / month ② Process Lead classifies intent → draft → Gmail send ③ Verify Director approves + sheet log + code check of amounts and dates ④ Alert Failure → Slack #automation-alerts · daily summary Tools Gmail · Slack · Sheets (tools you already use) Gates 2 approval gates — draft approval · monthly settlement approval 4 steps · 1 design sheet After writing it, have a colleague review it, then move to the 10-item launch checklist.",
      "start": 1056.52,
      "end": 1124.6
    },
    {
      "n": 21,
      "eyebrow": "REVIEW · 10 CHECKS",
      "title": "Launch Checklist — 10 Items",
      "lead": "Pre-launch check — 8 or more “yes” → ship; 7 or fewer, fix non-yes items first (illustrative)",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 21 / 22 REVIEW · 10 CHECKS Launch Checklist — 10 Items Pre-launch check — 8 or more “yes” → ship; 7 or fewer, fix non-yes items first (illustrative) 01 Is there a duplicate-prevention ID ? 02 Is an approval gate placed before risky actions? 03 Are failure alerts and retry intervals set? 04 Is the API key in a secret store? 05 Are permissions limited to read and draft ? 06 Is personal data masked and a retention period set? 07 Did all five test types pass in practice mode ? 08 Is the match rate 90% or more in the one-week shadow run? 09 Are there 0 critical errors ? 10 Can you see the four operating metrics every week? Ship Yes on 8 or more → ship Fix Yes on 7 or fewer → fix non-yes items first Principle The launch checklist is not paperwork to pass but the minimum conditions that prevent incidents — illustrative (8 or more yes → ship)",
      "start": 1124.6,
      "end": 1172.78
    },
    {
      "n": 22,
      "eyebrow": "SUMMARY · 3 LINES",
      "title": "Lecture 10 in Three Statements",
      "lead": "",
      "text": "AI AI Agent Business Models Lecture 10 · No-Code / Low-Code Automation in Practice Prof. Myeongjae Choi, KAIST Startup Institute 22 / 22 SUMMARY · 3 LINES Lecture 10 in Three Statements 01 · Structure Structure comes before tools Trigger → judge → execute → verify → alert. Design on this skeleton and the design survives any tool change. 02 · Control Nothing goes out without gates and logs Drafts automatic, sending after approval — instant failure alerts, daily summary, a person after 2 retries. 03 · Scale Connect one #1 task small, verify, then expand 90%+ match rate and 0 critical errors in the one-week shadow run — pass the bar, then attach the next task. Track complete Lectures 9 and 10 complete the automation design track — you drew the team and wired it to real tools Assignment Next step: put one of your tasks on today's design sheet — Prof. Myeongjae Choi, KAIST Startup Institute Deliverable 1 Tool selection scorecard 5 criteria scores · weights · 960 runs Deliverable 2 Pipeline diagram Trigger → judge (JSON) → execute → log · alert Deliverable 3 4-step automation design sheet Trigger · process · verify · alert + 3-scenario ROI Deliverable 4 Launch checklist (10 items) 5 tests · least privilege · 4 KPIs",
      "start": 1172.78,
      "end": 1227.04
    }
  ]
});

