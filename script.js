/* ==========================================================================
   For My Girl
   1. CONTENT  - every word and photo on the site. Edit this part freely.
   2. Helpers
   3. Sound effects and floating hearts
   4. Screens
   5. Envelope
   6. Letter
   7. Catalogue and pop-up cards
   8. Final letter and the forms for her
   9. Start
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONTENT
   - Each string inside a "paragraphs" or "portions" list is its own paragraph.
   - Keep the quotes and commas. If your text contains a double quote,
     use the curly ones “ ” so the code doesn't break.
   - Photos live in assets/photos. To swap one, drop in a new file and
     change its name here.
   -------------------------------------------------------------------------- */
const CONTENT = {
  // Optional. Add her name or nickname and yours, between the quotes.
  herName: "",
  yourName: "Vincent",

  welcome: {
    title: "For My Girl",
    subtitle: "A little catalogue of why you're my favorite.",
    hint: "tap the envelope",
    address: "to my love",
    peek: "hi, pretty ♡",
  },

  // Shown after the final letter has been folded away.
  ending: {
    title: "I love you.",
    subtitle: "Thank you for reading.",
    hint: "tap the envelope to see us again",
  },

  // Screen 2. One tap reveals one portion.
  letter: {
    greeting: "Hi",
    petName: "love", // used when herName is empty
    portions: [
      "I never thought I would find someone again, after it failed the second time.",
      "I didn't want to be pushy. Before, I gave everything and still got hurt.",
      "This time I still give, but I also save a little for myself.",
      "And then there was you. Here's our story, one page at a time.",
    ],
    hintStart: "tap the paper",
    hintMore: "tap to keep reading",
    hintEnd: "tap to open our book",
  },

  // The book she flips through after the letter. The pages are the ones listed below
  // under "pages". When she reaches the end she opens the catalogue.
  book: {
    coverTitle: "Our story",
    coverText: "Turn the page, one at a time.",
    endTitle: "The end",
    endText: "Well, almost. Here's everything again, to open whenever you like.",
    open: "open the catalogue",
    prev: "‹ back",
    next: "next ›",
    count: "{n} of {total}",
  },

  catalogue: {
    title: "The Catalogue of Us",
    subtitle: "Tap any page. Our story starts at No. 01.",
    progress: "{read} of {total} pages opened",
    progressDone: "You've seen every page.",
    waitingOne: "One last letter blooms after 1 more page.",
    waitingMany: "One last letter blooms after {left} more pages.",
    finalTitle: "One last letter",
    finalHint: "tap to open it",
    extrasLabel: "little gifts for you ♡",
    extrasHint: "tap one to open it and hear a song ♪",
    close: "close with a kiss",
    readMark: "loved",
    itemNumber: "No.",
  },

  /* The catalogue pages.
     photo:     picture for the card. Leave it out for a drawing card and use "icon".
     wide:      true = the card takes the full row
     important: true = must be opened before the final letter appears         */
  pages: [
    {
      id: "met",
      photo: "assets/photos/her.jpg",
      focus: "50% 30%", // which part of the picture stays visible on the card
      wide: true,
      important: true,
      label: "November 11",
      title: "November 11",
      paragraphs: [
        "You came up to me in a karaoke game, and we sang for a while.",
        "I wasn't looking for someone to care for or love back then.",
        "I just wanted a player to jam with, to talk and sing with.",
      ],
    },
    {
      id: "world",
      photo: "assets/photos/world.jpg",
      important: true,
      label: "My world",
      title: "Welcome to my world",
      paragraphs: [
        "Then I joined my game, and you joined too, out of curiosity.",
        "So I gave you my usual welcome for friends: I walked you through it and explained everything in my world.",
        "My friends were all busy, and I got kind of hooked on playing with you.",
      ],
    },
    {
      id: "obby",
      photo: "assets/photos/obby.jpg",
      important: true,
      label: "Our first obby",
      title: "Our first obby",
      paragraphs: [
        "After that, I invited you to play an obby with me.",
        "We had so much fun that day.",
      ],
    },
    {
      id: "server",
      photo: "assets/photos/bears.jpg",
      important: true,
      label: "Just us two",
      title: "Just the two of us",
      paragraphs: [
        "I wanted to invite you to my Discord server so you could get to know my friends.",
        "But you were so shy and only wanted to talk with me.",
        "So I made a new server, just for the two of us.",
      ],
    },
    {
      id: "facts",
      photo: "assets/photos/him-2.jpg",
      focus: "30% 40%",
      important: true,
      label: "About me",
      title: "The things you asked",
      paragraphs: [
        "You started asking me questions, so here are my answers.",
        "Food: I eat anything that's edible, especially spicy stuff. The only exception is seafood, which makes my tongue itch.",
        "Favorite color: blue. Dark blue is the lonely, quiet, down side of me when I'm alone. Light blue is the mask I wear, the joyful, chaotic me with a smile that other people's little bursts of anger can't take away.",
        "I'm half introvert and half extrovert, like you. The difference is that I'm more outgoing with people I know, because once I know them, I give them all my trust.",
        "I'm bad at solving problems because I hate conflict, so I avoid a lot of talk about people's lives and troubles. I'm sorry if I can't help with yours when you're down.",
        "I only want to live and give, to make people happy. I don't want anything back, not even praise. Honest words are always enough for me, and yours mean the most.",
        "I don't usually make the first move, because I feel like it makes me pushy.",
        "I like weird stuff because it's fun.",
        "I often think beautiful girls are all the same, so I don't like it when girls wear too much makeup. It hides their natural beauty.",
        "I always pick personality over body type, because I think changing your body is much easier than changing who you are.",
      ],
    },
    {
      id: "me",
      photo: "assets/photos/him.jpg",
      focus: "55% 40%",
      important: true,
      label: "That's me",
      title: "That's me, behind my smile",
      paragraphs: [
        "I avoid conflict as much as I can. When I hurt someone, I say sorry or give them a gift.",
        "When something isn't right, negative thoughts and feelings swallow me quickly, so I always keep a bright face.",
        "My social battery runs out fast, and I might go quiet when I'm sad.",
        "I give people more than I expect to get back, because I know how it feels to have no one to stand on.",
        "I learned to stand my ground and accept however people see me, because everyone sees life differently.",
        "I'm careful about who I get close to. I don't judge by looks. I get to know someone's personality first, because beauty is prettier on the inside.",
        "I love making people laugh. Money can't buy the memories of the people you've given joy to.",
        "I've been on my own, working through everyday life and learning to be happy without someone. I've also learned not to force anyone to love me, only to give my support, because I'm scared of making things worse.",
      ],
    },
    {
      id: "like",
      photo: "assets/photos/bloom.jpg",
      important: true,
      label: "What I like",
      title: "What I like about you",
      paragraphs: [
        "I like the way you teach me and correct me.",
        "I like how you speak. It's unique, in your own way.",
        "I like how you look strong outside and are still a soft girl inside.",
        "I like how you sing. It's beautiful in its own way.",
        "You're so caring and fun to talk to at the same time.",
      ],
    },
    {
      id: "promise",
      photo: "assets/photos/her-smile.jpg",
      focus: "50% 40%",
      important: true,
      label: "My honest thoughts",
      title: "My honest thoughts at last",
      paragraphs: [
        "I like how you trust me and open up to me. Bring me more of your problems. I'll listen.",
        "All I ever want is to make you smile. I don't always know how, and once, I only left you lonely.",
        "But I adore you: your playful side that makes my day, and the softness that comes out when you're tired.",
        "So I won't stop you from doing anything you want or choose. I'll just be here, supporting you in whatever you do.",
        "I want you to be free, and to be who you really are. I want you to open up more about yourself, your thoughts, your moods, the little things you keep inside.",
        "I wish I could see more of your sweet side. Hearing you call me “baby” sometimes makes me really happy. I thought I would want to hear you say you love me too.",
        "I feel kind of lonely when you leave. I have nothing to do, so I just wait until you get back.",
        "I wish I could give you a present, but you don't accept it, and that makes me a little sad. I do lose hope sometimes, and I keep asking myself: am I really making you happy?",
        "And it's okay if you'd rather not take a present. I just like making you smile.",
        "I thought I don't seem to make you happy, so this could be the last one I make for you.",
        "Whatever kind of day you have, good or bad, loud or quiet, I'll be right here, glad to have you in my life.",
      ],
    },
  ],

  // Small optional gifts. Never required.
  extras: [
    {
      id: "hug",
      song: "assets/music/bear-homesick.mp3",
      songName: "homesick · wave to earth",
      lyrics: [
        "In this cold place, where the snow hasn't melted yet\nLeaves that resemble the cold are growing, oh-oh-oh-oh, yeah\nMy freezing breath, frozen memories, oh-oh\nOh, where my house has gone, I lost my bearings",
        "Oh-oh-oh-ah\nOh-oh\nI'm lost in my dreams\nOh-I, oh-I, oh-I\n(Ah-ah)\n(I'm lost in my dreams)",
        "Erase me from here and set me free\nAll I wanted was to fly high (Ooh, oh, ah-ah)\nI can't believe my wings are broken\nAnd fell against the sky\nOh-oh-oh-ah",
        "Will you please take me home?\nA flightless feather, oh-oh-oh\nMy freezing breath, frozen memories\nFearless behavior\nIt doesn't exist in me anymore",
        "Erase me from here and set me free\nAll I wanted was to fly high (Ooh, oh, ah-ah)\nI can't believe my wings are broken\nAnd fell against the sky\nOh-oh-oh-ah",
        "Will you please take me home?\nOh-oh, oh-oh-oh-oh",
      ],
      icon: "assets/bear.svg",
      label: "a bear hug",
      title: "One bear hug",
      paragraphs: ["Redeemable anytime. No expiry date."],
    },
    {
      id: "flower",
      song: "assets/music/flower-alice.mp3",
      songName: "Alice · GDEE",
      lyrics: [
        "Oh-woah, oh",
        "'Di makaalis sa'ting nakaraan\n'Di ko maalis larawan mo sa'king isipan\nNa para bang ako'y nabihag mo (Bihag mo)",
        "Ilang buwan na rin ang dumaan (Ilang buwan)\nTandang-tanda ko pa rin kung pa'no mo 'ko tingnan kapag ika'y kinikilig\nAt kung pa'no mo napaibig (Ooh)",
        "Ang ibig kong sabihin ay (Ooh)\nHindi ko kaya nang wala ka (Ooh)\nNahihirapang makalaya (Ooh)\nPapa'no pa makakaalis (Ooh)\nKung araw-araw ka na lang namimiss? (Ooh)\nAla-ala mo'y nandito pa rin (Ooh)\nKahit na ika'y umalis",
        "'Di ko maiwasan na pagtakpan\nPilitin na ngumiti kahit nasasaktan\nNagpapakalasing para naman gumaan (Ah)\nBigat na nararamdaman\nKasalanan ko ring naging alipin ako\nUmaasa pa rin ako sa pagbalik mo\nNagawa ko na rin ang lahat\nAng kaso, balewala lang sa 'yo, woah",
        "Ilang taon na rin ang dumaan\nDapat ka nang burahin, ang kaso 'di magawang kalimutan at iwan ating nakaraan\nPalagi kong binabalikan",
        "Ang ibig kong sabihin ay (Ooh)\nHindi ko kaya nang wala ka (Ooh)\nNahihirapang makalaya (Ooh)\nPapa'no pa makakaalis (Ooh)\nKung araw-araw ka na lang namimiss? (Ooh)\nAla-ala mo'y nandito pa rin (Ooh)\nKahit na ika'y umalis",
        "Kahit na, kahit na ika'y umalis\nLagi ka, lagi ka pa ring namimiss\nKahit na, kahit na ika'y umalis\nLagi ka, lagi ka pa ring namimiss\nKahit na, kahit na ika'y umalis (Ah)\nLagi ka, lagi ka pa ring namimiss (Ah)\nKahit na, kahit na ika'y umalis\nLagi ka, lagi ka pa ring namimiss",
        "Papa'no pa makakaalis (Ooh)\nKung araw-araw ka na lang namimiss? (Ooh)\nAla-ala mo'y nandito pa rin (Ooh)\nKahit na ika'y umalis",
      ],
      icon: "assets/daisy.svg",
      label: "a flower",
      title: "A flower for you",
      paragraphs: ["This one won't wilt."],
    },
    {
      id: "heart",
      song: "assets/music/heart-i-guess-im-in-love.mp3",
      songName: "I Guess I'm In Love · Clinton Kane",
      lyrics: [
        "Oh, I'm obsessed\nWith the way your head is layin' on my chest\nHow you love the things I hate about myself that no one knows\nBut with you, I see hope again\nOh, I'm a mess\nWhen I overthink the little things in my head\nYou seem to always help me catch my breath\nBut then I lose it again\nWhen I look at you, that's the end",
        "And why do I get so nervous when I look into your eyes?\nButterflies can't stop me fallin' for you",
        "And darling, this is more than anything I felt before\nYou're everything that I want\nBut I didn't think I'd find\nSomeone who was worth the wait\nOf all the years of my heartbreak\nBut I know now I found the one I love",
        "And I love the way\nYou can never find the right things to say\nAnd you can't sit still an hour in a day\nI'm so in love, let's run away because us is enough",
        "And why do I get so nervous when I look into your eyes?\nAnd butterflies can't stop me fallin' for you",
        "And darling, this is more than anything I felt before\nYou're everything that I want\nBut I didn't think I'd find\nSomeone who was worth the wait\nOf all the years of my heartbreak\nBut I know now I found the one",
        "Come close, let me be home for anything\nGood or bad, I know it's worth it, woah, ooh-woah",
        "And darling, this is more than anything I felt before\nYou're everything that I want\nBut I didn't think I'd find\nSomeone who was worth the wait\nOf all the years of my heartbreak\nBut I know now I found the one I love",
      ],
      icon: "assets/heart.svg",
      label: "my heart",
      title: "My heart",
      paragraphs: ["Please keep it. It was already yours."],
    },
  ],

  final: {
    photo: "assets/photos/her-smile.jpg", // leave "" for no picture
    photoCaption: "my girl ♡",
    title: "My love,",
    paragraphs: [
      "I didn't choose you because you look good.",
      "I didn't fall for you because of your status or anything like that.",
      "I chose you because you're the one who stayed. Even after we argued, you didn't leave me.",
      "That's the person I want to love: someone who can tell me when I'm wrong, who cares for me and supports me when I'm sad.",
      "Your voice is beautiful, and I enjoy singing and talking with you.",
      "I don't mind what other people think, even if they don't approve, because my feelings for you are my own.",
      "I don't want you to become someone different because of me. I fell for the real you, and that's the you I want you to keep.",
      "Because if one day things go wrong and I'm no longer there, I want you to know that you are still you. Nothing in you was taken or changed. The only thing you lost is me.",
      "I hope you'll accept me as your someone in your life.",
      "I want to be a part of your happiness.",
      "I thought I always made you sad. I don't seem to make you happy, not enough to make you love me. But I'll still ask you one last time.",
      "So, will you be part of my journey in life, and be my girl?",
    ],
    signOff: "— yours, always", // used when yourName is empty
    sealHint: "seal it with love",
  },

  // Her choice, right under the final letter. She sends it to you herself.
  answer: {
    title: "So, will you be part of my journey in life, and be my girl?",
    yes: "accept ♡",
    no: "reject",
    // Accept also asks twice. The first tap shows a third button, "I like him", which
    // skips the rest. Tapping accept again shows an "okay" before the next part.
    like: "I like him",
    okay: "okay",
    acceptSure: ["Are you sure?", "Are you really sure?"],
    // Shown one by one each time she taps reject. The buttons also move to a new spot
    // each time. After the last one, the next tap on reject is final.
    sure: [
      "Are you sure?",
      "Are you really sure?",
      "Last chance. Are you sure you want to reject?",
    ],
    yesReply: "Thank you for your answer! You just made me really happy. Send it to me so I know.",
    // The page she sees if she taps reject.
    closedTitle: "Thanks for your answer.",
    closedText: "Thank you for being honest with me. I'll respect your choice. I guess it will just be a friendship.",
    share: "send it to me",
    copy: "copy my answer",
    shared: "Ready! Pick our chat and press send.",
    copied: "Copied! Now paste it in our chat and send it to me.",
    manual: "Press and hold the text below to copy it, then send it to me.",
    messageTitle: "My answer",
    yesMessage: "Yes, I'll be part of your journey, and I'll be your girl ♡",
    noMessage: "No, but thank you for asking me. Let's just be friends.",
  },

  // Music and falling lyrics on the page she sees after tapping reject.
  // The song file goes in assets/music/ (see "file"). It plays once from the start and
  // stops at "stopAt" seconds (58 = just before 0:59), fading out over the last 2 seconds.
  // The lyrics fall one line at a time, spread evenly over that time.
  closedMusic: {
    file: "assets/music/kung-ayaw-mo-na-sa-akin.mp3",
    name: "Kung Ayaw · Jan Roberts",
    volume: 0.6,
    stopAt: 58,
    lyrics: [
      "Kung ayaw mo na sa akin",
      "'Di mo na kailangang magkunwari",
      "'Di rin para dapat ipilit",
      "Kung ayaw na ngang manatili",
      "Subalit baka magbago pa ang isip mo",
      "May magagawa pa ba ako",
      "O tutuloy ka ba sa paglisan mo",
      "Paano naman ako",
      "Kaya ko naman sigurong",
      "Mag-isa",
      "'Di talaga tayo, para sa isa't isa",
      "Tadhana",
      "Sa'tin ay hindi pa nakatakda",
      "Hanggang dito na lang tayo",
      "Paalam na nga mahal ko",
    ],
  },

  // Soft background music for the last letter. It loops while she reads, and every song
  // stops as soon as the page changes.
  finalMusic: {
    file: "assets/music/final-letter.m4a",
    name: "romantic strum",
    volume: 0.4,
  },

  // The song that plays once she accepts. It plays once from the start and stops by itself,
  // and it stops too when she goes to another page.
  acceptMusic: {
    file: "assets/music/accept-cherry-flavoured.mp3",
    name: "Cherry Flavoured · The Neighbourhood",
    volume: 0.6,
  },

  // Paste your Discord webhook URL between the quotes. When it is filled in, her
  // accept or reject is sent to your channel the moment she taps it.
  // Leave it empty and the page falls back to "send it to me".
  notify: {
    // Her accept / reject goes to this channel.
    answerWebhook: "https://discord.com/api/webhooks/1580556043811946501/ApUY9uJMWX0gIms1bCjVCXTYL7UBeqFpBvl1G5uwSxttHrba2nzucXfBk7sWTkPtC9qF",
    // Her "get to know each other" information goes to this channel.
    discordWebhook: "https://discord.com/api/webhooks/1580215642857021602/R6eWgmo6czObV_n5veXAvhFt2hZNJmR4yxHuexxY9hNHWaArKyUbKDqOUKY1NmI8A-VD",
    yesPrefix: "She tapped ACCEPT ♡",
    noPrefix: "She tapped REJECT",
    yesReplyAuto: "Thank you for your answer! You just made me really happy. I already got it.",
  },

  // "Let's get to know each other". Shown after she accepts. When she submits, her
  // answers go to your Discord channel by themselves, and then she sees YOUR answer
  // for every field she filled in. Address and number are sent to you but not mirrored back.
  know: {
    title: "Let's get to know each other",
    intro: "Answer whichever you like. When you send it, you'll see my answer for each one you filled in.",
    send: "send it to me",
    copy: "copy my answers",
    empty: "Write at least one answer first.",
    sent: "Sent to me! Here's mine ♡",
    failed: "I couldn't send it by itself. Press “copy my answers” and send it to me in our chat. Here's mine ♡",
    copied: "Copied! Now paste it in our chat and send it to me.",
    manual: "Press and hold the text below to copy it, then send it to me.",
    mineTitle: "And here's mine",
    messageTitle: "Getting to know each other",
    privacy: "Your answers go only to me.",
    // Messages for the address check.
    checking: "Checking your address...",
    badAddress: "That doesn't look like a real address yet. Add your house no., street and barangay.",
    badZip: "A ZIP code has 4 digits, like 4100.",
    badPhone: "That mobile number doesn't look right. Use 09XXXXXXXXX or +639XXXXXXXXX.",
    notFound: "I couldn't find that city and province. Please check the spelling. If it's correct, press send again.",
    // Her fields. group = which of my answers is shown after she fills it in.
    fields: [
      { key: "last", label: "Last name", group: "last" },
      { key: "first", label: "First name", group: "first" },
      { key: "middle", label: "Middle name", group: "middle" },
      { key: "age", label: "Age", group: "age", type: "number" },
      { key: "hobby", label: "Hobby", group: "hobby" },
      { key: "color", label: "Favorite color", group: "color" },
      { key: "food", label: "Favorite food", group: "food" },
      { key: "address", label: "Address (house no., street, landmark, barangay)", multiline: true },
      { key: "city", label: "City or municipality" },
      { key: "province", label: "Province" },
      { key: "zip", label: "ZIP code" },
      { key: "phone", label: "Mobile number", type: "tel" },
      { key: "about", label: "Tell me more about yourself", multiline: true },
    ],
    // MY answers. Fill in the empty ones; empty ones are simply not shown.
    mine: [
      { group: "last", label: "My last name", value: "Landicho" },
      { group: "first", label: "My first name", value: "Vincent" },
      { group: "middle", label: "My middle name", value: "P." },
      { group: "age", label: "My age", value: "22" },
      { group: "hobby", label: "My hobby", value: "Gaming and watching anime" },
      { group: "color", label: "My favorite color", value: "Navy blue and light blue" },
      { group: "food", label: "My favorite food", value: "Anything, especially spicy. No seafood." },
    ],
  },
};

/* --------------------------------------------------------------------------
   2. Helpers
   -------------------------------------------------------------------------- */
const $ = (selector) => document.querySelector(selector);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Pause between animation steps (almost instant if the phone asks for less motion).
const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, reducedMotion.matches ? Math.min(ms, 60) : ms));

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Restart a CSS animation class, e.g. the little wiggle on tap.
function replayAnimation(node, className) {
  node.classList.remove(className);
  void node.offsetWidth; // forces the browser to notice the class was removed
  node.classList.add(className);
}

// Fill paragraphs that fade in one after another.
function fillParagraphs(container, paragraphs, startDelay, step) {
  container.replaceChildren(
    ...paragraphs.map((text, i) => {
      const p = el("p", "fade-line", text);
      p.style.setProperty("--delay", `${startDelay + i * step}ms`);
      return p;
    })
  );
}

// Remember opened pages if the page is refreshed (cleared when the tab closes).
const storage = {
  key: "for-my-girl",
  load() {
    try {
      return JSON.parse(sessionStorage.getItem(this.key)) || [];
    } catch {
      return [];
    }
  },
  save(ids) {
    try {
      sessionStorage.setItem(this.key, JSON.stringify(ids));
    } catch {
      /* private browsing can block storage; the site still works */
    }
  },
};

const state = {
  read: new Set(storage.load()),
  busy: false,       // true while an animation is running, to ignore extra taps
  finished: false,   // true after the final letter has been sealed
  finalShown: false, // true once the last envelope is visible in the catalogue
};

/* --------------------------------------------------------------------------
   3. Sound effects and floating hearts
   Generated in the browser, so there are no audio files and no music.
   Nothing plays until the visitor taps, and the corner button mutes it.
   -------------------------------------------------------------------------- */
const sound = {
  ctx: null,
  enabled: true,

  context() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    this.ctx = this.ctx || new AudioCtx();
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },

  // A soft paper rustle: filtered noise that fades out.
  paper(duration = 0.28) {
    const ctx = this.enabled && this.context();
    if (!ctx) return;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * (1 - t);
    }
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = 2600;
    filter.Q.value = 0.7;
    gain.gain.value = 0.16;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
  },

  tone(frequency, delay = 0, length = 0.12, volume = 0.05) {
    const ctx = this.enabled && this.context();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  },

  tap() { this.tone(390, 0, 0.09); },
  chime() {
    this.tone(523, 0, 0.5, 0.04);
    this.tone(659, 0.14, 0.5, 0.04);
    this.tone(784, 0.28, 0.7, 0.04);
  },
};

// Behind the page: flowers on both sides, plus hearts and little bears drifting up.
function setupFloatingHearts() {
  const sides = [
    ["assets/tulips.svg", "side-flower left", "6%", "92px"],
    ["assets/daisy.svg", "side-flower left", "36%", "70px"],
    ["assets/tulips.svg", "side-flower left", "66%", "80px"],
    ["assets/daisy.svg", "side-flower right", "14%", "74px"],
    ["assets/tulips.svg", "side-flower right", "44%", "90px"],
    ["assets/daisy.svg", "side-flower right", "76%", "68px"],
  ].map(([src, className, top, size], i) => {
    const flower = el("img", className);
    flower.src = src;
    flower.alt = "";
    flower.style.top = top;
    flower.style.width = size;
    flower.style.animationDelay = `${-i * 1.1}s`;
    return flower;
  });

  const floaters = [];
  if (!reducedMotion.matches) {
    for (let i = 0; i < 10; i++) {
      const heart = el("span", "floater", "♥");
      heart.style.left = `${(i * 37 + 6) % 94}%`;
      heart.style.fontSize = `${34 + ((i * 7) % 30)}px`;
      heart.style.animationDuration = `${11 + ((i * 3) % 9)}s`;
      heart.style.animationDelay = `${-i * 2.3}s`;
      floaters.push(heart);
    }
    for (let i = 0; i < 6; i++) {
      const bear = el("img", "floater floater-bear");
      bear.src = "assets/bear.svg";
      bear.alt = "";
      bear.style.left = `${(i * 53 + 14) % 90}%`;
      bear.style.width = `${70 + ((i * 9) % 40)}px`;
      bear.style.animationDuration = `${15 + ((i * 4) % 10)}s`;
      bear.style.animationDelay = `${-i * 3.7}s`;
      floaters.push(bear);
    }
  }
  $("#floaters").replaceChildren(...sides, ...floaters);
}

// A few hearts popping out of whatever was just tapped.
function burstHearts(target, parent = document.body) {
  if (reducedMotion.matches) return;
  const box = target.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    const heart = el("span", "burst", "♥");
    heart.setAttribute("aria-hidden", "true");
    heart.style.left = `${box.left + box.width / 2}px`;
    heart.style.top = `${box.top + box.height / 2}px`;
    heart.style.setProperty("--x", `${(i - 3) * 22}px`);
    heart.style.setProperty("--y", `${-50 - ((i * 29) % 50)}px`);
    heart.addEventListener("animationend", () => heart.remove());
    parent.append(heart);
  }
}

// Background song and falling lyrics for the page after "reject".
// The song plays once up to CONTENT.closedMusic.stopAt, then fades out and stops.
const music = {
  audio: null,
  rainTimer: null,
  start() {
    const cfg = CONTENT.closedMusic;
    this.stop();
    finalMusic.stop(); // the last letter's music gives way to this song
    acceptMusic.stop();
    giftSong.stop();
    if (!this.audio) {
      this.audio = new Audio(cfg.file);
      this.audio.addEventListener("timeupdate", () => this.watch());
    }
    this.audio.loop = false;
    this.audio.currentTime = 0;
    this.audio.volume = cfg.volume;
    this.audio.muted = !sound.enabled;
    // Must run straight from her tap, or phones refuse to play. A missing file is ignored.
    this.audio.play().catch(() => {});
    showNowPlaying($("#closed-playing"), cfg.name);
    this.startRain();
  },
  // Fades the song out over its last 2 seconds, then stops it at stopAt.
  watch() {
    const cfg = CONTENT.closedMusic;
    const left = cfg.stopAt - this.audio.currentTime;
    if (left <= 0) {
      this.audio.pause();
      $("#closed-playing").classList.add("is-paused");
    } else if (left < 2) {
      this.audio.volume = Math.max(0, cfg.volume * (left / 2));
    }
  },
  stop() {
    if (this.audio) this.audio.pause();
    clearTimeout(this.rainTimer);
    this.rainTimer = null;
    $("#lyric-rain").replaceChildren();
  },
  sync() {
    if (this.audio) this.audio.muted = !sound.enabled;
    $("#closed-playing").classList.toggle("is-muted", !sound.enabled);
  },
  // One line every few seconds, evenly spread over the length of the song part.
  startRain() {
    const cfg = CONTENT.closedMusic;
    if (!cfg.lyrics.length || reducedMotion.matches) return;
    const gap = (cfg.stopAt * 1000) / cfg.lyrics.length;
    let next = 0;
    const drop = () => {
      const line = el("span", "lyric", cfg.lyrics[next]);
      line.style.left = `${6 + ((next * 29) % 60)}%`;
      line.style.animationDuration = "11s";
      line.addEventListener("animationend", () => line.remove());
      $("#lyric-rain").append(line);
      next += 1;
      if (next < cfg.lyrics.length) this.rainTimer = setTimeout(drop, gap);
    };
    drop();
  },
};

// The little "now playing" bar. Bars dance while the song plays, and stop when it ends.
function showNowPlaying(box, name) {
  box.replaceChildren(
    el("span", "eq"),
    el("span", "now-playing-name", `Now playing: ${name}`)
  );
  box.firstChild.append(el("i"), el("i"), el("i"));
  box.classList.remove("is-paused", "is-muted");
  box.classList.toggle("is-muted", !sound.enabled);
  box.hidden = false;
}

// A song for the little gifts: plays while the pop-up is open, stops when it closes.
const giftSong = {
  audio: null,
  play(file, name) {
    this.stop();
    this.audio = new Audio(file);
    this.audio.volume = 0.6;
    this.audio.muted = !sound.enabled;
    if (name) showNowPlaying($("#now-playing"), name);
    this.audio.addEventListener("ended", () => $("#now-playing").classList.add("is-paused"));
    // Started straight from her tap, or phones won't allow it. A missing file is ignored.
    this.audio.play().catch(() => {});
  },
  stop() {
    if (this.audio) { this.audio.pause(); this.audio = null; }
    $("#now-playing").hidden = true;
  },
  sync() {
    if (this.audio) this.audio.muted = !sound.enabled;
    $("#now-playing").classList.toggle("is-muted", !sound.enabled);
  },
};

// Background music for the last letter.
const finalMusic = {
  audio: null,
  start() {
    const cfg = CONTENT.finalMusic;
    this.stop();
    this.audio = new Audio(cfg.file);
    this.audio.loop = true;
    this.audio.volume = cfg.volume;
    this.audio.muted = !sound.enabled;
    // Started straight from her tap, or phones won't allow it. A missing file is ignored.
    this.audio.play().catch(() => {});
    showNowPlaying($("#final-playing"), cfg.name);
  },
  stop() {
    if (this.audio) { this.audio.pause(); this.audio = null; }
    $("#final-playing").hidden = true;
  },
  sync() {
    if (this.audio) this.audio.muted = !sound.enabled;
    $("#final-playing").classList.toggle("is-muted", !sound.enabled);
  },
};

// The song after she accepts.
const acceptMusic = {
  audio: null,
  start() {
    const cfg = CONTENT.acceptMusic;
    this.stop();
    finalMusic.stop(); // the last letter's soft music gives way to this song
    giftSong.stop();
    this.audio = new Audio(cfg.file);
    this.audio.volume = cfg.volume;
    this.audio.muted = !sound.enabled;
    this.audio.addEventListener("ended", () => $("#accept-playing").classList.add("is-paused"));
    // Started straight from her tap, or phones won't allow it. A missing file is ignored.
    this.audio.play().catch(() => {});
    showNowPlaying($("#accept-playing"), cfg.name);
  },
  stop() {
    if (this.audio) { this.audio.pause(); this.audio = null; }
    $("#accept-playing").hidden = true;
  },
  sync() {
    if (this.audio) this.audio.muted = !sound.enabled;
    $("#accept-playing").classList.toggle("is-muted", !sound.enabled);
  },
};

// Stops every song. Called whenever the page changes.
function stopAllMusic() {
  music.stop();
  giftSong.stop();
  finalMusic.stop();
  acceptMusic.stop();
}

function setupSoundToggle() {
  const button = $("#sound-toggle");
  button.addEventListener("click", () => {
    sound.enabled = !sound.enabled;
    button.setAttribute("aria-pressed", String(sound.enabled));
    music.sync();
    giftSong.sync();
    finalMusic.sync();
    acceptMusic.sync();
    sound.tap();
  });
}

/* --------------------------------------------------------------------------
   4. Screens
   -------------------------------------------------------------------------- */
const screen = (name) => document.querySelector(`[data-screen="${name}"]`);

// Fade the current screen out and the next one in.
async function showScreen(name, prepare) {
  const current = document.querySelector(".screen:not([hidden])");
  const next = screen(name);

  // New page, new mood: stop every song. The closing page and the last letter start
  // their own song right from her tap, so those two are left alone.
  if (name !== "closed" && name !== "final") stopAllMusic();

  current.classList.remove("is-active");
  await wait(450);
  current.hidden = true;

  if (prepare) prepare(); // set things up while the screen is still invisible
  next.hidden = false;
  window.scrollTo(0, 0);
  void next.offsetWidth;
  next.classList.add("is-active");

  // Move focus to the new screen's heading for screen readers.
  const heading = next.querySelector("h1, h2");
  if (heading) heading.focus({ preventScroll: true });
}

/* --------------------------------------------------------------------------
   5. Envelope
   Classes on .envelope drive the animation (see style.css):
     is-unsealed  - sticker comes off
     is-open      - top flap swings open
     is-flap-back - flap moves behind the letter (halfway through the swing)
     is-out       - letter slides up
   -------------------------------------------------------------------------- */
const envelope = () => $("#envelope");

async function openEnvelope() {
  const env = envelope();
  sound.tap();
  burstHearts(env);
  env.parentElement.classList.add("is-opened"); // the bear ducks away
  env.classList.add("is-unsealed");
  await wait(280);
  sound.paper(0.35);
  env.classList.add("is-open");
  await wait(350);
  env.classList.add("is-flap-back");
  await wait(400);
  sound.paper(0.45);
  env.classList.add("is-out");
  await wait(1150);
}

async function closeEnvelope() {
  const env = envelope();
  sound.paper(0.45);
  env.classList.remove("is-out");
  await wait(900);
  sound.paper(0.35);
  env.classList.remove("is-open");
  await wait(350);
  env.classList.remove("is-flap-back");
  await wait(400);
  env.classList.remove("is-unsealed");
  env.parentElement.classList.remove("is-opened"); // the bear peeks again
  sound.tap();
  await wait(300);
}

// Jump straight to the opened state, without animating.
function setEnvelopeOpen() {
  const env = envelope();
  env.parentElement.classList.add("is-opened");
  env.classList.add("no-motion", "is-unsealed", "is-open", "is-flap-back", "is-out");
  void env.offsetWidth;
  env.classList.remove("no-motion");
}

function setupEnvelope() {
  envelope().addEventListener("click", async () => {
    if (state.busy) return;
    state.busy = true;
    $("#welcome-hint").classList.add("is-waiting");
    await openEnvelope();
    // First visit reads the letter; after the ending it goes back to the catalogue.
    if (state.finished) await showScreen("catalogue");
    else await showScreen("letter");
    state.busy = false;
  });
}

/* --------------------------------------------------------------------------
   6. Letter: each tap reveals one more portion
   -------------------------------------------------------------------------- */
let portionsShown = 0;
let lastReveal = 0;

function setupLetter() {
  const body = $("#letter-body");
  const hint = $("#letter-hint");
  const name = CONTENT.herName.trim() || CONTENT.letter.petName;
  const greeting = `${CONTENT.letter.greeting} ${name},`;
  const portions = [greeting, ...CONTENT.letter.portions];

  // All paragraphs are placed up front (invisible) so the paper never jumps.
  const lines = portions.map((text, i) => {
    const p = el("p", i === 0 ? "reveal greeting" : "reveal", text);
    p.setAttribute("aria-hidden", "true");
    return p;
  });
  body.replaceChildren(...lines);
  hint.textContent = CONTENT.letter.hintStart;

  async function advance() {
    // The short gap stops a double tap from skipping a paragraph.
    if (state.busy || Date.now() - lastReveal < 500) return;
    lastReveal = Date.now();

    if (portionsShown < lines.length) {
      // The greeting arrives together with the first paragraph.
      const count = portionsShown === 0 ? 2 : 1;
      const added = lines.slice(portionsShown, portionsShown + count);
      added.forEach((line, i) => {
        line.style.transitionDelay = `${i * 350}ms`;
        line.classList.add("is-visible");
        line.removeAttribute("aria-hidden");
      });
      portionsShown += added.length;
      sound.tap();
      added[added.length - 1].scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "nearest",
      });
      hint.textContent =
        portionsShown < lines.length ? CONTENT.letter.hintMore : CONTENT.letter.hintEnd;
    } else {
      // Fold the letter away and move to the catalogue.
      state.busy = true;
      sound.paper(0.4);
      $("#letter").classList.add("is-folding");
      await wait(500);
      await showScreen("book");
      state.busy = false;
    }
  }

  // Tapping anywhere on this screen counts.
  screen("letter").addEventListener("click", advance);
}

/* --------------------------------------------------------------------------
   6b. Book: flip through the story, then the catalogue opens
   -------------------------------------------------------------------------- */
// Splits a page's paragraphs over several book pages so nothing has to scroll.
// Paragraphs are never cut in the middle. Every part keeps the same title.
function splitForBook(page) {
  const firstBudget = page.photo ? 240 : 300; // the first part also holds the picture
  const nextBudget = 440;
  const parts = [[]];
  let used = 0;
  page.paragraphs.forEach((paragraph) => {
    const budget = parts.length === 1 ? firstBudget : nextBudget;
    const current = parts[parts.length - 1];
    if (current.length && used + paragraph.length > budget) {
      parts.push([paragraph]);
      used = paragraph.length;
    } else {
      current.push(paragraph);
      used += paragraph.length;
    }
  });
  return parts;
}

function setupBook() {
  const text = CONTENT.book;
  const book = $("#book");
  const pages = CONTENT.pages;

  // One turning sheet: a front (what she reads) and a back (seen while it swings over).
  const sheet = (extra) => {
    const leaf = el("div", "leaf");
    const front = el("div", "leaf-face leaf-front");
    const inner = el("div", `leaf-inner ${extra || ""}`.trim());
    const back = el("div", "leaf-face leaf-back");
    const backImg = el("img");
    backImg.src = "assets/daisy.svg";
    backImg.alt = "";
    back.append(backImg);
    const more = el("span", "leaf-more", "scroll down ↓");
    more.hidden = true;
    front.append(inner, more);
    // Shows a small "scroll down" tip while there is more text below.
    const check = () => { more.hidden = !(inner.scrollHeight > inner.clientHeight + inner.scrollTop + 12); };
    inner.addEventListener("scroll", check, { passive: true });
    leaf.refreshMore = check;
    leaf.append(front, back);
    return { leaf, inner };
  };

  const cover = sheet("leaf-cover");
  const coverImg = el("img");
  coverImg.src = "assets/bear.svg";
  coverImg.alt = "";
  cover.inner.append(coverImg, el("h2", "", text.coverTitle), el("p", "subtitle", text.coverText));

  // Long pages become two or more sheets with the same title.
  const storyLeaves = [];
  pages.forEach((page, i) => {
    const parts = splitForBook(page);
    parts.forEach((paragraphs, partIndex) => {
      const { leaf, inner } = sheet();
      const number = `${CONTENT.catalogue.itemNumber} ${String(i + 1).padStart(2, "0")}`;
      const tag = parts.length > 1 ? `${number} · ${partIndex + 1}/${parts.length}` : number;
      inner.append(el("span", "leaf-number", tag));
      if (partIndex === 0) {
        const img = el("img", page.photo ? "leaf-photo" : "leaf-drawing");
        img.src = page.photo || page.icon;
        img.alt = page.photo ? page.title : "";
        if (page.focus) img.style.objectPosition = page.focus;
        inner.append(img);
      }
      const body = el("div", "leaf-text");
      body.append(...paragraphs.map((p) => el("p", "", p)));
      inner.append(el("h3", "", page.title), body);
      storyLeaves.push(leaf);
    });
  });

  const end = sheet("leaf-end");
  const endImg = el("img");
  endImg.src = "assets/tulips.svg";
  endImg.alt = "";
  const openButton = el("button", "leaf-open", text.open);
  openButton.type = "button";
  end.inner.append(endImg, el("h2", "", text.endTitle), el("p", "subtitle", text.endText), openButton);

  const leaves = [cover.leaf, ...storyLeaves, end.leaf];
  book.replaceChildren(...leaves);

  let current = 0;
  let lastTurn = 0;

  function render() {
    leaves.forEach((leaf, i) => {
      const flipped = i < current;
      leaf.classList.toggle("is-flipped", flipped);
      // The sheet being turned stays on top while it swings.
      leaf.style.zIndex = flipped ? leaves.length + i : leaves.length - i;
      leaf.inert = i !== current;
    });
    leaves.forEach((leaf, i) => { if (i === current && leaf.refreshMore) setTimeout(leaf.refreshMore, 50); });
    $("#book-prev").disabled = current === 0;
    $("#book-next").disabled = current === leaves.length - 1;
    const onStory = current >= 1 && current <= storyLeaves.length;
    $("#book-count").textContent = onStory
      ? text.count.replace("{n}", current).replace("{total}", storyLeaves.length)
      : "";
  }

  function turn(direction) {
    if (Date.now() - lastTurn < 900) return;
    const next = current + direction;
    if (next < 0 || next >= leaves.length) return;
    lastTurn = Date.now();
    // Going back: the sheet that comes back must be on top before it swings.
    if (direction < 0) leaves[next].style.zIndex = leaves.length * 3;
    current = next;
    sound.paper(0.5);
    render();
    if (direction < 0) leaves[next].style.zIndex = leaves.length * 3;
  }

  $("#book-next").addEventListener("click", () => turn(1));
  $("#book-prev").addEventListener("click", () => turn(-1));

  // Swipe left for the next page, right to go back. Works with a finger or a mouse.
  let startX = null;
  let startY = 0;
  const begin = (x, y) => { startX = x; startY = y; };
  const finish = (x, y) => {
    if (startX === null) return;
    const dx = x - startX;
    const dy = y - startY;
    startX = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) turn(dx < 0 ? 1 : -1);
  };
  book.addEventListener("touchstart", (e) => begin(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  book.addEventListener("touchend", (e) => finish(e.changedTouches[0].clientX, e.changedTouches[0].clientY), { passive: true });
  book.addEventListener("touchcancel", () => { startX = null; }, { passive: true });
  book.addEventListener("mousedown", (e) => begin(e.clientX, e.clientY));
  book.addEventListener("mouseup", (e) => finish(e.clientX, e.clientY));

  document.addEventListener("keydown", (event) => {
    if (screen("book").hidden) return;
    if (event.key === "ArrowRight") turn(1);
    if (event.key === "ArrowLeft") turn(-1);
  });

  // The end: every page has been seen, so the catalogue unlocks the last letter.
  openButton.addEventListener("click", async () => {
    if (state.busy) return;
    state.busy = true;
    sound.paper(0.4);
    pages.forEach((page) => state.read.add(page.id));
    storage.save([...state.read]);
    document
      .querySelectorAll("#board .card")
      .forEach((card) => card.classList.add("is-read"));
    updateProgress();
    await showScreen("catalogue");
    state.busy = false;
  });

  render();
}

/* --------------------------------------------------------------------------
   7. Catalogue and pop-up cards
   -------------------------------------------------------------------------- */
const importantPages = () => CONTENT.pages.filter((page) => page.important);
const pagesLeft = () => importantPages().filter((page) => !state.read.has(page.id)).length;

// Builds one tappable item. Used for both the catalogue pages and the gifts.
function createItem(page, index, isExtra) {
  const item = el("li", isExtra ? "extra-item" : `board-item${page.wide ? " is-wide" : ""}`);
  item.style.setProperty("--i", index);

  const kind = page.photo ? "card-photo" : "card-drawing";
  const button = el("button", isExtra ? "extra" : `card ${kind}`);
  button.type = "button";
  button.dataset.id = page.id;

  const img = el("img");
  img.src = page.photo || page.icon;
  img.alt = "";
  if (page.focus) img.style.objectPosition = page.focus;

  if (isExtra) {
    button.append(img, el("span", "extra-label", page.label));
  } else {
    const number = `${CONTENT.catalogue.itemNumber} ${String(index + 1).padStart(2, "0")}`;
    const caption = el("span", "card-caption");
    caption.append(el("span", "card-number", number), el("span", "card-label", page.label));
    button.append(img, caption);
  }

  button.append(el("span", "read-mark", CONTENT.catalogue.readMark));
  button.classList.toggle("is-read", state.read.has(page.id));
  button.addEventListener("click", () => openNote(page, button));

  item.append(button);
  return item;
}

function buildCatalogue() {
  $("#board").replaceChildren(...CONTENT.pages.map((p, i) => createItem(p, i, false)));
  $("#extras").replaceChildren(
    ...CONTENT.extras.map((p, i) => createItem(p, CONTENT.pages.length + i, true))
  );
  updateProgress();
}

function updateProgress() {
  const total = importantPages().length;
  const left = pagesLeft();
  const text = CONTENT.catalogue;

  $("#progress").textContent =
    left === 0
      ? text.progressDone
      : text.progress.replace("{read}", total - left).replace("{total}", total);

  $("#final-waiting").textContent =
    left === 1 ? text.waitingOne : text.waitingMany.replace("{left}", left);

  if (left === 0 && !state.finalShown) revealFinalEnvelope(false);
}

function revealFinalEnvelope(announce) {
  state.finalShown = true;
  $("#final-waiting").hidden = true;
  const button = $("#final-envelope");
  button.hidden = false;

  if (announce) {
    sound.chime();
    button.classList.add("is-arriving");
    button.scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "center",
    });
    setTimeout(() => burstHearts(button), 800);
  }
}

/* The pop-up note */
let activeButton = null;
let openedAt = 0;
let closing = false;

async function openNote(note, button) {
  const dialog = $("#note-dialog");
  if (state.busy || dialog.open) return;
  state.busy = true;
  activeButton = button;

  if (note.song) giftSong.play(note.song, note.songName || "a song for you");
  sound.tap();
  replayAnimation(button, "is-tapped");
  await wait(220);

  const image = $("#note-image");
  image.src = note.photo || note.icon;
  image.alt = note.photo ? note.title : "";
  image.classList.toggle("is-drawing", !note.photo);
  $("#note-title").textContent = note.title;
  fillParagraphs($("#note-body"), note.paragraphs, 280, 320);
  const lyrics = $("#note-lyrics");
  lyrics.replaceChildren(...(note.lyrics || []).map((stanza) => el("p", "", stanza)));
  lyrics.hidden = !note.lyrics;

  dialog.classList.remove("is-closing");
  dialog.showModal();
  document.documentElement.classList.add("note-open");
  $("#note-scroll").scrollTop = 0;
  $("#note-title").focus({ preventScroll: true });
  openedAt = Date.now();
  sound.paper();
  // The hearts go inside the dialog so they show on top of it.
  burstHearts($("#note-title"), dialog);

  // Lets the phone's back gesture close the note instead of leaving the site.
  history.pushState({ note: note.id }, "");
  state.busy = false;
}

async function closeNote({ fromHistory = false } = {}) {
  const dialog = $("#note-dialog");
  if (!dialog.open || closing) return;
  closing = true;
  state.busy = true;

  if (!fromHistory && history.state && history.state.note) history.back();

  giftSong.stop();
  sound.paper(0.2);
  dialog.classList.add("is-closing");
  await wait(320);
  dialog.close(); // fires the "close" event, handled by onNoteClosed
}

// Runs however the note was closed. Marks it as read once it's put away.
async function onNoteClosed() {
  document.documentElement.classList.remove("note-open");
  const id = activeButton.dataset.id;
  const wasWaiting = !state.finalShown;
  state.read.add(id);
  storage.save([...state.read]);
  activeButton.classList.add("is-read");
  activeButton.focus({ preventScroll: true });

  closing = false;
  state.busy = false;

  if (wasWaiting && pagesLeft() === 0) {
    // Wait a moment so the last "read" mark is seen first.
    await wait(500);
    revealFinalEnvelope(true);
  }
  updateProgress();
}

function setupNoteDialog() {
  const dialog = $("#note-dialog");
  $("#note-x").addEventListener("click", () => closeNote());
  $("#note-close").addEventListener("click", () => closeNote());

  // Tapping the dim area around the note closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && Date.now() - openedAt > 450) closeNote();
  });

  // Escape key
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeNote();
  });
  dialog.addEventListener("close", onNoteClosed);

  window.addEventListener("popstate", () => closeNote({ fromHistory: true }));
}

/* --------------------------------------------------------------------------
   8. Final letter
   -------------------------------------------------------------------------- */
function fillFinalLetter() {
  const lines = CONTENT.final.paragraphs;
  fillParagraphs($("#final-body"), lines, 500, 600);
  $("#signature").style.setProperty("--delay", `${500 + lines.length * 600}ms`);
  replayAnimation($("#signature"), "fade-line");
}

function setupFinal() {
  $("#signature").textContent = CONTENT.yourName.trim()
    ? `— ${CONTENT.yourName.trim()}`
    : CONTENT.final.signOff;

  if (CONTENT.final.photo) $("#final-photo-img").src = CONTENT.final.photo;
  $("#final-photo").hidden = !CONTENT.final.photo;

  $("#final-envelope").addEventListener("click", async () => {
    if (state.busy) return;
    state.busy = true;
    stopAllMusic();
    finalMusic.start();
    sound.paper(0.45);
    $("#final-envelope").classList.remove("is-arriving");
    replayAnimation($("#final-envelope"), "is-tapped");
    await wait(300);

    await showScreen("final", fillFinalLetter);
    state.busy = false;
  });

  // Folding the letter away: back to the envelope, which closes.
  $("#seal-up").addEventListener("click", async () => {
    if (state.busy) return;
    state.busy = true;
    state.finished = true;
    sound.tap();

    await showScreen("welcome", () => {
      $("#welcome-title").textContent = CONTENT.ending.title;
      $("#welcome-subtitle").textContent = CONTENT.ending.subtitle;
      $("#welcome-hint").textContent = CONTENT.ending.hint;
      $("#welcome-hint").classList.add("is-waiting");
      envelope().setAttribute("aria-label", "Open the envelope to see the catalogue again");
      setEnvelopeOpen();
    });
    await wait(600);
    await closeEnvelope();
    $("#welcome-hint").classList.remove("is-waiting");
    state.busy = false;
  });
}

// She sends these herself. Nothing is stored or uploaded by this page.
// Connects one form's buttons. buildMessage returns the text, or null if not ready.
function setupSendForm(prefix, text, buildMessage) {
  const status = $(`#${prefix}-status`);
  const output = $(`#${prefix}-output`);

  async function copy(message) {
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = text.copied;
      output.hidden = true;
    } catch {
      // Some browsers block copying, so show the text to copy by hand.
      status.textContent = text.manual;
      output.value = message;
      output.hidden = false;
      output.select();
    }
  }

  // "send it to me" opens the phone's share menu, or copies if there isn't one.
  $(`#${prefix}-form`).addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = buildMessage();
    if (!message) return;
    sound.tap();
    if (!navigator.share) return copy(message);
    try {
      await navigator.share({ text: message });
      status.textContent = text.shared;
    } catch (error) {
      if (error.name !== "AbortError") await copy(message); // AbortError = she closed the menu
    }
  });

  $(`#${prefix}-copy`).addEventListener("click", () => {
    const message = buildMessage();
    if (!message) return;
    sound.tap();
    copy(message);
  });
}

// Sends her answer to your Discord channel by itself. Does nothing if no webhook is set.
// Returns true only if Discord accepted it.
// "answer" goes to the answers channel, "info" to the information channel.
async function notifyMe(content, channel = "info") {
  const url = (channel === "answer" ? CONTENT.notify.answerWebhook : CONTENT.notify.discordWebhook).trim();
  if (!url) return false;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

// Remembers a rejection on this device, so the link stays closed when reopened.
const closedStore = {
  key: "for-my-girl-closed",
  get() {
    try { return localStorage.getItem(this.key) === "yes"; } catch { return false; }
  },
  set(closed) {
    try {
      if (closed) localStorage.setItem(this.key, "yes");
      else localStorage.removeItem(this.key);
    } catch {
      /* private browsing can block storage; the closing page still shows */
    }
  },
};

// Puts the choice back to "not answered yet".
function resetAnswer() {
  ["yes", "no"].forEach((key) => $(`#answer-${key}`).setAttribute("aria-pressed", "false"));
  $("#answer-form").hidden = true;
  $("#after-yes").hidden = true;
  resetSure();
}

// Puts the "are you sure?" steps and the button positions back to the start.
let sureStep = 0;
let acceptStep = 0;
function resetSure() {
  sureStep = 0;
  acceptStep = 0;
  $("#answer-sure").hidden = true;
  $("#answer-buttons").classList.remove("pos-1", "pos-2", "pos-3", "is-three");
  $("#answer-like").hidden = true;
  $("#answer-okay").hidden = true;
  $("#answer-yes").hidden = false;
  $("#answer-no").hidden = false;
}

function setupAnswer() {
  const text = CONTENT.answer;

  // She said yes: show the reply, then the questions.
  function completeAccept() {
    resetSure();
    $("#answer-yes").setAttribute("aria-pressed", "true");
    $("#answer-no").setAttribute("aria-pressed", "false");
    $("#answer-reply").textContent = text.yesReply;
    $("#answer-form").hidden = false;
    $("#after-yes").hidden = false;
    acceptMusic.start();
    sound.chime();
    burstHearts($("#answer-yes"));
    notifyMe(`${CONTENT.notify.yesPrefix}
${text.yesMessage}`, "answer").then((sent) => {
      if (sent) $("#answer-reply").textContent = CONTENT.notify.yesReplyAuto;
    });
  }

  // Accept: two "are you sure?" steps. "I like him" skips straight to the next part.
  $("#answer-yes").addEventListener("click", () => {
    if (state.busy || $("#answer-yes").getAttribute("aria-pressed") === "true") return;
    sound.tap();
    const sure = $("#answer-sure");
    if (acceptStep === 0) {
      acceptStep = 1;
      sureStep = 0;
      sure.textContent = text.acceptSure[0];
      sure.hidden = false;
      $("#answer-buttons").classList.remove("pos-1", "pos-2", "pos-3");
      $("#answer-buttons").classList.add("is-three");
      $("#answer-like").hidden = false;
      return;
    }
    // Accepted again: one "okay" before the next part.
    acceptStep = 2;
    sure.textContent = text.acceptSure[1];
    sure.hidden = false;
    $("#answer-buttons").classList.remove("pos-1", "pos-2", "pos-3", "is-three");
    $("#answer-yes").hidden = true;
    $("#answer-like").hidden = true;
    $("#answer-no").hidden = true;
    $("#answer-okay").hidden = false;
  });
  $("#answer-like").addEventListener("click", () => {
    if (state.busy) return;
    completeAccept();
  });
  $("#answer-okay").addEventListener("click", () => {
    if (state.busy) return;
    completeAccept();
  });

  // Reject: close the letter and thank her. Nothing else is asked.
  $("#answer-no").addEventListener("click", async () => {
    if (state.busy) return;
    sound.tap();
    // First three taps only ask "are you sure?" and move the buttons around.
    if (sureStep < text.sure.length) {
      const sure = $("#answer-sure");
      sure.textContent = text.sure[sureStep];
      sure.hidden = false;
      sureStep += 1;
      $("#answer-buttons").classList.remove("pos-1", "pos-2", "pos-3");
      $("#answer-buttons").classList.add(`pos-${sureStep}`);
      return;
    }
    state.busy = true;
    closedStore.set(true);
    music.start();
    notifyMe(`${CONTENT.notify.noPrefix}\n${text.noMessage}`, "answer");
    await showScreen("closed", resetAnswer);
    state.busy = false;
  });

  setupSendForm("answer", text, () => `${text.messageTitle}: ${text.yesMessage}`);
  setupSendForm("closed", text, () => `${text.messageTitle}: ${text.noMessage}`);

  // Already rejected on this device: open straight onto the closing page.
  if (closedStore.get()) {
    screen("welcome").hidden = true;
    screen("welcome").classList.remove("is-active");
    screen("closed").hidden = false;
    screen("closed").classList.add("is-active");
  }
}

// "Let's get to know each other": sends her answers to you by itself, then shows hers next to mine.
function setupKnow() {
  const text = CONTENT.know;
  const wrap = $("#know-fields");

  wrap.replaceChildren(
    ...text.fields.flatMap((field) => {
      const nodes = [];
      const label = el("label", "", field.label);
      label.htmlFor = `know-${field.key}`;
      const input = field.multiline ? el("textarea") : el("input");
      if (field.multiline) input.rows = 2;
      else input.type = field.type || "text";
      if (field.type === "number") { input.min = 1; input.inputMode = "numeric"; }
      input.id = `know-${field.key}`;
      nodes.push(label, input);
      return nodes;
    })
  );

  const answered = () =>
    text.fields
      .map((field) => ({ ...field, value: $(`#know-${field.key}`).value.trim() }))
      .filter((field) => field.value);

  function buildMessage(list) {
    return [text.messageTitle, ...list.map((f) => `${f.label}: ${f.value}`)].join("\n");
  }

  // Shows my answer for each group she filled in.
  function showMine(list) {
    const groups = new Set(list.map((f) => f.group).filter(Boolean));
    const items = text.mine.filter((m) => m.value && groups.has(m.group));
    const box = $("#know-mine");
    box.replaceChildren(
      ...(items.length
        ? [el("h4", "", text.mineTitle), ...items.flatMap((m) => [el("strong", "know-mine-label", m.label), el("p", "", m.value)])]
        : [])
    );
    box.hidden = !items.length;
  }

  // Does this look like a real address? Returns a message to show, or "" if it's fine.
  function checkFormat(list) {
    const get = (key) => (list.find((f) => f.key === key) || {}).value || "";
    const address = get("address");
    if (address) {
      const words = address.split(/\s+/).filter((w) => /[a-zA-Z0-9]/.test(w));
      const letters = address.replace(/[^a-zA-Z]/g, "");
      const mashed = /(.)\1{3,}/.test(address) || (letters && !/[aeiouAEIOU]/.test(letters));
      if (words.length < 2 || address.length < 8 || mashed || !/[a-zA-Z]/.test(address)) return text.badAddress;
    }
    if (get("zip") && !/^\d{4}$/.test(get("zip"))) return text.badZip;
    const phone = get("phone").replace(/[\s-]/g, "");
    if (phone && !/^(09\d{9}|\+639\d{9}|639\d{9})$/.test(phone)) return text.badPhone;
    return "";
  }

  // Asks OpenStreetMap whether the city and province exist. Only those two are sent.
  // If the lookup can't run (offline, blocked), it never blocks her.
  async function placeExists(list) {
    const get = (key) => (list.find((f) => f.key === key) || {}).value || "";
    const city = get("city");
    const province = get("province");
    if (!city && !province) return true;
    try {
      const query = [city, province, "Philippines"].filter(Boolean).join(", ");
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ph&q=${encodeURIComponent(query)}`
      );
      if (!response.ok) return true;
      return (await response.json()).length > 0;
    } catch {
      return true;
    }
  }

  // If the place wasn't found, she can press send again to send it anyway.
  let allowUnchecked = false;
  $("#know-form").addEventListener("input", () => { allowUnchecked = false; });

  $("#know-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const list = answered();
    const status = $("#know-status");
    if (!list.length) { status.textContent = text.empty; return; }
    sound.tap();
    const problem = checkFormat(list);
    if (problem) { status.textContent = problem; return; }
    if (!allowUnchecked) {
      status.textContent = text.checking;
      if (!(await placeExists(list))) {
        allowUnchecked = true;
        status.textContent = text.notFound;
        return;
      }
    }
    const sent = await notifyMe(buildMessage(list));
    status.textContent = sent ? text.sent : text.failed;
    showMine(list);
    $("#know-copy").hidden = sent;
  });

  $("#know-copy").addEventListener("click", async () => {
    const list = answered();
    if (!list.length) { $("#know-status").textContent = text.empty; return; }
    const message = buildMessage(list);
    const output = $("#know-output");
    try {
      await navigator.clipboard.writeText(message);
      $("#know-status").textContent = text.copied;
      output.hidden = true;
    } catch {
      $("#know-status").textContent = text.manual;
      output.value = message;
      output.hidden = false;
      output.select();
    }
  });
}

/* --------------------------------------------------------------------------
   9. Start
   -------------------------------------------------------------------------- */
function fillStaticText() {
  document.querySelectorAll("[data-text]").forEach((node) => {
    const value = node.dataset.text.split(".").reduce((obj, key) => obj && obj[key], CONTENT);
    if (value !== undefined) node.textContent = value;
  });
  document.title = CONTENT.welcome.title;
}

fillStaticText();
setupFloatingHearts();
setupSoundToggle();
setupEnvelope();
setupLetter();
buildCatalogue();
setupBook();
setupNoteDialog();
setupFinal();
setupAnswer();
setupKnow();
