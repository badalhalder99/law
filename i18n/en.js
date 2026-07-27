/* ===========================================================================
   i18n/en.js — every user-visible string on the site.

   Kept as a single dictionary rather than inlined into the views so copy can be
   reviewed and edited in one place. A missing key renders its own path, so a
   gap shows up instead of going blank.

   Nothing here describes structure. Ids, dates, figures and image paths live
   in data/.
   =========================================================================== */

export default {

  firm: {
    name: 'Meridian Legal',
    short: 'Meridian',
    descriptor: 'Avocats · Legal Consultants',
    tagline: 'Counsel for matters that cross borders.',
  },

  /* Languages the LAWYERS speak — used by the attorneys filter and by their
     profiles. These are not site languages: the site is English only. */
  langNames: { en: 'English', fr: 'Français', ar: 'العربية' },

  /* --- Navigation ------------------------------------------------------- */
  nav: {
    home: 'Home',
    practices: 'Practice areas',
    attorneys: 'Our lawyers',
    results: 'Results',
    insights: 'Insights',
    about: 'The firm',
    careers: 'Careers',
    offices: 'Offices',
    contact: 'Contact',
    consultation: 'Request a consultation',
    tools: 'Tools',
    caseCheck: 'Case evaluation',
    fees: 'How our fees work',
    limitation: 'Limitation checker',
    checklist: 'Document checklist',
  },

  /* --- Shared UI strings ------------------------------------------------ */
  common: {
    viewProfile: 'View profile',
    explore: 'Explore this practice',
    readMatter: 'Read the matter',
    readInsight: 'Read',
    viewRole: 'View this role',
    readTime: '{min} min read',
    showingCount: 'Showing {n} of {total}',
    allOf: 'All — {facet}',
    clearFilters: 'Clear filters',
    back: 'Back',
    close: 'Close',
    more: 'More',
    search: 'Search',
    menu: 'Menu',
    call: 'Call',
    email: 'Email',
    directions: 'Directions',
    openNow: 'Open now',
    closedNow: 'Closed',
  },

  /* --- Header ----------------------------------------------------------- */
  header: {
    cta: 'Request a consultation',
    callDesk: 'Dubai switchboard',
    urgent: '24-hour urgent line',
    searchLabel: 'Search the site',
  },

  /* --- Footer ----------------------------------------------------------- */
  footer: {
    blurb: 'A cross-border practice built around three desks: the Gulf, France and North Africa. We act for companies, funds, family offices and state entities on the work that does not stay in one jurisdiction.',
    offices: 'Offices',
    explore: 'Explore',
    firmCol: 'The firm',
    resources: 'Resources',
    legalCol: 'Legal',
    barAdmissions: 'Bar admissions',
    memberships: 'Memberships',
    newsletterTitle: 'Legal alerts',
    newsletterBody: 'Regulatory changes across the Gulf, France and Morocco. Roughly twice a month, no marketing.',
    newsletterEmail: 'Work email',
    newsletterCta: 'Subscribe',
    newsletterDone: 'Thank you — a confirmation email is on its way.',
    rights: '© {year} Meridian Legal. All rights reserved.',
    credits: 'Demonstration site. The firm, its people and every matter described here are fictional.',
    privacy: 'Privacy notice',
    terms: 'Terms of use',
    cookies: 'Cookie settings',
    accessibility: 'Accessibility',
  },

  /* --- Compliance. Rendered exclusively through disclaimer(key). -------- */
  legal: {
    advertising: {
      label: 'Attorney advertising.',
      body: 'This website is general information about Meridian Legal and may constitute advertising under the rules of some bars. It is not an offer to act and it is not legal advice.',
    },
    noRelationship: {
      label: 'No lawyer–client relationship.',
      body: 'Contacting us, or using a tool on this site, does not create a lawyer–client relationship. We can only act for you once a conflict check has cleared and an engagement letter is signed by both sides.',
    },
    pastResults: {
      label: 'Past results.',
      body: 'Every matter turns on its own facts and its own forum. The outcomes described here were reached for particular clients under particular law, and are neither a prediction nor a guarantee of the result in any other matter.',
    },
    confidentiality: {
      label: 'Please do not send confidential information.',
      body: 'Do not send confidential or time-sensitive material through this form. Until we confirm in writing that we can act, what you send us may not be privileged.',
    },
    notAdvice: {
      label: 'This is not legal advice.',
      body: 'This tool gives a general indication from the few facts you enter. Real limitation periods turn on matters it does not ask about — acknowledgement, disability, fraud, contractual notice provisions and the forum itself. Speak to a lawyer before relying on any date it produces.',
    },
    jurisdiction: {
      label: 'Admissions.',
      body: 'Meridian Legal is a practice of lawyers admitted before the DIFC Courts, the Dubai Legal Affairs Department, the Paris Bar, the Casablanca Bar and, as solicitors, in England and Wales. Not every lawyer is admitted in every jurisdiction where the firm works.',
    },
    conflictCheck: {
      label: 'Conflict check.',
      body: 'Before we can discuss your matter we run a conflict check against our current and former clients. It usually takes one working day, and we will tell you either way.',
    },
  },

  bars: {
    difc: 'DIFC Courts, Dubai',
    dubai: 'Dubai Legal Affairs Department',
    paris: 'Paris Bar',
    casa: 'Casablanca Bar',
    ew: 'England and Wales (solicitors)',
  },

  memberships: {
    iba: 'International Bar Association',
    icca: 'ICC International Court of Arbitration — panel',
    ciarb: 'Chartered Institute of Arbitrators',
    ibaEnergy: 'IBA Section on Energy and Natural Resources',
  },

  /* --- Offices ---------------------------------------------------------- */
  offices: {
    dubai: {
      city: 'Dubai',
      country: 'United Arab Emirates',
      label: 'Dubai — Gulf desk',
      address: 'Level 14, Gate Precinct Building 3, DIFC, Dubai',
      hoursNote: 'Monday to Friday, and Saturday mornings for Gulf clients.',
      transport: 'Financial Centre metro, five minutes on foot. Visitor parking on P2.',
      parking: 'Visitor parking on level P2 of Gate Precinct 3; bring your ticket to reception for validation.',
      accessibility: 'Step-free from the P2 lift lobby and from the metro link bridge. Accessible WC on level 14. Induction loop in the main boardroom.',
    },
    paris: {
      city: 'Paris',
      country: 'France',
      label: 'Paris — founding office',
      address: '18 rue de Marignan, 75008 Paris',
      hoursNote: 'Monday to Friday. Closed on French public holidays.',
      transport: 'Franklin D. Roosevelt (lines 1 and 9). Step-free entrance on rue de Marignan.',
      parking: 'No visitor parking on site. Public car park at 21 rue de Marignan, two minutes on foot.',
      accessibility: 'Step-free entrance on rue de Marignan and a lift to all floors. The 1911 staircase is not an accessible route; please ask reception for the lift.',
    },
    casablanca: {
      city: 'Casablanca',
      country: 'Morocco',
      label: 'Casablanca — North Africa desk',
      address: 'Tour Crystal 1, Casablanca Marina, Casablanca',
      hoursNote: 'Monday to Friday, with reduced hours during Ramadan.',
      transport: 'Casa-Port station, ten minutes on foot. Underground parking, level −2.',
      parking: 'Underground visitor parking on level −2, accessed from Boulevard des Almohades.',
      accessibility: 'Step-free throughout, including the atrium meeting rooms. Accessible WC on the ground floor and on our floor.',
    },
  },

  countries: { ae: 'United Arab Emirates', fr: 'France', ma: 'Morocco' },

  /* --- Facet labels shared by every filtered view ----------------------- */
  facets: {
    practice: 'Practice area',
    office: 'Office',
    seniority: 'Seniority',
    lang: 'Language spoken',
    sector: 'Sector',
    outcome: 'Outcome',
    type: 'Type',
    year: 'Year',
  },

  sectors: {
    corporate: 'Corporate and finance',
    disputes: 'Disputes',
    regulatory: 'Regulatory',
    private: 'Private client',
  },

  seniority: {
    partner: 'Partner',
    counsel: 'Counsel',
    senior: 'Senior associate',
    associate: 'Associate',
  },

  outcomeTypes: {
    award: 'Arbitral award',
    judgment: 'Judgment',
    settlement: 'Settlement',
    closing: 'Transaction closed',
    clearance: 'Regulatory clearance',
    dismissal: 'Claim dismissed',
  },

  insightTypes: {
    alert: 'Legal alert',
    briefing: 'Briefing',
    guide: 'Guide',
    comment: 'Comment',
  },

  jobTypes: {
    lateral: 'Lateral hire',
    associate: 'Associate',
    trainee: 'Trainee programme',
    business: 'Business services',
  },

  /* --- Forms ------------------------------------------------------------ */
  forms: {
    required: 'required',
    optional: 'optional',
    choose: 'Please choose…',
    submit: 'Send',
    sending: 'Sending…',
    errorSummary: 'Please correct {n} field(s) before sending.',
    errRequired: 'This field is required.',
    errEmail: 'Enter an email address in the form name@company.com.',
    errPhone: 'Enter a phone number, including the country code.',
    errShort: 'Please give us a little more detail — at least {min} characters.',
    errChoose: 'Please choose one of the options.',
    errChooseOne: 'Please choose at least one.',
    errAccept: 'Please confirm you have read this before continuing.',
    successTitle: 'Message received',
    successBody: 'A lawyer from the relevant desk will reply within one working day. If the matter is urgent, call the 24-hour line.',
  },


  /* --- Forums and seats, for the results pages. -------------------------- */
  jurisdictions: {
    difc: 'DIFC Courts, Dubai',
    dubai: 'Dubai Courts (onshore)',
    france: 'French commercial courts',
    morocco: 'Morocco — mediation and courts',
    icc: 'ICC arbitration',
    lcia: 'LCIA arbitration',
    eu: 'European Commission and French Competition Authority',
  },

  resultsIndex: {
    eyebrow: 'Results',
    title: 'Matters we are able to describe.',
    lead: 'A curated subset of the work, filtered by practice, outcome or office. Figures are the value of the transaction or the amount in dispute — never fees.',
    count: 'Showing {n} of {total} matters',
    listHeading: 'All matters',
    listHeading: 'All matters',
    statMatters: 'Matters closed since 2004',
    statValue: 'Value advised on (USD bn)',
    statArbitrations: 'Arbitrations run',
    statJurisdictions: 'Jurisdictions',
    helpEyebrow: 'Your matter is not on this list',
    helpTitle: 'Most of what we do never appears here.',
    helpLead: 'Confidentiality accounts for the majority of the practice. If none of these looks like your situation, that is normal — describe it to us instead.',
    peopleCta: 'Meet the people who ran these',
  },

  resultDetail: {
    situation: 'The situation',
    approach: 'What we did',
    outcome: 'The outcome',
    facts: 'Matter facts',
    outcomeType: 'Outcome',
    value: 'Value or amount in dispute',
    noValue: 'No monetary claim',
    jurisdiction: 'Forum',
    duration: 'Duration',
    months: '{n} months',
    concluded: 'Concluded',
    office: 'Lead office',
    practice: 'Practice',
    cta: 'Discuss a similar matter',
    processEyebrow: 'How a matter like this runs',
    processTitle: 'The sequence we followed.',
    processLead: 'The standard sequence for this sector. Every matter varies, but the order does not.',
    teamEyebrow: 'The team',
    teamTitle: 'Who ran it.',
    teamLead: 'The lead partner is listed first. The same people stayed on the matter from instruction to conclusion.',
    allTeam: 'All lawyers in this practice',
    relatedEyebrow: 'Related matters',
    relatedTitle: 'Others in the same practice.',
    allResults: 'All results',
  },

  gallery: {
    enlarge: 'Enlarge: {title}',
    prev: 'Previous',
    next: 'Next',
  },

  about: {
    eyebrow: 'The firm',
    title: 'Built for the work that does not stay in one place.',
    lead: 'Meridian Legal was founded in Paris in 2004 and has spent twenty-two years on matters that cross a border, a legal system, or both.',

    storyTitle: 'How the firm came about',
    story: [
      'Julien Delacroix started the firm in 2004 with two rooms off rue de Marignan and a practice built on construction arbitration. The clients were French contractors working in the Gulf and North Africa, and the recurring problem was not the law — it was that nobody held both ends of the matter at once. Advice came from Paris, the project was in Abu Dhabi, and the two were reconciled by the client.',
      'The Dubai office opened in 2009 for exactly that reason, and Casablanca followed in 2016 when the North African work outgrew being run from Paris. The firm has stayed deliberately mid-sized: sixty-eight lawyers, nineteen partners, three offices. Large enough to run a hearing or a closing without borrowing people, small enough that the partner you meet is the partner who drafts.',
      'What has not changed is the shape of the work. Roughly three quarters of current matters involve more than one legal system, and about half are conducted in more than one language. That is the practice, not a specialism within it.',
    ],

    factsTitle: 'The firm in figures',
    founded: 'Founded',
    lawyers: 'Lawyers',
    partners: 'Partners',
    officesLabel: 'Offices',
    languages: 'Working languages',

    timelineEyebrow: 'History',
    timelineTitle: 'Twenty-two years, in order.',
    timelineLead: 'The moments that changed what the firm could take on.',
    milestones: {
      founded:    { title: 'Founded in Paris', body: 'Julien Delacroix opens the practice with a construction and arbitration focus, acting for French contractors working in the Gulf.' },
      'first-icc': { title: 'First ICC arbitration as lead counsel', body: 'A pipeline dispute seated in Geneva, which established the practice that still accounts for the largest share of the firm\u2019s disputes work.' },
      dubai:      { title: 'Dubai office opens', body: 'Amira Haddad joins from London to open the Gulf desk, so that cross-border transactions are run from both ends rather than one.' },
      difc:       { title: 'Registered before the DIFC Courts', body: 'Registration adds a common law forum to the practice, alongside the civil law jurisdictions the firm already covered.' },
      ew:         { title: 'Admitted as solicitors in England and Wales', body: 'English law governs most of the region\u2019s finance and construction contracts; being admitted stops that work needing a third firm.' },
      casablanca: { title: 'Casablanca office opens', body: 'Youssef Benali and Fatima Cherkaoui open the North Africa desk, bringing infrastructure and private client work in-house.' },
      ranked:     { title: 'First directory rankings', body: 'Chambers and Legal 500 rank the arbitration and construction practices, which the firm treats as an independent read rather than a target.' },
      probono:    { title: 'Pro bono programme formalised', body: 'A committed share of chargeable capacity, tracked and reported like any other practice, replacing ad hoc requests.' },
      today:      { title: 'Where the firm is now', body: 'Sixty-eight lawyers across three offices, working in nine languages, with roughly three quarters of matters spanning more than one legal system.' },
    },

    valuesEyebrow: 'How we work',
    valuesTitle: 'Four things we hold to.',
    valuesLead: 'Not a values statement so much as the four commitments clients hold us to, and can check.',
    values: {
      plain:        { title: 'Advice you can act on', body: 'A written answer says what to do, what it costs and what the risk is, in the first paragraph. If a question has no clean answer we say that rather than surveying the possibilities.' },
      partnerLed:   { title: 'The partner drafts', body: 'Nineteen partners to sixty-eight lawyers. The person at the pitch runs the matter, and we name them before you engage us.' },
      oneTeam:      { title: 'One team, three systems', body: 'Civil law, common law and Sharia principles held by the same team, so nothing is lost in a handover between offices.' },
      noSurprises:  { title: 'No surprises on the bill', body: 'A written estimate before work starts and a monthly report against it. Where a phase cannot be scoped, we cap it by agreement rather than leaving it open.' },
    },

    workingTitle: 'What working with us actually looks like',
    working: [
      'A first conversation is free and has no obligation attached. We use it to work out whether the matter is one we should take, and whether we are the right firm for it. Where we are not, we say so and point you elsewhere; that happens often enough to be worth stating.',
      'If we take it on, a conflict check runs first — usually one working day — and then an engagement letter setting out scope, the named team, the fee basis and the estimate. Nothing substantive starts before that is signed by both sides.',
      'From there you get a single point of contact, a written update against the estimate every month, and the same people at the end of the matter as at the beginning.',
    ],

    engagementTitle: 'Before we can act',
    engagement: [
      'A conflict check against current and former clients',
      'An engagement letter signed by both sides',
      'Scope, named team and fee basis agreed in writing',
      'Identity and source of funds checks where the rules require them',
    ],
    engagementNote: 'Until the engagement letter is signed we cannot act, and what you send us may not be privileged.',

    probonoEyebrow: 'Pro bono',
    probonoTitle: 'Work we do for nothing.',
    probonoLead: 'Tracked and reported like any other practice, because a programme that is not measured is a press release.',
    probono: [
      'The programme commits a defined share of chargeable capacity rather than whatever is left over. In practice that means migrant workers’ wage claims in the Gulf, asylum and family reunification files in France, and governance advice for two Moroccan education charities.',
      'Pro bono matters are staffed and supervised like paying work, and count towards associates’ development records. A matter taken on pro bono is not a training exercise for the client on the other side of it.',
    ],
    probonoHours: 'Pro bono hours, last full year',
    probonoShare: 'Of chargeable capacity committed',

    deiEyebrow: 'Composition',
    deiTitle: 'Who works here.',
    dei: [
      'The firm recruits in three legal systems and four languages, which has produced a partnership that does not look like a single jurisdiction’s pipeline. Forty-two per cent of partners are women, and the twelve-lawyer senior group between them hold qualifications from six countries.',
      'We publish these figures because the alternative — a statement of commitment without numbers — tells a candidate nothing. Where the numbers are not good enough yet, most obviously in the Casablanca associate intake, they are the numbers we are working on.',
    ],
    deiWomenPartners: 'Of partners are women',
    deiNationalities: 'Nationalities across the firm',

    accredEyebrow: 'Accreditation',
    accredTitle: 'Where we are admitted, and what we belong to.',
    accredLead: 'Admissions determine what we can do and where. Memberships are how the practice stays current.',

    galleryEyebrow: 'The offices',
    galleryTitle: 'Where the work happens.',
    galleryLead: 'Three offices on one working week. Select a frame to enlarge it.',
    gallery: {
      'dubai-reception': { title: 'Reception colonnade', caption: 'The Gate Precinct entrance, DIFC. Visitor reception is on level 14; conference rooms open off the same floor.' },
      'dubai-boardroom': { title: 'Main boardroom', caption: 'Seats fourteen, with video links to Paris and Casablanca used for most internal matter reviews.' },
      'paris-library':   { title: 'The library', caption: 'The original room from 2004, kept as a working library and the room where hearings are prepared.' },
      'paris-facade':    { title: 'Rue de Marignan', caption: 'Step-free entrance on rue de Marignan; the building dates from 1911 and is shared with two other practices.' },
      'casa-atrium':     { title: 'Marina atrium', caption: 'Tour Crystal 1, Casablanca Marina. The atrium is the informal meeting space for the North Africa desk.' },
      'casa-meeting':    { title: 'Client meeting room', caption: 'One of four, all with interpretation facilities for Arabic, French and English.' },
    },
    officesCta: 'Addresses, hours and directions',

    ctaEyebrow: 'Next step',
    ctaTitle: 'Come and test the claim.',
    ctaLead: 'A first conversation costs nothing and commits you to nothing. If we are not right for the matter, we will tell you who is.',
    careersCta: 'Work here',
  },


  share: {
    label: 'Share',
    copy: 'Copy link',
    copied: 'Link copied',
    copyFailed: 'Press Ctrl+C to copy',
    email: 'Email',
    linkedin: 'LinkedIn',
  },

  insightsIndex: {
    eyebrow: 'Insights',
    title: 'Short notes on things that change.',
    lead: 'Legal alerts when something moves, briefings when it needs explaining, and the occasional guide written for the people who have to apply it. Filter by type or practice.',
    count: 'Showing {n} of {total} pieces',
    listHeading: 'All insights and alerts',
    allCta: 'All insights and alerts',
    consent: 'I would like to receive legal alerts by email, and understand I can unsubscribe at any time.',
    signupEyebrow: 'Legal alerts',
    signupTitle: 'Get the alerts, not the marketing.',
    signupLead: 'Regulatory changes across the Gulf, France and Morocco. Roughly twice a month, written short, and nothing else — we do not send event invitations or firm news to this list.',
    contactCta: 'Or ask us something directly',
    successTitle: 'You are on the list.',
    successBody: 'A confirmation email is on its way. Alerts arrive roughly twice a month, and every one has an unsubscribe link at the top rather than buried at the bottom.',
  },

  insightDetail: {
    alertLabel: 'Time-sensitive.',
    alertBody: 'This alert reflects the position as at {date}. The law in this area moves; check the current position before relying on it.',
    takeaways: 'What to do about it',
    authorEyebrow: 'Written by',
    relatedEyebrow: 'Related reading',
    relatedTitle: 'More on this and nearby.',
  },

  careersIndex: {
    eyebrow: 'Careers',
    title: 'Sixty-eight lawyers, and room for the right ones.',
    lead: 'We recruit for a practice that crosses borders, which means we care more about whether you can hold two legal systems in your head than about which one you trained in.',
    count: 'Showing {n} of {total} open roles',
    emptyTitle: 'No open roles match those filters',
    emptyBody: 'Clear the filters to see everything currently open, or write to us — we read speculative applications and keep them for six months.',
    statLawyers: 'Lawyers',
    statOffices: 'Offices',
    statNationalities: 'Nationalities',
    statLanguages: 'Working languages',
    rolesEyebrow: 'Open roles',
    rolesTitle: 'What we are recruiting for now.',
    rolesLead: 'Every role names the office, the practice and the experience band. Closed roles are removed rather than left up.',
    rolesCta: 'See open roles',
    lifeEyebrow: 'Life here',
    lifeTitle: 'What the job is actually like.',
    lifeLead: 'Four things people ask about at second interview, answered before you get there.',
    applyEyebrow: 'Speculative applications',
    applyTitle: 'Nothing here fits, but you think you do.',
    applyLead: 'Write to us with a note about the work you want to be doing in three years. We read these, we keep them for six months, and we come back to them when a role opens.',
    contactCta: 'Contact the firm',
  },

  careerDetail: {
    about: 'About the role',
    responsibilities: 'What you would do',
    requirements: 'What we are looking for',
    details: 'Role details',
    type: 'Type',
    office: 'Office',
    practiceLabel: 'Practice',
    businessServices: 'Business services',
    experience: 'Experience',
    years: '{years} years',
    posted: 'Posted',
    closes: 'Closes',
    closingSoon: 'Closing soon',
    closed: 'This role has closed. Speculative applications are still read.',
    questions: 'Questions about the role? Speak to',
    applyEyebrow: 'Apply',
    applyTitle: 'Tell us why this role.',
    applyLead: 'No cover letter of the traditional kind. Three or four honest paragraphs about the work you want to do are worth more, and are what we actually read.',
    aboutYou: 'About you',
    aboutRole: 'About your application',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    phoneHint: 'Include the country code. Optional.',
    location: 'Where you are based',
    statement: 'Why this role, and why here',
    statementHint: 'Three or four paragraphs. What you want to be doing, and what you have actually done.',
    source: 'How did you hear about us?',
    sourceSite: 'This website',
    sourceReferral: 'Someone at the firm',
    sourceDirectory: 'A directory or ranking',
    sourceEvent: 'An event or conference',
    confirm: 'I understand this form is not confidential and that sending it does not create any relationship with the firm.',
    cvNote: 'This is a demonstration site and nothing is transmitted. On the live site a CV upload appears here; for now, email it if you would like to.',
    submit: 'Send application',
    successTitle: 'Application received.',
    successBody: 'We read every application ourselves and reply within ten working days, either way. If we want to take it further you will hear from the partner who would supervise you, not from a recruiter.',
    emailInstead: 'Email us instead',
    otherEyebrow: 'Other roles',
    otherTitle: 'Also open at the moment.',
    allRoles: 'All open roles',
  },

  careers: {
    'arb-senior': {
      title: 'Senior Associate — International Arbitration',
      line: 'Five to eight years’ post-qualification experience, running ICC and DIFC-LCIA matters from the Dubai office.',
      about: [
        'We are looking for a senior associate to take substantive responsibility on arbitrations from the notice of dispute through to enforcement, working directly with the partners who lead them.',
        'The work is document-heavy and largely construction, energy and shareholder disputes. You would be building chronologies, instructing experts, drafting submissions and taking a role at hearings — not managing a review team from a distance.',
      ],
      responsibilities: [
        'Draft pleadings, submissions and witness statements with partner supervision only where it adds something',
        'Build and own the case chronology and the document strategy',
        'Instruct and manage delay, quantum and technical experts',
        'Take a speaking role at procedural hearings and second-chair the main hearing',
        'Supervise one or two associates and give them real work',
      ],
      requirements: [
        'Five to eight years’ post-qualification experience in international arbitration',
        'Admitted in a common law or civil law jurisdiction; DIFC registration supported if you do not have it',
        'Demonstrable hearing experience, not only written phases',
        'English essential; French or Arabic a material advantage',
      ],
    },
    'corp-associate': {
      title: 'Associate — Corporate and M&A',
      line: 'Two to four years’ experience on cross-border transactions between the Gulf and francophone Africa.',
      about: [
        'An associate role on the transactional side of the Dubai office, working on acquisitions, joint ventures and group reorganisations where more than one legal system applies.',
        'You would run workstreams rather than tasks: a diligence exercise, a set of ancillary documents, or the conditions to completion, with the partner on the matter available rather than interposed.',
      ],
      responsibilities: [
        'Run diligence workstreams and report by exception',
        'Draft and negotiate ancillary documents and the disclosure letter',
        'Manage conditions to completion and the closing mechanics',
        'Coordinate local counsel in jurisdictions where we are not admitted',
      ],
      requirements: [
        'Two to four years in corporate or M&A at a firm with cross-border work',
        'Comfortable being the person who owns a workstream end to end',
        'English essential; French strongly preferred for the Africa desk',
      ],
    },
    'construction-counsel': {
      title: 'Counsel — Construction and Projects',
      line: 'Eight years or more, leading delay and disruption claims on North African infrastructure from Casablanca.',
      about: [
        'A counsel role with genuine autonomy over matters and a route to partnership that is neither promised nor closed off.',
        'The practice is FIDIC-based claims and PPP disputes on transport, water and power projects. You would lead matters, with the partner group as a resource rather than a layer.',
      ],
      responsibilities: [
        'Lead claims from assessment through adjudication or arbitration',
        'Own the client relationship on your matters',
        'Direct programme and quantum analysis',
        'Contribute to business development on the North Africa desk',
      ],
      requirements: [
        'Eight or more years in construction disputes, ideally with project-side experience',
        'Admitted in Morocco or admissible; we support the process',
        'French essential; Arabic strongly preferred; working English',
      ],
    },
    'employment-associate': {
      title: 'Associate — Employment',
      line: 'One to three years, on collective consultation and senior exits under Moroccan and DIFC law.',
      about: [
        'An early-career role with unusually direct client contact, because employment matters are decided in the process rather than in a final hearing.',
        'You would work across two labour law systems, which is a fast way to learn what is a principle and what is a local rule.',
      ],
      responsibilities: [
        'Advise on day-to-day management questions with supervision',
        'Prepare consultation documentation and keep the process record',
        'Draft settlement agreements and exit documentation',
        'Research comparative points across our three jurisdictions',
      ],
      requirements: [
        'One to three years in employment law, or a strong trainee record in it',
        'Admitted in Morocco, or eligible',
        'French and Arabic; working English',
      ],
    },
    'tax-senior': {
      title: 'Senior Associate — Tax',
      line: 'Four to seven years on structuring and audit defence between France and the Gulf, based in Paris.',
      about: [
        'A senior associate role in a practice whose work has changed shape since UAE corporate tax came in, and is still changing.',
        'The mix is structuring opinions, transfer pricing documentation and audit defence, with a steady stream of substance questions from groups operating across both regions.',
      ],
      responsibilities: [
        'Prepare structuring opinions and transfer pricing documentation',
        'Lead audit defence correspondence and meetings',
        'Model permanent establishment and substance exposure',
        'Work with the corporate team on transaction tax',
      ],
      requirements: [
        'Four to seven years in tax at a law firm or a Big Four legal practice',
        'Admitted in France, or eligible',
        'French and English; Arabic useful but not expected',
      ],
    },
    'trainee-paris': {
      title: 'Élève-avocat programme — Paris',
      line: 'Two placements across eighteen months, with a qualification offer decided on the work rather than on an assessment day.',
      about: [
        'Our Paris programme takes four élèves-avocats a year. You do two placements of nine months, chosen with you rather than assigned, and you work on live matters from the first week.',
        'We do not run a marketing programme dressed as a training contract. Trainees draft, attend hearings and closings, and are given work that is checked rather than work that is invented.',
      ],
      responsibilities: [
        'Draft first versions of real documents, with a supervisor who edits and explains',
        'Attend hearings, closings and client meetings on your matters',
        'Own a research question end to end and present the answer',
        'Take part in the pro bono programme from the first placement',
      ],
      requirements: [
        'CAPA in progress or complete',
        'French and English; a third language is an advantage, not a requirement',
        'Evidence that you finish things',
      ],
    },
    'trainee-dubai': {
      title: 'Trainee programme — Dubai',
      line: 'Two placements across two years, with rotation between a transactional and a disputes seat.',
      about: [
        'The Dubai programme takes three trainees a year, with one transactional and one disputes seat so nobody qualifies without having seen both.',
        'The Gulf desk is where most of the firm’s cross-border work is coordinated, so a trainee here sees matters that are also running in Paris or Casablanca.',
      ],
      responsibilities: [
        'Support a live matter as part of the core team, not as an observer',
        'Build chronologies and document sets on disputes seats',
        'Run diligence workstreams under supervision on transactional seats',
        'Complete the DIFC registration process during the programme',
      ],
      requirements: [
        'A law degree and, ideally, a route to admission in a common law jurisdiction',
        'English essential; Arabic a strong advantage',
        'Willingness to be in the office while you are learning',
      ],
    },
    'knowledge-manager': {
      title: 'Knowledge Manager — Business Services',
      line: 'Three years or more, building the precedent and know-how system across three offices.',
      about: [
        'A business services role with real influence: the firm runs on precedents, and at our size the difference between a good system and no system is measured in partner hours.',
        'You would own the precedent library, the know-how capture process after matters close, and the internal briefing that keeps three offices current on each other’s law.',
      ],
      responsibilities: [
        'Own and curate the precedent library across all practices',
        'Run post-matter know-how capture and make it stick',
        'Produce internal briefings on legal developments in three jurisdictions',
        'Support the legal alerts programme with research and checking',
      ],
      requirements: [
        'Three or more years in legal knowledge management, or a PSL background',
        'Comfortable pushing lawyers for input they have not prioritised',
        'English essential; French or Arabic useful',
      ],
    },

    life: {
      training:    { title: 'Training that is work', body: 'You learn by drafting things that are used, edited by someone who explains the edit. There is a formal programme, but it supports the work rather than substituting for it.' },
      secondments: { title: 'Time in another office', body: 'Most lawyers spend a period in one of the other two offices. It is the fastest way to understand why the same question gets a different answer in Casablanca and in the DIFC.' },
      hours:       { title: 'Hours, honestly', body: 'A closing week or a hearing month is hard, and we do not pretend otherwise. Between them the expectation is a full week, not a performance of one. There is no billable target that only works if you never leave.' },
      mentoring:   { title: 'One supervisor, named', body: 'Every lawyer below partner has a named supervisor responsible for their development, and a second partner they can talk to who is not that person.' },
    },

    grad: {
      eyebrow: 'Graduates and trainees',
      title: 'Two programmes, three offices.',
      lead: 'A trainee here works on live matters from the first week. We take small numbers because supervision is the whole point.',
      body: [
        'We recruit four élèves-avocats a year in Paris and three trainees a year in Dubai. Casablanca takes one or two, recruited alongside the Paris intake. The numbers are small on purpose: a programme is only as good as the supervision behind it, and supervision does not scale by adding trainees.',
        'Both programmes rotate you through two seats, chosen in conversation rather than allocated, with one transactional and one disputes seat as a minimum. You are part of the core team on your matters, which means your drafts are edited rather than rewritten and you attend the hearing or the closing you worked on.',
        'Qualification is decided on the work you have done across the two seats, discussed with your supervisors, and not on an assessment day at the end. We tell you where you stand at the midpoint of each seat rather than saving it up.',
      ],
      datesTitle: 'Key dates for the 2027 intake',
      dates: [
        'Applications open — 1 September 2026',
        'Applications close — 31 October 2026',
        'Written exercise — November 2026',
        'Interviews — January 2027',
        'Offers — February 2027',
        'Programme starts — September 2027',
      ],
      datesNote: 'Dates for the Dubai and Casablanca intakes follow the same sequence, two weeks later.',
      steps: {
        apply:     { title: 'Apply', body: 'A form, a CV and three or four paragraphs on the work you want to do. No cover letter of the traditional kind, and no competency essay.' },
        test:      { title: 'Written exercise', body: 'A real problem, taken from a closed matter and stripped of anything confidential. Two hours, done at home, no research trick.' },
        interview: { title: 'Two interviews', body: 'One with a partner and a senior associate about the exercise and your reasons; one with two lawyers at the level above the one you are joining, without a partner in the room.' },
        offer:     { title: 'Offer', body: 'A decision within two weeks of the second interview, with reasons either way. If we say no, you will be told why in enough detail to be useful.' },
        start:     { title: 'Start', body: 'A first seat agreed before you arrive, a named supervisor, and a live matter in the first week.' },
      },
      cta: 'See the Paris programme',
    },
  },


  days: {
    sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday',
    thu: 'Thursday', fri: 'Friday', sat: 'Saturday',
  },

  officesPage: {
    eyebrow: 'Offices',
    title: 'Three offices, one working week.',
    lead: 'Dubai opens as Casablanca is starting and closes after Paris has begun. Addresses, hours, and how to actually get in.',
    dayRange: '{from} to {to}',
    hours: 'Opening hours',
    contact: 'Contact this office',
    gettingHere: 'Getting here',
    since: 'Open since',
    bars: 'Admissions here',
    directions: 'Open in maps',
    statOffices: 'Offices',
    statJurisdictions: 'Jurisdictions advised on',
    statLanguages: 'Working languages',
    statLawyers: 'Lawyers',
    urgentEyebrow: 'Out of hours',
    urgentTitle: 'Something that cannot wait until Monday.',
    urgentLead: 'The 24-hour line reaches a duty partner, not an answering service. Use it for freezing orders, arrests of vessels, dawn raids, and anything with a deadline inside 48 hours.',
    contactCta: 'Send an enquiry instead',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Tell us what you are dealing with.',
    lead: 'A general enquiry reaches the relevant desk within one working day. If it is urgent, call — a form is slower than a phone.',
    you: 'About you',
    enquiry: 'Your enquiry',
    name: 'Full name',
    organisation: 'Organisation',
    email: 'Email',
    phone: 'Phone',
    phoneHint: 'Include the country code. Optional, but faster if it is urgent.',
    office: 'Which office',
    subject: 'What is it about',
    message: 'Your enquiry',
    messageHint: 'Enough for us to route it and to run a conflict check. Please leave out anything genuinely confidential until we have confirmed we can act.',
    confirm: 'I have read the notices above and understand that sending this form does not create a lawyer–client relationship.',
    submit: 'Send enquiry',
    consultCta: 'Or use the consultation form',
    successTitle: 'Enquiry received.',
    successBody: 'A lawyer from the relevant desk will reply within one working day. If it turns out we cannot act — a conflict, or the wrong jurisdiction — we will tell you that quickly rather than slowly.',
    fastest: 'The fastest route',
    fastestNote: 'For anything with a deadline inside 48 hours, call rather than write. The 24-hour line reaches a duty partner.',
    general: 'General enquiries',
    press: 'Press',
    graduates: 'Graduate recruitment',
    directEyebrow: 'Direct lines',
    directTitle: 'Or go straight to an office.',
    directLead: 'Each office answers its own phone during its own working hours.',
    officeDetail: 'Address, hours and access',
  },

  matterTypes: {
    transaction: { label: 'A transaction', note: 'An acquisition, a joint venture, a sale or a reorganisation.' },
    financing:   { label: 'A financing', note: 'Lending, project or trade finance, or a security package.' },
    dispute:     { label: 'A dispute in court', note: 'A claim brought or threatened before a court.' },
    arbitration: { label: 'An arbitration', note: 'An arbitration clause, a notice of dispute, or an award to enforce.' },
    project:     { label: 'A project or construction issue', note: 'Delay, disruption, defects or a concession dispute.' },
    employment:  { label: 'An employment matter', note: 'A restructuring, a senior exit, or a collective process.' },
    regulator:   { label: 'A regulator or filing', note: 'Merger control, foreign investment screening, or an investigation.' },
    succession:  { label: 'Family or succession', note: 'A family holding structure, a will, or an estate.' },
    unsure:      { label: 'I am not sure', note: 'Describe it in your own words and we will route it.' },
  },

  urgencies: {
    immediate: { label: 'Days', note: 'There is a deadline, a hearing, or something already moving.' },
    weeks:     { label: 'Weeks', note: 'It needs dealing with, but not tonight.' },
    planning:  { label: 'Planning ahead', note: 'Nothing has happened yet and we would like it to stay that way.' },
  },

  jurisdictionNames: {
    ae:    { label: 'United Arab Emirates' },
    fr:    { label: 'France' },
    ma:    { label: 'Morocco' },
    gcc:   { label: 'Elsewhere in the Gulf' },
    other: { label: 'Somewhere else' },
  },

  consult: {
    eyebrow: 'Request a consultation',
    title: 'Six short steps, then we call you.',
    lead: 'A first conversation is free and without obligation. This form takes about four minutes and lets us run a conflict check before we speak, which is what makes the first call useful rather than procedural.',
    stepLabel: 'Step {n} of {total}',
    stepAnnounce: 'Step {n} of {total}: {title}',
    steps: {
      matter: {
        title: 'What is it about?',
        lead: 'Pick the closest description. If none of them fits, choose the last one — it is a real option, not a fallback.',
      },
      urgency: {
        title: 'How soon?',
        lead: 'This decides who reads it first, so please be honest rather than polite.',
      },
      jurisdiction: {
        title: 'Which countries are involved?',
        lead: 'Tick every one that is relevant. More than one is normal here, and it is usually the whole reason people call us.',
      },
      details: {
        title: 'How do we reach you?',
        lead: 'And a short account of what has happened. Enough to route it and to run the conflict check — no more than that for now.',
      },
      conflict: {
        title: 'Conflict check',
        lead: 'The one step we cannot skip. We check the other side against our current and former clients before anyone gives you advice.',
      },
      confirm: {
        title: 'Check and send',
        lead: 'Nothing has been sent yet. Read it back, change anything that is wrong, then send.',
      },
    },
    saveNote: 'Your answers are kept in this browser as you go, so you can leave and come back. Nothing is sent until you press send on the last step.',
    discard: 'Discard saved answers',
    back: 'Back',
    next: 'Continue',
    submit: 'Send request',
    edit: 'Change',
    otherLabel: 'Any other country involved',
    otherHint: 'Optional. Only if it is not in the list above.',
    summaryLabel: 'What has happened, briefly',
    summaryHint: 'Enough for a conflict check and to route it to the right desk. Leave out anything genuinely confidential for now.',
    counterpartyLabel: 'Who is on the other side',
    counterpartyHint: 'The other party, and their group if you know it. We need this to run the conflict check — it is the one question we cannot skip.',
    conflictConfirm: 'I understand that no lawyer–client relationship exists until a conflict check has cleared and an engagement letter is signed, and that sending this request does not make Meridian Legal my lawyers.',
    routedTo: 'On these answers this would go to the {practice} team.',
    reviewMatter: 'Matter type',
    reviewUrgency: 'Timescale',
    reviewJurisdiction: 'Jurisdictions',
    reviewName: 'Name',
    reviewOrganisation: 'Organisation',
    reviewEmail: 'Email',
    reviewPhone: 'Phone',
    reviewSummary: 'Summary',
    reviewCounterparty: 'Other side',
    successTitle: 'Request received.',
    successBody: 'We will run the conflict check first — usually one working day — and then a lawyer from the relevant desk will call you. If the check does not clear we will tell you that instead, and we will not keep your details.',
    altEyebrow: 'Rather not fill in a form',
    altTitle: 'Then call, and skip all of this.',
    altLead: 'The 24-hour line reaches a duty partner. Nothing on this page is faster than that.',
    contactCta: 'Send a plain enquiry',
  },


  search: {
    label: 'Search the site',
    placeholder: 'Practices, people, matters, insights…',
    hint: 'Type at least two characters. Press / from anywhere to search.',
    results: 'Search results',
    count: '{n} results',
    kinds: {
      practice: 'Practice',
      attorney: 'Lawyer',
      insight: 'Insight',
      result: 'Matter',
      office: 'Office',
      job: 'Role',
    },
  },

  quiz: {
    eyebrow: 'Case evaluation',
    title: 'Four questions, then the right team.',
    lead: 'Practice areas are how firms organise themselves, not how problems arrive. Answer these and we will tell you which of our teams handles what you are describing.',
    progress: '{n} of {total} answered',
    reset: 'Start again',
    resultTitle: 'Where this would go',
    resultEmpty: 'Answer the four questions and the likely team appears here.',
    resultLead: 'On these answers, this is most likely one for:',
    alsoTitle: 'Could also involve',
    resultCaveat: 'This routes an enquiry; it does not assess a case. Nobody has looked at your facts, and a five-minute conversation will beat it every time.',
    consultCta: 'Request a consultation',
    checklistCta: 'Get the document checklist',
    altEyebrow: 'Rather just ask',
    altTitle: 'Or skip the questions entirely.',
    altLead: 'A first conversation is free, and a person is better at this than a form. If there is a deadline, use the 24-hour line instead.',
    limitationCta: 'Check a limitation period',
    q: {
      situation: {
        title: 'What has actually happened?',
        options: {
          deal: 'We are buying, selling or restructuring something',
          money: 'We are borrowing, lending or raising money',
          claim: 'Someone is claiming against us, or we against them',
          project: 'A project is late, defective or in dispute',
          people: 'Something involving employees or a senior departure',
          authority: 'A regulator, tax authority or investigator has been in touch',
          family: 'A family, an estate or a succession question',
          brand: 'Our brand, designs or data are being misused',
        },
      },
      stage: {
        title: 'How far along is it?',
        options: {
          idea: 'Still an idea — we are planning',
          talking: 'In negotiation',
          signed: 'Signed, and now being performed',
          wrong: 'Something has gone wrong but nothing formal yet',
          formal: 'Formal proceedings have started',
        },
      },
      clock: {
        title: 'Is there a clock running?',
        options: {
          deadline: 'Yes — there is a deadline or a hearing',
          soon: 'Sort of — weeks rather than days',
          none: 'No, we are planning ahead',
        },
      },
      where: {
        title: 'Where is it happening?',
        options: {
          gulf: 'The Gulf',
          france: 'France',
          nafrica: 'Morocco or North Africa',
          several: 'More than one of these',
        },
      },
    },
  },

  feesTool: {
    eyebrow: 'Fees',
    title: 'How our fees work, and roughly what things cost.',
    lead: 'Four bases, used for different kinds of work. The estimator below gives an indicative range — it is the shape of a quote, not a quote.',
    basesEyebrow: 'The four bases',
    basesTitle: 'Which one applies, and why.',
    basesLead: 'Most matters use one basis for the scoped parts and another for the parts that genuinely cannot be scoped in advance.',
    bases: {
      hourly: {
        q: 'Hourly — when the work cannot be scoped in advance',
        a: 'Time at agreed rates, against a written estimate for each phase and a monthly report against it. Used where the length of the work is decided by someone other than us: a court timetable, a regulator, or the other side. We cap phases by agreement so an open-ended basis does not become an open-ended bill.',
      },
      fixed: {
        q: 'Fixed fee — when the scope is genuinely known',
        a: 'One price for a defined scope, quoted before work starts. It sits above the midpoint of the equivalent hourly range because we carry the scope risk, and that is the trade: you get certainty, we take the variance. If the scope changes we tell you before doing the extra work, not afterwards.',
      },
      contingency: {
        q: 'Contingency — a share of what is recovered',
        a: 'A percentage of the recovery, with nothing payable if there is none. Available only where the jurisdiction permits it, which in our three is France but not the UAE or Morocco. Disbursements — court fees, experts, translation — are still payable either way, and we say what they are likely to be at the outset.',
      },
      retainer: {
        q: 'Retainer — for continuing availability',
        a: 'A monthly sum covering day-to-day questions and a defined volume of routine work. Suits an in-house team that wants a first call rather than a procurement exercise. Substantial pieces of work are scoped and priced separately, so a retainer never becomes a way of billing a project by instalments.',
      },
    },
    estimatorEyebrow: 'Estimator',
    estimatorTitle: 'An indicative range.',
    estimatorLead: 'Pick the closest description. The figures are broad on purpose: anyone who quotes a precise number for a matter they have not scoped is guessing with more confidence than we are willing to.',
    matter: 'What kind of matter',
    jurisdiction: 'Main jurisdiction',
    band: 'How complex',
    basis: 'Fee basis',
    /* The select needs the explanation; the result badge needs a word. */
    bands: {
      simple: 'Straightforward — one jurisdiction, defined scope',
      standard: 'Standard — some complexity or a second jurisdiction',
      complex: 'Complex — multi-jurisdiction, contested, or novel',
    },
    bandsShort: {
      simple: 'Straightforward',
      standard: 'Standard',
      complex: 'Complex',
    },
    recovery: 'Amount you are seeking to recover',
    recoveryHint: 'In USD. Only used for a contingency calculation.',
    resultTitle: 'Indicative range',
    totalFees: 'Total fees, excluding disbursements',
    perMonth: 'Per month',
    ofRecovery: 'Of the amount recovered',
    onRecovery: 'On that recovery, roughly {from} to {to}.',
    contingencyFloor: 'Disbursements are payable regardless, typically from {floor}.',
    derivedFrom: 'Based on {from}–{to} hours at a blended {rate} per hour.',
    contingencyBlocked: 'Contingency fees are not permitted for this kind of work in {country}.',
    contingencyAlt: 'A fixed fee per phase, or an hourly rate with an agreed cap, is the usual alternative. We will tell you which applies before you commit to anything.',
    caveat: 'Indicative only, and not an offer. Real figures come from a scoping conversation and appear in an engagement letter before any work starts.',
    quoteCta: 'Get an actual quote',
    nextEyebrow: 'Next',
    nextTitle: 'A real number needs a real conversation.',
    nextLead: 'Fifteen minutes on the phone produces a better estimate than any calculator, and costs you nothing.',
    checklistCta: 'Prepare the documents first',
  },

  limitation: {
    eyebrow: 'Limitation checker',
    title: 'How long you have left, approximately.',
    lead: 'Limitation periods end claims that would otherwise have succeeded. This gives an indication from two facts — read the notice first, because there are more than two facts that matter.',
    gateTitle: 'Read this before using the tool',
    gatePoints: {
      accrual: 'The clock usually starts when the cause of action accrued, which is often not the date something happened.',
      facts: 'Acknowledgement of a debt, incapacity, fraud and concealment can all suspend or restart it.',
      forum: 'Contractual notice provisions can impose a much shorter deadline than the law does.',
      advice: 'A wrong answer here is not recoverable. Treat the output as a prompt to call, not as a date to rely on.',
    },
    gateAccept: 'I understand this is not legal advice, that the result is an indication only, and that I should speak to a lawyer before relying on any date it produces.',
    formTitle: 'Two facts',
    matter: 'Kind of claim',
    jurisdiction: 'Governing law',
    from: 'Date it arose',
    fromHint: 'When the cause of action accrued, as best you know. Not necessarily the date of the event.',
    matters: {
      contract: 'Breach of contract',
      tort: 'Negligence or other tort',
      employment: 'Employment claim',
      construction: 'Construction defect',
      company: 'Shareholder or company claim',
      tax: 'Tax assessment or reassessment',
      award: 'Enforcement of an arbitral award',
    },
    notes: {
      contract: 'Contractual notice provisions frequently impose a far shorter deadline than the statutory period, and missing one can end a claim that is otherwise well within time.',
      tort: 'The period often runs from the date the damage was discovered, or reasonably should have been, rather than the date of the act.',
      employment: 'Employment limitation periods are short and strictly applied. If you are near one, treat it as urgent rather than approximate.',
      construction: 'Decennial and equivalent liability regimes run from acceptance or handover, not from when the defect appeared.',
      company: 'Time may run from the date the claimant knew of the breach, which in a shareholder dispute is frequently contested.',
      tax: 'Assessment windows can be extended where there has been an omission or a misstatement, sometimes substantially.',
      award: 'Enforcement periods and the grounds for resisting enforcement differ by jurisdiction and by treaty, and the two are often confused.',
    },
    resultTitle: 'Indication',
    resultEmpty: 'Choose a claim type, a governing law and a date.',
    status: {
      expired: 'On these facts, the period appears to have expired',
      urgent: 'Urgent — under three months remaining',
      soon: 'Within a year',
      ok: 'Time appears to remain',
    },
    remaining: '{days} days remaining',
    expiredBy: 'Expired {days} days ago',
    /* Separate keys rather than one string with a count: "About 0 years and
       3 months" and "1 years" both read as a bug to a client. */
    approxBoth: 'About {years} years and {months} months.',
    approxYear: 'About one year.',
    approxYears: 'About {years} years.',
    approxMonth: 'About one month.',
    approxMonths: 'About {months} months.',
    periodLabel: 'Period applied',
    periodYear: 'One year',
    periodYears: '{n} years',
    deadlineLabel: 'Indicative deadline',
    jurisdictionLabel: 'Governing law',
    futureDate: 'That date is in the future. Check the date you entered.',
    caveat: 'An indication from two facts. Real limitation analysis needs the documents and the chronology, and this tool has seen neither.',
    consultCta: 'Have someone check it properly',
    urgentCta: 'Speak to someone today',
    urgentEyebrow: 'If it is close',
    urgentTitle: 'A deadline is the one thing worth interrupting us for.',
    urgentLead: 'If the tool says months rather than years, call rather than write. The 24-hour line reaches a duty partner and a protective step can often be taken quickly.',
  },

  checklist: {
    eyebrow: 'Document checklist',
    navLabel: 'Document checklist',
    title: 'What to bring, by matter type.',
    lead: 'A first meeting goes much further when the documents are already to hand. Pick the matter type, tick what you have, print the rest.',
    matter: 'Matter type',
    print: 'Print this list',
    tickAll: 'Clear all ticks',
    count: '{n} of {total} gathered',
    printTitle: 'Document checklist — {matter}',
    printMeta: 'Generated {date} · Questions: {phone}',
    footNote: 'Not every item applies to every matter, and there will be documents specific to yours that no generic list predicts. Bring what you have; we will tell you what else we need.',
    nextEyebrow: 'Next',
    nextTitle: 'Bring the list, not the whole cupboard.',
    nextLead: 'If you are unsure whether something is relevant, bring it and ask. It is faster than a second meeting.',
    feesCta: 'What it is likely to cost',
  },

  checklistGroups: {
    corporate: {
      title: 'Corporate and constitutional',
      items: [
        'Certificate of incorporation and any amendments',
        'Constitutional documents — memorandum, articles, or equivalent',
        'Shareholders\u2019 agreement and any side letters',
        'Register of members and share certificates',
        'Board and shareholder minutes for the last three years',
        'Group structure chart showing all holdings',
        'Trade licences and any free-zone registrations',
      ],
    },
    financial: {
      title: 'Financial',
      items: [
        'Audited accounts for the last three financial years',
        'Latest management accounts',
        'Current banking facilities and any covenants',
        'Details of intra-group loans and balances',
        'Tax filings for the last three years',
      ],
    },
    contracts: {
      title: 'Material contracts',
      items: [
        'The ten largest customer contracts by value',
        'The ten largest supplier contracts by value',
        'Any contract with a change-of-control provision',
        'Agency, distribution or franchise agreements',
        'Any contract that cannot be terminated within twelve months',
      ],
    },
    security: {
      title: 'Security and collateral',
      items: [
        'Existing security documents and any registrations',
        'Asset register for anything being offered as collateral',
        'Title documents for secured property',
        'Any negative pledge or restriction on granting security',
        'Insurance policies over the secured assets',
      ],
    },
    property: {
      title: 'Property',
      items: [
        'Title deeds or lease agreements',
        'Any mortgage or registered charge',
        'Service charge and utilities arrangements',
        'Planning or building consents',
      ],
    },
    people: {
      title: 'People',
      items: [
        'Employment contracts for senior staff',
        'Standard form contract used for other employees',
        'Employee handbook and current policies',
        'End-of-service or pension arrangements and current accruals',
        'Details of any live grievance, claim or disciplinary process',
        'Visa and work permit status for relocated staff',
      ],
    },
    policies: {
      title: 'Policies and process',
      items: [
        'The policy said to apply, in the version in force at the time',
        'Evidence that the policy was communicated',
        'Minutes of any consultation or meeting held',
        'Comparable decisions taken in similar cases',
      ],
    },
    ip: {
      title: 'Intellectual property',
      items: [
        'Registered trade marks, designs and patents, by jurisdiction',
        'Licences in and out, including any within the group',
        'Assignments from employees and contractors',
        'Details of any current infringement or opposition',
      ],
    },
    regulatory: {
      title: 'Regulatory',
      items: [
        'Licences and authorisations required to operate',
        'Correspondence with any regulator in the last two years',
        'Details of any current or closed investigation',
        'Data protection registrations and transfer arrangements',
      ],
    },
    disputes: {
      title: 'Disputes',
      items: [
        'Details of every live claim, by or against',
        'Threatened claims not yet issued',
        'Settlement agreements from the last three years',
        'Insurance policies that might respond',
      ],
    },
    claim: {
      title: 'The claim itself',
      items: [
        'The contract or document the claim arises from',
        'Any notice given or received, with proof of when it was sent',
        'Pleadings, if proceedings have begun',
        'Any earlier settlement discussions or agreements',
      ],
    },
    correspondence: {
      title: 'Correspondence',
      items: [
        'Email chains with the other side, complete rather than excerpted',
        'Letters and formal notices in date order',
        'Internal correspondence about the issue',
        'Minutes of any meeting where it was discussed',
      ],
    },
    chronology: {
      title: 'Chronology',
      items: [
        'A dated list of events as you understand them',
        'Names and roles of everyone involved, on both sides',
        'Any gaps in the record you are already aware of',
      ],
    },
    witnesses: {
      title: 'Witnesses',
      items: [
        'Who saw or did what, and whether they still work for you',
        'Contact details for anyone who has left',
        'Any statement already taken, however informal',
      ],
    },
    quantum: {
      title: 'Loss and quantum',
      items: [
        'How the loss is calculated, with the underlying figures',
        'Invoices, payments and proof of loss',
        'Any expert report already obtained',
        'Steps taken to mitigate the loss',
      ],
    },
    insurance: {
      title: 'Insurance',
      items: [
        'Policies that might respond, for the relevant period',
        'Any notification already given to insurers',
        'Correspondence with brokers or insurers',
      ],
    },
    programme: {
      title: 'Programme',
      items: [
        'The accepted baseline programme',
        'Every programme revision, with dates of submission',
        'As-built programme, if one exists',
        'Extension of time claims and any determinations',
      ],
    },
    siteRecords: {
      title: 'Site records',
      items: [
        'Daily and weekly site reports for the relevant period',
        'Labour and plant allocation records',
        'Delivery notes and material records',
        'Site instructions and variation orders',
        'Photographs and progress surveys, with dates',
      ],
    },
    award: {
      title: 'Award and enforcement',
      items: [
        'The arbitration agreement or clause relied on',
        'The award itself, and any correction or interpretation',
        'Details of the seat and the institutional rules applied',
        'What is known about the debtor\u2019s assets, and where',
      ],
    },
    personal: {
      title: 'Personal',
      items: [
        'Passports and residence documents for everyone involved',
        'Marriage, divorce and birth certificates as relevant',
        'Details of domicile and tax residence history',
      ],
    },
    assets: {
      title: 'Assets',
      items: [
        'A list of assets by country, with approximate values',
        'Title documents for property and shareholdings',
        'Bank and investment account details, by jurisdiction',
        'Details of any trust, foundation or holding company',
      ],
    },
    family: {
      title: 'Family',
      items: [
        'A family tree covering everyone who might have a claim',
        'Any promise or expectation already created, however informal',
        'Details of dependants and anyone needing continuing support',
      ],
    },
    existing: {
      title: 'Existing arrangements',
      items: [
        'Any will, in every jurisdiction where one was made',
        'Existing trust or foundation deeds',
        'Powers of attorney currently in force',
        'Any prior advice received, and who gave it',
      ],
    },
  },

  /* --- Practice areas ---------------------------------------------------
     `name` is the catalogue title, `line` the one-line scope for the card. */
  practices: {
    corporate: {
      name: 'Corporate and M&A',
      line: 'Acquisitions, joint ventures and group reorganisations where more than one legal system applies.',
      scope: [
        'We act on acquisitions, disposals, joint ventures and group reorganisations where the parties, the assets or the financing sit in more than one jurisdiction. Most of this work has a Gulf entity on one side and a French or Moroccan one on the other — two company law regimes, two regulators, and usually two languages of negotiation.',
      ],
      whoFor: [
        'Corporates expanding between the Gulf, France and North Africa',
        'Private equity, funds and sovereign investors',
        'Family holding companies formalising their governance',
      ],
      timeline: 'Nine to fifteen months for a mid-market cross-border deal.',
      feeNote: 'Fixed fee per workstream once scope is settled, hourly for the negotiation phase, capped by agreement.',
    },
    finance: {
      name: 'Banking and finance',
      line: 'Acquisition, project and trade finance for lenders and borrowers across the Gulf and North Africa.',
      scope: [
        'We advise lenders and borrowers on acquisition, project and trade finance, including Islamic structures, and on the security packages that make them enforceable where the assets actually are. Enforceability is the whole question in this region: a security interest that works in Paris can be worth very little onshore in the Gulf.',
      ],
      whoFor: [
        'Regional and international banks',
        'Sponsors and project companies',
        'Export credit agencies and development finance institutions',
      ],
      timeline: 'Three to eight months from term sheet to drawdown.',
      feeNote: 'Hourly against a written estimate per phase; fixed fee for a standalone security review.',
    },
    'capital-markets': {
      name: 'Capital markets',
      line: 'Listings, bond programmes and sukuk, including dual-listed and DIFC-domiciled issuers.',
      scope: [
        'We work on listings, bond and sukuk programmes, and the continuing obligations that follow, for issuers on regional and European exchanges. Much of it is disclosure: deciding what a prospectus has to say when the issuer operates under three regulatory regimes at once.',
      ],
      whoFor: [
        'Issuers listing or dual-listing in the region',
        'Arrangers and lead managers',
        'Boards facing a new continuing-obligation regime',
      ],
      timeline: 'Four to nine months to a first listing; about six weeks for a programme update.',
      feeNote: 'Fixed fee for the prospectus workstream, hourly for regulator engagement.',
    },
    arbitration: {
      name: 'International arbitration',
      line: 'ICC, LCIA, DIFC-LCIA and ad hoc proceedings, from the notice of dispute to enforcement.',
      scope: [
        'We act as counsel in ICC, LCIA, DIFC-LCIA and ad hoc arbitrations, and members of the firm sit as arbitrators. We take cases at any stage, including tribunals already constituted and awards that need enforcing — or resisting — across several jurisdictions at once.',
      ],
      whoFor: [
        'Contractors and employers on major projects',
        'Shareholders in joint venture disputes',
        'State entities and their counterparties',
      ],
      timeline: 'Eighteen to thirty months from notice of dispute to award.',
      feeNote: 'Hourly with a budget agreed per procedural phase, and a monthly retainer during hearing periods.',
    },
    litigation: {
      name: 'Commercial litigation',
      line: 'Contract, shareholder and fraud claims before the DIFC, onshore UAE and French courts.',
      scope: [
        'We run contract, shareholder, fraud and asset-recovery claims before the DIFC Courts, the onshore UAE courts and the French commercial courts. Where a judgment will have to be enforced somewhere else, we settle the enforcement route before the claim is issued rather than after it is won.',
      ],
      whoFor: [
        'Companies pursuing or defending commercial claims',
        'Shareholders in deadlock or oppression disputes',
        'Claimants tracing misappropriated assets',
      ],
      timeline: 'Twelve to twenty-four months to a first-instance judgment.',
      feeNote: 'Hourly against a phase budget; retainer where we manage a continuing docket.',
    },
    construction: {
      name: 'Construction and projects',
      line: 'FIDIC-based claims, delay and disruption analysis, and PPP disputes on infrastructure.',
      scope: [
        'We handle delay, disruption and defect claims under FIDIC and bespoke forms, and PPP disputes on transport, water and power infrastructure. This work is evidential before it is legal: programmes, site records and contemporaneous correspondence decide these cases.',
      ],
      whoFor: [
        'Employers, contractors and subcontractors',
        'Concessionaires and public authorities',
        'Lenders monitoring a distressed project',
      ],
      timeline: 'Six to eighteen months for adjudication; longer where arbitration follows.',
      feeNote: 'Hourly for claim preparation; fixed fee for a standalone delay analysis.',
    },
    employment: {
      name: 'Employment',
      line: 'Restructurings, senior exits and collective consultation in three labour law systems.',
      scope: [
        'We advise on restructurings, senior exits, collective consultation and the day-to-day questions, under Moroccan, French and DIFC employment law. The same restructuring can be lawful in one of our three jurisdictions and unlawful in another, so we advise on all of them at once rather than in sequence.',
      ],
      whoFor: [
        'Employers restructuring across borders',
        'Boards handling a senior departure',
        'Groups harmonising contracts and policies',
      ],
      timeline: 'Two to six months for a collective process; days for an urgent exit.',
      feeNote: 'Fixed fee per process; annual retainer for day-to-day advice.',
    },
    'real-estate': {
      name: 'Real estate',
      line: 'Development, freehold and leasehold work in the Gulf free zones and in France.',
      scope: [
        'We act on development, acquisition, freehold and leasehold work in the Gulf free zones, onshore UAE and France. Title, registration and the free-zone rules on foreign ownership are where these transactions are made or lost.',
      ],
      whoFor: [
        'Developers and institutional investors',
        'Occupiers taking regional headquarters space',
        'Family offices holding property across jurisdictions',
      ],
      timeline: 'Two to six months for an asset acquisition.',
      feeNote: 'Fixed fee per asset, with title investigation scoped and priced separately.',
    },
    ip: {
      name: 'Intellectual property',
      line: 'Portfolio strategy, customs enforcement and counterfeiting claims across the GCC.',
      scope: [
        'We build and defend trade mark and design portfolios across the GCC, and run customs enforcement and counterfeiting actions. Registration is the cheap part; enforcement across six Gulf states with six different customs practices is the actual work.',
      ],
      whoFor: [
        'Brand owners entering or policing the Gulf market',
        'Franchisors and licensors',
        'Technology businesses protecting software and data',
      ],
      timeline: 'Eight to fourteen months for registration; three to nine for an enforcement action.',
      feeNote: 'Fixed fee per filing and per enforcement action; hourly for contested proceedings.',
    },
    tax: {
      name: 'Tax',
      line: 'Structuring, transfer pricing and audit defence, including UAE corporate tax.',
      scope: [
        'We advise on structuring, transfer pricing, permanent establishment risk and audit defence, including UAE corporate tax and how it interacts with French and Moroccan rules. Most questions we are asked are really about substance: whether a structure survives someone looking at where decisions are actually taken.',
      ],
      whoFor: [
        'Groups operating between France, Morocco and the Gulf',
        'Funds and holding structures',
        'Businesses facing a transfer pricing audit',
      ],
      timeline: 'Four to twelve months for an audit; weeks for a structuring opinion.',
      feeNote: 'Hourly for audits and disputes; fixed fee for a structuring opinion.',
    },
    competition: {
      name: 'Competition and foreign investment',
      line: 'Merger filings, foreign investment screening and dawn-raid response.',
      scope: [
        'We prepare merger filings, handle foreign investment screening in France, the EU and Morocco, and advise on distribution and abuse-of-dominance questions. We also handle dawn raids, which is the one part of this practice measured in hours rather than months.',
      ],
      whoFor: [
        'Acquirers needing clearance in several regimes at once',
        'Businesses under investigation',
        'Groups reviewing distribution arrangements',
      ],
      timeline: 'Six to twelve weeks for Phase I; longer where remedies are required.',
      feeNote: 'Fixed fee per filing; hourly for investigations and remedy negotiation.',
    },
    data: {
      name: 'Data protection and technology',
      line: 'Cross-border transfers, DIFC and GDPR compliance, and technology contracting.',
      scope: [
        'We advise on cross-border transfers, DIFC and GDPR compliance, breach response and technology contracting. The recurring question is how to move personal data out of the Gulf lawfully, and we answer it with a route that works rather than a memorandum of the difficulties.',
      ],
      whoFor: [
        'Groups centralising data outside the region',
        'Businesses responding to a breach',
        'Technology buyers and suppliers negotiating terms',
      ],
      timeline: 'Six to twelve weeks for a transfer assessment; immediate for a breach.',
      feeNote: 'Fixed fee for assessments and policies; retainer for incident support.',
    },
    'private-client': {
      name: 'Private client and succession',
      line: 'Family holding structures, wills and succession planning across civil and Sharia regimes.',
      scope: [
        'We structure family holdings, draft wills and advise on succession where civil law rules and Sharia principles both bear on the same estate. The aim is a structure that still works on the day it is needed, which is usually the worst possible day for the family.',
      ],
      whoFor: [
        'Families holding assets in more than one country',
        'Founders planning a transfer to the next generation',
        'Executors administering a cross-border estate',
      ],
      timeline: 'Three to nine months to put a structure in place.',
      feeNote: 'Fixed fee per structure; hourly if a dispute develops.',
    },
    family: {
      name: 'Family',
      line: 'Cross-border separation, financial provision and child arrangements.',
      scope: [
        'We act on cross-border separation, financial provision and child arrangements, including cases where two jurisdictions each claim competence. Where a matter can be resolved by agreement we say so early, because the alternative is expensive for everyone, including the children.',
      ],
      whoFor: [
        'Individuals separating across two jurisdictions',
        'Parents agreeing or contesting arrangements',
        'Spouses negotiating financial provision',
      ],
      timeline: 'Four to fourteen months; shorter where mediation succeeds.',
      feeNote: 'Fixed fee for an agreed settlement; hourly for contested proceedings.',
    },
    immigration: {
      name: 'Business immigration',
      line: 'Employment, golden and talent visas, and mobility for relocating teams.',
      scope: [
        'We handle employment, golden and talent visas, dependent applications and the mobility side of a relocation or a new office. Timing is almost always the binding constraint, so we work backwards from the date someone has to be able to start.',
      ],
      whoFor: [
        'Employers relocating staff into the Gulf',
        'Individuals applying for long-term residence',
        'Businesses opening a first regional office',
      ],
      timeline: 'Three to ten weeks per application.',
      feeNote: 'Fixed fee per application, quoted before we begin.',
    },
    investigations: {
      name: 'Business crime and investigations',
      line: 'Internal investigations, regulatory interviews and asset-tracing work.',
      scope: [
        'We run internal investigations, prepare people for regulatory interviews, and handle asset tracing and business crime exposure. The first week decides most of these matters: what is preserved, who is spoken to, and in what order.',
      ],
      whoFor: [
        'Boards and audit committees',
        'Businesses facing a regulatory approach',
        'Companies that have discovered an internal fraud',
      ],
      timeline: 'Two to six months for an internal investigation.',
      feeNote: 'Hourly, with a retainer where the investigation runs alongside a regulator.',
    },
  },


  /* --- How a matter runs, per sector. One set of six each, not sixteen. --- */
  process: {
    corporate: {
      scope:     { title: 'Agree the scope', body: 'What we are doing, what we are not, who is doing it and what it will cost — settled in writing before any substantive work starts.' },
      diligence: { title: 'Investigate', body: 'Legal due diligence on the target or the asset, reported by exception. You get the issues, not a restatement of the data room.' },
      structure: { title: 'Design the structure', body: 'The acquisition structure settled with the tax and regulatory teams in the same room, so the answer does not change two months later.' },
      negotiate: { title: 'Negotiate', body: 'Drafting and negotiation of the transaction documents, with a running issues list showing exactly where each open point stands.' },
      sign:      { title: 'Sign', body: 'Signing, disclosure against the warranties, and the conditions that have to be satisfied before completion.' },
      close:     { title: 'Close', body: 'Conditions satisfied, filings made, funds flow executed, and the post-completion steps that keep the structure valid.' },
    },
    disputes: {
      assess:   { title: 'Assess the position', body: 'An honest read on merits, recoverable quantum, enforcement prospects and cost, before anything is filed. Sometimes the advice is not to proceed.' },
      notice:   { title: 'Notice and pleadings', body: 'Contractual notices, the request for arbitration or the claim form — drafted with the remedy and the forum already decided.' },
      evidence: { title: 'Build the evidence', body: 'Documents, witnesses and experts assembled into a chronology that carries the argument on its own.' },
      tribunal: { title: 'Constitute the tribunal', body: 'Arbitrator selection and any challenges, or the interlocutory applications where the matter is in court.' },
      hearing:  { title: 'Hearing', body: 'Written submissions, cross-examination and closing argument, run by the people who prepared the case.' },
      enforce:  { title: 'Award and enforcement', body: 'Enforcement, or resistance to it, in the jurisdictions where the assets are — planned from the first week, not after the award.' },
    },
    regulatory: {
      review:    { title: 'Review the position', body: 'What you do now, what the rule actually requires, and the distance between the two.' },
      analyse:   { title: 'Analyse the exposure', body: 'Where the real risk sits, quantified where it can be, so the board can decide what to fix first.' },
      file:      { title: 'File', body: 'Notifications, applications and registrations, prepared to the standard the regulator expects rather than the minimum.' },
      engage:    { title: 'Engage the regulator', body: 'Meetings, questions and remedies, with one consistent account of the facts from start to finish.' },
      implement: { title: 'Implement', body: 'Policies, contracts and training that change what actually happens, not only what is written down.' },
      monitor:   { title: 'Monitor', body: 'Review on a fixed cycle, because the rule and your business both keep moving.' },
    },
    private: {
      listen:   { title: 'Understand the family', body: 'What the family wants, who is involved, and what has already been promised. This takes longer than the drafting, and it should.' },
      map:      { title: 'Map the assets', body: 'Assets, jurisdictions, and the succession rules that apply to each — often more than one rule to the same asset.' },
      design:   { title: 'Design the structure', body: 'Options with their trade-offs, in plain language, so the decision is the family’s rather than ours.' },
      document: { title: 'Document', body: 'Wills, trusts, shareholder and governance documents drafted so that they agree with one another.' },
      execute:  { title: 'Put it in place', body: 'Execution formalities in each jurisdiction, registrations, and the transfers themselves.' },
      revisit:  { title: 'Revisit', body: 'A review on a fixed cycle, and immediately after any birth, death, marriage, divorce or move.' },
    },
  },

  /* --- FAQs, per sector. Same reason as the process steps. ---------------- */
  faq: {
    corporate: {
      howLong:     { q: 'How long will a deal like this take?', a: 'A mid-market cross-border transaction usually runs nine to fifteen months from mandate to completion. Due diligence and regulatory clearance are the two phases that move that number, and we will tell you at the outset which of them applies to you.' },
      whoLeads:    { q: 'Who will actually run the matter?', a: 'A partner, named before you engage us, who stays on the matter through to completion. We do not put a partner in front of you at the pitch and hand the work to someone you have not met.' },
      cost:        { q: 'How is the fee calculated?', a: 'A fixed fee per workstream once scope is settled, with hourly rates for the phases that genuinely cannot be scoped in advance, capped by agreement. You get an estimate in writing before work starts and a monthly report against it.' },
      crossBorder: { q: 'Do you use local counsel elsewhere?', a: 'In jurisdictions where we are not admitted, yes — and we instruct and manage them, so you receive one integrated answer rather than three separate opinions to reconcile yourself.' },
    },
    disputes: {
      chances: { q: 'What are my chances?', a: 'You get a reasoned view on merits, recoverable quantum and enforcement prospects, in writing, before you commit to anything. Where the honest answer is that the claim is not worth running, we say so — that advice is considerably cheaper than the alternative.' },
      cost:    { q: 'What will this cost?', a: 'Hourly, with a budget agreed for each procedural phase so the figure is never a surprise, plus a monthly retainer during hearing periods. Contingency arrangements are not permitted in every jurisdiction we work in; we will tell you where they are.' },
      howLong: { q: 'How long does an arbitration take?', a: 'Eighteen to thirty months from notice to award is typical for a substantial matter. Expedited procedures are quicker where the amount in dispute falls below the institution’s threshold and both sides agree to use them.' },
      settle:  { q: 'Will we end up settling?', a: 'Most disputes settle, and the ones that settle well are the ones prepared as though they will not. We prepare for the hearing and negotiate from that position rather than the other way round.' },
    },
    regulatory: {
      exposure:  { q: 'How exposed are we?', a: 'We quantify the exposure where it can be quantified and describe it plainly where it cannot, then rank what to fix by risk rather than by how easy it is.' },
      howLong:   { q: 'How quickly can we be compliant?', a: 'A first assessment takes six to twelve weeks, depending on how many jurisdictions and systems are in scope. Remediation depends on what the assessment finds, and we sequence it so the largest exposure closes first.' },
      cost:      { q: 'Is this a fixed fee?', a: 'Assessments, filings and policy work are fixed fee. Investigations and regulator engagement are hourly, because their length is decided by the regulator and not by us.' },
      regulator: { q: 'Will you deal with the regulator directly?', a: 'Yes, where that helps. One consistent account of the facts, given by the same people throughout, is worth more than a strong argument delivered inconsistently.' },
    },
    private: {
      confidential: { q: 'How confidential is this?', a: 'Everything you tell us is covered by professional secrecy once we are engaged. Internally, private client files are access-restricted — including from other lawyers in the firm who are not working on them.' },
      sharia:       { q: 'How do civil law and Sharia rules interact?', a: 'For an estate with assets in more than one of our jurisdictions, more than one succession regime can apply to the same asset, and forced heirship rules may override what a will says. We map which rule governs which asset before proposing any structure.' },
      cost:         { q: 'What does a structure cost to set up?', a: 'A fixed fee per structure, quoted after a first meeting and before any drafting begins. Ongoing review is a small annual fee; a dispute, if one develops, is charged hourly.' },
      update:       { q: 'How often should we revisit it?', a: 'Every three years as a matter of course, and immediately after a birth, death, marriage, divorce, or a move to another country.' },
    },
  },

  /* --- Fee bases. Shared by practice pages and the fee explainer tool. ---- */
  feeTypes: {
    hourly:      { name: 'Hourly', line: 'Charged by time at agreed rates, against a written estimate for each phase.' },
    fixed:       { name: 'Fixed fee', line: 'One agreed price for a defined scope, quoted before work starts.' },
    contingency: { name: 'Contingency', line: 'A share of what is recovered. Available only where the jurisdiction permits it.' },
    retainer:    { name: 'Retainer', line: 'A monthly sum for continuing availability and day-to-day questions.' },
  },

  schools: {
    'pantheon-assas': 'Université Paris-Panthéon-Assas',
    lse: 'London School of Economics',
    'pantheon-sorbonne': 'Université Paris 1 Panthéon-Sorbonne',
    cambridge: 'University of Cambridge',
    'hassan-ii': 'Université Hassan II, Casablanca',
    ponts: 'École des Ponts ParisTech',
    ibadan: 'University of Ibadan',
    oxford: 'University of Oxford',
    uaeu: 'United Arab Emirates University',
    kings: 'King’s College London',
    hec: 'HEC Paris',
    'sciences-po': 'Sciences Po Paris',
    kcl: 'King’s College London',
    tsinghua: 'Tsinghua University',
    nyu: 'New York University',
    lyon: 'Université Lyon 2',
    cairo: 'Cairo University',
    geneva: 'Graduate Institute, Geneva',
    bocconi: 'Università Bocconi',
  },

  events: {
    'gar-live-dubai': { title: 'Enforcement after the award: where the assets actually are', venue: 'GAR Live, Dubai' },
    'ciarb-gulf': { title: 'Drafting arbitration clauses that survive a change of control', venue: 'CIArb Gulf Branch' },
    'difc-academy': { title: 'Fraud claims and interim relief in the DIFC', venue: 'DIFC Academy of Law' },
    'casa-infra-forum': { title: 'Delay analysis on North African infrastructure', venue: 'Casablanca Infrastructure Forum' },
    'paris-arbitration': { title: 'Parallel regulatory and arbitral proceedings', venue: 'Paris Arbitration Week' },
    'gulf-tax-forum': { title: 'Substance and permanent establishment after UAE corporate tax', venue: 'Gulf Tax Forum' },
    'mena-employment': { title: 'Collective consultation across two labour codes', venue: 'MENA Employment Law Conference' },
    'wipo-brands': { title: 'Customs enforcement as a brand strategy', venue: 'WIPO Brands Forum' },
    'succession-summit': { title: 'Forced heirship and the cross-border will', venue: 'International Succession Summit' },
    'ifc-finance': { title: 'Security packages that hold onshore', venue: 'IFC Africa Finance Week' },
    'vis-moot': { title: 'Coaching the firm’s team', venue: 'Willem C. Vis Moot, Vienna' },
  },

  eventTypes: {
    panel: 'Panel',
    lecture: 'Lecture',
    moot: 'Moot',
  },

  attorneysIndex: {
    eyebrow: 'Our lawyers',
    title: 'Sixty-eight lawyers. Nineteen partners.',
    /* The directory publishes 12 profiles against a claimed 68 lawyers. Say so
       plainly rather than leaving a reader to notice the gap and distrust both
       numbers. */
    lead: 'Published profiles for our partners, counsel and senior lawyers — twelve of the sixty-eight. Filter by practice, office, seniority or the language you would rather work in. Every profile lists the matters that lawyer has actually run.',
    count: 'Showing {n} of {total} published profiles',
    listHeading: 'Published profiles',
    subsetNote: 'Associates and trainees do not have individual profiles. If you would like to know who else would be on your matter, ask — we will tell you before you engage us.',
    helpEyebrow: 'Looking for someone specific',
    helpTitle: 'If you cannot see the right person, ask us.',
    helpLead: 'Tell us the matter and we will put the right partner in front of you, including the ones whose profiles are not the obvious match.',
    careersCta: 'Join the firm',
  },

  attorneyDetail: {
    contact: 'Direct contact',
    ext: 'ext.',
    vcard: 'Download vCard',
    consult: 'Request a consultation',
    credentials: 'Credentials',
    admitted: 'First admitted',
    bars: 'Bar admissions',
    education: 'Education',
    languages: 'Languages',
    joined: 'Joined the firm',
    practices: 'Practices',
    mattersEyebrow: 'Selected matters',
    mattersTitle: 'Work this lawyer has run.',
    mattersLead: 'Matters led or worked on. Figures are the value of the transaction or the amount in dispute.',
    speakingEyebrow: 'Speaking and appointments',
    speakingTitle: 'Recent engagements.',
    writingEyebrow: 'Writing',
    writingTitle: 'Published notes and alerts.',
    allWriting: 'All insights',
    colleaguesEyebrow: 'Works with',
    colleaguesTitle: 'Others in the same practices.',
    allTeam: 'See the whole team',
  },

  practicesIndex: {
    eyebrow: 'Practice areas',
    title: 'Sixteen practices across four sectors.',
    lead: 'Filter by sector, or tell us the problem and we will point you at the right team. Every practice page sets out how the matter runs, what it typically takes and how the fee is calculated.',
    count: 'Showing {n} of {total} practices',
    allCta: 'All practice areas',
    listHeading: 'All practice areas',
    helpEyebrow: 'Not sure where to start',
    helpTitle: 'Describe the problem, not the practice area.',
    helpLead: 'Most people arrive with a situation rather than a legal category. Answer four questions and we will tell you which team handles it — or call the Dubai switchboard and ask.',
    helpCta: 'Try the case evaluation',
  },

  practiceDetail: {
    scope: 'What we do',
    whoFor: 'Who we act for',
    atAGlance: 'At a glance',
    timeline: 'Typical timeline',
    feeBasis: 'Fee basis',
    sector: 'Sector',
    cta: 'Request a consultation',
    feesCta: 'How our fees work',
    processEyebrow: 'How the matter runs',
    processTitle: 'Six steps, in order.',
    processLead: 'The same sequence on every matter in this sector, so you always know which step you are on and what comes next.',
    outcomesEyebrow: 'Notable outcomes',
    outcomesTitle: 'What this has looked like in practice.',
    allResults: 'All results in this practice',
    faqEyebrow: 'Questions',
    faqTitle: 'What clients ask first.',
    faqLead: 'If your question is not here, the answer is a phone call away rather than a form.',
    teamEyebrow: 'The team',
    teamTitle: 'Who runs this work.',
    allTeam: 'All lawyers in this practice',
    readingEyebrow: 'Related reading',
    readingTitle: 'Recent notes on this area.',
    siblingsEyebrow: 'Related practices',
    siblingsTitle: 'Others in the same sector.',
  },

  megamenu: {
    featuredEyebrow: 'Not sure which?',
    featuredLead: 'Practice areas are how firms organise themselves, not how problems arrive. If none of these is obviously yours, start with a conversation.',
    allPractices: 'All sixteen practices',
    findLawyer: 'Find a lawyer',
    consult: 'Request a consultation',
  },

  filters: {
    emptyTitle: 'Nothing matches those filters',
    emptyBody: 'Try removing one of them, or clear all filters to see everything again.',
  },

  /* --- People ----------------------------------------------------------- */
  attorneys: {
    'a-haddad': {
      name: 'Amira Haddad',
      role: 'Managing Partner · Corporate',
      line: 'Runs the cross-border transaction practice between the Gulf and francophone Africa.',
      philosophy: 'A deal is only as good as the exit you can still take three years later. I spend most of my time on the clauses nobody reads until something goes wrong.',
      bio: [
        'Amira leads the firm and its cross-border corporate practice. She joined in 2009 to open the Dubai office, having trained in Paris and practised in London, and now splits her week between the Gulf and francophone Africa.',
        'She acts on joint ventures, acquisitions and group reorganisations where the parties sit in different legal systems, and is the partner clients call when a deal has to work under two company laws at once.',
      ],
    },
    'j-delacroix': {
      name: 'Julien Delacroix',
      role: 'Founding Partner · International Arbitration',
      line: 'Founded the firm in Paris in 2004; sits as arbitrator and acts as counsel in ICC and LCIA cases.',
      philosophy: 'Most arbitrations are decided on the documents that existed before anyone thought there was a dispute.',
      bio: [
        'Julien founded Meridian Legal in Paris in 2004 and built its arbitration practice. He appears as counsel in ICC and LCIA proceedings and sits as arbitrator, mostly in construction and energy disputes.',
        'He has run hearings in seven seats and is on the panel of the ICC International Court of Arbitration. Colleagues send him the cases that arrive already going badly.',
      ],
    },
    'y-benali': {
      name: 'Youssef Benali',
      role: 'Partner · Construction and Projects',
      line: 'Delay and disruption claims on infrastructure across Morocco and the Gulf.',
      philosophy: 'On a project claim, the programme is the argument. Everything else is commentary.',
      bio: [
        'Youssef runs the construction and projects practice from Casablanca. He trained as an engineer before qualifying, which is why he reads a programme before he reads the contract.',
        'He acts for employers, contractors and concessionaires on delay and disruption claims across Morocco and the Gulf, and has given expert evidence on programme analysis.',
      ],
    },
    's-okonkwo': {
      name: 'Sade Okonkwo',
      role: 'Partner · Banking and Finance',
      line: 'Acts for lenders and sponsors on project and acquisition finance in the Gulf and West Africa.',
      philosophy: 'Lenders do not need certainty, they need to know exactly where the uncertainty sits.',
      bio: [
        'Sade advises lenders and sponsors on project and acquisition finance across the Gulf and West Africa, including Islamic structures. She qualified in England and practised in Lagos and London before joining in 2014.',
        'Her focus is the security package: whether the documents actually deliver a lender the position they think they have bought, in the jurisdiction where the assets sit.',
      ],
    },
    'r-alfarsi': {
      name: 'Rashid Al Farsi',
      role: 'Partner · Commercial Litigation',
      line: 'Shareholder disputes and fraud claims before the DIFC and onshore Dubai courts.',
      philosophy: 'Winning a judgment is half the matter. I plan enforcement before we file.',
      bio: [
        'Rashid handles commercial litigation and internal investigations, appearing before both the DIFC Courts and the onshore Dubai courts — a combination that is less common than it sounds.',
        'Much of his work is shareholder disputes and fraud claims, where he plans enforcement before the claim is filed rather than after judgment is won.',
      ],
    },
    't-moreau': {
      name: 'Thomas Moreau',
      role: 'Partner · Tax',
      line: 'Structuring and audit defence for groups operating between France and the Gulf.',
      philosophy: 'A structure that cannot be explained to an inspector in one page is a structure with a problem.',
      bio: [
        'Thomas leads the tax practice and advises groups operating between France, Morocco and the Gulf on structuring, transfer pricing and audit defence.',
        'He has defended a number of transfer pricing audits to settlement and works closely with the private client team on family holding structures.',
      ],
    },
    'f-cherkaoui': {
      name: 'Fatima Cherkaoui',
      role: 'Partner · Private Client',
      line: 'Succession and family holding structures spanning civil law and Sharia regimes.',
      philosophy: 'Families rarely argue about the law. They argue about what someone assumed had been agreed.',
      bio: [
        'Fatima leads private client work from Casablanca, advising families whose assets and members are spread across civil law and Sharia jurisdictions.',
        'She drafts wills and family governance documents designed to be read by relatives rather than only by lawyers, and acts in contested estates when a structure has failed.',
      ],
    },
    'c-lambert': {
      name: 'Camille Lambert',
      role: 'Counsel · Competition',
      line: 'Merger filings and foreign investment screening in France, the EU and Morocco.',
      philosophy: 'Filing early is cheaper than explaining later why you did not.',
      bio: [
        'Camille advises on merger control, foreign investment screening and the employment and data questions that arise alongside them, in France, the EU and Morocco.',
        'She handles dawn raids and regulatory investigations, and is the person the corporate team brings in when a deal needs clearance in more than one regime.',
      ],
    },
    'l-chen': {
      name: 'Lina Chen',
      role: 'Counsel · IP and Technology',
      line: 'Brand enforcement and customs work across the GCC, plus technology contracting.',
      philosophy: 'Enforcement is a logistics problem as much as a legal one.',
      bio: [
        'Lina runs brand enforcement and technology work across the GCC. She qualified in New York and moved to Dubai in 2018 to build the customs enforcement programme.',
        'Her practice is unusually operational: registrations and injunctions matter, but so do the customs officers, the warehouses and the shipping routes.',
      ],
    },
    'n-tazi': {
      name: 'Nadia Tazi',
      role: 'Senior Associate · Employment',
      line: 'Collective consultation and senior exits under Moroccan and DIFC employment law.',
      philosophy: 'Process failures cost more than the decisions they were meant to protect.',
      bio: [
        'Nadia advises on Moroccan and DIFC employment law, with a focus on collective consultation and senior exits. She sits on the firm’s diversity committee.',
        'She is often instructed on restructurings that span two labour law systems, where a process that is lawful in one country is not in the other.',
      ],
    },
    'o-ibrahim': {
      name: 'Omar Ibrahim',
      role: 'Senior Associate · Arbitration',
      line: 'Document-heavy arbitrations and enforcement of awards in the UAE.',
      philosophy: 'The chronology is the case. I build it before I read anyone’s submissions.',
      bio: [
        'Omar acts in document-heavy arbitrations and on the enforcement of awards in the UAE. He read law in Cairo and took a master’s in Geneva before joining in 2020.',
        'He builds the chronology on every case he runs, and coaches the firm’s Vis Moot team.',
      ],
    },
    'e-rossi': {
      name: 'Elena Rossi',
      role: 'Associate · Capital Markets',
      line: 'Bond programmes, sukuk and prospectus work for regional issuers.',
      philosophy: 'Disclosure is a drafting discipline, not a box to tick at the end.',
      bio: [
        'Elena works on bond programmes, sukuk and prospectus drafting for regional issuers, with a secondary practice in corporate and tax support.',
        'She joined as a trainee in 2021 and qualified into capital markets, and now runs the disclosure workstream on programme updates.',
      ],
    },
  },

  /* --- Results ---------------------------------------------------------- */
  results: {
    'difc-jv': {
      title: 'Gulf–West Africa energy joint venture',
      outcome: 'Signed and closed a two-country joint venture with staged funding and a deadlock mechanism that survived a change of control in year one.',
      situationBody: [
        'A Gulf energy group and a West African state utility had agreed the commercial shape of a joint venture and could get no further. Each side’s counsel had drafted from its own template, the two structures were incompatible, and the funding was staged against milestones neither party had defined.',
      ],
      approachBody: [
        'We were instructed by the Gulf party and started by writing down what had actually been agreed, in one document, in both parties’ sight. That removed three of the eleven open points immediately.',
        'The structure was then rebuilt around a single holding company with staged subscription rather than staged loans, which solved the funding question and the security question at once. We negotiated a deadlock mechanism with a real trigger and a valuation method rather than a duty to negotiate in good faith.',
      ],
      outcomeBody: [
        'The joint venture signed and completed inside eleven months. A change of control on the utility side in the first year triggered the deadlock provisions, which resolved in six weeks by the agreed valuation method rather than in arbitration — the clause was the point of the exercise, and it worked.',
      ],
    },
    'icc-epc': {
      title: 'ICC arbitration over a stalled EPC contract',
      outcome: 'Award for the employer on delay and defective works, with costs, after a three-week hearing and eight expert reports.',
      situationBody: [
        'A process plant was eighteen months late and the contractor had claimed an extension of time plus prolongation costs. The employer had terminated for delay, and the contractor commenced ICC arbitration alleging wrongful termination. The employer came to us with the tribunal already constituted.',
      ],
      approachBody: [
        'The contractor’s programme narrative did not match its own site records. We rebuilt the as-built programme from daily reports, delivery notes and the contractor’s internal progress emails, and ran the delay analysis from that rather than from the submitted programmes.',
        'Eight expert reports were exchanged. At the three-week hearing the cross-examination was confined to the records: what the site had actually reported, week by week, against what the claim asserted.',
      ],
      outcomeBody: [
        'The tribunal found for the employer on both delay and defective works and awarded costs. The as-built programme reconstructed from the site records was preferred to the contractor’s submitted programmes, which is what decided the extension of time claim.',
      ],
    },
    'casa-ppp': {
      title: 'Moroccan transport PPP dispute',
      outcome: 'Settled at mediation before the tribunal was constituted, keeping the concession in place and the project running.',
      situationBody: [
        'A transport concession was in dispute over a tariff adjustment mechanism that had never been applied. The public authority and the concessionaire had both prepared for arbitration, and the project was weeks from suspension.',
      ],
      approachBody: [
        'We advised the concessionaire that the arbitration was winnable but that winning it in two years would cost the concession. We proposed mediation with a defined agenda and a standstill.',
        'The mechanism was recalculated jointly by both sides’ economists from an agreed data set, which narrowed the gap to a figure worth settling. Terms were signed before the tribunal was constituted and the project never stopped.',
      ],
      outcomeBody: [
        'Settled at mediation before the tribunal was constituted. The concession stayed in place, the tariff mechanism now has an agreed calculation method for the remaining term, and the project did not suspend for a single day.',
      ],
    },
    'paris-carveout': {
      title: 'Carve-out of a French industrial division',
      outcome: 'Completed a carve-out and sale to a strategic buyer across four jurisdictions, with employment consultation run in parallel.',
      situationBody: [
        'An industrial group wanted to sell one division of four. The division shared IT, a pension scheme, three shared supply contracts and a factory site with the retained business.',
      ],
      approachBody: [
        'We ran the carve-out and the sale as one project rather than two, with a separation plan agreed before the data room opened, so buyers were diligencing a defined perimeter instead of a negotiation.',
        'Employment consultation ran in parallel under a fixed timetable, which is why signing was not delayed by it.',
      ],
      outcomeBody: [
        'Completed across four jurisdictions on the original timetable. The employment consultation concluded before signing, so the buyer took on a defined perimeter with no open consultation risk priced into the deal.',
      ],
    },
    'difc-fraud': {
      title: 'DIFC fraud and asset-tracing claim',
      outcome: 'Judgment for the claimant with worldwide freezing relief; the majority of the sum was recovered within a year.',
      situationBody: [
        'A company discovered that a former finance director had diverted payments through two intermediary entities over four years. The money had moved through three jurisdictions.',
      ],
      approachBody: [
        'We obtained worldwide freezing relief before serving the claim, on the strength of the payment trail rather than on inference, and preserved the position while the tracing continued.',
        'The claim was then run on documents. Most of the sum was recovered inside a year because enforcement had been planned into the strategy from the first week.',
      ],
      outcomeBody: [
        'Judgment for the claimant with worldwide freezing relief maintained. The greater part of the sum was recovered within a year of judgment, and the two intermediary entities were wound up.',
      ],
    },
    'lcia-shares': {
      title: 'LCIA share purchase warranty claim',
      outcome: 'Award on liability and quantum for the buyer on breach of warranty and misstated receivables.',
      situationBody: [
        'A buyer discovered after completion that a target’s receivables book included invoices for work that had not been performed. The warranties had been given without a specific disclosure.',
      ],
      approachBody: [
        'We quantified the breach from the target’s own ledgers rather than from the buyer’s revised forecasts, which kept the claim resistant to the argument that the loss was a change of plan.',
        'Liability and quantum were both determined in the buyer’s favour.',
      ],
      outcomeBody: [
        'Award for the buyer on liability and quantum. The measure of loss was taken from the target’s own ledgers, which is why the seller’s argument that the buyer had simply changed its plans did not survive.',
      ],
    },
    'eu-merger': {
      title: 'Phase I clearance for a logistics acquisition',
      outcome: 'Unconditional Phase I clearance in France and Morocco, with a foreign investment filing cleared in parallel.',
      situationBody: [
        'A logistics acquisition needed merger clearance in France and Morocco, and separately triggered foreign investment screening. The parties had signed with a three-month outside date.',
      ],
      approachBody: [
        'We filed in both regimes in the same week from a single set of economic evidence, and opened the foreign investment file in parallel rather than in sequence.',
        'Both authorities cleared unconditionally in Phase I, inside the outside date.',
      ],
      outcomeBody: [
        'Unconditional Phase I clearance in both France and Morocco, with the foreign investment file cleared in the same window. The transaction completed inside its outside date without an extension.',
      ],
    },
    'casa-collective': {
      title: 'Collective dismissal challenge in Casablanca',
      outcome: 'Claim dismissed in full; the consultation process was upheld and no reinstatement was ordered.',
      situationBody: [
        'A manufacturer needed to close one production line, affecting forty-one employees. A collective challenge followed, alleging the consultation had been a formality.',
      ],
      approachBody: [
        'The defence was the record: minutes, alternatives actually considered, and the redeployment offers made and declined. We had built that record during the consultation, not after the claim.',
        'The claim was dismissed in full and no reinstatement was ordered.',
      ],
      outcomeBody: [
        'The claim was dismissed in full. The court accepted that the consultation had been genuine, that alternatives had been considered, and that redeployment had been offered. No reinstatement and no damages were ordered.',
      ],
    },
    'gulf-counterfeit': {
      title: 'GCC-wide counterfeiting programme',
      outcome: 'Judgment and customs seizures across three Gulf states, ending a supply route into the region.',
      situationBody: [
        'A brand owner was losing significant volume to counterfeits entering three Gulf states through one freight route and a single re-labelling warehouse.',
      ],
      approachBody: [
        'We treated it as a logistics problem. Customs watch notices were filed in each state, timed to the same week so the route could not simply shift.',
        'Seizures at two ports and a judgment against the warehouse operator ended the route rather than one shipment.',
      ],
      outcomeBody: [
        'Seizures at two ports and judgment against the warehouse operator. The route closed rather than shifting to another entry point, and no equivalent volume has reappeared in the three states since.',
      ],
    },
    'paris-tax-audit': {
      title: 'Transfer pricing audit defence',
      outcome: 'Settled at a fraction of the initial assessment with no penalty, and an agreed method for future years.',
      situationBody: [
        'A group faced a transfer pricing assessment on management fees charged from France to two Gulf subsidiaries. The initial assessment was several times what the group had provisioned.',
      ],
      approachBody: [
        'We documented what the French team actually did for the subsidiaries — with calendars, deliverables and named people — rather than defending the policy in the abstract.',
        'The matter settled at a fraction of the assessment with no penalty, and with a method agreed for future years so the same argument does not recur.',
      ],
      outcomeBody: [
        'Settled at a small fraction of the original assessment, with no penalty. An agreed transfer pricing method now applies to future years, which removes the argument rather than deferring it.',
      ],
    },
  },

  /* --- Insights --------------------------------------------------------- */
  insights: {
    'uae-arbitration-rules-2026': {
      title: 'The 2026 arbitration rules: what actually changes for Gulf users',
      excerpt: 'Expedited procedure thresholds move, and the tribunal gains power over document production. Three clauses worth revisiting in existing contracts.',
      body: [
        'The 2026 revisions are being reported as a modernisation, which undersells what they do to two areas that matter commercially: the threshold for expedited procedure, and the tribunal’s power over document production.',
        'The expedited threshold has moved upward, which brings a larger band of mid-market disputes into a procedure with a single arbitrator, a compressed timetable and, in most cases, no hearing. That is faster and materially cheaper. It is also a worse forum for a claim that turns on witness credibility, because the mechanism that tests credibility is the one being removed.',
        'The second change gives the tribunal an explicit power to order production of categories of documents, rather than identified documents, and to draw adverse inferences from non-compliance. In practice this narrows the gap between arbitration and common law disclosure, and it rewards the party whose records were in order before the dispute began.',
        'The transitional provisions apply the new rules to arbitrations commenced after the effective date, regardless of when the contract was signed. An existing contract with a bare institutional clause therefore now points at a different procedure from the one the parties had in mind.',
        'Three clauses are worth revisiting: the amount-in-dispute figure if you have opted out of expedited procedure by reference to the old threshold, any bespoke document-production protocol that now conflicts with the tribunal’s default power, and the seat, since the two interact differently depending on the curial law.',
      ],
      takeaways: [
        'Check whether the new expedited threshold captures your typical dispute value',
        'Review bespoke disclosure protocols against the tribunal’s new default power',
        'Records kept properly before a dispute are now worth more than they were',
      ],
    },
    'difc-employment-amendments': {
      title: 'DIFC employment amendments: notice, end-of-service and settlement',
      excerpt: 'The amendments change how end-of-service is calculated for long-serving employees, and tighten what a settlement agreement must contain.',
      body: [
        'The amendments change two things that show up on nearly every DIFC exit: how end-of-service is calculated for long-serving employees, and what a settlement agreement has to contain to be effective.',
        'On end-of-service, the calculation now takes a different reference wage for service beyond a defined threshold. For an employee with a decade or more of service and a significant allowance component, the difference is not marginal — it is the sort of gap that turns an agreed exit into a claim.',
        'On settlements, the amendments tighten the required content: the agreement must identify the claims being settled with more particularity than the previous general-release wording, and a general release that does not do so is exposed. Templates drafted before the amendments are the exposure, not the negotiations.',
        'There is also a practical point on notice. Where notice is paid in lieu, the treatment of allowances during the notice period has been clarified in a way that increases the figure in most structures we have modelled.',
        'For employers, the sequence is: recalculate accrued end-of-service for the long-serving cohort, replace the settlement template, and re-run any exit already in progress that has not yet been signed.',
      ],
      takeaways: [
        'Recalculate accrued end-of-service for employees past the service threshold',
        'Replace general-release settlement wording with claim-specific wording',
        'Re-check any exit in progress but not yet signed',
      ],
    },
    'morocco-fdi-screening': {
      title: 'Morocco introduces foreign investment screening',
      excerpt: 'A new filing applies to acquisitions in listed strategic sectors. Deals signed but not closed may need a filing before completion.',
      body: [
        'Morocco has introduced a filing requirement for foreign acquisitions in listed strategic sectors. The sectors are drawn broadly enough that businesses which do not consider themselves strategic are caught — notably parts of logistics, water infrastructure and data services.',
        'The filing is suspensory in effect: an acquisition within scope should not complete before clearance. That matters most for deals already signed but not closed, because the obligation attaches to completion rather than to signature.',
        'The review period is defined but the clock only starts on a complete file, and completeness is assessed by the authority. In the first months of any new regime, that gap between "filed" and "complete" is where timetables are lost.',
        'The practical consequence for anyone mid-transaction is a condition precedent that was not in the signed agreement. Whether that can be added depends on the deal terms, which is a question to ask now rather than at the point of completion.',
      ],
      takeaways: [
        'Deals signed but not closed may need a filing before completion',
        'The review clock starts on a complete file, not on submission',
        'Check whether your signed agreement can accommodate a new condition',
      ],
    },
    'france-csrd-reporting': {
      title: 'Sustainability reporting: the first year of real filings',
      excerpt: 'What the first cycle of reports revealed about scope, assurance and the gap between policy and evidence.',
      body: [
        'The first cycle of real sustainability reports is now filed, and reading a sample of them together is more instructive than reading the standards were.',
        'The clearest pattern is scope. A large number of reports treat the value chain narrowly, and the narrowing is rarely explained. Where an assurance provider has pushed back, it has generally been on the boundary rather than on the numbers inside it.',
        'The second pattern is the gap between policy and evidence. Many reports describe a policy in detail and then evidence its existence rather than its operation. That distinction is exactly the one an assurance engagement is designed to test, and it will be tested harder in the second cycle.',
        'The third is comparability, which is worse than expected. Two companies in the same sector have made different but individually defensible choices about materiality, and the result is two reports that cannot be read side by side.',
        'For a group preparing its second cycle, the useful work is not more disclosure. It is documenting why the boundary is where it is, and being able to show a policy operating rather than existing.',
      ],
      takeaways: [
        'Document why your value-chain boundary sits where it does',
        'Be able to evidence a policy operating, not merely existing',
        'Expect harder assurance pushback in the second cycle',
      ],
    },
    'gulf-construction-claims': {
      title: 'A practical guide to delay claims under FIDIC in the Gulf',
      excerpt: 'Notice provisions, concurrent delay and the records that decide claims. Written for project directors rather than lawyers.',
      body: [
        'This is written for project directors rather than lawyers, because most delay claims are won or lost by decisions taken on site long before anyone instructs counsel.',
        'Start with notice. Almost every FIDIC-based contract in the region makes notice a condition of entitlement, with a short window measured from when the contractor became aware of the event. The most common reason a good claim fails here is not that notice was never given but that it was given late, or given in a form the contract does not recognise, or given to the wrong person.',
        'Then the programme. A claim is an argument about what would have happened but for the event, and that argument is made with a programme. If the baseline was never accepted, or has not been updated since month three, there is no reliable comparison to draw and the claim becomes an assertion.',
        'On concurrent delay, the position across the region is not uniform and depends heavily on the governing law and the contract wording. What is uniform is that concurrency is decided on records. Where both parties can show a critical delay in the same window, the party with the better contemporaneous record generally prevails.',
        'The records that decide these matters are unglamorous: daily reports that record cause rather than only weather, delivery notes, minutes that capture instructions, and correspondence that does not argue but states facts and dates. They are cheap to keep and impossible to reconstruct.',
        'A final point on sequencing. Adjudication or a dispute board, where the contract provides for one, is materially faster and cheaper than going straight to arbitration, and the decision often settles the matter even where it is not final.',
      ],
      takeaways: [
        'Notice is usually a condition of entitlement — check form, deadline and recipient',
        'An unaccepted or stale baseline programme undermines an otherwise good claim',
        'Concurrency is decided on contemporaneous records, not on argument',
        'Use the contractual adjudication step before arbitration where one exists',
      ],
    },
    'gcc-data-transfers': {
      title: 'Moving personal data out of the GCC',
      excerpt: 'Adequacy, standard clauses and the DIFC regime, with a short decision tree for the common transfer routes.',
      body: [
        'The recurring question from groups operating in the Gulf is simple to state and awkward to answer: can we host this data outside the region, and if so on what basis.',
        'There are broadly three routes. The first is an adequacy or equivalence determination, which is the cleanest where it is available but covers fewer destinations than most groups assume. The second is a contractual mechanism — standard clauses, where the applicable regime provides them — which works but imports obligations that need to be reflected in the underlying vendor contract, not only in an annex.',
        'The third route is a derogation: consent, contractual necessity, or a public-interest ground. These are narrower than they look. Consent in an employment context is particularly weak, because the imbalance of power undermines its freely given character.',
        'The DIFC regime sits alongside the onshore position rather than replacing it, and a group with both an onshore entity and a DIFC entity may be running two analyses over the same data set. That is normal and needs to be documented as two analyses, not averaged into one.',
        'The practical answer is usually a short decision tree applied per data category rather than per system: what is it, whose is it, where is it going, and which of the three routes is actually available. Most groups discover that the answer differs by category, which is why a single group-wide transfer policy tends not to survive contact with a regulator.',
      ],
      takeaways: [
        'Adequacy covers fewer destinations than most groups assume',
        'Standard clauses must be reflected in the vendor contract, not just annexed',
        'Consent is a weak basis in an employment context',
        'Run the analysis per data category, not per system',
      ],
    },
  },

  /* --- Rankings --------------------------------------------------------- */
  awards: {
    chambers:  { name: 'Chambers Global', detail: 'Band 2 — International arbitration, UAE' },
    legal500:  { name: 'Legal 500 EMEA', detail: 'Tier 1 — Construction, Morocco' },
    gar100:    { name: 'GAR 100', detail: 'Listed — arbitration practices worldwide' },
    iflr1000:  { name: 'IFLR1000', detail: 'Tier 2 — Banking and finance, UAE' },
    wwl:       { name: 'Who’s Who Legal', detail: 'Listed — commercial litigation' },
  },

  /* --- Client testimonials. Attributed by role and sector only. --------- */
  testimonials: {
    't-utility': {
      quote: 'They took over an arbitration eighteen months in and rebuilt the chronology from our own records. The hearing was the first time we felt ahead of it.',
      attribution: 'General Counsel, regional utility',
    },
    't-fund': {
      quote: 'Clear on what was market and what was not, and willing to say when a point was not worth the fight. That saved us weeks.',
      attribution: 'Investment Director, mid-market fund',
    },
    't-operator': {
      quote: 'The advice arrived in French and Arabic on the same day, which mattered because our board reads one and our site team the other.',
      attribution: 'Chief Executive, infrastructure operator',
    },
  },

  /* --- Home ------------------------------------------------------------- */
  home: {
    hero: {
      eyebrow: 'Dubai · Paris · Casablanca',
      title: 'Counsel for matters that cross borders.',
      lead: 'Meridian Legal advises companies, funds and families on transactions, disputes and regulatory work spanning the Gulf, France and North Africa. Founded in Paris in 2004.',
      ctaPrimary: 'Request a consultation',
      ctaSecondary: 'See our practice areas',
      imgAlt: 'The Dubai International Financial Centre at dusk, seen from the Gate building colonnade.',
      scroll: 'Scroll to read',
    },

    credibility: {
      label: 'The firm at a glance',
      years: 'Years in practice',
      matters: 'Matters closed since 2004',
      jurisdictions: 'Jurisdictions advised on',
      lawyers: 'Lawyers across three offices',
    },

    practices: {
      eyebrow: 'What we do',
      title: 'Sixteen practices, one instruction.',
      lead: 'Clients rarely arrive with a problem that belongs to a single practice area. The teams below sit together, so a financing question that turns into a regulatory one does not need a new introduction.',
      all: 'See all sixteen practices',
    },

    results: {
      eyebrow: 'Track record',
      title: 'The work, and what it came to.',
      lead: 'A selection of matters we can describe. Figures are the value of the transaction or the amount in dispute, not fees.',
      valueLabel: 'Value of matters advised on (USD bn)',
      arbitrationsLabel: 'Arbitrations run since 2004',
      institutionsLabel: 'Arbitral institutions appeared before',
      mattersLabel: 'Matters closed',
      all: 'See all results',
    },

    spotlight: {
      eyebrow: 'In the firm',
      title: 'Who you will actually deal with.',
      lead: 'Partners run their own matters here. The person you meet at the pitch is the person who drafts.',
      creds: 'Admitted',
      langs: 'Working languages',
      practices: 'Practices',
      cta: 'Meet the whole team',
    },

    why: {
      eyebrow: 'Why this firm',
      title: 'Three reasons clients give.',
      one: {
        title: 'One team across three legal systems',
        body: 'Civil law in France and Morocco, common law in the DIFC, and Sharia principles in succession and family work. The same team holds all three, so nothing is lost between offices in a handover.',
      },
      two: {
        title: 'Partner-led, deliberately small teams',
        body: 'Nineteen partners to sixty-eight lawyers. A matter is staffed by the people who will still be on it at the hearing, and we tell you at the outset who those people are.',
      },
      three: {
        title: 'Advice in the language of the decision',
        body: 'We work in nine languages and deliver in English, French and Arabic as a matter of course — the same advice, not a translation commissioned afterwards.',
      },
    },

    testimonials: {
      eyebrow: 'In their words',
      title: 'What clients say.',
      lead: 'Attributed by role and sector. We do not name clients without written consent, and most prefer we do not.',
    },

    awards: {
      eyebrow: 'Recognition',
      title: 'Ranked where it counts.',
      lead: 'Directory rankings are not the point of the work, but they are an independent read on it.',
    },

    insights: {
      eyebrow: 'Insights',
      title: 'What we are watching.',
      lead: 'Regulatory changes across the Gulf, France and Morocco, written short.',
      all: 'All insights and alerts',
    },

    offices: {
      eyebrow: 'Where we are',
      title: 'Three offices, one working week.',
      lead: 'Dubai opens as Casablanca is starting and closes after Paris has begun. In practice a question asked anywhere is with someone within the hour.',
      all: 'Office details and directions',
      mapAlt: 'Schematic locator map for the {city} office.',
    },

    cta: {
      eyebrow: 'Next step',
      title: 'Tell us what you are dealing with.',
      lead: 'A first conversation is free and without obligation. We will tell you whether we are the right firm for it, and if we are not, who is.',
      primary: 'Request a consultation',
      secondary: 'Call the 24-hour line',
    },
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'We could not find that page',
    lead: 'The link may be out of date, or the page may have moved. The practice areas index is the fastest way back in.',
    cta: 'Go to the homepage',
    ctaAlt: 'Browse practice areas',
  },

  cookies: {
    title: 'Cookies on this site',
    body: 'We store one item locally to remember your language, and nothing else unless you allow it. Analytics are off until you turn them on.',
    accept: 'Allow analytics',
    decline: 'Essential only',
    more: 'Read the privacy notice',
  },

  /* --- Accessibility strings -------------------------------------------- */
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    quickActions: 'Quick actions',
    breadcrumb: 'Breadcrumb',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    openSearch: 'Open search',
    toTop: 'Back to the top',
    loading: 'Loading',
    pageLoaded: '{title} — page loaded',
    externalLink: 'opens in a new tab',
  },

  /* --- Per-route <title> and description -------------------------------- */
  meta: {
    titleSuffix: 'Meridian Legal',
    home: {
      title: 'Meridian Legal — cross-border counsel in Dubai, Paris and Casablanca',
      description: 'Corporate, arbitration, disputes and regulatory counsel across the Gulf, France and North Africa. Founded in Paris in 2004.',
    },
    practices: {
      title: 'Practice areas — Meridian Legal',
      description: 'Sixteen practices across corporate, disputes, regulatory and private client work in Dubai, Paris and Casablanca.',
    },
    attorneys: {
      title: 'Our lawyers — Meridian Legal',
      description: 'Sixty-eight lawyers across Dubai, Paris and Casablanca. Filter by practice, office, seniority and language spoken.',
    },
    results: {
      title: 'Results — Meridian Legal',
      description: 'Selected matters across corporate, arbitration, disputes and regulatory work. Figures are the value of the transaction or the amount in dispute.',
    },
    about: {
      title: 'The firm — Meridian Legal',
      description: 'Founded in Paris in 2004. Sixty-eight lawyers across Dubai, Paris and Casablanca, working across civil law, common law and Sharia jurisdictions.',
    },
    insights: {
      title: 'Insights and legal alerts — Meridian Legal',
      description: 'Legal alerts, briefings and guides on regulatory change across the Gulf, France and Morocco.',
    },
    careers: {
      title: 'Careers — Meridian Legal',
      description: 'Open roles and graduate programmes across Dubai, Paris and Casablanca.',
    },
    offices: {
      title: 'Offices — Meridian Legal',
      description: 'Addresses, opening hours, parking and accessibility for the Dubai, Paris and Casablanca offices.',
    },
    contact: {
      title: 'Contact — Meridian Legal',
      description: 'Send an enquiry to the Dubai, Paris or Casablanca office, or call the 24-hour line.',
    },
    consultation: {
      title: 'Request a consultation — Meridian Legal',
      description: 'A first conversation is free and without obligation. Six steps, including a conflict check.',
    },
    caseCheck: {
      title: 'Case evaluation — Meridian Legal',
      description: 'Four questions that route your situation to the right team. A routing suggestion, not an assessment.',
    },
    fees: {
      title: 'How our fees work — Meridian Legal',
      description: 'Hourly, fixed, contingency and retainer explained, with an indicative estimator.',
    },
    limitation: {
      title: 'Limitation period checker — Meridian Legal',
      description: 'An indication of how long may remain on a claim. Not legal advice.',
    },
    checklist: {
      title: 'Document checklist — Meridian Legal',
      description: 'A printable list of what to bring to a first meeting, by matter type.',
    },
    notFound: {
      title: 'Page not found — Meridian Legal',
      description: 'The page you asked for does not exist on this site.',
    },
  },
};
