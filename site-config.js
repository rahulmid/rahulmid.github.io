/* Site settings. Fill a value in and the matching part of the page appears.
   Anything left empty stays hidden, so the live site never shows a blank slot. */
window.SITE = {
  booking: 'https://calendly.com/rahulmishrafinds/30min',            // your booking page, e.g. a Calendly or Google Calendar booking link
  photo: '',              // a real photo of you, e.g. 'img/rahul.jpg' (replaces the AI-made hero picture)
  upwork: '',             // your Upwork profile link
  linkedinServices: '',   // your LinkedIn Services page link
  prices: {
    healthCheck: '',      // e.g. 'From US$1,500' (shown on the LMS Health Check card)
    fractional: ''        // e.g. 'From US$2,000 a month' (shown on the Fractional Head of L&D card)
  },
  quotes: [
    /* Add new recommendations here, one per line:
       { text: 'What they said', name: 'Their name', role: 'Their role', source: 'LinkedIn recommendation' }, */
  ]
};
