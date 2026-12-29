// Frontend tour catalogue.
// Add, edit, hide (`visible: false`), or archive (`archived: true`) packages here.
// Set `pricePerPerson` to a positive integer (e.g. 4999) to display "₹4,999 / person",
// or leave it `null` to display "Price on request".

const RAW_TOURS = [
  {
    id: "kashmir-4n5d",
    name: "Kashmir escape",
    type: "Leisure Holiday",
    region: "Jammu & Kashmir",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "Discover Srinagar, Dal Lake and the mountain scenery of Kashmir on a flexible private getaway.",
    highlights:
      "Day 1: Arrive in Srinagar and settle in\nDay 2: Dal Lake and local sightseeing\nDay 3: Gulmarg day trip, subject to access\nDay 4: Pahalgam or a customised excursion\nDay 5: Departure",
  },
  {
    id: "manali-4n5d",
    name: "Manali mountain escape",
    type: "Leisure Holiday",
    region: "Himachal Pradesh",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "Take in Himalayan landscapes, riverside views and the relaxed pace of Manali.",
    highlights:
      "Day 1: Arrival and check-in\nDay 2: Local Manali sightseeing\nDay 3: Solang Valley, subject to conditions\nDay 4: Kullu or a flexible excursion\nDay 5: Departure",
  },
  {
    id: "vagamon-4n5d",
    name: "Vagamon green getaway",
    type: "Leisure Holiday",
    region: "Kerala",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "Escape to misty meadows, pine forests and the quiet hills of Kerala.",
    highlights:
      "Day 1: Arrival and hill-stay check-in\nDay 2: Vagamon meadows and pine forests\nDay 3: Local viewpoints and leisure\nDay 4: Custom Kerala excursion\nDay 5: Departure",
  },
  {
    id: "goa-4n5d",
    name: "Goa beach break",
    type: "Leisure Holiday",
    region: "Goa",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "Enjoy beach sunsets, coastal culture and a flexible private holiday with friends or family.",
    highlights:
      "Day 1: Arrival and check-in\nDay 2: North Goa sightseeing\nDay 3: South Goa beaches and heritage\nDay 4: Leisure or optional activities\nDay 5: Departure",
  },
  {
    id: "ooty-2n3d",
    name: "Ooty hill retreat",
    type: "Leisure Holiday",
    region: "Tamil Nadu",
    duration: "2 nights / 3 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "Tea gardens, Nilgiri views and leisurely hill-station sightseeing.",
    highlights:
      "Day 1: Arrive in Ooty\nDay 2: Tea gardens and local sights\nDay 3: Departure",
  },
  {
    id: "mysore-2n3d",
    name: "Mysuru heritage trip",
    type: "Leisure Holiday",
    region: "Karnataka",
    duration: "2 nights / 3 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "Explore heritage architecture and local attractions at your own pace.",
    highlights:
      "Day 1: Arrival\nDay 2: Palace and heritage sightseeing\nDay 3: Departure",
  },
  {
    id: "kerala-3n4d",
    name: "Kerala backwater escape",
    type: "Leisure Holiday",
    region: "Kerala",
    duration: "3 nights / 4 days",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: true,
    description:
      "A relaxed Kerala journey around its green landscapes and backwaters.",
    highlights:
      "Day 1: Arrival\nDay 2: Scenic Kerala excursion\nDay 3: Alappuzha backwaters, subject to confirmation\nDay 4: Departure",
  },
  {
    id: "college",
    name: "College Tours",
    type: "College Tour",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: false,
    description:
      "Group journeys designed for students and institutions, with travel planning tailored to your educational and leisure goals.",
    highlights:
      "Group itinerary planning\nTransport coordination\nFlexible destination choices",
  },
  {
    id: "industrial",
    name: "Industrial Visits",
    type: "Industrial Visit",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: false,
    description:
      "Plan an industry-oriented visit for your college group. Share your preferred sector, dates and student count.",
    highlights:
      "Institution-focused travel planning\nCustom dates and requirements\nIndustry visit arrangements subject to confirmation",
  },
  {
    id: "school",
    name: "School Trips",
    type: "School Trip",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: false,
    description:
      "Educational and recreational trips tailored to school groups and their requirements.",
    highlights:
      "Group travel planning\nAge-appropriate itinerary discussion\nSchool-specific coordination",
  },
  {
    id: "corporate",
    name: "Corporate Travel",
    type: "Corporate Travel",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: false,
    description:
      "Coordinate company travel, team outings and group itineraries around your schedule.",
    highlights:
      "Team travel arrangements\nCustom schedule\nTransport and itinerary coordination",
  },
  {
    id: "leisure",
    name: "Leisure Holidays",
    type: "Leisure Holiday",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: true,
    archived: false,
    sample: false,
    description:
      "Make a personal escape, family holiday or group getaway around your interests and travel dates.",
    highlights:
      "Tailor-made itinerary\nDestination and budget preferences\nFlexible travel options",
  },
  {
    id: "ticketing",
    name: "Air, Train & Bus Ticketing",
    type: "Ticketing",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    pricePerPerson: null,
    visible: false,
    archived: true,
    sample: false,
    description:
      "Discuss your transport requirements and available air, train or bus options with the Sun Holidays team.",
    highlights: "Air travel\nTrain travel\nBus travel",
  },
];

export function formatTourPrice(pricePerPerson, fallback = "Price on request") {
  if (Number.isInteger(pricePerPerson) && pricePerPerson > 0) {
    return `₹${pricePerPerson.toLocaleString("en-IN")} / person`;
  }
  return fallback;
}

export const TOURS = RAW_TOURS.map((tour) => ({
  ...tour,
  price: formatTourPrice(tour.pricePerPerson, tour.price || "Price on request"),
}));
