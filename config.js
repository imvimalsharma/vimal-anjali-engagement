/**
 * Engagement Invitation Configuration
 * ----------------------------------
 * Edit any values below to personalize your invitation.
 * Changes apply automatically across the card and calendar invite.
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
