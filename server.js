// ============================================
// VALENTINE STORY GAME - Express Server
// ============================================
// A romantic, interactive story experience
// Built with Express.js, EJS, and smooth animations

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// MIDDLEWARE SETUP
// ============================================

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, JS, images, music)
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded bodies (for forms if needed)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ============================================
// ROUTE DEFINITIONS
// ============================================

// Landing page - Start the story
app.get('/', (req, res) => {
  res.render('landing', {
    title: 'Our Love Story',
    pageClass: 'landing-page'
  });
});

// Chapter 1 - First love letter
app.get('/chapter-1', (req, res) => {
  res.render('chapter-1', {
    title: 'Chapter 1: When we knowing each other.',
    pageClass: 'chapter-1-page',
    chapterNumber: 1,
    chapterTitle: 'When we knowing each other.',
    letter: {
      greeting: 'My Baby Love, Liezel',
      content: [
        'Nung una, grabe sumugal tayo kahit online lang. Pero hindi tayo nag patalo, pinatuloy natin hanggang sa ngayon nananatili tayo. Alam mo ba? Ang saya nun! Yung feeling na kahit malayo tayo sa isa\'t isa, nakakapag-usap pa rin. Kahit puro chat lang, VC, or even call',
        'Oo, may mga pag-aaway tayo. May mga break ups pa nga na muntik na. Pero alam mo yung nakakatawa? Bumabalik at bumabalik tayo sa isa\'t isa. Kasi kahit gaano pa tayo mag-away, kahit anong mangyari, alam kong ikaw pa rin ang gusto ko. Yung tawa mo, yung boses mo, yung simpleng "good morning" mo \'yan yung dahilan kung bakit lagi kitang binalikan. Namimiss ko',
        'At through it all, may isang bagay na hindi nagbago, iloveyouuu always and all ways. Sa lahat ng paraan, sa lahat ng oras, ikaw pa rin. Palagi.',
        'And still at the end of every argument, I love you just how I promised I will.'
      ],
      closing: 'Forever yours,',
      signature: 'Paul'
    }
  });
});

// Chapter 2 - Photo gallery memories
app.get('/chapter-2', (req, res) => {
  res.render('chapter-2', {
    title: 'Chapter 2: Finally we`ve met',
    pageClass: 'chapter-2-page',
    chapterNumber: 2,
    chapterTitle: 'Finally we`ve met',
    memories: [
      {
        id: 1,
        caption: 'First Glance',
        description: 'Nung unang beses kitang nakita nang personal, parang bumuhos lahat ng emosyon na matagal kong pinipigil. Yung kabang naramdaman ko, yung excitement na parang bata—lahat yun dahil sa\'yo. Finally, ikaw na yung harap ko. Hindi na lang sa screen, hindi na lang sa messages. Ikaw na talaga.'
      },
      {
        id: 2,
        caption: 'Building Memories',
        description: 'Nung magkasama na tayo, parang mas naging totoo ang lahat. Yung boses mo na rinig ko lang dati, ngayon naririnig ko na nang live. Yung ngiti mo na nakikita ko lang sa pictures, ngayon kitang-kita ko na. At nung hawakan kita, alam kong lahat ng pagdurusa, lahat ng pag-aaway, lahat ng pag-dududa, lahat \'yan napawi lahat'
      },
      {
        id: 3,
        caption: 'Basta Kasama ka, sobrang gaan',
        description: 'May mga sandaling tahimik lang tayo, pero masaya. Walang salita, pero ramdam kong masaya ka rin. Ganun pala yung feeling ng maging "tayo" nang totoo—hindi lang sa chat, hindi lang sa imagination. Totoo na. Hawak na kita, kasama na kita.'
      },
      {
        id: 4,
        caption: 'I Miss You SOOOOOOOOOOOOOOOOO!!!!!!',
        description: 'Tawanan natin habang naghuhugas, kulitan natin, yung simpleng sandali na magkasama lang tayo, yan yung mga alaala na hindi ko makakalimutan. Kasi sa mga sandaling yun, napatunayan ko na worth it lahat ng effort, kaba, para lang mapuntahan ka. Worth it lahat ng overthink iniisip kung paano makapunta jan. Sobrang worth it! Kasi nandito ka na, totoo ka na.'
      },
      {
        id: 5,
        caption: 'Tanggap ako',
        description: 'Nakita ko sa mga mata mo yung pagmamahal mo, pagka-tanggap mo sakin, ramdam na ramdam ko sa mga pag comfort mo sakin kapag umiiyak ako. Dati sa message lang kasi tayo kaya hindi natin naiintindihan ang sarili. Ngayon, kitang-kita ko na. Ramdam na ramdam ko. At sa mga sandaling yun, naisip ko lang Ikaw lang talaga ang para sa akin.'
      },
      {
        id: 6,
        caption: 'Ayoko pa sana',
        description: 'Yung huli nating picture together, parang ayokong matapos yung araw na yun. Ayokong umuwi, ayokong bumalik sa dati. Kasi nung magkasama tayo, kumpleto ako. Masaya ako. At alam kong ayaw ko nang mawala yun.'
      }
    ]
  });
});

// Chapter 3 - Emotional letter
app.get('/chapter-3', (req, res) => {
  res.render('chapter-3', {
    title: 'Chapter 3: Distance makes us difficult to understand',
    pageClass: 'chapter-3-page',
    chapterNumber: 3,
    chapterTitle: 'Distance makes us difficult to understand',
    letter: {
      greeting: 'To My Heart,',
      content: [
        'After nating magkita, may kakaibang nangyari. May sudden miss sa isa\'t isa na hindi namin inexpect. Sanay na tayo sa online, pero nung natikman natin yung totoong magkasama, biglang naging mas mahirap ang malayo.',
        'Nag-aaway tayo dahil miss lang natin ang isa\'t isa. Oo, nakakatawa pero totoo. Napipikon ako kasi gusto kitang makita, para man lang maintindihan mo na sayo parin naman ako, pero malayo ka. Napipikon ka rin kasi miss mo na ako. Yung mga away na yun, hindi dahil galit—dahil namimiss lang natin ang presensya ng isa\'t isa.',
        'Pero kahit ganun, alam kong babalikan ko pa rin ang lahat ng ito. Babalik. Kasi ikaw pa rin. Iloveyouuu always and all ways. Kahit malayo, kahit mahirap, kahit nakakapagod, ikaw pa rin ang pipiliin ko at ang pahinga ko.',
        'Kasi ang sa akin ay sa akin ka. Walang makakapagbago nun.',
        'Every day with you is a page in the most beautiful story I could have ever imagined writing.'
      ],
      closing: 'With all my love,',
      signature: 'Always and Forever'
    }
  });
});

// Final chapter - Valentine reveal
app.get('/final', (req, res) => {
  res.render('final', {
    title: 'Our Forever',
    pageClass: 'final-page',
    chapterNumber: 4,
    chapterTitle: 'Our Forever Begins',
    message: {
      mainText: 'Will You Be My Valentine?',
      subText: 'Today. Tomorrow. Always.',
      promise: [
        'Sa huli, gusto ko lang na malaman mo kung ano talaga ang wish ko para sa\'yo.',
        'I wish na lagi kang masaya. Yung tipong gising ka sa umaga at ngumingiti ka yung parang ngiti mo in every morning na nakikita mo ako. I wish na makilala mo pa ang worth mo, kasi alam kong minsan, nakakalimutan mo kung gaano ka ka-special.',
        'I wish na matupad lahat ng pangarap mo. Yung mga bagay na sinasabi mo sa akin late at night, yung mga plano mo sa future—sana mangyari lahat. At kung kaya kong tulungan ka, tutulong ako. Kasi masaya ako pag masaya ka. Kasama mo rin akong matutupad lahat',
        'At higit sa lahat, I wish na maramdaman mo palagi kung gaano kita kamahal. Hindi lang ngayong Valentine\'s, hindi lang sa special occasions, araw-araw. Kasi totoo yun. Iloveyouuu always and all ways. Kahit minsan nagtatampo ka kaagad kasi mafefeel mo hindi na kita mahal dahil minsan hindi kita mabigyan ng oras. I promise you that, mahal na mahal kita!',
        'This is not the end of our story—it\'s just the beginning, Mahal ko!.',
        'Happy Valentine\'s Day, mahal ko. Salamat sa lahat. Salamat kasi pinili mo parin na mag stay sa akin.'
      ]
    }
  });
});

// ============================================
// 404 ERROR HANDLER
// ============================================
app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Lost in Love',
    pageClass: 'error-page'
  });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║   💕 Valentine Story Game Server 💕   ║
  ╠════════════════════════════════════════╣
  ║                                        ║
  ║   Server running on port ${PORT}         ║
  ║   http://localhost:${PORT}               ║
  ║                                        ║
  ║   Ready to tell your love story! ❤️    ║
  ║                                        ║
  ╚════════════════════════════════════════╝
  `);
});

module.exports = app;
