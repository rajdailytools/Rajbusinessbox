export type NetworkIconName =
  | 'Code2'
  | 'FileText'
  | 'Users'
  | 'GraduationCap'
  | 'Briefcase'
  | 'Building2'
  | 'Dumbbell'
  | 'Gauge'
  | 'Truck'
  | 'Share2'
  | 'Video'
  | 'Music'
  | 'PlaySquare'
  | 'Sun'
  | 'Plane'
  | 'CloudSun'
  | 'Sprout'
  | 'TrendingUp'
  | 'Cpu'
  | 'Shirt'
  | 'Home'
  | 'PawPrint'
  | 'Printer'
  | 'Languages'
  | 'Sigma'
  | 'Baby';

export interface NetworkSite {
  id: string;
  order: number;
  name: string;
  url: string | null;
  description: string;
  category: string;
  icon: NetworkIconName;
  accentBg: string;
  accentText: string;
  isCurrent?: boolean;
}

/**
 * All 26 websites in the RajToolBox Network.
 * Only verified URLs provided directly by the project owner are included.
 * RajYouTubeBox has no verified URL in the project yet, so url is explicitly null
 * (never invented or substituted).
 */
export const RAJTOOLBOX_PARENT_URL = 'https://www.rajtoolbox.com/';

export const RAJTOOLBOX_NETWORK_SITES: NetworkSite[] = [
  {
    id: 'rajdevbox',
    order: 1,
    name: 'RajDevBox',
    url: 'https://www.rajdevbox.online/',
    description: 'Developer utilities, code formatters, and web engineering helpers.',
    category: 'Developer Tools',
    icon: 'Code2',
    accentBg: 'from-blue-100 to-indigo-100 dark:from-blue-950/70 dark:to-indigo-950/70',
    accentText: 'text-blue-600 dark:text-blue-300',
  },
  {
    id: 'rajresumebox',
    order: 2,
    name: 'RajResumeBox',
    url: 'https://www.rajresumebox.online/',
    description: 'Resume builders, CV formatting tools, and career document utilities.',
    category: 'Career Tools',
    icon: 'FileText',
    accentBg: 'from-violet-100 to-purple-100 dark:from-violet-950/70 dark:to-purple-950/70',
    accentText: 'text-violet-600 dark:text-violet-300',
  },
  {
    id: 'rajhrbox',
    order: 3,
    name: 'RajHRBox',
    url: 'https://www.rajhrbox.online/',
    description: 'Human resources calculators, attendance, and workplace planning tools.',
    category: 'HR & People',
    icon: 'Users',
    accentBg: 'from-teal-100 to-cyan-100 dark:from-teal-950/70 dark:to-cyan-950/70',
    accentText: 'text-teal-600 dark:text-teal-300',
  },
  {
    id: 'rajstudybox',
    order: 4,
    name: 'RajStudyBox',
    url: 'https://www.rajstudybox.online/',
    description: 'Study planners, academic utilities, and student productivity tools.',
    category: 'Education',
    icon: 'GraduationCap',
    accentBg: 'from-amber-100 to-yellow-100 dark:from-amber-950/70 dark:to-yellow-950/70',
    accentText: 'text-amber-600 dark:text-amber-300',
  },
  {
    id: 'rajjobbox',
    order: 5,
    name: 'RajJobBox',
    url: 'https://www.rajjobbox.online/',
    description: 'Job search helpers, salary tools, and application preparation utilities.',
    category: 'Jobs & Careers',
    icon: 'Briefcase',
    accentBg: 'from-sky-100 to-blue-100 dark:from-sky-950/70 dark:to-blue-950/70',
    accentText: 'text-sky-600 dark:text-sky-300',
  },
  {
    id: 'rajbusinessbox',
    order: 6,
    name: 'RajBusinessBox',
    url: 'https://www.rajbusinessbox.online/',
    description: 'Business calculators, financial planners, PDF generators, and guides.',
    category: 'Business Tools',
    icon: 'Building2',
    accentBg: 'from-purple-100 to-fuchsia-100 dark:from-purple-900/80 dark:to-fuchsia-950/70',
    accentText: 'text-[#7E22CE] dark:text-[#C084FC]',
    isCurrent: true,
  },
  {
    id: 'rajfitbox',
    order: 7,
    name: 'RajFitBox',
    url: 'https://www.rajfitbox.online/',
    description: 'Fitness calculators, workout helpers, and everyday wellness tools.',
    category: 'Fitness & Health',
    icon: 'Dumbbell',
    accentBg: 'from-emerald-100 to-green-100 dark:from-emerald-950/70 dark:to-green-950/70',
    accentText: 'text-emerald-600 dark:text-emerald-300',
  },
  {
    id: 'rajspeedbox',
    order: 8,
    name: 'RajSpeedBox',
    url: 'https://www.rajspeedbox.online/',
    description: 'Speed checks, performance calculators, and quick web utilities.',
    category: 'Performance',
    icon: 'Gauge',
    accentBg: 'from-orange-100 to-amber-100 dark:from-orange-950/70 dark:to-amber-950/70',
    accentText: 'text-orange-600 dark:text-orange-300',
  },
  {
    id: 'rajshippingbox',
    order: 9,
    name: 'RajShippingBox',
    url: 'https://www.rajshippingbox.online/',
    description: 'Shipping cost estimators, parcel weight, and logistics utilities.',
    category: 'Logistics',
    icon: 'Truck',
    accentBg: 'from-cyan-100 to-sky-100 dark:from-cyan-950/70 dark:to-sky-950/70',
    accentText: 'text-cyan-700 dark:text-cyan-300',
  },
  {
    id: 'rajsocialbox',
    order: 10,
    name: 'RajSocialBox',
    url: 'https://www.rajsocialbox.online/',
    description: 'Social media caption, formatting, and creator workflow tools.',
    category: 'Social Media',
    icon: 'Share2',
    accentBg: 'from-pink-100 to-rose-100 dark:from-pink-950/70 dark:to-rose-950/70',
    accentText: 'text-pink-600 dark:text-pink-300',
  },
  {
    id: 'rajvideobox',
    order: 11,
    name: 'RajVideoBox',
    url: 'https://www.rajvideobox.online/',
    description: 'Video planning, aspect ratio, and digital media production tools.',
    category: 'Video Tools',
    icon: 'Video',
    accentBg: 'from-rose-100 to-red-100 dark:from-rose-950/70 dark:to-red-950/70',
    accentText: 'text-rose-600 dark:text-rose-300',
  },
  {
    id: 'rajmusicbox',
    order: 12,
    name: 'RajMusicBox',
    url: 'https://www.rajmusicbox.online/',
    description: 'Music utility tools, tempo helpers, and audio reference calculators.',
    category: 'Audio & Music',
    icon: 'Music',
    accentBg: 'from-fuchsia-100 to-purple-100 dark:from-fuchsia-950/70 dark:to-purple-950/70',
    accentText: 'text-fuchsia-600 dark:text-fuchsia-300',
  },
  {
    id: 'rajyoutubebox',
    order: 13,
    name: 'RajYouTubeBox',
    url: null,
    description: 'YouTube creator utility platform within the RajToolBox Network.',
    category: 'Creator Tools',
    icon: 'PlaySquare',
    accentBg: 'from-red-100 to-orange-100 dark:from-red-950/70 dark:to-orange-950/70',
    accentText: 'text-red-600 dark:text-red-300',
  },
  {
    id: 'rajsolarbox',
    order: 14,
    name: 'RajSolarBox',
    url: 'https://www.rajsolarbox.online/',
    description: 'Solar panel sizing, energy output, and clean power estimators.',
    category: 'Solar Energy',
    icon: 'Sun',
    accentBg: 'from-yellow-100 to-amber-100 dark:from-yellow-950/70 dark:to-amber-950/70',
    accentText: 'text-amber-600 dark:text-amber-300',
  },
  {
    id: 'rajtravelbox',
    order: 15,
    name: 'RajTravelBox',
    url: 'https://www.rajtravelbox.online/',
    description: 'Trip budgeting, itinerary checklists, and practical travel utilities.',
    category: 'Travel',
    icon: 'Plane',
    accentBg: 'from-sky-100 to-indigo-100 dark:from-sky-950/70 dark:to-indigo-950/70',
    accentText: 'text-sky-600 dark:text-sky-300',
  },
  {
    id: 'rajclimatebox',
    order: 16,
    name: 'RajClimateBox',
    url: 'https://www.rajclimatebox.online/',
    description: 'Climate metrics, carbon awareness, and environmental calculators.',
    category: 'Climate & Eco',
    icon: 'CloudSun',
    accentBg: 'from-emerald-100 to-teal-100 dark:from-emerald-950/70 dark:to-teal-950/70',
    accentText: 'text-teal-600 dark:text-teal-300',
  },
  {
    id: 'rajagribox',
    order: 17,
    name: 'RajAgriBox',
    url: 'http://rajagribox.online/',
    description: 'Agriculture planning calculators, crop metrics, and farm utilities.',
    category: 'Agriculture',
    icon: 'Sprout',
    accentBg: 'from-lime-100 to-green-100 dark:from-lime-950/70 dark:to-green-950/70',
    accentText: 'text-green-600 dark:text-green-300',
  },
  {
    id: 'rajinvestbox',
    order: 18,
    name: 'RajInvestBox',
    url: 'http://rajinvestbox.online/',
    description: 'Investment return calculators, compounding models, and finance tools.',
    category: 'Investing',
    icon: 'TrendingUp',
    accentBg: 'from-indigo-100 to-blue-100 dark:from-indigo-950/70 dark:to-blue-950/70',
    accentText: 'text-indigo-600 dark:text-indigo-300',
  },
  {
    id: 'rajtechbox',
    order: 19,
    name: 'RajTechBox',
    url: 'https://www.rajtechbox.online/',
    description: 'Practical technology utilities, converters, and digital helpers.',
    category: 'Technology',
    icon: 'Cpu',
    accentBg: 'from-slate-100 to-blue-100 dark:from-slate-800/80 dark:to-blue-950/70',
    accentText: 'text-slate-700 dark:text-slate-200',
  },
  {
    id: 'rajfashionbox',
    order: 20,
    name: 'RajFashionBox',
    url: 'https://rajfashionbox.online/',
    description: 'Apparel sizing converters, styling helpers, and fashion utilities.',
    category: 'Fashion',
    icon: 'Shirt',
    accentBg: 'from-pink-100 to-fuchsia-100 dark:from-pink-950/70 dark:to-fuchsia-950/70',
    accentText: 'text-pink-600 dark:text-pink-300',
  },
  {
    id: 'rajpropertybox',
    order: 21,
    name: 'RajPropertyBox',
    url: 'https://www.rajpropertybox.online/',
    description: 'Property calculators, area conversions, and real estate estimators.',
    category: 'Real Estate',
    icon: 'Home',
    accentBg: 'from-orange-100 to-rose-100 dark:from-orange-950/70 dark:to-rose-950/70',
    accentText: 'text-orange-600 dark:text-orange-300',
  },
  {
    id: 'rajpetbox',
    order: 22,
    name: 'RajPetBox',
    url: 'https://rajpetbox.online/',
    description: 'Pet care calculators, feeding guides, and everyday pet owner tools.',
    category: 'Pet Care',
    icon: 'PawPrint',
    accentBg: 'from-amber-100 to-orange-100 dark:from-amber-950/70 dark:to-orange-950/70',
    accentText: 'text-amber-700 dark:text-amber-300',
  },
  {
    id: 'rajprintbox',
    order: 23,
    name: 'RajPrintBox',
    url: 'http://rajprintbox.online/',
    description: 'Print sizing, DPI, paper layout, and publishing helper utilities.',
    category: 'Print & Layout',
    icon: 'Printer',
    accentBg: 'from-blue-100 to-cyan-100 dark:from-blue-950/70 dark:to-cyan-950/70',
    accentText: 'text-blue-700 dark:text-blue-300',
  },
  {
    id: 'rajlanguagebox',
    order: 24,
    name: 'RajLanguageBox',
    url: 'https://www.rajlanguagebox.online/',
    description: 'Language learning helpers, text counters, and writing utilities.',
    category: 'Language',
    icon: 'Languages',
    accentBg: 'from-purple-100 to-indigo-100 dark:from-purple-950/70 dark:to-indigo-950/70',
    accentText: 'text-purple-600 dark:text-purple-300',
  },
  {
    id: 'rajmathbox',
    order: 25,
    name: 'RajMathBox',
    url: 'https://www.rajmathbox.online/',
    description: 'Math calculators, formula solvers, and quick numeric utilities.',
    category: 'Mathematics',
    icon: 'Sigma',
    accentBg: 'from-indigo-100 to-violet-100 dark:from-indigo-950/70 dark:to-violet-950/70',
    accentText: 'text-indigo-600 dark:text-indigo-300',
  },
  {
    id: 'rajparentbox',
    order: 26,
    name: 'RajParentBox',
    url: 'https://rajparentbox.online/',
    description: 'Parenting checklists, family planning helpers, and practical tools.',
    category: 'Family & Parenting',
    icon: 'Baby',
    accentBg: 'from-rose-100 to-pink-100 dark:from-rose-950/70 dark:to-pink-950/70',
    accentText: 'text-rose-600 dark:text-rose-300',
  },
];
