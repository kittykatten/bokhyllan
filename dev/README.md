# dev – verktyg för att testa och släppa Bokhyllan

Används bara under utveckling. Appen läser inget härifrån.

- `node dev/smoke.js` – röktest. Öppnar den vanliga appen och betan (dator och mobil) med låtsas-Firebase
  (`dev/stub/`) och testdata (`dev/fake.js`), går igenom alla vyer och kollar att inget går fel.
  Startar själv en lokal server på port 8765. Kräver Node och Playwright.
- `python3 dev/release.py` – bygger `index.html` från `beta/index.html` (tar bort beta-märkningen).
  Sätt versionen i betan först, och uppdatera `sw.js` och `CHANGELOG.md`.
- `node dev/plan-test.js` – Plan mot verklighet: en månad som är slut, med läst i tid, läst senare, oläst, oplanerat och Flytta till.
- `node dev/trip-test.js` – Semester i Plan: årsvyn, semestervyn, Hem, bokkortet, flytta böcker, skapa semester, en avslutad resa.
- `node dev/trip-move-test.js` – Semester och flyttar: mellan en månad och en semester i den månaden noteras inget, andra flyttar ur en påbörjad semester minns.
- `node dev/stats-list-test.js` – Statistik: klicka på romaner, noveller eller sidor för listan över lästa böcker.
- `node dev/list-drill-test.js` – Statistik, Listan <år>: Tillagda/Lästa/Borttagna visar böckerna och varför.
- `node dev/jan1-test.js` – ”kommer 2027” sparat som 1 januari blir kommande, inte utgiven och tillagd på nyårsdagen.
- `node dev/reread-list-test.js` – Läsa om och listan i år.
- `node dev/dot-test.js` – Grön ring i årsplanen för planerad bok läst en annan månad.
- `node dev/ospec-test.js` – Ospecificerat för förra året: Flytta till i år eller Ta bort från listan.
- `node dev/planlog-test.js` – Ta bort på titel, och Planloggen.
- `node dev/sametime-test.js` – ”mot samma tid förra året” räknar till och med samma datum.
- `dev/lib.js` – hjälp för egna tester: `open("beta/", {hash, mobile, init})` och `writesFor(page, id)`.

Inget här skriver till den riktiga databasen: Firebase byts ut mot `dev/stub/` och all annan nätverkstrafik stoppas.
