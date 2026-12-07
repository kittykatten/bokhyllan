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

## Jobb som körs i bakgrunden

Alla jobb körs i den version av appen som är öppen (den vanliga appen eller betan), i webbläsaren, lite i taget en stund efter att appen öppnats. Inget körs när appen är stängd. Grundregel: **bara tomma fält fylls i, inget skrivs över.** Det som behöver ett beslut hamnar i **Inkorgen**, och inget där sparas förrän du trycker **Genomför**.

| Jobb | När | Vad | Källor | Resultat |
|---|---|---|---|---|
| **Veckokörning: nya böcker** | Första gången appen öppnas från måndag | Nya och kommande böcker av dina Ja-författare (och författare du läst minst 10 av). Hittas en bok som passar en av dina "Untitled"-böcker föreslås titelbyte i stället. | Open Library, Google Books, Libris (svenska) | Inkorgen: Nya böcker / Titel för Untitled |
| **Utgivningsdatum** | Varje vecka per kommande bok, tills den är utgiven | Kollar om datumet har flyttats. Inte för Untitled/TBA, inte om du ångrat en ändring. | Google Books | Ändras direkt + visas i Inkorgen (Behåll / Ångra) |
| **Saknade uppgifter** | Varje vecka per bok, så länge något saknas (alla böcker, även gamla och kommande) | Sidantal, år, omslag, genre, kön, originalspråk. Inte för Untitled/TBA. | Open Library, Google Books, Wikidata (kön), dina andra böcker av samma författare | Sidantal, år, omslag: direkt. Genre, kön, originalspråk: förslag i Inkorgen. Kommande böcker visas inte i Inkorgen förrän de är utgivna. Det som återstår syns i Saknade uppgifter. |
| **Serier** | Böcker utan serie: en gång, nya och kommande var 30:e dag | Serie och nummer | Wikidata | Förslag i Inkorgen |
| **Luckor i serier** | Var 30:e dag per serie (inte serier du slutat med) | Delar som saknas i dina serier | Wikidata och fasta listor | Förslag i Inkorgen |
| **Avlidna författare** | En gång per författare | Om författaren har dött | Wikidata | Förslag i Inkorgen |
| **Fullständiga namn** | En gång per författare | "Power R" → "Rory Power" | Open Library | Förslag i Inkorgen |
| **Hugo och Nebula** | En gång i månaden | Nya nominerade och vinnare | Wikidata | Förslag i Inkorgen |
| **Uppgifter i prislistorna** | En gång per ny prisbok, en stund efter att appen öppnats (ca 60 åt gången). Inga omförsök: prisböcker som inte ligger på listan kollas inte löpande | Omslag, sidantal, år, serie, kön, originalspråk och genre för böckerna i Goodreads Choice, Hugo och Nebula. Kön och originalspråk tas annars från författarens andra böcker eller Wikidata, år från prislistan | Din egen bok med samma titel, annars Open Library, Google Books, Wikidata | Sparas direkt på prisboken (syns under Priser); följer med vid Lägg på listan, och därefter kollas boken som alla andra |
| **Goodreads Choice** | Inte automatiskt (appen kan inte läsa Goodreads) | Plats 1–3 i dina kategorier | Claude hämtar | Inkorgen |
| **Goodreads för det som saknas** | När du vill | Genre och omslag som appen inte hittat | Kopiera "Lista till Goodreads" i Inkorgen och klistra in till Claude | Genrer som förslag, omslag direkt |

Nya omslag som appen lagt in listas i Inkorgen under Nya omslag. Klicka på ett omslag på bokkortet för att byta eller ta bort det; ett omslag du tagit bort läggs aldrig in igen.
