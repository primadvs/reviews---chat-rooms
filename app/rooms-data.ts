export type Msg = {
  user: string;
  time: string;
  text: string;
  tag?: string; // archetype slug, optional
};

export type Room = {
  id: string;
  name: string;
  group: "Cities" | "Topics" | "Buildings";
  members: number;
  online: number;
  status: string;
  messages: Msg[];
};

export const GROUP_ORDER: Room["group"][] = ["Cities", "Topics", "Buildings"];

export const ROOMS: Room[] = [
  // ---------------- CITIES ----------------
  {
    id: "london-e8",
    name: "London · E8 (Hackney)",
    group: "Cities",
    members: 148,
    online: 12,
    status: "damp season is upon us",
    messages: [
      { user: "mouldwatch_e8", time: "19:02", text: "new tenant in the Wilton Way block? check the bathroom ceiling BEFORE you sign." },
      { user: "bethnalbex", time: "19:03", text: "can confirm. mine had a colony with its own postcode." },
      { user: "deposit_survivor", time: "19:06", text: "landlord on that road kept £600 for 'deep cleaning'. flat was spotless. fought it, won.", tag: "deposit-goblin" },
      { user: "ranty_fan99", time: "19:08", text: "is the agent on Graham Rd actually legit or" },
      { user: "coldflat_craig", time: "19:09", text: "ask for the gas safety cert and watch them suddenly go on holiday" },
    ],
  },
  {
    id: "london-sw9",
    name: "London · SW9 (Brixton)",
    group: "Cities",
    members: 96,
    online: 7,
    status: "rent went up again, didn't it",
    messages: [
      { user: "notyourmate_sw9", time: "18:40", text: "anyone else's 'luxury' flat have one working hob ring" },
      { user: "brixtonbecca", time: "18:44", text: "mine has a wine fridge and no oven. priorities." },
      { user: "skintandproud", time: "18:51", text: "landlord raised it £250/mo 'to match the market'. the market is a scam." },
    ],
  },
  {
    id: "manchester-m1",
    name: "Manchester · M1",
    group: "Cities",
    members: 73,
    online: 5,
    status: "new builds, same old agents",
    messages: [
      { user: "ancoats_amir", time: "20:11", text: "that new tower by the canal — service charge is more than my student loan" },
      { user: "rainy_renter", time: "20:14", text: "paper-thin walls. I know my neighbour's entire Spotify history." },
    ],
  },
  {
    id: "edinburgh-leith",
    name: "Edinburgh · Leith",
    group: "Cities",
    members: 54,
    online: 3,
    status: "quiet-ish tonight",
    messages: [
      { user: "leithlass", time: "17:30", text: "landlord actually fixed the heating within 24h. posting here because I'm in shock." },
      { user: "shorecloseshug", time: "17:35", text: "screenshot it. that's evidence of a unicorn." },
    ],
  },
  {
    id: "bristol-bs5",
    name: "Bristol · BS5 (Easton)",
    group: "Cities",
    members: 41,
    online: 2,
    status: "be the first to say something",
    messages: [
      { user: "eastoned", time: "16:02", text: "anyone renting near Stapleton Rd? thinking of a viewing sat." },
    ],
  },

  // ---------------- TOPICS ----------------
  {
    id: "deposits",
    name: "Deposit Disputes",
    group: "Topics",
    members: 512,
    online: 28,
    status: "we get it back, together",
    messages: [
      { user: "adjudicator_amy", time: "21:00", text: "golden rule: photos on move-IN day and move-OUT day. timestamped. every room." },
      { user: "skintstudent", time: "21:02", text: "mine's been 'processing' for 11 weeks now" },
      { user: "deposit_survivor", time: "21:04", text: "which scheme is it in? they legally have to protect it. raise a dispute, don't let them stall you.", tag: "deposit-goblin" },
      { user: "adjudicator_amy", time: "21:05", text: "^ this. landlords fold the second you say 'adjudication'." },
    ],
  },
  {
    id: "repairs",
    name: "Mould & Repairs",
    group: "Topics",
    members: 388,
    online: 19,
    status: "'I'll send someone' — nobody came",
    messages: [
      { user: "fedup_fatima", time: "19:48", text: "reported damp in OCTOBER. it is now March. the mushroom has a name now (Gerald)." },
      { user: "handyman_myth", time: "19:50", text: "report it in writing. every time. build the paper trail.", tag: "maintenance-mime" },
    ],
  },
  {
    id: "rights",
    name: "Know Your Rights",
    group: "Topics",
    members: 604,
    online: 22,
    status: "not legal advice, just scar tissue",
    messages: [
      { user: "tenant_union_tom", time: "20:30", text: "they can't enter without 24h written notice. 'popping by' is not a thing." },
      { user: "quietquinn", time: "20:33", text: "wish I'd known that two landlords ago." },
    ],
  },
  {
    id: "scams",
    name: "Scam Watch",
    group: "Topics",
    members: 441,
    online: 16,
    status: "if it's too cheap, it's bait",
    messages: [
      { user: "scamwatch_sam", time: "22:10", text: "'pay the deposit to hold it, viewing after' = RUN. every time." },
      { user: "once_bitten", time: "22:12", text: "lost £400 to exactly this last year. never saw the flat or the money again." },
    ],
  },
  {
    id: "flathunt",
    name: "Flat-hunting NOW",
    group: "Topics",
    members: 277,
    online: 31,
    status: "31 people refreshing Rightmove",
    messages: [
      { user: "deadline_dani", time: "18:15", text: "need a 1-bed in N/E London by the 1st. send me your leads before I lose it" },
      { user: "earlybird_ed", time: "18:17", text: "check the room for the actual address and read the rant first. saved me twice." },
    ],
  },

  // ---------------- BUILDINGS ----------------
  {
    id: "harley-55",
    name: "55 Harley St, W1G",
    group: "Buildings",
    members: 9,
    online: 1,
    status: "the cult flat",
    messages: [
      { user: "ex_tenant_flatA", time: "15:20", text: "the lease genuinely said rent was due on the 32nd of each month. I have the screenshots.", tag: "clause-clown" },
      { user: "survivor_flatC", time: "15:41", text: "did yours also ban 'loud breathing after 10pm' or was that just me" },
    ],
  },
  {
    id: "mary-place",
    name: "Mary Place, W11",
    group: "Buildings",
    members: 6,
    online: 0,
    status: "deposit goblin confirmed sighting",
    messages: [
      { user: "w11_wanderer", time: "12:03", text: "kept my whole deposit for 'microscopic dust'. took him to court. got it all back.", tag: "deposit-goblin" },
    ],
  },
  {
    id: "bold-st",
    name: "60 Bold St, L1",
    group: "Buildings",
    members: 5,
    online: 2,
    status: "actually... lovely??",
    messages: [
      { user: "gratefultenant", time: "13:55", text: "deposit back in 3 days, handwritten good-luck note, reference written properly. the unicorn exists.", tag: "perfect-landlord" },
      { user: "sceptical_sid", time: "13:58", text: "waiting for the catch…", },
      { user: "gratefultenant", time: "14:00", text: "there wasn't one. still suspicious tbh." },
    ],
  },
];
