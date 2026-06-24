/*
  Project configuration for this Ideation Explorer deployment.

  One file, one client. Each Vercel deployment targets a single project.
  To configure a new client, update the fields below and redeploy.

  This instance: UFO Truckers / Bill Ihrie (WildBill)
  Intake recorded: June 22, 2026
*/

export const PROJECT = {
  clientName: "Bill Ihrie",
  codeName: "WildBill",
  projectTitle: "UFO Truckers",
  tagline: "Know your cost per mile. Own the road.",
  intakeDate: "June 22, 2026",
  intakeSummary:
    "90-minute recorded session. Bill described the core problem (truckers do not know their real cost per mile), the market (owner-operators, small fleets, ELD providers), his handwritten notes on features, and the early go-to-market plan. The team aligned on a phased approach: cost-per-mile calculator first, then ELD sync, then the communication layer and real-time data feeds.",
  engagementTier: "Pathfinder",
  engagementValue: "$1,000",
  steps: [
    {
      id: "hardest-part",
      label: "The hardest part",
      prompt:
        "You described a core problem in your intake call. In your own words -- is this still the heart of it?",
      callNote:
        "\"Most truckers, including myself, did not know their exact cost per mile. That was $1.37 in 2025 and it is heading about 30 cents higher in 2026 with fuel doubling.\"",
      prefill:
        "Most truckers do not know their real cost per mile. They look at their bank balance at the end of the month and guess whether they made money. The guess is often wrong, and the margin for error is shrinking.",
    },
    {
      id: "the-person",
      label: "Who lives this problem",
      prompt:
        "Who is living this problem right now? Describe a day in their life.",
      callNote:
        "\"Truckers have zero patience and are always under the gun. Scanning to the ELD then to our app is going to be a hassle. They are rushed at the pumps.\"",
      prefill:
        "A solo owner-operator running 1 to 5 trucks. Always moving. At the pump in 10 minutes, back on the road. No time to open a spreadsheet and log carefully. At month end, they check the bank and hope the math worked.",
    },
    {
      id: "thirty-day-win",
      label: "The 30-day win",
      prompt:
        "If we built the right thing in 30 days, what would it do first?",
      callNote:
        "\"App must calculate cost per mile on a daily or weekly basis. Fixed costs carry over until edited. Large repairs should be amortized over a selected period based on amount.\"",
      prefill:
        "A mobile-first app where a trucker sees their cost per mile in real time. Fixed costs entered once and carried forward. Fuel and variable costs logged fast -- ideally one scan from the ELD so the receipt does not need to be entered twice at the pump.",
    },
    {
      id: "what-tried",
      label: "What has been tried",
      prompt:
        "What has already been attempted? What did not hold?",
      callNote:
        "\"Need something special in the app to keep subscribers from quitting after they get their number once. Price point may be too high. Possible annual subscription to address retention.\"",
      prefill:
        "Spreadsheets, mostly. Too much upkeep on the road. Other apps exist but are built for accountants, not truckers -- too complex, too many steps, zero patience for learning curves at 70 mph. Truckers quit them after getting their number once.",
    },
    {
      id: "the-stakes",
      label: "The stakes",
      prompt:
        "What is at risk if this stays unbuilt another six months?",
      callNote:
        "\"Fuel is expected to double. Cost per mile was $1.37 last year, heading toward $1.67 in 2026. Most drivers have no idea. They are running loads that lose money.\"",
      prefill:
        "Truckers keep taking loads that lose money because they cannot see the real number. Fuel costs are climbing and the gap between what they earn and what it actually costs per mile is invisible until it destroys the business. Every quarter this stays unbuilt is another quarter of guessing.",
    },
    {
      id: "how-you-know",
      label: "How you will know",
      prompt:
        "What would make you say: yes, we built the right thing?",
      callNote:
        "\"Initial goal: 10,000 paying users in 60 to 90 days. Content strategy via YouTube, TikTok, Facebook builds the audience and feeds them into the cost-per-mile tool, then into pre-registration.\"",
      prefill:
        "A trucker finishes a quarter and knows exactly where they stand. They look at a load offer, check the app, and either take it or pass -- with a number, not a feeling. The first 10 beta users are still active after 30 days and telling other drivers about it.",
    },
  ],
} as const;

export type Project = typeof PROJECT;
export type Step = (typeof PROJECT.steps)[number];
