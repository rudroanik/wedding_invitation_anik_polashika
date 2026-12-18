/*
  All wedding content lives here. Edit this file and reload the page.
  Leave a value as '' (empty) to show "শীঘ্রই জানানো হবে" (to be announced).
  Photos: put image files in /assets/photos/ and set `photo` / `src` to e.g. 'assets/photos/groom.jpg'.
  Leave `src` empty to keep the decorative placeholder.
*/
window.WEDDING = {
  invocation: 'শ্রীশ্রী প্রজাপতয়ে নমঃ',

  hero: {
    title: 'আমাদের বিয়ে',
    openLabel: 'নিমন্ত্রণপত্র খুলুন',
    scrollLabel: 'পরের পাতা',
    blessing: 'পরমেশ্বরের আশীর্বাদে এবং আমাদের প্রিয় পরিবারের শুভকামনায় সানন্দে আপনাকে আমন্ত্রণ জানাই শুভ বিবাহ অনুষ্ঠানে',
  },

  // Card shown after tapping "নিমন্ত্রণপত্র খুলুন"; tapping it goes to the next page.
  welcome: {
    title: 'সাদর আমন্ত্রণ',
    message: 'আমাদের জীবনের এই শুভ দিনে আপনার উপস্থিতি ও আশীর্বাদ একান্তভাবে প্রার্থনা করি।',
    button: 'নিমন্ত্রণপত্র পড়ুন',
  },

  date: {
    // The countdown runs to this moment (Bangladesh time, +06:00). Change the time when the lagna is fixed.
    countdownTo: '2027-02-11T00:00:00+06:00',
    weekday: 'বৃহস্পতিবার',
    display: '১১ ফেব্রুয়ারি ২০২৭',
    place: 'মধুপুর, টাঙ্গাইল',
  },

  groom: {
    role: 'বর',
    first: 'অনিক',
    name: 'অনিক রায় (রুদ্র)',
    relation: 'একমাত্র পুত্র',
    father: 'রামপ্রসাদ রায়',
    mother: 'মনি রায়',
    home: 'ছোট চাঁদপুর, নজিপুর, নওগাঁ',
    intro: '',
    photo: 'assets/photos/groom-blazer.jpg',
    photoZoom: 1.7, photoOrigin: '51% 34%', // crop: zoom, and the point (head and shoulders) that is centered in the frame
  },

  bride: {
    role: 'কনে',
    first: 'পলাশিকা',
    name: 'পলাশিকা সাহা (তপা)',
    relation: 'মেজো কন্যা',
    father: 'স্বপন সাহা',
    mother: 'সাবিত্রী সাহা',
    home: 'সাহা পাড়া, মধুপুর, টাঙ্গাইল',
    intro: '',
    photo: 'assets/photos/bride.jpg',
    photoZoom: 1.65, photoOrigin: '47% 30%',
  },

  couple: {
    title: 'দুই পথের মিলন,\n' +
        'এক জীবনের যাত্রা',
  },

  message: {
    title: 'পরিবারের পক্ষ থেকে',
    greeting: 'মহাশয়/মহাশয়া,',
    // Use **double asterisks** to make words bold.
    paragraphs: [
      'পরমেশ্বরের অশেষ কৃপা ও গুরুজনদের স্নেহাশীর্বাদে আমাদের পরিবারের অত্যন্ত আনন্দের মুহূর্তে আগামী **১১ ফেব্রুয়ারি ২০২৭, বৃহস্পতিবার**, শুভ বিবাহের পবিত্র বন্ধনে আবদ্ধ হতে চলেছে **অনিক রায় ও পলাশিকা সাহা**।',
      'দুটি হৃদয়ের এই শুভ মিলন ও নতুন জীবনের পথচলার আনন্দঘন মুহূর্তে আপনাকে আমাদের পাশে একান্তভাবে কামনা করি।',
      'তাই আপনাকে সপরিবারে ও সবান্ধবে আমাদের এই শুভ বিবাহ অনুষ্ঠানে উপস্থিত থাকার জন্য রইল আন্তরিক আমন্ত্রণ। আপনার স্নেহময় উপস্থিতি, ভালোবাসা ও আশীর্বাদে নবদম্পতির জীবনের এই বিশেষ দিনটি আরও আনন্দময় ও স্মরণীয় হয়ে উঠবে।',
      'আপনার আগমন ও আশীর্বাদই আমাদের পরম প্রাপ্তি। সকলকে সঙ্গে নিয়ে এই আনন্দ ভাগ করে নিতে পারলেই আমাদের আয়োজন সার্থক হবে।',
      '**সপরিবারে আপনার শুভাগমন একান্তভাবে কাম্য।**',
    ],
    closing: 'বিনীত',
    signature: 'রায় ও সাহা পরিবারবর্গ',
  },

  events: {
    title: 'অনুষ্ঠানসূচি',
    labels: { date: 'তারিখ ও বার', time: 'সময়', venue: 'স্থান', map: 'গুগল ম্যাপে পথ দেখুন' },
    tbd: 'শীঘ্রই জানানো হবে',
    items: [
      {
        id: 'biye',
        theme: 'ghot',
        title: 'শুভ বিবাহ',
        subtitle: 'বিয়ের মূল অনুষ্ঠান',
        date: '১১ ফেব্রুয়ারি ২০২৭',
        weekday: 'বৃহস্পতিবার',
        time: 'সন্ধ্যা ০৫:৫৬-০৯:৪৬ (লগ্ন অনুযায়ী)', // e.g. 'সন্ধ্যা ৭:০০ (লগ্ন অনুযায়ী)'
        venue: 'মধুপুর অডিটোরিয়াম',
        address: 'মধুপুর, টাঙ্গাইল',
        rituals: 'বরবরণ · শুভদৃষ্টি · মালাবদল · সম্প্রদান · সপ্তপদী · সিঁদুরদান',
        mapQuery: 'Madhupur Auditorium, Gopalpur - Modhupur Rd, Madhupur', // J24G+9WG (from the shared Google Maps link)
      },
      {
        id: 'bouvat',
        theme: 'lotus',
        title: 'শুভ বিবাহোত্তর সংবর্ধনা',
        subtitle: 'বৌভাত ও প্রীতিভোজ',
        date: '', // e.g. '১২ ফেব্রুয়ারি ২০২৭'
        weekday: '',
        time: '',
        venue: 'বরের বাড়ি',
        address: 'ছোট চাঁদপুর, নজিপুর পৌরসভা, পত্নীতলা, নওগাঁ',
        rituals: 'নবদম্পতির সঙ্গে প্রীতিভোজ ও শুভেচ্ছা বিনিময়',
        mapQuery: '25.0502901,88.751893', // groom's house: Roy Cottage, Patnitola (from the shared Google Maps link)
      },
    ],
  },

  countdown: {
    title: 'শুভক্ষণের অপেক্ষায়',
    units: { days: 'দিন', hours: 'ঘণ্টা', minutes: 'মিনিট', seconds: 'সেকেন্ড' },
    done: 'শুভ বিবাহ সুসম্পন্ন হয়েছে! আপনাদের আশীর্বাদে নতুন জীবনের পথচলা শুরু।',
  },

  location: {
    title: 'অনুষ্ঠানের স্থান',
    directions: 'পথের নির্দেশনা পান',
    zoom: 14,
  },

  blessing: {
    title: 'আপনার অপেক্ষায় রইলাম',
    text: 'আপনার উপস্থিতি ও আশীর্বাদ আমাদের এই বিশেষ দিনটিকে আরও স্মরণীয় করে তুলবে। এই শুভ অনুষ্ঠানে আপনাকে সঙ্গে পাওয়ার অপেক্ষায় রইলাম।',
    // Photo of the couple shown on the last page (leave empty to show the folk drawing instead).
    photo: 'assets/photos/couple.jpg',
    photoAlt: '',
    whatsappLabel: 'হোয়াটসঅ্যাপে শেয়ার করুন',
    copyLabel: 'লিংক কপি করুন',
    copiedLabel: 'লিংক কপি হয়েছে',
    // Number for "আসছি" replies, digits only with country code, e.g. '8801XXXXXXXXX'. Empty hides the button.
    rsvpWhatsapp: '',
    rsvpLabel: 'আসছি জানান',
    rsvpText: 'আমি অনিক ও পলাশিকার শুভ বিবাহে উপস্থিত থাকব।',
    shareText: 'আপনাকে সাদর আমন্ত্রণ! অনিক ও পলাশিকার শুভ বিবাহ, বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭, মধুপুর।',
    // Final public address of this site; empty uses the address the page is opened from.
    shareUrl: '',
  },

  // Song that starts when the invitation is opened.
  // Option 1 (recommended, works offline, needs a file you have the rights to): src: 'assets/song.mp3'
  // Option 2: a YouTube video id (needs internet; YouTube may show ads and its terms apply).
  music: {
    youtubeId: 'u2XOyXN1Ppo', // plays from YouTube when the page is hosted (needs internet)
    src: 'assets/song.mp3',   // fallback if YouTube cannot play, e.g. the page opened as a local file
    start: 0,
    volume: 70,
    on: 'গান বন্ধ করুন',
    off: 'গান চালু করুন',
  },

  nav: {
    start: 'নিমন্ত্রণ',
    prev: 'আগে',
    next: 'পরে',
    links: [
      ['couple', 'বর ও কনে'],
      ['message', 'আমন্ত্রণ'],
      ['events', 'অনুষ্ঠানসূচি'],
      ['countdown', 'ক্ষণগণনা'],
      ['location', 'স্থান'],
      ['blessing', 'আশীর্বাদ'],
    ],
  },
};
