// ─── ALL QUESTIONS ───────────────────────────────────────────────
const ALL_QUESTIONS = [
// === SECTION 1: Sozialverhalten & Kommunikation ===
{id:"1.1",sec:"Sozialverhalten & Kommunikation",
 q:'Der Hund stammt vom Wolf ab. Hat er noch Eigenschaften eines Wolfes?',
 a:[{t:'Nein, er hat sie durch die Haustierwerdung (Domestikation) abgelegt',c:false},
    {t:'Ja, er besitzt noch Raubtiereigenschaften',c:true},
    {t:'Ja, er ist ein „Rudeltier" geblieben',c:true},
    {t:'Nein, er braucht nur noch wenig Sozialkontakt',c:false},
    {t:'Nein, er akzeptiert fremde Menschen und Hunde grundsätzlich',c:false}]},
{id:"1.2",sec:"Sozialverhalten & Kommunikation",
 q:'Was bedeutet die Abstammung des Hundes vom Wolf für die Haltung durch den Menschen?',
 a:[{t:'Der Hund fügt sich in eine strukturierte Gemeinschaft mit den Menschen ein',c:true},
    {t:'Der Mensch muss sich gegenüber dem Hund immer kämpferisch als die „Nummer 1" in der Gemeinschaft beweisen',c:false},
    {t:'Der Hund muss kontaktarm gehalten werden, um Beißvorfällen vorzubeugen',c:false},
    {t:'Der Hund braucht zu seiner Sicherheit einen festen Platz in der Gemeinschaft von Menschen und anderen Hunden',c:true}]},
{id:"1.3",sec:"Sozialverhalten & Kommunikation",
 q:'Wie ist die Struktur in einem Hunderudel oder in der Gesellschaft des Hundes mit dem Menschen aufgebaut?',
 a:[{t:'Sie ist ohne Struktur',c:false},
    {t:'Sie wechselt nach Bedarf',c:false},
    {t:'Sie hat eine strenge Rangordnung',c:true}]},
{id:"1.4",sec:"Sozialverhalten & Kommunikation",
 q:'Was kennzeichnet das ranghöchste Tier einer Gruppe?',
 a:[{t:'Es beeinflusst das Verhalten der anderen Hunde des Rudels',c:true},
    {t:'Es ist um seinen Rang besorgt und deshalb immer aggressiv',c:false},
    {t:'Es ist selbstsicher und zeigt selten aggressive Verhaltensweisen',c:true},
    {t:'Es geht demonstrativ aufrecht und steuert Ziele direkt an',c:true},
    {t:'Es geht mit eingezogener Rute und weicht anderen Tieren aus',c:false}]},
{id:"1.5",sec:"Sozialverhalten & Kommunikation",
 q:'Welchen Platz sollte der Hund in der Gemeinschaft Mensch – Hund haben?',
 a:[{t:'Hunde wollen gleichberechtigte Partner des Menschen sein',c:false},
    {t:'Hunde brauchen eine feste Rangordnung in der Familie',c:true},
    {t:'Die meisten Hunde fühlen sich in einer niederen Rangordnung wohl, da es für sie in der Regel weniger belastend ist',c:true},
    {t:'Die Rangordnung muss regelmäßig durch Gehorsamsübungen gefestigt werden, sie belasten den Hund nicht',c:true}]},
{id:"1.6",sec:"Sozialverhalten & Kommunikation",
 q:'Wie stellt man zwischen Mensch und Hund die Rangordnung klar?',
 a:[{t:'Man geht regelmäßig zum Üben auf den Hundeplatz',c:false},
    {t:'Man bestraft seinen Hund für jedes aggressive Verhalten',c:false},
    {t:'Man maßregelt sofort jedes unerwünschte Verhalten',c:true},
    {t:'Man bestimmt in der Regel die meisten gemeinsamen Aktivitäten',c:true},
    {t:'Man ignoriert aufdringliches Verhalten des Hundes weitgehend',c:true}]},
{id:"1.7",sec:"Sozialverhalten & Kommunikation",
 q:'Woran erkennt man, dass ein Hund sich eine dominante Stellung herausnimmt?',
 a:[{t:'Der Hund bleibt immer an der Seite seines Herren',c:false},
    {t:'Der Hund fordert energisch Leckerli',c:false},
    {t:'Der Hund sucht sich selbst Plätze in der Wohnung und räumt sie nicht nach einer Aufforderung',c:true},
    {t:'Der Hund beachtet häufig die Kommandos seines Herren nicht',c:true}]},
{id:"1.8",sec:"Sozialverhalten & Kommunikation",
 q:'Was kann aggressives Verhalten von Hunden fördern?',
 a:[{t:'Eine ungeklärte Stellung im „Rudel" oder in der Beziehung zu Menschen',c:true},
    {t:'Verteidigung von Futter, Territorium oder anderen Dingen',c:true},
    {t:'Regelmäßige Fütterung mit rohem Fleisch',c:false},
    {t:'Schlechte Aufzucht- und Haltungsbedingungen',c:true}]},
{id:"1.9",sec:"Sozialverhalten & Kommunikation",
 q:'Unerwünschtes aggressives Verhalten von Hunden kann ...',
 a:[{t:'Durch falsche Erziehung verstärkt werden',c:true},
    {t:'Durch gezielte Ausbildung völlig unterdrückt werden',c:false},
    {t:'Durch Zuchtselektion verstärkt werden',c:true}]},
{id:"1.10",sec:"Sozialverhalten & Kommunikation",
 q:'Hunde greifen normalerweise nicht sofort an, sie drohen erst. Woran kann man das erkennen?',
 a:[{t:'Sie hören auf, mit der Rute zu wedeln und klemmen sie ein',c:false},
    {t:'Sie starren den Unbekannten an, fixieren ihn',c:true},
    {t:'Sie heben den Kopf besonders demonstrativ hoch',c:false},
    {t:'Sie heben die Lefzen, blecken die Zähne bei geschlossenem Fang',c:true}]},
{id:"1.11",sec:"Sozialverhalten & Kommunikation",
 q:'Wie hat man das Wedeln des Hundes mit der Rute zu deuten?',
 a:[{t:'Der Hund freut sich über den Kontakt und ist ungefährlich',c:false},
    {t:'Der Hund ist erregt',c:true},
    {t:'Das Wedeln mit der Rute allein sagt noch nichts über die Stimmung eines Hundes aus',c:true}]},
{id:"1.12",sec:"Sozialverhalten & Kommunikation",
 q:'Woran kann man eine aggressive Stimmung des Hundes erkennen?',
 a:[{t:'An der Stellung der Nackenhaare',c:true},
    {t:'An der Haltung oder Bewegung der Rute',c:true},
    {t:'An den Lefzen',c:true}]},
{id:"1.13",sec:"Sozialverhalten & Kommunikation",
 q:'Welche menschlichen Verhaltensweisen könnte ein Hund als Bedrohung empfinden?',
 a:[{t:'Man starrt dem Hund in die Augen',c:true},
    {t:'Man redet auf ihn ein, obwohl man ihn nicht kennt',c:false},
    {t:'Man versucht, den Hund über den Kopf zu streicheln',c:false},
    {t:'Man geht mit einem Stock auf den Hund zu, um zu spielen',c:true}]},
{id:"1.14",sec:"Sozialverhalten & Kommunikation",
 q:'Was bedeutet der Rückzug eines Hundes auf „seinen Platz", in „seine Hütte"?',
 a:[{t:'Der Hund ist krank',c:true},
    {t:'Der Hund möchte nicht gestört werden und sich ausruhen',c:true},
    {t:'Der Hund hat etwas getan wofür er schon einmal gemaßregelt wurde',c:true},
    {t:'Der Hund möchte die Aufmerksamkeit auf sich lenken',c:false}]},
{id:"1.15",sec:"Sozialverhalten & Kommunikation",
 q:'Wenn sich zwei Hunde gegenüberstehen und sich in die Augen starren, was bedeutet das?',
 a:[{t:'Sie wollen herausbekommen, ob sie den Anderen kennen',c:false},
    {t:'Sie bedrohen sich gegenseitig, weil sie sich nicht kennen',c:true},
    {t:'Sie wollen ihren Gegenüber zum Spielen auffordern',c:false}]},
{id:"1.16",sec:"Sozialverhalten & Kommunikation",
 q:'Wie erkennt man, ob ein Hund sich gegenüber einem anderen dominant verhält?',
 a:[{t:'Er bellt ihn an und legt seine Ohren an',c:false},
    {t:'Er legt den Kopf auf den Rücken des Anderen',c:true},
    {t:'Er stellt die Rute auf und richtet die Ohren nach vorn',c:true},
    {t:'Er begibt sich in Seitenlage, streckt den Hals und wedelt mit dem Schwanz',c:false}]},
{id:"1.17",sec:"Angst & Aggression",
 q:'Was sind die Anzeichen von Angst beim Hund?',
 a:[{t:'Er startet einen Angriffsversuch, wenn er bedrängt wird',c:true},
    {t:'Er setzt Harn ab',c:true},
    {t:'Er setzt sich und wedelt mit der Rute',c:false},
    {t:'Er zieht sich mit nach hinten gewandtem Kopf zurück',c:true}]},
{id:"1.18",sec:"Sozialverhalten & Kommunikation",
 q:'Was muss ich über das Spielen mit Hunden wissen?',
 a:[{t:'Junge Hunde dürfen am Tag nur kurze Zeit spielen, sonst kommt es zu Gelenkschäden',c:false},
    {t:'Spielen fördert die körperliche und geistige Entwicklung des Junghundes',c:true},
    {t:'Hunde spielen nur als Welpen',c:false},
    {t:'Das Spielen mit dem Hund untergräbt die Rangordnung',c:false}]},
{id:"1.19",sec:"Sozialverhalten & Kommunikation",
 q:'Woran erkennt man, dass Hunde spielen wollen?',
 a:[{t:'Sie bauen sich vor einem Partner mit ausgestreckten Vorderpfoten und abgesenkten Vorderkörper auf',c:true},
    {t:'Sie ignorieren Kommandos, die sie eigentlich kennen',c:false},
    {t:'Sie tragen Sachen ihres Herrchens weg',c:false}]},
{id:"1.20",sec:"Sozialverhalten & Kommunikation",
 q:'Woran erkennt man spielende Hunde?',
 a:[{t:'Spielende Hunde ignorieren Unterwerfungsgesten',c:false},
    {t:'Spielende Hunde jagen sich abwechselnd gegenseitig',c:true},
    {t:'Beim Spielen tritt einer der Hunde plötzlich die Flucht an und reizt den anderen zur Verfolgung',c:true},
    {t:'Beim Spielen zwingt der Stärkere den Schwächeren immer wieder zur Unterwerfung',c:false}]},
{id:"1.21",sec:"Sozialverhalten & Kommunikation",
 q:'Darf der Hund beim Spielen mit dem Menschen immer „Sieger" sein?',
 a:[{t:'Ja, das hat keinen Einfluss auf das Verhältnis Mensch – Hund',c:false},
    {t:'Ja, das braucht der Hund zur normalen Entwicklung',c:false},
    {t:'Nein, das kann das Verhältnis Mensch – Hund stören',c:true}]},
{id:"1.22",sec:"Sozialverhalten & Kommunikation",
 q:'Sollte man Hunde miteinander spielen lassen?',
 a:[{t:'Ja, ist besonders gut für das Verhalten von Hunden im Welpenalter',c:true},
    {t:'Ja, jeder Zeit',c:false},
    {t:'Nein, Hunde müssen in erster Linie gehorchen lernen',c:false},
    {t:'Ja, aber die Hunde sollten nach Größe und Gewicht zueinander passen',c:true}]},
{id:"1.23",sec:"Sozialverhalten & Kommunikation",
 q:'Wie zeigt ein Hund, dass er Spannungen abbauen will?',
 a:[{t:'Er sieht von seinem Gegenüber weg',c:true},
    {t:'Er starrt ein entferntes Objekt an',c:true},
    {t:'Er legt den Kopf auf den Rücken des anderen Hundes',c:true},
    {t:'Er hebt eine Pfote in Richtung des anderen Hundes – „Pföteln"',c:false}]},
{id:"1.24",sec:"Angst & Aggression",
 q:'Wann können Hündinnen besonders aggressiv sein?',
 a:[{t:'Wenn sie an der Leine geführt werden',c:false},
    {t:'Während der Läufigkeit',c:true},
    {t:'Wenn sie scheinträchtig sind',c:true},
    {t:'Wenn sie hormonell sterilisiert sind',c:false},
    {t:'Wenn sie Welpen haben',c:true}]},
{id:"1.25",sec:"Angst & Aggression",
 q:'Kann aggressives Verhalten eines Hundes hormonell bedingt sein?',
 a:[{t:'Ja',c:true},
    {t:'Nein',c:false}]},
{id:"1.26",sec:"Angst & Aggression",
 q:'Gehen auch von extrem ängstlichen und menschenscheuen Hunden Gefahren aus?',
 a:[{t:'Ja, er könnte aus Angst beißen',c:true},
    {t:'Nein, sie werden sich immer zurückziehen',c:false}]},
{id:"1.27",sec:"Sozialverhalten & Kommunikation",
 q:'Das Hecheln eines Hundes bedeutet:',
 a:[{t:'Er bettelt um Futter',c:false},
    {t:'Er hat Stress',c:true},
    {t:'Ihm ist es heiß, er muss sich abkühlen',c:true}]},
{id:"1.28",sec:"Sozialverhalten & Kommunikation",
 q:'Mit welchen Reaktionen kann ein Hund zeigen, dass er unter „Stress" steht?',
 a:[{t:'Stress haben nur Menschen, Hunde kennen keinen Stress',c:false},
    {t:'Hecheln kann auf Stress hindeuten',c:true},
    {t:'Sich kratzen kann auf Stress hindeuten',c:true},
    {t:'Gähnen kann auf Stress hindeuten',c:true},
    {t:'Häufiges „über die Nase lecken" kann auf Stress hindeuten',c:true}]},

// === SECTION 2: Haltung, Ernährung & Pflege ===
{id:"2.1",sec:"Haltung & Pflege",
 q:'Welche wichtigen Aspekte haben Sie vor der Anschaffung eines Hundes zu bedenken?',
 a:[{t:'Welchen Platz habe ich für das Tier',c:true},
    {t:'Wie viel Zeit habe ich für das Tier',c:true},
    {t:'Welche Hunderasse ist allgemein besonders beliebt',c:false},
    {t:'Welche Vorkenntnisse habe ich von Hunden',c:true},
    {t:'Welche Kosten kann ich für die Haltung aufbringen',c:true}]},
{id:"2.2",sec:"Haltung & Pflege",
 q:'Was sollte man beim Kauf eines Welpen beachten?',
 a:[{t:'Dass man die Herkunft und die Aufzuchtbedingungen kennt',c:true},
    {t:'Dass man ein reinrassiges Tier bekommt',c:false},
    {t:'Dass der Welpe aus einem gesunden Wurf stammt',c:true},
    {t:'Dass der Welpe möglichst früh abgesetzt wird',c:false},
    {t:'Dass der Preis möglichst niedrig ist',c:false}]},
{id:"2.3",sec:"Haltung & Pflege",
 q:'Haben die ersten Lebensmonate Einfluss auf das spätere Verhalten eines Hundes?',
 a:[{t:'Nein, so lange die Welpen bei der Mutter sind, lernen sie nichts',c:false},
    {t:'Ja, gute Aufzuchtbedingungen fördern die „Intelligenz" eines Hundes',c:false},
    {t:'Ja, in der Wurfgruppe werden erste „Verhaltensregeln" gelernt',c:true}]},
{id:"2.4",sec:"Haltung & Pflege",
 q:'Wovon hängt das Bewegungsbedürfnis eines Hundes ab?',
 a:[{t:'Von seiner Rasse',c:true},
    {t:'Von seiner Größe',c:false},
    {t:'Von seinem Alter',c:true},
    {t:'Von seinem Geschlecht',c:false}]},
{id:"2.5",sec:"Haltung & Pflege",
 q:'Braucht ein Hund einen festen Platz in der Wohnung?',
 a:[{t:'Ja, er braucht eine Rückzugsmöglichkeit',c:true},
    {t:'Ja, damit er zur Bestrafung dorthin geschickt werden kann',c:false},
    {t:'Ja, damit er sich dort geborgen und sicher fühlt',c:true}]},
{id:"2.6",sec:"Ernährung & Gesundheit",
 q:'Warum sollte man einen neu angeschafften Hund so bald als möglich bei einem Tierarzt vorstellen?',
 a:[{t:'Damit sich der Hund an den Tierarzt gewöhnt',c:true},
    {t:'Damit der Tierarzt prüfen kann, ob der Hund gesund ist',c:true},
    {t:'Damit der Tierarzt anhand des Impfpasses prüfen kann, ob der Hund ausreichend Impfschutz hat und entwurmt ist',c:true}]},
{id:"2.7",sec:"Ernährung & Gesundheit",
 q:'Was sollte man zur Gesunderhaltung des Hundes tun?',
 a:[{t:'Den ganzen Körper des Hundes täglich genau anschauen und auf Veränderungen oder Parasitenbefall kontrollieren',c:true},
    {t:'Nur das teuerste Futter kaufen',c:false},
    {t:'Darauf achten, dass der Hund nicht zu dick wird',c:true},
    {t:'Den Hund jede Woche einmal mit Flohshampoo waschen',c:false}]},
{id:"2.8",sec:"Ernährung & Gesundheit",
 q:'Können mit dem Hundekot Krankheiten übertragen werden?',
 a:[{t:'Ja',c:true},
    {t:'Nein',c:false}]},
{id:"2.9",sec:"Ernährung & Gesundheit",
 q:'Können Zecken Krankheiten auf den Hund übertragen?',
 a:[{t:'Ja',c:true},
    {t:'Nein',c:false}]},
{id:"2.10",sec:"Ernährung & Gesundheit",
 q:'Wie soll man Zecken beim Hund entfernen?',
 a:[{t:'Die Zecke wird mit Öl bestrichen, sodass sie erstickt und abfällt',c:false},
    {t:'Die Zecke wird mit den Fingern erfasst und ruckartig herausgerissen',c:false},
    {t:'Die Zecke wird mit einer Pinzette oder Zeckenzange vorsichtig entfernt',c:true}]},
{id:"2.11",sec:"Ernährung & Gesundheit",
 q:'Warum sollen Hunde kein rohes Schweinefleisch fressen?',
 a:[{t:'Rohes Schweinefleisch fördert die Aggressivität',c:false},
    {t:'Durch rohes Schweinefleisch können gefährliche Krankheiten übertragen werden',c:true},
    {t:'Rohes Fleisch wird zu hastig gefressen und sie müssen danach erbrechen',c:false}]},
{id:"2.12",sec:"Ernährung & Gesundheit",
 q:'Muss man bei einem erwachsenen Hund regelmäßig Wurmkuren durchführen?',
 a:[{t:'Ja',c:true},
    {t:'Nein',c:false},
    {t:'Bei festgestelltem Wurmbefall',c:true}]},
{id:"2.13",sec:"Ernährung & Gesundheit",
 q:'Wie schützt man einen Hund vor Flöhen?',
 a:[{t:'Durch häufiges Baden',c:false},
    {t:'Durch die Zugabe von Zwiebeln oder Knoblauch im Futter',c:false},
    {t:'Durch speziell präparierte Halsbänder',c:true}]},
{id:"2.14",sec:"Haltung & Pflege",
 q:'Wozu muss ein Hund jederzeit Zugang haben?',
 a:[{t:'Zu Futter',c:false},
    {t:'Zu Wasser',c:true},
    {t:'Zu Knochen',c:false},
    {t:'Zu Spielgeräten',c:false}]},
{id:"2.15",sec:"Ernährung & Gesundheit",
 q:'Muss ein Hund einen Tag in der Woche hungern?',
 a:[{t:'Ja',c:false},
    {t:'Nein',c:true},
    {t:'Ja, in Abhängigkeit vom Körpergewicht',c:false}]},
{id:"2.16",sec:"Ernährung & Gesundheit",
 q:'Wie sollte man einem Hund das Futter geben?',
 a:[{t:'Der Hund muss immer Zugang zu Futter haben, er frisst nicht mehr als nötig',c:false},
    {t:'Der Hund muss sich sein Futter erbetteln oder durch Leistungen verdienen',c:false},
    {t:'Der Hund bekommt an einem Futterplatz in seinem Napf sein Futter',c:true}]},
{id:"2.17",sec:"Ernährung & Gesundheit",
 q:'Worauf weist sehr harter, heller Kot des Hundes hin?',
 a:[{t:'Auf mangelndes Wasserangebot',c:false},
    {t:'Auf die Fütterung mit Trockenfutter',c:false},
    {t:'Auf einen zu hohen Knochenanteil in der Ration',c:true}]},
{id:"2.18",sec:"Ernährung & Gesundheit",
 q:'Womit füttert man einen Hund bedarfs- und artgerecht?',
 a:[{t:'Mit den Essensresten aus dem Haushalt',c:false},
    {t:'Mit fertigem Nass- oder Trockenfutter',c:true},
    {t:'Nur mit Knochen und Fleisch',c:false},
    {t:'Auch mit Obst, Gemüse oder Milchprodukten',c:true}]},
{id:"2.19",sec:"Haltung & Pflege",
 q:'Unter welchen Bedingungen darf man einen Hund im Auto zurücklassen?',
 a:[{t:'Unter allen Bedingungen',c:false},
    {t:'Nur kurze Zeit, wenn es nicht zu warm oder zu kalt ist und das Auto gelüftet wird',c:true},
    {t:'Im Kofferraum, wo er sich frei bewegen kann',c:false}]},
{id:"2.20",sec:"Ernährung & Gesundheit",
 q:'Lässt sich durch die Kastration das aggressive Verhalten von Rüden sicher einschränken?',
 a:[{t:'Ja, aggressives Verhalten wird sicher eingeschränkt',c:false},
    {t:'Nein, aggressives Verhalten wird nicht sicher unterdrückt',c:true},
    {t:'Das „Aufreiten" auf andere Hunde unterbleibt',c:false},
    {t:'Die Einschränkung unerwünschten Verhaltens hängt nicht allein von der Kastration ab',c:false}]},
{id:"2.21",sec:"Ernährung & Gesundheit",
 q:'Kann die Kastration einer Hündin Nachteile bringen?',
 a:[{t:'Ja, Hündinnen werden nach der Kastration aggressiver',c:false},
    {t:'Ja, kastrierte Hündinnen werden schneller dick',c:true},
    {t:'Ja, kastrierte Hündinnen können manchmal den Harnabsatz nicht mehr kontrollieren',c:true},
    {t:'Ja, kastrierte Hündinnen neigen zu Fellveränderungen',c:false}]},
{id:"2.22",sec:"Ernährung & Gesundheit",
 q:'Woran erkennt man, dass eine Hündin läufig ist?',
 a:[{t:'Die Hündin sondert aus der Scheide Blut ab',c:true},
    {t:'Die Hündin setzt häufiger Harn ab',c:true},
    {t:'Die Scham der Hündin ist vergrößert',c:true},
    {t:'Die Milchleiste der Hündin ist auffällig vergrößert',c:false}]},

// === SECTION 3: Gefahrensituationen ===
{id:"3.1",sec:"Gefahrensituationen",
 q:'Zwei plötzlich zusammenkommende Hunde raufen miteinander. Was ist zu tun?',
 a:[{t:'Man soll die Hunde durch lautes Anschreien auseinanderbringen',c:false},
    {t:'Man sollte in einer „Kampfpause" versuchen, die Hunde auseinander zu bringen',c:true},
    {t:'Man sollte sich gar nicht einmischen, beide Hundehalter sollten sich wortlos und zügig entgegengesetzt vom Ort der Rauferei entfernen',c:true},
    {t:'Man sollte den Hund nach der Rauferei bestrafen',c:false}]},
{id:"3.2",sec:"Gefahrensituationen",
 q:'Man lässt seinen Hund frei laufen. Ein anderer Hundebesitzer kommt mit einem angeleinten Hund entgegen. Was ist zu tun?',
 a:[{t:'Man geht davon aus, dass sein Hund friedlich ist und lässt ihn weiter frei laufen',c:false},
    {t:'Man ruft seinen Hund heran und leint ihn auch an',c:true},
    {t:'Man ruft seinen Hund heran und lässt ihn sitzen oder liegen, so dass der andere bequem vorbeigehen kann',c:true}]},
{id:"3.3",sec:"Gefahrensituationen",
 q:'Kann es Probleme geben, wenn sich zwei angeleinte Hunde direkt begegnen?',
 a:[{t:'Nein, die Leine beeinflusst das Verhalten der Hunde nicht',c:false},
    {t:'Ja, an der Leine fühlen sich die Hunde grundsätzlich stärker und wollen das auch gegenüber dem anderen Hund zeigen',c:true},
    {t:'Ja, beim Zusammentreffen laufen die Hunde meist erst umeinander herum, so dass sich die Leinen verwikeln können und es zu Raufereien kommen kann',c:true}]},
{id:"3.4",sec:"Gefahrensituationen",
 q:'Sie haben ihren Hund, da keine anderen Menschen oder Tiere in der Nähe sind, frei laufen lassen. Doch nun kommt er, trotz Rufens, nicht zu Ihnen zurück. Wie verhalten Sie sich?',
 a:[{t:'Sie rufen und gestikulieren weiter',c:false},
    {t:'Sie laufen ihm nach und fangen ihn ein',c:false},
    {t:'Sie drehen sich um und entfernen sich in entgegengesetzter Richtung',c:true},
    {t:'Der Hund, der Ihnen nun nachgelaufen kommt, wird bestraft',c:false}]},
{id:"3.5",sec:"Gefahrensituationen",
 q:'Ein großer, fremder, nicht angeleinter Hund kommt auf Ihren kleinen Hund zugelaufen. Was würden Sie tun?',
 a:[{t:'Sie gehen mit ihrem kleinen Hund weiter ihren Weg',c:false},
    {t:'Sie versuchen, den großen Hund zu vertreiben',c:true},
    {t:'Sie versuchen dem Hund auszuweichen, wechseln die Richtung und vermeiden Blickkontakt der Hunde untereinander',c:true},
    {t:'Sie nehmen ihren kleinen Hund auf den Arm und bringen ihn aus der Gefahrenzone',c:true}]},
{id:"3.6",sec:"Gefahrensituationen",
 q:'Ein fremder Hund steht Ihnen plötzlich knurrend gegenüber. Wie verhalten Sie sich?',
 a:[{t:'Sie drehen sich um und rennen weg',c:false},
    {t:'Sie stampfen mit dem Fuß und rufen ein Kommando, das Ihnen gerade einfällt',c:false},
    {t:'Sie sehen den Hund scharf in die Augen',c:false},
    {t:'Sie drehen den Kopf zur Seite und sehen über den Hund hinweg, um den Hund abzulenken und zu beruhigen',c:true},
    {t:'Sie drohen dem Hund mit lauter Stimme und fuchteln mit den Armen',c:false}]},
{id:"3.7",sec:"Gefahrensituationen",
 q:'Wie gewöhnt man am besten einen Hund an das Zusammensein mit Kindern?',
 a:[{t:'Man zeigt dem Hund Kinder von weitem, damit er sie kennenlernt',c:false},
    {t:'Es reicht aus, wenn man den Hund an ein Kind gewöhnt, andere Kinder werden dann auch akzeptiert',c:false},
    {t:'Schon im Welpenalter soll der Hund positiven Kontakt zu Kindern aller Altersgruppen haben',c:true},
    {t:'Man sollte Hunde als Welpen von Kindern fernhalten, um negativen Erfahrungen vorzubeugen',c:false}]},
{id:"3.8",sec:"Gefahrensituationen",
 q:'Wie sollte man einen Hund vom Fahrrad aus führen?',
 a:[{t:'Ein Hund muss immer frei neben dem Fahrrad laufen',c:false},
    {t:'Ein Hund muss angeleint hinter dem Fahrrad laufen',c:false},
    {t:'Ein Hund wird angeleint an der dem Verkehr abgewandten Seite des Rades geführt',c:true},
    {t:'Beim Führen des Hundes vom Fahrrad aus muss man immer die Leine in der Hand behalten',c:false},
    {t:'Der Hund kann an einer entsprechenden Vorrichtung im Bereich des Hinterrades angeleint werden',c:true}]},
{id:"3.9",sec:"Gefahrensituationen",
 q:'In bestimmten Situationen müssen Hunde mit Maulkorb geführt werden. Hat das einen negativen Einfluss auf das Tier?',
 a:[{t:'Ja, ängstliche Hunde werden noch ängstlicher',c:false},
    {t:'Nein, wenn man ihn langsam und rechtzeitig daran gewöhnt',c:true},
    {t:'Ja, aggressive Hunde werden noch aggressiver, weil sie sich bedroht fühlen',c:false}]},
{id:"3.10",sec:"Gefahrensituationen",
 q:'Beim Hundespaziergang kommen Sie an einem Kinderspielplatz vorbei. Was machen Sie?',
 a:[{t:'Da der Hund Kinder mag, sehe ich zu, dass er einen Spielgefährten unter den Kindern findet',c:false},
    {t:'In der Nähe eines Kinderspielplatzes leine ich meinen Hund grundsätzlich an',c:true},
    {t:'Da ich einen kleinen Hund habe, brauche ich ihn nicht anzuleinen',c:false}]},
{id:"3.11",sec:"Gefahrensituationen",
 q:'Wann lege ich meinen Hund vorsorglich an die Leine?',
 a:[{t:'In den Fußgängerzonen der Innenstadt und an stark befahrenen Straßen',c:true},
    {t:'In Treppenhäusern von Mehrfamilienhäusern',c:true},
    {t:'In Geschäften und Restaurants',c:true},
    {t:'An Hundewiesen, auch wenn noch kein Hund anwesend ist',c:false}]},
{id:"3.12",sec:"Gefahrensituationen",
 q:'Wie soll ein Hund im Auto mitfahren?',
 a:[{t:'Er soll nicht auf dem Vordersitz sitzen',c:false},
    {t:'Er muss durch einen Gurt gesichert oder durch ein Netz vom Fahrer ferngehalten werden',c:true},
    {t:'Er soll in einer passenden Transportbox untergebracht werden',c:true},
    {t:'Er darf nur im Kofferraum transportiert werden',c:false}]},
{id:"3.13",sec:"Gefahrensituationen",
 q:'Was sollte man beim Ausführen einer läufigen Hündin beachten?',
 a:[{t:'Man sollte sich nicht in Gegenden begeben, wo viele Hunde ausgeführt werden',c:false},
    {t:'Man sollte sich mit einem Stock oder etwas Ähnlichem ausrüsten, um Rüden fernzuhalten',c:false},
    {t:'Man sollte die Hündin immer an der Leine ausführen',c:true},
    {t:'Man sollte beachten, dass läufige Hündinnen gegenüber anderen Hündinnen aggressiv reagieren können',c:true}]},

// === SECTION 4: Erziehung & Ausbildung ===
{id:"4.1",sec:"Lerntheorie & Erziehung",
 q:'Wodurch baut man sich ein gutes Verhältnis zwischen Mensch und Hund auf?',
 a:[{t:'Durch häufigen Kontakt und gemeinsame Unternehmungen',c:true},
    {t:'Durch Geduld beim Erziehen, Lob und Konsequenz',c:true},
    {t:'Durch Härte bei der Erziehung',c:false}]},
{id:"4.2",sec:"Lerntheorie & Erziehung",
 q:'Das regelmäßige Anfassen und Streicheln des Hundes ist ...',
 a:[{t:'Bei der Ausbildung des Hundes schädlich, da es diesen nur verweichlicht',c:false},
    {t:'Wichtig für die Sozialisierung',c:true},
    {t:'Überflüssig, weil es seine Stellung aufwertet',c:false}]},
{id:"4.3",sec:"Lerntheorie & Erziehung",
 q:'Wie lange kann man Hunde erziehen und ausbilden?',
 a:[{t:'Die Lernfähigkeit des Hundes nimmt ab dem 5. Lebensjahr stetig ab',c:false},
    {t:'Ein Hund kann generell sein Leben lang lernen',c:true}]},
{id:"4.4",sec:"Lerntheorie & Erziehung",
 q:'Wie kann man einem Hund im Moment unerwünschtes Verhalten abgewöhnen?',
 a:[{t:'Leinenruck',c:true},
    {t:'Griff über den Fang',c:true},
    {t:'Ignorieren des Hundes',c:true},
    {t:'Schlagen mit einem Gegenstand oder der Leine',c:false},
    {t:'Abbrechen des Kontaktes',c:true}]},
{id:"4.5",sec:"Lerntheorie & Erziehung",
 q:'Können harte oder Schmerz auslösende Zurechthweisungen den Lernprozess eines Hundes negativ beeinflussen?',
 a:[{t:'Nein, auch bei Rangkämpfen im Rudel müssen Hunde schmerzhafte Erfahrungen machen',c:false},
    {t:'Ja, der dadurch ausgelöste Stress kann das Lernen blockieren',c:true},
    {t:'Ja, der Hund könnte jede Lernsituation an sich mit Schmerzen oder Angst verbinden',c:true},
    {t:'Nein, der Hund lernt schneller, sich unterzuordnen',c:false},
    {t:'Ja, das Vertrauen des Hundes zu seinem Halter kann beeinträchtigt werden',c:true},
    {t:'Ja, übermäßige Zurechthweisungen können aggressives Verhalten gegenüber dem Halter auslösen',c:false}]},
{id:"4.6",sec:"Lerntheorie & Erziehung",
 q:'Zu welchem Zeitpunkt sollte ein Hund für ein Fehlverhalten bestraft werden?',
 a:[{t:'Der Zeitpunkt spielt keine Rolle',c:false},
    {t:'Eine Zurechtweisung ist nur sofort sinnvoll',c:true},
    {t:'Die Zurechtweisung kann zeitunabhängig am „Tatort" erfolgen',c:false}]},
{id:"4.7",sec:"Lerntheorie & Erziehung",
 q:'Gibt es eine „artgerechte Strafe" für einen Hund?',
 a:[{t:'Ja, das Zufügen von körperlichen Schmerzen, ähnlich wie bei Rangkämpfen',c:false},
    {t:'Ja, lautes Wiederholen von Kommandos und leichte Schläge mit einem Gegenstand',c:false},
    {t:'Ja, durch Ignorieren, wenn es in der Situation möglich ist',c:true},
    {t:'Nein, als Mensch kann man einen Hund nicht „artgerecht" bestrafen',c:false}]},
{id:"4.8",sec:"Lerntheorie & Erziehung",
 q:'Wie kann man einen Hund artgerecht disziplinieren?',
 a:[{t:'Mit einem Griff ins Nackenfell und Abschütteln',c:false},
    {t:'Mit einem Griff in den Nacken und Drücken nach unten',c:true},
    {t:'Mit einem Griff von oben über die Schnauze',c:true}]},
{id:"4.9",sec:"Lerntheorie & Erziehung",
 q:'Wie kann man einen Hund für gutes Verhalten und Lernen loben?',
 a:[{t:'Mit intensiver Kontaktaufnahme, z. B. Streicheln',c:true},
    {t:'Durch Ansprechen mit einer hohen, freundlichen Stimme',c:true},
    {t:'Mit Spielen',c:true},
    {t:'Durch zusätzliche Futterhappen/Leckerli',c:true}]},
{id:"4.10",sec:"Lerntheorie & Erziehung",
 q:'Wann sollte ein Hund für erfolgreiches Lernen oder eine erwünschte Verhaltensweise belohnt werden?',
 a:[{t:'Zeitpunkt spielt keine Rolle',c:false},
    {t:'Nach ca. 5 Minuten',c:false},
    {t:'Sofort',c:true}]},
{id:"4.11",sec:"Lerntheorie & Erziehung",
 q:'Warum muss ein Hund lernen, nicht an Menschen hoch zu springen?',
 a:[{t:'Es ist eine Frage der Rücksichtnahme gegenüber anderen Personen',c:true},
    {t:'Die Person kann sich erschrecken oder angegriffen fühlen',c:true},
    {t:'Der Hund soll andere Personen nicht so „freundlich begrüßen"',c:false}]},
{id:"4.12",sec:"Lerntheorie & Erziehung",
 q:'Warum springen Hunde in bestimmten Situationen Menschen an?',
 a:[{t:'Wenn ein Hund an einem Menschen hochspringt, handelt es sich immer um eine Spielaufforderung',c:false},
    {t:'Es ist ein instinktives Verhalten, das vom Futterbetteln der Junghunde herrührt und ein Begrüßungsverhalten, was durch mangelnde Erziehung erhalten bleibt',c:true},
    {t:'Wenn ein Hund an einem Menschen hochspringt, will er ihn anbetteln',c:false},
    {t:'Es ist ein Verhalten, das man Hunden nicht abgewöhnen kann',c:false}]},
{id:"4.13",sec:"Lerntheorie & Erziehung",
 q:'Wie verhindert man, dass der Hund an anderen Menschen hochspringt?',
 a:[{t:'Man ruft jedes mal „Pfui", wenn er an anderen Menschen hochspringt',c:false},
    {t:'Man leint den Hund sicherheitshalber bei Begegnungen mit anderen Menschen an',c:true},
    {t:'Man lässt den Hund rechtzeitig sitzen oder liegen und belohnt ihn für seine Folgsamkeit',c:true},
    {t:'Man übt mit Hilfe eines anderen Hundebesitzers, dem Hund richtiges Verhalten beizubringen (z. B. durch Wegdrehen beim Anspringen)',c:true}]},
{id:"4.14",sec:"Lerntheorie & Erziehung",
 q:'Welche Erfahrungen eines Welpen fördern das Eingewöhnen in das menschliche Umfeld?',
 a:[{t:'Welpen sollten in einem relativ abgeschlossenen Bereich gehalten werden, damit man sie nicht überfordert',c:false},
    {t:'Welpen sollten mit vielen Menschen positive Kontakte bekommen',c:true},
    {t:'Welpen sollten durch Zwingerhaltung das Alleinsein lernen',c:false},
    {t:'Welpen sollten schon frühzeitig an Öffentlichkeit, Verkehr und Verkehrsmittel gewöhnt werden',c:true}]},
{id:"4.15",sec:"Lerntheorie & Erziehung",
 q:'Wodurch können sich Hunde zu Problemhunden entwickeln?',
 a:[{t:'„Problemhunde" werden geboren',c:false},
    {t:'Sie entwickeln sich durch isolierte Haltung ohne Sozialkontakte',c:true},
    {t:'Sie entwickeln sich durch Inkonsequenz in der Erziehung',c:true},
    {t:'Sie entwickeln sich durch die Kettenhaltung',c:true}]},
{id:"4.16",sec:"Lerntheorie & Erziehung",
 q:'Warum zerstören Hunde Gegenstände und Einrichtung, wenn sie allein gelassen werden?',
 a:[{t:'Der Hund hat nicht genügend zu fressen bekommen',c:false},
    {t:'Der Hund langweilt sich und fordert Aufmerksamkeit',c:true},
    {t:'Der Hund fühlt sich verlassen und reagiert seine Angst ab',c:true}]},
{id:"4.17",sec:"Lerntheorie & Erziehung",
 q:'Wie lernt ein Hund das Alleinbleiben im Zwinger oder zu Hause?',
 a:[{t:'Der Hund muss es nicht lernen, er kann es ohne Probleme',c:false},
    {t:'Der Hund wird schrittweise an diese Situation gewöhnt',c:true},
    {t:'Ein Welpe darf in den ersten sechs Monaten niemals allein gelassen werden',c:false},
    {t:'Schon ein Welpe kann das Alleinsein langsam erlernen',c:true}]},
{id:"4.18",sec:"Lerntheorie & Erziehung",
 q:'Dürfen elektrische Reizgeräte in der Hundeerziehung angewandt werden?',
 a:[{t:'Ja, es ist ein Mittel für den Hundehalter, den Hund zum Gehorsam zu erziehen',c:false},
    {t:'Nein, nach dem Tierschutzgesetz ist die direkte Anwendung von elektrischem Strom an Tieren verboten',c:true}]},
{id:"4.19",sec:"Lerntheorie & Erziehung",
 q:'Wie kann ein ängstlicher Hund beruhigt werden?',
 a:[{t:'Man redet beruhigend auf ihn ein',c:true},
    {t:'Man nimmt Körperkontakt auf',c:true},
    {t:'Man gibt ein eindringliches Kommando',c:false}]},
{id:"4.20",sec:"Lerntheorie & Erziehung",
 q:'Wie sollten Kommandos in der Hundeausbildung sein?',
 a:[{t:'Kommandos sollten in kurzen Sätzen erfolgen',c:false},
    {t:'Kommandos sollten möglichst einsilbige Wörter sein',c:true},
    {t:'Kommandos sollten immer mit der gleichen Übung verbunden werden',c:true},
    {t:'Kommandos können auch stumme Gesten sein',c:true}]},
{id:"4.21",sec:"Lerntheorie & Erziehung",
 q:'Womit kann man einen Hund „artgerecht" beschäftigen?',
 a:[{t:'Füttern und „Gassi gehen" sind ausreichend, ein Hund muss nicht besonders beschäftigt werden',c:false},
    {t:'Apportspiele',c:true},
    {t:'Suchspiele',c:true},
    {t:'Lauftraining neben dem fahrenden Auto',c:false},
    {t:'Laufen neben dem Fahrrad',c:true}]},

// === SECTION 5: Recht ===
{id:"5.1",sec:"Hund & Recht",
 q:'Wo sind spezielle Fragen der Hundehaltung geregelt?',
 a:[{t:'Tierschutzgesetz',c:false},
    {t:'Tierschutz-Hundeverordnung',c:true},
    {t:'Gesetz zur Vorsorge gegen die von Hunden ausgehenden Gefahren',c:true}]},
{id:"5.2",sec:"Hund & Recht",
 q:'Gibt es gesetzliche Vorschriften für die Zwingerhaltung von Hunden?',
 a:[{t:'Ja, in den Vorschriften der Zuchtverbände',c:false},
    {t:'Ja, in der Tierschutz-Hundeverordnung',c:true},
    {t:'Nein, sie bleibt dem Halter überlassen',c:false}]},
{id:"5.3",sec:"Hund & Recht",
 q:'Welche der folgenden Angaben sind Inhalt der Tierschutz-Hundeverordnung?',
 a:[{t:'Bei der Haltung eines Hundes im Freien muss eine Schutzhütte vorhanden sein',c:true},
    {t:'Hunde, die im Freien gehalten werden, brauchen keinen zusätzlichen Personenkontakt',c:false},
    {t:'Für ausreichende Frischluft und Lufttemperaturen zu sorgen, wenn der Hund ohne Aufsicht im Auto bleibt',c:false},
    {t:'Hunde, die in der Wohnung gehalten werden, brauchen keinen Sozialkontakt',c:false},
    {t:'Dem Hund ist im Aufenthaltsbereich jederzeit Wasser und artgemäßes Futter in ausreichender Menge zur Verfügung zu stellen',c:true}]},
{id:"5.4",sec:"Hund & Recht",
 q:'Fügt jemand einem Hund vorsätzlich aus Rohheit erhebliche Schmerzen oder Leiden zu, handelt es sich um eine ...',
 a:[{t:'Straftat',c:true},
    {t:'Ordnungswidrigkeit',c:false},
    {t:'Zulässige Erziehungsmaßnahme',c:false}]},
{id:"5.5",sec:"Hund & Recht",
 q:'Welche Versicherungen muss ein Halter eines gefährlichen Hundes haben?',
 a:[{t:'Hausratversicherung',c:false},
    {t:'Rechtsschutzversicherung',c:false},
    {t:'Haftpflichtversicherung',c:true}]},
{id:"5.6",sec:"Hund & Recht",
 q:'Ist eine Tierhalterhaftpflichtversicherung notwendig?',
 a:[{t:'Ja, jeder Hund kann Unfälle verursachen und dabei können erhebliche Kosten entstehen',c:true},
    {t:'Ja, als Halter eines gefährlichen oder nach dem 1. März 2009 geborenen Hundes bin ich verpflichtet, eine Haftpflichtversicherung zu haben',c:true},
    {t:'Nein, eine Haftpflichtversicherung ist überflüssig; daran verdienen nur die Versicherungen',c:false},
    {t:'Nein, sie lohnt sich nicht, die Versicherung zahlt sowieso nicht, wenn der Hund nicht an der Leine gewesen ist',c:false}]},
{id:"5.7",sec:"Hund & Recht",
 q:'Darf ich einen Staffordshire-Bullterrier nach Deutschland einführen?',
 a:[{t:'Die Einfuhr ist zulässig',c:false},
    {t:'Die Einfuhr ist unzulässig',c:true},
    {t:'Die Einfuhr kann beantragt werden',c:false}]},
{id:"5.8",sec:"Hund & Recht",
 q:'Auf welche Hunde bezieht sich das Gesetz zur Vorsorge gegen die von Hunden ausgehenden Gefahren?',
 a:[{t:'Auf durch Beißvorfälle bekannte Hunde',c:true},
    {t:'Auf Hunde über 20 kg Körpergewicht',c:false},
    {t:'Auf Hunde über 40 cm Stockmaß (Schulterhöhe)',c:false},
    {t:'Auf vier bestimmte Rassen und deren Kreuzungen',c:true}]},
{id:"5.9",sec:"Hund & Recht",
 q:'Welche besonderen neuen Regelungen gelten für alle Hunde, die nach dem 1. März 2009 geboren wurden?',
 a:[{t:'Sie müssen einen Wesenstest machen',c:false},
    {t:'Sie müssen zur Hundesteuer angemeldet werden',c:false},
    {t:'Sie müssen durch einen Transponder (Chip) gekennzeichnet sein',c:true}]},
{id:"5.10",sec:"Hund & Recht",
 q:'Warum sollen Hunde mit einem Mikrochip gekennzeichnet sein?',
 a:[{t:'Es ist eine Vorschrift für alle nach dem 1. März 2009 geborenen Hunde',c:true},
    {t:'Die Daten des Mikrochips werden im europäischen Heimtierpass eingetragen und ermöglichen so die Mitnahme des Tieres auf Reisen ins Ausland',c:true},
    {t:'Sie sichern das Auffinden der Halter bei entlaufenen Tieren',c:true}]},
{id:"5.11",sec:"Hund & Recht",
 q:'Wo habe ich einen gefährlichen oder nach dem 1. März 2009 geborenen Hund anzumelden?',
 a:[{t:'Beim Finanzamt',c:false},
    {t:'Beim Landkreis',c:false},
    {t:'Bei der Einheitsgemeinde, Verwaltungsgemeinschaft bzw. Verbandsgemeinde',c:true},
    {t:'Bei „Tasso", damit der Hund nach dem Entlaufen zum Hundehalter zurückgegeben werden kann',c:false}]},
{id:"5.12",sec:"Hund & Recht",
 q:'Wozu dürfen Hunde nicht ausgebildet werden?',
 a:[{t:'Zum Hüten von Tieren',c:false},
    {t:'Zur Fährtensuche',c:false},
    {t:'Zum Hundekampf',c:true},
    {t:'Zum Hetzen von Wild',c:true},
    {t:'Zur Jagd auf verwilderte Katzen',c:true},
    {t:'Zum Aufsuchen von angeschossenem Wild',c:false}]},
{id:"5.13",sec:"Hund & Recht",
 q:'Ihr Hund war nicht angeleint und hat eine fremde Person angegriffen und gebissen. Müssen Sie mit strafrechtlichen Konsequenzen rechnen?',
 a:[{t:'Nein, ich habe den Hund ja zurückgerufen',c:false},
    {t:'Nein, der Passant hat sich falsch verhalten',c:false},
    {t:'Ja, ich muss mit einem Verfahren wegen fahrlässiger Körperverletzung rechnen',c:true}]},
{id:"5.14",sec:"Hund & Recht",
 q:'Wer darf einen gefährlichen Hund in der Öffentlichkeit führen?',
 a:[{t:'Jeder darf einen gefährlichen Hund führen',c:false},
    {t:'Nur sachkundige Personen dürfen einen gefährlichen Hund führen',c:true},
    {t:'Von Sachkundigen beauftragte Personen dürfen gefährliche Hunde führen',c:false}]},
{id:"5.15",sec:"Hund & Recht",
 q:'Welche Maßnahmen fordern die zuständigen Behörden bei Verstößen gegen Gesetze und Verordnungen beim Umgang mit Hunden ein?',
 a:[{t:'Das Ablegen des Wesenstests bei gefährlichen Hunden',c:true},
    {t:'Das Ablegen des Sachkundenachweises bei bestimmten Hundehaltern',c:true},
    {t:'Die Verpflichtung, mit dem Hund eine Hundeschule zu besuchen',c:false},
    {t:'Die Anordnung der Sicherstellung eines gefährlichen Hundes',c:false}]},
{id:"5.16",sec:"Hund & Recht",
 q:'Wer ist für die Beseitigung von Hundekot zuständig?',
 a:[{t:'Der Eigentümer des Grundstückes, vor dem der Haufen liegt',c:false},
    {t:'Die Straßenreinigung',c:false},
    {t:'Der jeweilige Hundehalter',c:true}]},
{id:"5.17",sec:"Hund & Recht",
 q:'Darf man in Deutschland Hunde an der Kette halten?',
 a:[{t:'Ja, es gibt keine besonderen Regelungen',c:false},
    {t:'Ja, aber die Kette muss mindestens einen Meter lang sein',c:false},
    {t:'Nein, aber an eine spezielle Laufleineneinrichtung dürfen Hunde angebunden gehalten werden',c:true}]}
];

// ─── APP STATE ───────────────────────────────────────────────────
let examQuestions = [];   // shuffled subset of 35
let userAnswers = [];     // array of Set<number> per question
let currentIdx = 0;
let timerSeconds = 3600;
let timerHandle = null;

// ─── UTILS ───────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function selectQuestions() {
  // Proportional sampling from each section
  const bySection = {};
  ALL_QUESTIONS.forEach(q => {
    if (!bySection[q.sec]) bySection[q.sec] = [];
    bySection[q.sec].push(q);
  });
  const total = ALL_QUESTIONS.length;
  let selected = [];
  let remaining = 35;
  const sections = Object.keys(bySection);
  sections.forEach((sec, i) => {
    const pool = shuffle(bySection[sec]);
    const count = i === sections.length - 1
      ? remaining
      : Math.round(pool.length / total * 35);
    const take = Math.min(count, pool.length, remaining);
    selected = selected.concat(pool.slice(0, take));
    remaining -= take;
  });
  // Shuffle selected and shuffle each question's answers
  return shuffle(selected).map(q => ({
    ...q,
    a: shuffle(q.a.map((ans, origIdx) => ({ ...ans, origIdx })))
  }));
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

// ─── EXAM START ──────────────────────────────────────────────────
function startExam() {
  examQuestions = selectQuestions();
  userAnswers = examQuestions.map(() => new Set());
  currentIdx = 0;
  timerSeconds = 3600;

  if (timerHandle) clearInterval(timerHandle);
  timerHandle = setInterval(() => {
    timerSeconds--;
    updateTimer();
    if (timerSeconds <= 0) {
      clearInterval(timerHandle);
      submitExam();
    }
  }, 1000);

  showScreen('screen-quiz');
  renderQuestion();
  renderOverview();
}

// ─── TIMER ───────────────────────────────────────────────────────
function updateTimer() {
  const el = document.getElementById('timer');
  el.textContent = formatTime(timerSeconds);
  el.className = 'timer' + (timerSeconds < 300 ? ' urgent' : '');
}

// ─── QUESTION RENDER ─────────────────────────────────────────────
function renderQuestion() {
  const q = examQuestions[currentIdx];
  const sel = userAnswers[currentIdx];
  const n = examQuestions.length;

  document.getElementById('prog-text').textContent = `Frage ${currentIdx + 1} / ${n}`;
  document.getElementById('prog-bar').style.width = `${((currentIdx + 1) / n) * 100}%`;

  const card = document.getElementById('question-card');
  card.innerHTML = `
    <div class="question-section-label">${q.sec} · Frage ${q.id}</div>
    <div class="question-text">${q.q}</div>
    <div class="hint-tag">Mehrere Antworten können richtig sein</div>
    <div class="answers" id="answers-list">
      ${q.a.map((ans, i) => `
        <label class="answer-opt${sel.has(i) ? ' selected' : ''}">
          <input type="checkbox" ${sel.has(i) ? 'checked' : ''} onchange="toggleAnswer(${i})">
          <span class="answer-text">${ans.t}</span>
        </label>
      `).join('')}
    </div>
  `;

  document.getElementById('btn-prev').disabled = currentIdx === 0;
  document.getElementById('btn-next').style.display = currentIdx < n - 1 ? '' : 'none';
  document.getElementById('btn-submit').style.display = currentIdx === n - 1 ? '' : 'none';

  renderOverview();
}

function toggleAnswer(i) {
  const sel = userAnswers[currentIdx];
  if (sel.has(i)) sel.delete(i);
  else sel.add(i);

  // Update styling without full re-render
  const opts = document.querySelectorAll('.answer-opt');
  opts.forEach((el, idx) => {
    el.classList.toggle('selected', sel.has(idx));
  });
  renderOverview();
}

function navigate(dir) {
  currentIdx += dir;
  renderQuestion();
  window.scrollTo(0, 0);
}

// ─── OVERVIEW DOTS ───────────────────────────────────────────────
function renderOverview() {
  const container = document.getElementById('q-overview');
  container.innerHTML = examQuestions.map((_, i) => {
    let cls = 'q-dot';
    if (i === currentIdx) cls += ' current';
    else if (userAnswers[i].size > 0) cls += ' answered';
    return `<div class="${cls}" onclick="jumpTo(${i})">${i + 1}</div>`;
  }).join('');
}

function jumpTo(i) {
  currentIdx = i;
  renderQuestion();
  window.scrollTo(0, 0);
}

// ─── SUBMIT ──────────────────────────────────────────────────────
function confirmSubmit() {
  const unanswered = userAnswers.filter(s => s.size === 0).length;
  const msg = unanswered > 0
    ? `Sie haben noch ${unanswered} Frage(n) nicht beantwortet. Trotzdem abgeben?`
    : 'Prüfung jetzt abgeben?';
  if (confirm(msg)) submitExam();
}

function submitExam() {
  clearInterval(timerHandle);
  examQuestions.forEach((q, i) => {
    if (!learnStats[q.id]) learnStats[q.id] = { c: 0, w: 0 };
    if (isCorrect(i)) learnStats[q.id].c++;
    else learnStats[q.id].w++;
  });
  localStorage.setItem('sachkunde_learn', JSON.stringify(learnStats));
  showScreen('screen-results');
  renderResults();
}

// ─── RESULTS ─────────────────────────────────────────────────────
function isCorrect(qIdx) {
  const q = examQuestions[qIdx];
  const sel = userAnswers[qIdx];
  const correctSet = new Set(q.a.map((a, i) => a.c ? i : -1).filter(i => i !== -1));
  if (correctSet.size !== sel.size) return false;
  for (const i of correctSet) if (!sel.has(i)) return false;
  return true;
}

function renderResults() {
  const total = examQuestions.length;
  let correct = 0;
  const sectionMap = {};

  examQuestions.forEach((q, i) => {
    const ok = isCorrect(i);
    if (ok) correct++;
    if (!sectionMap[q.sec]) sectionMap[q.sec] = { correct: 0, total: 0 };
    sectionMap[q.sec].total++;
    if (ok) sectionMap[q.sec].correct++;
  });

  const pct = Math.round(correct / total * 100);
  const passed = pct >= 80;

  const card = document.getElementById('score-card');
  card.className = `score-card ${passed ? 'pass' : 'fail'}`;
  document.getElementById('score-icon').textContent = passed ? '🎉' : '📚';
  document.getElementById('score-num').textContent = correct;
  document.getElementById('score-denom').textContent = ` / ${total}`;
  document.getElementById('score-pct').textContent = `${pct}% richtig`;
  const badge = document.getElementById('score-badge');
  badge.textContent = passed ? '✓ Bestanden' : '✗ Nicht bestanden';
  badge.className = `badge ${passed ? 'pass' : 'fail'}`;

  // Section stats
  const statsEl = document.getElementById('section-stats');
  statsEl.innerHTML = Object.entries(sectionMap).map(([name, s]) => {
    const p = Math.round(s.correct / s.total * 100);
    return `
      <div class="stat-card">
        <div class="stat-name">${name}</div>
        <div class="stat-bar-wrap"><div class="stat-bar-fill" style="width:${p}%;background:${p>=80?'var(--success)':'var(--error)'}"></div></div>
        <div class="stat-score">${s.correct}/${s.total} (${p}%)</div>
      </div>
    `;
  }).join('');

  // Review list
  const reviewEl = document.getElementById('review-list');
  reviewEl.innerHTML = examQuestions.map((q, i) => {
    const ok = isCorrect(i);
    const sel = userAnswers[i];
    const answersHtml = q.a.map((ans, ai) => {
      const userSelected = sel.has(ai);
      let cls = 'ra-neutral';
      let icon = '○';
      if (ans.c && userSelected) { cls = 'ra-correct'; icon = '✓'; }
      else if (!ans.c && userSelected) { cls = 'ra-wrong'; icon = '✗'; }
      else if (ans.c && !userSelected) { cls = 'ra-missed'; icon = '!'; }
      return `<div class="review-ans ${cls}"><span class="review-ans-icon">${icon}</span><span>${ans.t}</span></div>`;
    }).join('');
    return `
      <div class="review-item ${ok ? 'q-correct' : 'q-wrong'}">
        <div class="review-q-header">
          <span class="review-q-num">${q.sec} · ${q.id}</span>
          <span class="review-q-icon">${ok ? '✅' : '❌'}</span>
          <span class="review-q-text">${q.q}</span>
        </div>
        <div class="review-answers">${answersHtml}</div>
      </div>
    `;
  }).join('');
}

function toggleReview(btn) {
  const list = document.getElementById('review-list');
  const open = list.classList.toggle('visible');
  btn.textContent = open ? '▲ Alle Fragen ausblenden' : '▼ Alle Fragen reviewen';
}

// ─── LEARN MODE ──────────────────────────────────────────────────
let learnStats = JSON.parse(localStorage.getItem('sachkunde_learn') || '{}');
let learnQ = null;
let learnSel = new Set();
let learnChecked = false;
let learnSessC = 0;
let learnSessW = 0;

function learnWeight(id) {
  const s = learnStats[id] || { c: 0, w: 0 };
  const seen = s.c + s.w;
  if (seen === 0) return 2.0;
  return 0.1 + (s.w / seen) * 0.9 + 0.5 / (seen + 1);
}

function pickLearnQuestion() {
  const weights = ALL_QUESTIONS.map(q => learnWeight(q.id));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < ALL_QUESTIONS.length; i++) {
    r -= weights[i];
    if (r <= 0) return ALL_QUESTIONS[i];
  }
  return ALL_QUESTIONS[ALL_QUESTIONS.length - 1];
}

function startLearn() {
  learnSessC = 0;
  learnSessW = 0;
  showScreen('screen-learn');
  nextLearnQuestion();
}

function nextLearnQuestion() {
  const raw = pickLearnQuestion();
  learnQ = { ...raw, a: shuffle([...raw.a]) };
  learnSel = new Set();
  learnChecked = false;
  renderLearnQuestion();
}

function renderLearnQuestion() {
  const q = learnQ;
  const qStats = learnStats[q.id] || { c: 0, w: 0 };
  const seen = qStats.c + qStats.w;
  const pillHtml = seen > 0
    ? `<span class="learn-stat-pill">✓ ${qStats.c} · ✗ ${qStats.w}</span>`
    : '<span class="learn-stat-pill">Neu</span>';

  const mastered = Object.values(learnStats).filter(s => s.c > 0).length;
  document.getElementById('learn-mastery-bar').style.width =
    `${mastered / ALL_QUESTIONS.length * 100}%`;
  document.getElementById('learn-header-stats').textContent =
    `${learnSessC} richtig · ${learnSessW} falsch`;

  document.getElementById('learn-card').innerHTML = `
    <div class="question-section-label">${q.sec} · Frage ${q.id} ${pillHtml}</div>
    <div class="question-text">${q.q}</div>
    <div class="hint-tag">Mehrere Antworten können richtig sein</div>
    <div class="answers" id="learn-answers">
      ${q.a.map((ans, i) => `
        <label class="answer-opt">
          <input type="checkbox" id="lchk-${i}" onchange="toggleLearnAnswer(${i})">
          <span class="answer-text">${ans.t}</span>
        </label>
      `).join('')}
    </div>
  `;

  const btn = document.getElementById('btn-learn-action');
  btn.textContent = 'Antwort überprüfen';
  btn.onclick = checkLearnAnswer;
}

function toggleLearnAnswer(i) {
  const chk = document.getElementById(`lchk-${i}`);
  if (chk.checked) learnSel.add(i);
  else learnSel.delete(i);
  document.querySelectorAll('#learn-answers .answer-opt').forEach((el, idx) => {
    el.classList.toggle('selected', learnSel.has(idx));
  });
}

function checkLearnAnswer() {
  learnChecked = true;
  const q = learnQ;
  const correctSet = new Set(q.a.map((a, i) => a.c ? i : -1).filter(i => i !== -1));
  const correct = correctSet.size === learnSel.size &&
    [...correctSet].every(i => learnSel.has(i));

  if (!learnStats[q.id]) learnStats[q.id] = { c: 0, w: 0 };
  if (correct) { learnStats[q.id].c++; learnSessC++; }
  else { learnStats[q.id].w++; learnSessW++; }
  localStorage.setItem('sachkunde_learn', JSON.stringify(learnStats));

  document.querySelectorAll('#learn-answers .answer-opt').forEach((el, i) => {
    el.querySelector('input').disabled = true;
    el.classList.remove('selected');
    if (correctSet.has(i) && learnSel.has(i)) el.classList.add('correct');
    else if (!correctSet.has(i) && learnSel.has(i)) el.classList.add('wrong');
    else if (correctSet.has(i) && !learnSel.has(i)) el.classList.add('missed');
  });

  const feedback = document.createElement('div');
  feedback.className = `learn-feedback ${correct ? 'lf-correct' : 'lf-wrong'}`;
  feedback.textContent = correct
    ? '✓ Richtig!'
    : '✗ Falsch – die richtigen Antworten sind grün markiert';
  document.getElementById('learn-card').appendChild(feedback);

  document.getElementById('learn-header-stats').textContent =
    `${learnSessC} richtig · ${learnSessW} falsch`;
  const mastered = Object.values(learnStats).filter(s => s.c > 0).length;
  document.getElementById('learn-mastery-bar').style.width =
    `${mastered / ALL_QUESTIONS.length * 100}%`;

  const btn = document.getElementById('btn-learn-action');
  btn.textContent = 'Nächste Frage →';
  btn.onclick = nextLearnQuestion;
}

function endLearn() {
  updateStartStats();
  showScreen('screen-start');
}

function updateStartStats() {
  const total = ALL_QUESTIONS.length;
  const mastered = Object.values(learnStats).filter(s => s.c > 0).length;
  const totalC = Object.values(learnStats).reduce((a, s) => a + s.c, 0);
  const totalW = Object.values(learnStats).reduce((a, s) => a + s.w, 0);
  const el = document.getElementById('start-learn-stats');
  if (!mastered && !totalW) { el.style.display = 'none'; return; }
  const pct = Math.round(mastered / total * 100);
  el.style.display = 'block';
  el.innerHTML = `
    <div class="start-progress">
      <h3>Lernfortschritt</h3>
      <div class="sp-row">
        <span>${mastered}/${total} gemeistert</span>
        <div class="sp-bar-wrap"><div class="sp-bar-fill" style="width:${pct}%"></div></div>
        <span>${pct}%</span>
      </div>
      <div style="font-size:.8rem;color:var(--text-muted);margin-top:8px">
        Gesamt: ${totalC + totalW} Versuche · ${totalC} richtig · ${totalW} falsch
        <button onclick="resetLearnStats()" style="margin-left:12px;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:.78rem;text-decoration:underline">zurücksetzen</button>
      </div>
    </div>
  `;
}

function showProgress() {
  const total = ALL_QUESTIONS.length;
  const seen = ALL_QUESTIONS.filter(q => learnStats[q.id] && (learnStats[q.id].c + learnStats[q.id].w) > 0).length;
  const mastered = ALL_QUESTIONS.filter(q => learnStats[q.id] && learnStats[q.id].c > 0).length;
  const unseen = total - seen;

  document.getElementById('progress-summary').innerHTML = `
    <div class="progress-summary-card"><div class="num">${seen}</div><div class="lbl">Geübt</div></div>
    <div class="progress-summary-card"><div class="num" style="color:var(--success)">${mastered}</div><div class="lbl">Mind. 1× richtig</div></div>
    <div class="progress-summary-card"><div class="num" style="color:var(--text-muted)">${unseen}</div><div class="lbl">Noch nicht geübt</div></div>
  `;

  const grouped = {};
  ALL_QUESTIONS.forEach(q => {
    if (!grouped[q.sec]) grouped[q.sec] = [];
    grouped[q.sec].push(q);
  });

  document.getElementById('progress-list').innerHTML = Object.entries(grouped).map(([sec, qs]) => {
    const rows = qs.map(q => {
      const s = learnStats[q.id] || { c: 0, w: 0 };
      const seen = s.c + s.w;
      const statsHtml = seen === 0
        ? `<span class="ps-new">Noch nicht geübt</span>`
        : `<span class="ps-correct">✓ ${s.c}</span><span class="ps-wrong">✗ ${s.w}</span>`;
      return `<div class="progress-row${seen === 0 ? ' pr-unseen' : ''}">
        <span class="progress-id">${q.id}</span>
        <span class="progress-q">${q.q}</span>
        <div class="progress-stats">${statsHtml}</div>
      </div>`;
    }).join('');
    return `<div class="progress-section-group">
      <div class="progress-section-title">${sec} · ${qs.length} Fragen</div>
      ${rows}
    </div>`;
  }).join('');

  showScreen('screen-progress');
}

function resetLearnStats() {
  if (!confirm('Lernstatistik zurücksetzen?')) return;
  learnStats = {};
  localStorage.removeItem('sachkunde_learn');
  updateStartStats();
}

updateStartStats();