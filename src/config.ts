export const SITE = {
  website: "https://priyanshoon.github.io/",
  author: "Priyanshu Gupta",
  profile: "https://github.com/priyanshoon/",
  desc: "this is my little corner on the world wide web where I give my unpopular opinions.",
  title: "priyanshoon",
  twitterHandle: "@priyansh00n",
  ogImage: "og.png",
  lightAndDarkMode: true,
  postPerIndex: 2,
  postPerPage: 15,
  scheduledPostMargin: 15 * 60 * 1000,
  showArchives: true,
  showBackButton: true,
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "#",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "Asia/Kolkata", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
