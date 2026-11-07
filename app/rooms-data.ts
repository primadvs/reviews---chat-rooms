export type Msg = {
  user: string;
  time: string;
  text: string;
  tag?: string; // archetype slug, optional
};

export type Room = {
  id: string;
  name: string;
  group: "Cities" | "Topics";
  members: number;
  online: number;
  status: string;
  messages: Msg[];
};

export const GROUP_ORDER: Room["group"][] = ["Cities", "Topics"];

export const ROOMS: Room[] = [
  // ---------------- CITIES ----------------
  {
    id: "london",
    name: "London",
    group: "Cities",
    members: 224,
    online: 26,
    status: "damp season is upon us",
    messages: [
      { user: "mouldwatch_e8", time: "19:02", text: "new tenant in the Wilton Way block? check the bathroom ceiling BEFORE you sign." },
      { user: "bethnalbex", time: "19:03", text: "can confirm. mine had a colony with its own postcode." },
      { user: "deposit_survivor", time: "19:06", text: "landlord on that road kept £600 for 'deep cleaning'. flat was spotless. fought it, won.", tag: "deposit-goblin" },
      { user: "brixtonbecca", time: "19:08", text: "anyone else's 'luxury' flat have exactly one working hob ring" },
      { user: "coldflat_craig", time: "19:09", text: "ask for the gas safety cert and watch them suddenly go on holiday" },
    ],
  },
  {
    id: "manchester",
    name: "Manchester",
    group: "Cities",
    members: 96,
    online: 9,
    status: "new builds, same old agents",
    messages: [
      { user: "ancoats_amir", time: "20:11", text: "that new tower by the canal, service charge is more than my student loan" },
      { user: "rainy_renter", time: "20:14", text: "paper-thin walls. I know my neighbour's entire Spotify history." },
    ],
  },
  {
    id: "edinburgh",
    name: "Edinburgh",
    group: "Cities",
    members: 61,
    online: 4,
    status: "quiet-ish tonight",
    messages: [
      { user: "leithlass", time: "17:30", text: "landlord actually fixed the heating within 24h. posting here because I'm in shock." },
      { user: "shorecloseshug", time: "17:35", text: "screenshot it. that's evidence of a unicorn." },
    ],
  },
  {
    id: "bristol",
    name: "Bristol",
    group: "Cities",
    members: 47,
    online: 3,
    status: "be the first to say something",
    messages: [
      { user: "eastoned", time: "16:02", text: "anyone renting near Stapleton Rd? thinking of a viewing sat." },
    ],
  },
  {
    id: "liverpool",
    name: "Liverpool",
    group: "Cities",
    members: 42,
    online: 3,
    status: "actually... some decent ones here?",
    messages: [
      { user: "gratefultenant", time: "13:55", text: "deposit back in 3 days, handwritten good-luck note, reference written properly. the unicorn exists.", tag: "perfect-landlord" },
      { user: "sceptical_sid", time: "13:58", text: "waiting for the catch…" },
      { user: "gratefultenant", time: "14:00", text: "there wasn't one. still suspicious tbh." },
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
    status: "'I'll send someone'... nobody came",
    messages: [
      { user: "fedup_fatima", time: "19:48", text: "reported damp in OCTOBER. it is now March. the mushroom has a name now (Gerald)." },
      { user: "handyman_myth", time: "19:50", text: "report it in writing. every time. build the paper trail.", tag: "maintenance-mime" },
    ],
  },
  {
    id: "who-pays",
    name: "Who Pays?",
    group: "Topics",
    members: 329,
    online: 14,
    status: "landlords AND tenants, fight nicely",
    messages: [
      { user: "landlord_lenny", time: "18:20", text: "landlord here 👋 tenant set the kitchen alight with a chip pan. now the AGENT has billed ME for the safety check. that right??" },
      { user: "renter_rosa", time: "18:23", text: "tenant here. the fire repair? that's on your tenant. but the electrical safety check is YOUR legal duty, that's why the agent passed it to you." },
      { user: "landlord_lenny", time: "18:25", text: "huh. ok that's fairer than I thought. still want it in writing from the agent though." },
      { user: "deposit_survivor", time: "18:27", text: "always get the split in writing before anyone argues it. works both ways.", tag: "deposit-goblin" },
      { user: "fairplay_fran", time: "18:30", text: "nice to see a landlord actually ask instead of just charging it. rare W 🦄", tag: "perfect-landlord" },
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
];
