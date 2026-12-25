// ============ EDIT YOUR CONTENT HERE ============
export const config = {
  couple: {
    groom: 'Swapnil',
    bride: 'Madhura',
    groomParents: 'Mrs. Geetanjali Dharmadhikari & Mr. Dattatreya Dharmadhikari',
    brideParents: 'Mrs. Devyani Mahamuni & Mr. Arvind Mahamuni',
    intro: 'Request the pleasure of your company at their wedding',
  },

  // Countdown target (keep the +05:30 for India time)
  date: {
    iso: '2027-02-03T12:25:00+05:30',
    weekday: 'WEDNESDAY', day: '3', month: 'February', year: '2027',
    line: 'Pheras at 12:25 pm · Ashwamegh Multipurpose Hall, Karad, Maharashtra.',
    seeYou: 'See you on Wednesday, 3 February 2027',
  },

  // "Add to calendar" button (Google Calendar). Times are UTC: YYYYMMDDTHHMMSSZ
  calendar: {
    title: 'Madhura & Swapnil Wedding',
    start: '20270203T170000Z',
    end: '20270203T200000Z',
    location: 'Ashwamegh Multipurpose Hall, Karad, Maharashtra.',
  },

  // RSVP goes to this WhatsApp number: country code + number, digits only.
  // Example: '919876543210'. Leave '' and WhatsApp will let the guest pick a contact.
  whatsappNumber: '',

  // Background music. Leave '' for the built-in soft melody,
  // or put an MP3 in /public/music and set e.g. '/music/shehnai.mp3'
  musicFile: '/music/wedding-music.mp3',

  // Cards in "Wedding Festivities". icon/scene: kalash|haldi|mehendi|dhol|mandap  /  mata|haldi|mehendi|sangeet|ghat|baraat
  events: [
    { name: 'Mehendi', when: 'THU · 31 JAN · 10:30 AM Onwards', where: 'Empire-Estate Club House Phase 1', gradient: 'linear-gradient(#cfe8b0,#86b84a)', icon: 'mehendi', scene: 'mehendi', swatch: '#7aa33a)' },
    { name: 'Simant Pujan', when: 'TUE · 2 FEB · 4:15 PM', where: 'Ashwamegh Multipurpose Hall, Karad, Maharashtra.', gradient: 'linear-gradient(#ff9a3c,#ff5e3a)', icon: 'kalash', scene: 'mata', swatch: '#e8d3b0' },
    { name: 'Sangeet', when: 'THU · 2 FEB · 8:00 PM Onwards', where: 'Ashwamegh Multipurpose Hall, Karad, Maharashtra.', gradient: 'linear-gradient(#a64dd8,#6a1b9a)', icon: 'dhol', scene: 'sangeet', swatch: 'linear-gradient(135deg,#e040fb,#ff4081)' },
    { name: 'Haldi', when: 'WED · 3 FEB · 8:00 AM', where: 'Ashwamegh Multipurpose Hall, Karad, Maharashtra.', gradient: 'linear-gradient(#ffe44d,#ffb300)', icon: 'haldi', scene: 'haldi', swatch: '#f6c40f' },
    { name: 'Baraat & Pheras', when: 'FRI · 3 FEB · 9:30 AM', where: 'Ashwamegh Multipurpose Hall, Karad, Maharashtra.', gradient: 'linear-gradient(#a4133c,#4a0d26)', icon: 'mandap', scene: 'baraat', swatch: 'linear-gradient(135deg,#d62839 50%,#d4a017 50%)' },
  ],

  // "Our Story" photos. Put images in /public/photos and set photo: '/photos/1.jpg'.
  // While photo is '' the coloured placeholder is shown.
  story: [
    { caption: 'Almost touching', photo: '', fallback: 'linear-gradient(160deg,#f1e4dc,#d9a7a0)' },
    { caption: 'By the sea', photo: '', fallback: 'linear-gradient(#cfdbe6,#6b7f94 70%,#2b2f36)' },
    { caption: 'Up the stairs', photo: '', fallback: 'linear-gradient(90deg,#c98b52,#f3d9b8,#c98b52)' },
    { caption: 'The proposal', photo: '', fallback: 'linear-gradient(160deg,#fbd5d5,#c2305a)' },
    { caption: 'Yes, forever', photo: '', fallback: 'linear-gradient(160deg,#f6e3b4,#c9a24b)' },
  ],

  // reception: {
  //   title: 'Grand Reception',
  //   date: 'Saturday, 13 February 2027',
  //   time: '8:00 pm onwards · Dinner & dance',
  //   venue: 'Sheesh Mahal, Raj Vilas Palace',
  //   dress: 'Black & saree',
  // },

  venue: {
    name: 'Ashwamegh Multipurpose Hall',
    address: 'Karad, Masur Rd, near sanjay petroleum, Masur, Maharashtra 415115',
    mapsQuery: 'Ashwamegh Multipurpose Hall, Masur, Maharashtra 415115',
  },

  footer: 'With love, Madhura & Swapnil.',
  footer1: 'Curated By, Mukta.',
}
