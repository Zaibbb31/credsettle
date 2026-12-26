import type { StaticImageData } from "next/image";
import type { IconSvgElement } from "@hugeicons/react";
import { BankIcon, Car01Icon, CreditCardIcon, Money03Icon, SmartPhone01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import personalArt from "@/public/services/personal-loan.webp";
import creditArt from "@/public/services/credit-card.webp";
import businessArt from "@/public/services/business-loan.webp";
import carArt from "@/public/services/car-loan.webp";
import nbfcArt from "@/public/services/nbfc-loan.webp";
import loanArt from "@/public/services/loan-app.webp";

type Pair = { title: string; text: string };

export type Service = {
  slug: string;
  name: string;
  icon: IconSvgElement;
  art: StaticImageData;
  /** The page headline. The second part is highlighted. */
  headline: [string, string];
  lead: string;
  /** The line people remember from the notice, shown on the services page. */
  quote: string;
  /** A sample of what the lender sends. Lines with a meaning are highlighted and explained. */
  notice: {
    from: string;
    title: string;
    chat?: boolean;
    rows?: [string, string][];
    lines: (string | { say: string; means: string })[];
  };
  work: Pair[];
  papers: string[];
  honest: Pair[];
  faqs: Pair[];
  /** The blog post to read next. */
  post: string;
};

export const SERVICES: Service[] = [
  {
    slug: "personal-loan-settlement",
    art: personalArt,
    name: "Personal loan",
    icon: Money03Icon,
    headline: ["Missed a few EMIs?", "Breathe first."],
    lead: "A personal loan has no property behind it. That leaves room to talk, and talking to the bank is our job.",
    quote: "Pay the entire outstanding amount within 7 days.",
    notice: {
      from: "Your bank",
      title: "Overdue notice on your personal loan",
      rows: [
        ["EMIs missed", "3"],
        ["Overdue", "₹37,200"],
      ],
      lines: [
        "Dear customer,",
        { say: "Pay the entire outstanding amount within 7 days", means: "The bank now wants the whole loan, not only the missed EMIs. This is called a recall. You can still reply and negotiate." },
        { say: "Penal charges will continue to apply", means: "The total grows while you wait. Ask for a full break-up, because charges are part of what we negotiate." },
        { say: "Legal action may be initiated", means: "For missed EMIs this is usually a civil claim for money. A bounced cheque or auto-debit is more serious, so answer that notice on time." },
      ],
    },
    work: [
      { title: "Work out what you really owe", text: "We separate the loan itself from the interest, penalties and fees added later." },
      { title: "Put your hardship on record", text: "Job loss, illness or a pay cut. We explain it to the bank with papers, not excuses." },
      { title: "Negotiate one lower payment", text: "We ask for a one-time amount you can manage, and get the offer in writing before you pay." },
    ],
    papers: ["Loan agreement", "Latest loan statement", "Notices and messages", "Proof of what changed"],
    honest: [
      { title: "Your credit report will say “settled”", text: "Lenders read that as less than full payment. New loans can be harder to get for some years." },
      { title: "The bank can say no", text: "No one can force a lender to settle. We tell you early if your case looks weak." },
    ],
    faqs: [
      { title: "Can I go to jail for missing personal loan EMIs?", text: "Not simply for being unable to pay. That is a civil matter. Fraud is different, and so is a bounced cheque or auto-debit, which can lead to a criminal complaint." },
      { title: "Will the bank call my family or office?", text: "Recovery matters should be discussed with you or your guarantor. If agents contact others, keep a record and share it with us." },
      { title: "Should I settle if I can still pay?", text: "Usually not. If a lower EMI or a longer term would fix it, ask your bank for that first. It hurts your credit report less." },
    ],
    post: "what-to-do-when-an-emi-bounces",
  },
  {
    slug: "credit-card-settlement",
    art: creditArt,
    name: "Credit card",
    icon: CreditCardIcon,
    headline: ["Paying every month,", "owing the same?"],
    lead: "Card interest is among the costliest there is. We ask your bank for one final amount that ends it.",
    quote: "Minimum amount due: ₹9,210.",
    notice: {
      from: "Your card company",
      title: "Credit card statement",
      rows: [
        ["Total amount due", "₹1,84,200"],
        ["Late fee", "₹1,300"],
      ],
      lines: [
        { say: "Minimum amount due: ₹9,210", means: "Paying only this keeps the account regular, but most of it goes to interest. The balance barely moves." },
        { say: "Finance charges: 3.5% per month", means: "That is about 42% a year, before tax. It is why the bill can grow even after you stop spending." },
        { say: "Your card has been blocked", means: "Being blocked does not close the account. Interest and fees can keep adding up on what is unpaid." },
      ],
    },
    work: [
      { title: "Split spending from charges", text: "We go through your statements and show how much is what you spent and how much was added." },
      { title: "Ask for a one-time settlement", text: "We make the bank an offer based on what you can truly pay, and push back on interest and fees." },
      { title: "Close the card properly", text: "You get a settlement letter first, pay the bank directly, then receive a no‑dues letter." },
    ],
    papers: ["Last 6 card statements", "Bank emails and messages", "Notices, if any", "Proof of income"],
    honest: [
      { title: "This card will be gone", text: "A settled card is closed. The same bank may not give you another one for a long time." },
      { title: "One amount, one date", text: "A settlement usually has a deadline. Miss it and the bank can cancel the offer, so agree only to what you can pay." },
    ],
    faqs: [
      { title: "Is converting to EMI better than settling?", text: "If you can afford the EMI, often yes. You repay in full at a lower rate and avoid a “settled” remark. Settle when even that is out of reach." },
      { title: "I have three cards. Can you handle all of them?", text: "Yes. Each bank is a separate negotiation. We help you decide which one to take up first." },
      { title: "Can the bank take money from my savings account?", text: "If both accounts are with the same bank, its terms may allow it to adjust dues. Tell us early if your salary goes to that bank." },
    ],
    post: "credit-card-minimum-due-trap",
  },
  {
    slug: "business-loan-settlement",
    art: businessArt,
    name: "Business loan",
    icon: Store01Icon,
    headline: ["Business is slow.", "The EMI is not."],
    lead: "We negotiate unsecured business loans, so you can clear the debt and keep your mind on the shop.",
    quote: "The guarantor is equally liable for the dues.",
    notice: {
      from: "Lender’s advocate",
      title: "Demand notice for business loan",
      rows: [
        ["Principal unpaid", "₹6,40,000"],
        ["Interest and charges", "₹1,12,000"],
      ],
      lines: [
        "To the proprietor and guarantor,",
        { say: "The guarantor is equally liable", means: "Whoever signed as guarantor can be asked to pay too. Any settlement should release them by name." },
        { say: "Dispute shall be referred to arbitration", means: "A private hearing instead of a court. Do not ignore the notice, because a decision can be made without you." },
        { say: "Pay within 15 days of this notice", means: "This is the time to reply in writing. A clear reply often opens the talks." },
      ],
    },
    work: [
      { title: "Reply to the notice", text: "Our advocates answer in writing and on time, so silence is never used against you." },
      { title: "Show the real cash flow", text: "We use your GST returns and bank statements to explain what the business can pay." },
      { title: "Protect everyone who signed", text: "We ask for a settlement that covers the business, the owner and the guarantor together." },
    ],
    papers: ["Loan agreement", "Bank statements", "GST returns", "Notices and guarantor papers"],
    honest: [
      { title: "This is for unsecured loans", text: "If you pledged property or machines, the lender has stronger rights and the route is different. Ask us before you decide." },
      { title: "Waived dues may be taxed", text: "A waived business loan can count as income in some cases. Check with your accountant before you sign." },
    ],
    faqs: [
      { title: "Can I keep running my business?", text: "Yes. Negotiating a loan does not stop you from trading. Keep your records in order while we talk to the lender." },
      { title: "My cheque was given as security. What now?", text: "If it is presented and bounces, you may get a legal notice with 15 days to pay. Send it to us the day it arrives." },
      { title: "Can more than one lender be handled together?", text: "Yes. We list them all first, then plan which to settle and in what order." },
    ],
    post: "what-a-settlement-letter-should-say",
  },
  {
    slug: "car-loan-settlement",
    art: carArt,
    name: "Car loan",
    icon: Car01Icon,
    headline: ["Worried they’ll", "take the car?"],
    lead: "Your car is security for the loan, so time matters. We talk to the lender before it reaches your parking spot.",
    quote: "We will take possession of the vehicle.",
    notice: {
      from: "Vehicle loan department",
      title: "Notice before repossession",
      rows: [
        ["EMIs missed", "4"],
        ["Overdue", "₹58,600"],
      ],
      lines: [
        "Regarding your financed car,",
        { say: "We will take possession of the vehicle", means: "Your agreement may allow this, but the lender must follow its notice process. Agents cannot use force or threats." },
        { say: "The vehicle will be sold by auction", means: "You should get a last chance to pay before a sale. Ask for the sale details in writing." },
        { say: "You remain liable for any shortfall", means: "If the car sells for less than you owe, the lender can still ask for the rest. That is why talking early helps." },
      ],
    },
    work: [
      { title: "Check the notice and agreement", text: "We see whether the lender gave proper notice and followed the steps you both signed." },
      { title: "Try to keep the car", text: "We first ask about clearing the overdue EMIs or a new schedule. Settling comes after that." },
      { title: "Negotiate the final amount", text: "If the car must go or is already sold, we negotiate what is left to pay." },
    ],
    papers: ["Loan agreement", "RC and insurance", "EMI record", "Repossession notice"],
    honest: [
      { title: "The lender has a real right here", text: "The car is their security. We can stop unlawful seizure, not every seizure." },
      { title: "Hiding the car makes it worse", text: "It weakens your case and can lead to a complaint. Keep the car safe and keep talking." },
    ],
    faqs: [
      { title: "Agents are at my gate. What do I do?", text: "Stay calm. Ask for their ID card and authorisation letter, and record the visit. Do not sign anything under pressure. If they threaten you, call the police on 112." },
      { title: "Can I sell the car myself?", text: "Often yes, with the lender’s written permission. A private sale can bring more than an auction." },
      { title: "How do I get the bank’s name off my RC?", text: "After the loan closes, submit the lender’s NOC and Form 35 to your RTO. The car is not fully yours on paper until this is done." },
    ],
    post: "can-recovery-agents-call-at-night",
  },
  {
    slug: "nbfc-loan-settlement",
    art: nbfcArt,
    name: "NBFC loan",
    icon: BankIcon,
    headline: ["Not a bank.", "Same rules."],
    lead: "Finance companies follow RBI rules on recovery too. Our advocates negotiate your dues and a full closure.",
    quote: "Our field officer will visit your residence.",
    notice: {
      from: "Finance company",
      title: "Final reminder before field visit",
      rows: [
        ["Days overdue", "74"],
        ["Bounce charges", "₹2,360"],
      ],
      lines: [
        "Dear borrower,",
        { say: "Our field officer will visit your residence", means: "They may visit, but only at decent hours, with an ID card and authorisation. They must behave politely." },
        { say: "Your account has been assigned to an agency", means: "A recovery agency now calls for the lender. The lender is still responsible for how they act." },
        { say: "Bounce charges are payable immediately", means: "A fee is added every time an auto-debit fails. Ask for the full list, because these add up quietly." },
      ],
    },
    work: [
      { title: "Find who owns your loan", text: "Loans get passed to agencies or sold. We confirm who can legally settle, so you never pay the wrong party." },
      { title: "Deal with the lender, not the caller", text: "We write to the company’s grievance officer and move the talk away from field agents." },
      { title: "Get closure from the lender", text: "The settlement letter and NOC must come from the company itself, not from an agent." },
    ],
    papers: ["Loan agreement or app loan summary", "Payment record", "Agent names and numbers", "Reminders and notices"],
    honest: [
      { title: "Never pay an agent in cash", text: "Pay only into the lender’s own account and keep the receipt. A verbal “it is settled” means nothing." },
      { title: "The credit report effect is the same", text: "NBFCs report to credit bureaus just like banks. A settled loan will show as settled." },
    ],
    faqs: [
      { title: "How do I check if my NBFC is genuine?", text: "Look for it in the list of registered NBFCs on the RBI website. If it is not there, talk to us before you pay anything more." },
      { title: "My loan was sold to another company. Is that allowed?", text: "Yes, lenders can transfer loans. You should be told in writing. Ask for that letter before you deal with the new company." },
      { title: "Where can I complain about an NBFC?", text: "Complain to the company first. If you get no proper reply in 30 days, you can go to the RBI Ombudsman for the NBFCs it covers. It is free." },
    ],
    post: "can-recovery-agents-call-at-night",
  },
  {
    slug: "loan-app-settlement",
    art: loanArt,
    name: "Loan app",
    icon: SmartPhone01Icon,
    headline: ["Threats on your phone?", "You’re not alone."],
    lead: "Small loan, big fear. We help you stop the threats, check what you truly owe and close it on paper.",
    quote: "We will message all your contacts.",
    notice: {
      from: "Unknown number",
      title: "Messages from a loan app",
      chat: true,
      lines: [
        "Your loan is due today.",
        { say: "We will message all your contacts", means: "RBI rules do not let lending apps reach into your contacts or photos. Remove those permissions in your phone settings now." },
        { say: "Pay in 10 minutes or police will come", means: "Police do not collect loans. This is pressure to make you pay without thinking." },
        { say: "Send money to this UPI ID", means: "Do not pay a personal UPI ID. A real lender takes payment in its own name and gives a receipt." },
      ],
    },
    work: [
      { title: "Check who is behind the app", text: "We look for the registered lender. If there is none, this is a police matter, not a loan matter." },
      { title: "Answer the threats legally", text: "Our advocates send notices and help you report blackmail with your screenshots as proof." },
      { title: "Settle what is genuine", text: "If a registered lender is involved, we negotiate a fair amount and get an official closure." },
    ],
    papers: ["Screenshots of threats", "App name and loan amount", "Money received and paid", "Caller numbers"],
    honest: [
      { title: "Do not take a new app loan to pay the old one", text: "It feels like a way out, but it is how one small loan turns into ten." },
      { title: "A genuine loan still has to be repaid", text: "Bad behaviour does not cancel what you borrowed. It does give you strong grounds to complain." },
    ],
    faqs: [
      { title: "They shared edited photos of me. What do I do?", text: "This is a crime. Save the proof, call the cybercrime helpline 1930 or report it at cybercrime.gov.in, and tell someone you trust today." },
      { title: "Should I delete the app?", text: "First take screenshots of your loan details and payments. Then remove its permissions and uninstall it." },
      { title: "How do I know if a loan app is legal?", text: "RBI publishes a list of digital lending apps used by the lenders it regulates. The app must also name its lender clearly." },
    ],
    post: "loan-app-threats-what-to-do",
  },
];
