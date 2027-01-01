// Full site content in Bangla (default) and English.
// Bangla is authored natively (not literally translated) with idiomatic phrasing.
// Non-textual assets (images, icon names, accent colors) live in /data/content.js
// and are referenced here by key so both languages share visuals.

import { IMAGES } from "@/data/content";

const bn = {
  langLabel: "বাংলা",
  otherLangLabel: "English",
  nav: [
    { label: "প্রতিষ্ঠান", href: "#brands" },
    { label: "পরিবহন", href: "#transportation" },
    { label: "লক্ষ্য", href: "#mission" },
    { label: "টিম", href: "#team" },
    { label: "অফিস", href: "#culture" },
    { label: "যোগাযোগ", href: "#contact" },
  ],
  common: {
    contact: "ফোন করুন",
    learnMore: "আরও জানুন",
    live: "লাইভ",
    online: "রাস্তায় আছি",
    liveNetwork: "সারা দেশে চলছি",
    citiesConnectedShort: "ইন্ডাস্ট্রিয়াল ট্রান্সপোর্ট সলিউশন",
  },
  hero: {
    overline: "ইজি ভেঞ্চারস গ্রুপ",
    truckAlt: "বাংলাদেশের জাতীয় মহাসড়কে চলমান একটি পণ্যবাহী ট্রাক",
    headline: ["আমরা লজিস্টিকস সেবা দিই,", "নির্মাণ উপকরণ সরবরাহ করি", "এবং সফটওয়্যার তৈরি করি"],
    sub: "ইজি ভেঞ্চারস একটি বহুমুখী গ্রুপ অব কোম্পানিজ, যা লজিস্টিকস সহায়তা, নির্মাণ উপকরণ সরবরাহ এবং সফটওয়্যার ও প্রযুক্তি সমাধানের মাধ্যমে ব্যবসার প্রবৃদ্ধি এগিয়ে নিচ্ছে।",
    ctaExplore: "আমাদের প্রতিষ্ঠান দেখুন",
    ctaContact: "যোগাযোগ করুন",
    metrics: [
      { value: 3, suffix: "+", label: "বছরের অভিজ্ঞতা" },
      { value: 4, suffix: "টি", label: "প্রতিষ্ঠান" },
      { value: 20, suffix: "+", label: "টিম সদস্য" },
      { value: 1, suffix: " হাজার+", label: "সম্পন্ন প্রকল্প" },
    ],
  },
  marquee: ["ট্রাক", "পণ্য পরিবহন", "ইট", "নির্মাণ উপকরণ", "সফটওয়্যার", "অটোমেশন"],
  brands: {
    overline: "আমাদের চার প্রতিষ্ঠান",
    titleBefore: "কোন প্রতিষ্ঠান ",
    titleAccent: "কী করে",
    intro: "আমাদের চারটি প্রতিষ্ঠান। সবগুলো দেখতে পাশে স্ক্রল করুন।",
    scrollLabel: "আমাদের প্রতিষ্ঠানগুলো",
    prevLabel: "আগের প্রতিষ্ঠান দেখুন",
    nextLabel: "পরের প্রতিষ্ঠান দেখুন",
    items: {
      "easy-truck": {
        name: "ইজি ট্রাক",
        tag: "ট্রাক ও পণ্য পরিবহন",
        description: "সারা দেশে শিল্পপ্রতিষ্ঠানকে ট্রাক দেয়, আর এক ব্যবসা থেকে আরেক ব্যবসায় পণ্য পৌঁছানোর পুরো কাজটা সামলায়।",
      },
      "easy-brick": {
        name: "ইজি ব্রিক",
        tag: "নির্মাণ উপকরণ",
        description: "যারা শহর গড়ছেন, তাদের ইট আর বড় নির্মাণকাজের অন্যান্য উপকরণ সরবরাহ করে।",
      },
      "netro-systems": {
        name: "নেত্র সিস্টেমস",
        tag: "প্রযুক্তি ও সফটওয়্যার",
        description: "শিল্পপ্রতিষ্ঠানের জন্য সফটওয়্যার আর অটোমেশন বানায়।",
      },
      "dream-build-solution": {
        name: "ড্রিম বিল্ড সল্যুশনস",
        tag: "নির্মাণ উপকরণ",
        description: "নিজের বাড়ি হোক বা কারখানা, নির্মাণের সব উপকরণ দেয়।",
      },
    },
  },
  transport: {
    overline: "পণ্য পরিবহন",
    titleBefore: "আমরা যেভাবে ",
    titleAccent: "পণ্য পৌঁছাই",
    features: [
      { title: "অবস্থা বুঝে রুট", text: "রাস্তার জ্যাম, আবহাওয়া আর চাহিদা দেখে আমরা রুট বদলাই।" },
      { title: "গাড়ি বসে থাকে না", text: "কোন গাড়ি কতটা চলছে তার হিসাব রাখি, আর নষ্ট হওয়ার আগেই সার্ভিসিং করাই।" },
      { title: "লাইভ ট্র্যাকিং", text: "গুদাম থেকে ঠিকানা পর্যন্ত আপনার পণ্য কখন কোথায়, দেখতে পাবেন।" },
      { title: "এআই দিয়ে ডিসপ্যাচ", text: "সামনে কত ট্রাক লাগবে তার আন্দাজ দেয় সফটওয়্যার। কোন ট্রাক কোথায় যাবে, সেটাও ঠিক করে।" },
      { title: "পরিবেশের কথা ভেবে", text: "ইলেকট্রিক গাড়ি চালাই, আর রুট ঠিক করার সময় কার্বন নিঃসরণও হিসাবে রাখি।" },
    ],
    timeline: [
      "২০০৭ — আঞ্চলিক ফ্রেইট অপারেটর হিসেবে যাত্রা শুরু",
      "২০১৫ — ডিজিটাল ট্র্যাকিং প্ল্যাটফর্ম চালু",
      "২০২১ — এআই ডিসপ্যাচ ও বৈদ্যুতিক বহর",
      "২০২৫ — ১৪০টি শহর, এক সংযুক্ত নেটওয়ার্ক",
    ],
  },
  mission: {
    overline: "আমাদের লক্ষ্য",
    titleBefore: "কী করছি, ",
    titleAccent: "কোথায় যেতে চাই",
    mission: {
      overline: "আমাদের মিশন",
      title: "শিল্পের কাজ সহজ করা",
      text: "কিছু বানাতে, এক জায়গা থেকে আরেক জায়গায় নিতে বা একটার সাথে আরেকটা জুড়তে গেলে ঝামেলা লেগেই থাকে। প্রযুক্তি আর গোছানো কাজ দিয়ে আমরা সেই ঝামেলা কমাই।",
    },
    vision: {
      overline: "আমাদের ভিশন",
      title: "যেখানে কাজ করি, সেখানে সেরা হওয়া",
      text: "আমরা যেসব অঞ্চলে কাজ করি, সেখানে পরিবহন, নির্মাণ আর ডিজিটাল কাজের জন্য সবার আগে যেন মানুষ আমাদেরই খোঁজে।",
    },
  },
  leadership: {
    overline: "আমাদের টিম",
    titleBefore: "যাদের হাতে চলে ",
    titleAccent: "ইজি ভেঞ্চারস",
    scrollLabel: "ইজি ভেঞ্চারস টিম",
    prevLabel: "আগের টিম সদস্য দেখুন",
    nextLabel: "পরের টিম সদস্য দেখুন",
    leaders: [
      { name: "মো. কামরুল হাসান", role: "চেয়ারম্যান" },
      { name: "প্রকৌশলী আরিফুল হক জকি", role: "ব্যবস্থাপনা পরিচালক" },
      { name: "আসিক মোহাম্মদ", role: "প্রধান প্রযুক্তি কর্মকর্তা" },
      { name: "মাহমুদা হাসান", role: "ব্র্যান্ডিং বিভাগের প্রধান" },
      { name: "মো. নাহিদ হোসেন", role: "লজিস্টিকস সমন্বয়কারী" },
      { name: "মোহাম্মদ ইনজামাম", role: "লজিস্টিকস তত্ত্বাবধায়ক" },
      { name: "তানিশা জামান", role: "পরিবহন সমন্বয়কারী" },
      { name: "মহিউদ্দিন মাসুম", role: "পরিবহন সমন্বয়কারী" },
      { name: "তানজিলা পারভীন", role: "পরিবহন সমন্বয়কারী" },
    ],
  },
  culture: {
    overline: "অফিসের দিনকাল",
    titleBefore: "মিটিং, নতুন জার্সি ",
    titleAccent: "আর কেক কাটা",
    alts: [
      "ইজি ট্রাকের জার্সিতে পুরো টিম",
      "মিটিংয়ে নোট নেওয়া চলছে",
      "প্রেজেন্টেশন শেষে প্রশ্নোত্তর",
      "ইজি ট্রাকের নতুন জার্সি",
      "ইজি ট্রাকের লোগোর সামনে টিম",
      "সবাই মিলে কেক কাটা",
      "মিটিং রুমে প্রেজেন্টেশন",
      "কেক কাটার আগে একটা ছবি",
      "টেবিল ঘিরে আলোচনা",
    ],
  },
  easyTruck: {
    overline: "ইজি ট্রাক",
    titleBefore: "সব ট্রাক ",
    titleAccent: "এক স্ক্রিনে",
    body: "কোন গাড়ি এখন কোথায়, কোন রুটে যাবে, কোন ড্রাইভার চালাচ্ছেন: সবকিছু এক জায়গা থেকেই দেখা ও সামলানো যায়।",
    features: [
      { title: "লাইভ ম্যাপ", text: "সব গাড়ি এক ম্যাপেই দেখুন।" },
      { title: "ড্রাইভার", text: "ডিউটির সময়, নিরাপত্তা আর স্কোর।" },
      { title: "রুট", text: "এক ট্রিপে কয়েক জায়গায় থামার রুট সাজান।" },
      { title: "রিপোর্ট", text: "কোথায় কী ঠিক করতে হবে, দেখে নিন।" },
    ],
    cta: "ইজি ট্রাকের ওয়েবসাইট",
    dashboard: {
      title: "ট্রাকের খবর",
      metrics: [
        { k: "চলছে", v: "৩১২" },
        { k: "সময়মতো", v: "৯৮%" },
        { k: "গড় গতি", v: "৬৪" },
      ],
    },
  },
  easyBrick: {
    overline: "ইজি ব্রিক",
    titleBefore: "সাইটে উপকরণ, ",
    titleAccent: "ঠিক সময়ে",
    body: "কোন উপকরণ কতটুকু আছে, কাজ কতদূর এগোল, সব হিসাব আমরা রাখি। তাই নির্মাণের কাজ সময় আর বাজেটের মধ্যে থাকে।",
    features: [
      { title: "মজুদ", text: "কোন সাইটে কী আছে, তার লাইভ হিসাব।" },
      { title: "উপকরণ", text: "খনি থেকে সাইট পর্যন্ত কোথায় আছে, জানা যায়।" },
      { title: "সাইটের কাজ", text: "লোকজন, ডেলিভারি আর সময়সূচি।" },
      { title: "খরচ", text: "অপচয় কমান, লাভ ধরে রাখুন।" },
    ],
    cta: "ইজি ব্রিকের ওয়েবসাইট",
    dashboard: {
      title: "প্রকল্পের অগ্রগতি",
      subtitle: "তৃতীয় প্রান্তিক · ১৪টি সক্রিয় সাইট",
      projectLabel: "হারবার ব্রিজ · ৮২% সম্পন্ন",
      rows: [
        { k: "উপকরণ পৌঁছেছে", v: 92 },
        { k: "সাইট তৈরি", v: 74 },
        { k: "বাজেট খরচ হয়েছে", v: 61 },
      ],
      costLabel: "এই প্রান্তিকে সাশ্রয়",
      costValue: "২৪ লাখ টাকা",
      costDelta: "+১৮%",
    },
  },
  why: {
    overline: "কেন আমরা",
    titleBefore: "আমাদের সাথে ",
    titleAccent: "কেন কাজ করবেন",
    cards: [
      { title: "এক গ্রুপেই কয়েক রকম সেবা", value: 4, suffix: "+", metric: "পণ্য ও সেবা" },
      { title: "কাজটা আমরা চিনি", value: 5, suffix: " বছর", metric: "এই খাতে অভিজ্ঞতা" },
      { title: "সিস্টেম চালু থাকে", value: 99, suffix: "%", metric: "প্ল্যাটফর্ম আপটাইম" },
      { title: "গ্রাহক আমাদের সাথেই থাকেন", value: 98, suffix: "%", metric: "গ্রাহক ধরে রাখা" },
    ],
  },
  contact: {
    overline: "যোগাযোগ",
    titleBefore: "ট্রাক, ইট বা সফটওয়্যার লাগবে? ",
    titleAccent: "কথা বলি",
    labels: { office: "প্রধান কার্যালয়", phone: "ফোন", email: "ইমেইল" },
    info: {
      address: "লেভেল ৬বি, সিলিকন টাওয়ার, হাই-টেক পার্ক, রাজশাহী ৬২০৩",
      phone: "01898-923559",
      email: "easyventuresofficial@gmail.com",
    },
  },
  footer: {
    description: "চারটি প্রতিষ্ঠানের গ্রুপ। কাজ করি পরিবহন, নির্মাণ উপকরণ আর সফটওয়্যার নিয়ে।",
    cols: [
      {
        title: "আমরা",
        links: [
          ["আমাদের সম্পর্কে", "#mission"],
          ["মিশন", "#mission"],
          ["ভিশন", "#mission"],
          ["টিম", "#team"],
        ],
      },
      {
        title: "প্রতিষ্ঠান",
        links: [
          ["ইজি ট্রাক", "https://easytruck.xyz"],
          ["ইজি ব্রিক", "https://easybricks.xyz"],
          ["নেত্র সিস্টেমস", "https://netrosystems.com"],
          ["ড্রিম বিল্ড সল্যুশনস", "https://www.facebook.com/share/1cWR7Jn6i9/"],
        ],
      },
    ],
    newsletterTitle: "ইমেইল করুন",
    copyright: "ইজি ভেঞ্চারস। সর্বস্বত্ব সংরক্ষিত।",
  },
};

const en = {
  langLabel: "English",
  otherLangLabel: "বাংলা",
  nav: [
    { label: "Companies", href: "#brands" },
    { label: "Transport", href: "#transportation" },
    { label: "Mission", href: "#mission" },
    { label: "Team", href: "#team" },
    { label: "Office", href: "#culture" },
    { label: "Contact", href: "#contact" },
  ],
  common: {
    contact: "Call us",
    learnMore: "Learn more",
    live: "Live",
    online: "Moving",
    liveNetwork: "Running nationwide",
    citiesConnectedShort: "Industrial transport solution",
  },
  hero: {
    overline: "Easy Ventures Group",
    truckAlt: "A cargo truck travelling on a national highway in Bangladesh",
    headline: ["We provide logistics,", "supply construction materials,", "and build software"],
    sub: "Easy Ventures is a diversified group of companies driving business growth through logistics support, construction materials supply, and software & technology solutions.",
    ctaExplore: "See our companies",
    ctaContact: "Contact us",
    metrics: [
      { value: 3, suffix: "+", label: "Years of experience" },
      { value: 4, suffix: "", label: "Companies" },
      { value: 20, suffix: "+", label: "Team members" },
      { value: 1, suffix: "K+", label: "Projects delivered" },
    ],
  },
  marquee: ["Trucks", "Freight", "Bricks", "Building materials", "Software", "Automation"],
  brands: {
    overline: "Our four companies",
    titleBefore: "Who does ",
    titleAccent: "what",
    intro: "Our four companies. Scroll sideways to see them all.",
    scrollLabel: "Our companies",
    prevLabel: "Show previous company",
    nextLabel: "Show next company",
    items: {
      "easy-truck": {
        name: "Easy Truck",
        tag: "Trucks and freight",
        description: "Supplies trucks to industrial businesses nationwide and manages their B2B freight from start to finish.",
      },
      "easy-brick": {
        name: "Easy Brick",
        tag: "Construction materials",
        description: "Supplies bricks and other materials for large construction projects to the people who build our cities.",
      },
      "netro-systems": {
        name: "Netro Systems",
        tag: "Software and automation",
        description: "Builds software and automation for industrial businesses.",
      },
      "dream-build-solution": {
        name: "Dream Build Solutions",
        tag: "Construction materials",
        description: "Supplies every material you need to build, whether it's a house or a factory.",
      },
    },
  },
  transport: {
    overline: "Transport",
    titleBefore: "How we move ",
    titleAccent: "your goods",
    features: [
      { title: "Routes that adapt", text: "We change routes as traffic, weather and demand change." },
      { title: "Trucks that keep moving", text: "We track how much each vehicle is used and service it before it breaks down." },
      { title: "Live tracking", text: "See where your goods are, from the warehouse to the door." },
      { title: "Dispatch with AI", text: "Our software forecasts how many trucks we'll need and decides which one goes where." },
      { title: "Cleaner transport", text: "We run electric vehicles, and we count carbon when we plan a route." },
    ],
    timeline: [
      "2007 — Founded as a regional freight operator",
      "2015 — Digital tracking platform launched",
      "2021 — AI dispatch & electrified fleet",
      "2025 — 140 cities, one connected network",
    ],
  },
  mission: {
    overline: "Our goals",
    titleBefore: "What we do, and ",
    titleAccent: "where we're going",
    mission: {
      overline: "Our mission",
      title: "Make industrial work easier",
      text: "Building things, moving them and connecting them is harder than it should be. We use technology and better ways of working to take out the hassle.",
    },
    vision: {
      overline: "Our vision",
      title: "Be the best where we work",
      text: "In every region we serve, we want to be the first group people call for transport, construction and digital work.",
    },
  },
  leadership: {
    overline: "Our team",
    titleBefore: "The people who run ",
    titleAccent: "Easy Ventures",
    scrollLabel: "Easy Ventures team",
    prevLabel: "Show previous team member",
    nextLabel: "Show next team member",
    leaders: [
      { name: "Md. Kamrul Hasan", role: "Chairman" },
      { name: "Engr. Ariful Haque Jockey", role: "Managing Director" },
      { name: "Asiq Mohammed", role: "Chief Technology Officer" },
      { name: "Mahmuda Hasan", role: "Head of Branding" },
      { name: "Md. Nahid Hossen", role: "Logistics Coordinator" },
      { name: "Mohammad Inzamam", role: "Logistics Supervisor" },
      { name: "Tanisha Zaman", role: "Transport Coordinator" },
      { name: "Mohiduddin Masum", role: "Transport Coordinator" },
      { name: "Tanjila Parvin", role: "Transport Coordinator" },
    ],
  },
  culture: {
    overline: "Life at the office",
    titleBefore: "Meetings, new jerseys ",
    titleAccent: "and cake",
    alts: [
      "The whole team in Easy Truck jerseys",
      "Taking notes in a meeting",
      "Questions after a presentation",
      "The new Easy Truck jersey",
      "The team with the Easy Truck logo",
      "Everyone cutting the cake",
      "A presentation in the meeting room",
      "One photo before the cake is cut",
      "Talking it over around the table",
    ],
  },
  easyTruck: {
    overline: "Easy Truck",
    titleBefore: "Every truck ",
    titleAccent: "on one screen",
    body: "See where each truck is, plan its route and manage its driver, all from one place.",
    features: [
      { title: "Live map", text: "All your vehicles on one map." },
      { title: "Drivers", text: "Schedules, safety and scores." },
      { title: "Routes", text: "Plan trips with several stops." },
      { title: "Reports", text: "See what needs fixing." },
    ],
    cta: "Visit Easy Truck",
    dashboard: {
      title: "Truck status",
      metrics: [
        { k: "Active", v: "312" },
        { k: "On time", v: "98%" },
        { k: "Avg speed", v: "64" },
      ],
    },
  },
  easyBrick: {
    overline: "Easy Brick",
    titleBefore: "Materials on site, ",
    titleAccent: "on time",
    body: "We keep track of your materials and how far the work has got, so your site stays on time and on budget.",
    features: [
      { title: "Stock", text: "What each site has, updated live." },
      { title: "Materials", text: "Tracked from the quarry to your site." },
      { title: "Site work", text: "Crews, deliveries and schedules." },
      { title: "Costs", text: "Waste less and protect your margin." },
    ],
    cta: "Visit Easy Brick",
    dashboard: {
      title: "Project progress",
      subtitle: "Q3 · 14 active sites",
      projectLabel: "Harbour Bridge · 82% complete",
      rows: [
        { k: "Materials delivered", v: 92 },
        { k: "Site ready", v: 74 },
        { k: "Budget used", v: 61 },
      ],
      costLabel: "Saved this quarter",
      costValue: "BDT 2.4M",
      costDelta: "+18%",
    },
  },
  why: {
    overline: "Why us",
    titleBefore: "Why work ",
    titleAccent: "with us",
    cards: [
      { title: "Several services, one group", value: 4, suffix: "+", metric: "Products & services" },
      { title: "We know the work", value: 5, suffix: " years", metric: "In the industry" },
      { title: "Our systems stay up", value: 99, suffix: "%", metric: "Platform uptime" },
      { title: "Clients stay with us", value: 98, suffix: "%", metric: "Client retention" },
    ],
  },
  contact: {
    overline: "Get in touch",
    titleBefore: "Need trucks, bricks or software? ",
    titleAccent: "Let's talk",
    labels: { office: "Head office", phone: "Phone", email: "Email" },
    info: {
      address: "Level 6B, Silicon Tower, Hi Tech Park, Rajshahi 6203",
      phone: "01898-923559",
      email: "easyventuresofficial@gmail.com",
    },
  },
  footer: {
    description: "A group of four companies working in transport, construction materials and software.",
    cols: [
      {
        title: "About",
        links: [["About us", "#mission"], ["Mission", "#mission"], ["Vision", "#mission"], ["Team", "#team"]],
      },
      {
        title: "Companies",
        links: [
          ["Easy Truck", "https://easytruck.xyz"],
          ["Easy Brick", "https://easybricks.xyz"],
          ["Netro Systems", "https://netrosystems.com"],
          ["Dream Build Solutions", "https://www.facebook.com/share/1cWR7Jn6i9/"],
        ],
      },
    ],
    newsletterTitle: "Email us",
    copyright: "Easy Ventures. All rights reserved.",
  },
};

// Static, language-agnostic mapping — icons/colors/images/URLs shared across languages
export const BRANDS_STATIC = [
  { id: "easy-truck", icon: "Truck", image: "/brand-easy-truck.webp", accent: "#0066FF", url: "https://easytruck.xyz", bg: "#F7D95C" },
  { id: "easy-brick", icon: "Building2", image: "/brand-easy-brick.webp", accent: "#FF5A00", url: "https://easybricks.xyz", bg: "#F5A97A" },
  { id: "netro-systems", icon: "Cpu", image: "/brand-netro.webp", accent: "#0066FF", url: "https://netrosystems.com", bg: "#B7BEFB" },
  { id: "dream-build-solution", icon: "HardHat", image: "/brand-dbs.webp", accent: "#8A6412", url: "https://www.facebook.com/share/1cWR7Jn6i9/", bg: "#EAD7A4" },
];

export const TRANSPORT_FEATURE_ICONS = ["Route", "Gauge", "Satellite", "BrainCircuit", "Leaf"];
export const TRUCK_FEATURE_ICONS = ["MapPinned", "IdCard", "Route", "BarChart3"];
export const BRICK_FEATURE_ICONS = ["Boxes", "PackageSearch", "HardHat", "PiggyBank"];
export const WHY_ICONS = ["Lightbulb", "ShieldCheck", "Cpu", "HeartHandshake"];

export const LEADER_ASSETS = [
  "/team/01-md-kamrul-hasan.webp",
  "/team/02-ariful-haque-jockey.webp",
  "/team/03-asiq-mohammed.webp",
  "/team/05-mahmuda-hasan.webp",
  "/team/06-md-nahid-hossen.webp",
  "/team/07-mohammad-inzamam.webp",
  "/team/08-tanisha-zaman.webp",
  "/team/09-mohiduddin-masum.webp",
  "/team/10-tanjila-parvin.webp",
];

export const CULTURE_TILES = [
  { src: "/culture/20251226_163810.jpg", span: "md:col-span-2 md:row-span-2", position: "center" },
  { src: "/culture/20260424_110420.jpg", span: "md:col-span-2", position: "center" },
  { src: "/culture/20260424_131309.jpg", span: "md:row-span-2", position: "center" },
  { src: "/culture/20251225_201808.jpg", span: "", position: "center" },
  { src: "/culture/20260424_180352.jpg", span: "md:col-span-2", position: "center" },
  { src: "/culture/20251226_152143.jpg", span: "md:row-span-2", position: "center" },
  { src: "/culture/20260424_110738.jpg", span: "md:col-span-2", position: "center" },
  { src: "/culture/20251226_152701.jpg", span: "md:row-span-2", position: "center" },
  { src: "/culture/20260424_113930.jpg", span: "md:col-span-2", position: "center" },
];

const dictionaries = { bn, en };
export default dictionaries;
