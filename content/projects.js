/*
  PROJECTS
  ────────
  One block per project, in the order they show on the site: work built for clients first, then our own products.
  Each project gets its own page at /work/<slug> (run `node tools/build-pages.js` after adding one, so the page
  exists with its own title and description).

  Fields
    slug       the page address, /work/<slug> (letters, numbers, dashes)
    forClient  true for work built for a client (shown under "Built for clients"); leave it out for our own products
    title      the product's name
    line       one short line for its card ("Supplier payments for a retail group")
    forWho     clients only: who it was built for, described, never named ("A mall group"). Shown on the project page
    clientName clients only: the client's real name, shown instead of forWho. Leave it "" until the client has said
               yes to being named (their logo stays off the site until then too)
    tags       three or four short words for the card ("POS", "Inventory", "Hospitality", "Finance")
    status     "In daily use", "Live" or "Launching soon"
    builtWith  what it's built with (leave out if unknown)
    worksOn    where it runs (leave out if unknown)
    accent     the colour behind its pictures
    hero       true puts its cover in the stack of screens at the top of the home page
    service    the planner service it ticks from /contact?for=<slug>: "app" unless set (see content/services.js keys)
    summary    one or two sentences; the first is the big line at the top of its page
    sections   "What it does": each has a heading, two lines of text and a few points
    results    real outcomes only, once there are some; leave [] to hide "Results"
    link       its live address, or "" for none
    clientLink clients only: an address that would show who the client is. Its button shows only once clientName
               is filled in
    note       small print over its screens (for example that they use made-up demo data)
    images     the first is the cover, the rest show under "Screens", each with a short caption.
               Each image: { src, small (optional ~800px copy), alt, caption, w, h }. w and h are the real pixel
               size. A picture taller than wide shows in a phone frame. Add art: true for stills that aren't
               plain screenshots. On phones only the phone picture and the first two others show.
  Unfinished entries stay out of the file: nothing here is ever shown as a placeholder.
*/
window.PROJECTS = [
  {
    slug: "middleware",
    forClient: true,
    title: "Middleware",
    line: "Supplier payments and bank files for a retail group",
    forWho: "A retail group",
    clientName: "",
    tags: ["Finance", "Payables", "Banking", "Retail"],
    status: "Live",
    builtWith: "Python, SQLite, JavaScript",
    worksOn: "Phones, tablets & laptops",
    accent: "#9aeb83",
    hero: true,
    summary:
      "Supplier payments, from the bill to the bank file. Middleware tracks what a retail group owes every supplier, gives each paying bank its own log-ins, and fills in the bank’s own upload file so nobody types it by hand.",
    sections: [
      {
        heading: "From the bill to the receipt",
        body: "Every supplier shows what is owed, what has been paid, and when and how. Payables go to the bank within a weekly budget, and a checker confirms each payment against its receipt.",
        points: [
          "Suppliers with priority, terms and payment details",
          "A budget that carries leftovers forward, with every deduction explained",
          "No confirmation without a receipt, and no receipt is ever deleted",
          "Every open tab updates the moment something changes",
        ],
      },
      {
        heading: "Each bank in its own space",
        body: "Every paying bank gets its own log-ins and sees only its own stores, payments and files. The store on a payable decides which bank pays it.",
        points: [
          "One log-in per person, each bank account tied to one bank",
          "A bank never sees another bank’s payments, stores or people",
          "Banks see only what they were sent: who to pay, how much and where",
          "A log of every log-in, file and change",
        ],
      },
      {
        heading: "The bank’s file, filled in",
        body: "Tick the payments and Middleware writes them into the bank’s own upload template: same sheet, headers and formats. A preview shows each file as it will be, and what to fix first.",
        points: [
          "The right template for each payment, same-bank or other-bank",
          "Flags a missing SWIFT code or store account, with a Fix button",
          "Swaps letters the bank won’t take and lists every change",
          "Every file kept, to view or download again",
        ],
      },
    ],
    results: [],
    // No public link: the live address still runs the demo log-in, which lists the client's staff by first name.
    link: "",
    clientLink: "https://middleware.onsiteph.com",
    note: "All screens use made-up demo data. The suppliers, stores, people, amounts and account numbers are not the client’s.",
    images: [
      { src: "assets/img/projects/middleware/bank-file-1600.jpg", small: "assets/img/projects/middleware/bank-file-800.jpg", alt: "A bank’s upload files previewed before they are made, each one in the bank template’s own columns and filled in from the payables", w: 1600, h: 1000 },
      { src: "assets/img/projects/middleware/phone-780.jpg", alt: "A bank’s to-pay list on a phone, with the bank’s badge at the top and the store each payment comes from", caption: "To pay, on the bank’s phone", w: 780, h: 1688 },
      { src: "assets/img/projects/middleware/bank-files-1600.jpg", small: "assets/img/projects/middleware/bank-files-800.jpg", alt: "The bank files page: a card for each paying bank and a list of every file made, to view or download again", caption: "Each bank’s files, kept", w: 1600, h: 1000 },
      { src: "assets/img/projects/middleware/to-pay-1600.jpg", small: "assets/img/projects/middleware/to-pay-800.jpg", alt: "A bank’s own space: only the payments sent to it, with the supplier’s account and the store each is paid from", caption: "Each bank sees only its own", w: 1600, h: 1000 },
      { src: "assets/img/projects/middleware/budget-1600.jpg", small: "assets/img/projects/middleware/budget-800.jpg", alt: "The overview: this week’s budget and what is left, the totals owed and overdue, and what hasn’t been paid", caption: "The budget and what hasn’t been paid", w: 1600, h: 1000 },
      { src: "assets/img/projects/middleware/owed-1600.jpg", small: "assets/img/projects/middleware/owed-800.jpg", alt: "Insights for the owner: what is still owed by priority and which suppliers are owed the most", caption: "What is owed, at a glance", w: 1600, h: 1000 },
      { src: "assets/img/projects/middleware/payables-1600.jpg", small: "assets/img/projects/middleware/payables-800.jpg", alt: "The payables list with priorities, due dates and status", caption: "Payables by priority and due date", w: 1600, h: 1000 },
      { src: "assets/img/projects/middleware/suppliers-1600.jpg", small: "assets/img/projects/middleware/suppliers-800.jpg", alt: "Suppliers with what is owed and paid, all time", caption: "Suppliers, owed and paid", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "inest",
    forClient: true,
    title: "Inest",
    line: "Bookings and billing for a condominium in Cebu City",
    forWho: "One Pavilion Place Condominium",
    status: "In daily use",
    builtWith: "Next.js, React",
    accent: "#ff385c",
    summary: "A booking, billing and property management platform for a condominium in Cebu City.",
    sections: [
      {
        heading: "Bookings without the back-and-forth",
        body: "The public site shows every free unit for the chosen dates with its price. Guests book with just a name and a mobile number.",
        points: [
          "Daily and monthly stays with their own rates and rules",
          "Hourly booking for the multi-use area",
          "Parking slots for lease and for sale",
        ],
      },
      {
        heading: "Billing that checks itself",
        body: "Meter readings flag mistakes before they’re saved, and shared repairs are split fairly across units. Every owner gets a clean statement.",
        points: [
          "Owner portal: log in with the unit number",
          "Statements for every unit, printed one per A4 page",
          "Repairs with before and after photos and receipts",
        ],
      },
      {
        heading: "Everyone gets their own view",
        body: "The CEO sees every number on one screen, admins handle the money, and site keepers run the day’s checklist from a phone. Every change is logged, and nothing is ever deleted.",
        points: [
          "Daily checklist for the pool, hall and repairs",
          "Car park at a glance",
          "Rental profit and costs per unit, by day, week or month",
        ],
      },
    ],
    results: [],
    link: "https://inest.property",
    images: [
      { src: "assets/img/projects/inest/stays-1600.webp", small: "assets/img/projects/inest/stays-800.webp", alt: "Inest’s booking page listing free condo units with sizes, floors and daily rates", w: 1600, h: 1000 },
      { src: "assets/img/projects/inest/mobile-780.webp", alt: "Inest’s booking form on a phone", caption: "Booking a stay on a phone", w: 780, h: 1688 },
      { src: "assets/img/projects/inest/multi-use-1600.webp", small: "assets/img/projects/inest/multi-use-800.webp", alt: "Inest’s multi-use area page with an hourly availability timeline", caption: "The multi-use area, booked by the hour", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "oncon",
    title: "OnCon",
    line: "Construction project tracking",
    status: "Live",
    builtWith: "Progressive web app, offline-first",
    worksOn: "Any phone, no app store needed",
    accent: "#f0b429",
    hero: true,
    summary:
      "Construction project tracking for contractors in the Philippines. Owners see real progress and spending every day, without the phone calls.",
    sections: [
      {
        heading: "Daily reports with photos",
        body: "Engineers post from their phones, with a photo required on every report. Owners see every site’s work, issues and progress the same day.",
        points: [
          "Progress by stage, with same-day edits",
          "Roles for CEO, secretary, HR, engineers and procurement",
          "Office TV board for the whole team",
        ],
      },
      {
        heading: "Request. Approve. Order.",
        body: "Material requests are priced, approved, ordered and delivered inside the app, with receipts at every step. Every order adds itself to the project’s budget.",
        points: [
          "Price quotes and approvals in the app",
          "Budget overruns flagged the same day",
        ],
      },
      {
        heading: "Built for the field",
        body: "OnCon keeps working with no signal. Anything posted offline sends when the phone is back online.",
        points: [
          "Installs on any phone, no app store needed",
          "Each person sees only their part",
          "Money stays with the CEO",
        ],
      },
    ],
    results: [],
    link: "https://oncon.onsiteph.com",
    note: "All screens use OnCon’s made-up demo company.",
    images: [
      { src: "assets/img/projects/oncon/app-1600.jpg", small: "assets/img/projects/oncon/app-800.jpg", alt: "The CEO’s overview in OnCon: every project, its progress and spending", w: 1600, h: 1000 },
      { src: "assets/img/projects/oncon/mobile-780.jpg", alt: "OnCon on an engineer’s phone: today’s sites and reports", caption: "An engineer’s day, on a phone", w: 780, h: 1688 },
      { src: "assets/img/projects/oncon/reports-1600.jpg", small: "assets/img/projects/oncon/reports-800.jpg", alt: "Daily reports with photos from every site", caption: "Daily reports with photos", w: 1600, h: 1000 },
      { src: "assets/img/projects/oncon/requests-1600.jpg", small: "assets/img/projects/oncon/requests-800.jpg", alt: "Material requests from request to delivery", caption: "Material requests, request to delivery", w: 1600, h: 1000 },
      { src: "assets/img/projects/oncon/board-1600.jpg", small: "assets/img/projects/oncon/board-800.jpg", alt: "The office TV board with every site’s progress and today’s reports", caption: "The office TV board", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "ontrack",
    title: "OnTrack",
    service: "pos",
    line: "Restaurant POS and inventory",
    tags: ["POS", "Inventory", "Hospitality"],
    status: "Live",
    builtWith: "Python, SQLite, JavaScript",
    worksOn: "Tablets, phones & laptops",
    accent: "#a6d61f",
    hero: true,
    summary: "A point-of-sale and inventory system for restaurants and cafés. Every order takes its ingredients off stock the moment it’s sent, the counts show what’s really on the shelf, and only the owner sees the money.",
    sections: [
      {
        heading: "Your own PIN",
        body: "Each person taps their role and types their own PIN on a big number pad. Voids, refunds and discounts need a manager’s PIN, and each one is recorded.",
        points: [
          "One log-in per person, so every order and count has a name on it",
          "Senior citizen and PWD discounts worked out for you",
          "An approvals log that nobody can edit or delete",
        ],
      },
      {
        heading: "Orders that run the stock",
        body: "Tables turn amber at 45 minutes and red at 90. When an order is sent, each dish’s recipe takes its ingredients off stock straight away, and the kitchen and bar each get their own ticket.",
        points: [
          "Dine-in, takeout, and orders from a QR code on the table",
          "Dishes show Sold out when an ingredient runs out",
          "Orders and cash keep going when the internet drops, and sync when it’s back",
        ],
      },
      {
        heading: "Counts that tell the truth",
        body: "The day starts with an opening count and ends with a closing count. The cashier counts the cash drawer blind, so nobody can make the count match a number on screen.",
        points: [
          "Opening, closing and monthly counts, locked once saved",
          "Expiry dates on the monthly count, and a list of what to use first",
          "Waste logged with a reason: spilled, expired, damaged, wrong order or remake",
          "Batches like garlic rice or cookies, tracked by the serving",
        ],
      },
      {
        heading: "Stock comes in through deliveries",
        body: "Nobody types a stock number. Stock only changes through a delivery, a count, a sale, a batch or waste, and each change is recorded.",
        points: [
          "Receive a delivery with a photo of the receipt and what each line cost",
          "Suppliers, with every delivery and the last price paid",
          "Barcode scanning with the camera or a scanner",
        ],
      },
      {
        heading: "The money is the owner’s",
        body: "Sales, costs, profit and what the cash drawer should hold are for the owner only. After closing, the whole day comes to the owner in one summary.",
        points: [
          "Daily summary: sales, cash count, voids, waste, low stock and what’s expiring",
          "Profit and costs, with rent, bills and wages",
          "One system for many restaurants, each kept separate",
        ],
      },
    ],
    results: [],
    link: "https://pos.onsiteph.com",
    note: "All screens use OnTrack’s made-up demo restaurant.",
    images: [
      { src: "assets/img/projects/ontrack/register-1600.jpg", small: "assets/img/projects/ontrack/register-800.jpg", alt: "OnTrack’s register: tables coloured by how long guests have stayed, open bills oldest first, and two QR orders waiting to be accepted", w: 1600, h: 1000 },
      { src: "assets/img/projects/ontrack/pin-phone-780.jpg", alt: "Logging in on a phone: the manager’s PIN pad with two of four numbers typed", caption: "Log in with your own PIN", w: 780, h: 1688 },
      { src: "assets/img/projects/ontrack/cash-count-1600.jpg", small: "assets/img/projects/ontrack/cash-count-800.jpg", alt: "The cashier’s blind cash count: how many of each bill, adding up to a total, with no expected amount on screen", caption: "A blind count of the cash drawer", w: 1600, h: 1000 },
      { src: "assets/img/projects/ontrack/monthly-count-1600.jpg", small: "assets/img/projects/ontrack/monthly-count-800.jpg", alt: "The month’s full count: every item counted against what was expected, with the earliest expiry date for items that have one", caption: "The monthly count, with expiry dates", w: 1600, h: 1000 },
      { src: "assets/img/projects/ontrack/waste-1600.jpg", small: "assets/img/projects/ontrack/waste-800.jpg", alt: "The owner’s waste report: what waste cost, how many entries and the top reason, then waste by item, by reason and by person", caption: "Waste by item, reason and person", w: 1600, h: 1000 },
      { src: "assets/img/projects/ontrack/approvals-1600.jpg", small: "assets/img/projects/ontrack/approvals-800.jpg", alt: "The approvals log: each void with its table, item, amount, who asked, whose PIN approved it and why", caption: "Every void, approved by PIN", w: 1600, h: 1000 },
      { src: "assets/img/projects/ontrack/mobile-780.jpg", alt: "The owner’s Today screen on a phone: sales, net profit and orders waiting to be accepted", caption: "Today, on the owner’s phone", w: 780, h: 1688 },
      { src: "assets/img/projects/ontrack/costs-1600.jpg", small: "assets/img/projects/ontrack/costs-800.jpg", alt: "Profit and costs: cost of goods, rent and wages against sales, day by day", caption: "Profit and costs", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "kape",
    title: "Kape",
    service: "website",
    line: "Coffee recipe book",
    status: "Live",
    builtWith: "HTML, CSS, JavaScript",
    worksOn: "Any phone, nothing to install",
    accent: "#8a5a3c",
    summary: "A working coffee recipe book: the house menu, the new drinks to try and the classics, every amount in grams.",
    sections: [
      {
        heading: "Every drink, one tap away",
        body: "A grid of every drink, filtered by menu, must-try or classic, hot or iced, and style. Search works across names and ingredients.",
        points: [
          "A link for every recipe, to share straight to a phone",
        ],
      },
      {
        heading: "Recipes that scale and time themselves",
        body: "Ingredients scale from 1 to 12 drinks, and the method ticks off step by step. Timed steps have their own timer.",
        points: [
          "Every espresso drink starts from the same 18 g to 36 g double shot",
          "The original video one tap away, where a drink came from one",
        ],
      },
      {
        heading: "Testing plan and basics",
        body: "A must-try plan in rounds with a progress bar, and everything a new barista needs on one page.",
        points: [
          "Progress saved on the phone",
          "Shot timer with dose and ratio sliders",
          "Dialing-in steps, cold foam rules, batch syrups",
        ],
      },
    ],
    results: [],
    link: "https://coffee.onsiteph.com",
    images: [
      { src: "assets/img/projects/kape/recipe-1600.jpg", small: "assets/img/projects/kape/recipe-800.jpg", alt: "A Kape recipe with ingredients in grams and a step-by-step method", w: 1600, h: 1000 },
      { src: "assets/img/projects/kape/mobile-780.jpg", alt: "Kape’s index of drinks on a phone", caption: "Every drink, on a phone", w: 780, h: 1688 },
      { src: "assets/img/projects/kape/basics-1600.jpg", small: "assets/img/projects/kape/basics-800.jpg", alt: "The basics: shot timer, dialing in, cold foam and syrups", caption: "The basics for a new barista", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "the-one-app",
    title: "The One App",
    line: "Training, food and coaching app",
    status: "Live",
    builtWith: "Python, SQLite, JavaScript",
    worksOn: "Phones, tablets & laptops",
    accent: "#2547e8",
    summary: "An all-in-one fitness app that brings training, food, recovery and coaching together. Invite only for now, for friends and family.",
    sections: [
      {
        heading: "One score to start the day",
        body: "Recovery, Load and Sleep scores are worked out from what you log, on a home screen that’s yours to arrange.",
        points: [
          "Day and week planner with reminders",
          "Your own username and log-in, saved across your devices",
          "Dark, light and pastel pink themes",
        ],
      },
      {
        heading: "Train, eat, recover",
        body: "Log workouts and the app spots every new personal record. A daily calorie target adjusts to your body, goal and training.",
        points: [
          "52 activities, from running to yoga",
          "Food log with local favourites",
          "Barcode scanning",
        ],
      },
      {
        heading: "Coaches and their groups",
        body: "Coaches apply and are approved, then build programs, workouts and meal plans. Members accept what they’re sent and log each one as done or not.",
        points: [
          "Send a program to a whole group or one member",
          "Meal plans set by your coach",
          "Nothing joins your plan until you accept it",
        ],
      },
      {
        heading: "Keep going together",
        body: "Compare training load with your crew, take on challenges and keep your streak going.",
        points: [
          "Challenges like 75-Day Discipline, First 5K and 10K Steps",
          "Streaks with streak freezes",
          "Trends and muscle balance over 30 days",
        ],
      },
    ],
    results: [],
    link: "https://app.onsiteph.com",
    images: [
      { src: "assets/img/projects/the-one-app/mobile-450.webp", alt: "The One App’s Today screen with the day’s workout and its recovery, load and sleep scores", w: 450, h: 1000 },
      { src: "assets/img/projects/the-one-app/plan-1600.webp", small: "assets/img/projects/the-one-app/plan-800.webp", alt: "Weekly planner screens for editing and adding routines", caption: "The week planner", w: 1600, h: 900, art: true },
      { src: "assets/img/projects/the-one-app/crew-1600.webp", small: "assets/img/projects/the-one-app/crew-800.webp", alt: "Crew leaderboard comparing today’s training load with friends", caption: "Your crew’s training load", w: 1600, h: 900, art: true },
      { src: "assets/img/projects/the-one-app/trends-1600.webp", small: "assets/img/projects/the-one-app/trends-800.webp", alt: "Recovery trend chart and muscle balance ratios over the last 30 days", caption: "Trends and muscle balance", w: 1600, h: 900, art: true },
    ],
  },
];
