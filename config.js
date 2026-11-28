/**
 * Engagement Invitation Configuration & Bilingual Dictionary (EN / HI)
 * -------------------------------------------------------------------
 * Edit any values below to personalize your invitation.
 */
window.INVITE_CONFIG = {
  // Couple & Host Details
  partnerOne: "Vimal Sharma",
  vimalParents: "Mr. Dwarika Prasad Sharma & Mrs. Hemlata Sharma",
  partnerTwo: "Anjali Sharma",
  anjaliParents: "Mr. Arvind Kumar Sharma & Mrs. Mamta Sharma",
  monogram: "V & A",
  hostsLine: "Together with their families",
  eventTitle: "Engagement Ceremony",
  subtitle: "Joyfully invite you to celebrate the beginning of their forever",
  hashtag: "#VimalAnjali",

  // Couple Portrait (relative path for GitHub Pages)
  couplePhoto: "couple.jpg",
  couplePhotoAlt: "Vimal Sharma and Anjali Sharma",

  // Background Music (YouTube Video ID, e.g. "bfam02NlPBQ")
  youtubeVideoId: "bfam02NlPBQ",

  // Date & Time (IST +05:30)
  dateDisplay: "Sunday, 31st January 2027",
  timeRangeDisplay: "11:00 AM – 5:00 PM IST",
  isoStart: "2027-01-31T11:00:00+05:30",
  isoEnd: "2027-01-31T17:00:00+05:30",

  // Venue Details
  venueName: "Anand Kimaya Grand",
  venueAddress: "Anand Kimaya Grand, Greater Noida, Uttar Pradesh",
  venueCity: "Greater Noida, Uttar Pradesh",
  mapsUrl: "https://maps.app.goo.gl/fZuj4eYmBbroQ38v7",

  // Day Flow / Itinerary (11:00 AM – 5:00 PM, Lunch at 1:00 PM)
  schedule: [
    {
      time: "11:00 AM",
      title: "Welcome & Gathering",
      detail: "Warm welcomes, morning refreshments & family greetings.",
      badge: "Arrival",
      highlight: false
    },
    {
      time: "11:45 AM",
      title: "Engagement Ceremony",
      detail: "Blessings, traditional rituals & the exchange of rings.",
      badge: "Main Ritual",
      highlight: false
    },
    {
      time: "1:00 PM",
      title: "Festive Lunch",
      detail: "A celebratory afternoon feast with family and friends.",
      badge: "Lunch at 1 PM",
      highlight: true
    },
    {
      time: "2:30 PM – 5:00 PM",
      title: "Celebrations & Photographs",
      detail: "Music, candid portraits, sweets & warm goodbyes.",
      badge: "Till 5 PM",
      highlight: false
    }
  ]
};

window.INVITE_TRANSLATIONS = {
  en: {
    partnerOne: "Vimal Sharma",
    vimalParentsPrefix: "Son of",
    vimalParents: "Mr. Dwarika Prasad Sharma & Mrs. Hemlata Sharma",
    partnerTwo: "Anjali Sharma",
    anjaliParentsPrefix: "Daughter of",
    anjaliParents: "Mr. Arvind Kumar Sharma & Mrs. Mamta Sharma",
    coverKicker: "Shubh Sagai • Engagement Invite",
    sealTap: "TAP TO OPEN",
    coverHint: "Tap the golden seal to reveal your invitation",
    hostsLine: "Together with their families",
    eventTitle: "Engagement Ceremony",
    subtitle: "Joyfully invite you to celebrate the beginning of their forever",
    dateLabel: "Date",
    dateDisplay: "Sunday, 31st January 2027",
    timeLabel: "Timings",
    timeRangeDisplay: "11:00 AM – 5:00 PM IST",
    venueLabel: "Venue",
    venueName: "Anand Kimaya Grand",
    venueCity: "Greater Noida, Uttar Pradesh",
    venueAddress: "Anand Kimaya Grand, Greater Noida, Uttar Pradesh",
    countdownHeading: "Counting Down to the Celebration",
    countdownToday: "The Celebration Is Today!",
    countdownDone: "Happily Engaged Forever",
    unitDays: "Days",
    unitHours: "Hours",
    unitMins: "Mins",
    unitSecs: "Secs",
    sendBlessings: "Send Blessings",
    viewLocation: "View Location",
    addToCalendar: "Add to Calendar",
    scheduleEyebrow: "Celebration Flow",
    scheduleTitle: "Day Itinerary",
    scheduleSub: "Sunday, 31st January 2027 • 11:00 AM to 5:00 PM",
    venueEyebrow: "Location & Directions",
    venueLunchNote: "Celebration from <strong>11:00 AM – 5:00 PM</strong> • Festive Lunch served at <strong>1:00 PM</strong>",
    openMaps: "Open in Google Maps",
    copyAddress: "Copy Address",
    googleCalendar: "Google Calendar",
    footerLove: "With love,",
    navInvite: "Invite",
    navSchedule: "Schedule",
    navLocation: "Location",
    shareBtn: "Share",
    musicOn: "Music On",
    musicOff: "Music Off",
    langToggleLabel: "हिंदी",
    schedule: window.INVITE_CONFIG.schedule
  },
  hi: {
    partnerOne: "विमल शर्मा",
    vimalParentsPrefix: "सुपुत्र",
    vimalParents: "श्री द्वारिका प्रसाद शर्मा एवं श्रीमती हेमलता शर्मा",
    partnerTwo: "अंजलि शर्मा",
    anjaliParentsPrefix: "सुपुत्री",
    anjaliParents: "श्री अरविंद कुमार शर्मा एवं श्रीमती ममता शर्मा",
    coverKicker: "शुभ सगाई • सगाई निमंत्रण",
    sealTap: "खोलने हेतु टैप करें",
    coverHint: "निमंत्रण देखने के लिए सुनहरी मुहर पर टैप करें",
    hostsLine: "दोनों परिवारों के स्नेह एवं आशीर्वाद सहित",
    eventTitle: "सगाई समारोह",
    subtitle: "हमारे जीवन की नई शुरुआत का जश्न मनाने के लिए आपका हार्दिक स्वागत है",
    dateLabel: "दिनांक",
    dateDisplay: "रविवार, 31 जनवरी 2027",
    timeLabel: "समय",
    timeRangeDisplay: "प्रातः 11:00 – सायं 5:00 बजे",
    venueLabel: "स्थान",
    venueName: "आनंद किमाया ग्रैंड",
    venueCity: "ग्रेटर नोएडा, उत्तर प्रदेश",
    venueAddress: "आनंद किमाया ग्रैंड, ग्रेटर नोएडा, उत्तर प्रदेश",
    countdownHeading: "शुभ अवसर की उल्टी गिनती",
    countdownToday: "आज शुभ सगाई समारोह है!",
    countdownDone: "सदैव साथ — शुभ सगाई",
    unitDays: "दिन",
    unitHours: "घंटे",
    unitMins: "मिनट",
    unitSecs: "सेकंड",
    sendBlessings: "शुभकामनाएं भेजें",
    viewLocation: "स्थान देखें",
    addToCalendar: "कैलेंडर में जोड़ें",
    scheduleEyebrow: "कार्यक्रम विवरण",
    scheduleTitle: "समारोह की समय-सारणी",
    scheduleSub: "रविवार, 31 जनवरी 2027 • प्रातः 11:00 से सायं 5:00 बजे",
    venueEyebrow: "स्थान एवं दिशा-निर्देश",
    venueLunchNote: "समारोह: <strong>प्रातः 11:00 – सायं 5:00 बजे</strong> • प्रीतिभोज: <strong>दोपहर 1:00 बजे</strong>",
    openMaps: "गूगल मैप्स में खोलें",
    copyAddress: "पता कॉपी करें",
    googleCalendar: "गूगल कैलेंडर",
    footerLove: "सस्नेह,",
    navInvite: "निमंत्रण",
    navSchedule: "कार्यक्रम",
    navLocation: "स्थान",
    shareBtn: "शेयर करें",
    musicOn: "संगीत चालू",
    musicOff: "संगीत बंद",
    langToggleLabel: "English",
    schedule: [
      {
        time: "प्रातः 11:00 बजे",
        title: "स्वागत एवं मिलन",
        detail: "स्नेहीजनों का हार्दिक स्वागत एवं प्रातःकालीन जलपान।",
        badge: "आगमन",
        highlight: false
      },
      {
        time: "प्रातः 11:45 बजे",
        title: "सगाई एवं रिंग सेरेमनी",
        detail: "बड़ों के आशीर्वाद, पारंपरिक रस्में एवं अंगूठी आदान-प्रदान।",
        badge: "मुख्य रस्म",
        highlight: false
      },
      {
        time: "दोपहर 1:00 बजे",
        title: "प्रीतिभोज (लंच)",
        detail: "परिवार और मित्रों के साथ स्वादिष्ट दोपहर का प्रीतिभोज।",
        badge: "दोपहर 1 बजे भोजन",
        highlight: true
      },
      {
        time: "दोपहर 2:30 – 5:00 बजे",
        title: "संगीत, छायाचित्र एवं विदाई",
        detail: "संगीत, पारिवारिक फोटो, मिठाइयाँ एवं मधुर विदाई।",
        badge: "सायं 5 बजे तक",
        highlight: false
      }
    ]
  }
};
