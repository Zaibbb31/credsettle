export type Post = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** The words drawn large on the cover, sized to the width of the cover. */
  cover: { lines: string[]; size: string; tone: "navy" | "sun" | "tint" | "line"; image: string };
  answer: string;
  /** Lists are ticked unless they are things to avoid or steps in order. */
  sections: { title: string; text: string[]; list?: string[]; kind?: "avoid" | "order" }[];
  /** Words the reader can send as they are. */
  say: { to: string; text: string };
  /** The service this post belongs to. */
  service: string;
};

export const POSTS: Post[] = [
  {
    slug: "can-recovery-agents-call-at-night",
    title: "Can recovery agents call you at night?",
    summary: "The hours they must keep, what they can never do, and how to complain when they cross the line.",
    topic: "Recovery calls",
    cover: { lines: ["8 am", "to 7 pm"], size: "19cqi", tone: "navy", image: "/blog/recovery-calls.jpg" },
    answer: "No. Under RBI rules, recovery calls and visits should happen only between 8 am and 7 pm, unless you agreed to another time.",
    sections: [
      {
        title: "What an agent is allowed to do",
        text: [
          "An agent can call you, remind you about the dues and ask when you will pay. An agent can also visit you at a decent hour.",
          "They must tell you who they are and which lender sent them. On a visit, ask to see their ID card and authorisation letter.",
        ],
      },
      {
        title: "What an agent can never do",
        text: ["Owing money does not take away your dignity. These are out of bounds for anyone collecting a loan:"],
        list: ["Threaten you or use abusive language", "Shame you in front of neighbours or colleagues", "Pretend to be police or a court officer", "Discuss your loan with people who have nothing to do with it", "Call again and again to frighten you"],
        kind: "avoid",
      },
      {
        title: "Keep a record from today",
        text: [
          "A complaint with dates is much stronger than one without. Note the time, the number and what was said. Save messages and call recordings.",
          "A notebook is enough. Five clear entries can do more than fifty angry calls.",
        ],
      },
      {
        title: "How to complain, step by step",
        text: [
          "Write to your lender’s grievance officer first and keep the complaint number. The lender is responsible for its agents.",
          "If you get no reply in 30 days, or the reply is not fair, you can complain to the RBI Ombudsman at cms.rbi.org.in. It is free. Do it within 90 days after that.",
          "If someone threatens to hurt you, do not wait for any of this. Call the police on 112.",
        ],
      },
    ],
    say: { to: "The agent", text: "Please share your name, your agency and your authorisation letter. Call me only between 8 am and 7 pm. I am keeping a record of this call." },
    service: "nbfc-loan-settlement",
  },
  {
    slug: "settled-or-closed-on-your-credit-report",
    title: "“Settled” or “closed”: one word that follows you",
    summary: "Both mean the bank has stopped asking. Only one looks good to the next lender.",
    topic: "Credit report",
    cover: { lines: ["Settled", "is not", "closed"], size: "21cqi", tone: "sun", image: "/blog/settled-vs-closed.jpg" },
    answer: "“Closed” means you paid everything. “Settled” means the bank accepted less. Settled ends the debt, but it can make new loans harder to get for years.",
    sections: [
      {
        title: "What each word tells a lender",
        text: [
          "Closed says you borrowed and paid it all back. Settled says you could not, and the lender agreed to take a smaller amount.",
          "There is a third word, “written off”. It means the bank has stopped expecting the money in its books. You still owe it.",
        ],
      },
      {
        title: "How long the mark stays",
        text: [
          "Most guides say around seven years, though the exact time depends on the credit bureau. Its effect gets weaker as you add newer, cleaner history.",
          "Your score will likely fall. If you have already missed many EMIs, much of that damage may have happened before the settlement.",
        ],
      },
      {
        title: "When settling still makes sense",
        text: ["A settled mark is a cost. It is worth paying when the other choice is worse:"],
        list: ["You cannot pay in full, even with a lower EMI", "The dues are growing faster than you can pay", "You can arrange one lump sum, but not the full amount", "You do not need a big loan in the next few years"],
      },
      {
        title: "Can “settled” become “closed”?",
        text: [
          "Yes, in many cases. You can later pay the amount the bank had waived, get a fresh no‑dues letter and ask the lender to update your report.",
          "Check your report a month or two later. If it still says settled, raise a dispute with the credit bureau and attach the letter.",
        ],
      },
    ],
    say: { to: "Your bank", text: "I want to pay the amount that was waived in my settlement. Please confirm the figure in writing, and that you will report my account as closed after I pay." },
    service: "personal-loan-settlement",
  },
  {
    slug: "what-a-settlement-letter-should-say",
    title: "Do not pay until the letter says this",
    summary: "Six things to find in a settlement letter before a single rupee leaves your account.",
    topic: "Paperwork",
    cover: { lines: ["Read", "before", "you pay"], size: "20cqi", tone: "tint", image: "/blog/settlement-letter.jpg" },
    answer: "Pay only after you have a letter from the lender itself with your account number, the final amount, the last date and a clear line that nothing more is owed.",
    sections: [
      {
        title: "The six things to look for",
        text: ["Keep the letter in one hand and this list in the other. Every point should be there:"],
        list: ["The lender’s name and an official letterhead or email", "Your name and the correct loan account number", "The exact settlement amount", "The last date to pay, or each date if it is in parts", "The words “full and final settlement”", "A promise of a no‑dues letter once you have paid"],
      },
      {
        title: "Warning signs",
        text: [
          "A photo of a letter on WhatsApp is not enough. Neither is a promise on a call. Ring the bank’s official number and ask if the offer is real.",
          "Walk away if anyone asks you to pay into a personal account or a personal UPI ID, or in cash.",
        ],
      },
      {
        title: "How to pay it",
        text: [
          "Pay from your own bank account to the lender’s loan account. Avoid cash. Keep the receipt with the letter.",
          "Pay a few days early. A failed transfer on the last day can cost you the whole offer.",
        ],
      },
      {
        title: "After you have paid",
        text: [
          "Ask for the no‑dues letter, also called an NOC. Collect any cheques and papers you gave the lender, and cancel the auto-debit.",
          "Then check your credit report. Keep all of it safe for years. If an old loan comes back to life, that letter is your answer.",
        ],
      },
    ],
    say: { to: "Your bank", text: "I am ready to pay. Please send the settlement letter from your official email, with my account number, the full and final amount and the last date. I will pay after I receive it." },
    service: "business-loan-settlement",
  },
  {
    slug: "credit-card-minimum-due-trap",
    title: "The minimum due is built to keep you paying",
    summary: "We did the maths on a ₹1,00,000 card bill. After paying ₹5,000, you still owe almost all of it.",
    topic: "Credit cards",
    cover: { lines: ["₹5,000 paid.", "₹870 gone."], size: "13cqi", tone: "line", image: "/blog/minimum-due-trap.jpg" },
    answer: "The minimum due keeps your card out of default, but most of it goes to interest and tax. On a ₹1,00,000 balance, a ₹5,000 payment may cut the debt by only about ₹870.",
    sections: [
      {
        title: "The maths, in four lines",
        text: ["Take a card with ₹1,00,000 unpaid, interest of 3.5% a month and a minimum due of 5%. Your card may differ, so check your statement."],
        list: ["You pay ₹5,000", "Interest takes ₹3,500", "GST on that interest takes ₹630", "Only ₹870 comes off what you owe"],
        kind: "order",
      },
      {
        title: "Why new spending makes it worse",
        text: [
          "When you carry a balance, most cards also drop the interest-free days. Your next grocery bill can start costing interest from the day you swipe.",
          "So the first step is simple. Stop using the card until it is under control.",
        ],
      },
      {
        title: "Better moves, in order",
        text: ["Start at the top. Go to the next one only if you cannot manage the one before it:"],
        list: ["Pay the full bill, even if you use some savings", "Turn the balance into EMIs at a lower rate", "Take a cheaper loan from a known bank to clear the card", "Ask for a one-time settlement"],
        kind: "order",
      },
      {
        title: "When settlement enters the picture",
        text: [
          "If you are using one card to pay another, or you have already missed payments for months, the first three may be out of reach.",
          "That is when a settlement is worth a conversation. It will show on your credit report, but it stops the bill from growing.",
        ],
      },
    ],
    say: { to: "Your card company", text: "I cannot clear my full balance. Please tell me the EMI options on my outstanding, with the interest rate, fees and total cost for each." },
    service: "credit-card-settlement",
  },
  {
    slug: "what-to-do-when-an-emi-bounces",
    title: "Your EMI bounced. Here is your first week.",
    summary: "One missed EMI is a small problem. What you do in the next seven days keeps it that way.",
    topic: "Missed EMIs",
    cover: { lines: ["Day 1", "to day 7"], size: "19cqi", tone: "sun", image: "/blog/emi-bounced.jpg" },
    answer: "Pay it as soon as you can and tell the bank before they chase you. If you cannot pay, ask in writing for more time or a smaller EMI.",
    sections: [
      {
        title: "Day 1: find out why",
        text: [
          "It may only be timing. If your salary came a day late, pay the EMI by hand from the bank’s app and save the receipt.",
          "Expect a bounce charge from the lender, and perhaps one from your own bank. If the charge is wrong, ask for it back.",
        ],
      },
      {
        title: "Days 2 and 3: be honest about next month",
        text: ["Write down what comes in and what must go out. Then ask one question: can I pay the next EMI on time?", "If yes, you are done. If no, it is better to act now than after three missed payments."],
      },
      {
        title: "Days 4 to 7: write to the bank",
        text: ["Banks have more to offer a borrower who writes first. You can ask for:"],
        list: ["A later EMI date that suits your salary", "A longer term, so each EMI is smaller", "A short break from payments", "Bounce charges to be waived"],
      },
      {
        title: "The letter you must never ignore",
        text: [
          "If a cheque bounces, the lender can send a legal notice. You then have 15 days from receiving it to pay. After that, they can file a criminal complaint. A failed auto-debit can be treated in a similar way.",
          "So open every letter. If it mentions Section 138 or Section 25, show it to a lawyer the same day.",
        ],
      },
    ],
    say: { to: "Your bank", text: "My EMI for this month did not go through because my income has changed. I want to keep paying. Please tell me my options for a smaller EMI or a longer term." },
    service: "personal-loan-settlement",
  },
  {
    slug: "loan-app-threats-what-to-do",
    title: "A loan app is threatening you. Do these things now.",
    summary: "How to lock your phone down, save the proof and report them, in the right order.",
    topic: "Loan apps",
    cover: { lines: ["Save it.", "Block it.", "Report it."], size: "20cqi", tone: "navy", image: "/blog/loan-app-threats.jpg" },
    answer: "Do not pay in panic. Save the proof, take away the app’s permissions, tell your family, and report it on 1930 or cybercrime.gov.in.",
    sections: [
      {
        title: "First ten minutes: save the proof",
        text: ["Take screenshots before anything gets deleted. You will need them later:"],
        list: ["Every threat, with the number and time", "The app’s name and its page in the app store", "Your loan amount and what you actually received", "Every payment you have made"],
      },
      {
        title: "Then close the door",
        text: [
          "Open your phone settings and remove the app’s access to contacts, photos, camera and location. Then uninstall it.",
          "RBI’s digital lending rules say lending apps should not reach into your contacts, call logs or photos. An app that did so has already broken them.",
        ],
      },
      {
        title: "Tell people before they do",
        text: [
          "Their power is your silence. Send one short message to family and close friends. Once people know, the threat loses its force.",
          "If you feel you cannot cope, please talk to someone right away. Tele-MANAS on 14416 is free and open day and night.",
        ],
      },
      {
        title: "Report it in the right place",
        text: ["Use the one that fits. You can use more than one:"],
        list: ["Blackmail or edited photos: 1930 or cybercrime.gov.in", "Someone at your door: police on 112", "A registered lender behaving badly: its grievance officer, then the RBI Ombudsman", "A company that seems illegal: RBI’s Sachet portal"],
      },
    ],
    say: { to: "Family and friends", text: "A fake loan app has my contacts and may send you messages or photos about me. Please do not reply or pay. Take a screenshot, send it to me and block the number." },
    service: "loan-app-settlement",
  },
];
