# Versionshistorik

Bokhyllan: https://kittykatten.github.io/bokhyllan/

Versionsnumret syns längst ner under **Mer**. Nya önskemål samlas i [TODO.md](TODO.md) och släpps som en större version. Buggfixar får versioner som v1.0.1, v1.0.2 och så vidare, och testas i betan innan de släpps.

## v1.20 – 2 januari 2027

- Läsa om räknas på listan från när boken markerades. Markeringar från före 2027 räknas från 1 januari, så ”Listan ska inte växa” inte blir röd av dem. En bok som markeras som läsa om i år syns under Tillagda.
- Årsplanen: en planerad bok som lästs en annan månad får en grön ring i stället för grå prick.
- Ospecificerat för ett år som är slut: per bok Flytta till nästa år, Ta bort från listan (Bortvalda) eller Ta bort ur planen. Ospecificerat räknas per år.
- Ta bort i planen tar bort boken med den titeln, inte den på samma plats i listan (fel bok kunde försvinna om planen ändrades samtidigt).
- Planloggen under Mer: alla ändringar i planen, med tid, bok, varifrån och vart.

## v1.19 – 2 januari 2027

- Kommande böcker med ”kommer 2027” hade sparats som 1 januari 2027 och räknades på nyårsdagen som utgivna och tillagda (11 st). De är kommande igen, och 1 januari tolkas nu alltid som att bara året är känt, även från Google Books och Open Library.
- Statistik, Listan <år>: klicka på Tillagda, Lästa eller Borttagna för att se böckerna, och om en bok räknas för att den kom ut.

## v1.18 – 30 december 2026

- Statistik: klicka på romaner, noveller eller sidor för att se böckerna, numrerade i den ordning du läste dem. Omlästa böcker står med en gång per läsning.

## v1.17 – 30 december 2026

**Semester i Plan**
- Lägg till semester under årsvyn: namn, från och till. Semestern får en egen ruta sist i årsvyn, före Ospecificerat, och månaderna den ligger i visar en länk dit.
- Böcker läggs i semestern som i en månad: dra dit, sök, eller välj semestern i bokkortets Plan-fält. En bok ligger på ett ställe.
- Semestervyn: sidor mot vad du brukar hinna, Inför resan (Har, Finns att låna, I kö, Saknar tillgång, köer som blir klara efter avresan, lån som går ut före hemresan), och efteråt Läst, Läst efter semestern eller Inte läst.
- Hem: Semester om N dagar två månader innan, och dag N av M under resan.
- Flyttar: mellan en månad och en semester i den månaden räknas inte som flytt. Andra flyttar ur en påbörjad semester minns, och boken visar ”från semestern”.
- Statistiken är oförändrad: böcker räknas i månaden de blev lästa.

## v1.16.1 – 30 december 2026

- Plan och Hem kraschade när planen innehöll en titel som inte finns i boklistan. Rättat.
- The Good Daughter ligger i januari 2027 utan flyttmarkering (engångsrättelse).

## v1.16 – 28 december 2026

**Plan mot verklighet**
- En planerad bok räknas som läst i en månad bara om Läst klart ligger i den månaden. Annars visas Läst senare (datum), Läst tidigare eller Inte läst.
- När en månad är slut: Flytta till … för varje oläst bok, eller Flytta alla.
- Månaden minns böcker som flyttats eller tagits bort ur planen (Planerat, men flyttat), oavsett om du drar, väljer månad på bokkortet eller trycker Flytta. Den flyttade boken visar ”från december”.
- Läst utan att vara planerat: böcker du läste klart i månaden utan att de var planerade.
- Hela året: Lästa i planerad månad. Prickarna är gröna bara om boken lästes den månaden.
- En bok kan bara vara planerad i en månad; lägger du till den i en annan flyttas den.
- Hem: ”4 av 7 lästa” räknar böcker lästa den månaden.

## v1.15 – 26 december 2026

**Plan**
- Visar bokens Tillgång i stället för den gamla statusen: Finns på Broward, I kö på Göteborg, Pausad kö, Notify, Lånad från …, Bok finns, Ska köpas. Finns den på flera bibliotek står det Finns på flera bibliotek.

**Rättelser**
- Ska köpas försvinner när Tillgång säger Köpt, även när ett bibliotek står först. Böcker som redan hade fått fel status rättas.
- Alamosa heter Colorado: källa och Tillgång rättas, och en gammal regel som bytte Colorado till Alamosa vid varje start är borta.
- Hem på mobilen: Läsmål 2027 ”börjar 1 januari” i stället för ”inte satta än”.

## v1.14 – 23 december 2026

**Inkorgen**
- En enda Genomför-knapp, längst ner. Den stannar i nederkanten av skärmen medan något är valt.
- Alla förslag klickas i på samma sätt: en knapp som säger vad som händer (Byt namn, Lägg till i Serier, Markera som avliden …) eller Nej tack. Med, Hoppas över och Godkänn är borta.
- Samma författare skriven på olika sätt: visar hur många böcker varje stavning har, och du väljer vilken som gäller.
- Saknade uppgifter: förslag på originalspråk utifrån dina andra böcker av författaren. Språkförslag utgår från titeln (svenska eller engelska ord); säger originalspråket och dina andra böcker emot varandra blir det inget förslag.
- Varje dag och Varje vecka beskriver allt som söks.

**Sidantal**
- Sidantal under 40 från Open Library och Google Books godtas inte längre. Sådana som redan fyllts i rensas och söks om (de gjorde böcker till noveller).
- Infinity Gate: 499 sidor och Pandominion #1 från Goodreads.

## v1.13 – 23 december 2026

**Inkorgen**
- Saknade uppgifter samlar allt som saknas: Kön, Språk och Genre visar appens förslag först (klicka i och godkänn) och sedan böckerna att fylla i själv. De separata sektionerna för kön, språk och genreförslag är borta, liksom rutor med 0.
- Lista för Claude finns under Genre och Omslag.
- Rutan ”Jag har gjort N förslag” är borta; förslagen godkänns där de visas.
- Varje dag och Varje vecka säger ”kördes 22 dec” i stället för olika sorters ”senast”.

**Uppdateringar**
- En ny version av appen hämtas direkt, utan att du behöver ladda om flera gånger.

## v1.12 – 22 december 2026

**Betyg**
- Ruta för egna tankar under Betyg (räknas inte in i betyget).
- Knappen Ta bort betyget är borta: klicka på samma stjärna igen för att ta bort ett snabbbetyg, eller – på en fråga.
- Läser du om en bok följer betyget, svaren och tankarna med den tidigare läsningen och visas under Betyg. Omläsningen får ett eget betyg.

**Statistik**
- Varje läsning räknas: en omläst bok räknas både det år du läste den först och när du läser om den, i alla delar av Statistik (språk, genre, författare, källa, betyg med mera), med betyget från just den läsningen.

**Sökningarna**
- Varje vecka visar vad som hände vid senaste försöket: om det avbröts innan det var klart eller om Wikidata inte svarade.

## v1.11.2 – 22 december 2026

- Den dagliga sökningen räknas som klar först när alla sökningar har kört klart. Stängs appen eller läggs den i bakgrunden för tidigt fortsätter sökningen nästa gång appen öppnas (förut stod dagen som klar direkt och inget kördes förrän nästa dag).

## v1.11.1 – 22 december 2026

- Läsmålet Fyra originalspråk visar "över" när du läst fler språk än målet, som de andra målen (räknaren stannade på målet).

## v1.11 – 21 december 2026

**Inkorgen**
- Ny sektion: Lästa utan format eller källa (läst 2020 och framåt). Klicka i hur du läste boken; bara tomma fält fylls i. Vet inte för alla döljer de som inte går att lösa.
- Libby lånehistorik: läs in eller klistra in historiken från Libby (Shelf → Timeline → Export) under Import och export. Visar lånade böcker som är olästa i appen och uppgifter som säger emot ett lån före läsdatumet (med Ändra eller Stämmer). Lästa böcker utan källa får ett förslag på bibliotek. Historiken sparas i webbläsaren tills du trycker Stäng.
- Bevakningen räknar bara nya träffar. Böcker du valt bort eller som redan finns visas inte längre som träffar.

**Datum**
- Till och med september 2023 betyder den 1:a i månaden hela månaden (2015 och tidigare hela året), överallt i appen: visning, statistik, takten i Plan och jämförelser.

**Jämförelser med Goodreads och Libby**
- Ett inledande The, A eller An räknas inte, och ð, þ, æ, ø och ß läses som d, th, ae, o och ss (Last Time I Lied = The Last Time I Lied, Sigurdardottir = Sigurðardóttir).

## v1.10.3 – 15 december 2026

- Kommande böcker har ingen Tillagd: de kommer in på listan på utgivningsdagen, som då blir Tillagd. Gäller även befintliga böcker (rättas när appen öppnas). Lästa och påbörjade böcker rörs inte.
- Listan 2026 och uppskattningen på startsidan räknar kommande böcker först när de kommit ut, även de med bara år eller kommande.
- Den dagliga datumsökningen letar datum även för kommande böcker med bara år (t.ex. från Goodreads Want to Read).

## v1.10.2 – 15 december 2026

- Knappen Tillgång under Saknade uppgifter är borttagen. Den räknade böcker som har bibliotek från arkets Källa och Status, och böcker helt utan tillgång står redan under Tillgång att se över.

## v1.10.1 – 15 december 2026

- Goodreads Want to Read och Libby wish list föreslår inte längre böcker som bara ligger under Serier.

## v1.10 – 15 december 2026

**Sökningarna**
- Sökningarna startade om vid varje sparning och kunde gå hela tiden. Nu finns två körningar: **Varje dag** (nya böcker, utgivningsdatum och det som saknas) och **Varje vecka** (luckor i serier, Hugo och Nebula), var sin med Kör nu i Inkorgen. En manuell körning flyttar inte schemat.
- Svarar inte Google Books eller Wikidata väntar sökningen till nästa dag i stället för att börja om varje gång appen öppnas.
- Författare känns igen oavsett hur initialerna skrivs (TJ Klune = T. J. Klune = T.J. Klune).
- Visa träffarna: vad den senaste sökningen efter nya böcker hittade och varför de inte hamnade i Inkorgen.

**Inkorgen**
- Siffran på Inkorg-fliken och notisen på startsidan syns igen (räknades fel sedan v1.9).
- Saknade uppgifter har en knapp för Tillgång (olästa utan bibliotek, utom de som står under Tillgång att se över). Lista till Goodreads heter Lista för Claude och ligger där. Saknar sidantal under Att titta på själv är borttagen (dubblett).
- Inte utgiven än: böcker utan känt datum frågas inte om tillgång, syns under Kommande och får ett datum letat. Skriv kommande i Utgivningsdatum, eller klicka Inte utgiven än i Tillgång att se över.

**Böcker**
- Bara under Serier (under Flytta från listan): en oläst seriebok flyttas från listan till Serier som ej läst.
- Börja läsa idag och Markera som läst idag är borttagna från bokkortet (görs från startsidan).

**Import och export**
- Uppdelad i fällbara grupper, stängda från början: Säkerhetskopia, Google Sheets, Goodreads och Libby.
- Goodreads Want to Read: läs in exporten från Goodreads, så jämförs Want to Read med listan. Det som saknas hamnar i Inkorgen med Lägg till och Samma bok. Ljudböcker hoppas över.
- Omslag från Lista för Claude läggs in en omgång i taget, bara där omslag saknas.

## v1.9.1 – 12 december 2026

- Libby-märket (📚/🔔) räknas fram från Tillgång: ett bibliotek med Finns, I kö eller Lånad ger 📚, bara Notify ger 🔔. Tas biblioteket bort försvinner märket. Libby-filtret och förslagen räknar likadant.
- Böcker med den gamla markeringen Finns i Libby (från arkets Bi-kolumn) men utan bibliotek hamnar i Tillgång att se över.
- Libby wish list: ljudböcker räknas aldrig. Böcker på listan utan bibliotek får en knapp per bibliotek; Lägg till lägger boken utan bibliotek. Den gamla markeringen sätts aldrig.

## v1.9 – 12 december 2026

**Libby wish list** (under Mer → Import och export)
- Läs in wish list från Libby (Spreadsheet/CSV som fil, eller Data/JSON inklistrad). Jämförelsen hamnar i Inkorgen; inget sparas förrän Genomför.
- På din lista: olästa böcker från wish list utan bibliotek i Tillgång kan markeras Finns i Libby.
- Inte på din lista: kan läggas till bland Att läsa (med omslag och ISBN från Libby). Liknande böcker som redan finns, även bortvalda, visas som "Kanske samma som …", och Samma bok gör att titeln inte visas igen.
- Inget bibliotek tas från filen: Libby anger biblioteket där boken taggades, inte där den finns.

**Övrigt**
- Menyvalet Säkerhetskopia heter nu Import och export.
- Goodreads-filen saknar BOM, så att Goodreads hittar titlarna.

## v1.8 – 11 december 2026

**Export** (under Mer → Säkerhetskopia)
- Till arket (TBR): hela fliken TBR som en CSV-fil, A–X med rubriker, för Arkiv → Importera → Ersätt aktuellt kalkylblad. Formlerna i T/F, MOL och DTR följer med. Bi och Pi räknas fram från Tillgång för olästa böcker; Källa och Format bara för lästa.
- Till Goodreads: lästa böcker som importfil (datum läst, datum tillagd, betyg i hela stjärnor, hyllan read). Nya tar böcker från ett datum och flyttar datumet framåt; början är 2 december 2026, allt före är redan loggat.

**Inkorgen**
- Lästa utan betyg: böcker lästa från november 2026 som saknar betyg. Klick öppnar bokkortet; raden försvinner när betyget är sparat.

## v1.7.1 – 9 december 2026

**Statistik**
- En enda årsväljare, med Alla år som eget val. Ett valt år visar böcker och sidor per månad och Listan för det året; Alla år visar totaler, snitt per år och diagrammen per år. Fördelning och Rekord följer väljaren.
- Nytt: sidor per månad, som ruta med snitt och som diagram bredvid böcker per månad.
- Längsta uppehåll räknar bara dagar då ingen bok alls var igång. Tidigare blev det ett uppehåll om du började en bok innan den förra var slut.
- Utgivningsdecennium i storleksordning.
- Diagrammens axel har plats för stora tal (20 000 klipptes).

## v1.7 – 7 december 2026

**Prisböcker**
- Prisböcker som inte ligger på läslistan har ett eget kort: omslag, uppgifter, Goodreads-länk. Titel, författare och genre kan rättas, och boken kan läggas på listan därifrån.
- Omslag och uppgifter från Goodreads för närmare 1000 prisböcker (lades in en gång, bara i tomma fält).
- Kön och originalspråk tas från dina egna böcker av samma författare, annars från Wikidata. År tas från prislistan när inget annat finns.
- Kortromaner utan egen utgåva kan markeras Ingen egen utgåva (förslag i Inkorgen). Priskortet visar då vilken bok novellen finns i, och om den boken ligger på din lista.
- Pristitlar som egentligen är två böcker (Blackout/All Clear) räknas som på listan när båda delarna finns där, och som lästa när båda är lästa.
- Ingen löpande koll av prisböcker som inte ligger på listan. Varje ny prisbok söks en gång; läggs den på listan kollas den som alla andra böcker.

**Plan**
- Ospecificerat: böcker du vill läsa ett visst år men inte bestämt månad för. Finns som ruta i Plan och som val på bokkortet.
- Bokkortet och Plan-fliken visar alltid samma sak.

**Nya böcker av dina författare**
- Förslag som du redan har med en annan undertitel döljs.
- Svenska nyutgåvor av äldre böcker (kollas i Libris) och rollspel hoppas över.
- Mer info hämtas även från Google Books, och har alltid en Goodreads-länk.
- Senast sökt visar hur många träffar som faktiskt hamnade i Inkorgen.

**Övrigt**
- Statusraden i Inkorgen visar bara sökningar som faktiskt pågår, med siffror.
- Goodreads logotyp räknas aldrig som omslag (en bok på listan hade fått den).
- Frågor till andra tjänster avbryts efter 20 sekunder i stället för att hänga.

## v1.6 – 6 december 2026

**Prislistorna**
- Goodreads Choice, Hugo och Nebula: varje prisbok får omslag, sidantal, år, serie, kön, originalspråk och genre direkt i listan under Priser, även om den inte finns på läslistan. Under titeln syns sidantal, serie och genre.
- Uppgifterna tas från din egen bok med samma titel om den finns, annars från Open Library, Google Books och Wikidata. Saknas något letas det efter en gång i veckan; inget skrivs över.
- Lägg på listan: prisböcker som inte finns på läslistan kan läggas bland Att läsa direkt från Priser, med alla uppgifter ifyllda.
- Nya prisböcker som godkänns i Inkorgen får uppgifterna direkt efter Genomför.

## v1.5.3 – 5 december 2026

- Bokkortet behåller rullningen när du klickar i det (betyg, tillgång, genre, omslag, Redigera …). Förut hoppade det upp till början.

## v1.5.2 – 5 december 2026

- Läst %: siffran du skriver in ligger kvar även om sidan ritas om av ett bakgrundsjobb (förut kunde den hoppa tillbaka om man inte sparade snabbt, särskilt på telefonen).

## v1.5.1 – 4 december 2026

- Inkorgen: Nya i Goodreads Choice 2026. Plats 1–3 efter röster i de kategorier som redan finns i listan, vinnaren markerad. Godkända läggs till under Priser.

## v1.5 – 2 december 2026

**Veckokörningen och städning** (se README för exakt vad varje jobb gör)
- Nya böcker av Ja-författare söks i Open Library, Google Books och Libris (förut bara Open Library).
- Hittas en ny bok av en författare som har en "Untitled"-bok med ungefär samma utgivning föreslås "Untitled → riktig titel" i Inkorgen i stället för en ny bok.
- Kommande böcker: utgivningsdatumet kollas varje vecka tills boken är ute. Ändringar görs direkt och visas i Inkorgen (Behåll / Ångra).
- Allt som saknas letas efter varje vecka, för alla böcker. Sidantal, år och omslag fylls i direkt (bara tomma fält, inget skrivs över). Genre, kön och originalspråk blir förslag i Inkorgen.
- Kommande böcker letas också, men visas inte i Inkorgen förrän de är utgivna.
- Inkorgen: Saknade uppgifter (det som återstår efter sökningen), Kön och originalspråk, Nya omslag, Ändrade utgivningsdatum, Titel för Untitled.

**Omslag**
- Klicka på omslaget på bokkortet för att byta (Open Library, Google Books, egen länk) eller ta bort det. Ett borttaget eller utbytt omslag läggs aldrig in igen.
- Strängare kontroll: titeln måste stämma och författarens för- och efternamn finnas med. Titlar som Untitled/TBA söks inte alls.

**Övrigt**
- Å, Ä och Ö är egna bokstäver i sortering och sökning (Ø som Ö, Æ som Ä).
- Serielistan i Redigera visar bara författarens egna serier (även avslutade) och följer författarfältet direkt.
- Inkorgen: Dölj heter Visa inte igen.
- Läsmål 2027: non-fiction (facklitteratur + biografi) är 4.

## v1.4 – 1 december 2026

**Genre**
- Ny bok: när du väljer en träff i sökningen slås genren upp (Open Library, Google Books) och markeras i formuläret innan du sparar.
- Inkorgen, Genreförslag: förslag från Goodreads, Open Library och Google Books. Böcker utan förslag visas med alla genrer att välja bland, eller Dölj. Nya genrer märks "(ny)".
- Nya genrer i listan när du godkänner dem, t.ex. Biografi, Young adult, Romance. Romace heter Romance.
- Engångskörning 1 december: genrer och omslag från Goodreads för böcker som saknade dem (omslagen lades in direkt).

**Läsmål**
- Facklitteraturmålet gäller non-fiction: facklitteratur och biografier. Målet för 2027 är 5.

**Bibliotek**
- Redigera bibliotek: namn (byts överallt: tillgång, källa och läst via, även bakåt), köplatser, lån, lånetid och kort.

**Inkorgen**
- Tillgång att se över: även olästa böcker helt utan tillgång, och valen Lokal fil och Fysisk bok.
- Stavfel: rättelser av titlar och namn som hittades vid Goodreads-körningen.
- Lista till Goodreads: kopierar böcker som saknar genre eller omslag, för att klistra in till Claude.

## v1.3.8 – 1 december 2026

- Inkorgen: alla val (Har legat länge på listan, Vill du läsa mer av, Författare du inte vill läsa mer av, Nya böcker, Dölj, Tillgång att se över) markeras först och sparas med en gemensam knapp "Genomför N ändringar". Listorna står still medan du klickar.
- Ny bok: söker även på titel i Libris när Open Library och Google Books inte hittar något. Bra för svenska böcker.

## v1.3.7 – 1 december 2026

- Ny bok: har Tillgång (bibliotek, lokal fil, fysisk bok, Kanske) i stället för de gamla fälten Format, Status, Källa och Libby. Valen sparas med Spara.

## v1.3.6 – 30 november 2026

- Inkorgen, Tillgång att se över: valet "Inget bibliotek" för böcker som inte finns på något av dina bibliotek. Boken räknas som genomgången och syns under Ingen tillgång i Böcker. Status och källa rörs inte.

## v1.3.5 – 30 november 2026

- Inkorgen, Tillgång att se över: som de andra förslagen. Klicka i bibliotek (flera går bra) eller Dölj, och tryck sedan "Genomför N ändringar". Inget sparas innan dess, och listan står still.

## v1.3.4 – 30 november 2026

- Inkorgen, Tillgång att se över: en knapp "Klar med N böcker". Ersattes samma dag av v1.3.5.

## v1.3.3 – 30 november 2026

- Inkorgen, Tillgång att se över: listan står still när du klickar (bokstavsordning, böckerna behåller sin plats).

## v1.3.2 – 30 november 2026

- Inkorgen, Tillgång att se över: det går att välja flera bibliotek per bok. Ett klick till på samma val tar bort det. Boken ligger kvar tills du trycker Klar.

## v1.3.1 – 30 november 2026

- Hem: översta raden är som förut (böcker, sidor, månadens plan, listan, läsmål). Läsmålen syns bara som en rad i sista kortet, t.ex. "5 av 7 i fas", inte som en ruta per mål.

## v1.3 – 30 november 2026

**Tillgång**
- Bokkortet har en del Tillgång med en rad per bibliotek: – / Finns / Notify / I kö / Lånad. I kö har väntetid i veckor och Pausad, Lånad har lånedatum och återlämningsdag. Bara bibliotek med något ifyllt visas; övriga ligger som knappar under "Andra bibliotek".
- Under Annat: Lokal fil och Fysisk bok (Köpt, Lånad, Annat, och för fysisk bok även Ska köpas).
- Kanske är en ruta längst ner i Tillgång.
- Waitlist betyder att boken finns på biblioteket med kö på titeln, och visas som Finns.
- Ingen gammal information skrivs om. Tillgång läses fram ur status och källa och sparas först när du ändrar något.
- Börja läsa och Läst klart frågar hur du läser boken när det finns flera sätt. Läst klart frågar också när ingenting är ifyllt (bibliotek, lokal fil, fysisk bok eller Vet inte). Svaret blir Källa och Format.
- Läst klart behåller källa, format och lånedatum. Biblioteksrader tas bort, lokal fil och fysisk bok ligger kvar.
- Lästa böcker visar bara Format och Källa under Redigera.
- Inkorgen: sektionen "Tillgång att se över" för olästa böcker där den gamla statusen inte räcker (Waitlist, Lånad eller kö utan bibliotek, Ska lånas utan bibliotek). Ett klick sparar.

**Böcker och bibliotek**
- Status i Böcker hämtas från Tillgång: Lånad, I kö, Pausad kö, Notify, Finns på bibliotek, Lokal fil finns, Bok finns, Ska köpas, Kanske, Ingen tillgång.
- Nytt filter per bibliotek (bara aktiva bibliotek). "Har tillgång till nu" ligger bredvid de andra listorna. Libby-listan är borttagen. Typlistan börjar med "Alla typer".
- Hem, Lån och köer: bara lån och köer, inte Notify.
- Bibliotek: Lägg till bibliotek (namn, lånetid, köplatser, lån). Köer och lån räknas per bibliotek från Tillgång.

**Genre**
- Genre väljs under Redigera: Skönlitteratur, Historisk roman, Mystery & thriller, Fantasy, Science fiction, Skräck, Facklitteratur, och egna genrer. Flera går bra. Egen genre går före den hämtade (Goodreads Choice, Open Library).
- En bok med flera genrer räknas i alla.

**Läsmål (från 2027)**
- 50 romaner, sidor (romanmålet × ditt snitt per roman de tre senaste åren), listan ska inte växa, 10 från backloggen, fyra originalspråk, 6 prisböcker, 2 facklitteratur.
- Plan: kortet Läsmål, ihopfällt som standard med en rad sammanfattning. Ett år som inte har börjat visar "Börjar 1 januari".
- Hem: sista kortet i översta raden visar "5 av 7 i fas" (mot årets slut "klara").
- Plan: en gul eller röd prick efter sidantalet när en månad har för mycket.

**Plan och Statistik**
- Plan, året: "kvar att läsa" i stället för "av dem lästa". Plan tittar framåt, Statistik bakåt.
- Statistik: Språk jag läste på, Format och Författarens kön är delade staplar med andelar. Nytt kort Format. Källa visar bibliotekets namn, Lokal fil, Köpt bok eller Lånad bok.
- Statistik: korten under Fördelning går att dra till ny plats på datorn. Ordningen gäller på alla enheter.

**Övrigt**
- Tidigare läst syns bara när det finns en; annars en knapp "Lägg till en tidigare läsning".
- ISBN visas inte längre. Raden "Genre: ingen uppgift" visas inte.

## v1.2.2 – 30 november 2026

**Buggfix och återställning**
- v1.3-betan skrev över status, källa, lånedatum, återlämning och väntetid när olästa böcker sparades. Betan är tillbaka på samma version som appen.
- Nytt under Mer → Säkerhetskopia: Återställ tillgång från säkerhetskopia. Visar böckerna betan ändrade, vad som skiljer mot säkerhetskopian, och skriver tillbaka bara de fälten för de böcker du väljer.

## v1.2.1 – 28 november 2026

**Buggfix**
- Inkorgen: datum för senaste sökningen visas även om ingen sökning har körts sedan v1.2. Det räknas då fram ur när författarna senast söktes.

## v1.2 – 28 november 2026

**Läser nu**
- Klicka på dagrutan och fyll i hur långt du har läst, i procent eller som sida. Rutan visar "40 % läst" med heldragen stapel; dagarna efter räknar appen vidare och visar "beräknat läst" med ljus stapel.
- Beräknat slutdatum räknas om från sidorna som är kvar, med en blandning av din takt i boken och ditt snitt för bokens språk. Ju mer du har läst, desto mer väger boken själv.
- Läst klart sätter 100 %. Går även i mobilen.

**Statistik**
- Listan per år som ett kompakt kort i den lediga platsen bredvid Betyg.
- Böcker i år delad i romaner och noveller, med var sin jämförelse mot förra året.

**Inkorgen**
- Datum för senaste sökningen efter nya böcker.
- Rättade författarnamn och avlidna författare (Wikidata) blir förslag att godkänna i stället för att ändras direkt.

**Bokvyn**
- Betyg visas bara för lästa böcker.
- Tidigare läst och Lägg till läsning ligger under ✎ Redigera.

## v1.1.2 – 28 november 2026

**Läser nu**
- Snitt per bok är borttaget. Det räknades på ett annat sätt än slutdatumet och gav intryck av att man låg efter.
- I stället: hur många procent av boken du beräknas ha läst, med en tunn stapel, och beräknat slutdatum.
- Beräkningen använder din lästakt för böcker på samma språk som den du läser.
- Bok #43 i stället för #43.

## v1.1.1 – 27 november 2026

**Buggfixar**
- Hem i mobilen: Plan för månaden visar också böcker du läser och böcker som inte finns i listan. Den sa "Allt i planen är läst" fast det inte var det.
- Hem i mobilen: kortet med lån och köer heter Lån och köer (eller I kö), som på datorn.

## v1.1 – 27 november 2026

**Hem på datorn**
- Ny ruta i översta raden: Läsmål, med grön, gul eller röd markering och länk till Plan. Visar "Inte satta än" tills målen finns.
- Läser nu är en remsa över hela bredden. Vid omslaget: sidor, utgivningsår, serie och lånedatum när boken är lånad. Sex uppgifter på fasta platser: dag (och snitt per bok), när du är klar i din takt, tid på listan innan du började, vilken bok av författaren det är, vilket nummer i år och i månaden, och läsmål.
- Knapparna Läst klart och Gav upp direkt på Hem.
- Tre kolumner under: Plan för den här månaden, Plan för nästa månad, Lån och köer.

**Hem i mobilen**
- Enklare startsida: en statusrad, Läser nu med knappar, månadens olästa planböcker med Börja, Att hålla koll på (lån och köer i datumordning) och knapparna Ny bok, Sök och Slumpa nästa.

**Köer**
- Nytt fält Väntetid (veckor) för böcker i kö. Appen visar ett beräknat datum, till exempel "I kö · ca 8 jan (6 v)", och sorterar kön efter det. Pausade köer får inget datum.
- Knappen Lånad på köade böcker gör om dem till lån med dagens datum.

**Plan**
- Kort för Läsmål överst, där målen kommer att visas.

**Mindre ikoner**
- Text i stället för ✓, ✕, + och ▶ på knappar, och ingen klocka före "på listan". Slumpa, Sök nya böcker nu, Libby-symbolerna i Böcker och ⏳/🎉 vid utgivning är kvar.

**Buggfixar**
- Markera som läst idag, Börja läsa idag och Lånad idag sparade inte alltid dagens datum när datumfältet syntes i bokvyn.

## v1.0 – 27 november 2026

Första versionen. Bokhyllan flyttade från arket och claude.ai till en egen app med data i Firebase.

**Grunden**
- Inloggning med Google, data i Firebase, installeras som app i mobilen.
- Arket är inte längre huvudkälla. Det finns kvar orört.
- Säkerhetskopia under Mer.

**Hem**
- Läser nu, Plan för månaden, Läsmål 2027 (tomt än) och Lån och köer.
- Dra en bok från Plan eller Lån och köer till Läser nu. På telefonen finns knappen ▶ Börja.
- Påminnelser när en bok släpps om en vecka eller idag.
- Hur lång tid det tar att läsa hela listan, med beräknat slutdatum.
- Bokhyllan i övre vänstra hörnet leder till Hem.

**Böcker**
- Visar alla böcker som standard. Flikar: Att läsa, Läser, Kommande, Backlog, Lästa, Alla.
- Filter för genre, språk, sidor, kön, nästa del i serie och Libby (finns, notify, finns inte, vet inte).
- Sortering Bäst förslag först och knappen 🎲 Slumpa.
- Etiketten ⏱ tid på listan.

**Bokvyn**
- Fasta uppgifter bakom ✎ Redigera, Goodreads-länk på faktaraden.
- Format, status och källa hänger ihop. Status Lånad fyller i lånedatum, och appen räknar ut när boken ska tillbaka.
- Knappar: Lånad idag, Börja läsa idag, Markera som läst idag, Flytta från listan med anledning, val av planmånad.
- Flera tidigare läsningar kan läggas till och tas bort.
- Datum visas med den exakthet som finns: år till och med 2015, månad till augusti 2023, därefter hela datumet.

**Serier**
- Status per bok: Läst, Läser, På listan, Bortvald eller Inte på listan. Titlar som inte finns hos dig länkar till Goodreads, och + På listan lägger till med ett klick.
- Saknade delar föreslås i Inkorgen, från Wikidata eller fasta listor från Goodreads.
- Wikidata räknas bara när boken uttryckligen är del av en serie. Tv-avsnitt, noveller, antologier och onumrerade sidoberättelser hoppas över.
- Avbrutna serier och fristående böcker i samma värld får inga förslag.

**Författare**
- Läsa mer av författaren: Ja, Kanske, Nej, Vet ej eller Avliden. Avlidna markeras via Wikidata.
- ✎ Byt namn på författarsidan. Felstavade och förkortade namn rättas.
- Böcker du lägger till själv påverkas aldrig av svaret om författaren.

**Inkorg**
- Allt som hittas automatiskt hamnar här för godkännande, aldrig direkt i en lista.
- Bokbevakning: nya och kommande böcker av Ja-författare från Open Library, en gång i veckan från måndag. Knappen Sök nya böcker nu finns också.
- Saknade seriedelar, serieförslag, nya i Hugo och Nebula, dubbletter, författarnamn och frågor om böcker som legat länge.

**Priser**
- Hugo, Nebula och Goodreads Choice som egna flikar.
- Filter för år, roman eller novell, Vann båda och Nominerad till båda.
- Hugo och Nebula uppdateras från Wikidata en gång i månaden.

**Statistik**
- Romaner och noveller för sig, jämförelse med samma tid förra året. Allt går att klicka på.
- Rekord, Mest lästa författare och kortet Listan per år: tillagda, lästa, borttagna, listans storlek och hur slutdatumet har ändrats.
