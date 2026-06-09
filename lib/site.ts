export const site = {
  name: "AFFORDABLE Fencing & Landscaping",
  short: "Affordable",
  owner: "Dan",
  phone: "07591 805013",
  phoneHref: "tel:07591805013",
  address: "Royal Ct, Colchester CO4 3GB",
  area: "Colchester & nearby areas",
  rating: "4.3",
  reviewCount: "100+",
  hours: "Opens 6am Tue",
} as const;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Recent Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
] as const;

export const services = [
  {
    n: "01",
    title: "Wood Fence Installation",
    body: "New closeboard, featheredge, panel and picket fencing — supplied and fitted to last. Straight lines, solid posts, and a tidy finish that lifts the whole garden.",
    points: ["Closeboard & featheredge", "Panel & picket fencing", "Concrete or timber posts"],
  },
  {
    n: "02",
    title: "Repairs & Maintenance",
    body: "Storm-damaged panels, leaning posts, rotten gravel boards — sorted quickly and cleanly. We clear away and take the old fencing with us when we're done.",
    points: ["Panel & post replacement", "Gate repairs & re-hanging", "Old fencing removed"],
  },
  {
    n: "03",
    title: "Landscaping",
    body: "Borders, turfing, clearance and tidy-ups that make outdoor space usable again. Honest advice on what's worth doing — and options to keep it within budget.",
    points: ["Turfing & borders", "Garden clearance", "Ongoing maintenance"],
  },
] as const;

export const reviews = [
  { quote: "If you want a professional job done then look no further than Dan. His work ethic is second to none whilst being very professional throughout when he replaced our fencing.", author: "Verified Customer", place: "Colchester" },
  { quote: "Worked quickly and cleared up, taking away the old fencing too. It was 30 degrees the day they came but they just got on with it! Would use them again and recommend Dan's services.", author: "Homeowner", place: "Colchester" },
  { quote: "Sorted a few jobs out very quickly — nice and helpful service.", author: "Verified Customer", place: "Essex" },
] as const;
