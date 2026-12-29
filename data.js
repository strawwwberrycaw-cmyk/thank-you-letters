/* ============================================================
 * KONFIGURASI UTAMA — EDIT DI SINI SAJA!
 * Ganti teks, nama pengirim, judul lagu, dan daftar 25 orang.
 * ============================================================ */

const SITE_CONFIG = {
  // Judul tab browser
  pageTitle: "For My Dear Friends — Thank You Letters",

  // ---- LAYAR PEMBUKA (COVER) ----
  cover: {
    // Teks di kartu pink miring bagian atas
    pinkCardScriptTop: "Thank You",
    pinkCardScriptBottom: "Letters",
    pinkCardBy: "by your friend.",
    pinkCardTinyNote: "2026!",

    // Foto cover (sudah dipasang dari foto yang kamu kirim!)
    topPhoto: "photos/cover-top.jpg",       // foto wink di kanan atas
    heartPhoto: "photos/cover-heart.jpg",   // foto potret di bingkai hati bawah

    // Teks kartu pos putih di depan
    toLabel: "to my dear,",
    recipientScript: "My Friends",
    leftTinyTop: "made with love",
    leftTinyBottom: "for all of you :3",
    rightMessage:
      "Happy-duppy new 2027, thank you for making memories with me. Please stay and I'll fill that happiness tank!!! *wink-wink*",

    // Dua pita pembatas di tengah
    ribbonLeft: "for,   my dearest friends   ?!",
    ribbonRight: "be   ♡ ⁺‧₊˚ ⋆ ₊˚‧⁺   forever",

    // Teks mungil di sekeliling bingkai hati bawah
    heartCaptionTopLeft: "like.... a :>",
    heartCaptionTopRight: "(n), blooms.",
    heartCaptionBottomLeft: "ma lovies",
    heartCaptionBottomRight: "flowers!",

    // Teks tombol masuk ke Slide 1
    ctaLabel: "Open 25 Notes →",
  },

  // ---- TAMPILAN TIAP SLIDE ----
  slide: {
    // Judul kaligrafi besar di kanan atas tiap slide
    titleLine1: "Thank You",
    titleLine2: "Letter",
    // Nama pengirim di kartu pos pojok kanan bawah ("From :")
    fromLine1: "From :",
    fromLine2: "Nama Kamu",
    fromLine3: "2026 ♡",
    // Teks kecil di kunci perak pojok bingkai foto
    keyText: "always grateful",
    // Teks kecil di stempel hati kanan
    stampText: "thank you for being you",
    // Teks kecil di pita kiri bawah
    bottomRibbonText: "To know you is a gift",
    // Tampilkan slide penutup setelah orang ke-25?
    showClosingSlide: true,
    closingTitle: "Thank you, always ♡",
    closingMessage:
      "Terima kasih sudah hadir, jadi bagian dari cerita 2026, dan bikin hari-hari terasa lebih ringan. Semoga 2027 penuh hal baik, tawa kecil, dan ketenangan untuk kita semua.",
  },

  // ---- MUSIK LATAR ----
  // Taruh file lagumu di folder: audio/music.mp3
  music: {
    src: "audio/music.mp3",
    title: "Our 2026 Song",
    volume: 0.65,
    loopStart: 0, // detik mulai ulang (0 = dari awal lagu)
    loopEnd: 0,   // detik selesai (0 = putar sampai habis lalu ulang)
    autoplay: true,
  },
};

/* ============================================================
 * DAFTAR 25 ORANG — EDIT NAMA, FOTO, DAN KATA-KATA DI SINI
 *
 * Properti tiap orang:
 *   name      : Nama penerima (tampil di "Dear, [name]")
 *   photo     : Path foto utama (contoh: "photos/01-nama.jpg")
 *               Kosongkan ("") jika belum ada foto -> tampil placeholder rapi
 *   miniPhoto : (Opsional) foto mini oval hitam-putih kiri bawah
 *   message   : Ucapan terima kasih unik untuk orang ini
 *   from      : (Opsional) isi kalau mau beda pengirim untuk slide ini
 * ============================================================ */

const PEOPLE = [
  {
    name: "Teman 1",
    photo: "",
    miniPhoto: "",
    message:
      "i just wanna remind you that you have the purest heart and the best sense of humor ever. jujur beruntung banget rasanya bisa deket sama orang sebaik dan se-asik kamu. thank you for making ordinary days feel lighter. semangat terus ya, you deserve all the happiness in this world!",
  },
  {
    name: "Teman 2",
    photo: "",
    miniPhoto: "",
    message:
      "thank you sudah selalu jadi pendengar yang paling sabar sepanjang tahun ini. setiap cerita receh sampai curhat panjang selalu terasa aman kalau sama kamu. jangan lupa istirahat ya kalau lagi capek, kamu sudah hebat banget sampai di titik ini!",
  },
  {
    name: "Teman 3",
    photo: "",
    miniPhoto: "",
    message:
      "your energy literally brightens every room you walk into! makasih banyak buat semua tawa nggak jelas, rekomendasi random, dan momen kecil yang diam-diam bikin 2026 jadi lebih seru. stay healthy and keep glowing next year, luv!",
  },
  {
    name: "Teman 4",
    photo: "",
    miniPhoto: "",
    message:
      "some people feel like calm weather after a long week, and you are definitely one of them. thank you for always being gentle, honest, and supportive even without saying much. semoga semua hal baik yang kamu doakan pelan-pelan datang satu per satu ya.",
  },
  {
    name: "Teman 5",
    photo: "",
    miniPhoto: "",
    message:
      "jujur aku nggak nyangka kita bisa sedekat ini tahun ini, and i'm really glad we did. makasih udah sering nemenin, ngajak ketawa, dan selalu ada pas dibutuhin. jangan terlalu keras sama diri sendiri ya, take your time and be proud of yourself!",
  },
  {
    name: "Teman 6",
    photo: "",
    miniPhoto: "",
    message:
      "thank you for your endless kindness and the way you always notice little details about people around you. hal-hal kecil yang kamu lakuin tuh berarti banget lho. semoga di 2027 nanti giliran kamu yang sering dibahagiain sama semesta!",
  },
  {
    name: "Teman 7",
    photo: "",
    miniPhoto: "",
    message:
      "makasih sudah jadi partner in crime terbaik buat semua rencana mendadak maupun wacana yang akhirnya kesampaian. every chaotic moment with you becomes my favorite memory. tetap jadi kamu yang apa adanya dan se-seru ini ya!",
  },
  {
    name: "Teman 8",
    photo: "",
    miniPhoto: "",
    message:
      "i really admire how strong and resilient you are, even when things get tough. makasih udah nggak pernah pelit bagi semangat dan nasihat jujur. please remember it's okay to pause and rest whenever you need to. you're doing amazing!",
  },
  {
    name: "Teman 9",
    photo: "",
    miniPhoto: "",
    message:
      "terima kasih banyak buat semua obrolan tengah malam, joke yang cuma kita ngerti, dan kesetiaanmu selama ini. having a friend like you is genuinely a blessing. semoga tahun depan makin banyak alasan buat kamu tersenyum lebar!",
  },
  {
    name: "Teman 10",
    photo: "",
    miniPhoto: "",
    message:
      "you always know how to calm my overthinking with just a few words, and i'll always be grateful for that. thank you for being such a safe space in 2026. i hope next year brings you gentle days, warm mornings, and quiet happiness.",
  },
  {
    name: "Teman 11",
    photo: "",
    miniPhoto: "",
    message:
      "makasih sudah jadi salah satu orang yang bikin hari-hari biasa terasa lebih berwarna. dari hal sekecil kirim meme sampai bantu pas lagi bingung, semuanya aku hargai banget. wish you endless good luck and good vibes ahead!",
  },
  {
    name: "Teman 12",
    photo: "",
    miniPhoto: "",
    message:
      "thank you for never changing into someone fake and always keeping things real with me. honest friendships like ours are rare, and i truly treasure you. jangan ragu sama kemampuan kamu sendiri ya, because you're way cooler than you think!",
  },
  {
    name: "Teman 13",
    photo: "",
    miniPhoto: "",
    message:
      "jujur tiap ketemu atau ngobrol sama kamu mood aku pasti langsung naik! makasih banyak sudah berbagi tawa, cerita, dan kehangatan sepanjang tahun ini. semoga langkahmu di 2027 selalu dipermudah dan penuh kejutan manis.",
  },
  {
    name: "Teman 14",
    photo: "",
    miniPhoto: "",
    message:
      "even when we're both busy with our own lives, thank you for always making time to check in. itu hal sederhana yang bikin aku merasa dihargai banget. stay happy, stay healthy, and let's make even more memories next year!",
  },
  {
    name: "Teman 15",
    photo: "",
    miniPhoto: "",
    message:
      "thank you for believing in me even on days when i doubted myself. dukungan tulus dari kamu tuh beneran bikin aku semangat lagi. semoga segala usaha keras yang lagi kamu perjuangkan sekarang membuahkan hasil paling indah ya!",
  },
  {
    name: "Teman 16",
    photo: "",
    miniPhoto: "",
    message:
      "makasih banyak sudah selalu bawa vibes positif ke mana pun kamu pergi. rasanya nyaman banget bisa berteman sama orang seramah dan sehangat kamu. may 2027 treat you with all the kindness you constantly give to others!",
  },
  {
    name: "Teman 17",
    photo: "",
    miniPhoto: "",
    message:
      "thank you for the patience, the random playlists, the honest talks, and the laughs that made my stomach hurt. you made 2026 genuinely softer and happier. take good care of yourself always, ya!",
  },
  {
    name: "Teman 18",
    photo: "",
    miniPhoto: "",
    message:
      "aku bersyukur banget bisa kenal kamu lebih dekat tahun ini. makasih udah nggak pernah bosen dengerin ceritaku yang kadang muter-muter nggak jelas. i hope your heart feels light, loved, and peaceful all year long!",
  },
  {
    name: "Teman 19",
    photo: "",
    miniPhoto: "",
    message:
      "there's something really comforting about your presence, like everything is going to be alright somehow. thank you for being such a dependable and thoughtful friend. semoga kamu selalu dikelilingi orang-orang baik juga ya!",
  },
  {
    name: "Teman 20",
    photo: "",
    miniPhoto: "",
    message:
      "makasih sudah jadi alasan di balik begitu banyak senyum kecilku di 2026. your laugh is honestly contagious and your vibe is unmatched. jangan berhenti bermimpi tinggi ya, aku bakal selalu dukung dari sini!",
  },
  {
    name: "Teman 21",
    photo: "",
    miniPhoto: "",
    message:
      "thank you for showing up, not just on the fun days, but also when things felt heavy and confusing. kindness like yours leaves a mark that lasts. semoga tahun baru nanti membuka banyak pintu baik buat kamu!",
  },
  {
    name: "Teman 22",
    photo: "",
    miniPhoto: "",
    message:
      "jujur aku bangga banget lihat semua progres dan hal-hal yang sudah kamu lewati tahun ini. thank you for letting me witness your journey as a friend. ingat untuk rayain kemenangan kecilmu juga ya, you earned it!",
  },
  {
    name: "Teman 23",
    photo: "",
    miniPhoto: "",
    message:
      "makasih buat semua kehangatan, candaan garing yang tetap bikin ngakak, dan energi tulusmu sepanjang tahun. it's always easy and fun being around you. may your next chapter be full of peace and exciting adventures!",
  },
  {
    name: "Teman 24",
    photo: "",
    miniPhoto: "",
    message:
      "thank you for being effortlessly yourself and reminding me to do the same. berteman sama kamu bikin aku sadar kalau ketulusan itu selalu terasa. semoga hidupmu ke depan makin manis, tenang, dan penuh berkah ya!",
  },
  {
    name: "Teman 25",
    photo: "",
    miniPhoto: "",
    message:
      "last but definitely not least — thank you for being an unforgettable part of my 2026. setiap obrolan dan kenangan bareng kamu bakal selalu aku simpan baik-baik. cheers to staying happy, growing gently, and making even better memories in 2027!",
  },
];
