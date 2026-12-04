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
  ['idrett', 'Karsten Warholm satte verdensrekord på 400 m hekk i Tokyo-OL med tiden ___.', '45,94', ['45.94']],
  ['idrett', 'Magnus Carlsen ble verdensmester i sjakk for første gang i ___.', '2013', []],
  ['idrett', 'Norges håndballkvinner vant sitt første OL-gull i ___ i 2008.', 'Beijing', ['peking']],
  ['idrett', 'Kristian Blummenfelt vant OL-gull i triatlon i ___.', 'Tokyo', ['tokyo 2020', 'tokyo-ol']],
  ['idrett', 'Casper Ruud tapte French Open-finalen i 2022 mot ___.', 'Rafael Nadal', ['nadal']],
  ['idrett', 'Aksel Lund Svindal vant OL-gull i utfor i ___ i 2018.', 'Pyeongchang', ['pyeongchang 2018', 'sør-korea']],
  ['idrett', 'Therese Johaug ble utestengt etter en positiv dopingprøve som kom fra en ___.', 'leppekrem', ['leppepomade', 'krem']],
  ['idrett', 'Erling Haaland satte Premier League-rekord med ___ mål i sesongen 2022/23.', '36', ['trettiseks']],
  ['idrett', 'Viktor Hovland ble i 2020 den første nordmannen som vant en turnering på ___.', 'PGA-touren', ['pga', 'pga tour', 'pga-tour']],
  ['idrett', 'Martin Ødegaard debuterte i Tippeligaen for Strømsgodset da han var ___ år.', '15', ['femten']],

  /* ---------- Elektronikk ---------- */
  ['elektro', 'Ifølge Ohms lov er spenning lik strøm ganger ___.', 'motstand', ['resistans']],
  ['elektro', 'Enheten for kapasitans heter ___.', 'farad', []],
  ['elektro', 'Enheten for induktans heter ___.', 'henry', []],
  ['elektro', 'I fargekoden på motstander står brun for tallet ___.', '1', ['en', 'én']],
  ['elektro', 'Den første transistoren ble laget ved Bell Labs i ___.', '1947', []],
  ['elektro', 'LED står for «Light Emitting ___».', 'Diode', []],
  ['elektro', 'Et vanlig alkalisk AA-batteri gir ___ volt.', '1,5', ['1.5', 'halvannen']],
  ['elektro', 'En vanlig norsk stikkontakt har en nominell spenning på ___ volt.', '230', []],
  ['elektro', 'Moores lov sier at antall transistorer på en brikke dobles omtrent hvert ___.', 'andre år', ['2 år', 'annet år', 'to år']],
  ['elektro', 'Arduino Uno bruker mikrokontrolleren ATmega___.', '328P', ['328']],
  ['elektro', 'USB står for «Universal Serial ___».', 'Bus', []],
  ['elektro', 'De fleste databrikker lages av halvledermaterialet ___.', 'silisium', ['silicon']],

  /* ---------- Norsk kultur ---------- */
  ['kultur', 'Henrik Ibsens «Et dukkehjem» hadde urpremiere i ___ i 1879.', 'København', ['kobenhavn']],
  ['kultur', 'Den første malte versjonen av Munchs «Skrik» er fra ___.', '1893', []],
  ['kultur', 'Teksten til «Ja, vi elsker» er skrevet av ___.', 'Bjørnstjerne Bjørnson', ['bjørnson']],
  ['kultur', 'Musikken til «Ja, vi elsker» er komponert av ___.', 'Rikard Nordraak', ['nordraak']],
  ['kultur', 'a-has «Take On Me» toppet Billboard-listen i USA i ___.', '1985', []],
  ['kultur', 'Jon Fosse fikk Nobelprisen i litteratur i ___.', '2023', []],
  ['kultur', 'Ifølge tradisjonen ble brunosten funnet opp av ___ i Gudbrandsdalen.', 'Anne Hov', ['anne']],
  ['kultur', 'Kon-Tiki-flåten seilte i 1947 fra Peru til ___.', 'Polynesia', ['raroia', 'tuamotu', 'fransk polynesia']],
  ['kultur', 'Nordmannen Thor Bjørklund patenterte ostehøvelen i ___.', '1925', []],
  ['kultur', 'Kvikk Lunsj kom på markedet i ___.', '1937', []],
  ['kultur', 'Kong Haakon VII het ___ før han ble norsk konge i 1905.', 'Carl', ['prins carl']],

  /* ---------- Jul i verden ---------- */
  ['jul', 'I Japan er det blitt tradisjon å spise ___ på julaften.', 'KFC', ['kentucky fried chicken', 'kylling', 'fried chicken']],
  ['jul', 'På Island kommer det ___ julenisser i dagene før jul.', '13', ['tretten']],
  ['jul', 'I Catalonia gjemmer folk en figur som gjør fra seg i julekrybben. Den heter ___.', 'caganer', []],
  ['jul', 'I Sverige ser mange «Kalle Anka» på TV klokka ___ på julaften.', '15', ['15:00', 'tre', '15.00']],
  ['jul', 'I Italia kommer heksen ___ med gaver 6. januar.', 'Befana', ['la befana']],
  ['jul', 'I Caracas i Venezuela har folk tradisjon for å komme seg til julemessen på ___.', 'rulleskøyter', ['rulleskoyter', 'skøyter']],
  ['jul', 'Den svenske julebukken i Gävle er laget av ___.', 'halm', ['strå']],
  ['jul', 'I Ukraina pynter mange juletreet med kunstig ___.', 'spindelvev', ['edderkoppnett', 'edderkopp']],
  ['jul', '«Stille natt» ble fremført første gang i ___ i 1818.', 'Østerrike', ['oberndorf']],
  ['jul', 'I Alpene skremmer den hornete skikkelsen ___ slemme barn i desember.', 'Krampus', []],
  ['jul', 'Juletreet på Trafalgar Square i London er hvert år en gave fra ___.', 'Oslo', ['norge']],
  ['jul', 'Rudolf med den røde mulen ble skapt i 1939 som reklame for et ___.', 'varehus', ['varehuskjede', 'kjøpesenter']],
  ['jul', '«Grevinnen og hovmesteren» heter på engelsk «___».', 'Dinner for One', []],

  /* ---------- Geografi og natur ---------- */
  ['natur', 'Norges lengste elv er ___.', 'Glomma', []],
  ['natur', 'Norges største innsjø er ___.', 'Mjøsa', []],
  ['natur', 'Verdens dypeste innsjø er ___.', 'Bajkal', ['baikal', 'bajkalsjøen']],
  ['natur', 'Hovedstaden i Australia er ___.', 'Canberra', []],
  ['natur', 'Det eneste pattedyret som kan fly, er ___.', 'flaggermus', []],
  ['natur', 'En blekksprut har ___ hjerter.', '3', ['tre']],
  ['natur', 'Landet med flest tidssoner, regnet med oversjøiske områder, er ___.', 'Frankrike', []],
  ['natur', 'Botanisk sett er bananen et ___.', 'bær', []],
  ['natur', 'Hjertet til en reke sitter i ___.', 'hodet', ['hode']],
  ['natur', 'Wombat-bæsj har form som ___.', 'terninger', ['terning', 'kuber', 'kube']],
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
  ['blandet', 'Greta Garbos egentlige etternavn var ___.', 'Gustafsson', []],
  ['blandet', 'En flokk ugler kalles på engelsk «a ___ of owls».', 'parliament', []],
  ['blandet', 'En flokk kråker kalles på engelsk «a ___ of crows».', 'murder', []],
  ['blandet', 'Arsenal ble grunnlagt av arbeidere ved en ___ i Woolwich.', 'våpenfabrikk', ['våpenfabrikken', 'våpenverksted', 'ammunisjonsfabrikk']],
  ['blandet', 'Før han ble manager jobbet José Mourinho som ___ for Bobby Robson.', 'tolk', ['oversetter']],
  ['blandet', 'Coca-Cola ble først solgt som ___.', 'medisin', ['hostesaft', 'tonikum']],
  ['blandet', 'Donald Duck heter ___ på finsk.', 'Aku Ankka', []],
  ['blandet', 'Monopol-mannen heter på engelsk ___.', 'Rich Uncle Pennybags', ['mr monopoly', 'uncle pennybags']],
  ['blandet', 'Pelés egentlige fornavn er ___.', 'Edson', []],
  ['blandet', 'Ved siden av trenerjobben i St. Mirren drev Alex Ferguson en ___.', 'pub', ['bar', 'kneipe']],
  ['blandet', 'I 2020 satt Ronaldinho fengslet i ___ for å ha brukt falskt pass.', 'Paraguay', []],
  ['blandet', 'Zlatan Ibrahimović har svart belte i ___.', 'taekwondo', []],
  ['blandet', 'Dronningen i sjakk var opprinnelig en ___ og en av de svakeste brikkene.', 'rådgiver', ['vesir', 'minister']],
  ['blandet', 'Det første fotball-VM ble spilt i ___ i 1930.', 'Uruguay', []],
  ['blandet', 'Ole Gunnar Solskjær fikk kallenavnet «The Baby-Faced ___».', 'Assassin', []],
  ['blandet', 'Bodø/Glimt spiller hjemmekampene sine på ___.', 'Aspmyra', ['aspmyra stadion']],
  ['blandet', 'Erling Haaland ble født i den engelske byen ___.', 'Leeds', []]
];
