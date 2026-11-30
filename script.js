/* ==========================================================================
   Things I Should've Said
   1. CONTENT  - every word on the site. Edit this part freely.
   2. Helpers
   3. Sound effects
   4. Screens
   5. Envelope
   6. Letter
   7. Scrapbook and notes
   8. Final letter
   9. Start
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONTENT
   - Each string inside a "paragraphs" or "portions" list is its own paragraph.
   - Keep the quotes and commas. If your text contains a double quote,
     use the curly ones “ ” so the code doesn't break.
   -------------------------------------------------------------------------- */
const CONTENT = {
  // Optional. Add your friend's name and your own, between the quotes.
  friendName: "Wayne",
  yourName: "Kupal",

  welcome: {
    title: "Things I Should've Said",
    subtitle: "Some things are easier to write than say.",
    hint: "tap the envelope",
    address: "for you",
    peek: "okay, here goes…",
  },

  // Shown after the final letter has been folded away.
  ending: {
    title: "Thank you for reading.",
    subtitle: "Really. It means a lot that you did.",
    hint: "tap the envelope to see the notes again",
    // Link under the final letter and on the ending screen. Leave gameUrl as "" to hide both.
    gameLabel: "play my Roblox game",
    gameUrl: "https://www.roblox.com/share?code=9447e94735e28646bae90140d3eed3f1&type=ExperienceDetails&stamp=1796025830215",
  },

  // Screen 2. One tap reveals one portion.
  letter: {
    greeting: "Hey",
    portions: [
      "There are some things I've been meaning to tell you, and I didn't want them to come out wrong or turn into a joke.",
      "So I'm writing it down instead, where I can take my time with it.",
      "This isn't meant to be a big dramatic thing. It's just me trying to be honest, which I'm not always good at out loud.",
      "I left a few notes on the desk. Open them whenever you're ready.",
    ],
    hintStart: "tap the paper",
    hintMore: "tap to keep reading",
    hintEnd: "tap once more to see the desk",
  },

  desk: {
    title: "Notes on the desk",
    subtitle: "Tap any one. There's no right order.",
    progress: "{read} of {total} notes opened",
    progressDone: "You've opened all the notes.",
    waitingOne: "One last letter appears after 1 more note.",
    waitingMany: "One last letter appears after {left} more notes.",
    finalTitle: "One last letter",
    finalHint: "tap to open it",
    extrasLabel: "odds and ends (just for fun)",
    closeNote: "fold it back up",
    readMark: "read",
  },

  /* The notes on the desk.
     style:     sticky | envelope | folded | journal | stamped | clipped
     important: true  = must be opened before the final letter appears
                false = optional                                           */
  notes: [
    {
      id: "jokes",
      style: "sticky",
      important: true,
      label: "Behind my jokes",
      title: "Behind my jokes",
      paragraphs: [
        "I joke about almost everything, even things that probably deserve a straight answer.",
        "Sometimes it's because I really do want to make you laugh. That part is real.",
        "But sometimes things get serious and I don't know how to respond. A joke feels safer than saying the wrong thing, or admitting I have no idea what to say.",
        "I know that can look like I don't care. A lot of the time, I'm just stuck.",
      ],
    },
    {
      id: "care",
      style: "envelope",
      important: true,
      label: "How I show I care",
      title: "My way of showing care",
      paragraphs: [
        "I'm not good with words when something actually matters. They come out awkward, or they don't come out at all.",
        "So I usually show it in other ways: being loyal, helping out, sticking around, giving what I can.",
        "I also get that those things aren't always easy to notice. Sometimes people need to hear it, and I haven't been great at that.",
        "So, in plain words: I do care.",
      ],
    },
    {
      id: "wrong",
      style: "folded",
      important: true,
      label: "Where I went wrong",
      title: "Where I went wrong",
      paragraphs: [
        "I tend to be straightforward. But being straightforward doesn't automatically make me right.",
        "Some things I've said were careless. Some of my jokes crossed a line, and I either didn't notice or kept going.",
        "I may not have meant to hurt anyone. It still hurt, and that matters more than what I meant.",
      ],
    },
    {
      id: "responsibility",
      style: "journal",
      important: true,
      label: "No excuses",
      title: "Taking responsibility",
      paragraphs: [
        "“That's just how I am” isn't a good enough answer.",
        "Maybe I've been misunderstood sometimes. That still doesn't excuse what I got wrong.",
        "I don't want to hide behind a joke, an excuse, or a long explanation. What I said and did is on me.",
      ],
    },
    {
      id: "sorry",
      style: "stamped",
      important: true,
      label: "The apology",
      title: "I'm sorry",
      paragraphs: [
        "To you, and to anyone else I've hurt, disappointed, or made feel unimportant: I'm sorry.",
        "You deserved more care than that.",
        "I'm not asking you to say it's okay. I know an apology doesn't automatically fix everything.",
        "Feel however you feel about it, and take whatever time you need.",
      ],
    },
    {
      id: "forward",
      style: "clipped",
      important: true,
      label: "From here on",
      title: "Moving forward",
      paragraphs: [
        "I'm not trying to become a different person. What I'm doing is adding more sincerity to my actions.",
        "I'm still learning to say things clearly, understand before I react, listen when that's what's needed, and be more mindful of what I say and do.",
        "If I slip up, you can tell me. I'll try to hear it without turning it into a joke.",
      ],
    },
  ],

  // Small optional objects. Never required.
  // icon: any image file in the assets folder.
  extras: [
    {
      id: "stamp",
      icon: "assets/stamp.svg",
      label: "a stamp",
      title: "Postage",
      paragraphs: ["Cost of sending this: one slightly uncomfortable amount of honesty."],
    },
    {
      id: "clip",
      icon: "assets/paperclip.svg",
      label: "a paper clip",
      title: "A paper clip",
      paragraphs: [
        "This little thing holds it together better than I do in a serious conversation.",
        "(Yes, a joke. I think this one's allowed.)",
      ],
    },
    {
      id: "doodle",
      icon: "assets/flower.svg",
      label: "a doodle",
      title: "A doodle",
      paragraphs: ["I tried to draw you something nice. This is what happened."],
    },
  ],

  final: {
    title: "One last thing",
    paragraphs: [
      "If you got this far, thank you. You didn't have to read any of it.",
      "I haven't always treated people the way I should have, and I'm sorry for the times that included you.",
      "My jokes, my awkwardness, the way I brush things off: they might explain some of it, but they don't excuse it.",
      "Your presence matters, just as much as everyone else's. I should be able to say that without making it weird, so there it is.",
      "You don't have to reply right away, or at all. I'm not looking for a quick “it's fine.” I just wanted to say this properly for once.",
      "I'll still be me, just with more sincerity in what I do. I hope you'll be able to see it.",
    ],
    signOff: "— me",          // used when yourName is empty
    sealHint: "fold it back into the envelope",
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

// Remember opened notes if the page is refreshed (cleared when the tab closes).
const storage = {
  key: "things-i-shouldve-said",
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
  finalShown: false, // true once the last envelope is visible on the desk
};

/* --------------------------------------------------------------------------
   3. Sound effects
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

function setupSoundToggle() {
  const button = $("#sound-toggle");
  button.addEventListener("click", () => {
    sound.enabled = !sound.enabled;
    button.setAttribute("aria-pressed", String(sound.enabled));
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
  sound.tap();
  await wait(300);
}

// Jump straight to the opened state, without animating.
function setEnvelopeOpen() {
  const env = envelope();
  env.classList.add("no-motion", "is-unsealed", "is-open", "is-flap-back", "is-out");
  void env.offsetWidth;
  env.classList.remove("no-motion");
}

function setupEnvelope() {
  envelope().addEventListener("click", async () => {
    if (state.busy) return;
    state.busy = true;
    $("#welcome-hint").classList.add("is-waiting");
    $("#game-link").classList.add("is-waiting");
    await openEnvelope();
    // First visit reads the letter; after the ending it goes back to the notes.
    if (state.finished) await showScreen("desk");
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
  const name = CONTENT.friendName.trim();
  const greeting = name ? `${CONTENT.letter.greeting} ${name},` : `${CONTENT.letter.greeting},`;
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
      // Fold the letter away and move to the desk.
      state.busy = true;
      sound.paper(0.4);
      $("#letter").classList.add("is-folding");
      await wait(500);
      await showScreen("desk");
      state.busy = false;
    }
  }

  // Tapping anywhere on this screen counts.
  screen("letter").addEventListener("click", advance);
}

/* --------------------------------------------------------------------------
   7. Scrapbook and notes
   -------------------------------------------------------------------------- */
const importantNotes = () => CONTENT.notes.filter((note) => note.important);
const notesLeft = () => importantNotes().filter((note) => !state.read.has(note.id)).length;

// Builds one tappable object. Used for both the main notes and the extras.
function createDeskObject(note, index, isExtra) {
  const item = el("li", isExtra ? "extra-item" : "board-item");
  item.style.setProperty("--i", index);

  const button = el("button", isExtra ? "extra" : `object object-${note.style}`);
  button.type = "button";
  button.dataset.id = note.id;

  if (isExtra) {
    const img = el("img");
    img.src = note.icon;
    img.alt = "";
    button.append(img, el("span", "extra-label", note.label));
  } else {
    const decoration = el("span", "object-decor");
    decoration.setAttribute("aria-hidden", "true");
    button.append(decoration, el("span", "object-label", note.label));
  }

  button.append(el("span", "read-mark", CONTENT.desk.readMark));
  button.classList.toggle("is-read", state.read.has(note.id));
  button.addEventListener("click", () => openNote(note, button, isExtra));

  item.append(button);
  return item;
}

function buildDesk() {
  $("#board").replaceChildren(...CONTENT.notes.map((n, i) => createDeskObject(n, i, false)));
  $("#extras").replaceChildren(
    ...CONTENT.extras.map((n, i) => createDeskObject(n, CONTENT.notes.length + i, true))
  );
  updateProgress();
}

function updateProgress() {
  const total = importantNotes().length;
  const left = notesLeft();
  const text = CONTENT.desk;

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
  }
}

/* The pop-up note */
let activeButton = null;
let openedAt = 0;
let closing = false;

async function openNote(note, button, isExtra) {
  const dialog = $("#note-dialog");
  if (state.busy || dialog.open) return;
  state.busy = true;
  activeButton = button;

  sound.tap();
  replayAnimation(button, "is-tapped");
  await wait(220);

  $("#note-sheet").dataset.style = isExtra ? "extra" : note.style;
  $("#note-title").textContent = note.title;
  fillParagraphs($("#note-body"), note.paragraphs, 280, 320);

  dialog.classList.remove("is-closing");
  dialog.showModal();
  document.documentElement.classList.add("note-open");
  $("#note-scroll").scrollTop = 0;
  $("#note-title").focus({ preventScroll: true });
  openedAt = Date.now();
  sound.paper();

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

  if (wasWaiting && notesLeft() === 0) {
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
function setupFinal() {
  $("#signature").textContent = CONTENT.yourName.trim()
    ? `— ${CONTENT.yourName.trim()}`
    : CONTENT.final.signOff;

  const finalGameLink = $("#final-game-link");
  if (CONTENT.ending.gameUrl) {
    finalGameLink.href = CONTENT.ending.gameUrl;
    finalGameLink.hidden = false;
  }

  $("#final-envelope").addEventListener("click", async () => {
    if (state.busy) return;
    state.busy = true;
    sound.paper(0.45);
    $("#final-envelope").classList.remove("is-arriving");
    replayAnimation($("#final-envelope"), "is-tapped");
    await wait(300);

    const lines = CONTENT.final.paragraphs;
    await showScreen("final", () => {
      fillParagraphs($("#final-body"), lines, 500, 600);
      $("#signature").style.setProperty("--delay", `${500 + lines.length * 600}ms`);
      replayAnimation($("#signature"), "fade-line");
      // The game link fades in last, after the signature.
      finalGameLink.style.setProperty("--delay", `${1100 + lines.length * 600}ms`);
      replayAnimation(finalGameLink, "fade-line");
    });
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
      envelope().setAttribute("aria-label", "Open the envelope to see the notes again");
      setEnvelopeOpen();
      screen("welcome").classList.add("is-ending"); // slightly tighter layout
      // Takes up its space now (still invisible) so nothing jumps later.
      const gameLink = $("#game-link");
      if (CONTENT.ending.gameUrl) {
        gameLink.href = CONTENT.ending.gameUrl;
        gameLink.hidden = false;
      }
    });
    await wait(600);
    await closeEnvelope();
    $("#welcome-hint").classList.remove("is-waiting");
    $("#game-link").classList.remove("is-waiting");
    state.busy = false;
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
setupSoundToggle();
setupEnvelope();
setupLetter();
buildDesk();
setupNoteDialog();
setupFinal();
