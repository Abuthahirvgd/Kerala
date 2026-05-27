import React, { createContext, useContext, useState, useEffect } from "react";
import {
  governmentInfo as rawGovernmentInfo,
  statistics as rawStatistics,
  ministers as rawMinisters,
  mlas as rawMlas,
  departments as rawDepartments,
  announcements as rawAnnouncements,
  assemblySessions as rawAssemblySessions
} from "../data/mockData";

const LanguageContext = createContext();

const translations = {
  // General UI / Navbar
  "Home": "ഹോം",
  "Ministers": "മന്ത്രിമാർ",
  "MLAs": "എം.എൽ.എമാർ",
  "Departments": "വകുപ്പുകൾ",
  "Sessions & Bills": "സമ്മേളനങ്ങളും ബില്ലുകളും",
  "About": "ഞങ്ങളെക്കുറിച്ച്",
  "Assembly Live": "അസംബ്ലി തത്സമയം",
  "Watch Assembly Live": "അസംബ്ലി തത്സമയം കാണുക",
  "Watch Sessions": "സമ്മേളനങ്ങൾ കാണുക",
  "Kerala Assembly": "കേരള നിയമസഭ",
  "Niyamasabha": "നിയമസഭ",
  "Official Legislative Portal": "ഔദ്യോഗിക നിയമസഭാ പോർട്ടൽ",
  "Scroll Down": "താഴേക്ക് സ്ക്രോൾ ചെയ്യുക",

  // Hero Section
  "Welcome to Niyamasabha. Shaping the future of Kerala through democratic dialogue, progressive legislation, and inclusive governance.": "നിയമസഭയിലേക്ക് സ്വാഗതം. ജനാധിപത്യപരമായ സംവാദങ്ങളിലൂടെയും പുരോഗമനപരമായ നിയമനിർമ്മാണത്തിലൂടെയും എല്ലാവരെയും ഉൾക്കൊള്ളുന്ന ഭരണത്തിലൂടെയും കേരളത്തിന്റെ ഭാവി രൂപപ്പെടുത്തുന്നു.",
  "Explore Members": "അംഗങ്ങളെ പരിചയപ്പെടാം",
  "140 Elected Members": "140 തിരഞ്ഞെടുക്കപ്പെട്ട അംഗങ്ങൾ",
  "Representing 14 Districts": "14 ജില്ലകളെ പ്രതിനിധീകരിക്കുന്നു",
  "Progressive Bills": "പുരോഗമന ബില്ലുകൾ",
  "Citizen-centric Legislation": "ജനകേന്ദ്രീകൃത നിയമനിർമ്മാണം",
  "Transparent Process": "സുതാര്യമായ പ്രക്രിയ",
  "Public Access & Live Debates": "പൊതുജന പ്രവേശനവും തത്സമയ സംവാദങ്ങളും",

  // Quick Nav Panel
  "Cabinet Council": "മന്ത്രിസഭാ കൗൺസിൽ",
  "Council of Ministers and portfolios": "മന്ത്രിമാരും അവരുടെ വകുപ്പുകളും",
  "Find Your MLA": "നിങ്ങളുടെ എം.എൽ.എയെ കണ്ടെത്തുക",
  "Search assembly members by constituency": "മണ്ഡലം അടിസ്ഥാനമാക്കി നിയമസഭാംഗങ്ങളെ തിരയുക",
  "Explore state administrative sectors": "സംസ്ഥാന ഭരണ മേഖലകളെക്കുറിച്ച് അറിയുക",
  "Assembly schedules and bill reports": "അസംബ്ലി ഷെഡ്യൂളുകളും ബിൽ റിപ്പോർട്ടുകളും",

  // Statistics Section
  "Demographic Metrics": "സ്ഥിതിവിവരക്കണക്കുകൾ",
  "Niyamasabha in Numbers": "നിയമസഭ അക്കങ്ങളിൽ",
  "Assembly Seats": "നിയമസഭാ സീറ്റുകൾ",
  "Elected Constituencies": "തിരഞ്ഞെടുക്കപ്പെട്ട മണ്ഡലങ്ങൾ",
  "Ruling Coalition": "ഭരണ മുന്നണി",
  "Current Session": "നടപ്പ് സമ്മേളനം",
  "UDF Alliance (Ruling)": "യു.ഡി.എഫ് മുന്നണി (ഭരണപക്ഷം)",
  "Government Coalition": "ഭരണ മുന്നണി",
  "LDF Alliance (Opposition)": "എൽ.ഡി.എഫ് മുന്നണി (പ്രതിപക്ഷം)",
  "Opposition Coalition": "പ്രതിപക്ഷ മുന്നണി",
  "NDA Alliance (Other)": "എൻ.ഡി.എ മുന്നണി (മറ്റുള്ളവ)",
  "Other Opposition": "മറ്റ് പ്രതിപക്ഷം",
  "Voter Turnout": "പോളിംഗ് ശതമാനം",
  "Assembly Elections": "നിയമസഭാ തിരഞ്ഞെടുപ്പ്",
  "Oversight Committees": "മേൽനോട്ട സമിതികൾ",
  "Standing Committees": "സ്റ്റാൻഡിംഗ് കമ്മിറ്റികൾ",

  // Leadership Section (CM Highlight)
  "Leadership": "നേതൃത്വം",
  "Leaders of Niyamasabha": "നിയമസഭാ നേതാക്കൾ",
  "Chief Minister": "മുഖ്യമന്ത്രി",
  "Assembly Speaker": "നിയമസഭാ സ്പീക്കർ",
  "Constituency": "നിയമസഭാ മണ്ഡലം",
  "Party": "രാഷ്ട്രീയ പാർട്ടി",
  "Constituency:": "മണ്ഡലം:",
  "Party:": "പാർട്ടി:",

  // News / Announcements
  "Media & Updates": "മീഡിയ & അപ്‌ഡേറ്റുകൾ",
  "News & Announcements": "വാർത്തകളും അറിയിപ്പുകളും",
  "View All Press Releases": "എല്ലാ പത്രക്കുറിപ്പുകളും കാണുക",
  "Important Update": "പ്രധാന അറിയിപ്പ്",
  "Upcoming Niyamasabha Session Details Released": "വരാനിരിക്കുന്ന നിയമസഭാ സമ്മേളനത്തിന്റെ വിവരങ്ങൾ പുറത്തുവിട്ടു",
  "The 11th Session of the 15th Assembly begins on June 15, 2026. Important bills including the comprehensive Public Health Amendment are scheduled for deliberation.": "15-ാം കേരള നിയമസഭയുടെ 11-ാം സമ്മേളനം 2026 ജൂൺ 15-ന് ആരംഭിക്കും. സമഗ്രമായ പൊതുജനാരോഗ്യ ഭേദഗതി ഉൾപ്പെടെയുള്ള പ്രധാന ബില്ലുകൾ ചർച്ചയ്ക്കായി നിശ്ചയിച്ചിട്ടുണ്ട്.",
  "View Session Agenda": "സമ്മേളന അജണ്ട കാണുക",
  "Calendar PDF": "കലണ്ടർ PDF",
  "Critical": "അതിപ്രധാനം",
  "Download Official Document": "ഔദ്യോഗിക രേഖ ഡൗൺലോഡ് ചെയ്യുക",

  // Ministers & MLAs Search Filters
  "Executive Cabinet": "മന്ത്രിസഭാ സമിതി",
  "Council of Ministers": "മന്ത്രിസഭ",
  "The cabinet council of the state of Kerala. Comprising ministers overseeing major governmental departments, administrative developments, and state executive policies.": "കേരള സംസ്ഥാനത്തിന്റെ മന്ത്രിസഭാ കൗൺസിൽ. പ്രധാന സർക്കാർ വകുപ്പുകൾ, ഭരണപരമായ വികസനങ്ങൾ, സംസ്ഥാനത്തിന്റെ ഭരണനയങ്ങൾ എന്നിവയ്ക്ക് മേൽനോട്ടം വഹിക്കുന്ന മന്ത്രിമാർ അടങ്ങുന്നു.",
  "Search by name, portfolio, constituency...": "പേര്, വകുപ്പ്, മണ്ഡലം എന്നിവ പ്രകാരം തിരയുക...",
  "Search by member name or constituency...": "അംഗത്തിന്റെ പേരോ മണ്ഡലമോ ഉപയോഗിച്ച് തിരയുക...",
  "Search departments or ministers...": "വകുപ്പുകളോ മന്ത്രിമാരെയോ തിരയുക...",
  "Found": "കണ്ടെത്തി",
  "Members": "അംഗങ്ങൾ",
  "Reset Filters": "ഫിൽട്ടറുകൾ ഒഴിവാക്കുക",
  "Select District": "ജില്ല തിരഞ്ഞെടുക്കുക",
  "Select Party": "പാർട്ടി തിരഞ്ഞെടുക്കുക",
  "No Members Found": "അംഗങ്ങളെ കണ്ടെത്താനായില്ല",
  "No MLAs match your current filter settings. Try adjusting or clearing search values.": "നിങ്ങൾ നൽകിയ ഫിൽട്ടറുകളുമായി പൊരുത്തപ്പെടുന്ന എം.എൽ.എമാരില്ല. തിരയൽ ഫലങ്ങൾ മാറ്റാൻ ശ്രമിക്കുക.",
  "No Ministers Found": "മന്ത്രിമാരെ കണ്ടെത്താനായില്ല",
  "Try adjusting your search criteria or changing filters.": "തിരയൽ വിവരങ്ങൾ മാറ്റാനോ ഫിൽട്ടറുകൾ ക്രമീകരിക്കാനോ ശ്രമിക്കുക.",
  "No Sectors Found": "വകുപ്പുകൾ കണ്ടെത്താനായില്ല",
  "Adjust search filters to explore state sectors.": "സംസ്ഥാന വകുപ്പുകളെക്കുറിച്ച് അറിയാൻ തിരയൽ ഫിൽട്ടറുകൾ മാറ്റുക.",
  "Legislative Representatives": "നിയമസഭാ പ്രതിനിധികൾ",
  "Members of Legislative Assembly": "നിയമസഭാംഗങ്ങൾ (എം.എൽ.എമാർ)",
  "Explore the profile of elected MLAs representing the 140 constituencies across the 14 districts of Kerala in the 15th Legislative Assembly.": "പതിനഞ്ചാം കേരള നിയമസഭയിലെ 14 ജില്ലകളിലായി 140 മണ്ഡലങ്ങളെ പ്രതിനിധീകരിക്കുന്ന തിരഞ്ഞെടുക്കപ്പെട്ട എം.എൽ.എമാരുടെ വിവരങ്ങൾ പരിശോധിക്കുക.",
  "District": "ജില്ല",
  "Email Member": "അംഗത്തിന് ഇമെയിൽ അയക്കുക",
  "Hon'ble Minister": "ബഹുമാനപ്പെട്ട മന്ത്രി",
  "Portfolios": "ചുമതലയുള്ള വകുപ്പുകൾ",
  "Email": "ഇമെയിൽ",
  "Call Minister": "മന്ത്രിയെ വിളിക്കുക",
  "Email Minister": "മന്ത്രിക്ക് ഇമെയിൽ അയക്കുക",

  // Departments
  "Administrative Sectors": "ഭരണ മേഖലകൾ",
  "Government Departments": "സർക്കാർ വകുപ്പുകൾ",
  "Overview of the administrative departments of the State of Kerala. Discover portfolios, responsibilities, official links, and contact emails for each sector.": "കേരള സംസ്ഥാനത്തിന്റെ ഭരണ വകുപ്പുകളുടെ വിവരങ്ങൾ. ഓരോ വകുപ്പിന്റെയും ചുമതലകൾ, ഉത്തരവാദിത്തങ്ങൾ, ഔദ്യോഗിക ലിങ്കുകൾ, കോൺടാക്റ്റ് ഇമെയിലുകൾ എന്നിവ മനസ്സിലാക്കാം.",
  "Total Sectors": "ആകെ വകുപ്പുകൾ",
  "Minister In-Charge": "ചുമതലയുള്ള മന്ത്രി",
  "Contact": "ബന്ധപ്പെടുക",
  "Official Site": "ഔദ്യോഗിക വെബ്സൈറ്റ്",
  "Minister In-Charge:": "ചുമതലയുള്ള മന്ത്രി:",

  // Sessions & Bills
  "Legislation & Debates": "നിയമനിർമ്മാണവും സംവാദങ്ങളും",
  "Assembly Sessions & Bills": "സമ്മേളനങ്ങളും ബില്ലുകളും",
  "Track legislative calendar schedules, view bills introduced or passed during state assembly sessions, and watch high-definition broadcast archives of Niyamasabha.": "നിയമസഭാ കലണ്ടറുകൾ പരിശോധിക്കുക, സഭാ സമ്മേളനങ്ങളിൽ അവതരിപ്പിച്ചതോ പാസാക്കിയതോ ആയ ബില്ലുകൾ കാണുക, നിയമസഭയുടെ തത്സമയ പ്രക്ഷേപണങ്ങൾ വീക്ഷിക്കുക.",
  "Live feed": "തത്സമയ സംപ്രേഷണം",
  "Offline": "ഓഫ്‌ലൈൻ",
  "Niyamasabha Webcast Player": "നിയമസഭാ വെബ്കാസ്റ്റ് പ്ലെയർ",
  "Next scheduled live broadcast: 11th Session commencement on Monday, June 15, 2026 at 9:00 AM. Tune in for live house proceedings.": "അടുത്ത തത്സമയ സംപ്രേഷണം: 11-ാം സമ്മേളനം ആരംഭിക്കുന്നത് 2026 ജൂൺ 15 തിങ്കളാഴ്ച രാവിലെ 9:00 മണിക്ക്. സഭാ നടപടികൾ തത്സമയം കാണാൻ ലോഗിൻ ചെയ്യുക.",
  "Standard Feed (Public Broadcast)": "സാധാരണ ഫീഡ് (പൊതു സംപ്രേഷണം)",
  "Resolution: 1080p": "റെസല്യൂഷൻ: 1080p",
  "Legislative Sessions History": "നിയമസഭാ സമ്മേളനങ്ങളുടെ ചരിത്രം",
  "all": "എല്ലാം",
  "scheduled": "ഷെഡ്യൂൾ ചെയ്തവ",
  "concluded": "പൂർത്തിയായവ",
  "Concluded": "പൂർത്തിയായി",
  "Scheduled": "നിശ്ചയിച്ചിരിക്കുന്നു",
  "Sittings": "സമ്മേളന ദിവസങ്ങൾ",
  "Major Bills Introduced / deliberated": "പ്രധാന ബില്ലുകൾ",
  "Bill Name": "ബില്ലിന്റെ പേര്",
  "Status": "നിലവിലെ സ്ഥിതി",
  "Date": "തീയതി",
  "Passed": "പാസാക്കി",
  "Pending": "തീരുമാനമാകാത്തത്",
  "Scheduled for debate": "ചർച്ചയ്ക്കായി നിശ്ചയിച്ചിരിക്കുന്നു",

  // About
  "Institutional Heritage": "പൈതൃകം",
  "About Niyamasabha": "നിയമസഭയെക്കുറിച്ച്",
  "Discover the history, architecture, and democratic structure of the Kerala Legislative Assembly, which has been at the forefront of social reform and policy innovation in India.": "ഇന്ത്യയിലെ സാമൂഹിക പരിഷ്കരണത്തിനും നയപരമായ നവീകരണത്തിനും മുൻപന്തിയിൽ നിന്നിട്ടുള്ള കേരള നിയമസഭയുടെ ചരിത്രം, വാസ്തുവിദ്യ, ജനാധിപത്യ ഘടന എന്നിവയെക്കുറിച്ച് അറിയുക.",
  "Assembly Structure": "സഭാ ഘടന",
  "The Democratic Architecture": "ജനാധിപത്യ ഘടന",
  "The Kerala Legislative Assembly consists of 140 elected members representing constituencies across 14 districts. The house is led by the Hon'ble Speaker, who maintains impartiality during legislative processes. The assembly serves as the state's supreme legislative authority, responsible for enacting laws, passing budgets, and providing oversight of state administration.": "കേരള നിയമസഭയിൽ 14 ജില്ലകളിലായുള്ള മണ്ഡലങ്ങളെ പ്രതിനിധീകരിക്കുന്ന 140 തിരഞ്ഞെടുക്കപ്പെട്ട അംഗങ്ങളുണ്ട്. നിയമനിർമ്മാണ പ്രക്രിയകളിൽ നിഷ്പക്ഷത പുലർത്തുന്ന ബഹുമാനപ്പെട്ട സ്പീക്കറാണ് സഭയെ നയിക്കുന്നത്. നിയമങ്ങൾ നിർമ്മിക്കുന്നതിനും ബഡ്ജറ്റുകൾ പാസാക്കുന്നതിനും സംസ്ഥാന ഭരണത്തിന് മേൽനോട്ടം വഹിക്കുന്നതിനും ഉത്തരവാദിയായ സംസ്ഥാനത്തെ പരമോന്നത നിയമനിർമ്മാണ സഭയാണിത്.",
  "Seats": "സീറ്റുകൾ",
  "Elected from Constituencies": "മണ്ഡലങ്ങളിൽ നിന്ന് തിരഞ്ഞെടുക്കപ്പെട്ടവർ",
  "Assembly Cycle": "സഭാ കാലാവധി",
  "5 Years": "5 വർഷം",
  "Standard Term Duration": "സാധാരണ കാലാവധി",
  "Palayam, Thiruvananthapuram": "പാളയം, തിരുവനന്തപുരം",
  "The Assembly Complex": "നിയമസഭാ മന്ദിരം",
  "Combining traditional Kerala architecture featuring sloping roofs and visual gables with modern grand pillars and administrative halls.": "ചരിഞ്ഞ മേൽക്കൂരകളും മനോഹരമായ മുഖപ്പുകളും ഉള്ള പരമ്പരാഗത കേരളീയ വാസ്തുവിദ്യയെ ആധുനികമായ വൻതൂണുകളോടും ഭരണനിർവ്വഹണ ഹാളുകളോടും സംയോജിപ്പിക്കുന്നു.",
  "Chronological Line": "ചരിത്ര രേഖ",
  "Historical Timeline": "ചരിത്രപരമായ ടൈംലൈൻ",

  // Filter Dropdowns
  "All Districts": "എല്ലാ ജില്ലകളും",
  "All Parties": "എല്ലാ പാർട്ടികളും",
  "All": "എല്ലാം",

  // Names / Parties / Places mappings
  // Governor
  "Shri. Arif Mohammed Khan": "ശ്രീ. ആരിഫ് മുഹമ്മദ് ഖാൻ",
  "Hon'ble Governor of Kerala": "ബഹുമാനപ്പെട്ട കേരള ഗവർണർ",
  "Shri. Arif Mohammed Khan is the Governor of Kerala. He has served as a Union Minister in several portfolios and has been an active voice in Indian public life for over four decades, promoting educational reforms and social integration.": "കേരള ഗവർണറാണ് ശ്രീ ആരിഫ് മുഹമ്മദ് ഖാൻ. വിവിധ വകുപ്പുകളിൽ കേന്ദ്രമന്ത്രിയായി സേവനമനുഷ്ഠിച്ചിട്ടുള്ള അദ്ദേഹം വിദ്യാഭ്യാസ പരിഷ്കരണങ്ങൾക്കും സാമൂഹിക ഐക്യത്തിനും വേണ്ടി നിലകൊള്ളുന്നു.",
  "September 6, 2019": "2019 സെപ്റ്റംബർ 6",

  // CM
  "Shri. V. D. Satheesan": "ശ്രീ. വി. ഡി. സതീശൻ",
  "Hon'ble Chief Minister of Kerala": "ബഹുമാനപ്പെട്ട കേരള മുഖ്യമന്ത്രി",
  "Democracy flourishes on transparency and responsive leadership. Our government is committed to the sustainable development of Kerala, matching social safety nets with industrial growth and technological innovation.": "സുതാര്യതയിലും ഉത്തരവാദിത്തമുള്ള നേതൃത്വത്തിലുമാണ് ജനാധിപത്യം അഭിവൃദ്ധിപ്പെടുന്നത്. സാമൂഹിക സുരക്ഷയും വ്യവസായ വളർച്ചയും സാങ്കേതിക നവീകരണവും ഉറപ്പാക്കി കേരളത്തിന്റെ സുസ്ഥിര വികസനത്തിനായി ഞങ്ങളുടെ സർക്കാർ പ്രതിജ്ഞാബദ്ധമാണ്.",
  "Shri. V. D. Satheesan is the Chief Minister of Kerala. Previously serving as the Leader of the Opposition in the 15th Assembly, he has represented the Paravur constituency since 2001. Under his leadership, the state prioritizes transparent administration, health security, and infrastructure.": "കേരള മുഖ്യമന്ത്രിയാണ് ശ്രീ വി.ഡി സതീശൻ. പതിനഞ്ചാം നിയമസഭയിലെ പ്രതിപക്ഷ നേതാവായിരുന്ന അദ്ദേഹം 2001 മുതൽ പറവൂർ മണ്ഡലത്തെ പ്രതിനിധീകരിക്കുന്നു. സുതാര്യമായ ഭരണം, ആരോഗ്യ സുരക്ഷ, അടിസ്ഥാന സൗകര്യ വികസനം എന്നിവയ്ക്കാണ് അദ്ദേഹത്തിന്റെ നേതൃത്വത്തിൽ സംസ്ഥാനം മുൻഗണന നൽകുന്നത്.",
  "Paravur (Ernakulam)": "പറവൂർ (എറണാകുളം)",
  "Indian National Congress (INC)": "ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ് (INC)",
  "Cliff House, Nanthancode, Thiruvananthapuram - 695003": "ക്ലിഫ് ഹൗസ്, നന്ദൻകോട്, തിരുവനന്തപുരം - 695003",

  // Speaker
  "Shri. Thiruvanchoor Radhakrishnan": "ശ്രീ. തിരുവഞ്ചൂർ രാധാകൃഷ്ണൻ",
  "Hon'ble Speaker of the Legislative Assembly": "ബഹുമാനപ്പെട്ട നിയമസഭാ സ്പീക്കർ",
  "The legislative chamber is a sanctuary for public deliberation. It is my duty to preserve the dignity of the house and ensure that the voices of all citizens are heard through productive legislative debate.": "നിയമസഭാ മന്ദിരം പൊതുജനാഭിപ്രായ രൂപീകരണത്തിനുള്ള വിശുദ്ധ സ്ഥലമാണ്. സഭയുടെ അന്തസ്സ് കാത്തുസൂക്ഷിക്കുകയും ഫലപ്രദമായ ചർച്ചകളിലൂടെ എല്ലാ പൗരന്മാരുടെയും ശബ്ദം കേൾക്കുന്നുവെന്ന് ഉറപ്പാക്കുകയും ചെയ്യുക എന്നത് എന്റെ കടമയാണ്.",
  "Shri. Thiruvanchoor Radhakrishnan is the Speaker of the 16th Kerala Legislative Assembly. A veteran leader representing the Kottayam constituency, he has previously served as the State Minister for Home, Forest, and Vigilance.": "പതിനാറാമത് കേരള നിയമസഭയുടെ സ്പീക്കറാണ് ശ്രീ തിരുവഞ്ചൂർ രാധാകൃഷ്ണൻ. കോട്ടയം മണ്ഡലത്തെ പ്രതിനിധീകരിക്കുന്ന മുതിർന്ന നേതാവായ അദ്ദേഹം നേരത്തെ സംസ്ഥാന ആഭ്യന്തരം, വനം, വിജിലൻസ് വകുപ്പ് മന്ത്രിയായി സേവനമനുഷ്ഠിച്ചിട്ടുണ്ട്.",
  "Kottayam (Kottayam)": "കോട്ടയം (കോട്ടയം)",
  "Neeti, Palayam, Thiruvananthapuram - 695033": "നീതി, പാളയം, തിരുവനന്തപുരം - 695033",

  // Statistics descriptions
  "Elected Constituencies": "തിരഞ്ഞെടുക്കപ്പെട്ട മണ്ഡലങ്ങൾ",
  "Government Coalition": "ഭരണ മുന്നണി",
  "Opposition Coalition": "പ്രതിപക്ഷ മുന്നണി",
  "Other Opposition": "മറ്റ് പ്രതിപക്ഷം",
  "Assembly Elections": "നിയമസഭാ തിരഞ്ഞെടുപ്പ്",
  "Standing Committees": "സ്റ്റാൻഡിംഗ് കമ്മിറ്റികൾ",
  " Seats": " സീറ്റുകൾ",

  // Political parties abbreviation
  "INC": "ഐ.എൻ.സി",
  "IUML": "ഐ.യു.എം.എൽ",
  "CPI": "സി.പി.ഐ",
  "CPI(M)": "സി.പി.ഐ(എം)",
  "KC(J)": "കേരള കോൺഗ്രസ് (ജെ)",
  "KC": "കേരള കോൺഗ്രസ്",
  "RSP": "ആർ.എസ്.പി",
  "CMP": "സി.എം.പി",
  "RMPI": "ആർ.എം.പി.ഐ",
  "IND": "സ്വതന്ത്രൻ",
  "CPI(M)": "സി.പി.ഐ (എം)",
  "RJD": "ആർ.ജെ.ഡി",
  "KC(M)": "കേരള കോൺഗ്രസ് (എം)",

  // Districts
  "Kasaragod": "കാസർഗോഡ്",
  "Kannur": "കണ്ണൂർ",
  "Wayanad": "വയനാട്",
  "Kozhikode": "കോഴിക്കോട്",
  "Malappuram": "മലപ്പുറം",
  "Palakkad": "പാലക്കാട്",
  "Thrissur": "തൃശ്ശൂർ",
  "Ernakulam": "എറണാകുളം",
  "Idukki": "ഇടുക്കി",
  "Kottayam": "കോട്ടയം",
  "Alappuzha": "ആലപ്പുഴ",
  "Pathanamthitta": "പത്തനംതിട്ട",
  "Kollam": "കൊല്ലം",
  "Thiruvananthapuram": "തിരുവനന്തപുരം",

  // Roles
  "Member": "അംഗം",
  "Leader of Opposition": "പ്രതിപക്ഷ നേതാവ്",
  "Minister": "മന്ത്രി",

  // Ministers Portfolios & Name mappings
  "Adv. Sunny Joseph": "അഡ്വ. സണ്ണി ജോസഫ്",
  "Electricity, Environment, Parliamentary Affairs": "വൈദ്യുതി, പരിസ്ഥിതി, പാർലമെന്ററി കാര്യങ്ങൾ",
  "Peravoor": "പേരാവൂർ",
  "Shri. T. Siddique": "ശ്രീ. ടി. സിദ്ദിഖ്",
  "Agriculture Department, Soil Conservation": "കൃഷി വകുപ്പ്, മണ്ണ് സംരക്ഷണം",
  "Kalpetta": "കൽപ്പറ്റ",
  "Shri. P. K. Basheer": "ശ്രീ. പി. കെ. ബഷീർ",
  "Public Works Department (PWD)": "പൊതുമരാമത്ത് വകുപ്പ് (PWD)",
  "Eranad": "ഏറനാട്",
  "Shri. A. P. Anil Kumar": "ശ്രീ. എ. പി. അനിൽ കുമാർ",
  "Land Revenue, Survey and Land Records, Housing": "ഭൂമി റവന്യൂ, സർവേയും ഭൂമി രേഖകളും, ഭവനം",
  "Wandoor": "വണ്ടൂർ",
  "Shri. P. K. Kunhalikutty": "ശ്രീ. പി. കെ. കുഞ്ഞാലിക്കുട്ടി",
  "Industries, Commerce, Mining & Geology, Handloom & Coir": "വ്യവസായം, വാണിജ്യം, ഖനനവും ജിയോളജിയും, കൈത്തറിയും കയറും",
  "Shri. K. A. Thulasi": "ശ്രീ. കെ. എ. തുളസി",
  "Welfare of Scheduled Castes, Scheduled Tribes & Backward Classes": "പട്ടികജാതി, പട്ടികവർഗ, പിന്നാക്ക വിഭാഗങ്ങളുടെ ക്ഷേമം",
  "Kongad": "കോങ്ങാട്",
  "Shri. N. Samsudheen": "ശ്രീ. എൻ. ഷംസുദ്ദീൻ",
  "General Education, Literacy Mission, Minority Affairs": "പൊതുവിദ്യാഭ്യാസം, സാക്ഷരതാ മിഷൻ, ന്യൂനപക്ഷ ക്ഷേമം",
  "Mannarkkad": "മണ്ണാർക്കാട്",
  "Shri. O. J. Janeesh": "ശ്രീ. ഒ. ജെ. ജനീഷ്",
  "Youth Affairs, Sports, Registration, Museum & Archaeology": "യുവജനകാര്യം, കായികം, രജിസ്ട്രേഷൻ, മ്യൂസിയം & പുരാവസ്തു വകുപ്പ്",
  "Kodungallur": "കൊടുങ്ങല്ലൂർ",
  "Shri. Roji M. John": "ശ്രീ. റോജി എം. ജോൺ",
  "Higher Education, Science & Technology, Technical Education": "ഉന്നതവിദ്യാഭ്യാസം, ശാസ്ത്ര സാങ്കേതിക വിദ്യ, സാങ്കേതിക വിദ്യാഭ്യാസം",
  "Angamaly": "അങ്കമാലി",
  "Shri. V. E. Abdul Gafoor": "ശ്രീ. വി. ഇ. അബ്ദുൽ ഗഫൂർ",
  "Fisheries, Social Justice, Welfare of Minorities & Disabled": "ഫിഷറീസ്, സാമൂഹിക നീതി, ന്യൂനപക്ഷ-ഭിന്നശേഷി ക്ഷേമം",
  "Kalamassery": "കളമശ്ശേരി",
  "Shri. Anoop Jacob": "ശ്രീ. അനൂപ് ജേക്കബ്",
  "Food, Civil Supplies, Consumer Affairs, Legal Metrology": "ഭക്ഷണം, സിവിൽ സപ്ലൈസ്, ഉപഭോക്തൃകാര്യം, ലീഗൽ മെട്രോളജി",
  "Piravom": "പിറവം",
  "Shri. Mons Joseph": "ശ്രീ. മോൻസ് ജോസഫ്",
  "Water Resources, Irrigation, Clean Water Supply, Inland Navigation": "ജലവിഭവം, ജലസേചനം, ശുദ്ധജല വിതരണം, ഉൾനാടൻ ജലഗതാഗതം",
  "Kaduthuruthy": "കടുത്തുരുത്തി",
  "Smt. Shanimol Osman": "ശ്രീമതി. ഷാനിമോൾ ഉസ്മാൻ",
  "Deputy Speaker of the Assembly": "നിയമസഭയുടെ ഡെപ്യൂട്ടി സ്പീക്കർ",
  "Aroor": "അരൂർ",
  "Shri. Ramesh Chennithala": "ശ്രീ. രമേശ് ചെന്നിത്തല",
  "Home Affairs, Vigilance, Fire & Rescue, Prisons, Coir": "ആഭ്യന്തരം, വിജിലൻസ്, ഫയർ & റെസ്ക്യൂ, ജയിലുകൾ, കയർ വകുപ്പ്",
  "Haripad": "ഹരിപ്പാട്",
  "Shri. M. Liju": "ശ്രീ. എം. ലിജു",
  "Excise, Co-operation, Registration, State Lotteries": "എക്സൈസ്, സഹകരണം, രജിസ്ട്രേഷൻ, സംസ്ഥാന ലോട്ടറികൾ",
  "Kayamkulam": "കായംകുളം",
  "Shri. Shibu Baby John": "ശ്രീ. ഷിബു ബേബി ജോൺ",
  "Forests, Wildlife Protection, Social Forestry, Eco-Tourism": "വനം, വന്യജീവി സംരക്ഷണം, സാമൂഹിക വനവൽക്കരണം, ഇക്കോ ടൂറിസം",
  "Chavara": "ചവറ",
  "Shri. P. C. Vishnunadh": "ശ്രീ. പി. സി. വിഷ്ണുനാഥ്",
  "Tourism Department, Culture, Cinema, Archives": "ടൂറിസം വകുപ്പ്, സാംസ്കാരികം, സിനിമ, ആർക്കൈവ്സ്",
  "Kundara": "കുണ്ടറ",
  "Smt. Bindu Krishna": "ശ്രീമതി. ബിന്ദു കൃഷ്ണ",
  "Labour, Dairy Development, Women & Child Development, Animal Husbandry": "തൊഴിൽ, ക്ഷീരവികസനം, വനിതാ ശിശുവികസനം, മൃഗസംരക്ഷണം",
  "Shri. K. Muraleedharan": "ശ്രീ. കെ. മുരളീധരൻ",
  "Health and Family Welfare, AYUSH, Devaswoms": "ആരോഗ്യവും കുടുംബക്ഷേമവും, ആയുഷ്, ദേവസ്വം വകുപ്പുകൾ",
  "Vattiyoorkavu": "വട്ടിയൂർക്കാവ്",
  "Shri. C. P. John": "ശ്രീ. സി. പി. ജോൺ",
  "Transport Department, Motor Vehicles, Water Transport": "ഗതാഗത വകുപ്പ്, മോട്ടോർ വാഹനങ്ങൾ, ജലഗതാഗതം",
  "General Administration, Home, IT, Vigilance, Planning & Economic Affairs": "പൊതുഭരണം, ആഭ്യന്തരം, ഐ.ടി, വിജിലൻസ്, ആസൂത്രണവും സാമ്പത്തിക കാര്യങ്ങളും",

  // MLAs
  "Shri. A. K. M. Ashraf": "ശ്രീ. എ. കെ. എം. അഷറഫ്", "Manjeshwaram": "മഞ്ചേശ്വരം",
  "Shri. Kallatra Mahin": "ശ്രീ. കല്ലട്ര മഹിൻ",
  "Shri. K. Neelakandan": "ശ്രീ. കെ. നീലകണ്ഠൻ", "Udma": "ഉദുമ",
  "Shri. Govindan Pallikappil": "ശ്രീ. ഗോവിന്ദൻ പള്ളിക്കാപ്പിൽ", "Kanhangad": "കാഞ്ഞങ്ങാട്",
  "Shri. Sandeep Varier": "ശ്രീ. സന്ദീപ് വാര്യർ", "Thrikaripur": "തൃക്കരിപ്പൂർ",
  "Shri. V. Kunhikrishnan": "ശ്രീ. വി. കുഞ്ഞികൃഷ്ണൻ", "Payyanur": "പയ്യന്നൂർ",
  "Shri. M. Vijin": "ശ്രീ. എം. വിജിൻ", "Kalliasseri": "കല്യാശ്ശേരി",
  "Shri. T K Govindan Master": "ശ്രീ. ടി. കെ. ഗോവിന്ദൻ മാസ്റ്റർ", "Taliparamba": "തളിപ്പറമ്പ്",
  "Shri. Sajeev Joseph": "ശ്രീ. സജീവ് ജോസഫ്", "Irikkur": "ഇരിക്കൂർ",
  "Shri. K. V. Sumesh": "ശ്രീ. കെ. വി. സുമേഷ്", "Azhikode": "അഴീക്കോട്",
  "Shri. T.O Mohanan": "ശ്രീ. ടി. ഒ. മോഹനൻ",
  "Shri. Pinarayi Vijayan": "ശ്രീ. പിണറായി വിജയൻ", "Dharmadom": "ധർമ്മടം",
  "Shri. Karayi Rajan": "ശ്രീ. കാരായി രാജൻ", "Thalassery": "തലശ്ശേരി",
  "Shri. P. K. Praveen": "ശ്രീ. പി. കെ. പ്രവീൺ", "Kuthuparamba": "കൂത്തുപറമ്പ്",
  "Shri. V. K. Sanoj": "ശ്രീ. വി. കെ. സനോജ്", "Mattanur": "മട്ടന്നൂർ",
  "Smt. Usha Vijayan": "ശ്രീമതി. ഉഷാ വിജയൻ", "Mananthavady": "മാനന്തവാടി",
  "Shri. I. C. Balakrishnan": "ശ്രീ. ഐ. സി. ബാലകൃഷ്ണൻ", "Sulthan Bathery": "സുൽത്താൻ ബത്തേരി",
  "Smt. K. K. Rema": "ശ്രീമതി. കെ. കെ. രമ", "Vatakara": "വടകര",
  "Shri. Parakkal Abdulla": "ശ്രീ. പാറക്കൽ അബ്ദുള്ള", "Kuttiady": "കുറ്റ്യാടി",
  "Shri. K. M Abhijith": "ശ്രീ. കെ. എം. അഭിജിത്ത്", "Nadapuram": "നാദാപുരം",
  "Shri. K. Praveen Kumar": "ശ്രീ. കെ. പ്രവീൺ കുമാർ", "Koyilandy": "കൊയിലാണ്ടി",
  "Smt. Fathima Thahiliya": "ശ്രീമതി. ഫാത്തിമ തഹ്‌ലിയ", "Perambra": "പേരാമ്പ്ര",
  "Shri. V. T. Sooraj": "ശ്രീ. വി. ടി. സൂരജ്", "Balussery": "ബാലുശ്ശേരി",
  "Smt. Vidya Balakrishnan": "ശ്രീമതി. വിദ്യ ബാലകൃഷ്ണൻ", "Elathur": "എലത്തൂർ",
  "Shri. K.Jayanth": "ശ്രീ. കെ. ജയന്ത്",
  "Shri. Fyzal Babu": "ശ്രീ. ഫൈസൽ ബാബു",
  "Shri. P. A. Mohamed Riyas": "ശ്രീ. പി. എ. മുഹമ്മദ് റിയാസ്", "Beypore": "ബേപ്പൂർ",
  "Shri. M. A. Razak Master": "ശ്രീ. എം. എ. റസാഖ് മാസ്റ്റർ", "Kunnamangalam": "കുന്ദമംഗലം",
  "Shri. P. K. Firos": "ശ്രീ. പി. കെ. ഫിറോസ്", "Koduvally": "കൊടുവള്ളി",
  "Shri. C. K. Kasim": "ശ്രീ. സി. കെ. കാസിം", "Thiruvambady": "തിരുവമ്പാടി",
  "Shri. T. P Ashrafali": "ശ്രീ. ടി. പി. അഷ്‌റഫലി", "Kondotty": "കൊണ്ടോട്ടി",
  "Shri. Aryadan Shoukath": "ശ്രീ. ആര്യാടൻ ശൗക്കത്ത്", "Nilambur": "നിലമ്പൂർ",
  "Shri. M. Rahmathulla": "ശ്രീ. എം. റഹ്മത്തുള്ള", "Manjeri": "മഞ്ചേരി",
  "Shri. Najeeb Kanthapuram": "ശ്രീ. നജീബ് കാന്തപുരം", "Perinthalmanna": "പെരിന്തൽമണ്ണ",
  "Shri. Manjalamkuzhi Ali": "ശ്രീ. മഞ്ഞളാംകുഴി അലി", "Mankada": "മങ്കട",
  "Shri. K. M Shaji": "ശ്രീ. കെ. എം. ഷാജി", "Vengara": "വേങ്ങര",
  "Shri. T. V. Ibrahim": "ശ്രീ. ടി. വി. ഇബ്രാഹിം", "Vallikkunnu": "വള്ളിക്കുന്ന്",
  "Shri. P. M. A. Sameer": "ശ്രീ. പി. എം. എ. സമീർ", "Tirurangadi": "തിരൂരങ്ങാടി",
  "Shri. P. K. Navas": "ശ്രീ. പി. കെ. നവാസ്", "Tanur": "താനൂർ",
  "Shri. Kurukkoli Moideen": "ശ്രീ. കുറുക്കോളി മൊയ്തീൻ", "Tirur": "തിരൂർ",
  "Shri. K. K. Abid Hussain Thangal": "ശ്രീ. കെ. കെ. ആബിദ് ഹുസൈൻ തങ്ങൾ", "Kottakkal": "കോട്ടയ്ക്കൽ",
  "Shri. V. S Joy": "ശ്രീ. വി. എസ്. ജോയ്", "Thavanur": "തവനൂർ",
  "Shri. K. P Noushad Ali": "ശ്രീ. കെ. പി. നൗഷാദ് അലി", "Ponnani": "പൊന്നാനി",
  "Shri. V. T. Balram": "ശ്രീ. വി. ടി. ബൽറാം", "Thrithala": "തൃത്താല",
  "Shri. Muhammed Muhsin": "ശ്രീ. മുഹമ്മദ് മുഹ്സിൻ", "Pattambi": "പട്ടാമ്പി",

  // Departments details
  "General Administration Department (GAD)": "പൊതുഭരണ വകുപ്പ് (GAD)",
  "Responsible for major administrative policies, coordinating other departments, cabinet affairs, civil service postings, and official protocol.": "പ്രധാന ഭരണനയങ്ങൾ, മറ്റ് വകുപ്പുകളുടെ ഏകോപനം, കാബിനറ്റ് കാര്യങ്ങൾ, സിവിൽ സർവീസ് തസ്തികകൾ, ഔദ്യോഗിക പ്രോട്ടോക്കോൾ എന്നിവയുടെ ചുമതല.",
  "Department of Electronics and Information Technology": "ഇലക്ട്രോണിക്സ് ആൻഡ് ഇൻഫർമേഷൻ ടെക്നോളജി വകുപ്പ്",
  "Spearheads e-governance, digital infrastructure, IT parks expansion, software exports, and citizen digital service delivery.": "ഇ-ഗവേണൻസ്, ഡിജിറ്റൽ അടിസ്ഥാന സൗകര്യങ്ങൾ, ഐടി പാർക്കുകളുടെ വികസനം, സോഫ്റ്റ്‌വെയർ കയറ്റുമതി, പൗരന്മാർക്കുള്ള ഡിജിറ്റൽ സേവനങ്ങൾ എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്നു.",
  "Revenue Department": "റവന്യൂ വകുപ്പ്",
  "Manages land administration, revenue recovery, disaster management, land surveys, and digital land registration records.": "ഭൂമി ഭരണം, റവന്യൂ റിക്കവറി, ദുരന്ത നിവാരണം, ഭൂരേഖകളുടെ സർവേ, ഡിജിറ്റൽ ഭൂമി രജിസ്ട്രേഷൻ രേഖകൾ എന്നിവ കൈകാര്യം ചെയ്യുന്നു.",
  "Department of Health & Family Welfare": "ആരോഗ്യ കുടുംബക്ഷേമ വകുപ്പ്",
  "Coordinates public healthcare delivery, medical colleges administration, food safety, family welfare programs, and pandemic resilience.": "പൊതുജനാരോഗ്യ സേവനങ്ങൾ, മെഡിക്കൽ കോളേജ് ഭരണനിർവ്വഹണം, ഭക്ഷ്യസുരക്ഷ, കുടുംബക്ഷേമ പരിപാടികൾ, പകർച്ചവ്യാധി പ്രതിരോധം എന്നിവ ഏകോപിപ്പിക്കുന്നു.",
  "General Education Department": "പൊതുവിദ്യാഭ്യാസ വകുപ്പ്",
  "Oversees primary, secondary, and higher secondary education, curriculum standards, literacy missions, and school nutrition programs.": "പ്രൈമറി, സെക്കൻഡറി, ഹയർ സെക്കൻഡറി വിദ്യാഭ്യാസം, പാഠ്യപദ്ധതി നിലവാരം, സാക്ഷരതാ മിഷനുകൾ, സ്കൂൾ പോഷകാഹാര പരിപാടികൾ എന്നിവയ്ക്ക് മേൽനോട്ടം വഹിക്കുന്നു.",
  "Department of Tourism": "ടൂറിസം വകുപ്പ്",
  "Promotes Kerala as a global travel destination under 'God's Own Country' branding, facilitating sustainable, community-based tourism.": "'ദൈവത്തിന്റെ സ്വന്തം നാട്' എന്ന ബ്രാൻഡിംഗിൽ കേരളത്തെ ആഗോള യാത്രാ കേന്ദ്രമായി ഉയർത്തിക്കാട്ടുകയും സുസ്ഥിരമായ ടൂറിസം പ്രോത്സാഹിപ്പിക്കുകയും ചെയ്യുന്നു.",
  "Finance Department": "ധനകാര്യ വകുപ്പ്",
  "Manages the state treasury, state budget preparations, fiscal policies, commercial taxes coordination, and financial audits.": "സംസ്ഥാന ഖജനാവ്, ബജറ്റ് തയ്യാറാക്കൽ, ധനനയങ്ങൾ, വാണിജ്യ നികുതി ഏകോപനം, സാമ്പത്തിക ഓഡിറ്റുകൾ എന്നിവ കൈകാര്യം ചെയ്യുന്നു.",
  "Industries and Commerce Department": "വ്യവസായ വാണിജ്യ വകുപ്പ്",
  "Facilitates industrial development, startup ecosystem support, MSME promotions, traditional sectors like Coir & Handloom, and ease of doing business.": "വ്യവസായ വികസനം, സ്റ്റാർട്ടപ്പ് പിന്തുണ, എംഎസ്എംഇ പ്രമോഷനുകൾ, കയർ-കൈത്തറി തുടങ്ങിയ പരമ്പരാഗത മേഖലകൾ, ബിസിനസ്സ് എളുപ്പമാക്കൽ എന്നിവ സുഗമമാക്കുന്നു.",
  "Local Self Government Department (LSGD)": "തദ്ദേശ സ്വയംഭരണ വകുപ്പ് (LSGD)",
  "Empowers Grama Panchayats, Municipalities, and Corporations through decentralized planning, waste management, and local welfare schemes.": "വികേന്ദ്രീകൃത ആസൂത്രണം, മാലിന്യ സംസ്കരണം, പ്രാദേശിക ക്ഷേമ പദ്ധതികൾ എന്നിവയിലൂടെ ഗ്രാമപഞ്ചായത്തുകൾ, നഗരസഭകൾ, കോർപ്പറേഷനുകൾ എന്നിവയെ ശാക്തീകരിക്കുന്നു.",
  "Power Department": "ഊർജ്ജ വകുപ്പ്",
  "Regulates energy generation, state grid transmission, and distribution. Promotes solar and hydroelectric projects via ANERT.": "വൈദ്യുതി ഉത്പാദനം, സംസ്ഥാന ഗ്രിഡ് ട്രാൻസ്മിഷൻ, വിതരണം എന്നിവ നിയന്ത്രിക്കുന്നു. അനെർട്ട് വഴി സോളാർ, ജലവൈദ്യുത പദ്ധതികൾ പ്രോത്സാഹിപ്പിക്കുന്നു.",
  "Department of Water Resources": "ജലവിഭവ വകുപ്പ്",
  "Manages major and minor irrigation projects, river preservation, flood prevention, and coordinates the KWA clean water projects.": "വലിയതും ചെറുതുമായ ജലസേചന പദ്ധതികൾ, നദീസംരക്ഷണം, പ്രളയ നിയന്ത്രണം എന്നിവ കൈകാര്യം ചെയ്യുകയും അതോടൊപ്പം അതോറിറ്റിയുടെ കുടിവെള്ള പദ്ധതികൾ ഏകോപിപ്പിക്കുകയും ചെയ്യുന്നു.",

  // Announcements
  "May 24, 2026": "2026 മെയ് 24",
  "16th Kerala Legislative Assembly - Commencement of 1st Session": "16-ാം കേരള നിയമസഭ - ഒന്നാം സമ്മേളനത്തിന്റെ തുടക്കം",
  "The Governor has summoned the 1st Session of the 16th Kerala Legislative Assembly to assemble at 9:00 AM on Monday, June 15, 2026.": "പതിനാറാമത് കേരള നിയമസഭയുടെ ഒന്നാം സമ്മേളനം 2026 ജൂൺ 15 തിങ്കളാഴ്ച രാവിലെ 9:00 മണിക്ക് സമ്മേളിക്കാൻ ഗവർണർ ഉത്തരവിട്ടു.",
  "Session Alert": "സമ്മേളന വിവരണം",
  "May 20, 2026": "2026 മെയ് 20",
  "Introduction of Kerala Public Health Amendment Bill 2026": "കേരള പൊതുജനാരോഗ്യ ഭേദഗതി ബിൽ 2026 അവതരണം",
  "The draft of the Kerala Public Health Amendment Bill 2026 has been published for public comments. Suggestions can be submitted online before June 5, 2026.": "കേരള പൊതുജനാരോഗ്യ ഭേദഗതി ബിൽ 2026-ന്റെ കരട് പൊതുജനങ്ങളുടെ അഭിപ്രായങ്ങൾക്കായി പ്രസിദ്ധീകരിച്ചു. നിർദ്ദേശങ്ങൾ 2026 ജൂൺ 5-നകം ഓൺലൈനായി സമർപ്പിക്കാം.",
  "Circular": "സർക്കുലർ",
  "May 18, 2026": "2026 മെയ് 18",
  "Applications Invited for Niyamasabha Internship Programme 2026-27": "2026-27 നിയമസഭാ ഇന്റേൺഷിപ്പ് പ്രോഗ്രാമിലേക്ക് അപേക്ഷകൾ ക്ഷണിക്കുന്നു",
  "Applications are invited from postgraduate students of law, political science, and public administration for the annual Legislative Research Internship.": "നിയമം, പൊളിറ്റിക്കൽ സയൻസ്, പബ്ലിക് അഡ്മിനിസ്ട്രേഷൻ എന്നിവയിലെ ബിരുദാനന്തര ബിരുദ വിദ്യാർത്ഥികളിൽ നിന്ന് വാർഷിക ലെജിസ്ലേറ്റീവ് റിസർച്ച് ഇന്റേൺഷിപ്പിനായി അപേക്ഷകൾ ക്ഷണിക്കുന്നു.",
  "Press Release": "പത്രക്കുറിപ്പ്",
  "May 15, 2026": "2026 മെയ് 15",
  "Official Press Briefing on Assembly Committee Report Submissions": "അസംബ്ലി കമ്മിറ്റി റിപ്പോർട്ടുകൾ സമർപ്പിച്ചത് സംബന്ധിച്ച ഔദ്യോഗിക പത്രക്കുറിപ്പ്",
  "The Committee on Public Accounts (PAC) has submitted its 18th report regarding expenditure audit reviews of public infrastructure programs.": "പൊതു അടിസ്ഥാന സൗകര്യ വികസന പരിപാടികളുടെ ചെലവ് ഓഡിറ്റ് അവലോകനങ്ങൾ സംബന്ധിച്ച 18-ാം റിപ്പോർട്ട് പബ്ലിക് അക്കൗണ്ട്സ് കമ്മിറ്റി (പിഎസി) സമർപ്പിച്ചു.",
  "General News": "പൊതു വാർത്തകൾ",
  "May 10, 2026": "2026 മെയ് 10",
  "Tender Notification: Digitization of Archives and Old Library Manuscripts": "ടെൻഡർ വിജ്ഞാപനം: ആർക്കൈവുകളുടെയും പഴയ ലൈബ്രറി കയ്യെഴുത്തുപ്രതികളുടെയും ഡിജിറ്റൈസേഷൻ",
  "E-tenders are invited from qualified organizations for the conservation, digitization, and indexation of legislative assembly proceedings.": "നിയമസഭാ നടപടികൾ സംരക്ഷിക്കുന്നതിനും ഡിജിറ്റൈസ് ചെയ്യുന്നതിനും സൂചികയിലാക്കുന്നതിനുമായി യോഗ്യതയുള്ള സ്ഥാപനങ്ങളിൽ നിന്ന് ഇ-ടെൻഡറുകൾ ക്ഷണിക്കുന്നു.",
  "Tender": "ടെൻഡർ",

  // Sessions
  "15th Assembly - 10th Session": "15-ാം നിയമസഭ - 10-ാം സമ്മേളനം",
  "Jan 25, 2026 - Feb 28, 2026": "2026 ജനുവരി 25 - ഫെബ്രുവരി 28",
  "22": "22",
  "Kerala Co-operative Societies (Amendment) Bill, 2026": "കേരള സഹകരണ സംഘം (ഭേദഗതി) ബിൽ, 2026",
  "Feb 12, 2026": "2026 ഫെബ്രുവരി 12",
  "Kerala Headload Workers (Welfare Fund) Amendment Bill, 2026": "കേരള ചുമട്ടുതൊഴിലാളി (ക്ഷേമനിധി) ഭേദഗതി ബിൽ, 2026",
  "Feb 19, 2026": "2026 ഫെബ്രുവരി 19",
  "Kerala Panchayat Raj (Amendment) Bill, 2026": "കേരള പഞ്ചായത്ത് രാജ് (ഭേദഗതി) ബിൽ, 2026",
  "Feb 24, 2026": "2026 ഫെബ്രുവരി 24",
  "This session focused heavily on the state budget presentation for FY 2026-27, co-operative banking reforms, and decentralization updates.": "ഈ സമ്മേളനം പ്രധാനമായും 2026-27 സാമ്പത്തിക വർഷത്തെ സംസ്ഥാന ബജറ്റ് അവതരണം, സഹകരണ ബാങ്കിംഗ് പരിഷ്കാരങ്ങൾ, വികേന്ദ്രീകരണ വിവരങ്ങൾ എന്നിവയിലാണ് ശ്രദ്ധ കേന്ദ്രീകരിച്ചത്.",
  "15th Assembly - 9th Session": "15-ാം നിയമസഭ - 9-ാം സമ്മേളനം",
  "Oct 12, 2025 - Nov 18, 2025": "2025 ഒക്ടോബർ 12 - നവംബർ 18",
  "18": "18",
  "Kerala Healthcare Service Persons (Prevention of Violence) Amendment Bill, 2025": "കേരള ആരോഗ്യ സംരക്ഷണ സേവന വ്യക്തികൾ (അക്രമം തടയൽ) ഭേദഗതി ബിൽ, 2025",
  "Oct 22, 2025": "2025 ഒക്ടോബർ 22",
  "Kerala Maritime Board (Amendment) Bill, 2025": "കേരള മാരിടൈം ബോർഡ് (ഭേദഗതി) ബിൽ, 2025",
  "Nov 05, 2025": "2025 നവംബർ 5",
  "The session was dominated by public health security discussions, coastal safety measures, and updates to the maritime board regulations.": "സമ്മേളനത്തിൽ പൊതുജനാരോഗ്യ സുരക്ഷാ ചർച്ചകൾ, തീരദേശ സുരക്ഷാ നടപടികൾ, മാരിടൈം ബോർഡ് നിയന്ത്രണങ്ങളിലെ ഭേദഗതികൾ എന്നിവ പ്രധാന്യത്തോടെ ചർച്ച ചെയ്തു.",
  "16th Assembly - 1st Session (Upcoming)": "16-ാം നിയമസഭ - 1-ാം സമ്മേളനം (വരാനിരിക്കുന്നത്)",
  "June 15, 2026 - July 10, 2026": "2026 ജൂൺ 15 - ജൂലൈ 10",
  "15 (Projected)": "15 (പ്രതീക്ഷിക്കുന്നത്)",
  "Kerala Public Health (Consolidation & Amendment) Bill, 2026": "കേരള പൊതുജനാരോഗ്യ (ഏകോപനവും ഭേദഗതിയും) ബിൽ, 2026",
  "Scheduled for debate": "ചർച്ചയ്ക്കായി നിശ്ചയിച്ചിരിക്കുന്നു",
  "Kerala IT Parks Safety & Regulation Bill, 2026": "കേരള ഐടി പാർക്ക് സുരക്ഷാ നിയന്ത്രണ ബിൽ, 2026",
  "This upcoming session is scheduled to introduce the members of the 16th Niyamasabha, debate the comprehensive consolidation of public health laws, and discuss agricultural crop insurance reforms.": "വരാനിരിക്കുന്ന ഈ സമ്മേളനത്തിൽ 16-ാം നിയമസഭയിലെ അംഗങ്ങളെ പരിചയപ്പെടുത്താനും പൊതുജനാരോഗ്യ നിയമങ്ങളുടെ സമഗ്രമായ സംയോജനത്തെക്കുറിച്ച് ചർച്ച ചെയ്യാനും കാർഷിക വിള ഇൻഷുറൻസ് പരിഷ്കാരങ്ങൾ ചർച്ച ചെയ്യാനും നിശ്ചയിച്ചിരിക്കുന്നു.",

  // About Timeline
  "Travancore Legislative Council": "തിരുവിതാംകൂർ ലെജിസ്ലേറ്റീവ് കൗൺസിൽ",
  "The first legislative council in a native state of India was established by the Maharaja of Travancore, marking the birth of institutional democracy in the region.": "ഇന്ത്യയിലെ ഒരു സ്വദേശി സംസ്ഥാനത്തെ ആദ്യത്തെ ലെജിസ്ലേറ്റീവ് കൗൺസിൽ തിരുവിതാംകൂർ മഹാരാജാവ് സ്ഥാപിച്ചു, ഇത് ഈ പ്രദേശത്തെ ജനാധിപത്യ സ്ഥാപനങ്ങളുടെ ജനനത്തിന് കാരണമായി.",
  "Travancore-Cochin Integration": "തിരു-കൊച്ചി സംയോജനം",
  "Following independence, the states of Travancore and Cochin merged, leading to the creation of a unified legislative body.": "സ്വാതന്ത്ര്യത്തെത്തുടർന്ന്, തിരുവിതാംകൂർ, കൊച്ചി സംസ്ഥാനങ്ങൾ ലയിക്കുകയും ഏകീകൃത നിയമനിർമ്മാണ സഭ രൂപീകരിക്കുന്നതിലേക്ക് നയിക്കുകയും ചെയ്തു.",
  "Formation of Kerala State": "കേരള സംസ്ഥാന രൂപീകരണം",
  "The state of Kerala was officially carved out under the States Reorganisation Act, combining Malabar, Cochin, and Travancore.": "സംസ്ഥാന പുനഃസംഘടന നിയമപ്രകാരം മലബാർ, കൊച്ചി, തിരുവിതാംകൂർ എന്നിവ സംയോജിപ്പിച്ച് കേരള സംസ്ഥാനം ഔദ്യോഗികമായി രൂപീകരിച്ചു.",
  "First Kerala Assembly Elections": "ആദ്യ കേരള നിയമസഭാ തിരഞ്ഞെടുപ്പ്",
  "The first general elections to the Kerala Legislative Assembly were held, resulting in the formation of the first cabinet led by Shri. E. M. S. Namboodiripad.": "കേരള നിയമസഭയിലേക്കുള്ള ആദ്യ പൊതുതിരഞ്ഞെടുപ്പ് നടക്കുകയും ശ്രീ ഇ. എം. എസ്. നമ്പൂതിരിപ്പാടിന്റെ നേതൃത്വത്തിലുള്ള ആദ്യ മന്ത്രിസഭ രൂപീകരിക്കപ്പെടുകയും ചെയ്തു.",
  "Inauguration of New Niyamasabha Complex": "പുതിയ നിയമസഭാ മന്ദിരത്തിന്റെ ഉദ്ഘാടനം",
  "The Hon'ble President of India inaugurated the majestic Niyamasabha Complex at Palayam, Thiruvananthapuram, housing the assembly in a state-of-the-art building.": "ബഹുമാനപ്പെട്ട ഇന്ത്യൻ രാഷ്‌ട്രപതി തിരുവനന്തപുരം പാളയത്തുള്ള അത്യാധുനിക നിയമസഭാ സമുച്ചയം ഉദ്ഘാടനം ചെയ്തു സഭയ്ക്ക് പുതിയ ആസ്ഥാനമൊരുക്കി."
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("kerala-assembly-lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("kerala-assembly-lang", language);
  }, [language]);

  // Translate single string
  const t = (key) => {
    if (language === "ml") {
      return translations[key] || key;
    }
    return key;
  };

  // Localize statistics
  const statistics = rawStatistics.map(stat => {
    if (language === "ml") {
      return {
        ...stat,
        label: translations[stat.label] || stat.label,
        suffix: translations[stat.suffix] || stat.suffix,
        description: translations[stat.description] || stat.description
      };
    }
    return stat;
  });

  // Localize governmentInfo
  const governmentInfo = {
    ...rawGovernmentInfo,
    assemblyName: language === "ml" ? t(rawGovernmentInfo.assemblyName) : rawGovernmentInfo.assemblyName,
    location: language === "ml" ? t(rawGovernmentInfo.location) : rawGovernmentInfo.location,
    governor: {
      ...rawGovernmentInfo.governor,
      name: language === "ml" ? t(rawGovernmentInfo.governor.name) : rawGovernmentInfo.governor.name,
      title: language === "ml" ? t(rawGovernmentInfo.governor.title) : rawGovernmentInfo.governor.title,
      bio: language === "ml" ? t(rawGovernmentInfo.governor.bio) : rawGovernmentInfo.governor.bio,
      termStart: language === "ml" ? t(rawGovernmentInfo.governor.termStart) : rawGovernmentInfo.governor.termStart,
    },
    chiefMinister: {
      ...rawGovernmentInfo.chiefMinister,
      name: language === "ml" ? t(rawGovernmentInfo.chiefMinister.name) : rawGovernmentInfo.chiefMinister.name,
      title: language === "ml" ? t(rawGovernmentInfo.chiefMinister.title) : rawGovernmentInfo.chiefMinister.title,
      quote: language === "ml" ? t(rawGovernmentInfo.chiefMinister.quote) : rawGovernmentInfo.chiefMinister.quote,
      bio: language === "ml" ? t(rawGovernmentInfo.chiefMinister.bio) : rawGovernmentInfo.chiefMinister.bio,
      constituency: language === "ml" ? t(rawGovernmentInfo.chiefMinister.constituency) : rawGovernmentInfo.chiefMinister.constituency,
      party: language === "ml" ? t(rawGovernmentInfo.chiefMinister.party) : rawGovernmentInfo.chiefMinister.party,
      address: language === "ml" ? t(rawGovernmentInfo.chiefMinister.address) : rawGovernmentInfo.chiefMinister.address,
    },
    speaker: {
      ...rawGovernmentInfo.speaker,
      name: language === "ml" ? t(rawGovernmentInfo.speaker.name) : rawGovernmentInfo.speaker.name,
      title: language === "ml" ? t(rawGovernmentInfo.speaker.title) : rawGovernmentInfo.speaker.title,
      quote: language === "ml" ? t(rawGovernmentInfo.speaker.quote) : rawGovernmentInfo.speaker.quote,
      bio: language === "ml" ? t(rawGovernmentInfo.speaker.bio) : rawGovernmentInfo.speaker.bio,
      constituency: language === "ml" ? t(rawGovernmentInfo.speaker.constituency) : rawGovernmentInfo.speaker.constituency,
      party: language === "ml" ? t(rawGovernmentInfo.speaker.party) : rawGovernmentInfo.speaker.party,
      address: language === "ml" ? t(rawGovernmentInfo.speaker.address) : rawGovernmentInfo.speaker.address,
    }
  };

  // Localize ministers
  const ministers = rawMinisters.map(min => {
    if (language === "ml") {
      return {
        ...min,
        name: t(min.name),
        portfolio: t(min.portfolio),
        constituency: t(min.constituency),
        district: t(min.district),
        party: t(min.party)
      };
    }
    return min;
  });

  // Localize MLAs
  const mlas = rawMlas.map(m => {
    if (language === "ml") {
      return {
        ...m,
        name: t(m.name),
        constituency: t(m.constituency),
        district: t(m.district),
        party: t(m.party),
        role: t(m.role)
      };
    }
    return m;
  });

  // Localize departments
  const departments = rawDepartments.map(dept => {
    if (language === "ml") {
      return {
        ...dept,
        name: t(dept.name),
        minister: t(dept.minister),
        description: t(dept.description)
      };
    }
    return dept;
  });

  // Localize announcements
  const announcements = rawAnnouncements.map(ann => {
    if (language === "ml") {
      return {
        ...ann,
        date: t(ann.date),
        title: t(ann.title),
        summary: t(ann.summary),
        category: t(ann.category)
      };
    }
    return ann;
  });

  // Localize assemblySessions
  const assemblySessions = rawAssemblySessions.map(sess => {
    if (language === "ml") {
      return {
        ...sess,
        title: t(sess.title),
        dates: t(sess.dates),
        status: t(sess.status),
        sittingDays: t(sess.sittingDays),
        summary: t(sess.summary),
        billsPassed: sess.billsPassed.map(bill => ({
          ...bill,
          name: t(bill.name),
          status: t(bill.status),
          date: t(bill.date)
        }))
      };
    }
    return sess;
  });

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        statistics,
        governmentInfo,
        ministers,
        mlas,
        departments,
        announcements,
        assemblySessions
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
