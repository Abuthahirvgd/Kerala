// High-quality accurate data for the 16th Kerala Legislative Assembly (Niyamasabha)
// Extracted from Wikipedia sources matching 2026 election outcomes

export const governmentInfo = {
  assemblyName: "16th Kerala Legislative Assembly",
  established: "1957",
  location: "Niyamasabha Complex, Palayam, Thiruvananthapuram, Kerala",
  governor: {
    name: "Shri. Arif Mohammed Khan",
    title: "Hon'ble Governor of Kerala",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    bio: "Shri. Arif Mohammed Khan is the Governor of Kerala. He has served as a Union Minister in several portfolios and has been an active voice in Indian public life for over four decades, promoting educational reforms and social integration.",
    termStart: "September 6, 2019"
  },
  chiefMinister: {
    name: "Shri. V. D. Satheesan",
    title: "Hon'ble Chief Minister of Kerala",
    image: "/cm.png",
    quote: "Democracy flourishes on transparency and responsive leadership. Our government is committed to the sustainable development of Kerala, matching social safety nets with industrial growth and technological innovation.",
    bio: "Shri. V. D. Satheesan is the Chief Minister of Kerala. Previously serving as the Leader of the Opposition in the 15th Assembly, he has represented the Paravur constituency since 2001. Under his leadership, the state prioritizes transparent administration, health security, and infrastructure.",
    constituency: "Paravur (Ernakulam)",
    party: "Indian National Congress (INC)",
    address: "Cliff House, Nanthancode, Thiruvananthapuram - 695003",
    email: "chiefminister@kerala.gov.in"
  },
  speaker: {
    name: "Shri. Thiruvanchoor Radhakrishnan",
    title: "Hon'ble Speaker of the Legislative Assembly",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=500",
    quote: "The legislative chamber is a sanctuary for public deliberation. It is my duty to preserve the dignity of the house and ensure that the voices of all citizens are heard through productive legislative debate.",
    bio: "Shri. Thiruvanchoor Radhakrishnan is the Speaker of the 16th Kerala Legislative Assembly. A veteran leader representing the Kottayam constituency, he has previously served as the State Minister for Home, Forest, and Vigilance.",
    constituency: "Kottayam (Kottayam)",
    party: "Indian National Congress (INC)",
    address: "Neeti, Palayam, Thiruvananthapuram - 695033",
    email: "speaker@niyamasabha.nic.in"
  }
};

export const statistics = [
  { label: "Assembly Seats", value: "140", suffix: "", description: "Elected Constituencies" },
  { label: "UDF Alliance (Ruling)", value: "102", suffix: " Seats", description: "Government Coalition" },
  { label: "LDF Alliance (Opposition)", value: "35", suffix: " Seats", description: "Opposition Coalition" },
  { label: "NDA Alliance (Other)", value: "3", suffix: " Seats", description: "Other Opposition" },
  { label: "Voter Turnout", value: "74.06", suffix: "%", description: "Assembly Elections" },
  { label: "Oversight Committees", value: "14", suffix: "", description: "Standing Committees" }
];


export const ministers = [
  {
    id: "min-1",
    name: "Shri. V. D. Satheesan",
    designation: "Chief Minister",
    portfolio:
      "Finance, Law, General Administration, Ports, Science & Technology, Planning & Economic Affairs",
    constituency: "Paravur",
    district: "Ernakulam",
    party: "INC",
    image: "/images/ministers/vd-satheesan.jpg",
    phone: "0471-2518000",
    email: "cm@kerala.gov.in",
  },

  {
    id: "min-2",
    name: "Shri. Ramesh Chennithala",
    designation: "Senior Cabinet Minister",
    portfolio:
      "Home Affairs, Vigilance, Fire & Rescue Services, Prisons, Coir",
    constituency: "Haripad",
    district: "Alappuzha",
    party: "INC",
    image: "/images/ministers/ramesh-chennithala.jpg",
    phone: "0471-2333812",
    email: "homeminister@kerala.gov.in",
  },

  {
    id: "min-3",
    name: "Shri. P. K. Kunhalikutty",
    designation: "Senior Cabinet Minister",
    portfolio:
      "Industries & Commerce, Information Technology, Startups, Mining & Geology, Handlooms & Textiles",
    constituency: "Malappuram",
    district: "Malappuram",
    party: "IUML",
    image: "/images/ministers/pk-kunhalikutty.jpg",
    phone: "0471-2333487",
    email: "min.industries@kerala.gov.in",
  },

  {
    id: "min-4",
    name: "Shri. K. Muraleedharan",
    designation: "Cabinet Minister",
    portfolio:
      "Health & Family Welfare, Medical Education, AYUSH, Devaswoms, Food Safety",
    constituency: "Vattiyoorkavu",
    district: "Thiruvananthapuram",
    party: "INC",
    image: "/images/ministers/k-muraleedharan.jpg",
    phone: "0471-2333526",
    email: "min.health@kerala.gov.in",
  },

  {
    id: "min-5",
    name: "Adv. Sunny Joseph",
    designation: "Cabinet Minister",
    portfolio: "Electricity, Environment, Parliamentary Affairs",
    constituency: "Peravoor",
    district: "Kannur",
    party: "INC",
    image: "/images/ministers/sunny-joseph.jpg",
    phone: "0471-2305830",
    email: "min.power@kerala.gov.in",
  },

  {
    id: "min-6",
    name: "Shri. A. P. Anil Kumar",
    designation: "Cabinet Minister",
    portfolio: "Land Revenue, Survey & Land Records, Land Reforms",
    constituency: "Wandoor",
    district: "Malappuram",
    party: "INC",
    image: "/images/ministers/ap-anilkumar.jpg",
    phone: "0471-2333526",
    email: "min.revenue@kerala.gov.in",
  },

  {
    id: "min-7",
    name: "Shri. Roji M. John",
    designation: "Cabinet Minister",
    portfolio:
      "Higher Education, Technical Education, Universities, Entrance Examinations",
    constituency: "Angamaly",
    district: "Ernakulam",
    party: "INC",
    image: "/images/ministers/roji-john.jpg",
    phone: "0471-2333091",
    email: "min.higheredu@kerala.gov.in",
  },

  {
    id: "min-8",
    name: "Shri. T. Siddique",
    designation: "Cabinet Minister",
    portfolio:
      "Agriculture, Soil Survey & Soil Conservation, Agricultural University",
    constituency: "Kalpetta",
    district: "Wayanad",
    party: "INC",
    image: "/images/ministers/t-siddique.jpg",
    phone: "0471-2333241",
    email: "min.agri@kerala.gov.in",
  },

  {
    id: "min-9",
    name: "Shri. P. K. Basheer",
    designation: "Cabinet Minister",
    portfolio: "Public Works Department (PWD)",
    constituency: "Eranad",
    district: "Malappuram",
    party: "IUML",
    image: "/images/ministers/pk-basheer.jpg",
    phone: "0471-2332821",
    email: "min.pwd@kerala.gov.in",
  },

  {
    id: "min-10",
    name: "Shri. K. M. Shaji",
    designation: "Cabinet Minister",
    portfolio:
      "Local Self Government, Rural Development, Town Planning",
    constituency: "Azhikode",
    district: "Kannur",
    party: "IUML",
    image: "/images/ministers/km-shaji.jpg",
    phone: "0471-2334001",
    email: "min.lsgd@kerala.gov.in",
  },

  {
    id: "min-11",
    name: "Shri. P. C. Vishnunadh",
    designation: "Cabinet Minister",
    portfolio:
      "Tourism, Culture, Cinema, Cultural Affairs, Archives",
    constituency: "Kundara",
    district: "Kollam",
    party: "INC",
    image: "/images/ministers/pc-vishnunadh.jpg",
    phone: "0471-2333241",
    email: "min.tourism@kerala.gov.in",
  },

  {
    id: "min-12",
    name: "Shri. Mons Joseph",
    designation: "Cabinet Minister",
    portfolio:
      "Water Resources, Irrigation, Ground Water, Water Supply & Sanitation, Housing",
    constituency: "Kaduthuruthy",
    district: "Kottayam",
    party: "KC",
    image: "/images/ministers/mons-joseph.jpg",
    phone: "0471-2333371",
    email: "min.water@kerala.gov.in",
  },

  {
    id: "min-13",
    name: "Shri. Anoop Jacob",
    designation: "Cabinet Minister",
    portfolio:
      "Food & Civil Supplies, Consumer Affairs, Legal Metrology",
    constituency: "Piravom",
    district: "Ernakulam",
    party: "KC(J)",
    image: "/images/ministers/anoop-jacob.jpg",
    phone: "0471-2333294",
    email: "min.food@kerala.gov.in",
  },

  {
    id: "min-14",
    name: "Shri. Shibu Baby John",
    designation: "Cabinet Minister",
    portfolio:
      "Forests, Wildlife Protection, Skill Development, Eco Tourism",
    constituency: "Chavara",
    district: "Kollam",
    party: "RSP",
    image: "/images/ministers/shibu-babyjohn.jpg",
    phone: "0471-2333160",
    email: "min.forest@kerala.gov.in",
  },

  {
    id: "min-15",
    name: "Smt. Bindu Krishna",
    designation: "Cabinet Minister",
    portfolio:
      "Labour, Dairy Development, Women & Child Development",
    constituency: "Kollam",
    district: "Kollam",
    party: "INC",
    image: "/images/ministers/bindu-krishna.jpg",
    phone: "0471-2327561",
    email: "min.labour@kerala.gov.in",
  },

  {
    id: "min-16",
    name: "Shri. M. Liju",
    designation: "Cabinet Minister",
    portfolio: "Co-operation, Excise",
    constituency: "Kayamkulam",
    district: "Alappuzha",
    party: "INC",
    image: "/images/ministers/m-liju.jpg",
    phone: "0471-2333890",
    email: "min.excise@kerala.gov.in",
  },

  {
    id: "min-17",
    name: "Shri. V. E. Abdul Gafoor",
    designation: "Cabinet Minister",
    portfolio: "Fisheries, Harbour Engineering, Social Justice",
    constituency: "Kalamassery",
    district: "Ernakulam",
    party: "IUML",
    image: "/images/ministers/abdul-gafoor.jpg",
    phone: "0471-2333339",
    email: "min.fisheries@kerala.gov.in",
  },

  {
    id: "min-18",
    name: "Shri. N. Samsudheen",
    designation: "Cabinet Minister",
    portfolio:
      "General Education, Literacy Mission, Minority Development, Wakf",
    constituency: "Mannarkkad",
    district: "Palakkad",
    party: "IUML",
    image: "/images/ministers/n-samsudheen.jpg",
    phone: "0471-2333016",
    email: "min.education@kerala.gov.in",
  },

  {
    id: "min-19",
    name: "Shri. O. J. Janeesh",
    designation: "Cabinet Minister",
    portfolio:
      "Sports, Youth Affairs, Museum, Registration, Archaeology, Archives",
    constituency: "Kodungallur",
    district: "Thrissur",
    party: "INC",
    image: "/images/ministers/oj-janeesh.jpg",
    phone: "0471-2327561",
    email: "min.sports@kerala.gov.in",
  },

  {
    id: "min-20",
    name: "Shri. C. P. John",
    designation: "Cabinet Minister",
    portfolio: "Transport, Motor Vehicles, Water Transport",
    constituency: "Thiruvananthapuram",
    district: "Thiruvananthapuram",
    party: "CMP",
    image: "/images/ministers/cp-john.jpg",
    phone: "0471-2332821",
    email: "min.transport@kerala.gov.in",
  },

  {
    id: "min-21",
    name: "Shri. K. A. Thulasi",
    designation: "Cabinet Minister",
    portfolio:
      "Scheduled Castes, Scheduled Tribes & Backward Classes Welfare",
    constituency: "Kongad",
    district: "Palakkad",
    party: "INC",
    image: "/images/ministers/ka-thulasi.jpg",
    phone: "0471-2332145",
    email: "min.scst@kerala.gov.in",
  },
];

export const mlas = [
  {
    id: "mla-1",
    name: "A K M Ashraf",
    constituency: "Manjeshwaram",
    district: "Kasaragod",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-2",
    name: "Kallatra Mahin",
    constituency: "Kasaragod",
    district: "Kasaragod",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-3",
    name: "Neelakandan",
    constituency: "Udma",
    district: "Kasaragod",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-4",
    name: "Govindan Pallikappil",
    constituency: "Kanhangad",
    district: "Kasaragod",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-5",
    name: "Sandeep Varier",
    constituency: "Thrikkaripur",
    district: "Kasaragod",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-6",
    name: "V Kunhikrishnan",
    constituency: "Payyannur",
    district: "Kannur",
    party: "IND",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-7",
    name: "M Vijin",
    constituency: "Kalliasseri",
    district: "Kannur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-8",
    name: "T K Govindan Master",
    constituency: "Taliparamba",
    district: "Kannur",
    party: "IND",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-9",
    name: "Sajeev Joseph",
    constituency: "Irikkur",
    district: "Kannur",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-10",
    name: "K V Sumesh",
    constituency: "Azhikode",
    district: "Kannur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-11",
    name: "T O Mohanan",
    constituency: "Kannur",
    district: "Kannur",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-12",
    name: "Pinarayi Vijayan",
    constituency: "Dharmadam",
    district: "Kannur",
    party: "CPI(M)",
    role: "Leader of Opposition",
    email: "",
    phone: ""
  },
  {
    id: "mla-13",
    name: "Karayi Rajan",
    constituency: "Thalassery",
    district: "Kannur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-14",
    name: "P K Praveen",
    constituency: "Kuthuparamba",
    district: "Kannur",
    party: "RJD",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-15",
    name: "V K Sanoj",
    constituency: "Mattannur",
    district: "Kannur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-16",
    name: "Sunny Joseph",
    constituency: "Peravoor",
    district: "Kannur",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-17",
    name: "Usha Vijayan",
    constituency: "Mananthavady",
    district: "Wayanad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-18",
    name: "I C Balakrishnan",
    constituency: "Sulthan Bathery",
    district: "Wayanad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-19",
    name: "T Siddique",
    constituency: "Kalpetta",
    district: "Wayanad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-20",
    name: "K K Rema",
    constituency: "Vatakara",
    district: "Kozhikode",
    party: "RMPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-21",
    name: "Parakkal Abdulla",
    constituency: "Kuttiady",
    district: "Kozhikode",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-22",
    name: "K M Abhijith",
    constituency: "Nadapuram",
    district: "Kozhikode",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-23",
    name: "K Praveen Kumar",
    constituency: "Quilandy",
    district: "Kozhikode",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-24",
    name: "Fathima Thahiliya",
    constituency: "Perambra",
    district: "Kozhikode",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-25",
    name: "V T Sooraj",
    constituency: "Balusseri",
    district: "Kozhikode",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-26",
    name: "Vidya Balakrishnan",
    constituency: "Elathur",
    district: "Kozhikode",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-27",
    name: "K Jayanth",
    constituency: "Kozhikode North",
    district: "Kozhikode",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-28",
    name: "Fyzal Babu",
    constituency: "Kozhikode South",
    district: "Kozhikode",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-29",
    name: "P A Mohamed Riyas",
    constituency: "Beypore",
    district: "Kozhikode",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-30",
    name: "M A Razak Master",
    constituency: "Kunnamangalam",
    district: "Kozhikode",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-31",
    name: "P K Firos",
    constituency: "Koduvally",
    district: "Kozhikode",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-32",
    name: "C K Kasim",
    constituency: "Thiruvambady",
    district: "Kozhikode",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-33",
    name: "T P Ashrafali",
    constituency: "Kondotty",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-34",
    name: "P K Basheer",
    constituency: "Ernad",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-35",
    name: "Aryadan Shoukath",
    constituency: "Nilambur",
    district: "Malappuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
    {
    id: "mla-36",
    name: "A P Anil Kumar",
    constituency: "Wandoor",
    district: "Malappuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-37",
    name: "M Rahmathulla",
    constituency: "Manjeri",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-38",
    name: "Najeeb Kanthapuram",
    constituency: "Perinthalmanna",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-39",
    name: "Manjalamkuzhi Ali",
    constituency: "Mankada",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-40",
    name: "P K Kunhalikutty",
    constituency: "Malappuram",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-41",
    name: "K M Shaji",
    constituency: "Vengara",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-42",
    name: "T V Ibrahim",
    constituency: "Vallikunnu",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-43",
    name: "P M A Sameer",
    constituency: "Thirurangadi",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-44",
    name: "P K Navas",
    constituency: "Tanur",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-45",
    name: "Kurukkoli Moideen",
    constituency: "Tirur",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-46",
    name: "Prof. Abid Hussain Thangal",
    constituency: "Kottakkal",
    district: "Malappuram",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-47",
    name: "V S Joy",
    constituency: "Thavanur",
    district: "Malappuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-48",
    name: "K P Noushadali",
    constituency: "Ponnani",
    district: "Malappuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-49",
    name: "V T Balram",
    constituency: "Thrithala",
    district: "Palakkad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-50",
    name: "Muhammed Muhassin P",
    constituency: "Pattambi",
    district: "Palakkad",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-51",
    name: "P Mammikkutty",
    constituency: "Shornur",
    district: "Palakkad",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-52",
    name: "K Premkumar",
    constituency: "Ottappalam",
    district: "Palakkad",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-53",
    name: "Thulasi Teacher",
    constituency: "Kongad",
    district: "Palakkad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-54",
    name: "N Samsudheen",
    constituency: "Mannarkkad",
    district: "Palakkad",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-55",
    name: "A Prabhakaran",
    constituency: "Malampuzha",
    district: "Palakkad",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-56",
    name: "Ramesh Pisharody",
    constituency: "Palakkad",
    district: "Palakkad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-57",
    name: "P P Sumod",
    constituency: "Tarur",
    district: "Palakkad",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-58",
    name: "Sumesh Achuthan",
    constituency: "Chittur",
    district: "Palakkad",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-59",
    name: "K Preman",
    constituency: "Nemmara",
    district: "Palakkad",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-60",
    name: "T M Sasi",
    constituency: "Alathur",
    district: "Palakkad",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-61",
    name: "U R Pradeep",
    constituency: "Chelakkara",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-62",
    name: "A C Moideen",
    constituency: "Kunnamkulam",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-63",
    name: "N K Akbar",
    constituency: "Guruvayoor",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-64",
    name: "Prof. C Raveendranath",
    constituency: "Manalur",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-65",
    name: "Xavier Chittilappilly",
    constituency: "Wadakkanchery",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-66",
    name: "K Rajan",
    constituency: "Ollur",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-67",
    name: "Rajan J Pallan",
    constituency: "Thrissur",
    district: "Thrissur",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-68",
    name: "Geetha Gopi",
    constituency: "Nattika",
    district: "Thrissur",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-69",
    name: "K K Valsaraj",
    constituency: "Kaipamangalam",
    district: "Thrissur",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-70",
    name: "Thomas Unniyadan",
    constituency: "Irinjalakuda",
    district: "Thrissur",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
    {
    id: "mla-71",
    name: "K K Ramachandran",
    constituency: "Puthukkad",
    district: "Thrissur",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-72",
    name: "Saneeshkumar Joseph",
    constituency: "Chalakudy",
    district: "Thrissur",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-73",
    name: "O J Janeesh",
    constituency: "Kodungallur",
    district: "Thrissur",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-74",
    name: "Manoj Moothedan",
    constituency: "Perumbavoor",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-75",
    name: "Roji M John",
    constituency: "Angamaly",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-76",
    name: "Anwar Sadath",
    constituency: "Aluva",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-77",
    name: "V E Abdul Gafoor",
    constituency: "Kalamassery",
    district: "Ernakulam",
    party: "IUML",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-78",
    name: "V D Satheesan",
    constituency: "Paravur",
    district: "Ernakulam",
    party: "INC",
    role: "Chief Minister",
    email: "",
    phone: ""
  },
  {
    id: "mla-79",
    name: "Tony Chammany",
    constituency: "Vypeen",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-80",
    name: "Mohammed Shiyas",
    constituency: "Kochi",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-81",
    name: "Deepak Joy",
    constituency: "Thripunithura",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-82",
    name: "T J Vinod",
    constituency: "Ernakulam",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-83",
    name: "Uma Thomas",
    constituency: "Thrikkakara",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-84",
    name: "V P Sajeendran",
    constituency: "Kunnathunadu",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-85",
    name: "Anoop Jacob",
    constituency: "Piravom",
    district: "Ernakulam",
    party: "KC(J)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-86",
    name: "DR. Mathew Kuzhalnadan",
    constituency: "Muvattupuzha",
    district: "Ernakulam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-87",
    name: "Shibu Theckumpuram",
    constituency: "Kothamangalam",
    district: "Ernakulam",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-88",
    name: "F Raja",
    constituency: "Devikulam",
    district: "Idukki",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-89",
    name: "Senapathy Venu",
    constituency: "Udumbanchola",
    district: "Idukki",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-90",
    name: "Apu John Joseph",
    constituency: "Thodupuzha",
    district: "Idukki",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-91",
    name: "Roy K Paulose",
    constituency: "Idukki",
    district: "Idukki",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-92",
    name: "Cyriac Thomas",
    constituency: "Peerumade",
    district: "Idukki",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-93",
    name: "Mani C Kappan",
    constituency: "Pala",
    district: "Kottayam",
    party: "IND",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-94",
    name: "Mons Joseph",
    constituency: "Kaduthuruthy",
    district: "Kottayam",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-95",
    name: "K Binimon",
    constituency: "Vaikom",
    district: "Kottayam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-96",
    name: "Nattakom Suresh",
    constituency: "Ettumanoor",
    district: "Kottayam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-97",
    name: "Thiruvanchoor Radhakrishnan",
    constituency: "Kottayam",
    district: "Kottayam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-98",
    name: "Chandy Oommen",
    constituency: "Puthuppally",
    district: "Kottayam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-99",
    name: "Vinu Job Kuzhimannil",
    constituency: "Changanassery",
    district: "Kottayam",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-100",
    name: "Rony K Baby",
    constituency: "Kanjirappally",
    district: "Kottayam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-101",
    name: "Sebastian M J",
    constituency: "Poonjar",
    district: "Kottayam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-102",
    name: "Shanimol Usman",
    constituency: "Aroor",
    district: "Alappuzha",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-103",
    name: "P Prasad",
    constituency: "Cherthala",
    district: "Alappuzha",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-104",
    name: "A D Thomas",
    constituency: "Alappuzha",
    district: "Alappuzha",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-105",
    name: "G Sudhakaran",
    constituency: "Ambalappuzha",
    district: "Alappuzha",
    party: "IND",
    role: "Member",
    email: "",
    phone: ""
  },
    {
    id: "mla-106",
    name: "Reji Cheriyan",
    constituency: "Kuttanad",
    district: "Alappuzha",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-107",
    name: "Ramesh Chennithala",
    constituency: "Haripad",
    district: "Alappuzha",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-108",
    name: "M Liju",
    constituency: "Kayamkulam",
    district: "Alappuzha",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-109",
    name: "M S Arun Kumar",
    constituency: "Mavelikkara",
    district: "Alappuzha",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-110",
    name: "Saji Cheriyan",
    constituency: "Chengannur",
    district: "Alappuzha",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-111",
    name: "Varghese Mammen",
    constituency: "Thiruvalla",
    district: "Pathanamthitta",
    party: "KC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-112",
    name: "Pazhakulam Madhu",
    constituency: "Ranni",
    district: "Pathanamthitta",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-113",
    name: "Abin Varkey Kodiyattu",
    constituency: "Aranmula",
    district: "Pathanamthitta",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-114",
    name: "K U Jenish Kumar",
    constituency: "Konni",
    district: "Pathanamthitta",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-115",
    name: "C V Santhakumar",
    constituency: "Adoor",
    district: "Pathanamthitta",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-116",
    name: "C R Mahesh",
    constituency: "Karunagappally",
    district: "Kollam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-117",
    name: "Shibu Baby John",
    constituency: "Chavara",
    district: "Kollam",
    party: "RSP",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-118",
    name: "Ullas Kovur",
    constituency: "Kunnathur",
    district: "Kollam",
    party: "RSP",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-119",
    name: "K N Balagopal",
    constituency: "Kottarakkara",
    district: "Kollam",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-120",
    name: "Jyothikumar Chamakkala",
    constituency: "Pathanapuram",
    district: "Kollam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-121",
    name: "C Ajayaprasad",
    constituency: "Punalur",
    district: "Kollam",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-122",
    name: "M M Naseer",
    constituency: "Chadayamangalam",
    district: "Kollam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-123",
    name: "P C Vishnunadh",
    constituency: "Kundara",
    district: "Kollam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-124",
    name: "Bindu Krishna",
    constituency: "Kollam",
    district: "Kollam",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-125",
    name: "Vishnu Mohan",
    constituency: "Eravipuram",
    district: "Kollam",
    party: "RSP",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-126",
    name: "B B Gopakumar",
    constituency: "Chathannoor",
    district: "Kollam",
    party: "BJP",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-127",
    name: "V Joy",
    constituency: "Varkala",
    district: "Thiruvananthapuram",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-128",
    name: "O S Ambika",
    constituency: "Attingal",
    district: "Thiruvananthapuram",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-129",
    name: "Ramya Haridas",
    constituency: "Chirayinkeezhu",
    district: "Thiruvananthapuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-130",
    name: "G R Anil",
    constituency: "Nedumangad",
    district: "Thiruvananthapuram",
    party: "CPI",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-131",
    name: "Sudheersha Palode",
    constituency: "Vamanapuram",
    district: "Thiruvananthapuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-132",
    name: "V Muraleedharan",
    constituency: "Kazhakkoottam",
    district: "Thiruvananthapuram",
    party: "BJP",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-133",
    name: "K Muraleedharan",
    constituency: "Vattiyoorkavu",
    district: "Thiruvananthapuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-134",
    name: "C P John",
    constituency: "Thiruvananthapuram",
    district: "Thiruvananthapuram",
    party: "CMPKSC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-135",
    name: "Rajeev Chandrasekhar",
    constituency: "Nemom",
    district: "Thiruvananthapuram",
    party: "BJP",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-136",
    name: "G Steephen",
    constituency: "Aruvikkara",
    district: "Thiruvananthapuram",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-137",
    name: "C K Hareendran",
    constituency: "Parassala",
    district: "Thiruvananthapuram",
    party: "CPI(M)",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-138",
    name: "M R Baiju",
    constituency: "Kattakkada",
    district: "Thiruvananthapuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-139",
    name: "M Vincent",
    constituency: "Kovalam",
    district: "Thiruvananthapuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  },
  {
    id: "mla-140",
    name: "N Shakthan",
    constituency: "Neyyattinkara",
    district: "Thiruvananthapuram",
    party: "INC",
    role: "Member",
    email: "",
    phone: ""
  }
];

export const departments = [
  {
    id: "dept-1",
    name: "General Administration Department",
    minister: "Shri. V. D. Satheesan",
    description:
      "Coordinates overall state administration, cabinet affairs, civil services and governance reforms.",
    email: "gad@kerala.gov.in",
    website: "https://gad.kerala.gov.in",
    iconName: "FileText",
  },
  {
    id: "dept-2",
    name: "Finance Department",
    minister: "Shri. V. D. Satheesan",
    description:
      "Handles state finances, treasury, taxation, budget preparation and fiscal planning.",
    email: "finance@kerala.gov.in",
    website: "https://finance.kerala.gov.in",
    iconName: "TrendingUp",
  },
  {
    id: "dept-3",
    name: "Home Department",
    minister: "Shri. Ramesh Chennithala",
    description:
      "Responsible for police administration, internal security, vigilance and prisons.",
    email: "home@kerala.gov.in",
    website: "https://home.kerala.gov.in",
    iconName: "Shield",
  },
  {
    id: "dept-4",
    name: "Law Department",
    minister: "Shri. V. D. Satheesan",
    description:
      "Provides legal advice to the government and handles legislative drafting.",
    email: "law@kerala.gov.in",
    website: "https://law.kerala.gov.in",
    iconName: "Scale",
  },
  {
    id: "dept-5",
    name: "Revenue Department",
    minister: "Shri. A. P. Anil Kumar",
    description:
      "Manages land administration, disaster management and revenue collection.",
    email: "revenue@kerala.gov.in",
    website: "https://revenue.kerala.gov.in",
    iconName: "Map",
  },
  {
    id: "dept-6",
    name: "Agriculture Department",
    minister: "Shri. T. Siddique",
    description:
      "Supports agriculture development, farmers welfare and soil conservation.",
    email: "agriculture@kerala.gov.in",
    website: "https://keralaagriculture.gov.in",
    iconName: "Leaf",
  },
  {
    id: "dept-7",
    name: "Animal Husbandry Department",
    minister: "Smt. Bindu Krishna",
    description:
      "Promotes livestock development, veterinary services and animal welfare.",
    email: "ahd@kerala.gov.in",
    website: "https://ahd.kerala.gov.in",
    iconName: "Cat",
  },
  {
    id: "dept-8",
    name: "Dairy Development Department",
    minister: "Smt. Bindu Krishna",
    description:
      "Coordinates dairy farming development and milk production initiatives.",
    email: "dairy@kerala.gov.in",
    website: "https://dairydevelopment.kerala.gov.in",
    iconName: "Milk",
  },
  {
    id: "dept-9",
    name: "Fisheries Department",
    minister: "Shri. V. E. Abdul Gafoor",
    description:
      "Handles fisheries development, coastal welfare and harbour engineering.",
    email: "fisheries@kerala.gov.in",
    website: "https://fisheries.kerala.gov.in",
    iconName: "Fish",
  },
  {
    id: "dept-10",
    name: "Forest & Wildlife Department",
    minister: "Shri. Shibu Baby John",
    description:
      "Protects forests, biodiversity and wildlife sanctuaries across Kerala.",
    email: "forest@kerala.gov.in",
    website: "https://forest.kerala.gov.in",
    iconName: "Trees",
  },
  {
    id: "dept-11",
    name: "Health & Family Welfare Department",
    minister: "Shri. K. Muraleedharan",
    description:
      "Manages healthcare services, hospitals and public health initiatives.",
    email: "health@kerala.gov.in",
    website: "https://dhs.kerala.gov.in",
    iconName: "Heart",
  },
  {
    id: "dept-12",
    name: "Medical Education Department",
    minister: "Shri. K. Muraleedharan",
    description:
      "Supervises government medical colleges and medical education institutions.",
    email: "medicaledu@kerala.gov.in",
    website: "https://dme.kerala.gov.in",
    iconName: "Stethoscope",
  },
  {
    id: "dept-13",
    name: "AYUSH Department",
    minister: "Shri. K. Muraleedharan",
    description:
      "Promotes Ayurveda, Yoga, Naturopathy, Unani, Siddha and Homeopathy.",
    email: "ayush@kerala.gov.in",
    website: "https://ism.kerala.gov.in",
    iconName: "Activity",
  },
  {
    id: "dept-14",
    name: "General Education Department",
    minister: "Shri. N. Samsudheen",
    description:
      "Handles school education, literacy programs and curriculum administration.",
    email: "education@kerala.gov.in",
    website: "https://education.kerala.gov.in",
    iconName: "GraduationCap",
  },
  {
    id: "dept-15",
    name: "Higher Education Department",
    minister: "Shri. Roji M. John",
    description:
      "Oversees universities, colleges and higher education institutions.",
    email: "higheredu@kerala.gov.in",
    website: "https://highereducation.kerala.gov.in",
    iconName: "University",
  },
  {
    id: "dept-16",
    name: "Technical Education Department",
    minister: "Shri. Roji M. John",
    description:
      "Manages polytechnic colleges, engineering education and skill training.",
    email: "technicaledu@kerala.gov.in",
    website: "https://dtekerala.gov.in",
    iconName: "Laptop",
  },
  {
    id: "dept-17",
    name: "Industries & Commerce Department",
    minister: "Shri. P. K. Kunhalikutty",
    description:
      "Promotes industries, MSMEs, startups and commercial growth.",
    email: "industries@kerala.gov.in",
    website: "https://industries.kerala.gov.in",
    iconName: "Briefcase",
  },
  {
    id: "dept-18",
    name: "Information Technology Department",
    minister: "Shri. P. K. Kunhalikutty",
    description:
      "Develops IT infrastructure, e-governance and digital transformation.",
    email: "it@kerala.gov.in",
    website: "https://it.kerala.gov.in",
    iconName: "Cpu",
  },
  {
    id: "dept-19",
    name: "Public Works Department (PWD)",
    minister: "Shri. P. K. Basheer",
    description:
      "Responsible for roads, bridges and public infrastructure projects.",
    email: "pwd@kerala.gov.in",
    website: "https://pwd.kerala.gov.in",
    iconName: "Hammer",
  },
  {
    id: "dept-20",
    name: "Water Resources Department",
    minister: "Shri. Mons Joseph",
    description:
      "Handles irrigation, groundwater and water resource management.",
    email: "water@kerala.gov.in",
    website: "https://wrd.kerala.gov.in",
    iconName: "Droplet",
  },
  {
    id: "dept-21",
    name: "Power Department",
    minister: "Adv. Sunny Joseph",
    description:
      "Manages electricity generation, renewable energy and power distribution.",
    email: "power@kerala.gov.in",
    website: "https://power.kerala.gov.in",
    iconName: "Zap",
  },
  {
    id: "dept-22",
    name: "Transport Department",
    minister: "Shri. C. P. John",
    description:
      "Supervises public transport, road safety and motor vehicle administration.",
    email: "transport@kerala.gov.in",
    website: "https://transport.kerala.gov.in",
    iconName: "Bus",
  },
  {
    id: "dept-23",
    name: "Tourism Department",
    minister: "Shri. P. C. Vishnunadh",
    description:
      "Promotes tourism, destination branding and sustainable tourism initiatives.",
    email: "info@keralatourism.org",
    website: "https://www.keralatourism.org",
    iconName: "Compass",
  },
  {
    id: "dept-24",
    name: "Culture Department",
    minister: "Shri. P. C. Vishnunadh",
    description:
      "Preserves Kerala’s cultural heritage, arts and traditional programs.",
    email: "culture@kerala.gov.in",
    website: "https://culturalaffairs.kerala.gov.in",
    iconName: "Music",
  },
  {
    id: "dept-25",
    name: "Sports & Youth Affairs Department",
    minister: "Shri. O. J. Janeesh",
    description:
      "Promotes sports development, youth welfare and athletic excellence.",
    email: "sports@kerala.gov.in",
    website: "https://sportskerala.org",
    iconName: "Trophy",
  },
  {
    id: "dept-26",
    name: "Local Self Government Department",
    minister: "Shri. K. M. Shaji",
    description:
      "Coordinates panchayats, municipalities and decentralized governance.",
    email: "lsgd@kerala.gov.in",
    website: "https://lsgkerala.gov.in",
    iconName: "Building2",
  },
  {
    id: "dept-27",
    name: "Rural Development Department",
    minister: "Shri. K. M. Shaji",
    description:
      "Implements rural welfare schemes and village infrastructure projects.",
    email: "ruraldev@kerala.gov.in",
    website: "https://rdd.kerala.gov.in",
    iconName: "Home",
  },
  {
    id: "dept-28",
    name: "Housing Department",
    minister: "Shri. Mons Joseph",
    description:
      "Develops affordable housing and housing welfare projects.",
    email: "housing@kerala.gov.in",
    website: "https://housing.kerala.gov.in",
    iconName: "House",
  },
  {
    id: "dept-29",
    name: "Food & Civil Supplies Department",
    minister: "Shri. Anoop Jacob",
    description:
      "Handles ration distribution, food security and consumer welfare.",
    email: "foodsupplies@kerala.gov.in",
    website: "https://civilsupplieskerala.gov.in",
    iconName: "ShoppingCart",
  },
  {
    id: "dept-30",
    name: "Labour Department",
    minister: "Smt. Bindu Krishna",
    description:
      "Protects labour rights, employment welfare and industrial relations.",
    email: "labour@kerala.gov.in",
    website: "https://labour.kerala.gov.in",
    iconName: "HardHat",
  },
  {
    id: "dept-31",
    name: "Social Justice Department",
    minister: "Shri. V. E. Abdul Gafoor",
    description:
      "Implements welfare schemes for marginalized communities and differently abled persons.",
    email: "socialjustice@kerala.gov.in",
    website: "https://sjd.kerala.gov.in",
    iconName: "Users",
  },
  {
    id: "dept-32",
    name: "Women & Child Development Department",
    minister: "Smt. Bindu Krishna",
    description:
      "Promotes women empowerment and child welfare initiatives.",
    email: "wcd@kerala.gov.in",
    website: "https://wcd.kerala.gov.in",
    iconName: "Baby",
  },
  {
    id: "dept-33",
    name: "SC/ST Development Department",
    minister: "Shri. K. A. Thulasi",
    description:
      "Implements welfare schemes for Scheduled Castes and Scheduled Tribes.",
    email: "scst@kerala.gov.in",
    website: "https://scdd.kerala.gov.in",
    iconName: "Users2",
  },
  {
    id: "dept-34",
    name: "Minority Welfare Department",
    minister: "Shri. N. Samsudheen",
    description:
      "Coordinates welfare schemes and educational support for minorities.",
    email: "minority@kerala.gov.in",
    website: "https://minoritywelfare.kerala.gov.in",
    iconName: "Handshake",
  },
  {
    id: "dept-35",
    name: "Environment Department",
    minister: "Adv. Sunny Joseph",
    description:
      "Promotes environmental conservation and climate resilience initiatives.",
    email: "environment@kerala.gov.in",
    website: "https://envt.kerala.gov.in",
    iconName: "Globe",
  },
  {
    id: "dept-36",
    name: "Planning & Economic Affairs Department",
    minister: "Shri. V. D. Satheesan",
    description:
      "Prepares state development plans and economic growth strategies.",
    email: "planning@kerala.gov.in",
    website: "https://spb.kerala.gov.in",
    iconName: "BarChart3",
  },
  {
    id: "dept-37",
    name: "Science & Technology Department",
    minister: "Shri. V. D. Satheesan",
    description:
      "Supports scientific innovation, research institutions and technology development.",
    email: "science@kerala.gov.in",
    website: "https://kstc.kerala.gov.in",
    iconName: "FlaskConical",
  },
  {
    id: "dept-38",
    name: "Co-operation Department",
    minister: "Shri. M. Liju",
    description:
      "Oversees cooperative societies and cooperative banking institutions.",
    email: "cooperation@kerala.gov.in",
    website: "https://cooperation.kerala.gov.in",
    iconName: "HandshakeIcon",
  },
  {
    id: "dept-39",
    name: "Excise Department",
    minister: "Shri. M. Liju",
    description:
      "Regulates excise administration and enforcement activities.",
    email: "excise@kerala.gov.in",
    website: "https://excise.kerala.gov.in",
    iconName: "ShieldCheck",
  },
  {
    id: "dept-40",
    name: "Ports Department",
    minister: "Shri. V. D. Satheesan",
    description:
      "Handles port infrastructure, maritime trade and coastal shipping.",
    email: "ports@kerala.gov.in",
    website: "https://ports.kerala.gov.in",
    iconName: "Ship",
  },
];

export const announcements = [
  {
    id: "ann-1",
    date: "May 24, 2026",
    title: "16th Kerala Legislative Assembly - Commencement of 1st Session",
    summary: "The Governor has summoned the 1st Session of the 16th Kerala Legislative Assembly to assemble at 9:00 AM on Monday, June 15, 2026.",
    category: "Session Alert",
    important: true
  },
  {
    id: "ann-2",
    date: "May 20, 2026",
    title: "Introduction of Kerala Public Health Amendment Bill 2026",
    summary: "The draft of the Kerala Public Health Amendment Bill 2026 has been published for public comments. Suggestions can be submitted online before June 5, 2026.",
    category: "Circular",
    important: false
  },
  {
    id: "ann-3",
    date: "May 18, 2026",
    title: "Applications Invited for Niyamasabha Internship Programme 2026-27",
    summary: "Applications are invited from postgraduate students of law, political science, and public administration for the annual Legislative Research Internship.",
    category: "Press Release",
    important: false
  },
  {
    id: "ann-4",
    date: "May 15, 2026",
    title: "Official Press Briefing on Assembly Committee Report Submissions",
    summary: "The Committee on Public Accounts (PAC) has submitted its 18th report regarding expenditure audit reviews of public infrastructure programs.",
    category: "General News",
    important: false
  },
  {
    id: "ann-5",
    date: "May 10, 2026",
    title: "Tender Notification: Digitization of Archives and Old Library Manuscripts",
    summary: "E-tenders are invited from qualified organizations for the conservation, digitization, and indexation of legislative assembly proceedings.",
    category: "Tender",
    important: false
  }
];

export const assemblySessions = [
  {
    id: "sess-1",
    title: "15th Assembly - 10th Session",
    dates: "Jan 25, 2026 - Feb 28, 2026",
    status: "Concluded",
    sittingDays: "22",
    billsPassed: [
      { name: "Kerala Co-operative Societies (Amendment) Bill, 2026", status: "Passed", date: "Feb 12, 2026" },
      { name: "Kerala Headload Workers (Welfare Fund) Amendment Bill, 2026", status: "Passed", date: "Feb 19, 2026" },
      { name: "Kerala Panchayat Raj (Amendment) Bill, 2026", status: "Passed", date: "Feb 24, 2026" }
    ],
    summary: "This session focused heavily on the state budget presentation for FY 2026-27, co-operative banking reforms, and decentralization updates."
  },
  {
    id: "sess-2",
    title: "15th Assembly - 9th Session",
    dates: "Oct 12, 2025 - Nov 18, 2025",
    status: "Concluded",
    sittingDays: "18",
    billsPassed: [
      { name: "Kerala Healthcare Service Persons (Prevention of Violence) Amendment Bill, 2025", status: "Passed", date: "Oct 22, 2025" },
      { name: "Kerala Maritime Board (Amendment) Bill, 2025", status: "Passed", date: "Nov 05, 2025" }
    ],
    summary: "The session was dominated by public health security discussions, coastal safety measures, and updates to the maritime board regulations."
  },
  {
    id: "sess-3",
    title: "16th Assembly - 1st Session (Upcoming)",
    dates: "June 15, 2026 - July 10, 2026",
    status: "Scheduled",
    sittingDays: "15 (Projected)",
    billsPassed: [
      { name: "Kerala Public Health (Consolidation & Amendment) Bill, 2026", status: "Pending", date: "Scheduled for debate" },
      { name: "Kerala IT Parks Safety & Regulation Bill, 2026", status: "Pending", date: "Scheduled for debate" }
    ],
    summary: "This upcoming session is scheduled to introduce the members of the 16th Niyamasabha, debate the comprehensive consolidation of public health laws, and discuss agricultural crop insurance reforms."
  }
];
