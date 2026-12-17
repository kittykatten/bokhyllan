# Att göra längre fram

Arbetssätt: nya önskemål samlas här och släpps som en större version (v1.1, v1.2 …). Buggfixar läggs först i betan och släpps först när Kitty har sagt ja, precis som allt annat. Undantag: den årliga Goodreads Choice-uppdateringen får gå direkt till den vanliga appen.

Inkorgen: allt som hittas hamnar där, aldrig direkt på listan. Varje sektion fungerar likadant: klicka i val (eller Dölj), inget sparas förrän du trycker Genomför/Godkänn, och listan står still medan du klickar.

## Så fungerar v1.3 (släppt 30 november 2026)
Se CHANGELOG för listan. Det som är bra att komma ihåg när något ska ändras:

- **Tillgång** sparas i fältet `avail` (en rad per bibliotek: finns, notify, ko, lan; plus fil och fysisk). Böcker utan `avail` läses fram ur status och källa och skrivs aldrig om förrän du ändrar Tillgång. Status, källa, lånedatum, återlämning och väntetid fylls i från översta raden (Lånad före I kö före Notify före Finns före lokal fil och fysisk bok), så att äldre delar av appen fungerar.
- **Läst klart** sparar `via` (hur boken lästes) och sätter källa och format från den.
- **Genre**: egna genrer i `genres`, annars Goodreads Choice eller Open Library. Facklitteratur är en genre (äldre böcker kan ha `fakta`).
- **Kanske**: fältet `maybe`; böcker utan det räknas som Kanske om status är Kanske.
- **Läsmål** står i koden (`GOALS`). Sidmålet = romanmålet × snitt sidor per roman tre år bakåt. Gröna mål: romaner och sidor i fas med året; övriga så länge de går att hinna (högst ett per månad resten av året = grön, högst två = gul, mer = röd).
- **Överfull månad** (prick i Plan): olästa sidor i månaden jämförs med din takt i sidor per dag, per språk, från böcker med exakt start- och slutdatum sedan september 2023. Gul över 30 %, röd över 60 %.
- **Statistikkortens ordning** sparas i `lib/settings` (`statOrder`).
- **Datum från arket**: till och med september 2023 betyder den 1:a i månaden bara "den månaden", och 2015 och tidigare bara "det året". Från oktober 2023 är datumen exakta. Regeln finns på ett enda ställe i koden (`datePrec`/`dateEnd`) och ska användas överallt där datum visas eller jämförs (visning, statistik, takt, Libby-jämförelsen). Jämför aldrig ett sådant datum som en exakt dag.

## Senare
- Följer med nästa release (finns i betan b133–b146, Kitty 17 dec 2026): datumregeln på ett ställe (`datePrec`/`dateEnd`), Lästa utan format eller källa, Libby lånehistorik, bättre titel- och namnmatchning (The/A/An, ð) mot Goodreads och Libby.
- Inkorgen, raderna Varje dag och Varje vecka: ”senast klar 15 dec” och ”senast 15 dec” låter som en deadline. Byt till ”kördes senast 15 dec” på båda raderna (Kitty 16 dec 2026). Lägg i betan.
- Hugo och Nebula 2027: när de är utdelade (påminnelse 6 september 2027) frågar Claude om de också ska gå direkt, och vad "direkt" ska betyda för dem.
- Goodreads Choice 2027 (påminnelse 6 december 2027): Claude hämtar plats 1–3 per kategori och lägger dem i Inkorgen på samma sätt som 2026 (sektionen Nya i Goodreads Choice). Kitty 4 dec 2026: får släppas direkt till den vanliga appen utan att gå via betan.
- Testa export i samma format som TBR-fliken i arket (samma kolumner och ordning), så att listan kan klistras in där vid behov.
- Kanske: helt automatisk bevakning via GitHub med notiser (kräver Firebase-nyckel hos GitHub).
