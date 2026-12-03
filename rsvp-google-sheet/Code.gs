/** @OnlyCurrentDoc */
/* ↑ περιορίζει την άδεια ΜΟΝΟ σε αυτό το Sheet (όχι σε όλα τα Sheets του λογαριασμού) */

/**
 * RSVP → Google Sheet — ΚΟΙΝΟΣ κώδικας για ΟΛΕΣ τις προσκλήσεις (Bella Notte, Swan Lake, Cake, Golden Key,
 * Ivory Ribbon, Rose & Lily, Sage & Lily, …). Ο ίδιος κώδικας μπαίνει σε κάθε Sheet· κάθε πρόσκληση έχει
 * το ΔΙΚΟ της Sheet.
 *   - δέχεται και τα δύο ονόματα πεδίων για τους συνοδούς: «companions» (Bella Notte) και «names» (παλαιότερες)
 *   - έως 20 άτομα ανά απάντηση (η Cake επιτρέπει 12)
 *   - ΜΕ LockService: χωρίς αυτό χάνονταν ταυτόχρονες απαντήσεις (load test: 200 «ok» → 58 γραμμές)
 * ⚠ Σε Sheet που ήδη λειτουργεί ΜΗΝ ξανατρέξεις setup (αλλάζει επικεφαλίδες/τίτλους) — αρκεί New version.
 *
 * Φύλλα:
 *   Απαντήσεις — κάθε RSVP σε νέα γραμμή (timestamp, όνομα, απάντηση, άτομα, συνοδοί, μήνυμα, ID αποστολής)
 *   Σύνοψη     — συνολικές απαντήσεις, πόσοι έρχονται, αρνητικές, σύνολο ατόμων
 *   Διπλά      — ονόματα που απάντησαν πάνω από μία φορά (setupDuplicates)
 *
 * Προστασία από διπλές καταχωρίσεις λόγω retries:
 *   Η φόρμα στέλνει μοναδικό «rid» (submission ID) και, αν ξαναδοκιμάσει, στέλνει το ΙΔΙΟ rid.
 *   Εδώ: αν το ID έχει ήδη γραφτεί → απαντάμε ok χωρίς νέα γραμμή (ο έλεγχος γίνεται μέσα στο κλείδωμα).
 *   Γρήγορος έλεγχος στο CacheService (αν είναι διαθέσιμο) + ασφαλής έλεγχος στη στήλη «ID αποστολής».
 *
 * Εγκατάσταση: δες το ΟΔΗΓΙΕΣ.md δίπλα σε αυτό το αρχείο.
 */

const SHEET_ANSWERS = 'Απαντήσεις';
const SHEET_SUMMARY = 'Σύνοψη';
const SHEET_DUPES = 'Διπλά';
const HEADERS = ['Ημερομηνία', 'Ονοματεπώνυμο', 'Θα έρθει;', 'Άτομα', 'Συνοδοί', 'Μήνυμα', 'ID αποστολής'];
const SID_COL = 7;                 // στήλη G
const TEST_PREFIX = 'TEST';        // ονόματα δοκιμών φόρτου (load test)

/** ▶ Run ΜΙΑ φορά: στήνει τα φύλλα «Απαντήσεις» και «Σύνοψη». */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_ANSWERS);
  if (!sh) sh = ss.insertSheet(SHEET_ANSWERS, 0);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#f1dfc6').setFontColor('#6e1f24');
  sh.setFrozenRows(1);
  [150, 220, 90, 70, 320, 360, 120].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm:ss');
  sh.getRange('G2:G').setFontColor('#999999');

  let sum = ss.getSheetByName(SHEET_SUMMARY);
  if (!sum) sum = ss.insertSheet(SHEET_SUMMARY, 1);
  const A = `'${SHEET_ANSWERS}'`;
  sum.getRange('A1:B6').setValues([
    ['Σύνοψη RSVP — Bella Notte', ''],
    ['Απαντήσεις συνολικά', `=COUNTA(${A}!B2:B)`],
    ['Έρχονται (απαντήσεις)', `=COUNTIF(${A}!C2:C,"ΝΑΙ")`],
    ['Δεν έρχονται (αρνητικές)', `=COUNTIF(${A}!C2:C,"ΟΧΙ")`],
    ['Σύνολο ατόμων που έρχονται', `=SUMIF(${A}!C2:C,"ΝΑΙ",${A}!D2:D)`],
    ['Τελευταία ενημέρωση', `=IFERROR(MAX(${A}!A2:A),"")`],
  ]);
  sum.getRange('A1').setFontWeight('bold').setFontSize(14).setFontColor('#6e1f24');
  sum.getRange('B6').setNumberFormat('dd/MM/yyyy HH:mm');
  sum.setColumnWidth(1, 260); sum.setColumnWidth(2, 140);
}

/** ▶ Run ΜΙΑ φορά (μετά το setup): κοκκινίζει τα διπλά ονόματα και φτιάχνει το φύλλο «Διπλά». */
function setupDuplicates() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_ANSWERS);
  const A = `'${SHEET_ANSWERS}'`;

  // 1. Στις «Απαντήσεις»: κάθε γραμμή με όνομα που υπάρχει πάνω από 1 φορά γίνεται κόκκινη
  const rule = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied('=AND($B2<>"",COUNTIF($B$2:$B,$B2)>1)')
    .setBackground('#f8d7da').setFontColor('#8a1c24')
    .setRanges([sh.getRange('A2:G')]).build();
  sh.setConditionalFormatRules([rule]);

  // 2. Φύλλο «Διπλά»: λίστα με τα ονόματα που απάντησαν πάνω από μία φορά
  const d = ss.getSheetByName(SHEET_DUPES) || ss.insertSheet(SHEET_DUPES, 2);
  d.clear();
  d.getRange('A1').setValue('Ονόματα που απάντησαν πάνω από 1 φορά — κράτα την πιο πρόσφατη απάντηση, σβήσε τις παλιές')
    .setFontWeight('bold').setFontColor('#8a1c24');
  d.getRange('A3').setFormula(
    `=IFERROR(QUERY(QUERY(${A}!B2:B,"select B, count(B) where B is not null group by B label count(B) ''",0),` +
    `"select Col1, Col2 where Col2 > 1 order by Col2 desc label Col1 'Όνομα', Col2 'Φορές'",0),"Κανένα διπλό")`);
  d.setColumnWidth(1, 260); d.setColumnWidth(2, 80);

  // 3. Στη «Σύνοψη»: πόσες γραμμές έχουν διπλό όνομα
  const sum = ss.getSheetByName(SHEET_SUMMARY);
  sum.getRange('A7:B7').setValues([[
    'Γραμμές με διπλό όνομα (δες «Διπλά»)',
    `=SUMPRODUCT((${A}!B2:B<>"")*(COUNTIF(${A}!B2:B,${A}!B2:B)>1))`,
  ]]);
  sum.getRange('A7:B7').setFontColor('#8a1c24');
}

/* Η φόρμα του site στέλνει εδώ (POST).
   ⚠ ΜΕ κλείδωμα (LockService): το load test (200 απαντήσεις, 50 ταυτόχρονα) έδειξε ότι χωρίς κλείδωμα
   ταυτόχρονα appendRow γράφουν στην ΙΔΙΑ γραμμή και σβήνουν το ένα το άλλο (200 «ok» → μόνο 58 γραμμές).
   Το κλείδωμα κρατά μόνο για τον έλεγχο ID + appendRow (~0,2–0,5 δευτ.)· όποιος περιμένει >25 δευτ.
   παίρνει «busy» και η φόρμα ξαναδοκιμάζει με το ίδιο ID. */
function doPost(e) {
  let sid = '';
  try {
    const p = (e && e.parameter) || {};
    const clean = (v, max) => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, max); // όχι τύποι από ξένους
    const name = clean(p.name, 120).trim();
    if (!name) return json({ ok: false, error: 'name' });
    const attending = p.attending === 'ΝΑΙ' ? 'ΝΑΙ' : 'ΟΧΙ';
    const guests = attending === 'ΝΑΙ' ? Math.max(1, Math.min(20, parseInt(p.guests, 10) || 1)) : 0;   // όχι → 0
    // «companions» (Bella Notte) ή «names» (παλαιότερες προσκλήσεις: όλα τα ονόματα μαζί με τον καλεσμένο)
    const companions = attending === 'ΝΑΙ' ? clean(p.companions || p.names, 600).trim() : '';
    // ⚠ το πεδίο λέγεται «rid», όχι «sid»: το Google απορρίπτει (400) POST με πεδίο sid
    sid = String(p.rid || '').replace(/[^\w-]/g, '').slice(0, 64);
    if (sid && cacheGet('sid:' + sid) === 'done') return json({ ok: true, duplicate: true });  // γρήγορη απάντηση σε retry

    const row = [new Date(), name, attending, guests, companions, clean(p.message, 1000), sid];
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(25000)) return json({ ok: false, error: 'busy' });   // η φόρμα ξαναδοκιμάζει
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sh = ss.getSheetByName(SHEET_ANSWERS) || ss.getSheets()[0];
      if (sid && sidExists(sh, sid)) { cachePut('sid:' + sid, 'done', 21600); return json({ ok: true, duplicate: true }); }
      sh.appendRow(row);
      SpreadsheetApp.flush();                      // η γραμμή γράφεται ΠΡΙΝ ελευθερωθεί το κλείδωμα
    } finally {
      lock.releaseLock();
    }
    if (sid) cachePut('sid:' + sid, 'done', 21600);
    return json({ ok: true });
  } catch (err) {
    console.error('doPost: ' + err);              // φαίνεται στο Apps Script → Εκτελέσεις
    return json({ ok: false, error: 'busy' });   // το site θα ξαναδοκιμάσει μόνο του (με το ίδιο ID)
  }
}

/* Η μνήμη cache είναι μόνο επιτάχυνση: αν αποτύχει, ο έλεγχος γίνεται κανονικά στο Sheet. */
function cacheGet(k) {
  try { return CacheService.getScriptCache().get(k); } catch (x) { console.warn('cache get: ' + x); return null; }
}
function cachePut(k, v, ttl) {
  try { const c = CacheService.getScriptCache(); if (v) c.put(k, v, ttl); else c.remove(k); } catch (x) { console.warn('cache put: ' + x); }
}

function sidExists(sh, sid) {
  const last = sh.getLastRow();
  if (last < 2) return false;
  const vals = sh.getRange(2, SID_COL, last - 1, 1).getValues();
  for (let i = 0; i < vals.length; i++) if (String(vals[i][0]) === sid) return true;
  return false;
}

/** Έλεγχος: ανοίγοντας το link του web app βλέπεις {"ok":true,...}.
 *  ?stats=1 → μόνο ΑΡΙΘΜΟΙ για τις δοκιμαστικές γραμμές TEST… (για το load test, κανένα προσωπικό στοιχείο). */
function doGet(e) {
  if (e && e.parameter && e.parameter.stats) {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_ANSWERS);
    const last = sh.getLastRow();
    const rows = last < 2 ? [] : sh.getRange(2, 1, last - 1, SID_COL).getValues();
    const test = rows.filter(r => String(r[1]).indexOf(TEST_PREFIX) === 0);
    const seen = {}; let dupSids = 0;
    test.forEach(r => { const s = r[SID_COL - 1]; if (!s) return; if (seen[s]) dupSids++; seen[s] = 1; });
    return json({ ok: true, totalRows: rows.length, testRows: test.length, testDistinctSids: Object.keys(seen).length, testDuplicateRows: dupSids,
      testWithCompanions: test.filter(r => String(r[4]) !== '').length, testMaxGuests: test.reduce((m, r) => Math.max(m, Number(r[3]) || 0), 0) });
  }
  return json({ ok: true, service: 'wedding-rsvp', code: 'universal', version: 7 });
}

/** ▶ Run μετά το load test: σβήνει ΜΟΝΟ τις γραμμές με όνομα που ξεκινά από «TEST». */
function deleteTestRows() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_ANSWERS);
  const last = sh.getLastRow();
  if (last < 2) return;
  const names = sh.getRange(2, 2, last - 1, 1).getValues();
  let removed = 0;
  for (let i = names.length - 1; i >= 0; i--) {
    if (String(names[i][0]).indexOf(TEST_PREFIX) === 0) { sh.deleteRow(i + 2); removed++; }
  }
  Logger.log('Σβήστηκαν ' + removed + ' δοκιμαστικές γραμμές');
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
