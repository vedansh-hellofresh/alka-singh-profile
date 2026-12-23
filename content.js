/* =====================================================================
   ALL WEBSITE CONTENT LIVES IN THIS FILE.
   - Edit the text between the quotes, save, and re-publish (see README.md).
   - An empty value ("") or empty list ([]) hides that item or section.
   - This file is PUBLIC. Never add a home address, private phone number,
     date of birth or ID numbers here.
   ===================================================================== */
window.SITE_CONTENT = {
  person: {
    name: "Alka Singh",
    eyebrow: "Principal, Blue Bells Model School, Gurugram",
    tagline:
      "Economics author and chairperson of Gurugram’s Sahodaya schools network, bringing entrepreneurship and financial literacy into everyday school life.",
    /* Set src to "" to show an "AS" monogram instead of a photo. */
    portrait: {
      src: "assets/alka-singh-office.jpg",
      alt: "Alka Singh smiling at her office desk, wearing a blue and silver sari, with award trophies on the shelves behind her",
      width: 546,
      height: 683,
    },
    /* School crest, shown in the introduction and beside the school address. Set to "" to hide it. */
    schoolLogo: "assets/blue-bells-logo.svg",
  },

  /* Strip under the introduction. Keep to four, strongest first. */
  proof: [
    { value: "United Nations", label: "Spoke on Innovation in Education at the UN Headquarters, New York", href: "#speaking" },
    { value: "Author", label: "Economics and Business Studies source books, and a financial literacy series", href: "#speaking" },
    { value: "CBSE and NCERT", label: "Contributor to published school manuals and graphic novels", href: "#speaking" },
    { value: "Chairperson", label: "Gurgaon Progressive Schools Council (GPSC), the city’s Sahodaya network", href: "#journey" },
  ],

  message: {
    heading: "Principal’s message",
    lead: "Education must empower every child to become a responsible, compassionate, innovative and future-ready citizen.",
    before: [
      "Every child deserves an inclusive environment where curiosity is nurtured and learning becomes a lifelong journey. My approach is guided by constructivist, inquiry-based and experiential learning, where students construct knowledge through exploration, collaboration and real-world application.",
    ],
    pullQuote:
      "My greatest achievement lies not in awards but in lives transformed, teachers grown and a culture of innovation built.",
    after: [
      "My leadership philosophy is rooted in empathy, collaboration and continuous improvement. I view education as an instrument for empowerment, equity, inclusion and global citizenship.",
    ],
    signature: "Alka Singh",
  },

  /* Keep this to three or four verified facts. */
  snapshot: [
    { value: "32 years", label: "as an educator and school leader" },
    { value: "20+ years", label: "of administrative experience" },
    { value: "100%", label: "pass rate in her Class XII Economics classes, 2024 to 2026" },
  ],

  /* Most recent first. "when" is optional. */
  journey: {
    heading: "Career and leadership",
    items: [
      {
        when: "Current",
        title: "Principal",
        place: "Blue Bells Model School, Sector 4, Gurugram",
        text: "Leads the school and teaches Class XII Economics. City Coordinator for JEE and NEET, the national engineering and medical entrance examinations. In a separate role, City Coordinator for the National Testing Agency (NTA).",
      },
      {
        when: "Previous",
        title: "Principal",
        place: "Presidium School, Sector 57, Gurugram",
        text: "Taught Class XII Economics alongside school leadership, and organised JEE and NEET examinations. In 2017, organised a sports day for children from SPARSH School for Special Needs, the start of an inclusive sports tradition she has continued since.",
      },
      {
        when: "",
        title: "Economics and Business Studies, Class XII",
        place: "G D Goenka, Vasant Kunj, Delhi",
        text: "CBSE Examination Head and Model United Nations Coordinator.",
      },
      {
        when: "",
        title: "Economics, Class XII, and Physics, Class X",
        place: "MHAC School, Jammu",
        text: "Member of the Examination Committee.",
      },
      {
        when: "",
        title: "Principal",
        place: "Army School, Suratgarh",
        text: "Also taught Class XII Physics and was a member of the Examination Committee.",
      },
    ],
    affiliationsHeading: "Professional bodies",
    affiliations: [
      { name: "Gurgaon Progressive Schools Council (GPSC), the Sahodaya School Complex for Gurgaon", role: "Chairperson; formerly Secretary and Vice Chairperson" },
      { name: "National Sahodaya: National Progressive School Council", role: "Member" },
      { name: "Haryana Progressive Schools Conference (HPSC)", role: "Member" },
      { name: "Private Schools Principal Association (PSPA)", role: "Member" },
      { name: "India Didactics Association", role: "Member" },
      { name: "All India Council for Technical Skill Development (AICTSD)", role: "Member" },
    ],
    boardHeading: "Service to CBSE board examinations",
    board: [
      { name: "City Coordinator", role: "17 times" },
      { name: "Centre Superintendent", role: "12 times" },
      { name: "Centre Nodal Superintendent", role: "11 times" },
      { name: "Evaluator / Coordinator", role: "8 times" },
      { name: "Head Examiner", role: "3 times" },
    ],
  },

  education: {
    heading: "Education and training",
    degrees: [
      { year: "2003", title: "Master of Education (M.Ed.)", place: "University of Jammu" },
      { year: "1993", title: "Bachelor of Education (B.Ed.)", place: "Annamalai University" },
      { year: "1990", title: "Post-graduation, Arts", place: "H.N.B. Garhwal University, Srinagar" },
      { year: "1988", title: "Graduation, Science", place: "University of Garhwal, Srinagar" },
    ],
    trainingHeading: "Recent professional development",
    show: 3,
    training: [
      { year: "2026", title: "Pilot Capacity Building Programme on Kaushal Vikas", place: "Department of Skill Education, CBSE" },
      { year: "2025", title: "International and 31st Annual Conference of Sahodaya School Complexes", place: "CBSE Centre of Excellence, Dubai" },
      { year: "2025", title: "Design Thinking and Innovation Workshop", place: "Ministry of Education, AICTE, Ministry’s Innovation Cell and CBSE" },
      { year: "2025", title: "School Innovation Ambassador Training Programme", place: "AICTE and CBSE" },
      { year: "2025", title: "SWAYAM course, Economics XII Part I", place: "NCERT through SWAYAM" },
      { year: "2024", title: "Training of Trainers", place: "CBSE Centre of Excellence" },
    ],
  },

  initiatives: {
    heading: "Initiatives and programmes",
    intro: "Three programmes that show how she works.",
    /* The three stories shown first. Everything else sits behind "Show all". */
    stories: [
      {
        name: "Unicorn Cell",
        since: "2023",
        why: "Created so that students could turn their ideas into action while still at school.",
        what: "An entrepreneurship cell where students pitch ideas, get expert feedback, build prototypes and plan a business with mentors.",
        result: "3 student start-ups",
      },
      {
        name: "Inclusive Sports Carnival",
        since: "2017",
        why: "“The thought came to make special needs students a part of Sports Day, not only from my school but also from other schools and NGOs.”",
        what: "Races and games designed around each child’s abilities, from wheelchair relays to ring the cone, with partners including SPARSH and Harmony House.",
        result: "Running since 2017, across two schools",
      },
      {
        name: "Green School Programme",
        since: "",
        why: "Turning the campus into a living laboratory for sustainability.",
        what: "Solar energy, LED lighting, energy audits and water conservation, with student eco-teams helping to audit and monitor the results.",
        result: "30% less electricity used",
      },
    ],
    moreLabel: "Show nine more programmes",
    groups: [
      {
        title: "Innovation and enterprise",
        items: [
          { name: "FUTURIX", since: "", text: "An annual design and innovation fair where students from Classes III to XII take ideas from user feedback to working prototypes." },
          { name: "Vitt Club", since: "2022", text: "Financial literacy for Classes III to XII, in collaboration with Shri Ram College of Commerce, following the school’s recognition as a Money Smart School by NCFE." },
        ],
      },
      {
        title: "Inclusion and care",
        items: [
          { name: "Joy of Giving and Project Savera", since: "2022", text: "Outreach to underprivileged children, providing uniforms, books, meals and a place in curricular and co-curricular life." },
          { name: "Peer Educator Programme", since: "2019", text: "Trained student mentors offer classmates academic guidance and emotional support, and lead health and safety campaigns." },
        ],
      },
      {
        title: "Student voice",
        items: [
          { name: "Student-Led Conferences", since: "", text: "Students reflect on their own work and walk their parents through it, alongside the teacher." },
          { name: "Academic Carnival", since: "", text: "Every primary student presents their learning to parents, peers and teachers through models, experiments and storytelling." },
          { name: "Blue Bells International MUN", since: "", text: "A two-day Model United Nations (MUN) conference run with a student secretariat. The 2025 conference had 1,100 participants." },
        ],
      },
      {
        title: "Responsible citizenship",
        items: [
          { name: "Cyber Council", since: "", text: "Student representatives from Classes IV to XII lead work on online safety, privacy and digital well-being." },
          { name: "NCC, Scouts and Guides", since: "", text: "Weekly training in discipline, teamwork and service. A 63-cadet contingent took the Overall Champions Trophy at the 2025 Annual Training Camp." },
        ],
      },
    ],
  },

  awards: {
    heading: "Awards and honours",
    show: 5,
    items: [
      { year: "2026", title: "Shikshak Samman", place: "Shikshak Samman Samaroh 2026", url: "https://bbms.bluebells.org/hall-of-fame/shikshak-samman-at-the-shikshak-samman-samaroh-2026-bBvnJS" },
      { year: "2026", title: "Shikshak Gaurav Samman", place: "Suruchi Sahitya Kala Parivaar Samiti, Gurugram", url: "https://bbms.bluebells.org/hall-of-fame/shikshak-gaurav-samman-2026-Ayl0BD" },
      { year: "2025", title: "Principal of the Year", place: "National Education Conclave, New Delhi", url: "https://bbms.bluebells.org/hall-of-fame/principal-of-the-year-2025-at-national-education-conclave-2025-a22Old" },
      { year: "2025", title: "EduIcon of the Year 2024-25", place: "AcadElite Awards, Global School Leaders’ Consortium, New Delhi", url: "https://bbms.bluebells.org/hall-of-fame/eduicon-of-the-year-at-gslc-acadelite-awards-2025-MvROF6" },
      { year: "2025", title: "Rabindranath Tagore National Award", place: "Education Excellence Conclave, organised by Ek Updesh Media", url: "https://bbms.bluebells.org/hall-of-fame/rabindra-nath-tagore-national-award-2025-at-ms-alka-singh-principal-NuQtVI" },
      { year: "2025", title: "Letter of Appreciation", place: "District Education Officer", text: "For excellence, moral standards, civic accountability and social responsibility." },
      { year: "2024", title: "Certificate of Honour", place: "Department of Rajbhasha, Ministry of Home Affairs, Government of India", text: "For promoting cultural and linguistic diversity among students." },
      { year: "2023", title: "Honoured for Exceptional Leadership and Dedicated Services", place: "The Institute of Cost Accountants of India", text: "For innovative teaching, including digital technology and inquiry-based learning." },
      { year: "2021", title: "Letter of Appreciation", place: "University American College Skopje, Macedonia", text: "For guiding and lecturing college students in Economics." },
    ],
    schoolHeading: "School recognition under her leadership",
    school: [
      "Green School Award, two consecutive years",
      "Money Smart School, National Centre for Financial Education",
      "First prize for two student teams at a national-level innovation championship at IIT Bombay",
      "Best Project Award for Project Envirobond",
      "Pilot school for CBSE’s Kaushal Bodh and Kaushal Vikas initiatives",
    ],
  },

  speaking: {
    heading: "Speaking and publications",
    talksHeading: "Talks, panels and training",
    show: 3,
    feature: { title: "Innovation in Education", place: "Speaker at the United Nations Headquarters, New York" },
    talks: [
      { year: "2026", title: "Role of AI in Tech as a Learning Multiplier", place: "Panelist, The Economic Times 3rd Annual Education Summit" },
      { year: "2025", title: "AI-Integrated Multidisciplinary Pedagogies", place: "Speaker for school principals, CBSE" },
      { year: "2025", title: "Continuous Professional Development Programme for School Principals", place: "Leadership session, National Centre for School Leadership, NIEPA" },
      { year: "2025", title: "Road Map for Implementation of NEP 2020 for School Heads", place: "Resource person, SCERT, Gurugram" },
      { year: "2025", title: "Transforming Commerce Educators’ Role with NEP 2020", place: "Panelist, Institute of Cost Accountants of India, Ghaziabad" },
      { year: "2023", title: "Decoding the National Curriculum Framework 2023", place: "Speaker, Sahodaya schools, Gurugram", url: "https://www.sahodayagurgaon.com/events/webinars" },
      { year: "2021", title: "Interview with EDU TV", place: "Video, YouTube", url: "https://www.youtube.com/watch?v=mKdXtkotWIs" },
    ],
    booksHeading: "Books",
    books: [
      { title: "A Source Book of Economics, Class XII", detail: "Premier Publications, 2025. ISBN 9789334351286" },
      { title: "A Source Book of Business Studies, Class XI", detail: "Premier Publications, 2025. ISBN 9789334346848" },
      { title: "The Money Matter Series, Classes VI, VII and VIII", detail: "Premier Publications, 2025" },
    ],
    articlesHeading: "Journal articles",
    articles: [
      { title: "Labour Force Participation in India", detail: "International Journal of Research Publication and Reviews, vol. 6, issue 10, 2025" },
      { title: "Unsettled Bonds", detail: "International Journal of Engineering Development and Research, vol. 13, issue 3, 2025" },
      { title: "Financial Awareness among School Teachers in Gurugram", detail: "Shodh Drishti, 2025" },
      { title: "Investment Behavior and Outcomes among College Students", detail: "Interdisciplinary Journal of Contemporary Research, 2025" },
      { title: "Online Purchasing Behavior of Students in Ballia District", detail: "The Indian Journal of Research Anvikshiki, 2025" },
    ],
    curriculumHeading: "Curriculum contributions",
    curriculum: [
      { title: "CBSE Baking Skill Manual, Grade VI", detail: "CBSE", url: "https://cbseacademic.nic.in/web_material/Curriculum23/publication/BAKING6.pdf" },
      { title: "CBSE Baking Skill Manual, Grade VII", detail: "CBSE", url: "https://cbseacademic.nic.in/web_material/Curriculum23/publication/BAKING7.pdf" },
      { title: "CBSE Baking Skill Manual, Grade VIII", detail: "CBSE", url: "https://cbseacademic.nic.in/web_material/Curriculum23/publication/BAKING8.pdf" },
      { title: "Graphic Novel, Maths", detail: "NCERT (DIKSHA), 2023", url: "https://diksha.gov.in/play/content/do_31371781963994726414445" },
      { title: "Graphic Novel, Hindi", detail: "NCERT (DIKSHA), 2023", url: "https://diksha.gov.in/play/content/do_313911852579504128111808?contentType=Resource" },
    ],
  },

  /* Hidden while empty. Example item:
     { src: "assets/annual-day.jpg", alt: "Describe the photo", caption: "Annual Day 2025" } */
  gallery: {
    heading: "In pictures",
    items: [
      { src: "assets/panel-discussion.jpg", alt: "Alka Singh speaking into a microphone on a conference panel", caption: "Panelist, Education Excellence Conclave, 2025" },
      { src: "assets/shikshak-samman-2026.jpg", alt: "Alka Singh holding the Shikshak Samman trophy", caption: "Shikshak Samman, 2026" },
      { src: "assets/eduicon-2025.jpg", alt: "Alka Singh receiving a certificate on stage from two presenters", caption: "EduIcon of the Year, AcadElite Awards, 2025" },
      { src: "assets/shikshak-gaurav-samman-2026.jpg", alt: "Alka Singh, wearing a garland, receiving a framed award on stage", caption: "Shikshak Gaurav Samman, 2026" },
      { src: "assets/tagore-award-2025.jpg", alt: "Alka Singh receiving an award on a conference stage", caption: "Rabindranath Tagore National Award, 2025" },
      { src: "assets/conclave-panel-2025.jpg", alt: "Alka Singh seated on stage with fellow panelists", caption: "Education Excellence Conclave, 2025" },
    ],
  },

  /* For event organisers and press. */
  speakerKit: {
    heading: "Invite her to speak",
    intro: "Everything an organiser or journalist needs, ready to copy.",
    topicsHeading: "Topics",
    topics: [
      "Innovation in education",
      "AI in teaching and learning",
      "Putting NEP 2020 into practice",
      "Financial literacy and entrepreneurship in school",
      "Professional development for school leaders",
    ],
    bios: [
      {
        title: "Short bio",
        text: "Alka Singh is Principal of Blue Bells Model School, Gurugram, and Chairperson of the Gurgaon Progressive Schools Council. An economics teacher and author with 32 years in education, she has spoken on innovation in education at the United Nations Headquarters in New York.",
      },
      {
        title: "Full bio",
        text: "Alka Singh is Principal of Blue Bells Model School, Gurugram, where she also teaches Class XII Economics. She has worked in education for 32 years and chairs the Gurgaon Progressive Schools Council, the city’s Sahodaya schools network. At Blue Bells she has built programmes that take students beyond the classroom, including the Unicorn Cell for young entrepreneurs, the FUTURIX design fair and the Vitt Club for financial literacy. She is the author of source books in Economics and Business Studies and has contributed to CBSE and NCERT publications. She has spoken at the United Nations Headquarters in New York and for CBSE, the National Centre for School Leadership and The Economic Times Education Summit. Her honours include Principal of the Year 2025 at the National Education Conclave.",
      },
    ],
    photosHeading: "Photos to download",
    photos: [
      { src: "assets/alka-singh-portrait-download.jpg", label: "Portrait, outdoors" },
      { src: "assets/alka-singh-office.jpg", label: "Portrait, office" },
      { src: "assets/panel-discussion.jpg", label: "Speaking on a panel" },
    ],
  },

  /* Hidden while empty. Example item: { quote: "...", name: "...", role: "Parent" } */
  testimonials: { heading: "In their words", items: [] },

  contact: {
    heading: "Contact",
    intro: "For speaking invitations, press and professional collaboration, write to the school office and mark it for Alka Singh.",
    /* The school office address, as published on the school's website. */
    email: "bbms@bluebells.org",
    emailSubject: "For Ms. Alka Singh: speaking or collaboration enquiry",
    phone: "",
    officeHours: "",
    addressName: "Blue Bells Model School",
    address: ["Sector 4, Urban Estate", "Gurugram, Haryana"],
    linkedin: "https://www.linkedin.com/in/alka-singh-6b06a229/",
  },

  /* Optional visitor counts. Create a free account at goatcounter.com and put
     your site code here, e.g. "alkasingh". Empty means no counting. */
  analytics: { goatcounter: "" },
};
