// Content: worksheets "Arengusuunad 20. saj I poolel USA-s, Euroopas, Venemaal" (3 pages) + eKool homework.
// Only listening questions: ear {a:audioKey (full/<key>.mp3), q, o:[correct,...], e}
const PIECES = {
  rhapsody: "Gershwin – „Rhapsody in Blue“",
  plenty: "Gershwin – „I Got Plenty o' Nuttin'“ („Porgy ja Bess“)",
  rhythm: "Gershwin – „I Got Rhythm“ („Ameeriklane Pariisis“)",
  barbaro: "Bartók – „Allegro barbaro“",
  mandarin: "Bartók – „Võlumandariin“",
  fortuna: "Orff – „O Fortuna“ („Carmina Burana“)",
  britten: "Britten – „Teejuht noortele orkestri juurde“",
  classical: "Prokofjev – Sümfoonia nr 1 „Klassikaline“",
  knights: "Prokofjev – „Romeo ja Julia“ (Montecchid ja Capuletid)",
  petja: "Prokofjev – „Petja ja hunt“",
  waltz: "Šostakovitš – Valss nr 2",
}
const COMPOSER = { rhapsody: "g", plenty: "g", rhythm: "g", barbaro: "b", mandarin: "b", fortuna: "o", britten: "br", classical: "p", knights: "p", petja: "p", waltz: "s" }

// listening questions: correct + 3 distractors, one from the same composer when possible
function earQs() {
  const keys = Object.keys(PIECES)
  return keys.map((k) => {
    const same = keys.filter((x) => x !== k && COMPOSER[x] === COMPOSER[k])
    const other = keys.filter((x) => x !== k && COMPOSER[x] !== COMPOSER[k])
    const pickN = (a, n) => a.slice().sort(() => Math.random() - 0.5).slice(0, n)
    const d = [...pickN(same, 1), ...pickN(other, 3)].slice(0, 3)
    return { k: "ear", a: k, q: "Mis teos see on?", o: [PIECES[k], ...d.map((x) => PIECES[x])], e: "" }
  })
}

const COMPOSER_NAME = { g: "George Gershwin", b: "Béla Bartók", o: "Carl Orff", br: "Benjamin Britten", p: "Sergei Prokofjev", s: "Dmitri Šostakovitš" }
function composerEarQs() {
  return Object.keys(PIECES).map((k) => {
    const right = COMPOSER_NAME[COMPOSER[k]]
    const others = Object.values(COMPOSER_NAME).filter((x) => x !== right).sort(() => Math.random() - 0.5).slice(0, 3)
    return { k: "ear", a: k, q: "Kes on selle teose helilooja?", o: [right, ...others], e: PIECES[k] }
  })
}
function buildPool() {
  return [...earQs(), ...earQs(), ...composerEarQs()]
}
