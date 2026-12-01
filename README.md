# Bokhyllan

Min läslogg: böcker, serier, priser, månadsplan och statistik.

- Appen: https://kittykatten.github.io/bokhyllan/
- Beta (nästa version att testa, samma data): https://kittykatten.github.io/bokhyllan/beta/
- Data sparas i Firebase (Firestore) under det inloggade Google-kontot. Inga böcker eller personuppgifter ligger i det här repot.
- Säkerhetskopia: Mer → Säkerhetskopia → Ladda ner säkerhetskopia.

Versioner: [CHANGELOG.md](CHANGELOG.md). Önskemål och hur saker fungerar: [TODO.md](TODO.md). Versionsnumret syns under Mer.

Filer:
- `index.html` – hela appen
- `beta/` – nästa version under test (samma data). Släpps genom att kopieras till roten utan beta-märkningen (BETA-etiketten, `../`-sökvägarna och "beta" i versionen); `sw.js` får samma byggnummer. Betan byter bara byggnummer (b30, b31 …) medan den testas; versionsnumret (v1.3.8) sätts när den släpps, så att den vanliga appen inte hoppar över nummer.
- `data/meta.json` – omslag, genrer och namnförslag från Open Library
- `sw.js`, `manifest.webmanifest`, `icons/` – gör att appen kan installeras på telefonen
