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

## Senare
- Prislistorna (Goodreads Choice, Hugo, Nebula): varje bok i en prislista ska ha omslag, sidantal, år, serie, kön, originalspråk och genre direkt i listan under Priser, inte först när den läggs på läslistan. Läggs boken sedan på läslistan följer informationen med. Plan (Claude 4 dec):
  1. Prislistan visar omslag och uppgifter som sparats på själva prisboken (i dag hämtas omslaget bara från en bok med samma titel på läslistan, annars blir det en bokstav). Kodändring, måste ut i den vanliga appen.
  2. Engångskörning på alla befintliga prisböcker. Räcker att göra i betan, eftersom datan är gemensam.
  3. Nya prisböcker får uppgifterna när de godkänns i Inkorgen. Hugo och Nebula (från Wikidata, sparas i cleanState) behöver ett eget ställe för uppgifterna.
  Väntar tills det finns mer att göra i nästa version.
- Hugo och Nebula 2027: när de är utdelade (påminnelse 6 september 2027) frågar Claude om de också ska gå direkt, och vad "direkt" ska betyda för dem.
- Goodreads Choice 2027 (påminnelse 6 december 2027): Claude hämtar plats 1–3 per kategori och lägger dem i Inkorgen på samma sätt som 2026 (sektionen Nya i Goodreads Choice). Kitty 4 dec 2026: får släppas direkt till den vanliga appen utan att gå via betan.
- Testa export i samma format som TBR-fliken i arket (samma kolumner och ordning), så att listan kan klistras in där vid behov.
- Kanske: helt automatisk bevakning via GitHub med notiser (kräver Firebase-nyckel hos GitHub).
