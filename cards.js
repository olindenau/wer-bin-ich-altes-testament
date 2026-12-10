// Kartendaten für "Wer bin ich? – Das Alte Testament"
// Format: n=Name, k=Kategorie, lvl=Stufe 1-3, r=Rolle/Titel, h=4 Hinweise, s=Bibelstellen
const cards = [
  { n: "Adam", k: "person", lvl: 1, r: "Der erste Mensch",
    h: [
      "Ich war der erste Mensch, den Gott auf die Erde setzte.",
      "Ich lebte im Garten Eden und durfte allen Tieren Namen geben.",
      "Meine Frau wurde aus einer meiner Rippen geschaffen.",
      "Durch einen Ungehorsam verloren wir unsere schöne Heimat."
    ],
    s: "1. Mose 2:7, 19-22; 3:23-24" },
  { n: "Eva", k: "frau", lvl: 1, r: "Die Mutter aller Lebendigen",
    h: [
      "Ich war die erste Frau auf der Erde.",
      "Eine Schlange überredete mich, von einer verbotenen Frucht zu essen.",
      "Adam gab mir meinen Namen.",
      "Ich wurde die Mutter aller Lebendigen genannt."
    ],
    s: "1. Mose 3:20; 4:1" },
  { n: "Noah", k: "prophet", lvl: 1, r: "Der Baumeister der Arche",
    h: [
      "Ich war ein Prediger der Gerechtigkeit.",
      "Ich baute viele Jahrzehnte an einem riesigen Schiff.",
      "Ich nahm von jeder Tierart ein Paar mit an Bord.",
      "Nach der Sintflut sah ich einen Regenbogen als Zeichen des Bundes."
    ],
    s: "1. Mose 6-9" },
  { n: "Henoch", k: "prophet", lvl: 1, r: "Der Stadtvater von Zion",
    h: [
      "Ich war ein Nachkomme Adams und Prediger bei meinem Volk.",
      "Meine Stadt wurde so rechtschaffen, dass sie Zion genannt wurde.",
      "Ich wandelte mit Gott und musste nicht sterben.",
      "Meine ganze Stadt wurde in den Himmel aufgenommen."
    ],
    s: "1. Mose 5:24" },
  { n: "Abraham", k: "prophet", lvl: 1, r: "Der Vater der Gläubigen",
    h: [
      "Ich hieß zuerst Abram.",
      "Ich zog fort, ohne zu wissen, wohin der Herr mich führen würde.",
      "Gott versprach mir Nachkommen so zahlreich wie die Sterne.",
      "Auf dem Berg Morija wurde mein Glaube auf die Probe gestellt."
    ],
    s: "1. Mose 12:1; 15:5-6; 22" },
  { n: "Sara", k: "frau", lvl: 1, r: "Die Wundermutter",
    h: [
      "Ich hieß zuerst Sarai.",
      "Ich lachte, als ich hörte, dass ich noch einen Sohn bekommen sollte.",
      "Ich war Abrahams Frau und zog mit ihm in ein fremdes Land.",
      "Im hohen Alter von 90 Jahren bekam ich einen Sohn: ein echtes Wunder."
    ],
    s: "1. Mose 17:15-17; 18:9-15; 21:1-3" },
  { n: "Isaak", k: "person", lvl: 1, r: "Der Sohn der Verheißung",
    h: [
      "Ich war das langerwartete Wunderkind meiner Eltern.",
      "Auf einer schweren Reise trug ich das Holz für das Opfer auf meinem Rücken.",
      "Mein Vater ließ mich fast auf dem Altar opfern.",
      "Ich heiratete Rebekka und wurde Vater von Jakob und Esau."
    ],
    s: "1. Mose 22; 25:20-26" },
  { n: "Rebekka", k: "frau", lvl: 1, r: "Die Gastfreie am Brunnen",
    h: [
      "Am Brunnen bot ich einem Fremden und seinen zehn Kamelen Wasser an.",
      "Ein Diener suchte für seinen Herrn eine Frau und fand mich.",
      "Ich verließ meine Heimat, um Isaak zu heiraten.",
      "Ich half meinem Sohn Jakob, den Segen seines Vaters zu erhalten."
    ],
    s: "1. Mose 24; 27" },
  { n: "Jakob", k: "person", lvl: 1, r: "Der Vater der zwölf Stämme",
    h: [
      "Ich kaufte meinem Zwillingsbruder das Erstgeburtsrecht für ein Linsengericht ab.",
      "Im Traum sah ich eine Leiter, die bis in den Himmel reichte.",
      "Ich arbeitete 14 Jahre für die Frau, die ich liebte.",
      "Gott gab mir einen neuen Namen: Israel."
    ],
    s: "1. Mose 25:29-34; 28:10-17; 32:28" },
  { n: "Lea", k: "frau", lvl: 1, r: "Die erste Frau Jakobs",
    h: [
      "Ich wurde von meinem Vater heimlich zur Ehefrau gegeben.",
      "Am Morgen danach erkannte mein Mann, dass ich nicht Rahel war.",
      "Ich bekam viele Söhne, darunter Juda und Levi.",
      "Ich war Jakobs erste Frau."
    ],
    s: "1. Mose 29:16-35" },
  { n: "Rahel", k: "frau", lvl: 1, r: "Jakobs große Liebe",
    h: [
      "Ich hütete die Schafe meines Vaters Laban.",
      "Mein Mann arbeitete 14 Jahre, um mich heiraten zu dürfen.",
      "Ich war die Schwester Leas und die große Liebe Jakobs.",
      "Mein Sohn Josef wurde ein mächtiger Mann in Ägypten."
    ],
    s: "1. Mose 29:9-30; 30:22-24" },
  { n: "Josef von Ägypten", k: "person", lvl: 1, r: "Der Traumdeuter",
    h: [
      "Mein Vater schenkte mir einen bunten Mantel.",
      "Meine Brüder warfen mich in eine Grube und verkauften mich.",
      "Im Gefängnis konnte ich Träume deuten.",
      "Ich wurde nach dem Pharao der mächtigste Mann in Ägypten und ernährte meine Familie in der Hungersnot."
    ],
    s: "1. Mose 37; 39-45" },
  { n: "Mose", k: "prophet", lvl: 1, r: "Der Befreier Israels",
    h: [
      "Als Baby wurde ich in einem geflochtenen Körbchen auf dem Nil ausgesetzt.",
      "Der Herr sprach zu mir aus einem brennenden Dornbusch.",
      "Ich streckte meinen Stab aus, und das Schilfmeer teilte sich.",
      "Auf dem Berg Sinai empfing ich die zehn Gebote."
    ],
    s: "2. Mose 2; 3; 14; 20" },
  { n: "Aaron", k: "person", lvl: 1, r: "Der erste Hohepriester",
    h: [
      "Ich war Moses Bruder und sein Sprecher vor dem Volk.",
      "Vor dem Pharao verwandelte sich mein Stab in eine Schlange.",
      "Ich wurde der erste Hohepriester Israels.",
      "Meine Nachkommen dienten als Priester im Heiligtum."
    ],
    s: "2. Mose 4:14-16; 7:10; 28:1" },
  { n: "Mirjam", k: "frau", lvl: 1, r: "Die Prophetin mit der Pauke",
    h: [
      "Als kleines Mädchen stand ich am Nil und beobachtete einen Korb.",
      "Ich bin die Schwester von Mose und Aaron.",
      "Nach dem Schilfmeer leitete ich die Frauen mit Pauken und Tanz im Loblied.",
      "Ich wurde eine Prophetin in Israel."
    ],
    s: "2. Mose 2:4-8; 15:20-21" },
  { n: "Zippora", k: "frau", lvl: 1, r: "Die Frau Moses",
    h: [
      "Am Brunnen von Midian tränkte ich die Schafe meiner Familie.",
      "Ein fremder junger Mann half uns beim Wasserschöpfen und blieb bei uns.",
      "Ich wurde die Frau Moses.",
      "Mein Vater Jethro gab Moses guten Rat, wie man ein Volk führt."
    ],
    s: "2. Mose 2:15-21; 18" },
  { n: "Josua", k: "richter", lvl: 1, r: "Der Eroberer Kanaans",
    h: [
      "Ich war einer der zwölf Späher und vertraute von Anfang an.",
      "Nach Moses Tod führte ich das Volk ins verheißene Land.",
      "Meine Leute marschierten sieben Tage um eine Stadt, dann fielen die Mauern.",
      "Die Sonne blieb für mich einen ganzen Tag am Himmel stehen."
    ],
    s: "Josua 1; 6; 10:12-14" },
  { n: "Kaleb", k: "richter", lvl: 1, r: "Der Mutige unter den Spähern",
    h: [
      "Ich gehörte zu den zwölf Spähern in Kanaan.",
      "Nur Josua und ich wagten zu sagen: Wir können das Land einnehmen!",
      "Mit 85 Jahren war ich noch stark wie ein Jüngling.",
      "Als Lohn erhielt ich die Stadt Hebron."
    ],
    s: "4. Mose 13:30; Josua 14:6-14" },
  { n: "Rahab", k: "frau", lvl: 1, r: "Die Retterin von Jericho",
    h: [
      "Ich wohnte in der Stadt Jericho.",
      "Ich versteckte zwei israelische Späher auf meinem Dach.",
      "Eine rote Schnur im Fenster rettete meine Familie.",
      "Ich wurde die Ahnfrau von König David."
    ],
    s: "Josua 2; 6:22-25" },
  { n: "Debora", k: "richter", lvl: 1, r: "Die Richterin unter der Palme",
    h: [
      "Ich war eine Prophetin und entschied Streitfälle unter einer Palme.",
      "Ich war die einzige Frau, die Israel als Richterin führte.",
      "Ich rief Barak in den Kampf gegen den Heerführer Sisera.",
      "Nach dem Sieg sang ich mit Barak ein Siegeslied."
    ],
    s: "Richter 4-5" },
  { n: "Gideon", k: "richter", lvl: 1, r: "Der Held mit den 300",
    h: [
      "Ein Engel begrüßte mich: Der Herr ist mit dir, du starker Held.",
      "Um Gottes Willen zu prüfen, legte ich nachts ein Schaffell auf die Tenne.",
      "Zuerst zerstörte ich den Altar des Baal.",
      "Mit 300 Mann, Posaunen, Krügen und Fackeln besiegte ich eine riesige Armee."
    ],
    s: "Richter 6-7" },
  { n: "Simson", k: "richter", lvl: 1, r: "Der Starkmann",
    h: [
      "Als Geweihter durfte mir nie ein Rasiermesser an die Haare.",
      "Ich riss einen jungen Löwen mit bloßen Händen entzwei.",
      "Meine Liebe zu Delila wurde mein Verhängnis.",
      "Blind und gefangen zerbrach ich im Tempel von Dagon die Säulen."
    ],
    s: "Richter 13-16" },
  { n: "Rut", k: "frau", lvl: 1, r: "Die treue Moabitin",
    h: [
      "Ich stammte aus Moab, einem fremden Land.",
      "Nach dem Tod meines Mannes blieb ich bei meiner Schwiegermutter.",
      "Wo du hingehst, will ich auch hingehen: Diese Worte sagte ich zu ihr.",
      "In Bethlehem las ich Ähren auf dem Feld meines späteren Mannes Boas."
    ],
    s: "Rut 1:16-17" },
  { n: "Naemi", k: "frau", lvl: 1, r: "Die treue Schwiegermutter",
    h: [
      "Mein Name bedeutet Angenehme.",
      "In der Fremde starben mein Mann und meine beiden Söhne.",
      "Bitter kehrte ich nach Bethlehem zurück und wollte Mara genannt werden.",
      "Meine Schwiegertochter Rut blieb treu bei mir."
    ],
    s: "Rut 1" },
  { n: "Boas", k: "person", lvl: 1, r: "Der Edle von Bethlehem",
    h: [
      "Ich war ein wohlhabender Verwandter Elimelechs in Bethlehem.",
      "Ich bat meine Arbeiter, extra Ähren für eine fremde Ährenleserin stehen zu lassen.",
      "Am Stadttor löste ich das Loslösungsrecht ein und heiratete eine Moabitin.",
      "Ich wurde der Urgroßvater von König David."
    ],
    s: "Rut 2-4" },
  { n: "Hanna", k: "frau", lvl: 1, r: "Die Beterin",
    h: [
      "Viele Jahre war ich kinderlos und weinte vor dem Herrn.",
      "Der Priester Eli hielt mich für betrunken, weil ich nur mit den Lippen betete.",
      "Ich versprach Gott, mein Kind ihm zu weihen.",
      "Mein Sohn Samuel wurde einer der größten Propheten Israels."
    ],
    s: "1. Samuel 1-2" },
  { n: "Samuel", k: "prophet", lvl: 1, r: "Der Junge im Tempel",
    h: [
      "Ich wurde schon als kleiner Junge im Tempel bei Eli erzogen.",
      "In der Nacht hörte ich eine Stimme und dachte, Eli riefe mich.",
      "Meine Antwort war: Rede, Herr, denn dein Diener hört.",
      "Ich salbte die ersten beiden Könige Israels: Saul und David."
    ],
    s: "1. Samuel 1; 3; 16:13" },
  { n: "Saul", k: "koenig", lvl: 1, r: "Der erste König Israels",
    h: [
      "Ich suchte eigentlich nur die verlorenen Esel meines Vaters.",
      "Ich war größer als alle anderen Israeliten, von den Schultern aufwärts.",
      "Samuel salbte mich zum ersten König Israels.",
      "Am Berg Gilboa fiel ich in der Schlacht auf mein eigenes Schwert."
    ],
    s: "1. Samuel 9-10; 31" },
  { n: "David", k: "koenig", lvl: 1, r: "Der Hirte, der König wurde",
    h: [
      "Ich war der jüngste Sohn eines Hirten aus Bethlehem.",
      "Als junger Bursche besiegte ich einen Riesen mit einer Schleuder.",
      "Ich spielte Harfe und schrieb viele Psalmen.",
      "Ich machte Jerusalem zur Hauptstadt und erhielt einen ewigen Bund mit Gott."
    ],
    s: "1. Samuel 16-17; 2. Samuel 5; 7" },
  { n: "Goliat", k: "person", lvl: 1, r: "Der Riese aus Gat",
    h: [
      "Ich war ein Philister aus der Stadt Gat.",
      "Ich war über zwei Meter groß und trug einen Schuppenpanzer.",
      "40 Tage lang verspottete ich das Heer Israels.",
      "Ein einzelner Stein aus einer Schleuder brachte mich zu Fall."
    ],
    s: "1. Samuel 17" },
  { n: "Jonatan", k: "person", lvl: 1, r: "Der treue Freund",
    h: [
      "Ich war der Sohn eines Königs und hätte den Thron erben sollen.",
      "Meine Seele war mit David verbunden wie mit meinem eigenen Leben.",
      "Ich warnte ihn, als mein Vater ihn töten wollte.",
      "Ich starb mit meinem Vater in der Schlacht auf dem Gilboa."
    ],
    s: "1. Samuel 18-20; 2. Samuel 1" },
  { n: "Salomo", k: "koenig", lvl: 1, r: "Der weise König",
    h: [
      "Statt Reichtum und langes Leben erbat ich mir ein weises Herz.",
      "Zwei Frauen stritten vor mir um ein Kind, ich kannte sofort die richtige Mutter.",
      "Ich baute den ersten Tempel des Herrn in Jerusalem.",
      "Die Königin von Saba reiste weit, um meine Weisheit zu prüfen."
    ],
    s: "1. Könige 3; 10" },
  { n: "Königin von Saba", k: "frau", lvl: 1, r: "Die neugierige Königin",
    h: [
      "Ich hörte von einem weisen König und wollte ihn selbst erleben.",
      "Mit Kamelen, Gold und Edelsteinen reiste ich nach Jerusalem.",
      "Ich stellte dem König harte Rätselfragen.",
      "Salomo beeindruckte mich so sehr, dass mir der Atem verging."
    ],
    s: "1. Könige 10:1-13" },
  { n: "Elia", k: "prophet", lvl: 1, r: "Der Feuerprophet",
    h: [
      "Raben brachten mir Brot und Fleisch während einer großen Dürre.",
      "Auf dem Karmel ließ ich einen Wettstreit zwischen dem Herrn und Baal austragen.",
      "Feuer fiel vom Himmel und verbrannte mein mit Wasser übergossenes Opfer.",
      "Ich musste nicht sterben: Ein Feuerwagen holte mich im Wirbelwind zum Himmel."
    ],
    s: "1. Könige 17-18; 2. Könige 2:11" },
  { n: "Elisa", k: "prophet", lvl: 1, r: "Der Wundertäter",
    h: [
      "Ich pflügte gerade mit zwölf Rindern, als mich Elias Berufung fand.",
      "Ich bat ihn um den zweifachen Anteil seines Geistes.",
      "Der Feldherr Naaman musste sich auf meinen Rat siebenmal im Jordan baden.",
      "Dank meines Gebets wurde der Sohn einer Schunamitin wieder lebendig."
    ],
    s: "2. Könige 2; 4; 5" },
  { n: "Jesaja", k: "prophet", lvl: 1, r: "Der Messiasprophet",
    h: [
      "Im Tempel sah ich den Herrn auf einem hohen Thron.",
      "Ein Seraph berührte meinen Mund mit einer glühenden Kohle.",
      "Ich kündigte an, dass eine Jungfrau einen Sohn gebären wird: Immanuel.",
      "Ich sprach: Uns ist ein Kind geboren, uns ist ein Sohn gegeben."
    ],
    s: "Jesaja 6; 7:14; 9:6" },
  { n: "Jeremia", k: "prophet", lvl: 1, r: "Der weinende Prophet",
    h: [
      "Als Gott mich berief, sagte ich: Ich bin zu jung.",
      "Ich weinte so viel über die Sünden meines Volkes, dass man mich den weinenden Propheten nannte.",
      "Im Haus des Töpfers sah ich, wie Gott ein Volk umformen kann wie Ton.",
      "Ich kaufte ein Feld in Jerusalem, obwohl Babylon die Stadt belagerte."
    ],
    s: "Jeremia 1:6; 18; 32" },
  { n: "Hesekiel", k: "prophet", lvl: 1, r: "Der Prophet der Visionen",
    h: [
      "Ich war Priester und wurde in die Verbannung nach Babylon geführt.",
      "In einer Vision sah ich vier Lebewesen und Räder voller Augen.",
      "Ich sah ein Tal voller dürer Knochen, die wieder lebendig wurden.",
      "Ich verkündete: Gott gibt euch ein neues Herz aus Fleisch."
    ],
    s: "Hesekiel 1; 36:26; 37" },
  { n: "Daniel", k: "prophet", lvl: 1, r: "Der Mann in der Löwengrube",
    h: [
      "Als junger Mann wurde ich nach Babylon verschleppt.",
      "Ich deutete die Träume des Königs Nebukadnezar.",
      "Weil ich trotz Verbots zu meinem Gott betete, musste ich in die Löwengrube.",
      "In einer anderen Königshalle sah ich eine Hand an der Wand schreiben."
    ],
    s: "Daniel 2; 5; 6" },
  { n: "Esra", k: "person", lvl: 1, r: "Der treue Schreiber",
    h: [
      "Ich war ein Schreiber, geübt im Gesetz Moses.",
      "Nach dem Exil führte ich eine Gruppe Rückkehrer von Babylon nach Jerusalem.",
      "Ich las dem Volk laut aus dem Gesetz vor, von frühmorgens bis mittags.",
      "Mit Nehemia zusammen erneuerte ich den Bund des Volkes mit Gott."
    ],
    s: "Esra 7:6, 10; Nehemia 8" },
  { n: "Nehemia", k: "person", lvl: 1, r: "Der Mauerbauer",
    h: [
      "Ich war der Mundschenk des persischen Königs.",
      "Als ich hörte, dass die Mauern Jerusalems zerbrochen waren, weinte, fastete und betete ich.",
      "Der König sandte mich mit Briefen und Baumaterial nach Jerusalem.",
      "Wir bauten die Mauer in nur 52 Tagen, einer hielt die Waffe, einer baute."
    ],
    s: "Nehemia 1-4; 6:15" },
  { n: "Esther", k: "frau", lvl: 1, r: "Die tapfere Königin",
    h: [
      "Ich war eine jüdische Waise und wurde von meinem Vetter Mordokai aufgezogen.",
      "Bei einem Schönheitswettbewerb wählte der persische König mich zur Königin.",
      "Mein Vetter bat mich, beim König für unser Volk einzutreten, obwohl das Lebensgefahr war.",
      "Wenn ich umkomme, so komme ich um: So sagte ich, und mein Volk wurde vor Haman gerettet."
    ],
    s: "Esther 2; 4; 7" },
  { n: "Hiob", k: "person", lvl: 1, r: "Der Mann im Lande Uz",
    h: [
      "Ich war fromm und sehr reich, ein Mann im Lande Uz.",
      "Innerhalb eines Tages verlor ich meine Kinder, meine Herden und fast alles.",
      "Ich wurde von Kopf bis Fuß mit bösen Geschwüren geschlagen.",
      "Ich sagte trotzdem: Der Herr hat gegeben, der Herr hat genommen, der Name des Herrn sei gelobt."
    ],
    s: "Hiob 1-2; 1:21" },
  { n: "Abigail", k: "frau", lvl: 1, r: "Die weise Friedensstifterin",
    h: [
      "Mein Mann Nabal war reich, aber töricht und eigensinnig.",
      "Als er Davids Männern den Lohn verweigerte, war David zornig.",
      "Ich lud hastig Brot, Wein und Schafe auf Esel und eilte David entgegen.",
      "Meine weisen Worte besänftigten ihn, und später wurde ich seine Frau."
    ],
    s: "1. Samuel 25" },
  { n: "Hiskia", k: "koenig", lvl: 1, r: "Der betende König",
    h: [
      "Ich tat, was in den Augen des Herrn richtig war, wie mein Vorfahr David.",
      "Ich öffnete die Tore des Tempels wieder und erneuerte den Tempeldienst.",
      "Als der Assyrerkönig Jerusalem belagerte, rettete ein Engel die Stadt.",
      "Als ich todkrank war, verlängerte der Herr mein Leben um 15 Jahre."
    ],
    s: "2. Könige 18-20" },
  { n: "Josia", k: "koenig", lvl: 1, r: "Der junge Reformkönig",
    h: [
      "Ich wurde schon mit acht Jahren König von Juda.",
      "Ich ließ den Tempel renovieren, dabei fand man eine Schriftrolle mit dem Gesetz.",
      "Als ich sie hörte, zerriss ich meine Kleider, denn mein Volk hatte alles vergessen.",
      "In meiner Zeit wurde das größte Passahfest seit den Tagen der Richter gefeiert."
    ],
    s: "2. Könige 22-23" },
  { n: "Athalja", k: "koenig", lvl: 1, r: "Die grausame Königin",
    h: [
      "Ich stammte aus dem Nordreich Israel und heiratete in das Königshaus von Juda.",
      "Als mein Sohn, der König, starb, ließ ich die königliche Familie töten.",
      "Nur der Säugling Joasch wurde von seiner Tante im Tempel versteckt.",
      "Sechs Jahre regierte ich, dann wurde der junge Joasch zum König gesalbt."
    ],
    s: "2. Könige 11; 2. Chronik 22:10-23:15" },
  { n: "Hulda", k: "prophet", lvl: 1, r: "Die Prophetin von Jerusalem",
    h: [
      "Ich lebte zur Zeit des Königs Josia in Jerusalem.",
      "Ich war eine der wenigen Frauen, die als Prophetin öffentlich befragt wurde.",
      "Als die Schriftrolle mit dem Gesetz gefunden wurde, fragten der Hohepriester und die Boten mich um Rat.",
      "Meine Botschaft war ernst, aber dem König, der sich demütigte, verhieß ich Frieden."
    ],
    s: "2. Könige 22:14-20" },
  { n: "Melchisedek", k: "person", lvl: 1, r: "Der König von Salem",
    h: [
      "Ich war König von Salem, was Frieden bedeutet.",
      "Mein Name bedeutet König der Gerechtigkeit.",
      "Ich brachte Abraham Brot und Wein und segnete ihn.",
      "Ich war Priester des höchsten Gottes, und Abraham gab mir einen Zehnt von allem."
    ],
    s: "1. Mose 14:18-20" },
  { n: "Lot", k: "person", lvl: 1, r: "Abrahams Neffe",
    h: [
      "Ich war Abrahams Neffe und zog mit ihm nach Kanaan.",
      "Ich wählte das fruchtbare Jordantal und wohnte in einer sehr sündigen Stadt.",
      "Zwei Engel wohnten bei mir, als die Stadt zerstört werden sollte.",
      "Wir flohen nach Zoar, aber meine Frau wurde zur Salzsäule, weil sie sich umsah."
    ],
    s: "1. Mose 13; 19" },
  { n: "Kain", k: "person", lvl: 1, r: "Der erste Sohn Adams",
    h: [
      "Ich war der erste Sohn von Adam und Eva.",
      "Ich arbeitete als Ackerbauer und brachte dem Herrn Frucht vom Feld dar.",
      "Ich wurde sehr zornig, weil mein Opfer nicht angenommen wurde wie das meines Bruders.",
      "Ich erschlug meinen Bruder Abel und bekam ein Zeichen, das mich vor Rache schützte."
    ],
    s: "1. Mose 4:1-16" },
  { n: "Abel", k: "person", lvl: 1, r: "Der treue Hirte",
    h: [
      "Ich war Adams und Evas zweiter Sohn.",
      "Ich hütete Schafe und opferte dem Herrn das Beste, was ich hatte: die Erstlinge meiner Herde.",
      "Der Herr hatte Wohlgefallen an meinem Opfer, und mein Bruder wurde neidisch.",
      "Ich war der erste Mensch, der starb; mein Bruder Kain erschlug mich."
    ],
    s: "1. Mose 4:2-10" },
  { n: "Hagar", k: "frau", lvl: 1, r: "Die Verlassene in der Wüste",
    h: [
      "Ich war eine ägyptische Dienerin im Hause Abrahams.",
      "Auf der Flucht in die Wüste erschien mir ein Engel am Wasserbrunnen.",
      "Mein Sohn bekam die Verheißung, Vater eines großen Volkes zu werden.",
      "Ich gebar Abraham seinen ersten Sohn Ismael; selbst als man mich fortschickte, sah Gott nach mir."
    ],
    s: "1. Mose 16; 21:9-21" },
  { n: "Ismael", k: "person", lvl: 1, r: "Der Sohn Hagars",
    h: [
      "Mein Name bedeutet: Gott hört.",
      "Ich wurde in der Wüste ein guter Bogenschütze.",
      "Ich war Abrahams erster Sohn, aber nicht der Sohn der Verheißung.",
      "Meine Mutter hieß Hagar, und ich wurde Vater von zwölf Fürsten."
    ],
    s: "1. Mose 16:11-12; 21:20; 25:12-16" },
  { n: "Esau", k: "person", lvl: 1, r: "Der Jäger, der sein Recht verspielte",
    h: [
      "Ich kam mit rötlichem Haar auf die Welt, und mein Zwillingsbruder hielt mich an der Ferse.",
      "Ich war ein geschickter Jäger und liebte das Draußensein.",
      "Für eine Schüssel Linsengericht gab ich mein Erstgeburtsrecht her.",
      "Ich wurde Stammvater der Edomiter, und mein Zwilling hieß Jakob."
    ],
    s: "1. Mose 25:24-34; 27; 33" },
  { n: "Juda", lvl: 1, k: "person", r: "Der Stammvater der Könige",
    h: [
      "Ich war der vierte Sohn Jakobs.",
      "Ich überredete meine Brüder, Josef nach Ägypten zu verkaufen, statt ihn zu töten.",
      "Ich bot mich in Ägypten als Sklave an, damit mein jüngster Bruder heimkommen durfte.",
      "Mein Vater segnete mich: Das Zepter sollte von meinem Geschlecht kommen; David und der Messias stammten aus meinem Stamm."
    ],
    s: "1. Mose 37:26-27; 44:33; 49:8-10" },
  { n: "Tamar", k: "frau", lvl: 1, r: "Die Ahnfrau des Erlösers",
    h: [
      "Ich war die Schwiegertochter von Juda.",
      "Als junge Witwe wurde ich übergangen und setzte alles daran, mein Recht zu bekommen.",
      "Aus meiner Linie stammen Phares und später König David.",
      "Ich bin eine der wenigen Frauen, die im Stammbaum Jesu Christi genannt werden."
    ],
    s: "1. Mose 38; Matthäus 1:3" },
  { n: "Jochebed", k: "frau", lvl: 1, r: "Die Mutter Moses",
    h: [
      "Ich versteckte mein Baby drei Monate lang, denn der Pharao ließ alle Knaben töten.",
      "Ich flocht ein Körbchen, dichtete es mit Pech ab und legte es zwischen die Schilfpflanzen am Nil.",
      "Ich durfte mein eigenes Kind als Amme pflegen, das die Prinzessin gefunden hatte.",
      "Ich bin die Mutter von Mose, Aaron und Mirjam."
    ],
    s: "2. Mose 2:1-10; 6:20" },
  { n: "Jethro", k: "person", lvl: 1, r: "Der weise Schwiegervater",
    h: [
      "Ich war Priester in Midian und Vater von sieben Töchtern.",
      "Ein junger Flüchtling aus Ägypten half meinen Töchtern beim Wasserschöpfen und wurde mein Schwiegersohn.",
      "Ich sah, dass Moses sich überarbeitete, und riet ihm, Helfer zu ernennen.",
      "Als ich von den Wundern am Schilfmeer hörte, pries ich den Herrn und brachte Opfer dar."
    ],
    s: "2. Mose 2:16-21; 18" },
  { n: "Bileam", k: "person", lvl: 1, r: "Der Seher mit der sprechenden Eselin",
    h: [
      "Ich war ein Seher, den ein feindlicher König mietete.",
      "Ich sollte Israel verfluchen und hoffte auf Gold und Ehre.",
      "Meine Eselin sah einen Engel mit gezogenem Schwert und redete plötzlich mit mir.",
      "Statt zu fluchen, segnete ich Israel viermal, weil Gott es mir befahl."
    ],
    s: "4. Mose 22-24" },
  { n: "Jona", k: "prophet", lvl: 1, r: "Der fliehende Prophet",
    h: [
      "Ich bekam den Auftrag, in eine große, feindliche Stadt zu predigen.",
      "Stattdessen floh ich mit einem Schiff in die entgegengesetzte Richtung.",
      "Ein Sturm kam auf, und ich wurde ins Meer geworfen und von einem riesigen Fisch verschluckt.",
      "Drei Tage lang betete ich im Bauch des Fisches, dann predigte ich in Ninive, und die ganze Stadt bereute."
    ],
    s: "Jona 1-4" },
  { n: "Micha", k: "prophet", lvl: 1, r: "Der Prophet aus Moreschet",
    h: [
      "Ich wirkte zur gleichen Zeit wie Jesaja.",
      "Ich klagte die falschen Propheten und die ungerechten Reichen an.",
      "Ich verkündete, dass aus dem kleinen Städtchen Bethlehem ein Herrscher kommen wird.",
      "Der Herr verlangt von dir: Gerechtigkeit üben, Güte lieben und demütig mit deinem Gott wandeln."
    ],
    s: "Micha 5:1; 6:8" },
  { n: "Maleachi", k: "prophet", lvl: 1, r: "Der letzte Prophet des Alten Testaments",
    h: [
      "Ich bin der letzte Prophet, der im Alten Testament Worte hinterlassen hat.",
      "Ich wies das Volk zurecht, weil es dem Herrn lahme und kranke Tiere opferte.",
      "Ich erinnerte an das Zehnt: Bringet den ganzen Zehnt in das Speicherhaus.",
      "Ich kündigte an, dass Elia vor dem großen Tag des Herrn wiederkommen wird."
    ],
    s: "Maleachi 1; 3:7-12; 4:5-6" },
  { n: "Mordokai", k: "person", lvl: 1, r: "Esthers Vetter und Beschützer",
    h: [
      "Ich war ein Nachkomme der Gefangenen aus Jerusalem und wuchs in Persien auf.",
      "Ich zog meine Waise Esther groß wie eine eigene Tochter.",
      "Ich weigerte mich, vor Haman zu verbeugen, der unser Volk vernichten wollte.",
      "Ich saß am Tor des Königs, entdeckte eine Verschwörung und rettete mein Volk später mit einem neuen Erlaß."
    ],
    s: "Esther 2-10" },
  { n: "Serubbabel", k: "person", lvl: 1, r: "Der Tempelbauer",
    h: [
      "Ich war ein Nachkomme König Davids und wurde Statthalter von Juda.",
      "Ich führte die erste Gruppe von Rückkehrern aus Babylon heim.",
      "Ich legte den Grundstein für den zweiten Tempel, obwohl Gegner uns lange aufhielten.",
      "Gott ermutigte mich durch Sacharja: Nicht durch Macht, sondern durch meinen Geist."
    ],
    s: "Esra 1-6; Haggai 1-2; Sacharja 4:6" },
  { n: "Eli", k: "person", lvl: 1, r: "Der Priester von Silo",
    h: [
      "Ich war Hohepriester und Richter in Israel am Heiligtum von Silo.",
      "Ich hielt eine betende Frau für betrunken, aber sie bat nur still um ein Kind.",
      "Meine zwei Söhne waren gottlos, und ich machte sie nicht ernsthaft zur Rede.",
      "Ich erzog den Jungen Samuel, der mich nachts rief, weil er Gottes Stimme für meine hielt."
    ],
    s: "1. Samuel 1-4" },
  { n: "Isebel", k: "koenig", lvl: 1, r: "Die gottlose Königin",
    h: [
      "Ich war eine Prinzessin aus Sidon und heiratete König Ahab.",
      "Ich brachte die Anbetung des Baal nach Israel und ließ Propheten des Herrn töten.",
      "Ich ließ einen Bauern namens Naboth umbringen, damit mein Mann seinen Weinberg bekam.",
      "Elia verkündete mir mein Ende, und die Hunde fraßen mich, wie es gesprochen war."
    ],
    s: "1. Könige 16:31; 21; 2. Könige 9:30-37" },
  { n: "Die 10 Plagen", k: "thema", lvl: 1, r: "Gottes Zeichen an Ägypten",
    h: [
      "Ich traf ein ganzes Land, aber schonte das Volk, das Gott befreien wollte.",
      "Frösche, Läuse, Heuschrecken und drei Tage Finsternis waren nur ein Teil von mir.",
      "Ich endete mit einer Nacht, in der das Blut eines Lammes an den Türpfosten Schutz gab.",
      "Ich zwang den Pharao, Israel endlich ziehen zu lassen."
    ],
    s: "2. Mose 7-12" },
  { n: "Das Schilfmeer", k: "thema", lvl: 1, r: "Der Weg durchs Wasser",
    h: [
      "Ich stand zwischen der Freiheit Israels und der Armee des Pharao.",
      "Ein starker Ostwind ließ mich auseinanderwehen, sodass trockener Boden entstand.",
      "Israel ging in der Nacht auf dem Grund, den ich freigab.",
      "Die ägyptischen Wagen, die mir folgten, kehrten nie zurück."
    ],
    s: "2. Mose 14" },
  { n: "Die Bundeslade", k: "thema", lvl: 1, r: "Das heiligste Möbel Israels",
    h: [
      "Ich wurde aus Akazienholz gebaut und innen und außen mit Gold überzogen.",
      "In mir lagen die Tafeln mit den zehn Geboten, später auch Aarons Stab und eine Gabe Manna.",
      "Ich wurde mit Stangen getragen, berühren durfte mich nur, wem Gott es erlaubte.",
      "Bei Jericho gingen die Priester siebenmal mit mir um die Stadt, dann stürzten die Mauern."
    ],
    s: "2. Mose 25:10-22; Josua 6" },
  { n: "Set", k: "person", lvl: 2, r: "Der Ersatz für Abel",
    h: [
      "Ich wurde geboren, als meine Eltern den Verlust ihres zweiten Sohnes noch trauerten.",
      "Eva nannte mich einen Ersatz, denn ich sollte an Abels Stelle treten.",
      "Durch meine Nachkommen blieb der Glaube an den Herrn erhalten.",
      "Ich war Adams dritter Sohn und Stammvater von Noah."
    ],
    s: "1. Mose 4:25-26; 5:3-8" },
  { n: "Otniel", k: "richter", lvl: 2, r: "Der erste Richter",
    h: [
      "Ich war Kalabs Neffe und bekam dessen Tochter Achsa zur Frau, weil ich eine Stadt eroberte.",
      "Ich bin der erste Mann, den die Schrift einen Richter Israels nennt.",
      "Der Geist des Herrn kam über mich, und ich besiegte den König aus Mesopotamien.",
      "Nach meinem Sieg hatte das Land 40 Jahre Frieden."
    ],
    s: "Richter 1:12-15; 3:7-11" },
  { n: "Ehud", k: "richter", lvl: 2, r: "Der Linkshänder",
    h: [
      "Ich war Linkshänder, und genau das half mir.",
      "Ich trug meine Klinge an der ungewöhnlichen Seite: am rechten Oberschenkel.",
      "Ich brachte dem dicken Moabiterkönig Eglon ein Geschenk und blieb allein mit ihm zurück.",
      "Ich erschlug den Tyrannen, Israel besiegte die Moabiter, und das Land hatte 80 Jahre Ruhe."
    ],
    s: "Richter 3:12-30" },
  { n: "Abimelech", k: "richter", lvl: 2, r: "Der unheilige König",
    h: [
      "Ich war ein Sohn Gideons, aber nicht aus dessen rechtmäßiger Ehe.",
      "Ich ließ 70 meiner Brüder auf einem Felsstück töten, nur Jotam entkam.",
      "Ich ließ mich in Sichem zum König ausrufen.",
      "Eine Frau warf mir einen Mühlstein auf den Kopf und beendete meine Herrschaft."
    ],
    s: "Richter 9" },
  { n: "Sisera", k: "person", lvl: 2, r: "Der Feind mit den eisernen Wagen",
    h: [
      "Ich befehligte eine Armee mit 900 eisernen Streitwagen.",
      "20 Jahre lang drückte ich Israel mit meiner Gewalt.",
      "Als der Fluss Kischon über die Ufer trat, versagten meine Wagen, und ich floh zu Fuß.",
      "Ich suchte Zuflucht im Zelt einer Frau, die mich mit einem Zeltpflock tötete."
    ],
    s: "Richter 4-5" },
  { n: "Jael", k: "frau", lvl: 2, r: "Die mutige Zeltherrin",
    h: [
      "Ich war die Frau von Heber, dem Keniter, und hatte mit dem Krieg eigentlich nichts zu tun.",
      "Der fliehende Feind mit den eisernen Wagen bat mich, ihn zu verstecken.",
      "Ich gab ihm Milch statt Wasser, deckte ihn zu, und als er schlief, wählte ich mein Werkzeug.",
      "In Debors Siegeslied wurde ich über alle Frauen gesegnet."
    ],
    s: "Richter 4:17-22; 5:24-27" },
  { n: "Ahab", k: "koenig", lvl: 2, r: "Der König an Isebels Seite",
    h: [
      "Ich war König im Nordreich und tat mehr Böses als alle Könige vor mir.",
      "Meine Frau stammte aus Sidon und brachte die Baalsverehrung mit.",
      "Ich begehrte den Weinberg eines Mannes namens Naboth, und meine Frau ließ ihn töten.",
      "In der Schlacht versteckte ich mich hinter Verkleidung, aber ein zufällig geschossener Pfeil traf mich."
    ],
    s: "1. Könige 16:29-33; 21; 22:29-38" },
  { n: "Jerobeam I", k: "koenig", lvl: 2, r: "Der erste König des Nordreichs",
    h: [
      "Ich war ein angesehener Beamter Salomos, bis der Prophet Ahija mir den Mantel zerriss: in zwölf Stücke.",
      "Zehn Stämme sollten mir folgen, als Zeichen, dass Gott das Reich zerbrechen würde.",
      "Nach Salomos Tod wurde ich der erste König des Nordreichs Israel.",
      "Aus Angst, das Volk würde in Jerusalem opfern, ließ ich in Bethel und Dan goldene Kälber aufstellen."
    ],
    s: "1. Könige 11:26-40; 12" },
  { n: "Rehabeam", k: "koenig", lvl: 2, r: "Der Sohn, der das Reich spaltete",
    h: [
      "Ich war der Sohn des weisesten aller Könige, aber ich war nicht weise.",
      "Alte Ratgeber rieten mir, freundlich zu sein; meine jungen Freunde riefen nach Härte.",
      "Ich antwortete dem Volk: Mein Vater hat euch mit Peitschen gezüchtigt, ich will es mit Skorpionen tun.",
      "Unter mir zerbrach das Reich: Zehn Stämme folgten Jerobeam, nur Juda blieb mir treu."
    ],
    s: "1. Könige 12:1-24" },
  { n: "Josaphat", k: "koenig", lvl: 2, r: "Der König, der Sänger vorausschickte",
    h: [
      "Ich suchte den Herrn so sehr, dass ich Leviten durchs Land schickte, um die Schrift zu lehren.",
      "Ich schloss Freundschaft mit dem gottlosen Nordkönig Ahab, was fast mein Verhängnis wurde.",
      "Als drei Heere anrückten, ordnete ich an, dass Sänger vor der Armee hersingen.",
      "Der Herr schlug die Feinde, während mein Volk Loblieder sang."
    ],
    s: "1. Könige 22; 2. Chronik 17; 20" },
  { n: "Jehu", k: "koenig", lvl: 2, r: "Der rasende Wagenlenker",
    h: [
      "Ein Schüler Elisas salbte mich heimlich zum König.",
      "Man erkannte mich schon von weitem an meiner wilden Fahrweise.",
      "Ich richtete mit dem Haus Ahabs und mit der Königin Isebel gnadenlos ab.",
      "Ich zerstörte sogar den Baaltempel, aber die goldenen Kälber von Jerobeam ließ ich stehen."
    ],
    s: "2. Könige 9-10" },
  { n: "Joasch", k: "koenig", lvl: 2, r: "Der versteckte Königskind",
    h: [
      "Als Baby versteckte mich meine Tante im Tempel, denn meine Großmutter ließ die Königsfamilie töten.",
      "Sechs Jahre lang wuchs ich im Heiligtum auf, behütet vom Priester Joiada.",
      "Als ich gekrönt wurde, rief das Volk: Der König lebt! Die falsche Herrscherin wurde entmachtet.",
      "Ich ließ den Tempel reparieren, doch nach Joiadas Tod wandte ich mich vom Herrn ab."
    ],
    s: "2. Könige 11-12; 2. Chronik 24" },
  { n: "Ussija", k: "koenig", lvl: 2, r: "Der König, den Erfolg stolz machte",
    h: [
      "Ich wurde mit 16 Jahren König von Juda und suchte anfangs Gott.",
      "Unter mir blühten Landbau und Wehrtechnik; ich baute Türme, Zisternen und Kriegsmaschinen.",
      "Erfolg machte mich stolz: Ich trat in den Tempel und wollte selbst räuchern, das nur Priestern erlaubt war.",
      "Für diese Übertretung wurde ich aussätzig und lebte bis zu meinem Tod abgesondert."
    ],
    s: "2. Könige 15:1-7; 2. Chronik 26" },
  { n: "Manasse", k: "koenig", lvl: 2, r: "Der Sünder, der umkehrte",
    h: [
      "Ich wurde mit zwölf Jahren König und herrschte 55 Jahre, länger als jeder andere in Juda.",
      "Ich stellte Götzenbilder sogar in den Tempel des Herrn und praktizierte Zauber.",
      "Ich vergoss so viel unschuldiges Blut, dass Jerusalem davon voll wurde.",
      "In babylonischer Gefangenschaft demütigte ich mich und betete; Gott ließ mich heimkehren."
    ],
    s: "2. Könige 21; 2. Chronik 33" },
  { n: "Zedekia", k: "koenig", lvl: 2, r: "Der letzte König Judas",
    h: [
      "Ich war der letzte König von Juda, eingesetzt vom König von Babylon.",
      "Ich schwor ihm Treue und brach den Schwur, weil ich auf falsche Ratgeber hörte.",
      "Jeremia warnte mich immer wieder, aber ich hatte Angst vor meinen eigenen Leuten.",
      "Als Jerusalem fiel, sah ich meine Söhne sterben; danach brannte man mir die Augen aus."
    ],
    s: "2. Könige 24-25; Jeremia 38-39" },
  { n: "Nebukadnezar", k: "koenig", lvl: 2, r: "Der mächtige Babylonier",
    h: [
      "Ich war der mächtigste Herrscher meiner Zeit und eroberte Jerusalem.",
      "Ich ließ junge Israeliten an meinem Hof ausbilden, darunter einen berühmten Traumdeuter.",
      "Ich träumte von einer gewaltigen Statue, deren Füße aus Eisen und Ton zerbrachen.",
      "Aus Hochmut verlor ich meinen Verstand, fraß Gras wie ein Vieh und pries danach Gott als den ewigen König."
    ],
    s: "Daniel 1-4; 2. Könige 24-25" },
  { n: "Sanherib", k: "koenig", lvl: 2, r: "Der Assyrerkönig",
    h: [
      "Ich war König von Assur und hatte viele Städte Judas eingenommen.",
      "Mein Feldherr rief den Leuten vor der Mauer Jerusalems zu: Der Gott Hiskias kann euch nicht retten.",
      "Hiskia breitete meine Drohbriefe vor dem Herrn im Tempel aus und betete.",
      "In einer einzigen Nacht schlug ein Engel 185.000 meiner Soldaten, und ich zog gedemütigt heim."
    ],
    s: "2. Könige 18-19" },
  { n: "Hosea", k: "prophet", lvl: 2, r: "Der Prophet der treuen Liebe",
    h: [
      "Gott gab mir einen ungewöhnlichen Auftrag: eine Frau zu heiraten, die ihm untreu sein würde.",
      "Meine Ehe wurde ein lebendiges Gleichnis für Israel, das Gott die Treue brach.",
      "Ich gab meinen Kindern bedeutsame Namen, zum Beispiel: Nicht-mein-Volk.",
      "Gott sprach durch mich: Gnade will ich und nicht Opfer, und die Erkenntnis Gottes mehr als Brandopfer."
    ],
    s: "Hosea 1-3; 6:6" },
  { n: "Joel", k: "prophet", lvl: 2, r: "Der Prophet der Heuschrecken",
    h: [
      "Ich erlebte, wie eine Heuschreckenplage das Land kahl fraß.",
      "Ich benutzte dieses Unglück als Warnbild für den Tag des Herrn.",
      "Ich rief: Zerreißet euer Herz und nicht eure Kleider, und kehrt um zu dem Herrn.",
      "Ich verkündete, dass Gott seinen Geist ausgießen wird über alles Fleisch, über Söhne und Töchter."
    ],
    s: "Joel 1-3" },
  { n: "Amos", k: "prophet", lvl: 2, r: "Der Hirte mit der Keule gegen das Unrecht",
    h: [
      "Ich war kein ausgebildeter Prophet, sondern Viehzüchter und Maulbeerfeigenpflücker.",
      "Ich kam aus Tekoa im Süden und predigte im reichen Nordreich.",
      "Ich rief: Es ströme das Recht wie Wasser und die Gerechtigkeit wie ein gewaltiger Strom.",
      "Ich prophezeite, dass Israel gefangen weggeführt würde, wenn es sich nicht bekehrt."
    ],
    s: "Amos 7:14-15; 5:24; 9" },
  { n: "Obadja", k: "prophet", lvl: 2, r: "Der Prophet der einen Seite",
    h: [
      "Mein Buch ist das kürzeste im Alten Testament.",
      "Ich richtete meine Worte gegen Edom, das Land von Esaus Nachkommen.",
      "Edom lebte in steilen Felsenstädten und fühlte sich unangreifbar, doch Stolz fällt tief.",
      "Ich kündigte den Tag des Herrn an, an dem jedes Volk nach dem gerichtet wird, was es getan hat."
    ],
    s: "Obadja 1-21" },
  { n: "Nahum", k: "prophet", lvl: 2, r: "Der Prophet gegen Ninive",
    h: [
      "Ich predigte gut hundert Jahre nach Jona, wieder gegen die Stadt Ninive.",
      "Die Stadt hatte den Herrn vergessen und war grausamer geworden als je zuvor.",
      "Ich beschrieb den Herrn als langmütig, aber ohne den Schuldigen für schuldlos zu erklären.",
      "Meine Weissagung erfüllte sich: Ninive wurde zerstört und versank für Jahrhunderte im Sand."
    ],
    s: "Nahum 1-3" },
  { n: "Habakuk", k: "prophet", lvl: 2, r: "Der Fragende auf der Warte",
    h: [
      "Ich stellte Gott die Frage, die sich viele trauen: Herr, wie lange schaust du dem Unrecht zu?",
      "Ich stieg auf meine Warte, um zu hören, was Gott mir antwortet.",
      "Die Antwort wurde weltberühmt: Der Gerechte wird durch seinen Glauben leben.",
      "Am Ende sang ich: Auch wenn der Feigenbaum nicht blüht, so will ich mich freuen in Gott."
    ],
    s: "Habakuk 1-3" },
  { n: "Zefanja", k: "prophet", lvl: 2, r: "Der Prophet vom Tag des Herrn",
    h: [
      "Ich war ein Nachkomme des Königs Hiskia.",
      "Meine zentrale Botschaft ist der große und furchtbare Tag des Herrn.",
      "Ich kündigte Gericht über Juda und die Völker an, aber auch einen geretteten Rest.",
      "Ich verhieß: Gott wird in deiner Mitte sein und mit Freuden über dich jubeln."
    ],
    s: "Zefanja 1-3" },
  { n: "Haggai", k: "prophet", lvl: 2, r: "Der Tempel-Ermuter",
    h: [
      "Nach der Rückkehr aus dem Exil rief ich das Volk auf, endlich den Tempel weiterzubauen.",
      "Meine Frage war: Ihr wohnt in getäferten Häusern, und das Haus des Herrn liegt öde?",
      "Ich zeigte auf, dass dem Volk alles zu wenig wurde, solange es Gottes Haus vergaß.",
      "Zusammen mit Sacharja ermutigte ich Serubbabel, den Tempelbau zu vollenden."
    ],
    s: "Haggai 1-2" },
  { n: "Sacharja", k: "prophet", lvl: 2, r: "Der Prophet der Nachtgesichte",
    h: [
      "Ich hatte in einer Nacht acht Gesichte, darunter Reiter auf Pferden verschiedener Farben.",
      "Ich sah den Hohenpriester Josua mit schmutzigen Kleidern, die durch reine getauscht wurden.",
      "Ich verkündete: Dein König kommt zu dir, gerecht und demütig, reitend auf einem Esel.",
      "Meine Bilder vom König, vom Brunnen und vom Hirten finden ihre Erfüllung im Neuen Testament."
    ],
    s: "Sacharja 1-9; 13:1" },
  { n: "Der Garten Eden", k: "thema", lvl: 3, r: "Der erste Wohnort der Menschen",
    h: [
      "Ich war der schönste Ort, den die Menschheit je bewohnte.",
      "Ein Fluss ging durch mich und teilte sich in vier Arme.",
      "In meiner Mitte standen zwei besondere Bäume: der Lebensbaum und der Baum der Erkenntnis.",
      "Nach dem Ungehorsam bewachten Cherubim mit flammendem Schwert meinen Zugang."
    ],
    s: "1. Mose 2-3" },
  { n: "Der Turm zu Babel", k: "thema", lvl: 3, r: "Das Bauwerk, das nie fertig wurde",
    h: [
      "Die Menschen bauten mich aus gebrannten Ziegeln und Teer.",
      "Ich sollte bis in den Himmel reichen, um einen Namen zu machen.",
      "Dort wurde die eine Sprache der Menschen in viele Sprachen aufgeteilt.",
      "Weil der Herr die Sprache verwirrte, wurde ich zum Inbegriff der Sprachverwirrung."
    ],
    s: "1. Mose 11:1-9" },
  { n: "Sodom und Gomorra", k: "thema", lvl: 3, r: "Die Städte am Jordantal",
    h: [
      "Wir lagen im fruchtbaren Jordantal und waren reich, aber sehr böse.",
      "Abraham verhandelte mit Gott: Würdet ihr zehn Gerechte dort finden?",
      "Zwei Engel holten Lots Familie noch in der Nacht heraus.",
      "Schwefel und Feuer fielen vom Himmel; Lots Frau erstarrte zur Salzsäule, als sie sich umsah."
    ],
    s: "1. Mose 18-19" },
  { n: "Die Arche Noah", k: "thema", lvl: 3, r: "Das Rettungsschiff",
    h: [
      "Ich wurde aus Harzholz gebaut und mit Pech von innen und außen gedichtet.",
      "In mir war Platz für drei Stockwerke, eine Tür und viele Tiere.",
      "40 Tage und Nächte regnete es, und das Wasser stieg über alle Berge.",
      "Nach über einem Jahr lief ich auf dem Ararat aus, und ein Regenbogen wurde zum Bundeszeichen."
    ],
    s: "1. Mose 6-9" },
  { n: "Der Berg Sinai", k: "thema", lvl: 3, r: "Der Berg des Gesetzes",
    h: [
      "Auf mir zog es, donnerte und blitzte, und eine Posaune wurde immer lauter.",
      "Ich war in Rauch gehüllt, denn der Herr stieg in Feuer auf mich herab.",
      "Dort erhielt ein Prophet zwei Tafeln des Gesetzes, zweimal sogar.",
      "Als er von mir herabstieg, strahlte sein Gesicht so sehr, dass er es verhüllen musste."
    ],
    s: "2. Mose 19-20; 31:18; 34:29-35" },
  { n: "Das Manna", k: "thema", lvl: 3, r: "Brot vom Himmel",
    h: [
      "Ich sah aus wie Korianderkorn und schmeckte nach Waffeln mit Honig.",
      "Ich fiel nachts mit dem Tau vom Himmel, jeden Tag frisch, außer am Sabbat.",
      "Mein Name bedeutet: Was ist das?",
      "Ich ernährte eine ganze Nation 40 Jahre lang in der Wüste, bis sie ins gelobte Land kam."
    ],
    s: "2. Mose 16; Josua 5:12" },
  { n: "Der Sabbat", k: "thema", lvl: 3, r: "Der Tag der Ruhe",
    h: [
      "Ich bin der Ruhetag, der an die Schöpfung erinnert: Gott ruhte am siebten Tag.",
      "In der Wüste gab es mich als doppelte Portion Manna am Vortag.",
      "Wer mich hartnäckig verletzte, beging eine ernste Übertretung.",
      "Die Propheten nannten mich eine Freude, nicht eine Last."
    ],
    s: "2. Mose 16:22-30; 20:8-11; Jesaja 58:13" },
  { n: "Das Passah", k: "thema", lvl: 3, r: "Das Fest der Befreiung",
    h: [
      "Ich werde am 14. Tag des ersten Monats gefeiert.",
      "Zu mir gehört ein fehlerfreies Lamm, dessen Blut an die Türpfosten gestrichen wurde.",
      "Dazu isst man ungesäuertes Brot und bittere Kräuter, aufbruchsbereit.",
      "In meiner Nacht erschlug der Herr die Erstgeborenen Ägyptens, ging aber an den Häusern Israels vorüber."
    ],
    s: "2. Mose 12" },
  { n: "Das Zehnt", k: "thema", lvl: 3, r: "Der zehnte Teil",
    h: [
      "Ich bin ein fester Anteil: ein Zehntel von dem, was du bekommst.",
      "Abraham gab mir an Melchisedek, lange bevor das Gesetz Moses existierte.",
      "Der Herr lädt ein: Prüft mich darin, ob ich die Fenster des Himmels öffne.",
      "Maleachi mahnte: Bringet den ganzen Zehnt in das Speicherhaus."
    ],
    s: "1. Mose 14:20; 3. Mose 27:30; Maleachi 3:10" },
  { n: "Jerusalem", k: "thema", lvl: 3, r: "Die Stadt des großen Königs",
    h: [
      "Ich wurde zuerst Salem genannt, und ein König-Priester namens Melchisedek herrschte hier.",
      "In meiner Nähe, auf Morija, wurde Abrahams Glaube geprüft.",
      "David eroberte mich und machte mich zur Königsstadt.",
      "Ich wurde zweimal zerstört, aber die Propheten verheißen mir eine glorreiche Zukunft."
    ],
    s: "1. Mose 14:18; 2. Samuel 5:6-9; Psalm 122" },
  { n: "Der Tempel Salomos", k: "thema", lvl: 3, r: "Das Haus des Herrn",
    h: [
      "An mir wurde sieben Jahre gebaut, mit Zedernholz und Blattgold.",
      "In meinem innersten Raum, dem Allerheiligsten, standen zwei riesige Cherubim.",
      "Bei meiner Einweihung kam eine Wolke, und die Herrlichkeit des Herrn füllte mich.",
      "Bei der Einweihung opferte Salomo 22.000 Rinder und 120.000 Schafe."
    ],
    s: "1. Könige 6; 8" },
  { n: "Zion", k: "thema", lvl: 3, r: "Der heilige Berg",
    h: [
      "Ich war ursprünglich nur eine Festung in Jerusalem, die David eroberte.",
      "Mit der Zeit wurde mein Name zum Ausdruck für die ganze Stadt und für Gottes Volk.",
      "Die Propheten sagten: Aus Zion geht das Gesetz hervor, und Völker strömen dorthin.",
      "In Liedern und Gebeten wurde ich zum Sinnbild der Heimat aller Glaubenden."
    ],
    s: "2. Samuel 5:6-9; Jesaja 2:2-3" },
  { n: "Das Babylonische Exil", k: "thema", lvl: 3, r: "70 Jahre in der Fremde",
    h: [
      "Ich dauerte 70 Jahre, wie Jeremia vorhergesagt hatte.",
      "An den Flüssen von Babylon saßen wir und weinten, wenn wir an Zion dachten.",
      "Daniel und seine Freunde wurden in meiner Zeit in die Fremde verschleppt.",
      "Ich endete durch einen Erlaß des Perserkönigs Kores."
    ],
    s: "2. Könige 24-25; Jeremia 25:11-12; Psalm 137" },
  { n: "Die Rückkehr aus dem Exil", k: "thema", lvl: 3, r: "Heimkehr nach Jerusalem",
    h: [
      "Ich begann mit einem Erlass des Perserkönigs Kores im ersten Jahr seiner Herrschaft.",
      "Rund 42.000 Menschen zogen unter Serubbabel zurück nach Jerusalem.",
      "Bei der Grundsteinlegung des Tempels weinten die Alten und jubelten die Jungen, alles durcheinander.",
      "Ich schloss mit der Mauer unter Nehemia und der Erneuerung des Bundes unter Esra."
    ],
    s: "Esra 1; 3; 6" },
  { n: "Die Psalmen", k: "thema", lvl: 3, r: "Das Liederbuch Israels",
    h: [
      "Wir sind 150 Lieder und Gebete, das Gebetbuch Israels.",
      "Viele von uns stammen von David, der Harfe spielte.",
      "Der bekannteste von uns beginnt: Der Herr ist mein Hirte.",
      "Jesus selbst zitierte uns, sogar am Kreuz."
    ],
    s: "Psalm 23; 22:17" },
  { n: "Die messianischen Verheißungen", k: "thema", lvl: 3, r: "Die Verheißung des Erlösers",
    h: [
      "Ich begann schon im Garten Eden: Der Same der Frau soll die Schlange zertreten.",
      "Ein Stern wird aus Jakob aufgehen, sagte Bileam.",
      "Jesaja sprach von Immanuel und von einem Knecht, durch dessen Wunden wir geheilt werden.",
      "Micha nannte den Ort: Aus Bethlehem kommt mir der, der in Israel Herr ist."
    ],
    s: "1. Mose 3:15; 4. Mose 24:17; Jesaja 53; Micha 5:1" },
  { n: "Das Land Kanaan", k: "thema", lvl: 3, r: "Das gelobte Land",
    h: [
      "Ich wurde Abraham verheißen, als er noch fremd durch mich zog.",
      "Man nennt mich das Land, in dem Milch und Honig fließen.",
      "Zwölf Kundschafter trugen aus mir eine riesige Weintraube heim, an einer Stange zwischen zwei Männern.",
      "Meine Grenzen reichen laut Verheißung vom Fluss Ägyptens bis an den Euphrat."
    ],
    s: "1. Mose 12:6-7; 15:18; 4. Mose 13:23" },
  { n: "Der Jordan", k: "thema", lvl: 3, r: "Der Fluss der Wunder",
    h: [
      "Ich bin kein großer Fluss, aber ich spiele die Hauptrolle in mehreren Wundern.",
      "Als die Priester mit der Bundeslade in mich traten, staute sich mein Wasser wie eine Wand.",
      "Elia und Elisa schlugen mich mit ihrem Mantel, und ich teilte mich.",
      "Naaman musste sich siebenmal in mir baden, dann war seine Haut wie die eines jungen Kindes."
    ],
    s: "Josua 3; 2. Könige 2:8, 14; 5:14" },
  { n: "Die Sprüche", k: "thema", lvl: 3, r: "Das Weisheitsbuch Salomos",
    h: [
      "Wir stammen großenteils von Salomo und gehören zur Weisheitsliteratur.",
      "Unsere Grundregel lautet: Die Furcht des Herrn ist der Anfang der Weisheit.",
      "Bei uns lernt man von der Ameise, dass Faulheit töricht ist, und aus Kapitel 31 die tapfere Frau.",
      "Die Weisheit ruft laut auf den Straßen und lädt jeden ein, der hören will."
    ],
    s: "Sprüche 1:1-7; 6:6-8; 31:10-31" },
  { n: "Das Sabbatjahr und das Jubeljahr", k: "thema", lvl: 3, r: "Die Rhythmen der Freiheit",
    h: [
      "Alle sieben Jahre sollte das Land ruhen: niemand säte oder schnitt.",
      "In diesem Jahr erließ man Schulden und ließ hebräische Diener frei.",
      "Nach sieben mal sieben Jahren wurde das 50. Jahr mit der Posaune am Versöhnungstag ausgerufen.",
      "In diesem Jahr kehrte jedes Grundstück zu seiner Familie zurück: Niemand sollte für immer arm bleiben."
    ],
    s: "3. Mose 25" }
];;

if (typeof module !== "undefined") module.exports = cards;
