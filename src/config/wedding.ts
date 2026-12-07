/**
 * Everything about the wedding lives here: names, dates, events, media and
 * the English and Hindi wording. Components only read from this file.
 */
export type Lang = "en" | "hi";

export type WeddingEvent = {
  id: string;
  date: string;
  endDate?: string;
  name: Record<Lang, string>;
};

export const wedding = {
  bride: { fullName: "Shameem Ajare", firstName: "Shameem" },
  groom: { fullName: "Syed Shoaib Roshan", firstName: "Roshan" },
  /** Wedding day and start time in the event's own timezone (Asia/Kolkata). */
  date: "2026-12-26",
  time: "17:00",
  utcOffset: "+05:30",
  /** Date printed in the newspaper's top strip. */
  editionDate: "2026-12-06",
  photo: { src: "/couple.jpg", width: 2326, height: 3017 },
  music: { src: "/music.mp3" },
  venue: {
    name: {
      en: "Crown Pavilions -2, Gate No 5, Palace Grounds, Bengaluru",
      hi: "क्राउन पवेलियंस -2, गेट नं. 5, पैलेस ग्राउंड्स, बेंगलुरु",
    },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Crown+Pavilions+-2%2C+Gate+No+5%2C+Palace+Grounds%2C+Bengaluru",
  },
  events: [
    { id: "haldi", date: "2026-12-21", name: { en: "Haldi", hi: "हल्दी" } },
    { id: "mehndi", date: "2026-12-22", endDate: "2026-12-23", name: { en: "Mehndi", hi: "मेहंदी" } },
    {
      id: "wedding",
      date: "2026-12-26",
      name: { en: "Wedding / Reception", hi: "विवाह / रिसेप्शन" },
    },
  ] as const satisfies readonly WeddingEvent[],
} as const;

/** {bride}, {groom} and {date} are filled in from the details above. */
const en = {
  edition: "Special Edition",
  price: "Price: Your Blessings",
  masthead: "The Shaadi Times",
  saveTheDate: "Wedding Invitation:",
  toWed: "to wed",
  subheadline: "“Both families have said yes. The celebrations begin on {date}.”",
  photoAlt: "Black and white portrait of the couple",
  photoCaption: "The bride and groom-to-be, moments after both families said yes.",
  article:
    "{bride} and {groom} have finally decided to tie the knot, after much deliberation and several cups of coffee. Sources close to both families confirm that the elders are delighted, the cousins are already rehearsing, and the tailors have been put on notice. The festivities unfold over six days and conclude with the wedding on {date}. Readers are advised to mark their calendars and arrive hungry. We warmly await your presence and blessings.",
  insideEdition: "Inside this edition",
  forecastLabel: "Forecast",
  forecast: "A hundred per cent chance of dancing. Bring comfortable shoes.",
  scrollDown: "Scroll down",
  theDate: "The Date",
  scratchHint: "Scratch to reveal the date",
  scratchAction: "scratch to reveal",
  day: "Day",
  month: "Month",
  year: "Year",
  invitePlease: "Together with our families, we joyfully invite you to celebrate the wedding of",
  with: "&",
  viewLocation: "View location",
  timeAm: "{time} a.m. onwards",
  timePm: "{time} p.m. onwards",
  invitationToFollow: "Dinner & celebrations to follow",
  countingTheDays: "Counting the days",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  untilWedding: "until the wedding, on {date}",
  madeWithLove: "Invite made with love",
  language: "Language",
  playMusic: "Play music",
  pauseMusic: "Pause music",
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
};

export type Strings = typeof en;

const hi: Strings = {
  edition: "विशेष संस्करण",
  price: "मूल्य: आपका आशीर्वाद",
  masthead: "द शादी टाइम्स",
  saveTheDate: "शुभ विवाह निमंत्रण:",
  toWed: "बंधेंगे विवाह बंधन में",
  subheadline: "“दोनों परिवारों ने हाँ कह दी है। जश्न की शुरुआत {date} से।”",
  photoAlt: "जोड़े की श्वेत-श्याम तस्वीर",
  photoCaption: "होने वाले दूल्हा-दुल्हन, दोनों परिवारों की हाँ के कुछ ही पल बाद।",
  article:
    "{bride} और {groom} ने, लंबे सोच-विचार और कई प्याली चाय के बाद, ज़िंदगी भर साथ निभाने का फ़ैसला कर लिया है। दोनों परिवारों के क़रीबी सूत्रों के अनुसार बड़े-बुज़ुर्ग बेहद ख़ुश हैं, भाई-बहन नाच की तैयारी में जुट गए हैं और दर्ज़ियों को ख़बर कर दी गई है। छह दिन चलने वाले इस जश्न का समापन {date} को विवाह के साथ होगा। पाठकों से निवेदन है कि तारीख़ नोट कर लें और भूखे पेट पधारें। आपके स्नेहिल आगमन और आशीर्वाद की प्रतीक्षा रहेगी।",
  insideEdition: "इस अंक में",
  forecastLabel: "पूर्वानुमान",
  forecast: "नाच-गाने की शत-प्रतिशत संभावना। आरामदायक जूते पहनकर आएँ।",
  scrollDown: "नीचे स्क्रॉल करें",
  theDate: "शुभ तिथि",
  scratchHint: "तारीख़ जानने के लिए खुरचें",
  scratchAction: "देखने के लिए खुरचें",
  day: "दिन",
  month: "महीना",
  year: "वर्ष",
  invitePlease: "सपरिवार विवाह समारोह में पधारने का स्नेहभरा निमंत्रण",
  with: "&",
  viewLocation: "स्थान देखें",
  timeAm: "सुबह {time} बजे से",
  timePm: "शाम {time} बजे से",
  invitationToFollow: "भोज एवं जश्न समारोह",
  countingTheDays: "दिन गिन रहे हैं",
  days: "दिन",
  hours: "घंटे",
  minutes: "मिनट",
  seconds: "सेकंड",
  untilWedding: "{date} को होने वाले विवाह तक",
  madeWithLove: "प्यार से बनाया गया निमंत्रण",
  language: "भाषा",
  playMusic: "संगीत चलाएँ",
  pauseMusic: "संगीत रोकें",
  months: [
    "जनवरी",
    "फ़रवरी",
    "मार्च",
    "अप्रैल",
    "मई",
    "जून",
    "जुलाई",
    "अगस्त",
    "सितंबर",
    "अक्टूबर",
    "नवंबर",
    "दिसंबर",
  ],
  monthsShort: ["जन", "फ़र", "मार्च", "अप्रै", "मई", "जून", "जुला", "अग", "सितं", "अक्टू", "नवं", "दिसं"],
  weekdays: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
  weekdaysShort: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
};

export const translations: Record<Lang, Strings> = { en, hi };

export const languages: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "hi", label: "हिं", name: "हिन्दी" },
];
