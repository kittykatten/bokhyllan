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

- Tillgång (bokkortet, per bibliotek, 30 nov): under "Bibliotek" en rad per aktivt bibliotek med valen – / Finns / Notify / I kö / Lånad. I kö visar väntetid i veckor och Pausad, Lånad visar lånedatum och återlämningsdag. Under "Annat": Lokal fil och Fysisk bok, var och en med Köpt / Lånad / Annat och Ta bort. Nya bibliotek läggs till under Mer → Bibliotek, inte på bokkortet. Plan (Ska lånas, Ska köpas, Waitlist, Kanske) är ett eget val.
- Flytt av data: ingenting skrivs om vid inloggning eller när man sparar boken. Tillgång läses fram ur status och källa och sparas först när du ändrar något under Tillgång. Status, källa, lånedatum, återlämning och väntetid fortsätter att fyllas i från översta raden (Lånad före I kö före Notify före Finns före lokal fil och fysisk bok), så filter, Bibliotek och statistik fungerar som förut. Testat mot alla 140 kombinationer av gammal status, källa och format: att spara utan att ändra Tillgång ändrar ingenting (förutom återlämningsdag, som räknas ut precis som i dag).
- Hem, Lån och köer: bara lån och köer, inte Notify.
- Börja läsa: frågar "Hur läser du den?" bland bibliotek (Finns, I kö, Lånad), lokal fil och fysisk bok (finns bara ett sätt: ingen fråga). Ett befintligt lån behåller sitt datum. Finns eller I kö blir ett lån från idag.
- Läst klart: ingen fråga om Läser via redan finns. Alla biblioteksrader tas bort, lokal fil och fysisk bok ligger kvar. Källa blir biblioteket, Lokal fil, Köpt eller Lånad.
- Bibliotek: Köer och lån räknas per bibliotek från Tillgång. Ny ruta "Lägg till bibliotek" (namn, lånetid, köplatser, lån).
- Fakta räknas som vanliga böcker i målen, inte som en egen räkning som noveller.

## Senare
- När v1.3 är klar: skicka alla böcker med Waitlist (och olästa "Lånad" utan bibliotek) till Inkorgen, så att rätt Tillgång kan klickas i.
- Fakta-förslag från Google Books kategorier via Inkorgen (ingick i v1.3-planen men är inte byggt).
- Testa export i samma format som TBR-fliken i arket (samma kolumner och ordning), så att listan kan klistras in där vid behov.

- Goodreads Choice 2026: plats 1–3 i de kategorier som redan finns, när vinnarna är klara (påminnelse 10 december).
- Kanske: helt automatisk bevakning via GitHub med notiser (kräver Firebase-nyckel hos GitHub).
