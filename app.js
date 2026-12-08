/* =====================================================================
   PINK LOCKET — ο φάκελος του Rose & Lily (baby pink) ανοίγει την πρόσκληση του Golden Key (απλό HTML/CSS/JS + GSAP).

   👉 ΟΛΑ τα στοιχεία του γάμου αλλάζουν ΜΟΝΟ στο CONFIG και στα TEXTS εδώ πάνω.
   ===================================================================== */

const CONFIG = {
  lang: 'el',                     // 'el' ή 'en' (ο επισκέπτης αλλάζει από το κουμπί ΕΛ/EN)

  name1: 'Anna',                  // ⚠ επιβεβαίωσε τα ονόματα
  name2: 'Chriss',

  date: '2028-06-28',             // ΕΕΕΕ-ΜΜ-ΗΗ (το ημερολόγιο και ο κύκλος βγαίνουν αυτόματα από εδώ)
  time: '19:00',                  // ώρα μυστηρίου ΩΩ:ΛΛ

  ceremony: {
    name: 'Ιερός Ναός Αγίου Νικολάου',
    address: 'Κηφισιά, Αθήνα',
    map: '',                      // link Google Maps (κενό = αναζήτηση με όνομα + διεύθυνση)
  },
  reception: {
    name: 'Κτήμα «Ελαιώνας»',
    address: 'Κηφισιά, Αθήνα',
    time: '21:00',
    map: '',
  },

  rsvp: {
    deadline: '2028-05-31',       // ΕΕΕΕ-ΜΜ-ΗΗ (κενό = δεν εμφανίζεται)
    // Link του Google Sheet (Apps Script «Web app» …/exec) — δες rsvp-google-sheet/ΟΔΗΓΙΕΣ.md
    sheetUrl: '',                 // ⚠ νέο Google Sheet για αυτή την πρόσκληση (όχι του Golden Key)
    contacts: [                   // τηλέφωνα για όποιον θέλει να καλέσει (κενό = δεν εμφανίζεται)
      { name: 'Anna', phone: '' },
      { name: 'Chriss', phone: '' },
    ],
  },

  // Μουσική: βάλε το αρχείο στον φάκελο (π.χ. 'music.mp3'). Κενό = μόνο οι ήχοι του κλειδιού.
  music: { src: 'music.mp3', start: 41, volume: 0.7 },   // Wildest Dreams (Duomo) — όπως Anna & Chriss / Cake
};

// Φράσεις που μένουν ίδιες και στις δύο γλώσσες
const QUOTES = {
  unlock: 'Unlock Our Story',
  together: 'Our Fairytale Just Started',
};

const TEXTS = {
  el: {
    tap: 'Πατήστε τη σφραγίδα',
    marry: 'Παντρευόμαστε',
    lead: 'και θα χαρούμε πολύ να μοιραστούμε μαζί σας τη μέρα μας',
    scroll: 'Συνέχεια',
    ceremony: 'Η Τελετή', ceremonyLead: 'Το μυστήριο του γάμου μας θα τελεστεί στον',
    reception: 'Η Δεξίωση', receptionLead: 'Η γιορτή συνεχίζεται στο',
    map: 'Οδηγίες στον χάρτη', at: 'ώρα',
    countdown: 'Μετρώντας αντίστροφα', countSub: 'μέχρι το «ναι» μας',
    days: 'Ημέρες', hours: 'Ώρες', mins: 'Λεπτά', secs: 'Δευτ.', countDone: 'Η μεγάλη μέρα έφτασε!',
    rsvpTitle: 'Θα είστε μαζί μας;', rsvpBy: 'Παρακαλούμε απαντήστε έως {deadline}', rsvpBySoon: 'Παρακαλούμε επιβεβαιώστε την παρουσία σας',
    fName: 'Ονοματεπώνυμο', fYes: 'Θα έρθω', fNo: 'Δυστυχώς όχι', fGuests: 'Αριθμός ατόμων', fMsg: 'Μήνυμα στο ζευγάρι (προαιρετικό)',
    needName: 'Γράψτε το ονοματεπώνυμό σας', sendBtn: 'Επιβεβαίωση παρουσίας', sending: 'Αποστολή…',
    sendErr: 'Η αποστολή δεν ολοκληρώθηκε. Δοκιμάστε ξανά σε λίγο.', notReady: 'Η φόρμα δεν έχει συνδεθεί ακόμα.', orCall: 'Ή τηλεφωνήστε:',
    thanks: 'Ευχαριστούμε', thanksYes: 'Ανυπομονούμε να γιορτάσουμε μαζί σας!', thanksNo: 'Θα μας λείψετε! Σας ευχαριστούμε για την απάντηση.',
    another: 'Νέα απάντηση', wait: 'Σας περιμένουμε', replay: 'Ξαναδείτε την πρόσκληση',
    monthsN: ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος', 'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος'],
    months: ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'],
    wd: ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'],
    wdShort: ['ΔΕΥ', 'ΤΡΙ', 'ΤΕΤ', 'ΠΕΜ', 'ΠΑΡ', 'ΣΑΒ', 'ΚΥΡ'],
  },
  en: {
    tap: 'Tap the seal',
    marry: 'We Are Getting Married',
    lead: 'and would be delighted to share our day with you',
    scroll: 'Continue',
    ceremony: 'The Ceremony', ceremonyLead: 'Our wedding ceremony will take place at',
    reception: 'The Reception', receptionLead: 'The celebration continues at',
    map: 'Directions', at: 'at',
    countdown: 'Counting down to forever', countSub: 'until we say “I do”',
    days: 'Days', hours: 'Hours', mins: 'Minutes', secs: 'Seconds', countDone: 'The big day is here!',
    rsvpTitle: 'Will you join us?', rsvpBy: 'Kindly reply by {deadline}', rsvpBySoon: 'Kindly let us know if you can join us',
    fName: 'Full name', fYes: 'Joyfully accept', fNo: 'Regretfully decline', fGuests: 'Number of guests', fMsg: 'Message to the couple (optional)',
    needName: 'Please enter your full name', sendBtn: 'Confirm Attendance', sending: 'Sending…',
    sendErr: 'Your reply could not be sent. Please try again shortly.', notReady: 'The RSVP form is not connected yet.', orCall: 'Or call:',
    thanks: 'Thank You', thanksYes: 'We can’t wait to celebrate with you!', thanksNo: 'You will be missed! Thank you for letting us know.',
    another: 'Another reply', wait: 'We look forward to seeing you', replay: 'Replay the invitation',
    monthsN: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    wd: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    wdShort: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
  },
};

/* ===================================================================== */
/* Γεωμετρία των εικόνων (βγήκε από την επεξεργασία των εικόνων — μην αλλάζεις) */
const FLOWERS = {"lily":{"ar":0.769,"b":[[24.883,14.874,40.282,30.975],[58.404,30.758,27.793,21.444],[34.272,1.877,16.526,12.708],[7.981,27.87,14.272,10.975],[16.995,9.964,9.765,7.509],[68.92,51.336,9.765,7.509],[35.399,44.116,14.272,10.975]]},"wisteria":{"ar":0.7431,"b":[[20.837,11.071,11.685,8.683],[60.078,18.017,9.348,6.946],[81.305,55.861,10.906,8.104],[46.738,11.795,8.666,6.368]]},"roses":{"ar":1.0611,"b":[[36.119,26.502,35.005,37.143],[21.634,11.921,22.284,23.744],[31.291,59.31,17.084,18.128],[3.064,28.276,33.426,35.567],[48.747,53.793,32.776,34.68],[68.895,31.626,9.656,10.345]]},"mixed":{"ar":0.8576,"b":[[35.283,6.715,22.736,19.417],[47.925,14.644,28.774,24.676],[67.642,26.618,20.377,17.557],[28.679,20.307,14.34,12.298],[39.811,28.883,12.17,10.437],[74.057,43.204,11.321,9.709],[79.528,21.278,8.302,7.12]]}};
const CAL = { divtop: [24.42, 31.10, 51.07, 4.42], divbot: [29.77, 71.83, 41.27, 4.56], swanL: [43.94, 85.09, 11.41, 5.71], swanR: [56.24, 85.09, 11.32, 5.71] };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GREEK = /[Ͱ-Ͽἀ-῿]/;
let T = TEXTS[CONFIG.lang] || TEXTS.el;
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => (o[k] ?? ''));
const ymd = s => { const [y, m, d] = s.split('-').map(Number); return { y, m: m - 1, d }; };
const longDate = s => { const { y, m, d } = ymd(s); const wd = new Date(y, m, d).getDay(); return `${T.wd[wd]}, ${d} ${T.months[m]} ${y}`; };
const mapUrl = v => v.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.address}`)}`;

/* ---------------- ήχοι (WebAudio, χωρίς αρχεία) + προαιρετική μουσική ---------------- */
const Sound = {
  on: true, ctx: null, music: null, started: false,
  ensure() {
    // με μουσική ΔΕΝ ανοίγουμε WebAudio για τα μικρά εφέ: η δημιουργία του πάγωνε τη σελίδα ~0.5s στο άνοιγμα
    if (CONFIG.music.src) return null;
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  // η μουσική ετοιμάζεται από πριν (όσο ο καλεσμένος βλέπει τον φάκελο) → στο πάτημα μόνο play(), χωρίς κόλλημα
  prepare() {
    if (this.music || !CONFIG.music.src) return;
    const a = new Audio(CONFIG.music.src); a.loop = false; a.preload = 'auto'; a.volume = 0;
    a.addEventListener('ended', () => { try { a.currentTime = CONFIG.music.start || 0; } catch (e) {} a.play().catch(() => {}); });
    const go = () => { try { a.currentTime = CONFIG.music.start || 0; } catch (e) {} };
    if (a.readyState >= 1) go(); else a.addEventListener('loadedmetadata', go, { once: true });
    this.music = a;
  },
  firstGesture() {
    if (this.started) return; this.started = true;
    if (CONFIG.music.src && this.on) {
      this.prepare(); const a = this.music;
      a.play().then(() => gsap.to(a, { volume: CONFIG.music.volume, duration: 3 })).catch(() => {});
    }
  },
  toggle() {
    this.on = !this.on;
    if (this.music) { if (this.on) { this.music.play().catch(() => {}); gsap.to(this.music, { volume: CONFIG.music.volume, duration: 1 }); } else gsap.to(this.music, { volume: 0, duration: 0.5, onComplete: () => this.music.pause() }); }
    else if (this.on) this.firstGesture();
    return this.on;
  },
  noise(c, sec) {
    const b = c.createBuffer(1, Math.floor(c.sampleRate * sec), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = b; return s;
  },
  slide() {   // μέταλλο που γλιστράει μέσα στην κλειδαριά
    const c = this.on && this.ensure(); if (!c) return;
    const t = c.currentTime, n = this.noise(c, 0.9), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'bandpass'; f.frequency.setValueAtTime(2400, t); f.frequency.linearRampToValueAtTime(1300, t + 0.9); f.Q.value = 3;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.15); g.gain.linearRampToValueAtTime(0.05, t + 0.7); g.gain.linearRampToValueAtTime(0, t + 0.9);
    n.connect(f).connect(g).connect(c.destination); n.start(t); n.stop(t + 0.95);
  },
  click() {   // το «κλικ» του μηχανισμού
    const c = this.on && this.ensure(); if (!c) return;
    const t = c.currentTime;
    [[0, 0.5], [0.07, 0.35]].forEach(([dt, v]) => {
      const n = this.noise(c, 0.05), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'highpass'; f.frequency.value = 1800;
      g.gain.setValueAtTime(v, t + dt); g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.045);
      n.connect(f).connect(g).connect(c.destination); n.start(t + dt); n.stop(t + dt + 0.06);
    });
    [2350, 3720].forEach((fr, i) => {
      const o = c.createOscillator(), g = c.createGain(); o.frequency.value = fr;
      g.gain.setValueAtTime(0.05 / (i + 1), t + 0.07); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g).connect(c.destination); o.start(t + 0.07); o.stop(t + 0.55);
    });
  },
  chime() {   // απαλό καμπανάκι όταν ανοίγει
    const c = this.on && this.ensure(); if (!c) return;
    const t = c.currentTime;
    [1046.5, 1318.5, 1568, 2093].forEach((fr, i) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = fr;
      const s = t + i * 0.16;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.045, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 2.4);
      o.connect(g).connect(c.destination); o.start(s); o.stop(s + 2.5);
    });
  },
  paper() {   // χαρτί που ξεδιπλώνει
    const c = this.on && this.ensure(); if (!c) return;
    const t = c.currentTime, n = this.noise(c, 1.2), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'lowpass'; f.frequency.value = 3200;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.3); g.gain.linearRampToValueAtTime(0, t + 1.2);
    n.connect(f).connect(g).connect(c.destination); n.start(t); n.stop(t + 1.25);
  },
};

/* ---------------- SVG: χρυσή κλειδαριά & κλειδί ---------------- */
const SVG_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#efd595"/><stop offset=".22" stop-color="#c99a4c"/><stop offset=".45" stop-color="#8f6427"/>
    <stop offset=".62" stop-color="#d6b066"/><stop offset=".8" stop-color="#a1742d"/><stop offset="1" stop-color="#644318"/></linearGradient>
  <linearGradient id="gRim" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f4dfa6"/><stop offset=".5" stop-color="#9a6d2c"/><stop offset="1" stop-color="#5f4119"/></linearGradient>
  <radialGradient id="gPlate" cx=".42" cy=".34" r=".75">
    <stop offset="0" stop-color="#f3dda0"/><stop offset=".5" stop-color="#cfa65c"/><stop offset="1" stop-color="#8e6429"/></radialGradient>
  <radialGradient id="gHole" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#0d0702"/><stop offset="1" stop-color="#3a240c"/></radialGradient>
  <radialGradient id="gHalo"><stop offset="0" stop-color="#fff6d8" stop-opacity="1"/><stop offset=".35" stop-color="#ffd98a" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></radialGradient>
  <linearGradient id="gShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fffbe8" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="gKey" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff2c2"/><stop offset=".35" stop-color="#ddb468"/><stop offset=".7" stop-color="#966a2b"/><stop offset="1" stop-color="#e2c27f"/></linearGradient>
  <clipPath id="cLock"><path d="${'M100 6 C112 6 120 16 122 26 C140 22 160 30 166 46 C186 50 196 70 190 92 C198 110 196 140 186 160 C192 186 178 210 156 216 C146 236 124 250 100 254 C76 250 54 236 44 216 C22 210 8 186 14 160 C4 140 2 110 10 92 C4 70 14 50 34 46 C40 30 60 22 78 26 C80 16 88 6 100 6 Z'}"/></clipPath>
  <filter id="fBev" filterUnits="userSpaceOnUse" x="-10" y="-10" width="220" height="280" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="2.8" result="h"/>
    <feDiffuseLighting in="h" surfaceScale="7.5" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting>
    <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.34" k2="0" k3="0" k4="0" result="sh"/>
    <feSpecularLighting in="h" surfaceScale="7.5" specularConstant="1" specularExponent="20" lighting-color="#fff2cc" result="sp"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting>
    <feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
    <feComposite in="sh" in2="spi" operator="arithmetic" k1="0" k2="1" k3=".7" k4="0"/>
  </filter>
  <filter id="fBevS" filterUnits="userSpaceOnUse" x="-10" y="-10" width="220" height="280" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation=".8" result="h"/>
    <feDiffuseLighting in="h" surfaceScale="2.6" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="45"/></feDiffuseLighting>
    <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.36" k2="0" k3="0" k4="0" result="sh"/>
    <feSpecularLighting in="h" surfaceScale="2.6" specularConstant="1.1" specularExponent="24" lighting-color="#fff4d6" result="sp"><feDistantLight azimuth="235" elevation="38"/></feSpecularLighting>
    <feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
    <feComposite in="sh" in2="spi" operator="arithmetic" k1="0" k2="1" k3=".8" k4="0" result="lit"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="1.25" result="sb"/><feOffset in="sb" dx="1.4" dy="2" result="so"/>
    <feFlood flood-color="#241503" flood-opacity=".82"/><feComposite in2="so" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="lit"/></feMerge>
  </filter>
  <filter id="fGrain" filterUnits="userSpaceOnUse" x="0" y="0" width="200" height="260">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/>
    <feColorMatrix values="0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .08  0 0 0 -1.6 1.15"/>
  </filter>
  <filter id="fPatina" filterUnits="userSpaceOnUse" x="0" y="0" width="200" height="260">
    <feTurbulence type="fractalNoise" baseFrequency=".03 .045" numOctaves="4" seed="11"/>
    <feColorMatrix values="0 0 0 0 .27  0 0 0 0 .17  0 0 0 0 .05  0 0 0 -3.2 1.75"/>
  </filter>
  <filter id="fScratch" filterUnits="userSpaceOnUse" x="0" y="0" width="200" height="260">
    <feTurbulence type="fractalNoise" baseFrequency=".9 .012" numOctaves="2" seed="7"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 .96  0 0 0 0 .84  0 0 0 4 -2.55"/>
  </filter>
  <filter id="fHammer" filterUnits="userSpaceOnUse" x="0" y="0" width="200" height="260" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="3" seed="23" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="hm"/>
    <feDiffuseLighting in="hm" surfaceScale="2.2" diffuseConstant="1.15" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting><feColorMatrix in="l" values="0 0 0 0 .16  0 0 0 0 .09  0 0 0 0 .02  -1.7 0 0 0 1.35" result="dk"/><feColorMatrix in="l" values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .8  2.2 0 0 0 -1.75" result="lt"/><feMerge><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge>
  </filter>
  <pattern id="pHatch" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="3.2" height="3.2" fill="none"/><path d="M0 .5 H3.2" stroke="#3a2406" stroke-width=".45"/></pattern>
  <filter id="fDrop" filterUnits="userSpaceOnUse" x="-40" y="-40" width="340" height="360" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b1"/><feOffset in="b1" dy="10" result="o1"/>
    <feFlood flood-color="#462808" flood-opacity=".42"/><feComposite in2="o1" operator="in" result="s1"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b2"/><feOffset in="b2" dy="3" result="o2"/>
    <feFlood flood-color="#3c2208" flood-opacity=".45"/><feComposite in2="o2" operator="in" result="s2"/>
    <feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="fRecess" filterUnits="userSpaceOnUse" x="-10" y="-10" width="220" height="280"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="fKey" filterUnits="userSpaceOnUse" x="-6" y="-6" width="252" height="92" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="h"/>
    <feDiffuseLighting in="h" surfaceScale="2.8" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="46"/></feDiffuseLighting>
    <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.34" k2="0" k3="0" k4="0" result="sh"/>
    <feSpecularLighting in="h" surfaceScale="2.8" specularConstant="1.1" specularExponent="22" lighting-color="#fff4d6" result="sp"><feDistantLight azimuth="235" elevation="38"/></feSpecularLighting>
    <feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
    <feComposite in="sh" in2="spi" operator="arithmetic" k1="0" k2="1" k3=".8" k4="0"/>
  </filter>
  <clipPath id="cHole"><path d="M100 121 a 11 11 0 1 1 -0.01 0 Z M94 140 L 89 172 L 111 172 L 106 140 Z"/></clipPath>
  <mask id="mBow"><rect x="0" y="0" width="240" height="80" fill="#fff"/>
    <circle cx="180" cy="40" r="8.5" fill="#000"/><circle cx="204" cy="40" r="8.5" fill="#000"/><circle cx="192" cy="28" r="8.5" fill="#000"/><circle cx="192" cy="52" r="8.5" fill="#000"/>
    <circle cx="192" cy="40" r="5.5" fill="#fff"/></mask>
</defs></svg>`;

const LOCK_PATH = 'M100 6 C112 6 120 16 122 26 C140 22 160 30 166 46 C186 50 196 70 190 92 C198 110 196 140 186 160 C192 186 178 210 156 216 C146 236 124 250 100 254 C76 250 54 236 44 216 C22 210 8 186 14 160 C4 140 2 110 10 92 C4 70 14 50 34 46 C40 30 60 22 78 26 C80 16 88 6 100 6 Z';
/* Η κλειδαριά & το κλειδί «ψήνονται» σε εικόνες (τα βαριά εφέ υφής ζωγραφίζονται ΜΙΑ φορά,
   όχι σε κάθε καρέ) — έτσι κινούνται ομαλά και στο κινητό. */
const DEFS_INNER = SVG_DEFS.slice(SVG_DEFS.indexOf('<defs>'), SVG_DEFS.indexOf('</defs>') + 7);
const svgURI = (vb, body) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${DEFS_INNER}${body}</svg>`);
const HOLE = 'M100 121 a 11 11 0 1 1 -0.01 0 Z M94 140 L 89 172 L 111 172 L 106 140 Z';
function lockStaticBody() {
  const beads = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2, x = 100 + Math.cos(a) * 74, y = 132 + Math.sin(a) * 100;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.7"/>`;
  }).join('');
  const screws = [[100, 30], [100, 236], [28, 132], [172, 132]].map(([x, y], i) =>
    `<g transform="translate(${x} ${y}) rotate(${[20, -35, 70, 5][i]})"><circle r="5" fill="url(#gRim)"/><rect x="-4" y="-.8" width="8" height="1.6" rx=".6" fill="#3d2709"/></g>`).join('');
  const scroll = `<path d="M100 50 C80 46 64 58 68 76 C72 92 92 88 88 75 C86 68 78 70 80 76"/>
    <path d="M62 96 C44 98 36 116 46 128 C54 138 68 130 62 121"/>
    <path d="M58 152 C40 158 38 178 52 186 C62 191 70 180 63 174"/>
    <path d="M100 222 C86 226 70 216 72 202 C74 192 88 194 86 203"/>
    <path d="M76 112 C70 122 70 142 78 158" />`;
  const P = k => `transform="translate(100 132) scale(${k}) translate(-100 -132)"`;
  return `<g filter="url(#fDrop)"><g>
    <path d="${LOCK_PATH}" fill="url(#gRim)" stroke="#4a3010" stroke-width="1.4" filter="url(#fBev)"/>
    <path d="${LOCK_PATH}" fill="url(#gGold)" ${P(.9)} filter="url(#fBev)"/>
    <path d="${LOCK_PATH}" fill="url(#gPlate)" ${P(.78)}/>
    <g clip-path="url(#cLock)">
      <rect width="200" height="260" filter="url(#fHammer)" opacity=".5"/>
      <path d="${LOCK_PATH}" ${P(.78)} fill="url(#pHatch)" opacity=".16"/>
      <path d="${LOCK_PATH}" ${P(.78)} fill="none" stroke="#2a1804" stroke-width="8" opacity=".7" filter="url(#fRecess)"/>
      <path d="${LOCK_PATH}" ${P(.9)} fill="none" stroke="#2a1804" stroke-width="4" opacity=".55" filter="url(#fRecess)"/>
      <g fill="none" stroke="#2a1804" stroke-width="7" stroke-linecap="round" opacity=".3" filter="url(#fRecess)">${scroll}<g transform="matrix(-1 0 0 1 200 0)">${scroll}</g></g>
      <circle cx="100" cy="146" r="34" fill="#2a1804" opacity=".22" filter="url(#fRecess)"/>
      <rect width="200" height="260" filter="url(#fPatina)" opacity=".34" style="mix-blend-mode:multiply"/>
      <rect width="200" height="260" filter="url(#fGrain)" opacity=".4" style="mix-blend-mode:multiply"/>
      <rect width="200" height="260" filter="url(#fScratch)" opacity=".18"/>
    </g>
    <g fill="url(#gGold)" filter="url(#fBevS)">${beads}${screws}</g>
    <g fill="none" stroke="url(#gGold)" stroke-width="3.4" stroke-linecap="round" filter="url(#fBevS)">${scroll}<g transform="matrix(-1 0 0 1 200 0)">${scroll}</g></g>
    <circle cx="100" cy="80" r="12.5" fill="#3a2406" opacity=".35" filter="url(#fRecess)"/>
    <path d="M100 115 a 16 16 0 1 1 -0.01 0 Z" fill="none" stroke="url(#gGold)" stroke-width="3.6" filter="url(#fBevS)"/>
    <path d="${HOLE}" fill="none" stroke="#f3dca0" stroke-width="1.2" opacity=".8" transform="translate(0 1.1)"/>
    <path d="${HOLE}" fill="url(#gHole)" stroke="#2e1c06" stroke-width="1"/>
    <path d="${HOLE}" fill="none" stroke="#000" stroke-width="2.4" opacity=".55" transform="translate(.4 1.6)" clip-path="url(#cHole)"/>
    <rect x="91" y="194" width="18" height="8" rx="3" fill="url(#gRim)" filter="url(#fBevS)"/>
  </g></g>`;
}
const ROSETTE_BODY = `<g filter="url(#fBevS)">${Array.from({ length: 8 }, (_, i) => `<ellipse cx="100" cy="72" rx="3.4" ry="7.2" transform="rotate(${i * 45} 100 80)" fill="url(#gGold)"/>`).join('')}<circle cx="100" cy="80" r="4.6" fill="url(#gRim)"/></g>`;
// ελαφριά επικάλυψη (χωρίς φίλτρα): φως στην κλειδαρότρυπα + γυαλάδα
const LOCK_OVERLAY = `<svg class="lk-ov" viewBox="0 0 200 260" aria-hidden="true">
  <path class="kh-glow" d="${HOLE}" fill="#ffe2a0" opacity="0"/>
  <circle class="kh-halo" cx="100" cy="146" r="46" fill="url(#gHalo)" opacity="0"/>
  <g clip-path="url(#cLock)"><rect class="shine" x="-90" y="-20" width="60" height="300" fill="url(#gShine)" transform="skewX(-18)" opacity=".7"/></g>
</svg>`;
// Έτοιμες εικόνες (ψημένες από τα SVG παραπάνω) — το κινητό δεν χρειάζεται να ζωγραφίσει τίποτα βαρύ.
// Για να ξαναφτιαχτούν από τα SVG: LOCK_IMG = svgURI('-30 -30 260 330', lockStaticBody()), ROSE_IMG = svgURI('84 64 32 32', ROSETTE_BODY), KEY_IMG = svgURI('-20 -20 280 130', KEY_BODY).
let LOCK_IMG = 'img/lock.webp', ROSE_IMG = 'img/rosette.webp', KEY_IMG = 'img/key.webp';
function lockHalfHTML() {
  return `<img class="lk-img" src="${LOCK_IMG}" alt="" draggable="false"><img class="ros" src="${ROSE_IMG}" alt="" draggable="false">${LOCK_OVERLAY}`;
}
const KEY_BODY = `<g filter="url(#fDrop)"><g filter="url(#fKey)">
  <path d="M6 40 V65 H13 V58 H19 V65 H29 V53 H23 V47 H33 V40 Z" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1"/>
  <rect x="2" y="35.5" width="150" height="9" rx="4.5" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1"/>
  <path d="M40 38 H128" stroke="#fff4cf" stroke-width="1" opacity=".7"/>
  <rect x="132" y="30" width="7" height="20" rx="2.5" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1"/>
  <rect x="143" y="32.5" width="6" height="15" rx="2.5" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1"/>
  <ellipse cx="155" cy="40" rx="5" ry="7" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1"/>
  <g mask="url(#mBow)"><circle cx="192" cy="40" r="33" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1.2"/></g>
  <circle cx="192" cy="40" r="28.5" fill="none" stroke="#7a5420" stroke-width="1" opacity=".7"/>
  <circle cx="192" cy="40" r="22" fill="none" stroke="#7a5420" stroke-width=".8" opacity=".55"/>
  <circle cx="227" cy="40" r="4.5" fill="url(#gKey)" stroke="#5b3d15" stroke-width="1"/>
  <circle cx="192" cy="5.5" r="3" fill="url(#gKey)" stroke="#5b3d15" stroke-width=".8"/><circle cx="192" cy="74.5" r="3" fill="url(#gKey)" stroke="#5b3d15" stroke-width=".8"/>
  <path d="M170 18 Q192 12 214 18" fill="none" stroke="#fff4cf" stroke-width="1.2" opacity=".75"/>
</g></g>`;
function keyHTML() {
  return `<img class="key-img" src="${KEY_IMG}" alt="" draggable="false">`;
}

/* ---------------- κείμενα ---------------- */
function applyTexts() {
  document.documentElement.lang = CONFIG.lang;
  const put = (el, s) => { el.textContent = s; el.classList.toggle('gr', GREEK.test(s)); };
  $$('[data-t]').forEach(el => put(el, T[el.dataset.t] || ''));
  $$('[data-q]').forEach(el => put(el, QUOTES[el.dataset.q] || ''));
  $$('.n1').forEach(el => (el.textContent = CONFIG.name1));
  $$('.n2').forEach(el => (el.textContent = CONFIG.name2));
  $('#lang').textContent = CONFIG.lang === 'el' ? 'EN' : 'ΕΛ';
  // ημερολόγιο
  const { y, m } = ymd(CONFIG.date);
  put($('.ct-m'), T.monthsN[m]); $('.ct-y').textContent = y;
  $('.cal-wd').innerHTML = T.wdShort.map(d => `<span>${d}</span>`).join('');
  $('.cap-date').textContent = longDate(CONFIG.date);
  $('.cap-time').textContent = CONFIG.time ? ` · ${CONFIG.time}` : '';
  // χώροι
  [['#v-ceremony', CONFIG.ceremony, CONFIG.time], ['#v-reception', CONFIG.reception, CONFIG.reception.time]].forEach(([id, v, tm]) => {
    const el = $(id);
    $('.v-name', el).textContent = v.name;
    $('.v-time', el).textContent = tm ? `${T.at} ${tm}` : '';
    $('.v-addr', el).textContent = v.address;
    $('.map', el).href = mapUrl(v);
  });
  // RSVP
  const dl = CONFIG.rsvp.deadline;
  $('.rsvp-by').textContent = dl ? fill(T.rsvpBy, { deadline: (() => { const p = ymd(dl); return `${p.d} ${T.months[p.m]} ${p.y}`; })() }) : T.rsvpBySoon;
  const cs = CONFIG.rsvp.contacts.filter(c => c.phone);
  $('.call').innerHTML = cs.length ? `${T.orCall} ` + cs.map(c => `<a href="tel:${c.phone.replace(/[^\d+]/g, '')}">${c.name}</a>`).join(' · ') : '';
}

/* ---------------- λουλούδια: βάση (κλαδιά/φύλλα) + μπουμπούκια που ανθίζουν ---------------- */
function buildFlowers(root = document) {
  $$('.fl', root).forEach(fl => {
    if (fl.firstChild) return;
    const f = FLOWERS[fl.dataset.f], k = fl.dataset.f;
    const inner = document.createElement('div'); inner.className = 'flw' + (fl.dataset.flip ? ' flip' : '');
    inner.style.aspectRatio = f.ar;
    inner.innerHTML = `<img class="base" src="img/${k}-base.webp" alt="" decoding="async">` +
      f.b.map((b, i) => `<img class="bl" src="img/${k}-b${i}.webp" alt="" decoding="async" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%">`).join('');
    fl.appendChild(inner);
  });
}
// σημείο απ' όπου «φυτρώνει» κάθε λουλούδι (σε συντεταγμένες της εικόνας)
const ROOT = { tl: '0% 0%', tr: '0% 0%', bl: '0% 100%', br: '0% 100%', tr2: '100% 0%', bl2: '0% 100%', tl3: '0% 0%', tr3: '100% 0%', br3: '0% 100%' };
function bloomTl(fl, delay = 0) {
  const base = $('.base', fl), buds = $$('.bl', fl), pos = fl.dataset.pos, hang = fl.dataset.f === 'wisteria';
  const at = ROOT[pos] || '50% 100%';
  const tl = gsap.timeline({ delay });
  if (RM) { gsap.set([base, ...buds], { clearProps: 'all', opacity: 1 }); return tl; }
  tl.set(fl, { opacity: 1 });
  // απαλό fade: πρώτα κλαδιά & φύλλα, μετά τα άνθη ένα-ένα
  tl.fromTo(base, { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power1.inOut' });
  buds.forEach((b, i) => {
    tl.fromTo(b, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power1.out' }, 0.5 + i * 0.22);
  });
  return tl;
}
function swayLoops(root) {
  return $$('.fl', root).map((fl, i) => {
    const hang = fl.dataset.f === 'wisteria', pos = fl.dataset.pos;
    const origin = { tl: '0% 0%', tr: '100% 0%', bl: '0% 100%', br: '100% 100%', tr2: '100% 0%', bl2: '0% 100%', tl3: '0% 0%', tr3: '100% 0%', br3: '100% 100%' }[pos];
    const amp = hang ? 1.4 : 0.7;
    return gsap.fromTo(fl, { rotation: -amp * (i % 2 ? 1 : -1) }, { rotation: amp * (i % 2 ? 1 : -1), duration: hang ? 5.5 + i : 6.5 + i, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: origin, paused: true });
  });
}

/* ---------------- κλαδάκια που μεγαλώνουν στις άκρες του χαρτιού ---------------- */
function buildVines() {
  const svg = $('.vines'), p = $('#paper'), w = p.clientWidth, h = p.clientHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const L = [
    `M 4 ${h - 4} C ${w * 0.05} ${h * 0.86}, ${w * 0.01} ${h * 0.76}, ${w * 0.06} ${h * 0.66} S ${w * 0.1} ${h * 0.6}, ${w * 0.07} ${h * 0.57}`,
    `M 4 ${h - 4} C ${w * 0.16} ${h - 10}, ${w * 0.26} ${h - 2}, ${w * 0.36} ${h - 12} S ${w * 0.44} ${h - 22}, ${w * 0.41} ${h - 26}`,
    `M 4 4 C ${w * 0.14} ${h * 0.012}, ${w * 0.26} ${h * 0.03}, ${w * 0.33} ${h * 0.02} S ${w * 0.4} ${h * 0.045}, ${w * 0.37} ${h * 0.055}`,
    `M 4 4 C ${w * 0.03} ${h * 0.1}, ${w * 0.01} ${h * 0.2}, ${w * 0.045} ${h * 0.3} S ${w * 0.06} ${h * 0.36}, ${w * 0.035} ${h * 0.37}`,
  ];
  const mirror = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(w - +x).toFixed(1)} ${y}`);
  const paths = [...L, ...L.map(mirror)];
  // υφή φύλλων: βαθμίδα (σκούρο κάτω / φωτεινό πάνω) + λεπτή γυαλάδα + κεντρικό νεύρο και πλάγια νευράκια
  const defs = `<defs>
    <linearGradient id="lfG" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#b9c493"/><stop offset=".48" stop-color="#93a26c"/><stop offset="1" stop-color="#66774a"/></linearGradient>
    <radialGradient id="lfH" cx=".38" cy=".3" r=".55"><stop offset="0" stop-color="#f4f6dc" stop-opacity=".55"/><stop offset="1" stop-color="#f4f6dc" stop-opacity="0"/></radialGradient>
  </defs>`;
  svg.innerHTML = defs + paths.map(d => `<path class="vine" d="${d}"/>`).join('') + '<g class="leaves"></g>';
  const g = $('.leaves', svg);
  $$('.vine', svg).forEach((path, pi) => {
    const len = path.getTotalLength(); path.dataset.len = len;
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    const n = Math.max(3, Math.round(len / 34));
    for (let i = 1; i <= n; i++) {
      const at = (i / (n + 0.6)) * len, pt = path.getPointAtLength(at), pt2 = path.getPointAtLength(Math.min(len, at + 1));
      const ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI + (i % 2 ? -55 : 55) + (i % 3) * 8;
      const s = 0.75 + ((i * 37 + pi * 11) % 10) / 22;
      const NS = 'http://www.w3.org/2000/svg', wrap = document.createElementNS(NS, 'g'), leaf = document.createElementNS(NS, 'g');
      leaf.innerHTML = '<path class="lf" d="M0 0 C 4 -4.8, 11 -5, 15.5 0 C 11 4.4, 4 4.6, 0 0 Z"/>'
        + '<path class="lfh" d="M0 0 C 4 -4.8, 11 -5, 15.5 0 C 11 4.4, 4 4.6, 0 0 Z"/>'
        + '<path class="lfv" d="M0.6 0 Q 8 -0.7 14.6 0 M4.5 -0.3 L 6.6 -2.6 M8 -0.5 L 10.2 -2.9 M11 -0.4 L 12.6 -2.2 M5.2 0.1 L 7.2 2.3 M8.8 0 L 10.8 2.4"/>';
      leaf.setAttribute('class', 'leaf'); leaf.dataset.at = (at / len).toFixed(3); leaf.dataset.v = pi;
      wrap.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(0)}) scale(${s.toFixed(2)})`);
      wrap.appendChild(leaf); g.appendChild(wrap);
    }
  });
}
function vinesTl() {
  // ελαφριά εκδοχή για κινητά: τα κλαδάκια είναι ήδη σχεδιασμένα και απλώς εμφανίζονται (fade σε δικό τους layer),
  // αντί να «ζωγραφίζονται» — το SVG δεν ξαναζωγραφίζεται σε κάθε frame
  $$('.vine').forEach(p => (p.style.strokeDashoffset = 0));
  $$('.leaf').forEach(l => (l.style.opacity = 0.9));
  return gsap.timeline().fromTo('.vines', { opacity: 0 }, { opacity: 1, duration: 2.2, ease: 'sine.inOut', force3D: true });
}
function vinesTlDraw() {
  const tl = gsap.timeline();
  $$('.vine').forEach((p, i) => {
    const d = 2.4, t0 = (i % 4) * 0.15;
    tl.to(p, { strokeDashoffset: 0, duration: d, ease: 'power1.inOut' }, t0);
    $$(`.leaf[data-v="${i}"]`).forEach(l => tl.fromTo(l, { opacity: 0, scale: 0.01, transformOrigin: '0% 50%' }, { opacity: 0.9, scale: 1, duration: 0.6, ease: 'back.out(2)' }, t0 + +l.dataset.at * d));
  });
  return tl;
}

/* ---------------- χρυσές κουκκίδες φωτός ---------------- */
function addDots(el, n) {
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i'); d.className = 'dot';
    const s = 2 + Math.random() * 3;
    d.style.cssText = `left:${(5 + Math.random() * 90).toFixed(1)}%;top:${(10 + Math.random() * 85).toFixed(1)}%;width:${s}px;height:${s}px;--d:${(9 + Math.random() * 9).toFixed(1)}s;--dl:-${(Math.random() * 12).toFixed(1)}s;--x:${(Math.random() * 40 - 20).toFixed(0)}px`;
    el.appendChild(d);
  }
}

/* =====================================================================
   ΣΚΗΝΗ 1 — η κλειδαριά
   ===================================================================== */
const Intro = { done: false, busy: false, g: {} };
const rnd = (a, b) => a + Math.random() * (b - a);
const S = {};
const ENV_R = 1504 / 986;          // αναλογία ύψους/πλάτους του φακέλου (img/closed.webp)
function sizes() {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  S.vw = vw; S.vh = vh;
  S.cw = Math.min(vw * 0.9, 440);
  S.fh = Math.min(S.cw * 1.5, vh * 0.86);
  S.top = Math.max(10, (vh - S.fh) / 2);
  S.ew = Math.min(vw * 0.7, (vh * 0.6) / ENV_R, 400);
  S.eh = S.ew * ENV_R;
  const r = document.documentElement.style;
  r.setProperty('--cw', S.cw + 'px'); r.setProperty('--fh', S.fh + 'px'); r.setProperty('--top', S.top + 'px');
  r.setProperty('--ew', S.ew + 'px'); r.setProperty('--eh', S.eh + 'px');
}
function placeCardInEnvelope() {
  const s0 = (0.84 * S.ew) / S.cw;
  gsap.set('#icard', { y: 0.04 * S.eh, scale: s0, transformOrigin: '50% 50%' });
}
function petals() {
  if (RM) return;
  const n = S.vw < 700 ? 7 : 12;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div'), kind = Math.random(), isFlower = kind < 0.12, s = isFlower ? rnd(24, 38) : rnd(14, 24);
    p.className = 'petal';
    p.style.cssText = `--x:${rnd(-4, 100)}vw;--s:${s}px;--d:${rnd(16, 28)}s;--dl:${rnd(-28, 0)}s;--r:${rnd(5, 10)}s;--sw:${rnd(-14, 14)}vw;--o:${rnd(.55, .9)}`;
    p.innerHTML = `<img src="img/${isFlower ? 'rose' : kind < 0.48 ? 'rpetal1' : kind < 0.74 ? 'rpetal2' : 'rpetal3'}.webp" alt="">`;
    $('#petals').appendChild(p);
  }
}
function preload(srcs) {
  return Promise.all(srcs.map(src => new Promise(res => {
    const im = new Image(); im.onload = im.onerror = () => (im.decode ? im.decode().catch(() => {}).then(res) : res()); im.src = src;
  })));
}
async function initIntro() {
  sizes(); placeCardInEnvelope();
  gsap.set(['#stage', '#hint'], { opacity: 0 });
  addEventListener('resize', () => { if (!Intro.busy) { sizes(); placeCardInEnvelope(); } });
  const go = e => { e && e.preventDefault(); Sound.firstGesture(); open(); };
  $('#seal').addEventListener('click', go);
  $('#stage').addEventListener('click', go);
  await Promise.race([preload(['img/closed.webp', 'img/envelope.webp', 'img/seal.webp', 'img/lining.webp', 'img/bottomflap.webp', 'img/bg-flowers.webp', 'img/corner-tl.webp', 'img/corner-br.webp']), new Promise(r => setTimeout(r, 6000))]);
  // πρώτα να είναι έτοιμα γραμματοσειρές + 2 καρέ ζωγραφισμένα, μετά ξεκινά η κίνηση (όχι κόλλημα στην αρχή)
  if (document.fonts && document.fonts.ready) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
  await Promise.race([new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), new Promise(r => setTimeout(r, 400))]);
  if (Intro.busy) return;
  gsap.to('#stage', { opacity: 1, duration: 1.4, ease: 'power2.out' });
  gsap.to('#hint', { opacity: 1, duration: 1, delay: 1.2 });
  gsap.fromTo('.shine', { backgroundPosition: '160% 0' }, { backgroundPosition: '-60% 0', duration: 1.6, delay: 1.8, ease: 'power1.inOut' });
  setTimeout(() => { if (!Intro.busy) petals(); }, 1500);      // τα πέταλα αρχίζουν να πέφτουν αφού φανεί ο φάκελος
  $('#stage').classList.add('bob');
  // όσο ο καλεσμένος κοιτά τον φάκελο: ετοιμάζονται ήσυχα η μουσική και η πρώτη σελίδα της πρόσκλησης (κάτω από τον φάκελο)
  const idle = window.requestIdleCallback || (f => setTimeout(f, 50));
  setTimeout(() => idle(() => { if (!Intro.busy) Sound.prepare(); }), 1200);
  setTimeout(() => idle(() => {
    if (Intro.busy || Intro.inviteTl) return;
    $('#main').style.visibility = '';
    if (!$('.vines .vine')) buildVines();
    Intro.inviteTl = buildInvite();
  }), 2600);
}
// το ορθογώνιο του χαρτιού της 1ης σελίδας (εκεί «προσγειώνεται» η κάρτα του φακέλου)
function paperRect() {
  const r = $('#s-invite').getBoundingClientRect(), i = innerWidth >= 561 ? 14 : 10;
  return { left: r.left + i, top: r.top + i, width: r.width - 2 * i, height: r.height - 2 * i };
}
function open() {
  if (Intro.busy) return; Intro.busy = true;
  gsap.killTweensOf('#hint'); gsap.set('#hint', { opacity: 0, visibility: 'hidden' });
  const st = $('#stage'), y0 = new DOMMatrix(getComputedStyle(st).transform).m42 || 0;
  st.classList.remove('bob');
  gsap.set(st, { opacity: 1, y: y0 });
  gsap.to(st, { y: 0, duration: 0.5 });
  const E = S.eh, vh = S.vh, D = -0.75;
  const tl = Intro.tl = gsap.timeline({ onComplete: handoff });
  const flap = (sel, prop, to, at, dur) => {
    tl.to(sel, { [prop]: to, duration: dur, ease: 'power2.inOut', force3D: true }, at)
      .set(sel, { zIndex: 3 }, at + dur / 2);
  };
  // 1. λάμψη στη σφραγίδα
  tl.fromTo('.flash', { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, 0)
    .add(() => Sound.chime(), 0.35)
    .add(() => $('#intro').classList.add('opening'), 0.75)        // παύση των λουλουδιών/πετάλων — μετά τη λάμψη, όχι πάνω στο πάτημα
    .set(['.closed', '#seal'], { opacity: 0 }, 0.42)
    .to('.flash', { opacity: 0, scale: 1.35, duration: 1.2, ease: 'power2.inOut' }, 0.5)
    .to('.glow', { opacity: 1, duration: 1.4 }, 0.5);
  // 2. ανοίγουν τα φύλλα (μέσα baby pink)
  flap('.flap.top', 'rotationX', 180, 1.25 + D, 1.35);
  tl.set('.whole', { opacity: 0 }, 2.25 + D);
  flap('.flap.left', 'rotationY', -180, 2.25 + D, 1.15);
  flap('.flap.right', 'rotationY', 180, 2.6 + D, 1.15);
  flap('.flap.bottom', 'rotationX', -180, 2.95 + D, 1.15);
  // 3. η κάρτα ανεβαίνει, ο φάκελος κατεβαίνει και φεύγει
  tl.add(() => Sound.paper(), 3.6 + D)
    .to('#icard', { y: 0, scale: 0.965, duration: 2.9, ease: 'power2.inOut' }, 3.55 + D)
    .to('.envp', { y: vh / 2 + 1.3 * E, duration: 3.0, ease: 'power1.inOut' }, 3.6 + D)
    .to('.glow', { opacity: 0, duration: 1.2 }, 4.8 + D);
  // 4. η κάρτα ανοίγει σε όλη την οθόνη και γίνεται η πρώτη σελίδα της πρόσκλησης
  tl.add(() => {
    const r = paperRect(), c = $('#icard'), b = c.getBoundingClientRect();
    // η κάρτα παίρνει το τελικό μέγεθος αμέσως και ξεκινά «μικρή» με transform → ομαλό zoom χωρίς relayout
    gsap.set(c, { clearProps: 'transform', left: r.left, top: r.top, width: r.width, height: r.height });
    gsap.fromTo(c, { x: b.left - r.left, y: b.top - r.top, scaleX: b.width / r.width, scaleY: b.height / r.height, transformOrigin: '0 0', force3D: true },
      { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1.5, ease: 'power3.inOut' });
    gsap.to('.icframe', { opacity: 0, duration: 0.9 });
    gsap.to('.ibg, #petals', { opacity: 0, duration: 1.5, ease: 'power1.inOut' });
  }, 6.5 + D)
    .to({}, { duration: 1.55 });
  if (RM) tl.timeScale(2.5);
}
function handoff() {
  Intro.done = true;
  showMain();
  gsap.to('#intro', { opacity: 0, duration: 0.6, ease: 'power1.inOut', onComplete: () => { const i = $('#intro'); if (i) i.remove(); } });
}

/* =====================================================================
   ΣΚΗΝΕΣ 2–3 — χαρτί, λουλούδια, ανακοίνωση
   ===================================================================== */
function showMain() {
  $('#main').style.visibility = '';
  document.body.classList.remove('locked');
  $('#main').removeAttribute('aria-hidden');
  scrollTo(0, 0);
  if (!$('.vines .vine')) buildVines();
  playInvite();
}
let inviteLoops = [];
function prepInvite() {
  gsap.set('#paper', { scaleY: 0.035, opacity: 0, transformOrigin: '50% 50%', willChange: 'transform' });
  gsap.set('#s-invite .fl, #s-invite .announce > *, #s-invite .cue', { opacity: 0 });
  gsap.set('#s-invite .bl', { opacity: 0 });
  gsap.set('.names', { opacity: 0 });
  $$('.frame rect').forEach(r => { r.style.strokeDasharray = 400; r.style.strokeDashoffset = 400; });
  $$('.flourish path').forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
}
function playInvite() {
  const tl = Intro.inviteTl || buildInvite();
  if (tl) tl.play();
}
function buildInvite() {
  const tl = gsap.timeline({ delay: 0.3, paused: true });
  if (RM) { gsap.set('#paper, #s-invite .fl, #s-invite .bl, #s-invite .announce > *, #s-invite .cue', { clearProps: 'all', opacity: 1 }); gsap.set('.names', { clipPath: 'none' }); $$('.flourish path, .frame rect, .vine').forEach(p => (p.style.strokeDashoffset = 0)); return; }
  tl.set('#paper', { opacity: 1, clearProps: 'transform,willChange' }, 0)
    .set('#s-invite .frame rect', { strokeDashoffset: 0 }, 0)
    .fromTo('#s-invite .frame', { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'sine.inOut', force3D: true }, 0.4)
    .add(vinesTl().timeScale(1.8), 1.2);
  // λουλούδια: πρώτα κάτω, μετά η γλυσίνη από πάνω
  const fl = $$('#s-invite .fl');
  const fast = f => bloomTl(f).timeScale(1.8);
  tl.add(fast(fl[2]), 1.3).add(fast(fl[3]), 1.45).add(fast(fl[0]), 1.7).add(fast(fl[1]), 1.85);
  // κείμενο
  tl.fromTo('.a1', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.6, ease: 'power2.out' }, 3.2)
    // «Παντρευόμαστε» και τα ονόματα: απαλό fade-in
    .fromTo('.a2', { opacity: 0 }, { opacity: 1, duration: 2.2, ease: 'sine.inOut' }, 4.0)
    .fromTo('.names .n1', { opacity: 0 }, { opacity: 1, duration: 2.4, ease: 'sine.inOut' }, 4.8)
    .set('.names', { opacity: 1 }, 4.8)
    .fromTo('.names .amp', { opacity: 0 }, { opacity: 1, duration: 2, ease: 'sine.inOut' }, 5.5)
    .fromTo('.names .n2', { opacity: 0 }, { opacity: 1, duration: 2.4, ease: 'sine.inOut' }, 6.0)
    .set('.flourish:not(.ty)', { opacity: 1 }, 6.8)
    .to('.flourish:not(.ty) path', { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, 6.8)
    .fromTo('.a3', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.4 }, 7.8)
    .fromTo('#s-invite .cue', { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 1 }, 9.0)
    .add(() => { inviteLoops = swayLoops($('#s-invite')); inviteLoops.forEach(l => l.play()); sectionLoops['s-invite'] = inviteLoops; })
    .add(() => AutoScroll.start(), 11.2);
  return tl;
}

/* =====================================================================
   ΣΚΗΝΗ 4–5 — ημερολόγιο, κύκλος στις 28, λίμνη με κύκνους
   ===================================================================== */
function buildCalendar() {
  const { y, m, d } = ymd(CONFIG.date);
  const first = (new Date(y, m, 1).getDay() + 6) % 7;     // Δευτέρα = 0
  const days = new Date(y, m + 1, 0).getDate();
  const rows = Math.ceil((first + days) / 7);
  const grid = $('.cal-grid'); grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
  let h = '';
  for (let r = 0; r < rows; r++) {
    h += `<div class="row" role="row">`;
    for (let c = 0; c < 7; c++) { const n = r * 7 + c - first + 1; h += `<span role="gridcell"${n === d ? ' class="the-day"' : ''}${n >= 1 && n <= days ? ` data-d="${n}"` : ''}>${n >= 1 && n <= days ? n : ''}</span>`; }
    h += `</div>`;
  }
  grid.innerHTML = h;
  const set = (el, a) => Object.assign(el.style, { left: `${a[0]}%`, top: `${a[1]}%`, width: `${a[2]}%`, height: `${a[3]}%` });
  set($('.cal-div.top'), CAL.divtop); set($('.cal-div.bot'), CAL.divbot);
  set($('.swan.l'), CAL.swanL); set($('.swan.r'), CAL.swanR);
}
// χειρόγραφος κύκλος: ξεκινά πάνω δεξιά και γράφεται δεξιόστροφα
function circlePath() {
  const cal = $('#cal'), cell = $('.the-day'); if (!cell) return;
  const cr = cal.getBoundingClientRect(), r = cell.getBoundingClientRect();
  const W = cal.clientWidth, sc = W / cr.width;   // διορθώνει για scale της «κάμερας»
  const cx = (r.left + r.width / 2 - cr.left) * sc, cy = (r.top + r.height / 2 - cr.top) * sc;
  const rx = W * 0.052, ry = W * 0.04;
  const pts = [];
  const a0 = -0.75, span = Math.PI * 2 + 0.55;
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, a = a0 + span * t;
    const wob = 1 + 0.045 * Math.sin(a * 3 + 0.7) + 0.02 * Math.sin(a * 5 + 2) + 0.07 * t;
    pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob - t * W * 0.004]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {   // Catmull-Rom → Bézier
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)}, ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  const svg = $('.cal-circle'); svg.setAttribute('viewBox', `0 0 ${W} ${cal.clientHeight}`);
  $$('path', svg).forEach(p => p.setAttribute('d', d));
  $('.ink', svg).style.strokeWidth = (W * 0.0055).toFixed(2);
  $('.glow', svg).style.strokeWidth = (W * 0.016).toFixed(2);
  return $('.ink', svg).getTotalLength();
}
let calPlayed = false, calDrawn = false;
function prepCal() {
  gsap.set('#cal', { opacity: 0, y: 70 });
  gsap.set('.cal-title, .cal-wd, .cal-grid .row, .cal-cap', { opacity: 0 });
  gsap.set('.cal-div', { clipPath: 'inset(0.1% 50.1% 0.2% 49.9%)', opacity: 0 });
  gsap.set('.cal-line', { scaleX: 0, opacity: 0 });
  gsap.set('.cal-circle path', { opacity: 0 });
  gsap.set('.swan.l', { xPercent: -62 }); gsap.set('.swan.r', { xPercent: 62 });
}
function playCal() {
  if (calPlayed) return; calPlayed = true;
  if (RM) { gsap.set('#cal, .cal-title, .cal-wd, .cal-grid .row, .cal-cap, .cal-div, .cal-line, .swan', { clearProps: 'all' }); drawCircle(true); return; }
  const tl = gsap.timeline();
  tl.to('#cal', { opacity: 1, y: 0, duration: 1.6, ease: 'power3.out' })
    .to('.cal-title', { opacity: 1, duration: 1.4 }, 0.8)
    .to('.cal-div.top', { clipPath: 'inset(0.1% 0.01% 0.2% 0.02%)', opacity: 1, duration: 4, ease: 'sine.inOut' }, 1.2)
    .to('.cal-wd', { opacity: 1, duration: 1 }, 2.1)
    .to('.cal-line', { scaleX: 1, opacity: 1, duration: 3.4, ease: 'sine.inOut' }, 2.4)
    .fromTo('.cal-grid .row', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.28, ease: 'power2.out' }, 2.7)
    .to('.cal-div.bot', { clipPath: 'inset(0.1% 0.01% 0.2% 0.02%)', opacity: 1, duration: 3.4, ease: 'sine.inOut' }, 3.8)
    .fromTo('#cal', { scale: 1 }, { scale: 1.035, duration: 6, ease: 'sine.inOut' }, 2)
    .add(() => drawCircle(false), 6.4);
  // οι κύκνοι γλιστρούν ο ένας προς τον άλλο (ξεκινούν μόλις φανεί η λίμνη)
  gsap.to('.swan.l', { xPercent: 0, duration: 9, ease: 'sine.inOut', delay: 1.2 });
  gsap.to('.swan.r', { xPercent: 0, duration: 9.6, ease: 'sine.inOut', delay: 1.2 });
  rippleTimer = setInterval(spawnRipples, 1300);
  setTimeout(() => clearInterval(rippleTimer), 10500);
}
let rippleTimer;
function spawnRipples() {
  const box = $('.ripples'), cal = $('#cal'); if (!box || !cal) return;
  ['.swan.l', '.swan.r'].forEach((s, i) => {
    const el = $(s), x = parseFloat(el.style.left) + parseFloat(el.style.width) * (i ? 0.35 : 0.65) + (gsap.getProperty(el, 'xPercent') / 100) * parseFloat(el.style.width);
    const y = parseFloat(el.style.top) + parseFloat(el.style.height) * 0.97;
    const r = document.createElement('i'); r.className = 'rip'; r.style.left = `${x}%`; r.style.top = `${y}%`;
    box.appendChild(r);
    gsap.fromTo(r, { scale: 0.2, opacity: 0.7 }, { scale: 1.8, opacity: 0, duration: 3.4, ease: 'power1.out', onComplete: () => r.remove() });
  });
}
function drawCircle(instant) {
  const len = circlePath(); if (!len) return;
  calDrawn = true;
  const ink = $('.cal-circle .ink'), glow = $('.cal-circle .glow');
  [ink, glow].forEach(p => { p.style.strokeDasharray = len; p.style.strokeDashoffset = instant ? 0 : len; });
  if (instant) { gsap.set([ink], { opacity: 1 }); gsap.set(glow, { opacity: 0.3 }); gsap.set('.cal-cap', { opacity: 1 }); return; }
  gsap.timeline()
    .set([ink, glow], { opacity: 1 })
    .to([ink, glow], { strokeDashoffset: 0, duration: 1.8, ease: 'power1.inOut' })
    .fromTo(glow, { opacity: 0.15 }, { opacity: 0.6, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' })
    .to(glow, { opacity: 0.25, duration: 0.8 })
    .fromTo('.cal-cap', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 1.2 }, '-=1.4');
}

/* =====================================================================
   ΣΚΗΝΕΣ 6–8 — λεπτομέρειες, αντίστροφη μέτρηση, RSVP, τέλος
   ===================================================================== */
const played = {};
function prepRest() {
  gsap.set('#s-details .venue > *, #s-details .orn', { opacity: 0 });
  $$('#s-details .orn path').forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
  gsap.set('#s-rsvp .rsvp-in > *, #s-rsvp .fl, #s-rsvp .bl', { opacity: 0 });
}
function playSection(id) {
  if (played[id]) return; played[id] = true;
  if (RM) { gsap.set(`#${id} *`, { opacity: 1, clipPath: 'none' }); $$(`#${id} .orn path`).forEach(p => (p.style.strokeDashoffset = 0)); return; }
  if (id === 's-details') {
    gsap.timeline()
      .fromTo('#v-ceremony > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.16, ease: 'power2.out' })
      .set('#s-details .orn', { opacity: 1 }, 0.8)
      .to('#s-details .orn path', { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0.8)
      .fromTo('#v-reception > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.16, ease: 'power2.out' }, 1.5);
  }
  if (id === 's-rsvp') {
    const fl = $$('#s-rsvp .fl');
    gsap.timeline()
      .add(bloomTl(fl[0]), 0).add(bloomTl(fl[1]), 0.4).add(bloomTl(fl[2]), 0.8)
      .fromTo('#s-rsvp .rsvp-in > *:not([hidden])', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.15, ease: 'power2.out' }, 0.5)
      .add(() => { sectionLoops['s-rsvp'] = swayLoops($('#s-rsvp')); sectionLoops['s-rsvp'].forEach(l => l.play()); });
  }
  // τελευταία σελίδα: ακίνητη (χωρίς animation)
}
const sectionLoops = {};
function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const id = e.target.id;
    if (e.isIntersecting && e.intersectionRatio > 0.28) {
      if (id === 's-cal') playCal(); else if (id !== 's-invite') playSection(id);
    }
    (sectionLoops[id] || []).forEach(l => (e.isIntersecting ? l.play() : l.pause()));
    e.target.classList.toggle('off', !e.isIntersecting);
  }), { threshold: [0, 0.3] });
  $$('.page').forEach(p => io.observe(p));
}

/* ---------------- αυτόματο κύλισμα ----------------
   Μετά την ανακοίνωση γλιστρά απαλά σελίδα-σελίδα: ημερολόγιο (περιμένει να ζωγραφιστεί),
   λεπτομέρειες, και σταματά για πάντα στο RSVP. Αν ο καλεσμένος αγγίξει/κυλήσει, παύει
   και συνεχίζει μετά από λίγο· αν αρχίσει να γράφει στη φόρμα, σταματά οριστικά. */
const AutoScroll = (() => {
  let on = false, done = false, raf = 0, idle = 0, leg = 0, from = 0, t0 = 0, dur = 0, waitUntil = 0;
  const top = id => { const el = $('#' + id); return el ? el.getBoundingClientRect().top + scrollY : 0; };
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  // [σελίδα, παύση εκεί σε ms (null = τέλος)]
  const plan = [['s-cal', 9500], ['s-details', 5500], ['s-rsvp', null]];
  const target = i => Math.min(maxY(), top(plan[i][0]));
  const go = y => window.scrollTo({ top: y, behavior: 'instant' });
  const ease = p => 0.5 - Math.cos(Math.PI * p) / 2;
  function beginLeg(now) {
    while (leg < plan.length - 1 && scrollY >= target(leg) - 2) leg++;
    from = scrollY; t0 = now;
    dur = Math.max(1600, Math.min(4200, Math.abs(target(leg) - from) / Math.max(160, innerHeight * 0.32) * 1000));
  }
  function step(now) {
    if (!on) return;
    if (now < waitUntil) { raf = requestAnimationFrame(step); return; }
    if (!dur) beginLeg(now);
    const end = target(leg), p = Math.min(1, (now - t0) / dur);
    go(from + (end - from) * ease(p));
    if (p >= 1) {
      const pause = plan[leg][1];
      if (pause == null) { on = false; done = true; return; }
      leg++; dur = 0; waitUntil = now + pause;
    }
    raf = requestAnimationFrame(step);
  }
  function start() {
    if (done || RM || !Intro.done) return;
    if (scrollY >= target(plan.length - 1) - 2) { done = true; return; }
    leg = 0; dur = 0; waitUntil = 0; on = true;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
  }
  function hold() {   // ο καλεσμένος πήρε τον έλεγχο
    if (done || (!on && !idle)) return;
    on = false; cancelAnimationFrame(raf); clearTimeout(idle);
    idle = setTimeout(() => { idle = 0; start(); }, 4000);
  }
  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(ev => addEventListener(ev, hold, { passive: true }));
  document.addEventListener('focusin', e => { if (e.target.matches('input,textarea,select')) { on = false; done = true; clearTimeout(idle); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) hold(); });
  return { start, hold };
})();

/* ---------------- RSVP → Google Sheet ---------------- */
function rsvp() {
  const form = $('#rsvp'); let yes = true, n = 1;
  const out = $('output', form), err = $('.err', form), btn = $('button[type=submit]', form);
  $$('.pill', form).forEach(p => p.addEventListener('click', () => {
    yes = p.dataset.att === 'yes';
    $$('.pill', form).forEach(q => q.classList.toggle('on', q === p));
    $('.guests', form).classList.toggle('dim', !yes);
  }));
  $$('[data-g]', form).forEach(b => b.addEventListener('click', () => { n = Math.max(1, Math.min(10, n + +b.dataset.g)); out.textContent = n; }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = form.name.value.trim();
    if (!name) { err.textContent = T.needName; form.name.focus(); return; }
    if (!CONFIG.rsvp.sheetUrl) { err.textContent = T.notReady; return; }
    err.textContent = '';
    if (form.website.value) { thanks(yes); return; }
    btn.disabled = true; $('span', btn).textContent = T.sending;
    const body = new URLSearchParams({ name, attending: yes ? 'ΝΑΙ' : 'ΟΧΙ', guests: yes ? String(n) : '0', names: yes ? name : '', message: form.message.value.trim() });
    try {
      const r = await fetch(CONFIG.rsvp.sheetUrl, { method: 'POST', body });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'fail');
      thanks(yes);
    } catch (x) { err.textContent = T.sendErr; }
    btn.disabled = false; $('span', btn).textContent = T.sendBtn;
  });
  $('#another').addEventListener('click', () => {
    form.reset(); n = 1; out.textContent = 1; $('.thanks').hidden = true; form.hidden = false; $('.rsvp-in').classList.remove('done');
    gsap.fromTo(form, { opacity: 0 }, { opacity: 1, duration: 0.6 });
  });
  function thanks(y) {
    form.hidden = true; $('.rsvp-in').classList.add('done'); const box = $('.thanks'); box.hidden = false;
    $('.ty-msg').textContent = y ? T.thanksYes : T.thanksNo;
    // ένα μικρό, ολόκληρο μπουκέτο πάνω από το «Ευχαριστούμε» (ίδια λουλούδια με την πρόσκληση)
    const fl = $('.ty-flowers'); fl.innerHTML = '<div class="fl ty-fl" data-f="mixed"></div>';
    buildFlowers(fl);
    const p = $('.flourish.ty path'), l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l;
    gsap.timeline()
      .fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.5 })
      .to(p, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0.1)
      .fromTo('.thanks .script', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, 0.5)
      .add(bloomTl($('.ty-fl')), 0.2)
      .fromTo('.ty-msg, #another', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 1, stagger: 0.2 }, 1.4);
  }
}

/* ---------------- parallax ---------------- */
function parallax() {
  if (RM) return;
  const els = $$('[data-par]'); let raf = 0;
  const run = () => { raf = 0; els.forEach(el => { const r = el.parentElement.getBoundingClientRect(); el.style.transform = `translate3d(0,${(-r.top * +el.dataset.par).toFixed(1)}px,0)`; }); };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
  run();
}

/* ---------------- εκκίνηση ---------------- */
function init() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';   // κάθε άνοιγμα ξεκινά από την κλειδαριά
  scrollTo(0, 0);
  applyTexts();
  buildFlowers();
  buildCalendar();
  addDots($('#s-invite .paper'), 7);
  prepInvite(); prepCal(); prepRest();
  $('#main').style.visibility = 'hidden';
  buildVines(); gsap.set('.vines', { opacity: 0 });
  initIntro();
  window.__pl = Intro;
  observe(); rsvp();
  $$('.cue').forEach(b => b.addEventListener('click', () => $('#' + b.dataset.go).scrollIntoView({ behavior: 'smooth' })));
  // «Ξαναδείτε»: ΟΧΙ ομαλή κύλιση ως πάνω (ζωγράφιζε όλη τη σελίδα και κολλούσε) — απαλό σβήσιμο και καθαρή επανεκκίνηση
  $('.replay').addEventListener('click', () => {
    if (Sound.music) gsap.to(Sound.music, { volume: 0, duration: 0.35 });
    const veil = document.createElement('div');
    veil.style.cssText = 'position:fixed;inset:0;z-index:999;background:#f6e4e2;opacity:0;transition:opacity .35s ease';
    document.body.appendChild(veil);
    requestAnimationFrame(() => (veil.style.opacity = 1));
    setTimeout(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      scrollTo(0, 0);
      location.replace(location.pathname + location.search);
    }, 380);
  });
  $('#lang').addEventListener('click', () => {
    CONFIG.lang = CONFIG.lang === 'el' ? 'en' : 'el'; T = TEXTS[CONFIG.lang];
    applyTexts(); if (calDrawn) drawCircle(true);
  });
  $('#snd').addEventListener('click', () => { const on = Sound.toggle(); $('#snd').setAttribute('aria-pressed', on); $('#snd').classList.toggle('off', !on); });
  addEventListener('resize', () => { if (calDrawn) circlePath(); if (Intro.done && $('.vines path')) { const o = $$('.vine').map(p => p.style.strokeDashoffset); buildVines(); $$('.vine').forEach(p => (p.style.strokeDashoffset = 0)); $$('.leaf').forEach(l => (l.style.opacity = 0.9)); } });
  // προφόρτωση των εικόνων των επόμενων σκηνών όσο ο επισκέπτης βλέπει την κλειδαριά
  // προφόρτωση της πρόσκλησης ΑΦΟΥ φανεί ο φάκελος και όταν ο browser είναι ελεύθερος (όχι πάνω στο fade-in)
  const idle = window.requestIdleCallback || (f => setTimeout(f, 50));
  setTimeout(() => idle(() => {
    $$('#s-invite img, #s-cal img').forEach(i => { if (i.decode) i.decode().catch(() => {}); });
    ['arch', 'couple'].forEach(n => { const i = new Image(); i.src = `img/${n}.webp`; });
  }), 3200);
}
init();

// αν το κινητό επαναφέρει τη σελίδα από τη μνήμη (π.χ. κουμπί «πίσω»), την ξεκινάμε καθαρά από την κλειδαριά
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
