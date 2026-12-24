/* =====================================================================
   RIFAT — PORTFOLIO CONTENT FILE (content.js)
   =====================================================================
   এই file-টাই তুমি নিজে বদলাবে। নিয়ম:
   • শুধু "..." (quote)-এর ভেতরের লেখা বদলাবে — বাইরের কিছু ছোঁবে না
   • নতুন project যোগ করতে: projects-এর একটা { ... } block copy করে
     নিচে বসাও, তারপর title / desc / link বদলে দাও (শেষে comma দিও)
   • client review পেলে: testimonials-এ sample block-টা বদলে আসলটা বসাও
   • বদলানোর পর GitHub-এ Commit changes চাপলেই ১-২ মিনিটে site update
   ===================================================================== */
var SITE = {
  heroImage: "",   /* ← hero profile picture (long cut-out portrait, maroon blazer, no background, ends at the blazer's hem with a long soft fade) */
  aboutImage: "",   /* ← About section photo (desk working shot, face corrected, full picture) */
  whatsapp: "8801580903948",                     /* WhatsApp number, digits only */
  email: "rh2654115@gmail.com",                   /* ← your real email */
  socials: [
    { name: "Facebook",  url: "https://www.facebook.com/rifat.hasan.870909", icon: "facebook" }
  ],
  /* Skill levels — EDITABLE PLACEHOLDERS: set your real levels (0–100) */
  skills: [
    { name: "Digital Marketing",              level: 90, icon: "chart" },
    { name: "Web Design with AI",             level: 88, icon: "layout" },
    { name: "Video Editing with AI",          level: 85, icon: "film" },
    { name: "SEO",                            level: 82, icon: "search" },
    { name: "HTML",                           level: 92, icon: "code" },
    { name: "CSS",                            level: 90, icon: "palette" },
    { name: "JavaScript",                     level: 84, icon: "braces" },
    { name: "App Builder with AI",            level: 80, icon: "grid" },
    { name: "Telegram Bot & Web App with AI", level: 93, icon: "send" }
  ],
  /* Portfolio — REAL, LIVE PROJECTS: Rifat's own products, each with a
     working live link. `cat` may hold several space-separated categories;
     the filter matches a project when the chosen category is one of them. */
  projects: [
    { img: "img/proj-1.webp", cat: "ai telegram web", catLabel: "AI Platform",
      title: "Onno AI",
      desc: "A general AI platform on Telegram — bot, Mini App and website in one: AI chat, business agents, automation flows, a website & app builder, and an online academy.",
      url: "https://t.me/OnnoAI_bot" },
    { img: "img/proj-2.webp", cat: "telegram web", catLabel: "Telegram · Mini App",
      title: "ClickGrow",
      desc: "A Telegram refer-and-earn platform with a Mini App: points and Taka wallets, tasks, offers and withdrawals, all managed inside the bot.",
      url: "https://t.me/ClickGrowBD_bot" },
    { img: "img/proj-3.webp", cat: "telegram", catLabel: "Telegram Bot",
      title: "Tempora (Temp — Mail & SMS)",
      desc: "A Telegram bot that gives you a temporary email inbox and SMS receiving, with Premium plans and a referral program.",
      url: "https://t.me/TemporaInboxBot" },
    { img: "img/proj-4.webp", cat: "web", catLabel: "Digital Magazine",
      title: "Laceia — Fashion & Beauty Magazine",
      desc: "A women's fashion & beauty digital magazine I built and run: outfit ideas, hairstyles and skincare guides, published daily across Pinterest and social media.",
      url: "https://laceia.github.io/laceia/" },
    { img: "img/proj-5.webp", cat: "web", catLabel: "E-Commerce Store",
      title: "NEXVIVE WEAR — Premium Fashion Store",
      desc: "A premium fashion e-commerce store I built and run: curated clothing collections, cash-on-delivery ordering and WhatsApp support, in Bangla and English.",
      url: "https://nexvive-wear.onrender.com" }
  ],
  /* Pricing — EDITABLE PLACEHOLDERS */
  prices:   { basic: "৳4,999", standard: "৳9,999", premium: "৳19,999" },
  delivery: { basic: "Delivery time confirmed per project", standard: "Delivery time confirmed per project", premium: "Delivery time confirmed per project" },
  /* Testimonials — SAMPLE PLACEHOLDERS ONLY. Replace with real reviews. */
  testimonials: [
    { text: "Sample placeholder — replace this with a real client's words about working with Rifat: communication, quality and delivery.",
      name: "Sample Client Name", role: "Business Owner · Sample", stars: 5 },
    { text: "Sample placeholder — a genuine review will appear here once a client shares one. Nothing on this page is presented as a real review until then.",
      name: "Sample Client Name", role: "Store Owner · Sample", stars: 5 },
    { text: "Sample placeholder — swap this text, name and role in the SITE CONFIG with an actual testimonial from a completed project.",
      name: "Sample Client Name", role: "Content Creator · Sample", stars: 5 }
  ],
  typingRoles: ["Digital Marketer", "Web Designer", "Video Editor", "SEO Specialist", "Telegram Bot Developer"]
};
