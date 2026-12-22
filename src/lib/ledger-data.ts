import { OFFICE } from "@/lib/ledger-media";

/**
 * Words and sample figures for the Premium page.
 * Every price, count and review here is made up for the concept demo.
 */
export const AUDIENCES = [
  { title: "Solo owners", line: "Consultants, designers and agents working alone.", image: OFFICE.SOLO_OWNER },
  { title: "Partnerships", line: "Two or three owners who need one clear set of books.", image: OFFICE.TWO_PARTNERS },
  { title: "Growing teams", line: "First hires, a new office and payroll to run.", image: OFFICE.GROWING_TEAM },
] as const;

export interface Service {
  slug: string;
  title: string;
  price: string;
  unit: string;
  text: string;
  tags: readonly string[];
  image: string;
  alt: string;
  headline: string;
  body: readonly string[];
  included: readonly string[];
  leftOut: string;
  month: readonly (readonly [when: string, title: string, text: string])[];
  faqs: readonly (readonly [question: string, answer: string])[];
}

export const SERVICES: readonly Service[] = [
  {
    slug: "monthly-bookkeeping",
    title: "Monthly bookkeeping",
    price: "$400",
    unit: "per month",
    text: "We collect the receipts, match them to the bank and send a one-page report by the fifth business day.",
    tags: ["Up to 300 transactions", "Solo owners", "Shops", "Studios"],
    image: OFFICE.BOOKS_AT_DESK,
    alt: "Two bookkeepers going through folders at a desk",
    headline: "Books that are done before you think about them",
    body: [
      "You send receipts as they happen, by photo or by email. We match them to your bank and card activity every week, so nothing piles up for the end of the month.",
      "By the fifth business day you get one page: what came in, what went out, what is left and how much of it belongs to the tax office.",
    ],
    included: [
      "Bank and card activity matched weekly",
      "Receipts chased for you",
      "Sales and purchases sorted into the right accounts",
      "One-page report by the fifth business day",
      "A set-aside figure for tax",
      "Email and phone questions",
    ],
    leftOut: "Tax returns, payroll and sales tax filings. These are priced separately.",
    month: [
      ["Every week", "Receipts in", "You send photos or forward emails. We ask about anything missing."],
      ["By the 1st", "Bank matched", "Every payment is tied to a receipt or a question for you."],
      ["By the 3rd", "Second look", "Someone else on the team checks the month before it closes."],
      ["By the 5th", "Report sent", "One page in plain English, with a call if something looks off."],
    ],
    faqs: [
      ["Which software do you use?", "QuickBooks Online or Xero. If you already use one of them, we stay in it."],
      ["What if I lose a receipt?", "We note it, and ask the shop or the card company for a copy where we can. You decide on anything that is left."],
      ["How do I send receipts?", "Take a photo or forward the email. There is one address for everything."],
      ["Can you fix last year too?", "Yes. We quote the catch-up work once, on its own, so your monthly fee stays the same."],
    ],
  },
  {
    slug: "business-tax-returns",
    title: "Business tax returns",
    price: "$1,200",
    unit: "per year",
    text: "Federal and state returns, prepared from books we already know. You review a plain summary before anything is filed.",
    tags: ["LLC", "S corp", "C corp", "Partnership"],
    image: OFFICE.SIGNING_RETURNS,
    alt: "Two people signing papers side by side",
    headline: "A tax return with no surprises in it",
    body: [
      "Because we keep an eye on your numbers all year, the return is mostly a matter of checking. You will already know roughly what is owed.",
      "Before we file, you get a short summary of what changed since last year and why. Nothing goes to the IRS until you have said yes.",
    ],
    included: [
      "Federal business return",
      "One state return",
      "Quarterly estimate reminders",
      "A plain summary before filing",
      "Electronic filing and confirmation",
      "Help with letters about that return",
    ],
    leftOut: "Personal returns and extra states. We quote those up front.",
    month: [
      ["January", "Papers gathered", "We send one short list. Most of it we already have."],
      ["February", "Return prepared", "We draft it, then a second person reviews it."],
      ["Before the deadline", "You approve", "You read the summary, ask anything and sign."],
      ["After filing", "Next year set", "We work out your quarterly estimates for the year ahead."],
    ],
    faqs: [
      ["When are business returns due?", "For most calendar-year businesses, partnerships and S corps file in mid March and C corps in mid April."],
      ["Do I need an extension?", "Sometimes it is sensible. An extension gives you more time to file, not more time to pay, so we estimate the bill first."],
      ["Should I become an S corp?", "It depends on your profit and what you pay yourself. We run the numbers both ways before you decide."],
      ["Can you take over from my current accountant?", "Yes. We ask them for last year's return and the files, so you don't have to."],
    ],
  },
  {
    slug: "payroll",
    title: "Payroll",
    price: "$8",
    unit: "per payslip",
    text: "Pay runs, withholding and year-end forms. New hires are set up before their first payday.",
    tags: ["W-2 and 1099", "Direct deposit", "Several states"],
    image: OFFICE.TEAM_TALK,
    alt: "Six colleagues talking in a circle",
    headline: "Payroll that runs quietly in the background",
    body: [
      "Payroll should be one less thing on your mind. We work out pay, withholding and payroll taxes each pay period, and get the filings in.",
      "Tell us when someone joins, leaves or gets a raise. We handle what follows from it.",
    ],
    included: [
      "Pay runs every week, two weeks or month",
      "Direct deposit and payslips",
      "Federal and state withholding",
      "Quarterly payroll filings",
      "New hire setup",
      "W-2 and 1099 forms in January",
    ],
    leftOut: "Monthly bookkeeping, tax returns and benefits advice. These are priced separately.",
    month: [
      ["Four days before", "Hours collected", "You send hours, raises, new starters and anyone leaving."],
      ["Three days before", "Pay worked out", "We calculate pay, tax and deductions, and check them twice."],
      ["Two days before", "You approve", "One list to look over. Reply yes and it is on its way."],
      ["Payday", "Money arrives", "Payslips go out and the payroll taxes are scheduled."],
    ],
    faqs: [
      ["How many people can you pay?", "From one up to fifty. Past that, you will probably want someone in house."],
      ["Do you handle people in other states?", "Yes. We register you with the new state before the first pay run there."],
      ["What about contractors?", "We collect their details, pay them alongside your team and send their 1099s."],
      ["Do I have to change payroll software?", "Not if you are on Gusto or QuickBooks Payroll. Otherwise we move you over between pay runs."],
    ],
  },
  {
    slug: "sales-tax",
    title: "Sales tax",
    price: "$90",
    unit: "per filing",
    text: "We work out which states you owe in, register you there and file on schedule.",
    tags: ["Online shops", "Distributors", "Several states"],
    image: OFFICE.NUMBERS_ON_SCREEN,
    alt: "Two accountants checking a spreadsheet on a screen",
    headline: "Know which states you owe before they write to you",
    body: [
      "Selling into another state can mean collecting its sales tax, even with no office there. The rules turn on how much you sell and where your stock sits.",
      "We check your sales by state each quarter, tell you when you are getting close to a limit and take care of the registration.",
    ],
    included: [
      "A check of where you owe",
      "State registrations",
      "Filing on each state's schedule",
      "Shopify and Square sales matched",
      "Resale certificates kept in order",
      "Help with state letters",
    ],
    leftOut: "Back taxes from before you joined us. We quote those once we have seen the numbers.",
    month: [
      ["By the 5th", "Sales pulled", "We take last month's sales from your shop, by state."],
      ["By the 10th", "Tax checked", "What you collected is compared with what you owe."],
      ["By the 20th", "Returns filed", "Most states want them around now. We file and pay from your account."],
      ["Each quarter", "Limits reviewed", "We look at any new states you may be about to owe in."],
    ],
    faqs: [
      ["I only sell online. Do I still owe?", "Quite possibly. Most states ask online sellers to collect once their sales there pass a set amount."],
      ["Does Shopify do this for me?", "It can work out and collect the tax. Registering and filing is still down to you, and that is the part we do."],
      ["What about marketplaces?", "Large marketplaces usually collect the tax on what they sell for you. We check that it was done."],
      ["I think I should have been collecting already.", "Tell us early. Many states have a way to come forward that costs less than being found."],
    ],
  },
  {
    slug: "fractional-cfo",
    title: "Fractional CFO",
    price: "$1,500",
    unit: "per month",
    text: "A senior person for the big decisions: hiring, borrowing, raising money or buying another business.",
    tags: ["Cash forecast", "Board reports", "Budgets"],
    image: OFFICE.ADVISOR_AND_CLIENT,
    alt: "An advisor going through figures with a client",
    headline: "Someone senior to think it through with",
    body: [
      "You may not need a finance chief every day. You do need one in the week you are signing a lease, hiring five people or talking to a bank.",
      "We build a cash forecast you can read, keep it up to date and sit next to you when the decision comes.",
    ],
    included: [
      "Four hours a month with a partner",
      "A rolling twelve-month cash forecast",
      "A yearly budget and quarterly review",
      "Reports for your board or bank",
      "Help preparing for a loan or a sale",
      "Direct line between meetings",
    ],
    leftOut: "Legal advice and investment advice. We will introduce you to people who do that.",
    month: [
      ["Week one", "Forecast updated", "Last month's real numbers replace the guesses."],
      ["Week two", "We sit down", "An hour on what changed and what is coming."],
      ["Week three", "One question", "We dig into the decision that matters most right now."],
      ["Week four", "Written down", "You get a short note of what was agreed and what is next."],
    ],
    faqs: [
      ["When is it worth it?", "Usually when a decision is bigger than anything you have done before, or when a bank or a board starts asking questions."],
      ["Do I need your bookkeeping as well?", "It helps, because the forecast is only as good as the books. It is not required."],
      ["Can you join meetings with my bank?", "Yes. We prepare the numbers and come along."],
      ["Can I stop after a few months?", "Yes, with thirty days' notice. Some people only need us for one project."],
    ],
  },
];

/** Tax to keep back is a quarter of profit in every sample month. */
export const REPORT_MONTHS = [
  { month: "August", moneyIn: 35900, moneyOut: 19300, note: "A slow month. Two invoices were paid late." },
  { month: "September", moneyIn: 38460, moneyOut: 17620, note: "Better. Both late invoices came in." },
  { month: "October", moneyIn: 42180, moneyOut: 18940, note: "Your best month since spring." },
] as const;

export const TOOLS = ["QuickBooks", "Xero", "Gusto", "Stripe", "Shopify", "Square", "Ramp"] as const;

/** `true` marks the words that end up dark. */
export const STATEMENT: readonly (readonly [string, boolean])[] = [
  ["We are not the cheapest, and we are not an app.", false],
  ["We are four people in New York and Austin", true],
  ["who know your business, pick up the phone, and make sure", false],
  ["nothing surprises you in April.", true],
];

export const STATS = [
  ["10 yrs", "Running the practice"],
  ["1 day", "Usual reply to an email"],
  ["Day 5", "Monthly report arrives"],
  ["$0", "To set up and move over"],
] as const;

export const STEPS = [
  { when: "Day one", title: "A first call", text: "Thirty minutes about your business and what is bothering you." },
  { when: "Week one", title: "Handover", text: "We speak to your last accountant, so you don't have to." },
  { when: "Week three", title: "First clean month", text: "Your books match the bank and the report lands." },
  { when: "Ongoing", title: "A steady rhythm", text: "One report a month and a tax check every quarter." },
] as const;

export const QUOTES = [
  {
    quote: "Quarterly tax used to be a nasty surprise. Now it is a line on a page I already expected.",
    name: "David Chen",
    role: "Managing Director, Northbrook Precision",
  },
  {
    quote: "We went from a messy 24-day close to clean numbers in four. Board meetings got shorter.",
    name: "Claire Morales",
    role: "Co-founder, Kestrel Data Systems",
  },
  {
    quote: "Eleven properties used to eat half my winter. This year I got one tidy binder.",
    name: "Jonathan Mercer",
    role: "Principal, Mercer Ridge Holdings",
  },
] as const;

export const PLANS = [
  { name: "Solo", price: "$400", text: "Owners working alone, under $250k a year" },
  { name: "Company", price: "$950", text: "LLCs and S corps with a small payroll" },
  { name: "Multi-state", price: "$2,400", text: "Teams of up to fifty in several states" },
] as const;

export const PLAN_ROWS = [
  ["Monthly bookkeeping", "Included", "Included", "Included"],
  ["Tax returns", "1 return", "2 returns", "4 returns"],
  ["Sales tax filings", "Not included", "1 state", "Up to 6 states"],
  ["Payroll", "Not included", "Up to 10 people", "Up to 50 people"],
  ["CFO time", "Not included", "Not included", "4 hours a month"],
] as const;

export const RETURNS_BY_YEAR = [
  [2016, 18], [2017, 34], [2018, 52], [2019, 71], [2020, 96],
  [2021, 124], [2022, 158], [2023, 189], [2024, 231], [2025, 267],
] as const;

export const TEAM = [
  { name: "Elena Marsh, CPA", role: "Founder and partner", email: "elena", image: OFFICE.ELENA },
  { name: "Ruth Calloway", role: "Head of bookkeeping", email: "ruth", image: OFFICE.RUTH },
  { name: "Mark Ellison, CPA", role: "Tax lead", email: "mark", image: OFFICE.MARK },
  { name: "Tom Ashworth", role: "Client manager", email: "tom", image: OFFICE.TOM },
] as const;

export const FAQ_PRICING = [
  ["How do you work out which plan I need?", "On the call, from how many transactions you have, how many people you pay and how many states you sell in. It takes about ten minutes, and you get the number in writing."],
  ["What happens if I outgrow my plan?", "We raise it at the next review and agree a new fee from the following month. We never backdate a change."],
  ["Is there a contract?", "It runs month to month with thirty days' notice. There is no exit fee, and your records leave with you."],
  ["Do you charge for phone calls?", "No. Calls and emails are part of the fee."],
  ["What if my books are behind?", "Catch-up work is quoted once, on its own, so it never sits on your monthly fee."],
  ["Can I pay yearly?", "Yes. Most people start monthly and switch at the first review."],
] as const;

export const FAQ_CONTACT = [
  ["Do I have to change accounting software?", "Only if you want to. We work in QuickBooks Online and Xero, and we are happy to stay with what you have."],
  ["My books are two years behind. Is that a problem?", "No. We bring them up to date first, then start the monthly work from a clean page."],
  ["Will I always deal with the same person?", "Yes. You have one named contact, and a second person who knows your file."],
  ["How does the switch from my accountant work?", "You sign one letter. We ask for the files, check the opening numbers and take it from there."],
  ["What happens on the first call?", "We look at last month's bank statement together and tell you plainly what it needs. It takes about thirty minutes."],
] as const;

export const PROMISES = [
  ["A named person", "The same bookkeeper every month, and a backup who knows your file."],
  ["A fixed fee", "Agreed up front and held for twelve months. No clock running."],
  ["One-day replies", "Email or call. You hear back within one business day."],
  ["Early deadlines", "Every filing has our own date, two weeks before the real one."],
] as const;

export const EXTRAS = [
  ["Extra payslips", "Beyond the number in your plan, charged per pay run.", "$8 each"],
  ["Catch-up work", "Past months tidied before we start. Quoted once.", "From $300 a quarter"],
  ["Extra accounts", "Stripe, PayPal or another card added to the monthly match.", "$20 an account"],
  ["New company setup", "State filing, tax ID and bank paperwork handled for you.", "$350 one time"],
] as const;

export const BELIEFS = [
  ["Get it right first", "Numbers should be right the first time, not fixed later."],
  ["Keep it clear", "No jargon, no confusing reports, no unanswered questions."],
  ["Do what we say", "Dates we give you are dates we keep."],
  ["Make it useful", "Your books should help you run the business."],
] as const;

export const mailFor = (person: (typeof TEAM)[number]) => `${person.email}@aldergate-demo.example`;
