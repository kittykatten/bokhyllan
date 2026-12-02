# Att göra längre fram

Arbetssätt: nya önskemål samlas här och släpps som en större version (v1.1, v1.2 …). Buggfixar läggs först i betan och släpps först när Kitty har sagt ja, precis som allt annat.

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

## Senare
- Böcker med titeln Untitled (eller TBA): när veckobevakningen hittar en ny bok av samma författare med ungefär samma utgivning, föreslå i Inkorgen "Untitled → [riktig titel]" i stället för en ny bok. Gäller Ja-författare (de som bevakas). Efter bytet letas omslag och resten upp som vanligt.
- Läsmål 2027: justera non-fiction-målet (facklitteratur + biografi) från 5 till 3 eller 4. Kitty har läst 4 under 2026, vilket verkar vara det mesta hittills. Bestäm före 1 januari.
- Redigera, listan Serie: visa inte avslutade serier. Det appen vet: serier där du har läst alla kända delar, och serier du har sagt att du inte fortsätter med. Om författaren har skrivit klart serien går inte att veta säkert (Wikidata och Open Library säger det sällan), så den bedömningen får bygga på dina egna böcker. Förslag: avslutade serier längst ner under en rubrik, eller ett sökfält i stället för en lång lista.
- Inkorgen: byt namn på Dölj till något tydligare (förslag: "Visa inte igen"). Den ändrar inget på boken, den tar bara bort förslaget från Inkorgen för gott. Att inte välja något alls = boken ligger kvar till nästa gång.
- Genrer och omslag: klart i v1.4. Nya böcker får genre när de läggs till; det som saknas syns i Inkorgen och i Lista till Goodreads (klistra in till Claude, som hämtar från Goodreads; genrer blir förslag, omslag läggs in direkt).
- Testa export i samma format som TBR-fliken i arket (samma kolumner och ordning), så att listan kan klistras in där vid behov.
- Goodreads Choice 2026: plats 1–3 i de kategorier som redan finns, till Inkorgen för godkännande (som Hugo och Nebula). Vinnarna utses 3 december (påminnelse 4 december).
- Kanske: helt automatisk bevakning via GitHub med notiser (kräver Firebase-nyckel hos GitHub).
