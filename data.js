/* ============================================================
 * MAIN CONFIGURATION — EDIT HERE!
 * Customize text, sender name, song title, and the 25 friends list.
 * ============================================================ */

const SITE_CONFIG = {
  // Browser tab title
  pageTitle: "For My Dear Friends — Thank You Letters",

  // ---- COVER SCREEN ----
  cover: {
    // Text on the tilted dusty-rose card at the top
    pinkCardScriptTop: "Thank You",
    pinkCardScriptBottom: "Letters",
    pinkCardBy: "by Kasya.",
    pinkCardTinyNote: "2026!",

    // Cover photos
    topPhoto: "photos/cover-top.jpg",       // wink photo at top right
    heartPhoto: "photos/cover-heart.jpg",   // portrait photo in the lace heart frame

    // Text on the white postcard in front
    toLabel: "to my dear,",
    recipientScript: "My Friends",
    leftTinyTop: "made with love",
    leftTinyBottom: "for all of you :3",
    rightMessage:
      "Happy-duppy new 2027, thank you for making memories with me. Please stay and I'll fill that happiness tank!!! *wink-wink*",

    // Two middle ribbon dividers
    ribbonLeft: "for,   my dearest friends   ?!",
    ribbonRight: "be   ♡ ⁺‧₊˚ ⋆ ₊˚‧⁺   forever",

    // Tiny captions around the bottom heart frame
    heartCaptionTopLeft: "like.... a :>",
    heartCaptionTopRight: "(n), blooms.",
    heartCaptionBottomLeft: "ma lovies",
    heartCaptionBottomRight: "flowers!",

    // Button label to enter Slide 1
    ctaLabel: "Open 25 Notes →",
  },

  // ---- SLIDE DECK SETTINGS ----
  slide: {
    // Large calligraphy title at top right of each slide
    titleLine1: "Thank You",
    titleLine2: "Letter",
    // Sender name on the bottom-right postcard ("From :")
    fromLine1: "From :",
    fromLine2: "Kasya",
    fromLine3: "2026 ♡",
    // Tiny text on the silver key charm
    keyText: "always grateful",
    // Tiny text on the right heart stamp
    stampText: "thank you for being you",
    // Tiny text on the bottom-left ribbon
    bottomRibbonText: "To know you is a gift",
    // Show a closing slide after Friend 25?
    showClosingSlide: true,
    closingTitle: "Thank you, always ♡",
    closingMessage:
      "Thank you for showing up, being part of my 2026 story, and making every day feel a little lighter. May 2027 bring gentle days, quiet peace, and endless reasons to smile for all of us.",
  },

  // ---- BACKGROUND MUSIC ----
  // Place your audio file at: audio/music.mp3
  music: {
    src: "audio/music.mp3",
    title: "Our 2026 Song",
    volume: 0.65,
    loopStart: 0,
    loopEnd: 0,
    autoplay: true,
  },
};

/* ============================================================
 * 25 FRIENDS LIST — EDIT NAMES, PHOTOS, AND MESSAGES HERE
 * ============================================================ */

const PEOPLE = [
  {
    name: "Abel",
    photo: "photos/01-abel.jpg",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you so much for being such a funny, active, and endlessly kind friend! you always bring so much bright energy wherever you go and never fail to make everyone around you smile. i'm genuinely grateful to have you in my life—never lose that warm, lively spirit of yours!",
  },
  {
    name: "Friend 2",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for always being the most patient listener all year long. from silly little stories to late-night deep talks, everything feels safe with you. don't forget to rest whenever you're tired—you've done so amazingly well to get this far!",
  },
  {
    name: "Friend 3",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "your energy literally brightens every room you walk into! thank you so much for all the random laughs, chaotic recommendations, and little moments that quietly made 2026 so much more fun. stay healthy and keep glowing next year, luv!",
  },
  {
    name: "Friend 4",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "some people feel like calm weather after a long week, and you are definitely one of them. thank you for always being gentle, honest, and supportive even without saying much. may every good thing you've been praying for slowly come to you one by one.",
  },
  {
    name: "Friend 5",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "honestly, i didn't expect us to grow this close this year, and i'm really glad we did. thank you for keeping me company, making me laugh, and always showing up when it mattered. don't be too hard on yourself—take your time and be proud of who you are!",
  },
  {
    name: "Friend 6",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for your endless kindness and the way you always notice the little details about people around you. the small things you do mean way more than you realize. i hope 2027 spoils you with all the joy you deserve!",
  },
  {
    name: "Friend 7",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for being the best partner in crime for both spontaneous plans and the ones we actually made happen. every chaotic moment with you turns into my favorite memory. never change—stay this real and this fun!",
  },
  {
    name: "Friend 8",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "i really admire how strong and resilient you are, even when things get tough. thank you for never holding back your encouragement and honest advice. please remember it's okay to pause and rest whenever you need to. you're doing amazing!",
  },
  {
    name: "Friend 9",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you so much for all the midnight chats, the inside jokes only we understand, and your loyalty through it all. having a friend like you is genuinely a blessing. here's to even more reasons to smile wide next year!",
  },
  {
    name: "Friend 10",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "you always know how to calm my overthinking with just a few words, and i'll always be grateful for that. thank you for being such a safe space in 2026. i hope next year brings you gentle days, warm mornings, and quiet happiness.",
  },
  {
    name: "Friend 11",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for being one of the people who made ordinary days feel so much brighter. from sending random memes to helping me out when i felt lost, i appreciate every single bit of it. wishing you endless good luck and good vibes ahead!",
  },
  {
    name: "Friend 12",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for never pretending to be someone you're not and always keeping things real with me. honest friendships like ours are rare, and i truly treasure you. never doubt yourself, because you're way cooler than you think!",
  },
  {
    name: "Friend 13",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "honestly, every time we hang out or talk, my mood instantly shoots up! thank you so much for sharing your laughter, stories, and warmth throughout this year. may your 2027 be smooth, bright, and full of sweet surprises.",
  },
  {
    name: "Friend 14",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "even when we're both busy with our own lives, thank you for always making time to check in. it's such a simple thing, yet it makes me feel so appreciated. stay happy, stay healthy, and let's make even more memories next year!",
  },
  {
    name: "Friend 15",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for believing in me even on days when i doubted myself. your sincere support genuinely kept me going. i hope all the hard work you're pouring into your dreams right now blooms into the most beautiful results!",
  },
  {
    name: "Friend 16",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you so much for always bringing positive vibes wherever you go. it feels so comforting to have a friend as warm and welcoming as you. may 2027 treat you with all the kindness you constantly give to others!",
  },
  {
    name: "Friend 17",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for the patience, the random playlists, the honest talks, and the laughs that made my stomach hurt. you made 2026 genuinely softer and happier. take good care of yourself always!",
  },
  {
    name: "Friend 18",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "i'm so grateful i got to know you even better this year. thank you for never getting tired of listening to my rambling stories. i hope your heart feels light, loved, and peaceful all year long!",
  },
  {
    name: "Friend 19",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "there's something really comforting about your presence, like everything is going to be alright somehow. thank you for being such a dependable and thoughtful friend. may you always be surrounded by kind souls too!",
  },
  {
    name: "Friend 20",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for being the reason behind so many of my little smiles in 2026. your laugh is honestly contagious and your vibe is unmatched. never stop dreaming big—i'll always be cheering you on from right here!",
  },
  {
    name: "Friend 21",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for showing up, not just on the fun days, but also when things felt heavy and confusing. kindness like yours leaves a mark that lasts. may the new year open so many wonderful doors for you!",
  },
  {
    name: "Friend 22",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "i'm genuinely so proud of all the progress you've made and everything you've overcome this year. thank you for letting me witness your journey as a friend. remember to celebrate your small wins too—you earned every single one!",
  },
  {
    name: "Friend 23",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for all the warmth, the cheesy jokes that still make me crack up, and your genuine energy all year round. it's always effortless and fun being around you. may your next chapter be full of peace and exciting adventures!",
  },
  {
    name: "Friend 24",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "thank you for being effortlessly yourself and reminding me to do the same. being friends with you taught me that sincerity can always be felt. wishing you a sweeter, calmer, and deeply blessed year ahead!",
  },
  {
    name: "Friend 25",
    photo: "",
    miniPhoto: "photos/cover-heart.jpg",
    message:
      "last but definitely not least—thank you for being an unforgettable part of my 2026. every conversation and memory with you will always hold a special place in my heart. cheers to staying happy, growing gently, and making even better memories in 2027!",
  },
];
