export type City = {
  slug: string;
  name: string;
  region: string;
  intro: string;
  areas: string[];
  universities: string[];
  roomId?: string; // matching Rooms id, if one exists
};

// Genuine local detail per city (areas + universities) so each page is real
// content, not thin programmatic filler. Add cities here and a page + sitemap
// entry generate automatically.
export const CITIES: City[] = [
  {
    slug: "london",
    name: "London",
    region: "Greater London",
    intro:
      "London renting is a contact sport: sky-high rents, deposits the size of a house deposit, and a flat market that moves in hours. The last tenant's honest take is the only real edge you get before you sign.",
    areas: ["Bethnal Green", "Brixton", "Camden", "Stratford", "Peckham", "Walthamstow"],
    universities: ["UCL", "King's College London", "Imperial", "Queen Mary", "LSE"],
    roomId: "london",
  },
  {
    slug: "manchester",
    name: "Manchester",
    region: "Greater Manchester",
    intro:
      "From the student sprawl of Fallowfield to the new-build towers by the canal, Manchester packs tens of thousands of renters into a handful of postcodes. Better value than London, if you dodge the damp and the paper-thin walls.",
    areas: ["Fallowfield", "Rusholme", "Withington", "Ancoats", "Salford"],
    universities: ["University of Manchester", "Manchester Met", "University of Salford"],
    roomId: "manchester",
  },
  {
    slug: "edinburgh",
    name: "Edinburgh",
    region: "Scotland",
    intro:
      "Edinburgh's tenement flats are beautiful and brutal in equal measure: gorgeous cornicing, questionable heating. Scotland's renting rules differ from England's, so knowing the landlord before you sign matters even more.",
    areas: ["Marchmont", "Newington", "Leith", "Bruntsfield", "Tollcross"],
    universities: ["University of Edinburgh", "Edinburgh Napier", "Heriot-Watt"],
    roomId: "edinburgh",
  },
  {
    slug: "bristol",
    name: "Bristol",
    region: "South West England",
    intro:
      "Bristol's rental squeeze is real: demand from two big universities, a buzzing centre, and nowhere near enough flats. Clifton charm or Stokes Croft grit, the deposit games are the same.",
    areas: ["Clifton", "Redland", "Stokes Croft", "Gloucester Road", "Bedminster"],
    universities: ["University of Bristol", "UWE Bristol"],
    roomId: "bristol",
  },
  {
    slug: "liverpool",
    name: "Liverpool",
    region: "North West England",
    intro:
      "Liverpool rents stay friendlier than most big cities, and the student streets around Smithdown Road run on word of mouth. Which makes an honest review worth its weight.",
    areas: ["Kensington", "Smithdown Road", "Wavertree", "City Centre", "Aigburth"],
    universities: ["University of Liverpool", "Liverpool John Moores", "Liverpool Hope"],
    roomId: "liverpool",
  },
  {
    slug: "birmingham",
    name: "Birmingham",
    region: "West Midlands",
    intro:
      "Selly Oak to the city centre, Birmingham houses a huge student population and a fast-growing young renter scene. Plenty of choice, plenty of landlords banking on you not comparing notes.",
    areas: ["Selly Oak", "Harborne", "Edgbaston", "Digbeth", "Jewellery Quarter"],
    universities: ["University of Birmingham", "Aston University", "Birmingham City University"],
  },
  {
    slug: "leeds",
    name: "Leeds",
    region: "West Yorkshire",
    intro:
      "Hyde Park and Headingley are practically built for students, and Leeds renting runs on reputation. The last tenant knew which landlords actually fix the boiler. Now you can too.",
    areas: ["Hyde Park", "Headingley", "Woodhouse", "City Centre", "Burley"],
    universities: ["University of Leeds", "Leeds Beckett University"],
  },
  {
    slug: "nottingham",
    name: "Nottingham",
    region: "East Midlands",
    intro:
      "Lenton and Dunkirk are wall-to-wall student lets, with two big universities feeding constant demand. High turnover means a lot of landlords counting on short memories.",
    areas: ["Lenton", "Dunkirk", "Beeston", "City Centre", "Radford"],
    universities: ["University of Nottingham", "Nottingham Trent University"],
  },
  {
    slug: "glasgow",
    name: "Glasgow",
    region: "Scotland",
    intro:
      "Glasgow's West End tenements are a rite of passage, and Scottish tenancy law gives renters more teeth than down south. Knowing your landlord's track record is still the first move.",
    areas: ["West End", "Partick", "Hillhead", "Dennistoun", "Shawlands"],
    universities: ["University of Glasgow", "University of Strathclyde", "Glasgow Caledonian"],
  },
  {
    slug: "cardiff",
    name: "Cardiff",
    region: "Wales",
    intro:
      "Cathays is Cardiff's student heartland, a grid of terraces where one bad landlord's name travels fast. Wales has its own renting rules (hello, Rent Smart Wales), so local knowledge counts.",
    areas: ["Cathays", "Roath", "Heath", "City Centre", "Canton"],
    universities: ["Cardiff University", "Cardiff Metropolitan University"],
  },
];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
