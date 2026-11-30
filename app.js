const DEMO_USER = { username: 'admin', password: 'admin123' };
const QUESTIONS_KEY = 'ishodnik-questions-v4';
const TEMPLATES_KEY = 'ishodnik-templates-v5';
const NOTES_KEY = 'ishodnik-grade-notes-v5';
const TRACKING_KEY = 'ishodnik-tracking-notes-v5';

const PROGRAMS = {
  "racunarstvo": {
    "label": "Tehničar za računarstvo",
    "code": "041625",
    "modules": [
      {
        "id": "osnove-mehanike-materijalne-tocke",
        "name": "Osnove mehanike materijalne točke",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Uvod u kinematiku",
          "Uvod u dinamiku",
          "Rad, energija i snaga",
          "Gravitacija"
        ]
      },
      {
        "id": "uvod-u-informacijske-i-komunikacijske-tehnologije",
        "name": "Uvod u informacijske i komunikacijske tehnologije",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Osnove računalnog sustava i internet",
          "Primjena uredskih aplikacija"
        ]
      },
      {
        "id": "uvod-u-programiranje",
        "name": "Uvod u programiranje",
        "cycle": "4",
        "csvet": 6,
        "suggestedGrade": "1",
        "siu": [
          "Osnove programiranja",
          "Spremnički tipovi podataka"
        ]
      },
      {
        "id": "primijenjena-elektrotehnika-i-elektronika",
        "name": "Primijenjena elektrotehnika i elektronika",
        "cycle": "4",
        "csvet": 8,
        "suggestedGrade": "1",
        "siu": [
          "Osnove zaštite na radu u elektrotehnici",
          "Elektrotehnika i elektronika u računarstvu",
          "Praktične osnove elektrotehnike i elektronike u računarstvu"
        ]
      },
      {
        "id": "digitalna-logika",
        "name": "Digitalna logika",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Osnovni logički sklopovi",
          "Složeni logički sklopovi"
        ]
      },
      {
        "id": "osnove-operacijskih-sustava",
        "name": "Osnove operacijskih sustava",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Uvod u operacijske sustave",
          "Osnovno održavanje operacijskih sustava"
        ]
      },
      {
        "id": "graa-racunala",
        "name": "Građa računala",
        "cycle": "4",
        "csvet": 7,
        "suggestedGrade": "1",
        "siu": [
          "Sklopovlje računala",
          "Arhitektura procesora i sabirnički sustavi",
          "Memorijski i pristupni sklopovi",
          "Rješavanje jednostavnih hardverskih i softverskih problema"
        ]
      },
      {
        "id": "osnove-termodinamike",
        "name": "Osnove termodinamike",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "2",
        "siu": [
          "Termičke pojave i idealni plin",
          "Termodinamički sustavi i procesi"
        ]
      },
      {
        "id": "dizajn-mreznih-stranica",
        "name": "Dizajn mrežnih stranica",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Strukturiranje mrežnih stranica HTML-om i CSS-om",
          "Vizualno oblikovanje mrežnih stranica CSS-om",
          "Napredna primjena CSS-a"
        ]
      },
      {
        "id": "osnove-multimedije-u-racunarstvu",
        "name": "Osnove multimedije u računarstvu",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Uvod u obradu slike, zvuka i videa",
          "Osnove 3D modeliranja",
          "Osnove izrade animacija"
        ]
      },
      {
        "id": "programiranje",
        "name": "Programiranje",
        "cycle": "5",
        "csvet": 7,
        "suggestedGrade": "2",
        "siu": [
          "Funkcije i rekurzija u programiranju",
          "Rad s korisničkim tipovima podataka i datotekama",
          "Algoritmi, strukture podataka i grafovi"
        ]
      },
      {
        "id": "tehnicko-i-poslovno-upravljanje-i-komuniciranje",
        "name": "Tehničko i poslovno upravljanje i komuniciranje",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "2",
        "siu": [
          "Tehničko i poslovno upravljanje",
          "Poslovno i elektroničko komuniciranje"
        ]
      },
      {
        "id": "racunalno-dokumentiranje-i-tehnicka-dokumentacija",
        "name": "Računalno dokumentiranje i tehnička dokumentacija",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "2",
        "siu": [
          "Računalno dokumentiranje i tehnička dokumentacija"
        ]
      },
      {
        "id": "oblikovanje-baze-podataka",
        "name": "Oblikovanje baze podataka",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Osnove sustava za upravljanje bazama podataka",
          "Oblikovanje relacijskih modela baze podataka"
        ]
      },
      {
        "id": "uvod-u-racunalne-mreze",
        "name": "Uvod u računalne mreže",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "2",
        "siu": [
          "Računalne mreže, protokoli i mrežno adresiranje",
          "Konfiguracija mrežnih uređaja i virtualnih lokalnih mreža (VLAN-ova)",
          "Napredna konfiguracija mrežnih uređaja i usmjeravanje"
        ]
      },
      {
        "id": "mikroprojekt-iz-racunarstva",
        "name": "Mikroprojekt iz računarstva",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Mikroprojekt iz računarstva"
        ]
      },
      {
        "id": "osnove-mehanike-fluida-rac",
        "name": "Osnove mehanike fluida",
        "cycle": "5",
        "csvet": 1,
        "suggestedGrade": "3",
        "siu": [
          "Mehanika fluida"
        ]
      },
      {
        "id": "osnove-harmonijskih-titraja-i-valova-rac",
        "name": "Osnove harmonijskih titraja i valova",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "3",
        "siu": [
          "Mehaničko titranje i valovi",
          "Elektromagnetsko titranje i valovi"
        ]
      },
      {
        "id": "covjek-i-zdravlje-rac",
        "name": "Čovjek i zdravlje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Održavanje homeostaze čovjeka",
          "Narušavanje homeostaze čovjeka",
          "Životni ciklus čovjeka",
          "Spolno zdravlje"
        ]
      },
      {
        "id": "napredno-programiranje",
        "name": "Napredno programiranje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Strategije rješavanja problema u programiranju",
          "Geometrija i manipulacija geometrijskim objektima u aplikacijama"
        ]
      },
      {
        "id": "upravljanje-bazom-podataka",
        "name": "Upravljanje bazom podataka",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Osnove upravljanja bazom podataka i postavljanje upita",
          "Napredno upravljanje bazom podataka i složeni upiti"
        ]
      },
      {
        "id": "primijenjena-matematika-i-racunalni-alati",
        "name": "Primijenjena matematika i računalni alati",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Primijenjena matematika i računalni alati"
        ]
      },
      {
        "id": "mini-projekt-iz-racunarstva",
        "name": "Mini projekt iz računarstva",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Mini projekt iz računarstva"
        ]
      },
      {
        "id": "uvod-u-mikroupravljace-i-razvojno-okruzenje",
        "name": "Uvod u mikroupravljače i razvojno okruženje",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Uvod u mikroupravljače",
          "Razvojno okruženje za mikroupravljače"
        ]
      },
      {
        "id": "uvod-u-umjetnu-inteligenciju-i-strojno-ucenje",
        "name": "Uvod u umjetnu inteligenciju i strojno učenje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Uvodni pojmovi umjetne inteligencije (UI)",
          "Pretraživanje prostora stanja",
          "Uvod u strojno učenje",
          "Osnove statistike"
        ]
      },
      {
        "id": "osnove-objektno-orijentiranog-programiranja",
        "name": "Osnove objektno orijentiranog programiranja",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Osnove objektno orijentiranog programiranja"
        ]
      },
      {
        "id": "osnove-interneta-stvari-iot",
        "name": "Osnove interneta stvari (IoT)",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Internet stvari (IoT)",
        "siu": [
          "Senzori i aktuatori"
        ]
      },
      {
        "id": "osnove-programiranja-ugradbenih-sustava",
        "name": "Osnove programiranja ugradbenih sustava",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Internet stvari (IoT)",
        "siu": [
          "Osnove programiranja ugradbenih sustava"
        ]
      },
      {
        "id": "osnove-izrade-i-programiranja-ugradbenih-sustava",
        "name": "Osnove izrade i programiranja ugradbenih sustava",
        "cycle": "5",
        "csvet": 8,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Ugradbeni sustavi",
        "siu": [
          "Senzori i aktuatori",
          "Osnove izrade ugradbenih sustava",
          "Osnove programiranja ugradbenih sustava"
        ]
      },
      {
        "id": "struktura-racunarstva-u-oblaku",
        "name": "Struktura računarstva u oblaku",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Računarstvo u oblaku",
        "siu": [
          "Osnove računarstva u oblaku",
          "Servisni modeli računarstva u oblaku"
        ]
      },
      {
        "id": "virtualizacijske-tehnologije-za-implementaciju-racunarstva-u-oblaku",
        "name": "Virtualizacijske tehnologije za implementaciju računarstva u oblaku",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Računarstvo u oblaku",
        "siu": [
          "Virtualizacijske tehnologije za implementaciju računarstva u oblaku"
        ]
      },
      {
        "id": "osnove-optike-rac",
        "name": "Osnove optike",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "4",
        "siu": [
          "Geometrijska optika",
          "Valna optika"
        ]
      },
      {
        "id": "mjerljiva-svojstva-zvuka-i-svjetlosti-rac",
        "name": "Mjerljiva svojstva zvuka i svjetlosti",
        "cycle": "5",
        "csvet": 1,
        "suggestedGrade": "4",
        "siu": [
          "Mjerljiva svojstva zvuka i svjetlosti"
        ]
      },
      {
        "id": "uvod-u-modernu-fiziku-rac",
        "name": "Uvod u modernu fiziku",
        "cycle": "5",
        "csvet": 1,
        "suggestedGrade": "4",
        "siu": [
          "Uvod u modernu fiziku"
        ]
      },
      {
        "id": "poduzetnistvo-i-marketing",
        "name": "Poduzetništvo i marketing",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Poduzetništvo i financijska pismenost",
          "Primjena marketinga u malom poduzetništvu"
        ]
      },
      {
        "id": "umjetna-inteligencija-u-racunarstvu",
        "name": "Umjetna inteligencija u računarstvu",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "4",
        "siu": [
          "Obrada i vizualizacija podataka",
          "Strojno učenje",
          "Računalni vid",
          "Osnove umjetnih neuronskih mreža"
        ]
      },
      {
        "id": "projektni-zadatak-iz-racunarstva",
        "name": "Projektni zadatak iz računarstva",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "4",
        "siu": [
          "Planiranje projektnog zadatka iz računarstva",
          "Izrada projektnog zadatka iz računarstva",
          "Osiguranje kvalitete projektnog zadatka iz računarstva"
        ]
      },
      {
        "id": "web-programiranje-za-iot",
        "name": "Web programiranje za IoT",
        "cycle": "5",
        "csvet": 9,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Internet stvari (IoT)",
        "siu": [
          "Objektno relacijsko mapiranje",
          "Osnove izrade web API-ja",
          "Pristup bazi podataka iz web API-ja"
        ]
      },
      {
        "id": "korisnicka-sucelja-i-komunikacijski-protokoli-iot-sustava",
        "name": "Korisnička sučelja i komunikacijski protokoli IoT sustava",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Internet stvari (IoT) / Ugradbeni sustavi",
        "siu": [
          "Korisnička sučelja IoT sustava",
          "Komunikacijski protokoli IoT sustava"
        ]
      },
      {
        "id": "mikroupravljaci-i-programabilni-logicki-upravljaci",
        "name": "Mikroupravljači i programabilni logički upravljači",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Ugradbeni sustavi",
        "siu": [
          "Mikroupravljači",
          "Programirljivi logički upravljači"
        ]
      },
      {
        "id": "sigurnost-i-primjena-ugradbenih-sustava",
        "name": "Sigurnost i primjena ugradbenih sustava",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Ugradbeni sustavi",
        "siu": [
          "Sigurnost ugradbenih sustava",
          "Primjena ugradbenih sustava"
        ]
      },
      {
        "id": "pohranjivanje-podataka-i-posluzitelji-u-oblaku",
        "name": "Pohranjivanje podataka i poslužitelji u oblaku",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Računarstvo u oblaku",
        "siu": [
          "Pohranjivanje podataka u oblaku",
          "Poslužitelji u oblaku"
        ]
      },
      {
        "id": "privatnost-podataka-i-sigurnost-racunarstva-u-oblaku",
        "name": "Privatnost podataka i sigurnost računarstva u oblaku",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Računarstvo u oblaku",
        "siu": [
          "Regulatorni okviri računarstva u oblaku",
          "Sigurnost računarstva u oblaku"
        ]
      },
      {
        "id": "skaliranje-i-umrezavanje-u-oblaku",
        "name": "Skaliranje i umrežavanje u oblaku",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Računarstvo u oblaku",
        "siu": [
          "Skaliranje u oblaku",
          "Umrežavanje u oblaku"
        ]
      },
      {
        "id": "servisi-i-usluge-racunarstva-u-oblaku",
        "name": "Servisi i usluge računarstva u oblaku",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Računarstvo u oblaku",
        "siu": [
          "Servisi i usluge računarstva u oblaku"
        ]
      }
    ]
  },
  "mehatronika": {
    "label": "Tehničar za mehatroniku",
    "code": "041525",
    "modules": [
      {
        "id": "osnove-mehanike-materijalne-tocke",
        "name": "Osnove mehanike materijalne točke",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Uvod u kinematiku",
          "Uvod u dinamiku",
          "Rad, energija i snaga",
          "Gravitacija"
        ]
      },
      {
        "id": "tehnicki-materijali",
        "name": "Tehnički materijali",
        "cycle": "4",
        "csvet": 5,
        "suggestedGrade": "1",
        "siu": [
          "Osnove zaštite na radu u elektrotehnici",
          "Svojstva tehničkih materijala",
          "Metali",
          "Polimerni i ostali tehnički materijali"
        ]
      },
      {
        "id": "obrada-slapanje-i-spajanje-materijala",
        "name": "Obrada, sklapanje i spajanje materijala",
        "cycle": "4",
        "csvet": 6,
        "suggestedGrade": "1",
        "siu": [
          "Obrada i zbrinjavanje materijala",
          "Sklapanje i spajanje materijala"
        ]
      },
      {
        "id": "tehnicko-crtanje-i-dokumentiranje",
        "name": "Tehničko crtanje i dokumentiranje",
        "cycle": "4",
        "csvet": 6,
        "suggestedGrade": "1",
        "siu": [
          "Osnovna primjena normi u tehničkom crtanju",
          "Geometrijske konstrukcije i tehničke krivulje",
          "Projiciranje predmeta, presjeci i prodori",
          "Hrapavost površine i tolerancije",
          "Električni simboli i sheme",
          "Tehnička dokumentacija"
        ]
      },
      {
        "id": "crtanje-pomocu-racunala",
        "name": "Crtanje pomoću računala",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Crtanje u ravnini pomoću računala",
          "Crtanje u prostoru pomoću računala"
        ]
      },
      {
        "id": "uvod-u-informacijske-i-komunikacijske-tehnologije",
        "name": "Uvod u informacijske i komunikacijske tehnologije",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Osnove računalnog sustava i internet",
          "Primjena uredskih aplikacija"
        ]
      },
      {
        "id": "uvod-u-elektrotehniku",
        "name": "Uvod u elektrotehniku",
        "cycle": "4",
        "csvet": 8,
        "suggestedGrade": "1",
        "siu": [
          "Elektricitet",
          "Istosmjerni električni strujni krugovi",
          "Elektromagnetizam i izmjenična struja"
        ]
      },
      {
        "id": "uvod-u-elektroniku",
        "name": "Uvod u elektroniku",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "2",
        "siu": [
          "Sklopovi s diodama",
          "Osnovni sklopovi s tranzistorima",
          "Osnovni logički sklopovi"
        ]
      },
      {
        "id": "elementi-strojeva",
        "name": "Elementi strojeva",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "2",
        "siu": [
          "Finomehanički elementi i elementi strojeva",
          "Osnove dimenzioniranja elemenata strojeva i strojnih sklopova"
        ]
      },
      {
        "id": "tehnicko-i-poslovno-upravljanje-i-komuniciranje",
        "name": "Tehničko i poslovno upravljanje i komuniciranje",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "2",
        "siu": [
          "Tehničko i poslovno upravljanje",
          "Poslovno i elektroničko komuniciranje"
        ]
      },
      {
        "id": "izmjenicni-strujni-krugovi",
        "name": "Izmjenični strujni krugovi",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Izmjenični električni strujni krugovi i prijelazne pojave",
          "Strujni krugovi trofazne izmjenične struje"
        ]
      },
      {
        "id": "tehnicka-mehanika-u-mehatronici",
        "name": "Tehnička mehanika u mehatronici",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "2",
        "siu": [
          "Statika",
          "Primjena kinematičkih načela",
          "Primjena dinamičkih načela",
          "Primjena znanosti o čvrstoći u mehatronici"
        ]
      },
      {
        "id": "programiranje-i-mikroupravljaci",
        "name": "Programiranje i mikroupravljači",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "2",
        "siu": [
          "Osnove programiranja",
          "Uvod u mikroupravljače",
          "Razvojno okruženje za mikroupravljače"
        ]
      },
      {
        "id": "elektricne-instalacije-i-elektricni-strojevi-i-ureaji",
        "name": "Električne instalacije i električni strojevi i uređaji",
        "cycle": "5",
        "csvet": 7,
        "suggestedGrade": "2",
        "siu": [
          "Osnove električnih instalacija",
          "Električni strojevi i uređaji"
        ]
      },
      {
        "id": "osnove-termodinamike",
        "name": "Osnove termodinamike",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "2",
        "siu": [
          "Termičke pojave i idealni plin",
          "Termodinamički sustavi i procesi"
        ]
      },
      {
        "id": "pneumatika-i-hidraulika",
        "name": "Pneumatika i hidraulika",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "3",
        "siu": [
          "Pneumatski sustavi",
          "Uvod u elektropneumatske sustave",
          "Hidraulički sustavi",
          "Uvod u elektrohidraulične sustave"
        ]
      },
      {
        "id": "elektronika-u-mehatronickim-sustavima",
        "name": "Elektronika u mehatroničkim sustavima",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "3",
        "siu": [
          "Elektronika u mehatroničkim sustavima"
        ]
      },
      {
        "id": "plc-i-upravljanje-u-automatiziranim-sustavima",
        "name": "PLC i upravljanje u automatiziranim sustavima",
        "cycle": "5",
        "csvet": 9,
        "suggestedGrade": "3",
        "siu": [
          "Programirljivi logički upravljači",
          "Programiranje logičkih upravljača (PLC-a)",
          "Upravljanje i regulacija automatiziranih sustava",
          "Automatizacija procesnih postrojenja"
        ]
      },
      {
        "id": "primjena-senzora-i-mikroupravljaca-u-mehatronickim-sustavima",
        "name": "Primjena senzora i mikroupravljača u mehatroničkim sustavima",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Primjena senzora u mehatroničkim sustavima",
          "Primjena mikroupravljača u mehatroničkim sustavima"
        ]
      },
      {
        "id": "uvod-u-racunalne-mreze-mehatronika",
        "name": "Uvod u računalne mreže",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "3",
        "siu": [
          "Uvod u računalne mreže"
        ]
      },
      {
        "id": "uspostava-komunikacije-mehatronicki-sustav",
        "name": "Uspostava komunikacije među dijelovima mehatroničkog sustava",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "3",
        "siu": [
          "Uspostava komunikacije među dijelovima mehatroničkog sustava"
        ]
      },
      {
        "id": "mehatronicke-konstrukcije",
        "name": "Mehatroničke konstrukcije",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Mehatroničke konstrukcije"
        ]
      },
      {
        "id": "covjek-i-zdravlje",
        "name": "Čovjek i zdravlje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Održavanje homeostaze čovjeka",
          "Narušavanje homeostaze čovjeka",
          "Životni ciklus čovjeka",
          "Spolno zdravlje"
        ]
      },
      {
        "id": "mehanika-fluida",
        "name": "Mehanika fluida",
        "cycle": "5",
        "csvet": 1,
        "suggestedGrade": "3",
        "siu": [
          "Mehanika fluida"
        ]
      },
      {
        "id": "osnove-harmonijskih-titraja-i-valova",
        "name": "Osnove harmonijskih titraja i valova",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "3",
        "siu": [
          "Mehaničko titranje i valovi",
          "Elektromagnetsko titranje i valovi"
        ]
      },
      {
        "id": "obnovljivi-izvori-energije-toplinska-energija",
        "name": "Obnovljivi izvori energije - toplinska energija",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 3. razreda",
        "siu": [
          "Obnovljivi izvori energije",
          "Biomasa",
          "Geotermalna energija i dizalice topline",
          "Toplovodni sustavi"
        ]
      },
      {
        "id": "obrada-pomocu-cnc-strojeva",
        "name": "Obrada pomoću CNC strojeva",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 3. razreda",
        "siu": [
          "Obrada pomoću CNC strojeva"
        ]
      },
      {
        "id": "slozene-mehatronicke-konstrukcije",
        "name": "Složene mehatroničke konstrukcije",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 3. razreda",
        "siu": [
          "Složene mehatroničke konstrukcije"
        ]
      },
      {
        "id": "slozene-strukture-regulacije",
        "name": "Složene strukture regulacije",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 3. razreda",
        "siu": [
          "Složene strukture regulacije"
        ]
      },
      {
        "id": "frekvencijski-pretvaraci-i-nove-generacije-mikroupravljaca",
        "name": "Frekvencijski pretvarači i nove generacije mikroupravljača",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 3. razreda",
        "siu": [
          "Frekvencijski pretvarači",
          "Nove generacije mikroupravljača"
        ]
      },
      {
        "id": "primjena-hidraulike-i-pneumatike-u-mehatronickim-sustavima",
        "name": "Primjena hidraulike i pneumatike u mehatroničkim sustavima",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "4",
        "siu": [
          "Pneumatsko i elektropneumatsko upravljanje",
          "Primjena hidraulike u mehatroničkim sustavima"
        ]
      },
      {
        "id": "upravljanje-i-odrzavanje-mehatronickih-sustava",
        "name": "Upravljanje i održavanje mehatroničkih sustava",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Dokumentacija o održavanju mehatroničkih sustava",
          "Nadzor, optimizacija i održavanje mehatroničkih sustava",
          "Instaliranje mehatroničkih sustava i strategija puštanja u rad"
        ]
      },
      {
        "id": "robotika-u-mehatronickim-sustavima",
        "name": "Robotika u mehatroničkim sustavima",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "4",
        "siu": [
          "Autonomni i teleoperacijski mobilni sustavi",
          "Industrijski roboti i koboti"
        ]
      },
      {
        "id": "aditivne-tehnologije-u-mehatronici",
        "name": "Aditivne tehnologije u mehatronici",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "4",
        "siu": [
          "Aditivne tehnologije u mehatronici"
        ]
      },
      {
        "id": "kontrola-kvalitete-proizvoda-i-procesa",
        "name": "Kontrola kvalitete proizvoda i procesa",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "4",
        "siu": [
          "Kontrola kvalitete proizvoda i procesa"
        ]
      },
      {
        "id": "osnove-optike",
        "name": "Osnove optike",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "4",
        "siu": [
          "Geometrijska optika",
          "Valna optika"
        ]
      },
      {
        "id": "mjerljiva-svojstva-zvuka-i-svjetlosti",
        "name": "Mjerljiva svojstva zvuka i svjetlosti",
        "cycle": "5",
        "csvet": 1,
        "suggestedGrade": "4",
        "siu": [
          "Mjerljiva svojstva zvuka i svjetlosti"
        ]
      },
      {
        "id": "uvod-u-modernu-fiziku",
        "name": "Uvod u modernu fiziku",
        "cycle": "5",
        "csvet": 1,
        "suggestedGrade": "4",
        "siu": [
          "Uvod u modernu fiziku"
        ]
      },
      {
        "id": "poduzetnistvo-i-marketing",
        "name": "Poduzetništvo i marketing",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Poduzetništvo i financijska pismenost",
          "Primjena marketinga u malom poduzetništvu"
        ]
      },
      {
        "id": "industrija-4-0",
        "name": "Industrija 4.0",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Uvodni pojmovi i osnovna primjena interneta stvari (IoT)",
          "Registriranje i korištenje digitalnih podataka sustava",
          "Podatci pametnog održavanja sustava i njihova primjena",
          "Sigurnosni protokoli u radu sa strojevima i njihovo parametriranje"
        ],
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda"
      },
      {
        "id": "umjetna-inteligencija-i-strojno-ucenje",
        "name": "Umjetna inteligencija i strojno učenje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "Uvodni pojmovi umjetne inteligencije (UI)",
          "Pretraživanje prostora stanja",
          "Uvod u strojno učenje",
          "Osnove umjetnih neuronskih mreža"
        ]
      },
      {
        "id": "bespilotni-sustavi-letjelica",
        "name": "Bespilotni sustavi letjelica",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "Pravna legislativa bespilotnih sustava",
          "Kartografija, meteorologija i senzorika",
          "Konstrukcija i održavanje bespilotnih letjelica"
        ]
      },
      {
        "id": "rov-sustavi",
        "name": "ROV sustavi",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "ROV sustavi - podvodni mobilni roboti"
        ]
      },
      {
        "id": "programabilni-uredaji-u-mehatronici-plc-i-hmi",
        "name": "Programabilni uređaji u mehatronici (PLC i HMI)",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "Programiranje PLC-ova u Codesysu",
          "Dizajniranje HMI-a"
        ]
      },
      {
        "id": "obnovljivi-izvori-energije-elektricna-energija-i-vodik",
        "name": "Obnovljivi izvori energije - električna energija i vodik",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "Male hidroelektrane",
          "Vjetroelektrane",
          "Fotonaponski sustavi",
          "Vodik"
        ]
      },
      {
        "id": "vizijski-sustavi-i-virtualna-i-prosirena-stvarnost",
        "name": "Vizijski sustavi i virtualna i proširena stvarnost",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "Vizijski sustavi",
          "Virtualna i proširena stvarnost"
        ]
      },
      {
        "id": "mikro-i-nano-mehatronika",
        "name": "Mikro i nano mehatronika",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "izborni": true,
        "izborniGrupa": "Izborni moduli 4. razreda",
        "siu": [
          "Mikro i nano mehatronika"
        ]
      }
    ]
  },
  "elektroenergetika": {
    "label": "Tehničar za električne strojeve i elektroenergetiku",
    "code": "041105",
    "modules": [
      {
        "id": "osnove-mehanike-materijalne-tocke",
        "name": "Osnove mehanike materijalne točke",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Uvod u kinematiku",
          "Uvod u dinamiku",
          "Rad, energija i snaga",
          "Gravitacija"
        ]
      },
      {
        "id": "obrada-i-spajanje-materijala-u-elektrotehnici",
        "name": "Obrada i spajanje materijala u elektrotehnici",
        "cycle": "4",
        "csvet": 7,
        "suggestedGrade": "1",
        "siu": [
          "Osnove zaštite na radu",
          "Obrada i zbrinjavanje materijala",
          "Spajanje materijala"
        ]
      },
      {
        "id": "uvod-u-elektrotehniku",
        "name": "Uvod u elektrotehniku",
        "cycle": "4",
        "csvet": 8,
        "suggestedGrade": "1",
        "siu": [
          "Elektricitet",
          "Istosmjerni električni strujni krugovi",
          "Elektromagnetizam i izmjenična struja"
        ]
      },
      {
        "id": "uvod-u-informacijske-i-komunikacijske-tehnologije",
        "name": "Uvod u informacijske i komunikacijske tehnologije",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Osnove računalnog sustava i internet",
          "Primjena uredskih aplikacija"
        ]
      },
      {
        "id": "tehnicko-crtanje-i-dokumentiranje-u-elektrotehnici",
        "name": "Tehničko crtanje i dokumentiranje u elektrotehnici",
        "cycle": "4",
        "csvet": 3,
        "suggestedGrade": "1",
        "siu": [
          "Osnovna primjena normi u tehničkom crtanju",
          "Osnovne geometrijske konstrukcije",
          "Električni simboli i sheme"
        ]
      },
      {
        "id": "uvod-u-elektroniku-s-primjenom",
        "name": "Uvod u elektroniku s primjenom",
        "cycle": "4",
        "csvet": 11,
        "suggestedGrade": "1",
        "siu": [
          "Sklopovi s diodama",
          "Osnovni sklopovi s tranzistorima",
          "Osnovni logički sklopovi",
          "Primjena sklopova s diodama i tranzistorima"
        ]
      },
      {
        "id": "spajanje-vodova-i-elektricne-instalacije",
        "name": "Spajanje vodova i električne instalacije",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Obrada i spajanje električnih vodova",
          "Osnove električnih instalacija"
        ]
      },
      {
        "id": "elektronika-i-digitalna-tehnika",
        "name": "Elektronika i digitalna tehnika",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Sklopovi s tranzistorom",
          "Sklopovi s operacijskim pojačalom",
          "Složeni logički sklopovi"
        ]
      },
      {
        "id": "izmjenicni-strujni-krugovi",
        "name": "Izmjenični strujni krugovi",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Izmjenični električni strujni krugovi i prijelazne pojave",
          "Strujni krugovi trofazne izmjenične struje"
        ]
      },
      {
        "id": "tehnicko-i-poslovno-upravljanje-i-komuniciranje",
        "name": "Tehničko i poslovno upravljanje i komuniciranje",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "2",
        "siu": [
          "Tehničko i poslovno upravljanje",
          "Poslovno i elektroničko komuniciranje"
        ]
      },
      {
        "id": "programiranje-i-mikroupravljaci",
        "name": "Programiranje i mikroupravljači",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Osnove programiranja",
          "Uvod u mikroupravljače",
          "Razvojno okruženje za mikroupravljače"
        ]
      },
      {
        "id": "zastita-i-odrzavanje-elektricnih-instalacija",
        "name": "Zaštita i održavanje električnih instalacija",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "2",
        "siu": [
          "Zaštita električnih instalacija",
          "Ispitivanje i održavanje električnih instalacija"
        ]
      },
      {
        "id": "osnove-automatike-i-regulacije",
        "name": "Osnove automatike i regulacije",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "3",
        "siu": [
          "Osnove automatike i regulacije"
        ]
      },
      {
        "id": "energetska-elektronika",
        "name": "Energetska elektronika",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "3",
        "siu": [
          "Komponente energetske elektronike",
          "Ispravljači energetske elektronike",
          "Izmjenjivači, istosmjerni i izmjenični pretvarači"
        ]
      },
      {
        "id": "elektroenergetski-sustav-i-energija",
        "name": "Elektroenergetski sustav i energija",
        "cycle": "5",
        "csvet": 10,
        "suggestedGrade": "3",
        "siu": [
          "Elektrane",
          "Obnovljivi izvori energije u primjeni",
          "Električni strojevi i uređaji"
        ]
      },
      {
        "id": "elektricne-mreze",
        "name": "Električne mreže",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "3",
        "siu": [
          "Elektroenergetske mreže",
          "Osnove električnih rasklopnih postrojenja",
          "Niskonaponske mreže"
        ]
      },
      {
        "id": "ispitivanje-i-odrzavanje-elektrana-i-elektricnih-mreza",
        "name": "Ispitivanje i održavanje elektrana i električnih mreža",
        "cycle": "5",
        "csvet": 10,
        "suggestedGrade": "3",
        "siu": [
          "Ispitivanje i održavanje elektrana",
          "Ispitivanje i održavanje električnih mreža"
        ]
      },
      {
        "id": "automatizacija-i-upravljanje-u-elektroenergetskim-sustavima",
        "name": "Automatizacija i upravljanje u elektroenergetskim sustavima",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Automatizacija u elektroenergetskim sustavima",
          "Upravljanje u elektroenergetskim sustavima"
        ]
      },
      {
        "id": "pametni-sustavi-rasvjete",
        "name": "Pametni sustavi rasvjete",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Osnove električne rasvjete",
          "Pametni sustavi rasvjete"
        ]
      },
      {
        "id": "ucinkovitost-i-kontrola-elektricne-energije",
        "name": "Učinkovitost i kontrola električne energije",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "4",
        "siu": [
          "Energetska učinkovitost",
          "Pomoćni izvori električne energije",
          "Kontrola kvalitete električne energije"
        ]
      },
      {
        "id": "obnovljivi-izvori-energije-u-elektroenergetskom-sustavu",
        "name": "Obnovljivi izvori energije u elektroenergetskom sustavu",
        "cycle": "5",
        "csvet": 9,
        "suggestedGrade": "4",
        "siu": [
          "Instalacija sustava sunčeve energije",
          "Priključenje obnovljivih izvora energije u elektroenergetski sustav",
          "Upravljanje obnovljivim izvorima energije"
        ]
      },
      {
        "id": "iot-i-sustavi-pametnih-instalacija",
        "name": "IoT i sustavi pametnih instalacija",
        "cycle": "5",
        "csvet": 9,
        "suggestedGrade": "4",
        "siu": [
          "Senzori i aktuatori",
          "Internet stvari (IoT)",
          "Sustavi pametnih instalacija i upravljanje"
        ]
      }
    ]
  },
  "3dtehnologije": {
    "label": "Tehničar za 3D tehnologije",
    "code": "011226",
    "modules": [
      {
        "id": "zastita-na-radu-i-zastita-od-pozara",
        "name": "Zaštita na radu i zaštita od požara",
        "cycle": "4",
        "csvet": 1,
        "suggestedGrade": "1",
        "siu": [
          "Zaštita na radu i zaštita od požara"
        ]
      },
      {
        "id": "graficko-komuniciranje",
        "name": "Grafičko komuniciranje",
        "cycle": "4",
        "csvet": 5,
        "suggestedGrade": "1",
        "siu": [
          "Norme u tehničkom crtanju",
          "Geometrijske konstrukcije i tehničke krivulje",
          "Projiciranje predmeta, presjeci i prodori",
          "Hrapavost površine i tolerancije",
          "Izrada skica, crteža i shema"
        ]
      },
      {
        "id": "digitalno-crtanje-i-oblikovanje",
        "name": "Digitalno crtanje i oblikovanje",
        "cycle": "4",
        "csvet": 6,
        "suggestedGrade": "1",
        "siu": [
          "Crtanje u ravnini pomoću računala",
          "Crtanje u prostoru pomoću računala",
          "Digitalno kiparstvo"
        ]
      },
      {
        "id": "tehnicka-mehanika",
        "name": "Tehnička mehanika",
        "cycle": "4",
        "csvet": 5,
        "suggestedGrade": "1",
        "siu": [
          "Statika u primjeni",
          "Kinematika",
          "Dinamika"
        ]
      },
      {
        "id": "tehnicki-materijali",
        "name": "Tehnički materijali",
        "cycle": "4",
        "csvet": 6,
        "suggestedGrade": "1",
        "siu": [
          "Struktura materijala i njezin utjecaj na svojstva",
          "Svojstva materijala i postupci njihova ispitivanja",
          "Čelici i čelični ljevovi",
          "Obojeni metali",
          "Nemetali i ostali tehnički materijali",
          "Osnove toplinskih obrada"
        ]
      },
      {
        "id": "osnove-dizajniranja-3d-proizvoda",
        "name": "Osnove dizajniranja 3D proizvoda",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Dizajniranje 3D proizvoda"
        ]
      },
      {
        "id": "precizna-mjerenja",
        "name": "Precizna mjerenja",
        "cycle": "4",
        "csvet": 4,
        "suggestedGrade": "1",
        "siu": [
          "Mjerenja u strojarstvu",
          "Tehnike mjerenja"
        ]
      },
      {
        "id": "racunalno-sklopovlje",
        "name": "Računalno sklopovlje",
        "cycle": "4",
        "csvet": 3,
        "suggestedGrade": "1",
        "siu": [
          "Računalne tehnologije i sustavi"
        ]
      },
      {
        "id": "poslovno-komuniciranje",
        "name": "Poslovno komuniciranje",
        "cycle": "4",
        "csvet": 3,
        "suggestedGrade": "1",
        "siu": [
          "Informacijsko-komunikacijske tehnologije",
          "Komunikacija u timu"
        ]
      },
      {
        "id": "primijenjeno-oblikovanje-i-animiranje",
        "name": "Primijenjeno oblikovanje i animiranje",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "2",
        "siu": [
          "Oblikovanje 3D proizvoda i priprema za animaciju",
          "Osnove animacije"
        ]
      },
      {
        "id": "strojni-elementi",
        "name": "Strojni elementi",
        "cycle": "5",
        "csvet": 2,
        "suggestedGrade": "2",
        "siu": [
          "Osnove elemenata strojeva"
        ]
      },
      {
        "id": "anatomija-3d-modela",
        "name": "Anatomija 3D modela",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Specifikacije 3D modela"
        ]
      },
      {
        "id": "tehnoloski-procesi-na-klasicnim-strojevima",
        "name": "Tehnološki procesi na klasičnim strojevima",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "2",
        "siu": [
          "Konvencionalni alatni strojevi",
          "Razrada tehnoloških procesa za konvencionalne strojeve"
        ]
      },
      {
        "id": "aditivne-tehnologije",
        "name": "Aditivne tehnologije",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Lijevanje i aditivne tehnologije"
        ]
      },
      {
        "id": "elektrotehnika-i-elektronika",
        "name": "Elektrotehnika i elektronika",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Elektrotehničke osnove",
          "Elektroničke osnove"
        ]
      },
      {
        "id": "ugradnja-armature-u-3d-model",
        "name": "Ugradnja armature u 3D model",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Ugradnja sustava u 3D model za potrebe animacije"
        ]
      },
      {
        "id": "odrzavanje-3d-uredjaja",
        "name": "Održavanje 3D uređaja",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "2",
        "siu": [
          "Dijagnostika i održavanje 3D uređaja"
        ]
      },
      {
        "id": "skeniranje-i-ispis-3d-modela",
        "name": "Skeniranje i ispis 3D modela",
        "cycle": "5",
        "csvet": 7,
        "suggestedGrade": "3",
        "siu": [
          "3D skeniranje korištenjem 3D skenera",
          "Ispis 3D modela",
          "Očuvanje okoliša u području 3D tehnologija"
        ]
      },
      {
        "id": "izrada-3d-modela",
        "name": "Izrada 3D modela",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "3",
        "siu": [
          "Pripremanje radnog mjesta u području 3D tehnologija",
          "Praktična izrada 3D modela"
        ]
      },
      {
        "id": "dizajn-proizvoda-pomocu-racunala",
        "name": "Dizajn proizvoda pomoću računala",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "3",
        "siu": [
          "3D modeliranje pomoću CAD programa",
          "Povezivanje sastavnih sekvenci u gotov 3D proizvod"
        ]
      },
      {
        "id": "konstrukcije",
        "name": "Konstrukcije",
        "cycle": "5",
        "csvet": 6,
        "suggestedGrade": "3",
        "siu": [
          "Konstruiranje sklopova strojarskih konstrukcija",
          "Konstruiranje alata i naprava"
        ]
      },
      {
        "id": "cad-cam-tokarenje",
        "name": "CAD/CAM tokarenje",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Tokarenje CAD/CAM tehnologijom"
        ]
      },
      {
        "id": "cnc-strojevi",
        "name": "CNC strojevi",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "3",
        "siu": [
          "Numerički upravljani strojevi"
        ]
      },
      {
        "id": "covjek-i-zdravlje-3d",
        "name": "Čovjek i zdravlje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "3",
        "siu": [
          "Održavanje homeostaze čovjeka",
          "Narušavanje homeostaze čovjeka",
          "Životni ciklus čovjeka",
          "Spolno zdravlje"
        ]
      },
      {
        "id": "povratno-inzenjerstvo",
        "name": "Povratno inženjerstvo",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Izrada prototipa povratnim inženjerstvom"
        ]
      },
      {
        "id": "prosirena-stvarnost",
        "name": "Proširena stvarnost",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Vizualizacija u realnom vremenu"
        ]
      },
      {
        "id": "cad-cam-glodanje",
        "name": "CAD/CAM glodanje",
        "cycle": "5",
        "csvet": 3,
        "suggestedGrade": "4",
        "siu": [
          "Glodanje CAD/CAM tehnologijom"
        ]
      },
      {
        "id": "nekonvencionalni-postupci-obrade",
        "name": "Nekonvencionalni postupci obrade",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Vrste nekonvencionalnih postupaka obrade",
          "Povezanost nekonvencionalnih postupaka obrade i CAD CAM tehnologije"
        ]
      },
      {
        "id": "ekonomski-cimbenici-u-3d-tehnologijama",
        "name": "Ekonomski čimbenici u 3D tehnologijama",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Poduzetništvo i marketing u 3D tehnologijama",
          "Primjena IKT-a za marketing u 3D tehnologijama"
        ]
      },
      {
        "id": "izrada-projekta",
        "name": "Izrada projekta",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Projekt u 3D tehnologiji"
        ]
      },
      {
        "id": "nekonvencionalno-povratno-inzenjerstvo",
        "name": "Nekonvencionalno povratno inženjerstvo",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Povratno inženjerstvo u pripremi i proizvodnji složenih modela"
        ]
      },
      {
        "id": "organsko-modeliranje",
        "name": "Organsko modeliranje",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Modeliranje nepravilnih formi"
        ]
      },
      {
        "id": "generativni-dizajn",
        "name": "Generativni dizajn",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Izrada modela metodom generativnog dizajna"
        ]
      },
      {
        "id": "digitalizacija-sadrzaja-pomocu-ikt-tehnologija",
        "name": "Digitalizacija sadržaja pomoću IKT tehnologija",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Primjena IKT-a za digitalizaciju sadržaja u 3D tehnologijama",
          "Teksturiranje 3D modela"
        ]
      },
      {
        "id": "fotogrametrija",
        "name": "Fotogrametrija",
        "cycle": "5",
        "csvet": 4,
        "suggestedGrade": "4",
        "siu": [
          "Osnove fotografije za primjenu u fotogrametriji",
          "3D skeniranje korištenjem fotogrametrije"
        ]
      },
      {
        "id": "3d-modeliranje-u-protetici-i-medicini",
        "name": "3D modeliranje u protetici i medicini",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Primjena CAD/CAM tehnologija u protetici i medicini"
        ]
      },
      {
        "id": "alati-za-pokretanje-interaktivnog-sadrzaja",
        "name": "Alati za pokretanje interaktivnog sadržaja",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Stvaranje interaktivnog sadržaja u različitim programskim okruženjima"
        ]
      },
      {
        "id": "napredna-animacija",
        "name": "Napredna animacija",
        "cycle": "5",
        "csvet": 5,
        "suggestedGrade": "4",
        "siu": [
          "Tehnike napredne animacije"
        ]
      }
    ]
  }
};
const DEFAULT_PROGRAM_ID = "racunarstvo";
const PROGRAM_KEY = "ishodnik-program-v2";
const CJELINE_KEY = "ishodnik-cjeline-v1";

// Nastavne cjeline po SIU-u (ekstrahirano iz NN 54-55/2025)
// Ključ: "programId|moduleId|SIU naziv"
const DEFAULT_CJELINE = {
  "racunarstvo|programiranje|Rad s korisničkim tipovima podataka i datotekama": [
    "Klase i metode klase",
    "Rad s datotekama"
  ],
  "racunarstvo|umjetna-inteligencija-u-racunarstvu|Obrada i vizualizacija podataka": [
    "Analiza i transformacija podataka",
    "Agregacija",
    "Vizualizacija"
  ],
  "racunarstvo|osnove-mehanike-materijalne-tocke|Uvod u kinematiku": [
    "Jednoliko gibanje po pravcu",
    "Promjenjivo gibanje po pravcu",
    "Slobodni pad",
    "Vertikalni hitac",
    "Horizontalni hitac",
    "Gibanje po kružnici"
  ],
  "3dtehnologije|tehnoloski-procesi-na-klasicnim-strojevima|Konvencionalni alatni strojevi": [
    "Vrste konvencionalnih alatnih strojeva",
    "Dijelovi konvencionalnih alatnih strojeva i njihova uloga",
    "Stezanje predmeta obrade i reznog alata",
    "Izrada predmeta obrade na konvencionalnom alatnom stroju"
  ],
  "mehatronika|tehnicko-crtanje-i-dokumentiranje|Osnovna primjena normi u tehničkom crtanju": [
    "Vrste crta u tehničkom crtanju",
    "Mjerila i formati papira",
    "Zaglavlja i sastavnice",
    "Tehničko pismo",
    "Kotiranje"
  ]
};

function cjelineKey(programId, moduleId, siu) {
  return `${programId}|${moduleId}|${siu}`;
}

function getUserCjeline() {
  return JSON.parse(localStorage.getItem(CJELINE_KEY) || '{}');
}

function saveUserCjeline(map) {
  localStorage.setItem(CJELINE_KEY, JSON.stringify(map));
}

function getCjelineFor(programId, moduleId, siu) {
  const key = cjelineKey(programId, moduleId, siu);
  const user = getUserCjeline()[key];
  if (user && user.length) return user;
  return DEFAULT_CJELINE[key] || [];
}

function setCjelineFor(programId, moduleId, siu, list) {
  const map = getUserCjeline();
  const key = cjelineKey(programId, moduleId, siu);
  if (!list || !list.length) {
    delete map[key];
  } else {
    map[key] = list;
  }
  saveUserCjeline(map);
}


const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');
const qualificationSelect = document.getElementById('qualificationSelect');
const qualificationBadge = document.getElementById('qualificationBadge');
const loadDemoBtn = document.getElementById('loadDemoBtn');
const clearBtn = document.getElementById('clearBtn');

const navButtons = [...document.querySelectorAll('.nav-btn')];
const panels = [...document.querySelectorAll('.tab-panel')];

const questionForm = document.getElementById('questionForm');
const questionModule = document.getElementById('questionModule');
const questionSiu = document.getElementById('questionSiu');
const questionCycle = document.getElementById('questionCycle');
const questionType = document.getElementById('questionType');
const typeSpecificFields = document.getElementById('typeSpecificFields');
const questionList = document.getElementById('questionList');

const bankModuleFilter = document.getElementById('bankModuleFilter');
const bankSiuFilter = document.getElementById('bankSiuFilter');
const bankTypeFilter = document.getElementById('bankTypeFilter');

const generatorModule = document.getElementById('generatorModule');
const siuSelector = document.getElementById('siuSelector');
const typeSelector = document.getElementById('typeSelector');
const examTitle = document.getElementById('examTitle');
const examClass = document.getElementById('examClass');
const examCount = document.getElementById('examCount');
const versionCount = document.getElementById('versionCount');
const generatorDifficulty = document.getElementById('generatorDifficulty');
const onlyActiveToggle = document.getElementById('onlyActiveToggle');
const shuffleOptionsToggle = document.getElementById('shuffleOptionsToggle');
const balancedCoverageToggle = document.getElementById('balancedCoverageToggle');
const generatorSummary = document.getElementById('generatorSummary');
const generateBtn = document.getElementById('generateBtn');
const saveTemplateBtn = document.getElementById('saveTemplateBtn');
const printBtn = document.getElementById('printBtn');
const toggleKeyBtn = document.getElementById('toggleKeyBtn');
const examOutput = document.getElementById('examOutput');
const templateList = document.getElementById('templateList');

const noteStudentName = document.getElementById('noteStudentName');
const noteStudentClass = document.getElementById('noteStudentClass');
const noteAssessmentType = document.getElementById('noteAssessmentType');
const noteVersionSelect = document.getElementById('noteVersionSelect');
const noteTopics = document.getElementById('noteTopics');
const noteWhatAssessed = document.getElementById('noteWhatAssessed');
const notePointsEarned = document.getElementById('notePointsEarned');
const notePointsMax = document.getElementById('notePointsMax');
const noteGrade = document.getElementById('noteGrade');
const noteStyle = document.getElementById('noteStyle');
const noteStrengths = document.getElementById('noteStrengths');
const noteImprove = document.getElementById('noteImprove');
const noteRecommendation = document.getElementById('noteRecommendation');
const generateGradeNoteBtn = document.getElementById('generateGradeNoteBtn');
const saveGradeNoteBtn = document.getElementById('saveGradeNoteBtn');
const gradeNoteOutput = document.getElementById('gradeNoteOutput');

const trackingStudentName = document.getElementById('trackingStudentName');
const trackingStudentClass = document.getElementById('trackingStudentClass');
const trackingActivity = document.getElementById('trackingActivity');
const trackingIndependence = document.getElementById('trackingIndependence');
const trackingConsistency = document.getElementById('trackingConsistency');
const trackingProgress = document.getElementById('trackingProgress');
const trackingSupportNeed = document.getElementById('trackingSupportNeed');
const trackingRecommendation = document.getElementById('trackingRecommendation');
const trackingStyle = document.getElementById('trackingStyle');
const generateTrackingNoteBtn = document.getElementById('generateTrackingNoteBtn');
const saveTrackingNoteBtn = document.getElementById('saveTrackingNoteBtn');
const trackingNoteOutput = document.getElementById('trackingNoteOutput');
const savedGradeNotesList = document.getElementById('savedGradeNotesList');
const savedTrackingNotesList = document.getElementById('savedTrackingNotesList');
const studentQuickSearch = document.getElementById('studentQuickSearch');
const studentQuickList = document.getElementById('studentQuickList');
const studentClassChip = document.getElementById('studentClassChip');
const modeButtons = document.querySelectorAll('.mode-btn');
const gradeModePanel = document.getElementById('gradeModePanel');
const trackingModePanel = document.getElementById('trackingModePanel');
const copyGradeNoteBtn = document.getElementById('copyGradeNoteBtn');
const copyTrackingNoteBtn = document.getElementById('copyTrackingNoteBtn');

const GRADE_NOTE_PLACEHOLDER = 'Bilješka će se pojaviti ovdje.';
const TRACKING_NOTE_PLACEHOLDER = 'Bilješka praćenja će se pojaviti ovdje.';


const curriculumGrid = document.getElementById('curriculumGrid');
const curriculumGradeFilter = document.getElementById('curriculumGradeFilter');
const coverageBox = document.getElementById('coverageBox');
const lastRunBox = document.getElementById('lastRunBox');
const metricQuestions = document.getElementById('metricQuestions');
const metricModules = document.getElementById('metricModules');
const metricSiu = document.getElementById('metricSiu');
const metricTemplates = document.getElementById('metricTemplates');

let generatedVersions = [];
let answerKeyVisible = false;

const QUICK_STUDENTS = [
  { name: 'Luka Rogić', className: '4.E' },
  { name: 'Ana Marija Kovač', className: '4.E' },
  { name: 'Josip Perić', className: '4.E' },
  { name: 'Marta Tadić', className: '4.E' },
  { name: 'Ivan Vidović', className: '4.E' },
  { name: 'Laura Mišković', className: '4.E' },
  { name: 'David Kovačić', className: '4.E' },
  { name: 'Petra Babić', className: '4.E' }
];

function getProgramClassChip() {
  const label = getProgramLabel();
  return `4.E – ${label}`;
}

function getInitials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0,2).map(part => part[0]?.toUpperCase() || '').join('');
}

function fillStudentFields(name, className='4.E') {
  if (noteStudentName) noteStudentName.value = name;
  if (trackingStudentName) trackingStudentName.value = name;
  if (noteStudentClass && !noteStudentClass.value) noteStudentClass.value = className;
  if (trackingStudentClass && !trackingStudentClass.value) trackingStudentClass.value = className;
}

function renderQuickStudents() {
  if (!studentQuickList) return;
  const query = (studentQuickSearch?.value || '').trim().toLowerCase();
  if (studentClassChip) studentClassChip.textContent = getProgramClassChip();
  const items = QUICK_STUDENTS.filter(student => !query || student.name.toLowerCase().includes(query));
  studentQuickList.innerHTML = items.map(student => `
    <button type="button" class="student-quick-item" data-name="${escapeHtml(student.name)}" data-class="${escapeHtml(student.className)}">
      <div class="student-avatar">${getInitials(student.name)}</div>
      <div>
        <strong>${escapeHtml(student.name)}</strong>
        <div class="muted tiny">${escapeHtml(student.className)}</div>
      </div>
    </button>
  `).join('') || '<div class="empty-box">Nema učenika za zadani pojam.</div>';
  studentQuickList.querySelectorAll('.student-quick-item').forEach(btn => {
    btn.addEventListener('click', () => {
      fillStudentFields(btn.dataset.name || '', btn.dataset.class || '4.E');
      studentQuickList.querySelectorAll('.student-quick-item').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

function setNoteMode(mode='grade') {
  modeButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === mode));
  if (gradeModePanel) {
    gradeModePanel.classList.toggle('active-mode', mode === 'grade');
    gradeModePanel.classList.toggle('hidden-mode', mode !== 'grade');
  }
  if (trackingModePanel) {
    trackingModePanel.classList.toggle('active-mode', mode === 'tracking');
    trackingModePanel.classList.toggle('hidden-mode', mode !== 'tracking');
  }
}

async function copyTextValue(text) {
  if (!text) {
    alert('Nema generirane bilješke za kopiranje.');
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error('Kopiranje nije uspjelo', error);
    alert('Kopiranje nije uspjelo u ovom pregledniku.');
  }
}

function setNoteOutputText(element, text, placeholder) {
  if (!element) return;
  const cleanText = (text || '').replace(/\s+/g, ' ').trim();
  element.className = cleanText ? 'note-output' : 'note-output empty-box';
  element.textContent = cleanText || placeholder;
  element.dataset.plainText = cleanText;
}

function getNoteOutputText(element) {
  return element?.dataset?.plainText?.trim() || '';
}

function populateQualificationSelect() {
  if (!qualificationSelect) return;
  const current = localStorage.getItem(PROGRAM_KEY) || DEFAULT_PROGRAM_ID;
  qualificationSelect.innerHTML = Object.entries(PROGRAMS).map(([id, program]) => `<option value="${id}">${escapeHtml(program.label)} (${program.code})</option>`).join('');
  qualificationSelect.value = PROGRAMS[current] ? current : DEFAULT_PROGRAM_ID;
  if (qualificationBadge) qualificationBadge.textContent = getProgramLabel();
}

function getQuestions() {
  return JSON.parse(localStorage.getItem(QUESTIONS_KEY) || '[]');
}
function saveQuestions(questions) {
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
  refreshAll();
}
function getTemplates() {
  return JSON.parse(localStorage.getItem(TEMPLATES_KEY) || '[]');
}
function saveTemplates(templates) {
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
  renderTemplates();
  updateMetrics();
}
function getGradeNotes() {
  return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
}
function saveGradeNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  renderSavedNotes();
  updateMetrics();
}
function getTrackingNotes() {
  return JSON.parse(localStorage.getItem(TRACKING_KEY) || '[]');
}
function saveTrackingNotes(notes) {
  localStorage.setItem(TRACKING_KEY, JSON.stringify(notes));
  renderSavedNotes();
  updateMetrics();
}
function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}
function escapeHtml(text = '') {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
function typeLabel(type) {
  return {
    multiple_choice: 'Višestruki izbor',
    true_false: 'Točno / Netočno',
    short_answer: 'Kratki odgovor',
    numeric: 'Brojčani odgovor',
    essay: 'Otvoreni odgovor',
  }[type] || type;
}
function difficultyLabel(value) {
  return value === 'tesko' ? 'Teško' : value === 'srednje' ? 'Srednje' : 'Lako';
}
function getProgramId() {
  return qualificationSelect?.value || localStorage.getItem(PROGRAM_KEY) || DEFAULT_PROGRAM_ID;
}
function getCurrentProgram() {
  return PROGRAMS[getProgramId()] || PROGRAMS[DEFAULT_PROGRAM_ID];
}
function getModules() {
  return getCurrentProgram().modules || [];
}
function getProgramLabel() {
  const program = getCurrentProgram();
  return `${program.label} (${program.code})`;
}
function moduleById(id) {
  return getModules().find(module => module.id === id);
}
function openTab(tabId) {
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabId));
  panels.forEach(panel => panel.classList.toggle('active-panel', panel.id === tabId));
}
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function optionLetter(index) {
  return String.fromCharCode(65 + index);
}

navButtons.forEach(btn => btn.addEventListener('click', () => openTab(btn.dataset.tab)));

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    loginError.textContent = '';
    loginView.classList.add('hidden');
    appView.classList.remove('hidden');
    refreshAll();
  } else {
    loginError.textContent = 'Pogrešno korisničko ime ili lozinka.';
  }
});

logoutBtn.addEventListener('click', () => {
  appView.classList.add('hidden');
  loginView.classList.remove('hidden');
  loginForm.reset();
  openTab('dashboardTab');
});

qualificationSelect?.addEventListener('change', () => {
  localStorage.setItem(PROGRAM_KEY, qualificationSelect.value);
  if (qualificationBadge) qualificationBadge.textContent = getProgramLabel();
  generatedVersions = [];
  refreshAll();
});

function populateModuleSelect(selectElement, includeEmptyLabel = true) {
  const current = selectElement.value;
  selectElement.innerHTML = `${includeEmptyLabel ? '<option value="">Odaberi modul</option>' : ''}${getModules().map(module => `<option value="${module.id}">${escapeHtml(module.name)}</option>`).join('')}`;
  if (getModules().some(module => module.id === current)) selectElement.value = current;
}

function updateQuestionSiuOptions() {
  const module = moduleById(questionModule.value) || getModules()[0];
  questionCycle.value = module ? `Ciklus ${module.cycle}` : '';
  questionSiu.innerHTML = (module?.siu || []).map(siu => `<option value="${escapeHtml(siu)}">${escapeHtml(siu)}</option>`).join('');
  document.getElementById('questionGrade').value = module?.suggestedGrade || '1';
}

function renderTypeSpecificFields() {
  const type = questionType.value;
  if (type === 'multiple_choice') {
    typeSpecificFields.innerHTML = `
      <div class="type-panel stack">
        <div class="muted tiny">Za module s teorijom i pojmovima; dobro za brzo vrednovanje.</div>
        ${[0,1,2,3].map((i) => `<label class="selector-item"><input type="radio" name="correctAnswer" value="${i}" ${i === 0 ? 'checked' : ''} /><input type="text" id="option${i}" placeholder="Odgovor ${optionLetter(i)}" required /></label>`).join('')}
      </div>`;
    return;
  }
  if (type === 'true_false') {
    typeSpecificFields.innerHTML = `<div class="type-panel"><label>Točan odgovor<select id="trueFalseAnswer"><option value="Točno">Točno</option><option value="Netočno">Netočno</option></select></label></div>`;
    return;
  }
  if (type === 'short_answer') {
    typeSpecificFields.innerHTML = `<div class="type-panel"><label>Očekivani odgovor<input type="text" id="shortAnswer" placeholder="Npr. DHCP" required /></label></div>`;
    return;
  }
  if (type === 'numeric') {
    typeSpecificFields.innerHTML = `<div class="type-panel"><label>Točan brojčani odgovor<input type="text" id="numericAnswer" placeholder="Npr. 30" required /></label></div>`;
    return;
  }
  typeSpecificFields.innerHTML = `<div class="type-panel"><label>Smjernica za ocjenjivanje<textarea id="essayGuide" rows="4" placeholder="Što učenik treba navesti za puni broj bodova?"></textarea></label></div>`;
}

questionType.addEventListener('change', renderTypeSpecificFields);
questionModule.addEventListener('change', updateQuestionSiuOptions);

function storedAnswerMarkup(question) {
  if (question.type === 'multiple_choice') {
    return `<div class="muted tiny">Točno: ${optionLetter(question.correctIndex)}</div>`;
  }
  if (question.type === 'essay') {
    return `<div class="muted tiny">Smjernica: ${escapeHtml(question.guide || 'Nije unesena.')}</div>`;
  }
  return `<div class="muted tiny">Točno: ${escapeHtml(question.correctAnswer || '')}</div>`;
}

questionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const module = moduleById(questionModule.value);
  if (!module) return alert('Odaberi modul.');

  const question = {
    id: uid(),
    qualification: getProgramLabel(),
    moduleId: module.id,
    moduleName: module.name,
    cycle: module.cycle,
    siu: questionSiu.value,
    outcome: document.getElementById('questionOutcome').value.trim(),
    grade: document.getElementById('questionGrade').value,
    type: questionType.value,
    difficulty: document.getElementById('questionDifficulty').value,
    points: Number(document.getElementById('questionPoints').value),
    active: document.getElementById('questionActive').checked,
    text: document.getElementById('questionText').value.trim(),
  };

  if (question.type === 'multiple_choice') {
    const options = [0,1,2,3].map(i => document.getElementById(`option${i}`).value.trim());
    if (options.some(option => !option)) return alert('Upiši sva 4 ponuđena odgovora.');
    question.options = options;
    question.correctIndex = Number(document.querySelector('input[name="correctAnswer"]:checked').value);
  } else if (question.type === 'true_false') {
    question.correctAnswer = document.getElementById('trueFalseAnswer').value;
  } else if (question.type === 'short_answer') {
    const answer = document.getElementById('shortAnswer').value.trim();
    if (!answer) return alert('Upiši očekivani odgovor.');
    question.correctAnswer = answer;
  } else if (question.type === 'numeric') {
    const answer = document.getElementById('numericAnswer').value.trim();
    if (!answer) return alert('Upiši brojčani odgovor.');
    question.correctAnswer = answer;
  } else {
    question.guide = document.getElementById('essayGuide').value.trim();
  }

  const questions = getQuestions();
  questions.unshift(question);
  saveQuestions(questions);
  questionForm.reset();
  document.getElementById('questionActive').checked = true;
  populateModuleSelect(questionModule, false);
  questionModule.value = module.id;
  updateQuestionSiuOptions();
  questionType.value = 'multiple_choice';
  renderTypeSpecificFields();
  openTab('questionsTab');
});

function populateBankFilters() {
  const currentModule = bankModuleFilter.value;
  bankModuleFilter.innerHTML = `<option value="">Svi moduli</option>${getModules().map(module => `<option value="${module.id}">${escapeHtml(module.name)}</option>`).join('')}`;
  if (getModules().some(module => module.id === currentModule)) bankModuleFilter.value = currentModule;

  const selectedModule = moduleById(bankModuleFilter.value);
  const siuOptions = selectedModule ? selectedModule.siu : [...new Set(getQuestions().map(question => question.siu))].sort((a,b) => a.localeCompare(b, 'hr'));
  const currentSiu = bankSiuFilter.value;
  bankSiuFilter.innerHTML = `<option value="">Svi SIU-i</option>${siuOptions.map(siu => `<option value="${escapeHtml(siu)}">${escapeHtml(siu)}</option>`).join('')}`;
  if (siuOptions.includes(currentSiu)) bankSiuFilter.value = currentSiu;
}

function questionMatchesBankFilter(question) {
  return (!bankModuleFilter.value || question.moduleId === bankModuleFilter.value) &&
    (!bankSiuFilter.value || question.siu === bankSiuFilter.value) &&
    (!bankTypeFilter.value || question.type === bankTypeFilter.value);
}

[bankModuleFilter, bankSiuFilter, bankTypeFilter].forEach(element => {
  element.addEventListener('change', () => {
    if (element === bankModuleFilter) populateBankFilters();
    renderQuestions();
  });
});

function renderQuestions() {
  const filtered = getQuestions().filter(questionMatchesBankFilter);
  if (!filtered.length) {
    questionList.innerHTML = '<div class="empty-box">Nema pitanja za odabrane filtre.</div>';
    return;
  }

  questionList.innerHTML = filtered.map(question => `
    <article class="question-item">
      <h3>${escapeHtml(question.text)}</h3>
      <div class="badges-row">
        <span class="badge">${escapeHtml(question.moduleName)}</span>
        <span class="badge">SIU: ${escapeHtml(question.siu)}</span>
        <span class="badge">Ishod: ${escapeHtml(question.outcome)}</span>
        <span class="badge">${question.grade}. razred</span>
        <span class="badge">${escapeHtml(typeLabel(question.type))}</span>
        <span class="badge">${escapeHtml(difficultyLabel(question.difficulty))}</span>
        <span class="badge warning">${question.points} bod</span>
        <span class="badge ${question.active ? 'success' : 'danger'}">${question.active ? 'Aktivno' : 'Neaktivno'}</span>
      </div>
      ${storedAnswerMarkup(question)}
      <div class="question-actions">
        <button class="ghost" onclick="toggleQuestionActive('${question.id}')">${question.active ? 'Deaktiviraj' : 'Aktiviraj'}</button>
        <button class="danger-outline" onclick="deleteQuestion('${question.id}')">Obriši</button>
      </div>
    </article>
  `).join('');
}

window.toggleQuestionActive = (id) => {
  const updated = getQuestions().map(question => question.id === id ? { ...question, active: !question.active } : question);
  saveQuestions(updated);
};
window.deleteQuestion = (id) => {
  if (!confirm('Obrisati pitanje?')) return;
  saveQuestions(getQuestions().filter(question => question.id !== id));
};

function renderCurriculum() {
  const selectedGrade = curriculumGradeFilter?.value || '1';
  const modulesForGrade = getModules().filter(module => String(module.suggestedGrade) === String(selectedGrade));
  const programId = getProgramId();

  curriculumGrid.innerHTML = `
    <section class="curriculum-grade-block">
      <div class="curriculum-grade-header">
        <h3>${selectedGrade}. razred</h3>
        <span class="badge">${modulesForGrade.length} modula</span>
      </div>
      <div class="curriculum-grade-grid">
        ${modulesForGrade.length ? modulesForGrade.map(module => `
          <article class="curriculum-card compact-card">
            <h4>${escapeHtml(module.name)}</h4>
            <div class="meta-line">
              <span class="badge">${selectedGrade}. razred</span><span class="badge">Ciklus ${module.cycle}</span><span class="badge">${module.csvet} CSVET</span>${module.izborni ? `<span class="badge" title="${escapeHtml(module.izborniGrupa || '')}">Izborni${module.izborniGrupa ? ' · ' + escapeHtml(module.izborniGrupa) : ''}</span>` : ''}
            </div>
            <div class="siu-section-title">Skupovi ishoda učenja i nastavne cjeline</div>
            <ul class="siu-tree">${module.siu.map(siu => {
              const cjeline = getCjelineFor(programId, module.id, siu);
              const hasUserData = !!getUserCjeline()[cjelineKey(programId, module.id, siu)];
              const hasDefault = !!DEFAULT_CJELINE[cjelineKey(programId, module.id, siu)];
              const sourceLabel = hasUserData ? 'tvoje' : (hasDefault ? 'NN' : '');
              return `
              <li class="siu-row">
                <div class="siu-head">
                  <strong>${escapeHtml(siu)}</strong>
                  ${sourceLabel ? `<span class="badge tiny-badge">${sourceLabel}</span>` : ''}
                  <button class="ghost btn-xs" onclick="editCjeline('${escapeHtml(programId)}','${escapeHtml(module.id)}','${escapeHtml(siu).replace(/'/g, "\\'")}')">${cjeline.length ? 'Uredi' : 'Dodaj cjeline'}</button>
                </div>
                ${cjeline.length ? `<ul class="cjeline-list">${cjeline.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul>` : '<div class="muted tiny cjeline-empty">— Nema unesenih nastavnih cjelina —</div>'}
              </li>`;
            }).join('')}</ul>
          </article>`).join('') : '<div class="empty-box">Za odabrani razred nema dostupnih modula.</div>'}
      </div>
    </section>`;
}

window.editCjeline = (programId, moduleId, siu) => {
  const current = getCjelineFor(programId, moduleId, siu);
  const promptText = `Nastavne cjeline za SIU:\n"${siu}"\n\nUpiši svaku cjelinu u svoj red. Prazna lista briše unos.`;
  const initial = current.join('\n');
  const result = prompt(promptText, initial);
  if (result === null) return;
  const list = result.split('\n').map(s => s.trim()).filter(Boolean);
  setCjelineFor(programId, moduleId, siu, list);
  renderCurriculum();
};

function updateMetrics() {
  const questions = getQuestions();
  metricQuestions.textContent = questions.length;
  metricModules.textContent = new Set(questions.map(question => question.moduleId)).size;
  metricSiu.textContent = new Set(questions.map(question => `${question.moduleId}|${question.siu}`)).size;
  metricTemplates.textContent = getTemplates().length + getGradeNotes().length + getTrackingNotes().length;
}

function renderCoverage() {
  const questions = getQuestions();
  if (!questions.length) {
    coverageBox.innerHTML = '<div class="empty-box">Dodaj pitanja da vidiš pokrivenost modula i SIU-a.</div>';
    return;
  }

  coverageBox.innerHTML = getModules().map(module => {
    const moduleQuestions = questions.filter(question => question.moduleId === module.id);
    const tags = module.siu.map(siu => {
      const count = moduleQuestions.filter(question => question.siu === siu).length;
      return `<span class="badge ${count ? 'success' : 'danger'}">${escapeHtml(siu)} · ${count}</span>`;
    }).join('');
    return `
      <div class="coverage-item">
        <div>
          <strong>${escapeHtml(module.name)}</strong>
          <div class="muted tiny">Ukupno pitanja: ${moduleQuestions.length}</div>
        </div>
        <div class="coverage-tags">${tags}</div>
      </div>
    `;
  }).join('');
}

function renderLastRun() {
  if (!generatedVersions.length) {
    lastRunBox.className = 'empty-box';
    lastRunBox.textContent = 'Još nije generirana nijedna provjera.';
    return;
  }
  const first = generatedVersions[0];
  const totalQuestions = generatedVersions.reduce((sum, version) => sum + version.questions.length, 0);
  lastRunBox.className = 'summary-box';
  lastRunBox.innerHTML = `
    <strong>${escapeHtml(first.title)}</strong><br>
    Modul: <strong>${escapeHtml(first.moduleName)}</strong><br>
    Verzija: <strong>${generatedVersions.length}</strong><br>
    Ukupno pitanja u svim verzijama: <strong>${totalQuestions}</strong><br>
    Odabrani SIU-i: <span class="muted">${first.selectedSiu.join(', ')}</span>
  `;
}


function calculateGrade(percent) {
  if (percent < 50) return 1;
  if (percent < 63) return 2;
  if (percent < 76) return 3;
  if (percent < 89) return 4;
  return 5;
}

function generateTopicsFromVersion(version) {
  if (!version) return '';
  const topics = [...new Set(version.questions.map(question => question.siu))];
  return topics.join(', ');
}

function updateNoteVersionOptions() {
  const options = ['<option value="">Ručno / bez povezane provjere</option>'];
  generatedVersions.forEach((version, index) => {
    options.push(`<option value="${index}">${escapeHtml(version.title)} · Verzija ${version.label} · ${escapeHtml(version.moduleName)}</option>`);
  });
  noteVersionSelect.innerHTML = options.join('');
}

function applySelectedVersionToNote() {
  const index = noteVersionSelect.value;
  if (index === '') return;
  const version = generatedVersions[Number(index)];
  if (!version) return;
  const maxPoints = version.questions.reduce((sum, question) => sum + question.points, 0);
  notePointsMax.value = maxPoints;
  const topics = [...new Set(version.questions.map(question => question.siu))];
  noteTopics.value = topics.join(', ');
  const moduleLine = `Modul ${version.moduleName}`;
  const siuLine = version.selectedSiu && version.selectedSiu.length ? `SIU: ${version.selectedSiu.join(', ')}` : '';
  noteWhatAssessed.value = [moduleLine, siuLine, 'Vrednovani su razumijevanje sadržaja, primjena znanja u zadacima i točnost postupka.'].filter(Boolean).join('; ');
  if (!noteStudentClass.value && version.className) noteStudentClass.value = version.className;
}

function qualityPhraseByPercent(percent, capitalize=false) {
  if (percent < 50) return 'pokazuje početno razumijevanje vrednovanih sadržaja';
  if (percent < 63) return 'pokazuje djelomično razumijevanje vrednovanih sadržaja';
  if (percent < 76) return 'pokazuje dobro razumijevanje većine vrednovanih sadržaja';
  if (percent < 89) return 'pokazuje vrlo dobro razumijevanje vrednovanih sadržaja';
  return 'pokazuje izvrsno razumijevanje vrednovanih sadržaja';
}

function autoStrengths(percent) {
  if (percent < 50) return 'Prepoznaje dio osnovnih pojmova i pokazuje spremnost za daljnji rad.';
  if (percent < 63) return 'Usvojio/la je dio temeljnih pojmova i uspješno rješava jednostavnije zadatke uz podršku.';
  if (percent < 76) return 'Dobro prepoznaje ključne pojmove i uspješno rješava jednostavnije zadatke.';
  if (percent < 89) return 'Vrlo dobro primjenjuje obrađene sadržaje i sigurno rješava većinu zadataka.';
  return 'Vrlo sigurno i samostalno primjenjuje znanje te uspješno rješava i zahtjevnije zadatke.';
}

function autoImprove(percent, topics) {
  const topicLine = topics ? `Kod tema/sadržaja ${topics}` : 'Kod vrednovanih sadržaja';
  if (percent < 50) return `${topicLine} potrebno je dodatno učvrstiti temeljne pojmove i sigurnije povezivati teoriju sa zadacima.`;
  if (percent < 63) return `${topicLine} potrebno je dodatno uvježbati primjenu pojmova na tipičnim zadacima.`;
  if (percent < 76) return `${topicLine} korisno je poraditi na točnosti postupka i sigurnijoj samostalnoj primjeni znanja.`;
  if (percent < 89) return `${topicLine} preporučuje se dodatno uvježbati složenije primjere i jasnije obrazlagati postupak.`;
  return 'Za daljnji napredak korisno je produbiti razumijevanje sadržaja kroz zahtjevnije primjere i širu primjenu.';
}

function autoRecommendation(percent) {
  if (percent < 50) return 'Predlaže se ponoviti osnovne pojmove iz bilježaka i materijala s nastave, rješavati kraće zadatke po koracima i zatražiti dodatno pojašnjenje gdje je potrebno.';
  if (percent < 63) return 'Predlaže se redovito ponavljati gradivo nakon svakog sata, rješavati tipične zadatke i voditi kratke sažete bilješke o ključnim pojmovima.';
  if (percent < 76) return 'Predlaže se dodatno uvježbati zadatke srednje razine težine, usporediti vlastite postupke s primjerima riješenih zadataka i samostalno ponoviti postupak rješavanja.';
  if (percent < 89) return 'Predlaže se nastaviti s redovitim radom, uključiti složenije primjere i kratko obrazlagati vlastiti postupak pri rješavanju zadataka.';
  return 'Predlaže se uključiti zahtjevnije zadatke, povezivati sadržaje s novim primjerima i samostalno istraživati dodatne primjene.';
}

function formatGradeNoteSections(data) {
  return `
    <div class="feedback-section feedback-good">
      <h4>Što je dobro</h4>
      <p>${escapeHtml(data.good)}</p>
    </div>
    <div class="feedback-section feedback-improve">
      <h4>Što treba poboljšati</h4>
      <p>${escapeHtml(data.improve)}</p>
    </div>
    <div class="feedback-section feedback-next">
      <h4>Strategije za napredovanje</h4>
      <p>${escapeHtml(data.next)}</p>
    </div>
  `;
}

function plainGradeNoteText(data, style = 'detaljno') {
  const intro = `${data.assessmentType}. Vrednovane teme/sadržaji: ${data.topics}. ${data.assessed} Ostvareno je ${data.earned}/${data.max} bodova (${data.percent} %), predložena ocjena je ${data.gradeValue}. ${qualityPhraseByPercent(data.percent, true)}.`;
  if (style === 'kratko') {
    return `${intro} Što je dobro: ${data.good} Što treba poboljšati: ${data.improve} Strategije za napredovanje: ${data.next}`;
  }
  return `${intro} Što je dobro: ${data.good} Što treba poboljšati: ${data.improve} Strategije za napredovanje: ${data.next}`;
}


function generateGradeNoteData() {
  const student = noteStudentName?.value?.trim() || '';
  const studentClass = noteStudentClass?.value?.trim() || '';
  const assessmentType = noteAssessmentType.value;
  const earned = Number(notePointsEarned.value || 0);
  const max = Math.max(1, Number(notePointsMax.value || 1));
  const percent = Math.round((earned / max) * 100);
  const gradeValue = Number(noteGrade.value || calculateGrade(percent));
  const topics = noteTopics.value.trim() || 'teme nisu dodatno navedene';
  const assessed = noteWhatAssessed.value.trim() || 'Vrednovani su razumijevanje sadržaja, primjena znanja u zadacima i točnost postupka.';
  const good = noteStrengths.value.trim() || autoStrengths(percent);
  const improve = noteImprove.value.trim() || autoImprove(percent, topics);
  const next = noteRecommendation.value.trim() || autoRecommendation(percent);
  return {
    student,
    studentClass,
    classBit: studentClass ? ` u razredu ${studentClass}` : '',
    assessmentType, earned, max, percent, gradeValue, topics, assessed, good, improve, next,
    style: noteStyle.value || 'detaljno'
  };
}

function generateGradeNoteText() {
  return plainGradeNoteText(generateGradeNoteData(), noteStyle.value || 'detaljno');
}

function trackingGood(activityPhrase, independencePhrase, consistencyPhrase, progress) {
  return `Tijekom promatranog razdoblja učenik pokazuje ${activityPhrase} aktivnost na nastavi, radi ${independencePhrase} te izvršava obveze ${consistencyPhrase}. ${progress}`;
}

function trackingImprove(support) {
  return `${support}`;
}

function trackingNext(recommendation) {
  return `${recommendation}`;
}

function generateTrackingNoteData() {
  const student = trackingStudentName?.value?.trim() || '';
  const studentClass = trackingStudentClass?.value?.trim() || '';
  const classBit = studentClass ? ` (${studentClass})` : '';
  const progress = trackingProgress.value.trim() || 'Vidljiv je rad i napredovanje u skladu s mogućnostima učenika.';
  const support = trackingSupportNeed.value.trim() || 'Potrebno je dodatno raditi na samostalnosti i sigurnijoj primjeni znanja.';
  const recommendation = trackingRecommendation.value.trim() || 'Predlaže se redovito ponavljanje gradiva, vođenje kratkih bilješki i rješavanje dodatnih zadataka prema dogovoru.';

  const activityPhraseMap = {
    'niska': 'nisku',
    'promjenjiva': 'promjenjivu',
    'dobra': 'dobru',
    'vrlo dobra': 'vrlo dobru'
  };
  const independencePhraseMap = {
    'uz čestu podršku': 'uz čestu podršku',
    'uz povremenu podršku': 'uz povremenu podršku',
    'samostalno': 'samostalno',
    'vrlo samostalno': 'vrlo samostalno'
  };
  const consistencyPhraseMap = {
    'neredovito': 'neredovito',
    'djelomično redovito': 'djelomično redovito',
    'uglavnom redovito': 'uglavnom redovito',
    'redovito': 'redovito'
  };

  const activityPhrase = activityPhraseMap[trackingActivity.value] || trackingActivity.value.toLowerCase();
  const independencePhrase = independencePhraseMap[trackingIndependence.value] || trackingIndependence.value.toLowerCase();
  const consistencyPhrase = consistencyPhraseMap[trackingConsistency.value] || trackingConsistency.value.toLowerCase();
  return {
    student, studentClass, classBit,
    good: trackingGood(activityPhrase, independencePhrase, consistencyPhrase, progress),
    improve: trackingImprove(support),
    next: trackingNext(recommendation),
    style: trackingStyle.value || 'detaljno'
  };
}

function plainTrackingNoteText(data, style = 'detaljno') {
  const intro = `Afirmativna povratna informacija o praćenju rada i napredovanja.`;
  return `${intro} Što je dobro: ${data.good} Što treba poboljšati: ${data.improve} Strategije za napredovanje: ${data.next}`;
}


function generateTrackingNoteText() {
  return plainTrackingNoteText(generateTrackingNoteData(), trackingStyle.value || 'detaljno');
}

function renderSavedNotes() {
  const gradeNotes = getGradeNotes();
  const trackingNotes = getTrackingNotes();
  savedGradeNotesList.innerHTML = gradeNotes.length ? gradeNotes.map(note => `
    <article class="saved-note-item">
      <div class="badges-row">
        <span class="badge">Bilješka</span>
        <span class="badge">${escapeHtml(note.className || '-')}</span>
        <span class="badge">${escapeHtml(note.assessmentType || 'Bilješka')}</span>
      </div>
      <p>${escapeHtml(note.text)}</p>
      <div class="question-actions">
        <button class="ghost" onclick="copySavedNote('${note.id}', 'grade')">Kopiraj</button>
        <button class="danger-outline" onclick="deleteSavedNote('${note.id}', 'grade')">Obriši</button>
      </div>
    </article>
  `).join('') : '<div class="empty-box">Još nema spremljenih bilješki uz ocjenu.</div>';

  savedTrackingNotesList.innerHTML = trackingNotes.length ? trackingNotes.map(note => `
    <article class="saved-note-item">
      <div class="badges-row">
        <span class="badge">Bilješka</span>
        <span class="badge">${escapeHtml(note.className || '-')}</span>
        <span class="badge">Praćenje</span>
      </div>
      <p>${escapeHtml(note.text)}</p>
      <div class="question-actions">
        <button class="ghost" onclick="copySavedNote('${note.id}', 'tracking')">Kopiraj</button>
        <button class="danger-outline" onclick="deleteSavedNote('${note.id}', 'tracking')">Obriši</button>
      </div>
    </article>
  `).join('') : '<div class="empty-box">Još nema spremljenih bilješki praćenja.</div>';
}

window.copySavedNote = async (id, kind) => {
  const source = kind === 'grade' ? getGradeNotes() : getTrackingNotes();
  const note = source.find(item => item.id === id);
  if (!note) return;
  try {
    await navigator.clipboard.writeText(note.text);
    alert('Bilješka je kopirana.');
  } catch (error) {
    alert('Kopiranje nije uspjelo u ovom pregledniku.');
  }
};

window.deleteSavedNote = (id, kind) => {
  if (kind === 'grade') {
    saveGradeNotes(getGradeNotes().filter(note => note.id !== id));
  } else {
    saveTrackingNotes(getTrackingNotes().filter(note => note.id !== id));
  }
};

function populateGeneratorModule() {
  const current = generatorModule.value;
  generatorModule.innerHTML = `<option value="">Odaberi modul</option>${getModules().map(module => `<option value="${module.id}">${escapeHtml(module.name)}</option>`).join('')}`;
  if (getModules().some(module => module.id === current)) generatorModule.value = current;
}

function renderGeneratorSiuSelector() {
  const module = moduleById(generatorModule.value);
  if (!module) {
    siuSelector.innerHTML = '<div class="muted tiny">Prvo odaberi modul.</div>';
    updateGeneratorSummary();
    return;
  }
  siuSelector.innerHTML = module.siu.map(siu => `
    <label class="selector-item">
      <input type="checkbox" class="siu-checkbox" value="${escapeHtml(siu)}" checked />
      <span>${escapeHtml(siu)}</span>
    </label>
  `).join('');
  [...document.querySelectorAll('.siu-checkbox')].forEach(checkbox => checkbox.addEventListener('change', updateGeneratorSummary));
  updateGeneratorSummary();
}

function renderTypeSelector() {
  const types = [
    ['multiple_choice', 'Višestruki izbor'],
    ['true_false', 'Točno / Netočno'],
    ['short_answer', 'Kratki odgovor'],
    ['numeric', 'Brojčani odgovor'],
    ['essay', 'Otvoreni odgovor'],
  ];
  typeSelector.innerHTML = types.map(([value, label]) => `
    <label class="selector-item">
      <input type="checkbox" class="type-checkbox" value="${value}" checked />
      <span>${label}</span>
    </label>
  `).join('');
  [...document.querySelectorAll('.type-checkbox')].forEach(checkbox => checkbox.addEventListener('change', updateGeneratorSummary));
}

function selectedSiu() {
  return [...document.querySelectorAll('.siu-checkbox:checked')].map(checkbox => checkbox.value);
}
function selectedTypes() {
  return [...document.querySelectorAll('.type-checkbox:checked')].map(checkbox => checkbox.value);
}
function generatorPool() {
  return getQuestions().filter(question =>
    (!generatorModule.value || question.moduleId === generatorModule.value) &&
    (!selectedSiu().length || selectedSiu().includes(question.siu)) &&
    (!selectedTypes().length || selectedTypes().includes(question.type)) &&
    (!generatorDifficulty.value || question.difficulty === generatorDifficulty.value) &&
    (!onlyActiveToggle.checked || question.active)
  );
}

function updateGeneratorSummary() {
  const module = moduleById(generatorModule.value);
  const pool = generatorPool();
  const bySiu = selectedSiu().map(siu => `${siu}: ${pool.filter(question => question.siu === siu).length}`).join(' · ');
  generatorSummary.innerHTML = module
    ? `
      Modul: <strong>${escapeHtml(module.name)}</strong><br>
      Dostupno pitanja: <strong>${pool.length}</strong><br>
      Odabrani SIU-i: <span class="muted">${selectedSiu().length ? selectedSiu().join(', ') : 'nijedan'}</span><br>
      Pokrivenost: <span class="muted">${bySiu || 'nema podataka'}</span>
    `
    : 'Odaberi modul i SIU-e za generiranje provjere.';
}

[generatorModule, generatorDifficulty, onlyActiveToggle, examCount, versionCount, balancedCoverageToggle].forEach(element => {
  element.addEventListener('change', () => {
    if (element === generatorModule) renderGeneratorSiuSelector();
    updateGeneratorSummary();
  });
  element.addEventListener('input', updateGeneratorSummary);
});
shuffleOptionsToggle.addEventListener('change', updateGeneratorSummary);

function cloneForExam(question) {
  const copy = JSON.parse(JSON.stringify(question));
  if (copy.type === 'multiple_choice' && shuffleOptionsToggle.checked) {
    const enriched = copy.options.map((text, index) => ({ text, correct: index === copy.correctIndex }));
    const shuffled = shuffle(enriched);
    copy.options = shuffled.map(item => item.text);
    copy.correctIndex = shuffled.findIndex(item => item.correct);
  }
  return copy;
}

function buildBalancedSelection(pool, requestedCount) {
  if (!balancedCoverageToggle.checked) return shuffle(pool).slice(0, requestedCount);
  const chosenSiu = selectedSiu();
  if (!chosenSiu.length) return shuffle(pool).slice(0, requestedCount);

  const groups = chosenSiu.map(siu => ({ siu, questions: shuffle(pool.filter(question => question.siu === siu)) }));
  const selected = [];
  let index = 0;
  while (selected.length < requestedCount) {
    const bucket = groups[index % groups.length];
    const candidate = bucket.questions.pop();
    if (candidate && !selected.some(item => item.id === candidate.id)) selected.push(candidate);
    index += 1;
    if (index > requestedCount * groups.length * 3) break;
    if (groups.every(group => group.questions.length === 0)) break;
  }
  if (selected.length < requestedCount) {
    const remainder = shuffle(pool.filter(question => !selected.some(item => item.id === question.id))).slice(0, requestedCount - selected.length);
    selected.push(...remainder);
  }
  return selected.slice(0, requestedCount);
}

function answerText(question) {
  if (question.type === 'multiple_choice') return `${optionLetter(question.correctIndex)} — ${question.options[question.correctIndex]}`;
  if (question.type === 'essay') return question.guide || 'Nema smjernice.';
  return question.correctAnswer;
}

function renderExamQuestion(question, index) {
  const meta = `
    <div class="badges-row">
      <span class="badge">SIU: ${escapeHtml(question.siu)}</span>
      <span class="badge">Ishod: ${escapeHtml(question.outcome)}</span>
      <span class="badge">${escapeHtml(typeLabel(question.type))}</span>
      <span class="badge">${escapeHtml(difficultyLabel(question.difficulty))}</span>
      <span class="badge warning">${question.points} bod</span>
    </div>`;

  if (question.type === 'multiple_choice') {
    return `<div class="exam-question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<ol type="A">${question.options.map(option => `<li>${escapeHtml(option)}</li>`).join('')}</ol></div>`;
  }
  if (question.type === 'true_false') {
    return `<div class="exam-question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<div class="stack tiny" style="margin-top:12px"><div>☐ Točno</div><div>☐ Netočno</div></div></div>`;
  }
  if (question.type === 'essay') {
    return `<div class="exam-question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<div class="essay-box"></div></div>`;
  }
  return `<div class="exam-question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<div class="answer-box"></div></div>`;
}

function renderGeneratedVersions() {
  if (!generatedVersions.length) {
    examOutput.className = 'empty-box';
    examOutput.textContent = 'Još nije generirana nijedna provjera.';
    updateNoteVersionOptions();
    return;
  }

  examOutput.className = '';
  updateNoteVersionOptions();
  examOutput.innerHTML = generatedVersions.map(version => {
    const totalPoints = version.questions.reduce((sum, question) => sum + question.points, 0);
    return `
      <article class="version-card">
        <div class="version-head">
          <div>
            <h3>${escapeHtml(version.title)} · Verzija ${version.label}</h3>
            <div class="muted">${escapeHtml(version.moduleName)}</div>
            <div class="muted tiny">Razred: ${escapeHtml(version.className || '________')} · Ime i prezime: ____________________________</div>
          </div>
          <div class="score-chip">Ukupno<br>${totalPoints} bod</div>
        </div>
        ${version.questions.map((question, index) => renderExamQuestion(question, index)).join('')}
        ${answerKeyVisible ? `<div class="answer-key"><strong>Ključ rješenja</strong><ol>${version.questions.map(question => `<li>${escapeHtml(answerText(question))}</li>`).join('')}</ol></div>` : ''}
      </article>
    `;
  }).join('');
}

function generateVersions() {
  const pool = generatorPool();
  const count = Number(examCount.value);
  const versions = Number(versionCount.value);
  const module = moduleById(generatorModule.value);

  if (!module) return alert('Odaberi modul.');
  if (!selectedSiu().length) return alert('Odaberi barem jedan SIU.');
  if (!selectedTypes().length) return alert('Odaberi barem jednu vrstu pitanja.');
  if (!pool.length) return alert('Nema pitanja za odabrane filtre.');
  if (count > pool.length) return alert(`Tražiš ${count} pitanja, a dostupno ih je ${pool.length}.`);

  generatedVersions = [];
  for (let i = 0; i < versions; i += 1) {
    const questions = buildBalancedSelection(pool, count).map(cloneForExam);
    generatedVersions.push({
      label: String.fromCharCode(65 + i),
      title: examTitle.value.trim() || 'Provjera znanja',
      className: examClass.value.trim(),
      moduleId: module.id,
      moduleName: module.name,
      selectedSiu: [...selectedSiu()],
      questions,
    });
  }
  answerKeyVisible = false;
  renderGeneratedVersions();
  renderLastRun();
}

generateBtn.addEventListener('click', generateVersions);
toggleKeyBtn.addEventListener('click', () => {
  if (!generatedVersions.length) return alert('Prvo generiraj provjere.');
  answerKeyVisible = !answerKeyVisible;
  renderGeneratedVersions();
});

function currentGeneratorSettings() {
  return {
    title: examTitle.value.trim(),
    className: examClass.value.trim(),
    count: Number(examCount.value),
    versions: Number(versionCount.value),
    moduleId: generatorModule.value,
    siu: selectedSiu(),
    types: selectedTypes(),
    difficulty: generatorDifficulty.value,
    onlyActive: onlyActiveToggle.checked,
    shuffleOptions: shuffleOptionsToggle.checked,
    balancedCoverage: balancedCoverageToggle.checked,
  };
}


noteVersionSelect.addEventListener('change', applySelectedVersionToNote);

generateGradeNoteBtn.addEventListener('click', () => {
  const text = generateGradeNoteText();
  setNoteOutputText(gradeNoteOutput, text, GRADE_NOTE_PLACEHOLDER);
});

saveGradeNoteBtn.addEventListener('click', () => {
  const text = generateGradeNoteText();
  setNoteOutputText(gradeNoteOutput, text, GRADE_NOTE_PLACEHOLDER);
  const notes = getGradeNotes();
  notes.unshift({
    id: uid(),
    student: noteStudentName.value.trim(),
    className: noteStudentClass.value.trim(),
    assessmentType: noteAssessmentType.value,
    text,
    createdAt: new Date().toISOString(),
  });
  saveGradeNotes(notes);
  alert('Bilješka uz ocjenu je spremljena.');
});

generateTrackingNoteBtn.addEventListener('click', () => {
  const text = generateTrackingNoteText();
  setNoteOutputText(trackingNoteOutput, text, TRACKING_NOTE_PLACEHOLDER);
});

saveTrackingNoteBtn.addEventListener('click', () => {
  const text = generateTrackingNoteText();
  setNoteOutputText(trackingNoteOutput, text, TRACKING_NOTE_PLACEHOLDER);
  const notes = getTrackingNotes();
  notes.unshift({
    id: uid(),
    student: trackingStudentName.value.trim(),
    className: trackingStudentClass.value.trim(),
    text,
    createdAt: new Date().toISOString(),
  });
  saveTrackingNotes(notes);
  alert('Bilješka praćenja je spremljena.');
});


saveTemplateBtn.addEventListener('click', () => {
  if (!generatorModule.value) return alert('Prvo odaberi modul.');
  const suggestedName = `${examTitle.value.trim() || 'Provjera'} · ${moduleById(generatorModule.value).name}`;
  const name = prompt('Naziv predloška', suggestedName);
  if (!name) return;
  const templates = getTemplates();
  templates.unshift({ id: uid(), name, settings: currentGeneratorSettings() });
  saveTemplates(templates);
  openTab('templatesTab');
});

function renderTemplates() {
  const templates = getTemplates();
  if (!templates.length) {
    templateList.innerHTML = '<div class="empty-box">Još nema spremljenih predložaka.</div>';
    return;
  }
  templateList.innerHTML = templates.map(template => {
    const module = moduleById(template.settings.moduleId);
    return `
      <article class="template-item">
        <h3>${escapeHtml(template.name)}</h3>
        <div class="template-meta">
          <span class="badge">${escapeHtml(module?.name || '-')}</span>
          <span class="badge">${template.settings.count} pitanja</span>
          <span class="badge">${template.settings.versions} verzija</span>
        </div>
        <div class="muted tiny">SIU: ${template.settings.siu.length ? template.settings.siu.join(', ') : 'Svi'}</div>
        <div class="template-actions">
          <button class="ghost" onclick="applyTemplate('${template.id}')">Učitaj</button>
          <button class="danger-outline" onclick="deleteTemplate('${template.id}')">Obriši</button>
        </div>
      </article>
    `;
  }).join('');
}

window.applyTemplate = (templateId) => {
  const template = getTemplates().find(item => item.id === templateId);
  if (!template) return;
  examTitle.value = template.settings.title || 'Provjera znanja';
  examClass.value = template.settings.className || '';
  examCount.value = template.settings.count || 8;
  versionCount.value = template.settings.versions || 4;
  generatorModule.value = template.settings.moduleId || '';
  generatorDifficulty.value = template.settings.difficulty || '';
  onlyActiveToggle.checked = template.settings.onlyActive !== false;
  shuffleOptionsToggle.checked = template.settings.shuffleOptions !== false;
  balancedCoverageToggle.checked = template.settings.balancedCoverage !== false;
  renderGeneratorSiuSelector();
  [...document.querySelectorAll('.siu-checkbox')].forEach(checkbox => {
    checkbox.checked = template.settings.siu.includes(checkbox.value);
  });
  [...document.querySelectorAll('.type-checkbox')].forEach(checkbox => {
    checkbox.checked = template.settings.types.includes(checkbox.value);
  });
  updateGeneratorSummary();
  openTab('generatorTab');
};
window.deleteTemplate = (templateId) => {
  saveTemplates(getTemplates().filter(template => template.id !== templateId));
};

function buildPrintHtml() {
  return `
  <!DOCTYPE html>
  <html lang="hr">
  <head>
    <meta charset="UTF-8" />
    <title>Provjera za ispis</title>
    <style>
      body { font-family: Arial, Helvetica, sans-serif; margin: 24px; color: #111827; }
      .version { page-break-after: always; }
      .version:last-child { page-break-after: auto; }
      .head { display: flex; justify-content: space-between; gap: 16px; border-bottom: 2px solid #111827; padding-bottom: 12px; margin-bottom: 16px; }
      .score { min-width: 110px; border: 1px solid #111827; border-radius: 12px; text-align: center; padding: 10px; font-weight: 700; }
      .meta { color: #374151; margin-top: 4px; }
      .question { padding: 12px 0; border-bottom: 1px solid #d1d5db; page-break-inside: avoid; }
      .question:last-child { border-bottom: none; }
      .badge { display: inline-block; margin: 8px 8px 0 0; padding: 4px 8px; border-radius: 999px; background: #eff6ff; color: #1d4ed8; font-size: 12px; }
      .answer-box { display: inline-block; min-width: 220px; height: 26px; border-bottom: 1px solid #111827; margin-top: 14px; }
      .essay-box { border: 1px solid #cbd5e1; border-radius: 8px; min-height: 120px; margin-top: 14px; }
      .answer-key { margin-top: 18px; border-top: 1px dashed #64748b; padding-top: 12px; }
      ol { margin-top: 10px; }
    </style>
  </head>
  <body>
    ${generatedVersions.map(version => {
      const totalPoints = version.questions.reduce((sum, question) => sum + question.points, 0);
      return `
        <section class="version">
          <div class="head">
            <div>
              <h2 style="margin:0">${escapeHtml(version.title)} · Verzija ${version.label}</h2>
              <div class="meta">Modul: <strong>${escapeHtml(version.moduleName)}</strong></div>
              <div class="meta">Razred: ${escapeHtml(version.className || '________')} · Ime i prezime: ____________________________</div>
            </div>
            <div class="score">Ukupno<br>${totalPoints} bod</div>
          </div>
          ${version.questions.map((question, index) => {
            const meta = `<div><span class="badge">SIU: ${escapeHtml(question.siu)}</span><span class="badge">Ishod: ${escapeHtml(question.outcome)}</span><span class="badge">${escapeHtml(typeLabel(question.type))}</span><span class="badge">${question.points} bod</span></div>`;
            if (question.type === 'multiple_choice') return `<div class="question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<ol type="A">${question.options.map(option => `<li>${escapeHtml(option)}</li>`).join('')}</ol></div>`;
            if (question.type === 'true_false') return `<div class="question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<div style="margin-top:12px">☐ Točno<br>☐ Netočno</div></div>`;
            if (question.type === 'essay') return `<div class="question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<div class="essay-box"></div></div>`;
            return `<div class="question"><strong>${index + 1}. ${escapeHtml(question.text)}</strong>${meta}<div class="answer-box"></div></div>`;
          }).join('')}
          ${answerKeyVisible ? `<div class="answer-key"><strong>Ključ rješenja</strong><ol>${version.questions.map(question => `<li>${escapeHtml(answerText(question))}</li>`).join('')}</ol></div>` : ''}
        </section>`;
    }).join('')}
    <script>window.onload = () => window.print();</script>
  </body>
  </html>`;
}

printBtn.addEventListener('click', () => {
  if (!generatedVersions.length) return alert('Prvo generiraj provjere.');
  const popup = window.open('', '_blank');
  popup.document.open();
  popup.document.write(buildPrintHtml());
  popup.document.close();
});

loadDemoBtn.addEventListener('click', () => {
  const existing = getQuestions();
  const demo = getModules().slice(0, 8).map((module, idx) => ({
    id: uid(), qualification: getProgramLabel(), moduleId: module.id, moduleName: module.name, cycle: module.cycle, grade: module.suggestedGrade,
    siu: module.siu[0] || 'Osnovni SIU', outcome: `Primijeniti sadržaj modula ${module.name}`, type: idx % 4 === 0 ? 'multiple_choice' : idx % 4 === 1 ? 'true_false' : idx % 4 === 2 ? 'short_answer' : 'essay',
    difficulty: idx % 3 === 0 ? 'lako' : idx % 3 === 1 ? 'srednje' : 'tesko', points: idx % 4 === 3 ? 3 : 1, active: true,
    text: `Demo pitanje iz modula ${module.name}`, options: ['Odgovor A','Odgovor B','Odgovor C','Odgovor D'], correctIndex: 0, correctAnswer: idx % 4 === 1 ? 'Točno' : 'Primjer odgovora', guide: 'Navesti ključne pojmove i primjenu sadržaja.'
  }));
  saveQuestions([...demo, ...existing]);
});



studentQuickSearch?.addEventListener('input', renderQuickStudents);
modeButtons.forEach(btn => btn.addEventListener('click', () => setNoteMode(btn.dataset.mode || 'grade')));
curriculumGradeFilter?.addEventListener('change', renderCurriculum);
copyGradeNoteBtn?.addEventListener('click', () => copyTextValue(getNoteOutputText(gradeNoteOutput)));
copyTrackingNoteBtn?.addEventListener('click', () => copyTextValue(getNoteOutputText(trackingNoteOutput)));

const exportDataBtn = document.getElementById('exportDataBtn');
const importDataBtn = document.getElementById('importDataBtn');
const importDataFile = document.getElementById('importDataFile');

function buildExportPayload() {
  return {
    app: 'e-Vrednovanje',
    version: 2,
    exportedAt: new Date().toISOString(),
    program: getProgramId(),
    questions: getQuestions(),
    templates: getTemplates(),
    gradeNotes: getGradeNotes(),
    trackingNotes: getTrackingNotes(),
    cjeline: getUserCjeline(),
  };
}

exportDataBtn?.addEventListener('click', () => {
  const payload = buildExportPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const link = document.createElement('a');
  link.href = url;
  link.download = `e-vrednovanje-backup-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

importDataBtn?.addEventListener('click', () => importDataFile?.click());

importDataFile?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!data || data.app !== 'e-Vrednovanje') {
      alert('Datoteka ne izgleda kao izvoz e-Vrednovanja.');
      return;
    }
    const mode = confirm('OK = SPOJI s postojećim podacima.\nOdustani = ZAMIJENI sve postojeće podatke.') ? 'merge' : 'replace';
    const merge = (existing, incoming, key = 'id') => {
      if (!Array.isArray(incoming)) return existing;
      if (mode === 'replace') return incoming;
      const map = new Map(existing.map(item => [item[key], item]));
      incoming.forEach(item => map.set(item[key], item));
      return [...map.values()];
    };
    const finalQuestions = merge(getQuestions(), data.questions || []);
    const finalTemplates = merge(getTemplates(), data.templates || []);
    const finalGradeNotes = merge(getGradeNotes(), data.gradeNotes || []);
    const finalTrackingNotes = merge(getTrackingNotes(), data.trackingNotes || []);
    localStorage.setItem(QUESTIONS_KEY, JSON.stringify(finalQuestions));
    localStorage.setItem(TEMPLATES_KEY, JSON.stringify(finalTemplates));
    localStorage.setItem(NOTES_KEY, JSON.stringify(finalGradeNotes));
    localStorage.setItem(TRACKING_KEY, JSON.stringify(finalTrackingNotes));
    if (data.cjeline && typeof data.cjeline === 'object') {
      const existing = mode === 'replace' ? {} : getUserCjeline();
      saveUserCjeline({ ...existing, ...data.cjeline });
    }
    if (data.program && PROGRAMS[data.program]) {
      localStorage.setItem(PROGRAM_KEY, data.program);
      if (qualificationSelect) qualificationSelect.value = data.program;
    }
    refreshAll();
    alert(`Uvoz uspješan (${mode === 'merge' ? 'spojeno' : 'zamijenjeno'}). Pitanja: ${finalQuestions.length}, predlošci: ${finalTemplates.length}, bilješke: ${finalGradeNotes.length + finalTrackingNotes.length}.`);
  } catch (error) {
    console.error('Uvoz nije uspio', error);
    alert('Datoteka nije ispravna JSON datoteka.');
  } finally {
    importDataFile.value = '';
  }
});

clearBtn.addEventListener('click', () => {
  if (!confirm('Obrisati sva pitanja, predloške i generirane provjere?')) return;
  localStorage.removeItem(QUESTIONS_KEY);
  localStorage.removeItem(TEMPLATES_KEY);
  localStorage.removeItem(NOTES_KEY);
  localStorage.removeItem(TRACKING_KEY);
  generatedVersions = [];
  answerKeyVisible = false;
  renderGeneratedVersions();
  refreshAll();
});

function refreshAll() {
  if (qualificationBadge) qualificationBadge.textContent = getProgramLabel();
  populateModuleSelect(questionModule, false);
  populateModuleSelect(generatorModule, true);
  updateQuestionSiuOptions();
  populateBankFilters();
  renderCurriculum();
  renderQuestions();
  renderCoverage();
  updateMetrics();
  renderTemplates();
  renderSavedNotes();
  renderTypeSelector();
  renderGeneratorSiuSelector();
  renderLastRun();
  updateGeneratorSummary();
  updateNoteVersionOptions();
  renderQuickStudents();
  if (!getNoteOutputText(gradeNoteOutput)) setNoteOutputText(gradeNoteOutput, '', GRADE_NOTE_PLACEHOLDER);
  if (!getNoteOutputText(trackingNoteOutput)) setNoteOutputText(trackingNoteOutput, '', TRACKING_NOTE_PLACEHOLDER);
}

populateQualificationSelect();
renderTypeSpecificFields();
setNoteMode('grade');
refreshAll();
