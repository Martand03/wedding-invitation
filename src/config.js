// ============ EDIT YOUR CONTENT HERE ============
export const config = {
  couple: {
    groom: 'Jiju',
    bride: 'Madhura',
    groomParents: 'Mr. Jiju Papa & Mrs. Jiju Mummy',
    brideParents: 'Mr. Arvind Mahamuni & Mrs. Devyani Mahamuni',
    intro: 'request the pleasure of your company at their wedding',
  },

  // Countdown target (keep the +05:30 for India time)
  date: {
    iso: '2027-02-12T22:30:00+05:30',
    weekday: 'TUESDAY', day: '2', month: 'February', year: '2027',
    line: 'Pheras at 10:30 pm · Raj Vilas Palace',
    seeYou: 'See you on Tuesday, 2 February 2027',
  },

  // "Add to calendar" button (Google Calendar). Times are UTC: YYYYMMDDTHHMMSSZ
  calendar: {
    title: 'Madhura & Jiju Wedding',
    start: '20270202T170000Z',
    end: '20270202T200000Z',
    location: 'Raj Vilas Palace, Amer Road, Satara',
  },

  // RSVP goes to this WhatsApp number: country code + number, digits only.
  // Example: '919876543210'. Leave '' and WhatsApp will let the guest pick a contact.
  whatsappNumber: '',

  // Background music. Leave '' for the built-in soft melody,
  // or put an MP3 in /public/music and set e.g. '/music/shehnai.mp3'
  musicFile: '/music/wedding-music.mp3',

  // Cards in "Wedding Festivities". icon/scene: kalash|haldi|mehendi|dhol|mandap  /  mata|haldi|mehendi|sangeet|ghat|baraat
  events: [
    { name: 'Simant Pujan', when: 'WED · 10 FEB · 10:00 AM', where: 'Sharma Residence, Malviya Nagar', gradient: 'linear-gradient(#ff9a3c,#ff5e3a)', icon: 'kalash', scene: 'mata', swatch: '#e8d3b0', dress: 'Traditional, pastel shades' },
    { name: 'Haldi', when: 'WED · 10 FEB · 3:00 PM', where: 'Garden Lawns, Raj Vilas Palace', gradient: 'linear-gradient(#ffe44d,#ffb300)', icon: 'haldi', scene: 'haldi', swatch: '#f6c40f', dress: 'Wear yellow' },
    { name: 'Mehendi', when: 'THU · 11 FEB · 12:00 NOON', where: 'The Courtyard, Raj Vilas Palace', gradient: 'linear-gradient(#cfe8b0,#86b84a)', icon: 'mehendi', scene: 'mehendi', swatch: '#7aa33a', dress: 'Wear green' },
    { name: 'Sangeet', when: 'THU · 11 FEB · 7:30 PM', where: 'Darbar Hall, Raj Vilas Palace', gradient: 'linear-gradient(#a64dd8,#6a1b9a)', icon: 'dhol', scene: 'sangeet', swatch: 'linear-gradient(135deg,#e040fb,#ff4081)', dress: 'Indo-western, purple & pink' },
    { name: 'Ghat Sthapana', when: 'FRI · 12 FEB · 9:00 AM', where: 'Mandir Courtyard, Raj Vilas Palace', gradient: 'linear-gradient(#ffa443,#ff7a1a)', icon: 'kalash', scene: 'ghat', swatch: '#ff7a00', dress: 'Orange & saffron' },
    { name: 'Baraat & Pheras', when: 'FRI · 12 FEB · 7:00 PM', where: 'The Mandap, Raj Vilas Palace', gradient: 'linear-gradient(#a4133c,#4a0d26)', icon: 'mandap', scene: 'baraat', swatch: 'linear-gradient(135deg,#d62839 50%,#d4a017 50%)', dress: 'Festive red & gold' },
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

  reception: {
    title: 'Grand Reception',
    date: 'Saturday, 13 February 2027',
    time: '8:00 pm onwards · Dinner & dance',
    venue: 'Sheesh Mahal, Raj Vilas Palace',
    dress: 'Black & saree',
  },

  venue: {
    name: 'Raj Vilas Palace',
    address: 'Amer Road, near Jal Mahal, Jaipur 302002',
    mapsQuery: 'Raj Vilas Palace Amer Road Jaipur',
  },

  footer: 'With love, Aarav & Ananya',
}
