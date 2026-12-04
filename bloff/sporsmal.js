/* BB Bløff – spørsmål
   Legg til nye spørsmål nederst i riktig kategori, ett per linje:
   ['kategori-id', 'Spørsmål med ___ der svaret skal stå.', 'Riktig svar', ['andre', 'godkjente', 'svar']],
   De godkjente svarene brukes for å stoppe spillere som skriver det riktige svaret som bløff.
*/
window.BLOFF_KATEGORIER = [
  { id: 'idrett',  navn: 'Norsk idrett (etter 2000)' },
  { id: 'elektro', navn: 'Elektronikk' },
  { id: 'kultur',  navn: 'Norsk kultur' },
  { id: 'jul',     navn: 'Jul i verden' },
  { id: 'natur',   navn: 'Geografi og natur' },
  { id: 'topp',    navn: 'Verdenstoppen' },
  { id: 'blandet', navn: 'Blandet' }
];

window.BLOFF_SPORSMAL = [
  /* ---------- Norsk idrett (etter 2000) ---------- */
  ['idrett', 'Ole Einar Bjørndalen vant ___ OL-gull i Salt Lake City i 2002.', '4', ['fire']],
  ['idrett', 'Marit Bjørgen vant totalt ___ OL-gull i karrieren.', '8', ['åtte']],
  ['idrett', 'Norge tok ___ gullmedaljer i vinter-OL i Beijing i 2022.', '16', ['seksten']],
  ['idrett', 'Karsten Warholm satte verdensrekord på 400 m hekk i Tokyo-OL. Tiden var et sted mellom 30 og 60 sekunder. Nøyaktig hva var tiden? ___ sekunder', '45,94', ['45.94', '45,94 sekunder']],
  ['idrett', 'Magnus Carlsen ble verdensmester i sjakk for første gang i ___.', '2013', []],
  ['idrett', 'Norges håndballkvinner vant sitt første OL-gull i ___ i 2008.', 'Beijing', ['peking']],
  ['idrett', 'Kristian Blummenfelt vant OL-gull i triatlon i året ___.', '2021', ['2020']],
  ['idrett', 'Casper Ruud tapte French Open-finalen i 2022 mot ___.', 'Rafael Nadal', ['nadal']],
  ['idrett', 'Den norske idrettsutøveren med flest følgere på Instagram er ___.', 'Erling Haaland', ['haaland', 'erling braut haaland']],
  ['idrett', 'Det høyeste antallet mål Nora Mørk har scoret i ett mesterskap (VM, EM eller OL) er ___.', '66', ['sekstiseks']],
  ['idrett', 'Therese Johaug ble utestengt etter en positiv dopingprøve som kom fra en ___.', 'leppekrem', ['leppepomade', 'krem']],
  ['idrett', 'Erling Haaland satte Premier League-rekord med ___ mål i sesongen 2022/23.', '36', ['trettiseks']],
  ['idrett', 'Viktor Hovland ble i 2020 den første nordmannen som vant en turnering på ___.', 'PGA-touren', ['pga', 'pga tour', 'pga-tour']],
  ['idrett', 'Martin Ødegaard debuterte i Tippeligaen for Strømsgodset da han var ___ år.', '15', ['femten']],

  /* ---------- Elektronikk ---------- */
  ['elektro', 'Ifølge Ohms lov er spenning lik strøm ganger ___.', 'motstand', ['resistans']],
  ['elektro', 'Enheten for kapasitans heter ___.', 'farad', []],
  ['elektro', 'Enheten for induktans heter ___.', 'henry', []],
  ['elektro', 'I fargekoden på en motstand står brun for tallet ___.', '1', ['en', 'én']],
  ['elektro', 'Den første transistoren ble laget ved Bell Labs i ___.', '1947', []],
  ['elektro', 'LED står for «Light Emitting ___».', 'Diode', []],
  ['elektro', 'Et vanlig alkalisk AA-batteri gir ___ volt.', '1,5', ['1.5', 'halvannen']],
  ['elektro', 'En vanlig norsk stikkontakt har en nominell spenning på ___ volt.', '230', []],
  ['elektro', 'Moores lov sier at antall transistorer på en brikke dobles. Omtrent hvor ofte? ___', 'hvert andre år', ['andre år', '2 år', 'annet hvert år', 'hvert 2 år', 'to år', 'hvert annet år']],
  ['elektro', 'Hva står USB for? ___', 'Universal Serial Bus', []],
  ['elektro', 'De fleste databrikker lages av halvledermaterialet ___.', 'silisium', ['silicon']],
  ['elektro', 'Tinos PC har ___ prosessorkjerner.', '16', ['seksten']],

  /* ---------- Norsk kultur ---------- */
  ['kultur', 'Henrik Ibsens «Et dukkehjem» hadde urpremiere på ___.', '1870-tallet', ['1870 tallet', '1870-årene']],
  ['kultur', 'Den første malte versjonen av Munchs «Skrik» er fra ___.', '1890-tallet', ['1890 tallet', '1890-årene']],
  ['kultur', 'Teksten til «Ja, vi elsker» er skrevet av ___.', 'Bjørnstjerne Bjørnson', ['bjørnson']],
  ['kultur', 'Musikken til «Ja, vi elsker» er komponert av ___.', 'Rikard Nordraak', ['nordraak']],
  ['kultur', 'a-has «Take On Me» toppet Billboard-listen i USA på ___.', '1980-tallet', ['1980 tallet', '80-tallet']],
  ['kultur', 'Jon Fosse fikk Nobelprisen i litteratur på ___.', '2020-tallet', ['2020 tallet']],
  ['kultur', 'Ifølge tradisjonen ble brunosten funnet opp av ___ i Gudbrandsdalen.', 'Anne Hov', ['anne']],
  ['kultur', 'Kon-Tiki-flåten seilte i 1947 fra Peru til ___.', 'Polynesia', ['raroia', 'tuamotu', 'fransk polynesia']],
  ['kultur', 'Nordmannen Thor Bjørklund patenterte ostehøvelen på ___.', '1920-tallet', ['1920 tallet', '20-tallet']],
  ['kultur', 'Kvikk Lunsj kom på markedet på ___.', '1930-tallet', ['1930 tallet', '30-tallet']],
  ['kultur', 'Kong Haakon VII het ___ før han ble norsk konge i 1905.', 'Carl', ['prins carl']],

  /* ---------- Jul i verden ---------- */
  ['jul', 'I Japan er det blitt tradisjon å spise ___ på julaften.', 'KFC', ['kentucky fried chicken', 'kylling', 'fried chicken']],
  ['jul', 'På Island kommer det ___ julenisser i dagene før jul.', '13', ['tretten']],
  ['jul', 'I Sverige ser mange «Kalle Anka» på TV klokka ___ på julaften.', '15', ['15:00', 'tre', '15.00']],
  ['jul', 'I Italia kommer heksen ___ med gaver 6. januar.', 'Befana', ['la befana']],
  ['jul', 'I Caracas i Venezuela har folk tradisjon for å komme seg til julemessen på ___.', 'rulleskøyter', ['rulleskoyter', 'skøyter']],
  ['jul', 'Den svenske julebukken i Gävle er laget av ___.', 'halm', ['strå']],
  ['jul', 'I Ukraina pynter mange juletreet med kunstig ___.', 'spindelvev', ['edderkoppnett', 'edderkopp']],
  ['jul', '«Stille natt» ble fremført første gang i ___ i 1818.', 'Østerrike', ['oberndorf']],
  ['jul', 'I Alpene skremmer den hornete skikkelsen ___ slemme barn i desember.', 'Krampus', []],
  ['jul', 'Juletreet på Trafalgar Square i London er hvert år en gave fra ___.', 'Norge', ['oslo', 'oslo kommune']],
  ['jul', 'Rudolf med den røde mulen ble skapt i 1939 som reklame for et ___.', 'varehus', ['varehuskjede', 'kjøpesenter']],
  ['jul', '«Grevinnen og hovmesteren» heter på engelsk «___».', 'Dinner for One', []],

  /* ---------- Geografi og natur ---------- */
  ['natur', 'Norges lengste elv er ___.', 'Glomma', []],
  ['natur', 'Norges største innsjø er ___.', 'Mjøsa', []],
  ['natur', 'Hovedstaden i Australia er ___.', 'Canberra', []],
  ['natur', 'Det eneste pattedyret som kan fly, er ___.', 'flaggermus', []],
  ['natur', 'En blekksprut har ___ hjerter.', '3', ['tre']],
  ['natur', 'Landet med flest tidssoner, regnet med oversjøiske områder, er ___.', 'Frankrike', []],
  ['natur', 'Botanisk sett er bananen et ___.', 'bær', []],
  ['natur', 'Hjertet til en reke sitter i ___.', 'hodet', ['hode']],
  ['natur', 'Wombat-bæsj har form som en geometrisk figur. Hvilken? ___', 'terning', ['terninger', 'kube', 'kuber', 'kubus', 'heksaeder']],
  ['natur', 'Flamingoer er rosa fordi de ___.', 'spiser reker og alger', ['spiser reker', 'spiser alger', 'maten de spiser']],
  ['natur', 'Skottlands nasjonaldyr er ___.', 'enhjørningen', ['enhjørning', 'en enhjørning']],

  /* ---------- Verdenstoppen ---------- */
  ['topp', 'Verdens høyeste bygning er ___ i Dubai.', 'Burj Khalifa', []],
  ['topp', 'Verdens største ørken, regnet med de kalde, er ___.', 'Antarktis', []],
  ['topp', 'Verdens mest solgte album gjennom tidene er ___.', 'Thriller', ['michael jackson thriller']],
  ['topp', 'Verdens minste land er ___.', 'Vatikanstaten', ['vatikanet']],
  ['topp', 'Verdens største dyr er ___.', 'blåhval', ['blåhvalen']],
  ['topp', 'Siden 2023 har ___ vært verdens mest folkerike land.', 'India', []],
  ['topp', 'Målt fra havbunnen er ___ verdens høyeste fjell.', 'Mauna Kea', []],
  ['topp', 'Verdens raskeste landdyr er ___.', 'gepard', ['geparden']],
  ['topp', 'Det dypeste kjente punktet i verdenshavene heter ___.', 'Challengerdypet', ['marianergropen', 'challenger deep']],
  ['topp', 'Verdens største øy er ___.', 'Grønland', []],
  ['topp', 'Den lengste tenniskampen i historien, Isner mot Mahut i 2010, varte i ___.', '11 timer og 5 minutter', ['11 timer', 'elleve timer']],

  /* ---------- Blandet ---------- */
  ['blandet', 'Coca-Cola ble først solgt som ___.', 'medisin', ['hostesaft', 'tonikum']],
  ['blandet', 'Zlatan Ibrahimović har svart belte i ___.', 'taekwondo', []],
  ['blandet', 'Det første fotball-VM ble spilt i ___ i 1930.', 'Uruguay', []],
  ['blandet', 'Erling Haaland ble født i den engelske byen ___.', 'Leeds', []]
];
