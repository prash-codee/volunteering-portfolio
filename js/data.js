/**
 * =========================================================================
 *  PRASAD KUMAR PANDA — PORTFOLIO DATA
 * =========================================================================
 *  This is the ONLY file you need to edit to update your website!
 *
 *  To add photos:
 *    1. Drop the image inside the right subfolder in `pics/`:
 *       - pics/profile/       -> avatar / portrait
 *       - pics/events/        -> event photos
 *       - pics/certificates/  -> certificate scans / PNGs
 *       - pics/gallery/       -> extra moments & behind-the-scenes
 *    2. Put the path (e.g. "pics/events/my-event.jpg") in the matching field.
 *    3. If a file isn't added yet, the website shows a clean styled fallback!
 *
 *  Look for the `COPY & PASTE TEMPLATE` comments below when adding new items.
 * =========================================================================
 */

window.PORTFOLIO_DATA = {
  // ── PROFILE & HERO ──────────────────────────────────────────────────────
  profile: {
    label: "PERSONAL PORTFOLIO",
    firstName: "Prasad Kumar",
    lastName: "Panda",
    fullName: "Prasad Kumar Panda",
    initials: "PK",
    roleLine: "Event Volunteer | Anime & Gaming Enthusiast",
    tagline: "Bringing People, Ideas & Events Together",
    focusSummary: [
      "Volunteer support",
      "Event operations",
      "Computer-based event playback"
    ],
    rotatingHighlights: [
      "Event Volunteer",
      "Tech Team Playback",
      "Anime & Gaming Enthusiast",
      "CS Diploma Final Year"
    ],
    statusBadge: "Open to Volunteering",
    location: "Bhubaneswar, Odisha, India",
    phone: "6370590419",
    email: "pandaprasad2007@gmail.com",
    instagramHandle: "@pixel_lite_",
    instagramUrl: "https://instagram.com/pixel_lite_",
    // Drop your photo into pics/profile/avatar.jpg to display it automatically:
    avatarImage: "pics/profile/avatar.jpg",
    closingNote: "Looking forward to being part of the team behind the next amazing event!"
  },

  // ── ABOUT ME ────────────────────────────────────────────────────────────
  about: {
    paragraphs: [
      "Hello! I am Prasad Kumar Panda, a final-year Diploma student pursuing Computer Science. I genuinely enjoy volunteering, interacting with people and being actively involved in events.",
      "What excites me most is not just attending an event, but being part of the team working behind the scenes to make it happen. I enjoy supporting event operations, assisting visitors, coordinating with team members, helping with computer-based media playback and contributing wherever needed.",
      "For me, volunteering means taking responsibility, learning new things and contributing to a smooth, welcoming experience. I am especially excited to connect with creative communities around anime and gaming."
    ],
    quickFacts: [
      { label: "Education", value: "Final-year Diploma, Computer Science" },
      { label: "Base", value: "Bhubaneswar, Odisha, India" },
      { label: "Strength", value: "Live Event Ops & Media Playback" },
      { label: "Community", value: "Anime, Gaming & Live Experiences" }
    ]
  },

  // ── OPEN TO OPPORTUNITIES ───────────────────────────────────────────────
  opportunities: [
    "Anime conventions",
    "Gaming events",
    "Community gatherings",
    "Live experiences"
  ],

  // ── 01 | VOLUNTEERING EXPERIENCE & INTERNSHIPS ──────────────────────────
  // Categories available for filters: "volunteering", "tech", "internship"
  // Each experience holds its own coverImage, photos[] list, and optional certificate{}.
  experiences: [
    {
      id: "animetro-minna-bazaar",
      title: "AniMetro – Minna Bazaar",
      organization: "AniMetro",
      role: "Event Volunteer | Tech Team",
      dateLabel: "Event Experience",
      location: "Bhubaneswar",
      categories: ["volunteering", "tech"],
      badge: "Certificate of Appreciation",
      summary:
        "Contributed to event activities and supported the team in bringing Minna Bazaar to life for the anime community. As part of the tech team, operated computers to play music, videos and slideshows during the event.",
      highlights: [
        "Operated computers for live music, video and slideshow playback during event segments.",
        "Supported overall event operations and helped create a welcoming anime community experience.",
        "Coordinated closely with the organising team and fellow volunteers behind the scenes.",
        "Awarded a Certificate of Appreciation recognising contribution to Minna Bazaar."
      ],
      tags: ["Tech Team", "Media Playback", "Anime Event", "Event Operations"],
      coverImage: "pics/events/animetro-minna-bazaar.jpg",
      photos: [
        { src: "pics/events/animetro-minna-bazaar.jpg", caption: "AniMetro – Minna Bazaar" }
      ],
      certificate: {
        title: "Certificate of Appreciation — AniMetro Minna Bazaar",
        issuer: "AniMetro & Minna Bazaar",
        recipient: "Prasad Kumar Panda",
        dateLabel: "AniMetro • Minna Bazaar",
        description:
          "For being an invaluable nakama in bringing Minna Bazaar to life. Your passion and dedication helped create an unforgettable experience for the anime community.",
        signature: "Arigatou Gozaimasu!",
        style: "animetro",
        image: "pics/certificates/animetro-certificate.jpeg"
      },
      placeholderTone: "amber",
      placeholderLabel: "AniMetro • Tech Team"
    },
    {
      id: "riseway-studio-internship",
      title: "Riseway Studio Internship",
      organization: "Riseway Studio",
      role: "3-Month Intern | AniMetro Flagship IP",
      dateLabel: "May – August 2026",
      location: "Riseway Studio",
      categories: ["internship"],
      badge: "Certificate of Appreciation",
      summary:
        "Successfully completed a 3-month internship at Riseway Studio, contributing to AniMetro, the studio's flagship IP.",
      highlights: [
        "Completed a 3-month internship program running from May to August 2026.",
        "Contributed directly to AniMetro, Riseway Studio's flagship IP.",
        "Collaborated within a creative studio team environment.",
        "Awarded a Certificate of Appreciation signed by Founder Farzaan Alli."
      ],
      tags: ["Internship", "3 Months", "AniMetro IP", "Creative Studio"],
      coverImage: "pics/events/riseway-studio.jpg",
      photos: [
        { src: "pics/events/riseway-studio.jpg", caption: "Riseway Studio Internship" }
      ],
      certificate: {
        title: "Certificate of Appreciation — Riseway Studio Internship",
        issuer: "Riseway Studio",
        recipient: "Prasad Kumar Panda",
        dateLabel: "May – August 2026",
        description:
          "Has successfully completed a 3-month internship at Riseway Studio, contributing to AniMetro, our flagship IP from May–August 2026.",
        signature: "Farzaan Alli, Founder",
        style: "riseway",
        image: "pics/certificates/riseway-internship.jpeg"
      },
      placeholderTone: "slate",
      placeholderLabel: "Riseway Studio • 2026"
    },
    {
      id: "halloween-dlf-tower",
      title: "Halloween Event – DLF Tower",
      organization: "Katha & Kaudi",
      role: "Event Volunteer",
      dateLabel: "Event Experience",
      location: "DLF Tower",
      categories: ["volunteering"],
      badge: "Live Event",
      summary:
        "Supported event arrangements, interacted with visitors and helped capture moments from the Halloween-themed event.",
      highlights: [
        "Assisted with on-ground event setup and arrangements before and during the event.",
        "Interacted warmly with visitors and helped guide attendees.",
        "Captured candid photos and moments from the Halloween-themed celebration."
      ],
      tags: ["Event Support", "Visitor Interaction", "Event Moments"],
      coverImage: "pics/events/halloween-dlf-tower.jpg",
      photos: [
        { src: "pics/events/halloween-dlf-tower.jpg", caption: "Halloween Event – DLF Tower" }
      ],
      certificate: null,
      placeholderTone: "violet",
      placeholderLabel: "Halloween • DLF Tower"
    },
    {
      id: "diwali-loka-cafe",
      title: "Diwali Party – Loka Cafe",
      organization: "Katha & Kaudi",
      role: "Event Volunteer",
      dateLabel: "Event Experience",
      location: "Loka Cafe",
      categories: ["volunteering"],
      badge: "Live Event",
      summary:
        "Assisted with event-related activities and captured moments, gaining further experience in a live event environment.",
      highlights: [
        "Supported live event-related activities alongside the Katha & Kaudi team.",
        "Helped capture memorable moments throughout the celebration.",
        "Built hands-on familiarity with energetic live event environments."
      ],
      tags: ["Live Event", "Community", "Event Moments"],
      coverImage: "pics/events/diwali-loka-cafe.jpg",
      photos: [
        { src: "pics/events/diwali-loka-cafe.jpg", caption: "Diwali Party – Loka Cafe" }
      ],
      certificate: null,
      placeholderTone: "warm",
      placeholderLabel: "Diwali • Loka Cafe"
    },
    {
      id: "pre-christmas-party",
      title: "Pre-Christmas Party",
      organization: "Katha & Kaudi",
      role: "Event Organiser & Media Volunteer",
      dateLabel: "Event Experience",
      location: "Katha & Kaudi Event",
      categories: ["volunteering"],
      badge: "Live Event",
      summary:
        "Helped organise and run the Katha & Kaudi Pre-Christmas Party while shooting event photos and videos to capture the celebration.",
      highlights: [
        "Assisted with organising, setup and on-ground support throughout the event.",
        "Shot photos and videos capturing highlights, activities and crowd moments.",
        "Collaborated closely with the Katha & Kaudi team to keep the party running smoothly."
      ],
      tags: ["Organising", "Photos & Videos", "Event Support", "Katha & Kaudi"],
      coverImage: "pics/events/pre-christmas-party.jpg",
      photos: [
        { src: "pics/events/pre-christmas-party.jpg", caption: "Pre-Christmas Party" }
      ],
      certificate: null,
      placeholderTone: "emerald",
      placeholderLabel: "Pre-Christmas • K&K"
    },
    {
      id: "mela-anime-japan-caravan",
      title: "Mela! Mela! Anime Japan Caravan",
      organization: "Riseway Studio • AniMetro",
      role: "AniMetro Volunteer | Community Supporter",
      dateLabel: "Certificate Awarded",
      location: "Community Event",
      categories: ["volunteering"],
      badge: "Certificate of Appreciation",
      summary:
        "Volunteered with AniMetro and served as a Community Supporter for Mela! Mela! Anime Japan Caravan, recognised by Riseway Studio.",
      highlights: [
        "Volunteered as part of the AniMetro team for the event.",
        "Served as a Community Supporter for Mela! Mela! Anime Japan Caravan.",
        "Awarded a Certificate of Appreciation from Riseway Studio."
      ],
      tags: ["AniMetro", "Community Supporter", "Anime Event"],
      coverImage: "pics/events/mela-anime-japan-caravan.jpg",
      photos: [
        { src: "pics/events/mela-anime-japan-caravan.jpg", caption: "Mela! Mela! Anime Japan Caravan" }
      ],
      certificate: {
        title: "Certificate of Appreciation — Mela! Mela! Anime Japan Caravan",
        issuer: "Riseway Studio",
        recipient: "Prasad Kumar Panda",
        dateLabel: "AniMetro • Community Supporter",
        description:
          "For volunteering in AniMetro and serving as a Community Supporter for Mela! Mela! Anime Japan Caravan.",
        signature: "Riseway Studio",
        style: "riseway",
        image: "pics/certificates/mela-anime-japan-caravan.jpg"
      },
      placeholderTone: "amber",
      placeholderLabel: "Mela! Mela! Caravan"
    }

    /*
     * ── COPY & PASTE TEMPLATE: ADD NEW EXPERIENCE ──
     * {
     *   id: "your-event-slug",
     *   title: "Event Name",
     *   organization: "Organiser / Studio Name",
     *   role: "Your Role",
     *   dateLabel: "Month Year",
     *   location: "Venue / City",
     *   categories: ["volunteering"], // options: "volunteering", "tech", "internship"
     *   badge: "Live Event",
     *   summary: "Short 1-2 sentence overview.",
     *   highlights: [
     *     "First responsibility or highlight.",
     *     "Second responsibility or highlight."
     *   ],
     *   tags: ["Tag 1", "Tag 2"],
     *   coverImage: "pics/events/your-event.jpg",
     *   photos: [
     *     { src: "pics/events/your-event.jpg", caption: "Main shot" },
     *     { src: "pics/events/your-event-2.jpg", caption: "Another moment" }
     *   ],
     *   certificate: null, // or { title, issuer, recipient, dateLabel, description, signature, style, image }
     *   placeholderTone: "amber", // amber | slate | violet | warm | emerald
     *   placeholderLabel: "Short Label"
     * }
     */
  ],

  // ── 02 | SKILLS & STRENGTHS ─────────────────────────────────────────────
  skills: [
    {
      title: "Teamwork",
      description: "Collaborating with organisers and fellow volunteers.",
      icon: "users"
    },
    {
      title: "Visitor Support",
      description: "Helping attendees with directions and general queries.",
      icon: "compass"
    },
    {
      title: "Computer-Based Event Support",
      description: "Playing music, videos and slideshows during event activities.",
      icon: "monitor"
    },
    {
      title: "Adaptability",
      description: "Staying flexible, creative and ready to learn.",
      icon: "sparkles"
    },
    {
      title: "Problem-Solving",
      description: "Responding calmly and helping find practical solutions.",
      icon: "shield"
    },
    {
      title: "Responsibility",
      description: "Taking initiative and completing assigned tasks.",
      icon: "check"
    }
  ],

  // ── 03 | ANIME & GAMING INTERESTS ───────────────────────────────────────
  interestsIntro:
    "I enjoy anime for its storytelling, characters and the communities that grow around it. I also enjoy gaming, especially multiplayer experiences with friends and immersive story-driven adventures.",
  interests: [
    // Favourite Anime
    {
      title: "Chainsaw Man",
      category: "anime",
      tag: "Favourite Anime",
      note: "High-energy storytelling, unforgettable tone and raw character arcs.",
      image: "pics/gallery/anime-chainsaw-man.jpg",
      accent: "#e55b2c"
    },
    {
      title: "Demon Slayer",
      category: "anime",
      tag: "Favourite Anime",
      note: "Stunning animation, emotional battles and strong bonds between characters.",
      image: "pics/gallery/anime-demon-slayer.jpg",
      accent: "#2ca58d"
    },
    {
      title: "A Silent Voice",
      category: "anime",
      tag: "Favourite Anime",
      note: "A deeply moving story about empathy, growth and connection.",
      image: "pics/gallery/anime-a-silent-voice.jpg",
      accent: "#5b8def"
    },
    // Favourite Characters
    {
      title: "Denji",
      category: "character",
      tag: "Chainsaw Man",
      note: "Honest, chaotic and determined in his own uniquely relatable way.",
      image: "pics/gallery/char-denji.jpg",
      accent: "#e59524"
    },
    {
      title: "Inosuke Hashibira",
      category: "character",
      tag: "Demon Slayer",
      note: "Wild energy, fierce loyalty and hilarious bravado.",
      image: "pics/gallery/char-inosuke.jpg",
      accent: "#3b82f6"
    },
    // Gaming Interests
    {
      title: "Valorant",
      category: "gaming",
      tag: "Multiplayer FPS",
      note: "Tactical team play, sharp callouts and competitive matches with friends.",
      image: "pics/gallery/game-valorant.jpg",
      accent: "#ef4444"
    },
    {
      title: "Minecraft",
      category: "gaming",
      tag: "Sandbox",
      note: "Creative building, relaxed multiplayer sessions and endless ideas.",
      image: "pics/gallery/game-minecraft.jpg",
      accent: "#22c55e"
    },
    {
      title: "Valheim",
      category: "gaming",
      tag: "Survival Co-op",
      note: "Exploring vast worlds and surviving together as a team.",
      image: "pics/gallery/game-valheim.jpg",
      accent: "#f59e0b"
    },
    {
      title: "Story-based & Adventure Games",
      category: "gaming",
      tag: "Genre Focus",
      note: "Immersive narratives, memorable worlds and character-driven journeys.",
      image: "pics/gallery/game-adventure.jpg",
      accent: "#a855f7"
    }
  ],

  // ── 04 | PREFERRED VOLUNTEERING ROLES ───────────────────────────────────
  preferredRolesNote:
    "I am flexible and happy to contribute wherever the organising team needs assistance.",
  preferredRoles: [
    {
      id: "registration",
      title: "Registration & Help Desk",
      shortDesc: "Assisting attendees with registrations, tickets and general queries.",
      details: [
        "Greeting attendees and keeping check-in queues friendly and clear",
        "Helping with tickets, passes and event schedule questions",
        "Directing visitors quickly to the right halls, stages or booths"
      ],
      fitLabel: "People-first & organized"
    },
    {
      id: "crowd",
      title: "Crowd Management",
      shortDesc: "Guiding visitors and helping maintain smooth crowd movement.",
      details: [
        "Guiding foot traffic smoothly during peak event moments",
        "Remaining calm, approachable and helpful in busy spaces",
        "Coordinating with fellow volunteers to keep zones safe and orderly"
      ],
      fitLabel: "Calm under pressure"
    },
    {
      id: "stage",
      title: "Stage & Event Management",
      shortDesc: "Supporting stage activities, performances and event coordination.",
      details: [
        "Computer-based playback of music, videos and slideshows on cue",
        "Supporting stage transitions, performers and event schedules",
        "Communicating cleanly with hosts and the core organising team"
      ],
      fitLabel: "Hands-on tech & ops experience"
    },
    {
      id: "booth",
      title: "Booth Management",
      shortDesc: "Supporting stalls, exhibitors and activity booths.",
      details: [
        "Helping exhibitors and community stalls stay organised and stocked",
        "Assisting attendees trying out games, activities or merchandise booths",
        "Keeping booth energy welcoming and capturing fun event moments"
      ],
      fitLabel: "Community-minded & proactive"
    }
  ],

  // ── 05 | AVAILABILITY ───────────────────────────────────────────────────
  availability: {
    status: "Flexible & Ready to Volunteer",
    description:
      "I am flexible with my availability and willing to volunteer as required, depending on the event schedule and prior coordination. I am enthusiastic about taking on responsibilities, working with new people and contributing to successful events."
  },

  // ── GALLERY (MAPPED TO pics/ SUBFOLDERS) ────────────────────────────────
  // Categories: "events", "behind-the-scenes"
  gallery: [
    {
      id: "gal-animetro",
      title: "AniMetro – Minna Bazaar",
      caption: "Tech team & computer playback desk for the anime community.",
      category: "events",
      src: "pics/events/animetro-minna-bazaar.jpg",
      folderHint: "pics/events/animetro-minna-bazaar.jpg"
    },
    {
      id: "gal-halloween",
      title: "Halloween Event – DLF Tower",
      caption: "Katha & Kaudi celebration — event support & visitor moments.",
      category: "events",
      src: "pics/events/halloween-dlf-tower.jpg",
      folderHint: "pics/events/halloween-dlf-tower.jpg"
    },
    {
      id: "gal-diwali",
      title: "Diwali Party – Loka Cafe",
      caption: "Live event support & captured moments with Katha & Kaudi.",
      category: "events",
      src: "pics/events/diwali-loka-cafe.jpg",
      folderHint: "pics/events/diwali-loka-cafe.jpg"
    },
    {
      id: "gal-pre-christmas",
      title: "Pre-Christmas Party",
      caption: "Katha & Kaudi — organising support, photos & videos.",
      category: "events",
      src: "pics/events/pre-christmas-party.jpg",
      folderHint: "pics/events/pre-christmas-party.jpg"
    },
    {
      id: "gal-mela-caravan",
      title: "Mela! Mela! Anime Japan Caravan",
      caption: "AniMetro volunteer & Community Supporter.",
      category: "events",
      src: "pics/events/mela-anime-japan-caravan.jpg",
      folderHint: "pics/events/mela-anime-japan-caravan.jpg"
    },
    {
      id: "gal-bts-1",
      title: "Behind the Scenes",
      caption: "Event setups, team moments and tech desk highlights.",
      category: "behind-the-scenes",
      src: "pics/gallery/behind-the-scenes-01.jpg",
      folderHint: "pics/gallery/behind-the-scenes-01.jpg"
    }

    /*
     * ── COPY & PASTE TEMPLATE: ADD NEW GALLERY PHOTO ──
     * {
     *   id: "gal-new-1",
     *   title: "Photo Title",
     *   caption: "Short caption about the moment.",
     *   category: "events", // "events" | "behind-the-scenes"
     *   src: "pics/events/my-photo.jpg",
     *   folderHint: "pics/events/my-photo.jpg"
     * }
     */
  ]
};
