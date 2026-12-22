import { OFFICE } from "@/lib/ledger-media";
import { MEDIA } from "@/lib/aldergate-data";

export interface Note {
  slug: string;
  tag: string;
  title: string;
  date: string;
  image: string;
  alt: string;
  intro: string;
  sections: readonly {
    title: string;
    text: readonly string[];
    list?: readonly string[];
    quote?: string;
  }[];
}

/** General notes for US small businesses, kept short of personal advice. */
export const NOTES: readonly Note[] = [
  {
    slug: "switch-accountants-without-losing-a-month",
    tag: "Switching",
    title: "How to switch accountants without losing a month",
    date: "Sep 4, 2026",
    image: OFFICE.SIGNING_LETTER,
    alt: "Two people signing a letter at a desk",
    intro: "Most people expect this to be awkward and slow. It is one letter from you, and the two firms sort out the rest.",
    sections: [
      {
        title: "What you actually do",
        text: ["You sign a short letter that lets your old accountant share your files with the new one. That is the whole of your part."],
        quote: "People put this off for months expecting a difficult conversation. There is no conversation. There is a letter.",
      },
      {
        title: "What happens behind it",
        text: ["We ask for the last return, the closing numbers and the payroll records. Then we reconnect the bank and check that the opening numbers match the last return filed."],
        list: [
          "Opening numbers matched to the last return",
          "Any missing returns found and dated",
          "Payroll records carried across",
          "A list of anything missing, sent to you",
        ],
      },
      {
        title: "When to do it",
        text: ["Just after a year end is cleanest, because the old firm has finished a full set. The start of a quarter is second best. If things are going badly now, don't wait for a tidy date."],
      },
    ],
  },
  {
    slug: "selling-into-another-state",
    tag: "Sales tax",
    title: "Selling into another state without a nasty surprise",
    date: "Aug 12, 2026",
    image: OFFICE.NUMBERS_ON_SCREEN,
    alt: "Two accountants checking a spreadsheet on a screen",
    intro: "You can owe sales tax in a state you have never set foot in. Here is how to see it coming.",
    sections: [
      {
        title: "Two ways to owe",
        text: ["The first is being there: an office, a warehouse, a person or stock on a shelf. The second is selling enough there. Since a Supreme Court case in 2018, states can ask remote sellers to collect tax once sales pass a limit, and in many states that limit is $100,000 a year."],
      },
      {
        title: "Check it four times a year",
        text: ["Pull your sales by state each quarter and look at the top five. If one is close to its limit, register before you cross it."],
        list: ["Sales by state for the last twelve months", "Where your stock is stored", "Where your team works from"],
      },
      {
        title: "Don't collect before you register",
        text: ["Collecting tax without a permit causes its own trouble. Register first, switch it on in your shop second, and file even in months with no sales if the state asks for it."],
        quote: "Register first. Switch it on second.",
      },
    ],
  },
  {
    slug: "five-minute-receipt-habit",
    tag: "Habits",
    title: "The five-minute receipt habit that saves your April",
    date: "Jul 21, 2026",
    image: OFFICE.PAPER_STACKS,
    alt: "Sorting stacks of paper on a white desk",
    intro: "Nobody enjoys a shoebox. The fix is small, and it works because it is boring.",
    sections: [
      {
        title: "Pick one moment",
        text: ["Friday, before lunch. Open your phone, photograph the week's paper receipts and forward the email ones. Five minutes, then you are done."],
      },
      {
        title: "Say what it was for",
        text: ["A receipt shows what you paid. It rarely shows why. One line is enough: who you met, or which job it was for."],
        quote: "A receipt shows what you paid. It rarely shows why.",
      },
      {
        title: "Keep the card separate",
        text: ["One card for the business, one for home. It is the single change that saves the most time later."],
      },
    ],
  },
  {
    slug: "what-to-put-aside-for-tax",
    tag: "Tax",
    title: "What to put aside for tax when income moves every month",
    date: "Jun 9, 2026",
    image: MEDIA.CPA_AT_DESK,
    alt: "An accountant writing at a desk beside shelves of files",
    intro: "A fixed amount never fits when your income goes up and down. A share of each payment does.",
    sections: [
      {
        title: "Work in shares, not amounts",
        text: ["Each time you are paid, move the same share into a separate account. The right share depends on your profit, your state and your household, so work it out once with someone who can see the whole picture."],
      },
      {
        title: "Know the four dates",
        text: ["If tax isn't taken out before you are paid, the IRS usually expects estimates four times a year."],
        list: ["Mid April", "Mid June", "Mid September", "Mid January"],
      },
      {
        title: "Check it at the half year",
        text: ["By June you know how the year is going. If it is better than last year, raise the share then. Finding out in April is what hurts."],
        quote: "Move the money the day it lands. It was never yours to spend.",
      },
    ],
  },
  {
    slug: "hiring-your-first-employee",
    tag: "Payroll",
    title: "Hiring your first employee without breaking payroll",
    date: "May 18, 2026",
    image: OFFICE.GROWING_TEAM,
    alt: "An office team celebrating together",
    intro: "Do these in order and the first payday is uneventful, which is just what you want.",
    sections: [
      {
        title: "Before they start",
        text: ["Get a federal tax ID if you don't have one, register with your state for payroll taxes and take out workers' compensation cover where it is required. Allow two or three weeks."],
        list: ["Federal tax ID", "State payroll registration", "Workers' compensation", "Payroll software"],
      },
      {
        title: "In the first week",
        text: ["They fill in a W-4 for tax and an I-9 to show they can work here. Your part of the I-9 is due within three business days of their first day. Report the new hire to your state as well."],
      },
      {
        title: "The real cost",
        text: ["Wages are not the whole number. You also pay a share of Social Security and Medicare, unemployment tax and insurance. Budget for it before you make the offer."],
        quote: "Work out what the job costs, not only what it pays.",
      },
    ],
  },
  {
    slug: "expenses-people-miss",
    tag: "Tax",
    title: "Expenses people miss, and three they claim by mistake",
    date: "Apr 28, 2026",
    image: OFFICE.LAPTOP_REVIEW,
    alt: "Two people talking over their laptops",
    intro: "The rule is short: ordinary and necessary for your line of work. The trouble is at the edges.",
    sections: [
      {
        title: "Often missed",
        text: ["These are small on their own and add up over a year."],
        list: ["Bank and card fees", "Software you pay for yearly", "Miles driven for work, not commuting", "Training for the work you already do"],
      },
      {
        title: "Claimed by mistake",
        text: ["These come up again and again, and they are the first things anyone checks."],
        list: ["Everyday clothes, even if you only wear them to work", "Your trip from home to your regular workplace", "Parking and speeding tickets"],
      },
      {
        title: "When you are not sure",
        text: ["Keep the receipt, write one line about why, and ask. A question costs nothing here."],
        quote: "Keep the receipt, write one line, and ask.",
      },
    ],
  },
  {
    slug: "read-your-monthly-report",
    tag: "Reports",
    title: "How to read your monthly report in four minutes",
    date: "Mar 17, 2026",
    image: OFFICE.HANDING_OVER,
    alt: "A woman handing a report to a colleague",
    intro: "You don't need to read every line. Four numbers tell you most of what you need to know.",
    sections: [
      { title: "Start at the bottom", text: ["Look at profit first, then ask whether it is higher or lower than the same month last year. One month on its own says very little."] },
      {
        title: "Then these three",
        text: ["If one of them surprises you, that is your question for the call."],
        list: ["Cash in the bank today", "Money customers still owe you", "What is set aside for tax"],
        quote: "If a number surprises you, that is the one to ask about.",
      },
    ],
  },
  {
    slug: "stock-count-without-closing",
    tag: "Stock",
    title: "Counting stock without closing for the day",
    date: "Feb 10, 2026",
    image: OFFICE.BOOKS_AT_DESK,
    alt: "Two bookkeepers going through folders at a desk",
    intro: "A full count once a year is slow and usually wrong. A little every week is quicker and better.",
    sections: [
      { title: "Count one shelf a week", text: ["Split the room into twelve parts and count one each week. Everything gets checked four times a year, and nobody works a weekend."] },
      {
        title: "Write down the reason",
        text: ["When the count is off, note why. Three or four reasons will explain nearly all of it."],
        list: ["Damaged and thrown away", "Sent out but never billed", "Put on the wrong shelf"],
        quote: "The difference matters less than the reason for it.",
      },
    ],
  },
  {
    slug: "before-you-sign-a-lease",
    tag: "Planning",
    title: "Three numbers to check before you sign a lease",
    date: "Jan 20, 2026",
    image: MEDIA.HERO_ARCHITECTURE,
    alt: "Office towers seen from the street",
    intro: "The rent is the easy part. These three are what people wish they had looked at first.",
    sections: [
      {
        title: "The three numbers",
        text: ["Work them out before you see the space, while you can still walk away."],
        list: ["The full monthly cost, with taxes, insurance and upkeep", "How many months of it you could pay with no sales", "What it costs to leave early"],
      },
      { title: "Try a bad year", text: ["Take last year's sales, cut them by a fifth and see whether the lease still works. If it does, sign with an easy mind."], quote: "Cut last year's sales by a fifth. Does it still work?" },
    ],
  },
];

/** Read time from the real word count, at 200 words a minute. */
export function minutesFor({ intro, sections }: Note) {
  const text = [intro, ...sections.flatMap((s) => [s.title, ...s.text, ...(s.list ?? []), s.quote ?? ""])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
