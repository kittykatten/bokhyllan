# Att göra längre fram

Arbetssätt: nya önskemål samlas här och släpps som en större version (v1.1, v1.2 …). Buggfixar släpps direkt.

## Till v1.3 (byggd, testas i beta: /beta/)
- Läsmål 2027 (bestämda 30 nov):
  1. 50 romaner (noveller räknas inte).
  2. Sidor: minst snittet för de tre senaste åren (räknas ut av appen).
  3. Listan ska inte växa: beräknad tid för hela listan kortare vid årets slut än vid nyår. Visas som "mars 2031 → feb 2031" och "1 mån kortare" / "3 mån längre" (längre i neutral text). Ingen stapel.
  4. 10 böcker från backloggen (mer än 2 år på listan när du började läsa dem).
  5. Fyra originalspråk: svenska, engelska och två valfria. Visas som text ("Svenska, Engelska, Japanska · ett språk kvar").
  6. 6 prisböcker: per lista (Goodreads Choice 2026, Hugo 2027, Nebula 2027) en vinnare från just den listan och en valfri bok från vilket år som helst. Roman eller novell. En bok kan räknas för flera listor. Visas som text, en rad per pris; ej utsedda vinnare som "utses i juni/augusti".
  7. 2 fackböcker. Kräver ny bok-typ Fakta (bredvid Roman och Novell); appen kan föreslå Fakta från Google Books kategorier via Inkorgen.
- Färger: romaner och sidor har ett streck för var du borde vara (andel av året); grön i fas eller före, gul högst 10 % efter, röd mer än 10 % efter. Backlog, facklitteratur och checklistorna (språk, pris) har inget streck. De är gröna så länge det går att hinna: grön om det som återstår ryms med högst en per månad resten av året, gul om det kräver mer än en per månad, röd om det kräver mer än två per månad (t.ex. 7 kvar i mitten av december = röd).
- Planerade men olästa böcker (resten av året) visas som en ljusare del av stapeln med "+8 i planen". Räknas inte och påverkar inte färgen.
- Klarade mål: full stapel och "Klart · 8 över". Rubriken "4 av 7 i fas" blir "5 av 7 klara" mot årets slut.
- Hem: toppraden blir en ruta per mål med markering och siffra, plus en ruta som leder till Plan. Hem svarar på "hur går det just nu?", Statistik på "hur har det gått?".
- Plan: kortet Läsmål överst enligt skiss 30 nov (en förklaring överst, inga förklaringar per mål, inget klickbart utseende).
- Plan: en prick efter sidantalet på månadskortet när månaden har för mycket. Jämför olästa sidor i månaden (plus resten av boken du läser) med dina vanliga sidor per månad, senaste 12 månaderna, med hänsyn till språk; innevarande månad räknar bara återstående dagar. Ingen prick: som vanligt. Gul: mer än 30 % över. Röd: mer än 60 % över. Siffrorna syns när man håller pekaren över pricken. Ingen text, ingen ruta, inte på Hem.

- Tillgång (bokkortet, enligt skiss 28 nov): en del "Tillgång" med en rad per sätt att få tag i boken. Typer: Kö, Notify, Lån, Lokal fil, Fysisk bok. Samma typ kan finnas flera gånger (t.ex. kö på två bibliotek). Biblioteksrader visar bibliotek, "Libby" om boken finns där, och väntetid/beräknat datum för köer. Knappar per rad: Kö → Lånad, Notify → I kö, alla → Ändra, Ta bort. "Lägg till: Kö, Notify, Lån, Lokal fil, Fysisk bok". Ersätter fälten Status, Källa, Format, Libby, Lånedatum och Väntetid. Bibliotek visas först, lokal fil och fysisk bok som reserv.
- Hem, Lån och köer: visar alltid lån, köer och notify, även när lokal fil finns ("I kö · ca 12 jan (6 v) · lokal fil finns", "Notify · Broward" med knappen I kö).
- Börja läsa: frågar "Hur läser du den?" bland bokens tillgångar (finns bara ett sätt: ingen fråga). Väljer man ett befintligt lån ändras inte lånedatumet. Väljer man en kö blir den ett lån (lånedatum idag, går att ändra). Svaret sparas som Läser via.
- Läst klart: ingen fråga om Läser via redan finns (annars frågas en gång). Biblioteksrader utom den som användes tas bort automatiskt (andra köer, notify, lån); lånet som användes sparas som Läst via och tas bort som aktivt lån. Lokal fil och fysisk bok ligger kvar. Sedan betyg och "Läsa mer av …?" som i dag. Boken flyttas till Lästa, räknas i året och planen.
- Statistikens Källa bygger på Läst via.
- Flytt av data: lästa böcker behåller sin källa som Läst via; olästa får sin nuvarande status, källa, format, Libby, lånedatum och väntetid som första tillgång. Testas i beta.

## Senare
- Fakta-förslag från Google Books kategorier via Inkorgen (ingick i v1.3-planen men är inte byggt).
- Testa export i samma format som TBR-fliken i arket (samma kolumner och ordning), så att listan kan klistras in där vid behov.

- Goodreads Choice 2026: plats 1–3 i de kategorier som redan finns, när vinnarna är klara (påminnelse 10 december).
- Kanske: helt automatisk bevakning via GitHub med notiser (kräver Firebase-nyckel hos GitHub).
