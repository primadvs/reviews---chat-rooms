export type Archetype = {
  slug: string;
  name: string;
  blurb: string;
  img: string;
};

export const ARCHETYPES: Archetype[] = [
  {
    slug: "perfect-landlord",
    name: "Perfect Landlord",
    blurb: "Fixes it before you notice. Absolutely brilliant on all matters. Rare. Treasured.",
    img: "/characters/perfect-landlord.png",
  },
  {
    slug: "deposit-goblin",
    name: "Deposit Goblin",
    blurb: "Hoards your deposit like treasure in a cave. “Microscopic dust”? That'll be the full £1,800.",
    img: "/characters/deposit-goblin.png",
  },
  {
    slug: "maintenance-mime",
    name: "Maintenance Mime",
    blurb: "Rummages around the problem but never actually fixes it. “I'll send someone.” Nobody comes.",
    img: "/characters/maintenance-mime.png",
  },
  {
    slug: "clause-clown",
    name: "Clause the Clown",
    blurb: "Adds absurd rules to the lease. “No smiling after 9pm.” “Rent due on the 32nd.”",
    img: "/characters/clause-clown.png",
  },
];

export type Review = {
  town: string;
  postcode: string;
  unit?: string;
  stars: number;
  body: string;
  archetype?: string; // Archetype slug
};

export const REVIEWS: Review[] = [
  {
    town: "London",
    postcode: "W11 4PL",
    stars: 2,
    body: "Moved out cleaner than a hotel room, but my landlord acted like I'd left behind a toxic waste site. Kept my entire deposit for “microscopic dust” and “bad vibes in the living room.” Had to take him to court just to get back what was mine — because apparently, in his world, security deposits are a retirement plan.",
    archetype: "deposit-goblin",
  },
  {
    town: "London",
    postcode: "W1G 8QR",
    unit: "55 Harley St, Flat A",
    stars: 2,
    body: "When I signed the lease, I thought I was renting a flat. Turns out I'd accidentally joined a cult with a monthly rent. Actual clauses: water the landlord's plastic plants every Tuesday; loud breathing after 10pm is a noise violation; rent due on the 32nd of each month (???).",
    archetype: "clause-clown",
  },
  {
    town: "Edinburgh",
    postcode: "EH6 5DX",
    stars: 1,
    body: "Reported the damp in October. By March the mushroom growing behind the sofa was big enough to have a name. Every single call got the same answer — “I'll send someone round.” In eight months, no one ever came round.",
    archetype: "maintenance-mime",
  },
  {
    town: "Manchester",
    postcode: "M1 1JW",
    stars: 5,
    body: "Boiler packed in on Christmas Eve and he turned up within two hours — with mince pies. Four years in the flat and he never once raised the rent. Genuinely gutted to move away. If you get offered this place, take it.",
    archetype: "perfect-landlord",
  },
  {
    town: "Leeds",
    postcode: "LS1 5JF",
    stars: 3,
    body: "Honestly fine, mostly. Took about three weeks to sort the shower, which was annoying through a cold snap — but he knocked £50 off the rent for the hassle without me even asking. You could do a lot worse round here.",
  },
  {
    town: "Liverpool",
    postcode: "L1 4EA",
    unit: "60 Bold St",
    stars: 5,
    body: "The unicorn exists. Deposit back in full within three days, a handwritten note wishing us luck, and a reference he actually wrote properly. I keep waiting for the catch. There wasn't one.",
    archetype: "perfect-landlord",
  },
];
