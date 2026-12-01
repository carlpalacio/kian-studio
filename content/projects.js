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
    clientLink clients only: the client's own address. Fill it in together with clientName, once they have said yes:
               its button shows only when both are set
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
    link: "",
    clientLink: "",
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
    line: "Stays, billing and owners for a condo and hotel developer",
    forWho: "A condo and hotel developer",
    clientName: "",
    tags: ["Hospitality", "Property", "Bookings", "Billing"],
    status: "In daily use",
    builtWith: "Next.js, TypeScript, Prisma, SQLite",
    worksOn: "Phones, tablets & laptops",
    accent: "#ff385c",
    summary: "A condo, its rental units and its owners, run from one place. Guests book a free unit straight from a picture of the building, owners log in with their unit number to see and pay their bills, and the office runs billing, stays and the day\u2019s checks.",
    sections: [
      {
        heading: "Book it on the building",
        body: "Guests see the building itself. Floors with a free unit for their dates light up, and a tap shows each unit with its size, guests, price and a Book button.",
        points: [
          "Stays by the night or by the month",
          "Event hall by the hour, car park slots to rent or buy",
          "Requests wait for the office, with the dates held",
          "Guests log in with their mobile number to follow their stays",
        ],
      },
      {
        heading: "Bills that add up",
        body: "Monthly bills come out of four steps: choose the units, tick the charges, type the meter readings, then send. Shared repairs are split across the units that pay for them.",
        points: [
          "Dues, power, water, assessments and fees on one statement",
          "Late fees added on their own",
          "Printed one per A4 page, with what\u2019s printed marked",
          "Owners pay with a photo of the receipt, and staff confirm it",
        ],
      },
      {
        heading: "Every role, its own view",
        body: "Staff see the same building floor by floor, by occupancy, revenue, repairs or check-ins. The CEO sees every figure, admins run bookings and billing, the site keeper runs the day from a phone, and owners see their own unit.",
        points: [
          "Today\u2019s arrivals and departures, with check-in and check-out",
          "Pool log, checklist, visitors and incidents for the site keeper",
          "Profit and costs for every rental unit",
          "Every change logged, with who did it and when",
        ],
      },
    ],
    results: [],
    link: "",
    clientLink: "",
    note: "All screens use made-up demo data, and the building is a stand-in drawing. The names, units, guests and amounts are not the client\u2019s.",
    images: [
      { src: "assets/img/projects/inest/building-1600.jpg", small: "assets/img/projects/inest/building-800.jpg", alt: "Inest\u2019s booking website: a drawing of a condo tower with the floors that have a free unit for the chosen dates outlined in gold, beside the date and guest search", w: 1600, h: 1000 },
      { src: "assets/img/projects/inest/owner-phone-780.jpg", alt: "An owner\u2019s home page on a phone: the total unpaid with a Pay button, the latest bills and announcements", caption: "Owners see and pay their bills", w: 780, h: 1688 },
      { src: "assets/img/projects/inest/tower-1600.jpg", small: "assets/img/projects/inest/tower-800.jpg", alt: "The staff Tower view: one floor lit up on the building picture, occupancy for each floor, and that floor\u2019s units laid out beside it by state", caption: "Every floor, and the units on it", w: 1600, h: 1000 },
      { src: "assets/img/projects/inest/rentals-1600.jpg", small: "assets/img/projects/inest/rentals-800.jpg", alt: "The rental desk: stays waiting for approval, and today\u2019s arrivals, departures and guests staying, with amounts still to pay", caption: "Approvals, arrivals and departures", w: 1600, h: 1000 },
      { src: "assets/img/projects/inest/billing-1600.jpg", small: "assets/img/projects/inest/billing-800.jpg", alt: "Condo billing: billed, paid, collected, unpaid and overdue totals for the month, and the bills still to print", caption: "The month\u2019s bills: billed, collected, overdue", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "receipts",
    forClient: true,
    title: "Receipts portal",
    line: "BIR receipts for a mall group",
    forWho: "A mall group",
    clientName: "",
    tags: ["Receipts", "BIR", "Retail", "Finance"],
    status: "Live",
    builtWith: "Next.js, React, Prisma, SQLite, OCR",
    worksOn: "Phones & laptops",
    accent: "#a9b8ff",
    summary: "Receipt photos in, BIR records out. Staff scan a QR code and photograph their receipts, and each one is read, turned into a PDF and BIR text, filed under the right company and mall, and checked before it reaches the office.",
    sections: [
      {
        heading: "Scan, snap, send",
        body: "Each staff member gets a QR code for their mall. They scan it once and take photos, with no app and no password. A long receipt can go in as several photos, and a weak signal never loses one.",
        points: [
          "Personal QR codes, or a shared one with a 4-digit PIN",
          "Several photos for one long receipt",
          "Photos wait on the phone and send again on their own",
          "Each person sees their own receipts and where they stand",
        ],
      },
      {
        heading: "Read and filed on its own",
        body: "Every photo is straightened, cropped and read on the server: supplier, TIN, receipt number, date, VAT and total. The receipt then becomes a PDF and BIR text, filed under its company and mall.",
        points: [
          "Text read on our own server, nothing sent outside",
          "A PDF and BIR text for every receipt",
          "Filed by TIN branch, company name, mall and address",
          "Expense category picked automatically, and corrections are remembered",
        ],
      },
      {
        heading: "Checked before it counts",
        body: "Duplicates, VAT that isn\u2019t 12%, missing TINs, gaps in receipt numbers and receipts sent through the wrong mall\u2019s QR are all flagged for a second look.",
        points: [
          "Possible duplicates shown side by side",
          "Every flag marked OK or rejected, with a note",
          "Daily, weekly, monthly and quarterly summaries as PDF or Excel",
          "Every upload, edit and export in the activity log",
        ],
      },
    ],
    results: [],
    link: "",
    clientLink: "",
    note: "All screens use made-up demo data and are shown without the client\u2019s branding. The companies, malls, people, TINs and receipts are not the client\u2019s.",
    images: [
      { src: "assets/img/projects/receipts/uploads-1600.jpg", small: "assets/img/projects/receipts/uploads-800.jpg", alt: "The upload list: made-up receipts with supplier, TIN, receipt number, sender and mall, category, total, VAT and status", w: 1600, h: 1000 },
      { src: "assets/img/projects/receipts/phone-780.jpg", alt: "The staff phone page with two receipts ready to send, one of them taken as two photos", caption: "Snapping receipts on a phone", w: 780, h: 1688 },
      { src: "assets/img/projects/receipts/receipt-1600.jpg", small: "assets/img/projects/receipts/receipt-800.jpg", alt: "One receipt with its photo, the text read from it and its details, filed under its company and mall with two checks open", caption: "Each receipt read, filed and checked", w: 1600, h: 1000 },
      { src: "assets/img/projects/receipts/review-1600.jpg", small: "assets/img/projects/receipts/review-800.jpg", alt: "The review page showing a possible duplicate side by side with the receipt it matches", caption: "Possible duplicates, side by side", w: 1600, h: 1000 },
      { src: "assets/img/projects/receipts/company-1600.jpg", small: "assets/img/projects/receipts/company-800.jpg", alt: "A company\u2019s totals for each mall, and the TIN, names and addresses that identify its receipts", caption: "Totals by company and mall", w: 1600, h: 1000 },
      { src: "assets/img/projects/receipts/summaries-1600.jpg", small: "assets/img/projects/receipts/summaries-800.jpg", alt: "The export page with Excel, PDF and text downloads, and the daily, weekly, monthly and quarterly summary choices", caption: "Exports and summaries, PDF or Excel", w: 1600, h: 1000 },
    ],
  },
  {
    slug: "oncon",
    title: "OnCon",
    line: "Construction project tracking",
    tags: ["Construction", "Projects", "Field reports"],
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
    tags: ["Coffee", "Recipes", "Hospitality"],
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
    line: "Training app for coaches and the people they train",
    tags: ["Fitness", "Coaching", "Mobile app"],
    status: "Live",
    builtWith: "Python, SQLite, JavaScript",
    worksOn: "Phones, added to the home screen",
    accent: "#2547e8",
    summary: "Training, food and recovery in one app, with a coach when you have one. Coaches build workout and meal plans and send them to their groups, and athletes train, log each day and see how well they are recovering. Invite only for now.",
    sections: [
      {
        heading: "Coaches plan, athletes follow",
        body: "Approved coaches build workout and meal plans day by day and send them to a group or to one person. Nothing starts until the athlete accepts it.",
        points: [
          "Sets, reps, weight, rest and a note for each exercise",
          "Meal plans with calories, protein, carbs and fat",
          "Send to a group or by username, with a start date and a message",
          "Done and missed for every athlete over the last seven days",
        ],
      },
      {
        heading: "Train with the plan",
        body: "The coach\u2019s workout for the day is on the athlete\u2019s Today screen. Start it for a live session with every set, a rest timer and new personal bests.",
        points: [
          "A library of six proven splits, or build your own",
          "98 activities, with GPS routes for runs and rides",
          "A muscle map and volume over time",
          "Mark the day done or not done in one tap",
        ],
      },
      {
        heading: "Recover and refuel",
        body: "Recovery, load and sleep scores are worked out from what you log. After every workout, a recovery plan says what to eat, how much to drink and how long to sleep.",
        points: [
          "Morning check-in for sleep, energy and soreness",
          "Food log with local dishes and barcode scanning",
          "A calorie target that adjusts to your body, goal and training",
          "Trends, muscle balance and a weekly report",
        ],
      },
      {
        heading: "Keep going together",
        body: "Friends see each other\u2019s load, streak and latest workout, and nothing more. Challenges and streaks keep the habit going.",
        points: [
          "Challenges like 75-Day Discipline, First 5K and 10K Steps",
          "Streaks with streak freezes",
          "Groups that a coach runs",
        ],
      },
    ],
    results: [],
    link: "https://app.onsiteph.com",
    note: "All screens use made-up people and numbers on a test copy. The wide pictures show three phone screens side by side.",
    images: [
      { src: "assets/img/projects/the-one-app/cover-1600.jpg", small: "assets/img/projects/the-one-app/cover-800.jpg", alt: "Three phone screens: a coach\u2019s athletes with their done and missed days, an athlete\u2019s Today screen with the coach\u2019s workout, and a live session with sets and a rest timer", w: 1600, h: 1000, art: true },
      { src: "assets/img/projects/the-one-app/today-780.jpg", alt: "An athlete\u2019s Today screen with the coach\u2019s workout for the day and the recovery, load and sleep scores", caption: "Today, with the coach\u2019s workout", w: 780, h: 1688 },
      { src: "assets/img/projects/the-one-app/coaching-1600.jpg", small: "assets/img/projects/the-one-app/coaching-800.jpg", alt: "A coach building a workout plan and sending it to a group with a message, and an athlete with a meal plan to accept and the day\u2019s workout to log", caption: "Plans from coach to athlete", w: 1600, h: 1000, art: true },
      { src: "assets/img/projects/the-one-app/training-1600.jpg", small: "assets/img/projects/the-one-app/training-800.jpg", alt: "The rest timer between sets, the recovery plan after a workout, and the day\u2019s food against a calorie target", caption: "Train, recover, eat", w: 1600, h: 1000, art: true },
      { src: "assets/img/projects/the-one-app/friends-1600.jpg", small: "assets/img/projects/the-one-app/friends-800.jpg", alt: "Friends ranked by today\u2019s load, what a friend can see, and the list of challenges", caption: "Friends and challenges", w: 1600, h: 1000, art: true },
      { src: "assets/img/projects/the-one-app/plan-1600.webp", small: "assets/img/projects/the-one-app/plan-800.webp", alt: "Weekly planner screens for editing and adding routines", caption: "The week planner", w: 1600, h: 900, art: true },
      { src: "assets/img/projects/the-one-app/trends-1600.webp", small: "assets/img/projects/the-one-app/trends-800.webp", alt: "Recovery trend chart and muscle balance ratios over the last 30 days", caption: "Trends and muscle balance", w: 1600, h: 900, art: true },
    ],
  },
];
