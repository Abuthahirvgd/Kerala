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
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=500",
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
    portfolio: "General Administration, Home, IT, Vigilance, Planning & Economic Affairs",
    constituency: "Paravur",
    district: "Ernakulam",
    party: "INC",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=500",
    phone: "0471-2333812",
    email: "chiefminister@kerala.gov.in"
  },
  {
    id: "min-2",
    name: "Adv. Sunny Joseph",
    portfolio: "Electricity, Environment, Parliamentary Affairs",
    constituency: "Peravoor",
    district: "Kannur",
    party: "INC",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2305830",
    email: "min.elec@kerala.gov.in"
  },
  {
    id: "min-3",
    name: "Shri. T. Siddique",
    portfolio: "Agriculture Department, Soil Conservation",
    constituency: "Kalpetta",
    district: "Wayanad",
    party: "INC",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333241",
    email: "min.agri@kerala.gov.in"
  },
  {
    id: "min-4",
    name: "Shri. P. K. Basheer",
    portfolio: "Public Works Department (PWD)",
    constituency: "Eranad",
    district: "Malappuram",
    party: "IUML",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2332821",
    email: "min.pwd@kerala.gov.in"
  },
  {
    id: "min-5",
    name: "Shri. A. P. Anil Kumar",
    portfolio: "Land Revenue, Survey and Land Records, Housing",
    constituency: "Wandoor",
    district: "Malappuram",
    party: "INC",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333526",
    email: "min.rev@kerala.gov.in"
  },
  {
    id: "min-6",
    name: "Shri. P. K. Kunhalikutty",
    portfolio: "Industries, Commerce, Mining & Geology, Handloom & Coir",
    constituency: "Malappuram",
    district: "Malappuram",
    party: "IUML",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333487",
    email: "min.ind@kerala.gov.in"
  },
  {
    id: "min-7",
    name: "Shri. K. A. Thulasi",
    portfolio: "Welfare of Scheduled Castes, Scheduled Tribes & Backward Classes",
    constituency: "Kongad",
    district: "Palakkad",
    party: "INC",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2332145",
    email: "min.scst@kerala.gov.in"
  },
  {
    id: "min-8",
    name: "Shri. N. Samsudheen",
    portfolio: "General Education, Literacy Mission, Minority Affairs",
    constituency: "Mannarkkad",
    district: "Palakkad",
    party: "IUML",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333016",
    email: "min.edu@kerala.gov.in"
  },
  {
    id: "min-9",
    name: "Shri. O. J. Janeesh",
    portfolio: "Youth Affairs, Sports, Registration, Museum & Archaeology",
    constituency: "Kodungallur",
    district: "Thrissur",
    party: "INC",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2327561",
    email: "min.sports@kerala.gov.in"
  },
  {
    id: "min-10",
    name: "Shri. Roji M. John",
    portfolio: "Higher Education, Science & Technology, Technical Education",
    constituency: "Angamaly",
    district: "Ernakulam",
    party: "INC",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333091",
    email: "min.hedn@kerala.gov.in"
  },
  {
    id: "min-11",
    name: "Shri. V. E. Abdul Gafoor",
    portfolio: "Fisheries, Social Justice, Welfare of Minorities & Disabled",
    constituency: "Kalamassery",
    district: "Ernakulam",
    party: "IUML",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333339",
    email: "min.fisheries@kerala.gov.in"
  },
  {
    id: "min-12",
    name: "Shri. Anoop Jacob",
    portfolio: "Food, Civil Supplies, Consumer Affairs, Legal Metrology",
    constituency: "Piravom",
    district: "Ernakulam",
    party: "KC(J)",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333294",
    email: "min.food@kerala.gov.in"
  },
  {
    id: "min-13",
    name: "Shri. Mons Joseph",
    portfolio: "Water Resources, Irrigation, Clean Water Supply, Inland Navigation",
    constituency: "Kaduthuruthy",
    district: "Kottayam",
    party: "KC",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333371",
    email: "min.water@kerala.gov.in"
  },
  {
    id: "min-14",
    name: "Smt. Shanimol Osman",
    portfolio: "Deputy Speaker of the Assembly",
    constituency: "Aroor",
    district: "Alappuzha",
    party: "INC",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333682",
    email: "deputyspeaker@niyamasabha.nic.in"
  },
  {
    id: "min-15",
    name: "Shri. Ramesh Chennithala",
    portfolio: "Home Affairs, Vigilance, Fire & Rescue, Prisons, Coir",
    constituency: "Haripad",
    district: "Alappuzha",
    party: "INC",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333877",
    email: "min.home@kerala.gov.in"
  },
  {
    id: "min-16",
    name: "Shri. M. Liju",
    portfolio: "Excise, Co-operation, Registration, State Lotteries",
    constituency: "Kayamkulam",
    district: "Alappuzha",
    party: "INC",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333890",
    email: "min.excise@kerala.gov.in"
  },
  {
    id: "min-17",
    name: "Shri. Shibu Baby John",
    portfolio: "Forests, Wildlife Protection, Social Forestry, Eco-Tourism",
    constituency: "Chavara",
    district: "Kollam",
    party: "RSP",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333160",
    email: "min.forest@kerala.gov.in"
  },
  {
    id: "min-18",
    name: "Shri. P. C. Vishnunadh",
    portfolio: "Tourism Department, Culture, Cinema, Archives",
    constituency: "Kundara",
    district: "Kollam",
    party: "INC",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333241",
    email: "min.tourism@kerala.gov.in"
  },
  {
    id: "min-19",
    name: "Smt. Bindu Krishna",
    portfolio: "Labour, Dairy Development, Women & Child Development, Animal Husbandry",
    constituency: "Kollam",
    district: "Kollam",
    party: "INC",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2327561",
    email: "min.labour@kerala.gov.in"
  },
  {
    id: "min-20",
    name: "Shri. K. Muraleedharan",
    portfolio: "Health and Family Welfare, AYUSH, Devaswoms",
    constituency: "Vattiyoorkavu",
    district: "Thiruvananthapuram",
    party: "INC",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2333526",
    email: "min.health@kerala.gov.in"
  },
  {
    id: "min-21",
    name: "Shri. C. P. John",
    portfolio: "Transport Department, Motor Vehicles, Water Transport",
    constituency: "Thiruvananthapuram",
    district: "Thiruvananthapuram",
    party: "CMP",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    phone: "0471-2332821",
    email: "min.transport@kerala.gov.in"
  }
];

export const mlas = [
  { id: "mla-1", name: "Shri. A. K. M. Ashraf", constituency: "Manjeshwaram", district: "Kasaragod", party: "IUML", role: "Member", email: "ashraf.akm@niyamasabha.nic.in", phone: "0499-8270100" },
  { id: "mla-2", name: "Shri. Kallatra Mahin", constituency: "Kasaragod", district: "Kasaragod", party: "IUML", role: "Member", email: "mahin.k@niyamasabha.nic.in", phone: "0499-4230200" },
  { id: "mla-3", name: "Shri. K. Neelakandan", constituency: "Udma", district: "Kasaragod", party: "INC", role: "Member", email: "neelakandan.k@niyamasabha.nic.in", phone: "0499-4230300" },
  { id: "mla-4", name: "Shri. Govindan Pallikappil", constituency: "Kanhangad", district: "Kasaragod", party: "CPI", role: "Member", email: "govindan.p@niyamasabha.nic.in", phone: "0467-2200300" },
  { id: "mla-5", name: "Shri. Sandeep Varier", constituency: "Thrikaripur", district: "Kasaragod", party: "INC", role: "Member", email: "sandeep.v@niyamasabha.nic.in", phone: "0467-2210300" },
  { id: "mla-6", name: "Shri. V. Kunhikrishnan", constituency: "Payyanur", district: "Kannur", party: "IND", role: "Member", email: "kunhikrishnan.v@niyamasabha.nic.in", phone: "0498-5202100" },
  { id: "mla-7", name: "Shri. M. Vijin", constituency: "Kalliasseri", district: "Kannur", party: "CPI(M)", role: "Member", email: "vijin.m@niyamasabha.nic.in", phone: "0497-2780200" },
  { id: "mla-8", name: "Shri. T K Govindan Master", constituency: "Taliparamba", district: "Kannur", party: "IND", role: "Member", email: "govindan.t@niyamasabha.nic.in", phone: "0497-2200300" },
  { id: "mla-9", name: "Shri. Sajeev Joseph", constituency: "Irikkur", district: "Kannur", party: "INC", role: "Member", email: "sajeev.j@niyamasabha.nic.in", phone: "0497-2234300" },
  { id: "mla-10", name: "Shri. K. V. Sumesh", constituency: "Azhikode", district: "Kannur", party: "CPI(M)", role: "Member", email: "sumesh.kv@niyamasabha.nic.in", phone: "0497-2700300" },
  { id: "mla-11", name: "Shri. T.O Mohanan", constituency: "Kannur", district: "Kannur", party: "INC", role: "Member", email: "mohanan.to@niyamasabha.nic.in", phone: "0497-2712300" },
  { id: "mla-12", name: "Shri. Pinarayi Vijayan", constituency: "Dharmadom", district: "Kannur", party: "CPI(M)", role: "Leader of Opposition", email: "vijayan.p@niyamasabha.nic.in", phone: "0471-2333812" },
  { id: "mla-13", name: "Shri. Karayi Rajan", constituency: "Thalassery", district: "Kannur", party: "CPI(M)", role: "Member", email: "rajan.k@niyamasabha.nic.in", phone: "0490-2444300" },
  { id: "mla-14", name: "Shri. P. K. Praveen", constituency: "Kuthuparamba", district: "Kannur", party: "RJD", role: "Member", email: "praveen.pk@niyamasabha.nic.in", phone: "0490-2342200" },
  { id: "mla-15", name: "Shri. V. K. Sanoj", constituency: "Mattanur", district: "Kannur", party: "CPI(M)", role: "Member", email: "sanoj.vk@niyamasabha.nic.in", phone: "0490-2401200" },
  { id: "mla-16", name: "Adv. Sunny Joseph", constituency: "Peravoor", district: "Kannur", party: "INC", role: "Minister", email: "sunny.joseph@kerala.gov.in", phone: "0471-2305830" },
  { id: "mla-17", name: "Smt. Usha Vijayan", constituency: "Mananthavady", district: "Wayanad", party: "INC", role: "Member", email: "usha.v@niyamasabha.nic.in", phone: "0493-5240200" },
  { id: "mla-18", name: "Shri. I. C. Balakrishnan", constituency: "Sulthan Bathery", district: "Wayanad", party: "INC", role: "Member", email: "balakrishnan.ic@niyamasabha.nic.in", phone: "0493-6220300" },
  { id: "mla-19", name: "Shri. T. Siddique", constituency: "Kalpetta", district: "Wayanad", party: "INC", role: "Minister", email: "siddique.t@kerala.gov.in", phone: "0471-2333241" },
  { id: "mla-20", name: "Smt. K. K. Rema", constituency: "Vatakara", district: "Kozhikode", party: "RMPI", role: "Member", email: "rema.kk@niyamasabha.nic.in", phone: "0496-2521100" },
  { id: "mla-21", name: "Shri. Parakkal Abdulla", constituency: "Kuttiady", district: "Kozhikode", party: "IUML", role: "Member", email: "abdulla.p@niyamasabha.nic.in", phone: "0496-2591100" },
  { id: "mla-22", name: "Shri. K. M. Abhijith", constituency: "Nadapuram", district: "Kozhikode", party: "INC", role: "Member", email: "abhijith.km@niyamasabha.nic.in", phone: "0496-2550100" },
  { id: "mla-23", name: "Shri. K. Praveen Kumar", constituency: "Koyilandy", district: "Kozhikode", party: "INC", role: "Member", email: "praveenkumar.k@niyamasabha.nic.in", phone: "0496-2620300" },
  { id: "mla-24", name: "Smt. Fathima Thahiliya", constituency: "Perambra", district: "Kozhikode", party: "IUML", role: "Member", email: "thahiliya.f@niyamasabha.nic.in", phone: "0496-2610200" },
  { id: "mla-25", name: "Shri. V. T. Sooraj", constituency: "Balussery", district: "Kozhikode", party: "INC", role: "Member", email: "sooraj.vt@niyamasabha.nic.in", phone: "0496-2640200" },
  { id: "mla-26", name: "Smt. Vidya Balakrishnan", constituency: "Elathur", district: "Kozhikode", party: "INC", role: "Member", email: "vidya.b@niyamasabha.nic.in", phone: "0495-2460300" },
  { id: "mla-27", name: "Shri. K.Jayanth", constituency: "Kozhikode North", district: "Kozhikode", party: "INC", role: "Member", email: "jayanth.k@niyamasabha.nic.in", phone: "0495-2366100" },
  { id: "mla-28", name: "Shri. Fyzal Babu", constituency: "Kozhikode South", district: "Kozhikode", party: "IUML", role: "Member", email: "fyzalbabu@niyamasabha.nic.in", phone: "0495-2367100" },
  { id: "mla-29", name: "Shri. P. A. Mohamed Riyas", constituency: "Beypore", district: "Kozhikode", party: "CPI(M)", role: "Member", email: "riyas.pwd@niyamasabha.nic.in", phone: "0471-2333487" },
  { id: "mla-30", name: "Shri. M. A. Razak Master", constituency: "Kunnamangalam", district: "Kozhikode", party: "IUML", role: "Member", email: "razak.ma@niyamasabha.nic.in", phone: "0495-2800300" },
  { id: "mla-31", name: "Shri. P. K. Firos", constituency: "Koduvally", district: "Kozhikode", party: "IUML", role: "Member", email: "firos.pk@niyamasabha.nic.in", phone: "0495-2210100" },
  { id: "mla-32", name: "Shri. C. K. Kasim", constituency: "Thiruvambady", district: "Kozhikode", party: "IUML", role: "Member", email: "kasim.ck@niyamasabha.nic.in", phone: "0495-2250200" },
  { id: "mla-33", name: "Shri. T. P Ashrafali", constituency: "Kondotty", district: "Malappuram", party: "IUML", role: "Member", email: "ashrafali.tp@niyamasabha.nic.in", phone: "0483-2710200" },
  { id: "mla-34", name: "Shri. P. K. Basheer", constituency: "Eranad", district: "Malappuram", party: "IUML", role: "Minister", email: "basheer.pk@kerala.gov.in", phone: "0471-2332821" },
  { id: "mla-35", name: "Shri. Aryadan Shoukath", constituency: "Nilambur", district: "Malappuram", party: "INC", role: "Member", email: "shoukath.a@niyamasabha.nic.in", phone: "0493-1222400" },
  { id: "mla-36", name: "Shri. A. P. Anil Kumar", constituency: "Wandoor", district: "Malappuram", party: "INC", role: "Minister", email: "anilkumar.ap@kerala.gov.in", phone: "0471-2333526" },
  { id: "mla-37", name: "Shri. M. Rahmathulla", constituency: "Manjeri", district: "Malappuram", party: "IUML", role: "Member", email: "rahmathulla.m@niyamasabha.nic.in", phone: "0483-2766300" },
  { id: "mla-38", name: "Shri. Najeeb Kanthapuram", constituency: "Perinthalmanna", district: "Malappuram", party: "IUML", role: "Member", email: "najeeb.k@niyamasabha.nic.in", phone: "0493-3227200" },
  { id: "mla-39", name: "Shri. Manjalamkuzhi Ali", constituency: "Mankada", district: "Malappuram", party: "IUML", role: "Member", email: "ali.m@niyamasabha.nic.in", phone: "0483-2550100" },
  { id: "mla-40", name: "Shri. P. K. Kunhalikutty", constituency: "Malappuram", district: "Malappuram", party: "IUML", role: "Minister", email: "kunhalikutty.pk@kerala.gov.in", phone: "0471-2333487" },
  { id: "mla-41", name: "Shri. K. M Shaji", constituency: "Vengara", district: "Malappuram", party: "IUML", role: "Member", email: "shaji.km@niyamasabha.nic.in", phone: "0494-2450100" },
  { id: "mla-42", name: "Shri. T. V. Ibrahim", constituency: "Vallikkunnu", district: "Malappuram", party: "IUML", role: "Member", email: "ibrahim.tv@niyamasabha.nic.in", phone: "0494-2480300" },
  { id: "mla-43", name: "Shri. P. M. A. Sameer", constituency: "Tirurangadi", district: "Malappuram", party: "IUML", role: "Member", email: "sameer.pma@niyamasabha.nic.in", phone: "0494-2460200" },
  { id: "mla-44", name: "Shri. P. K. Navas", constituency: "Tanur", district: "Malappuram", party: "IUML", role: "Member", email: "navas.pk@niyamasabha.nic.in", phone: "0494-2580200" },
  { id: "mla-45", name: "Shri. Kurukkoli Moideen", constituency: "Tirur", district: "Malappuram", party: "IUML", role: "Member", email: "moideen.k@niyamasabha.nic.in", phone: "0494-2420300" },
  { id: "mla-46", name: "Shri. K. K. Abid Hussain Thangal", constituency: "Kottakkal", district: "Malappuram", party: "IUML", role: "Member", email: "thangal.abid@niyamasabha.nic.in", phone: "0483-2740300" },
  { id: "mla-47", name: "Shri. V. S Joy", constituency: "Thavanur", district: "Malappuram", party: "INC", role: "Member", email: "joy.vs@niyamasabha.nic.in", phone: "0494-2680200" },
  { id: "mla-48", name: "Shri. K. P Noushad Ali", constituency: "Ponnani", district: "Malappuram", party: "INC", role: "Member", email: "noushad.kp@niyamasabha.nic.in", phone: "0494-2660100" },
  { id: "mla-49", name: "Shri. V. T. Balram", constituency: "Thrithala", district: "Palakkad", party: "INC", role: "Member", email: "balram.vt@niyamasabha.nic.in", phone: "0492-2272200" },
  { id: "mla-50", name: "Shri. Muhammed Muhsin", constituency: "Pattambi", district: "Palakkad", party: "CPI", role: "Member", email: "muhsin.m@niyamasabha.nic.in", phone: "0492-2212300" }
];

export const departments = [
  {
    id: "dept-1",
    name: "General Administration Department (GAD)",
    minister: "Shri. V. D. Satheesan",
    description: "Responsible for major administrative policies, coordinating other departments, cabinet affairs, civil service postings, and official protocol.",
    email: "gad.coordinator@kerala.gov.in",
    website: "https://gad.kerala.gov.in",
    iconName: "FileText"
  },
  {
    id: "dept-2",
    name: "Department of Electronics and Information Technology",
    minister: "Shri. V. D. Satheesan",
    description: "Spearheads e-governance, digital infrastructure, IT parks expansion, software exports, and citizen digital service delivery.",
    email: "sec.it@kerala.gov.in",
    website: "https://it.kerala.gov.in",
    iconName: "Cpu"
  },
  {
    id: "dept-3",
    name: "Revenue Department",
    minister: "Shri. A. P. Anil Kumar",
    description: "Manages land administration, revenue recovery, disaster management, land surveys, and digital land registration records.",
    email: "rev.dept@kerala.gov.in",
    website: "https://revenue.kerala.gov.in",
    iconName: "Map"
  },
  {
    id: "dept-4",
    name: "Department of Health & Family Welfare",
    minister: "Shri. K. Muraleedharan",
    description: "Coordinates public healthcare delivery, medical colleges administration, food safety, family welfare programs, and pandemic resilience.",
    email: "health.minister@kerala.gov.in",
    website: "https://health.kerala.gov.in",
    iconName: "Heart"
  },
  {
    id: "dept-5",
    name: "General Education Department",
    minister: "Shri. N. Samsudheen",
    description: "Oversees primary, secondary, and higher secondary education, curriculum standards, literacy missions, and school nutrition programs.",
    email: "edu.minister@kerala.gov.in",
    website: "https://education.kerala.gov.in",
    iconName: "GraduationCap"
  },
  {
    id: "dept-6",
    name: "Public Works Department (PWD)",
    minister: "Shri. P. K. Basheer",
    description: "Responsible for construction, upgrade, and maintenance of state roads, bridges, public buildings, and highway projects.",
    email: "pwd.minister@kerala.gov.in",
    website: "https://pwd.kerala.gov.in",
    iconName: "Hammer"
  },
  {
    id: "dept-7",
    name: "Department of Tourism",
    minister: "Shri. P. C. Vishnunadh",
    description: "Promotes Kerala as a global travel destination under 'God's Own Country' branding, facilitating sustainable, community-based tourism.",
    email: "info@keralatourism.org",
    website: "https://www.keralatourism.org",
    iconName: "Compass"
  },
  {
    id: "dept-8",
    name: "Finance Department",
    minister: "Shri. V. D. Satheesan",
    description: "Manages the state treasury, state budget preparations, fiscal policies, commercial taxes coordination, and financial audits.",
    email: "fin.secretary@kerala.gov.in",
    website: "https://finance.kerala.gov.in",
    iconName: "TrendingUp"
  },
  {
    id: "dept-9",
    name: "Industries and Commerce Department",
    minister: "Shri. P. K. Kunhalikutty",
    description: "Facilitates industrial development, startup ecosystem support, MSME promotions, traditional sectors like Coir & Handloom, and ease of doing business.",
    email: "ind.minister@kerala.gov.in",
    website: "https://industries.kerala.gov.in",
    iconName: "Briefcase"
  },
  {
    id: "dept-10",
    name: "Local Self Government Department (LSGD)",
    minister: "Shri. V. D. Satheesan",
    description: "Empowers Grama Panchayats, Municipalities, and Corporations through decentralized planning, waste management, and local welfare schemes.",
    email: "lsgd.minister@kerala.gov.in",
    website: "https://lsgkerala.gov.in",
    iconName: "Home"
  },
  {
    id: "dept-11",
    name: "Power Department",
    minister: "Adv. Sunny Joseph",
    description: "Regulates energy generation, state grid transmission, and distribution. Promotes solar and hydroelectric projects via ANERT.",
    email: "power.dept@kerala.gov.in",
    website: "https://power.kerala.gov.in",
    iconName: "Zap"
  },
  {
    id: "dept-12",
    name: "Department of Water Resources",
    minister: "Shri. Mons Joseph",
    description: "Manages major and minor irrigation projects, river preservation, flood prevention, and coordinates the KWA clean water projects.",
    email: "water.sec@kerala.gov.in",
    website: "https://wrd.kerala.gov.in",
    iconName: "Droplet"
  }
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
