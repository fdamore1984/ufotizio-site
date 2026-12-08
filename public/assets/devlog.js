// Devlog del sito e dei giochi, in italiano e in inglese (sempre allineati),
// dalla voce più recente. Solo dati: il Worker li scrive nella pagina
// /devlog e nelle "Ultime novità" della home (src/pagine.js). A ogni novità
// del sito o di un gioco si aggiunge una voce in cima.
//
// progetto: "ciccio", "gobelino" o "sito" (vedi PROGETTI); id: l'ancora della
// voce nella pagina (/devlog#id), che non cambia più.

export const PROGETTI = {
  ciccio: { nome: "ciccio.nome", pagina: "ciccio" },
  gobelino: { nome: "gobelino.nome", pagina: "gobelino" },
  sito: { nome: "devlog.sito", pagina: "home" },
};

export const DEVLOG = [
  {
    id: "2026-12-08-ciccio-frecce-aggancio",
    data: "2026-12-08",
    progetto: "ciccio",
    titolo: { it: "Vedi chi ti spara: frecce, telecamera più larga e aggancio più furbo", en: "See who's shooting at you: arrows, a wider camera and smarter lock-on" },
    punti: {
      it: [
        "In combattimento la telecamera non si avvicina più: si allarga un poco, così vedi anche i tiratori che sparano da lontano.",
        "Chi ti prende di mira da fuori dall'inquadratura (col laser, caricando il colpo o con la miccia accesa) ha una freccia arancione sul bordo dello schermo, che cresce e lampeggia quando il colpo sta per partire.",
        "Col controller l'aggancio sceglie il nemico più pericoloso: prima chi carica o mira, anche il cecchino da lontano, poi élite e tiratori, gli zombie per ultimi; e mentre il boss della Torre si ripara dietro lo scudo, vengono prima i generatori.",
        "Corretto il conteggio delle mine elettriche dopo che una è scoppiata.",
      ],
      en: [
        "In combat the camera no longer zooms in: it pulls back a little, so you can also see the gunners shooting from afar.",
        "Anyone taking aim at you from off-screen (with a laser, a charging strike or a lit fuse) gets an orange arrow on the edge of the screen, growing and flashing as the shot is about to go off.",
        "With a controller the lock-on picks the most dangerous enemy: first whoever is charging or aiming, even the sniper from afar, then elites and gunners, zombies last; and while the Tower boss hides behind its shield, the generators come first.",
        "Fixed the electric mine count after one goes off.",
      ],
    },
  },
  {
    id: "2026-11-29-ciccio-carneficina-web-fluido",
    data: "2026-11-29",
    progetto: "ciccio",
    titolo: { it: "Più carneficina e un gioco più fluido nel browser", en: "More carnage and a smoother game in the browser" },
    punti: {
      it: [
        "Molti più nemici: ogni predone si porta dietro un branco di zombie e le ondate delle arene sono piene di zombie in più. Monete, sfere d'esperienza, vita e batterie piovono da ogni nemico abbattuto, con esperienza e bottino ricalibrati per restare bilanciati.",
        "Nel browser il gioco è molto più fluido, anche sui telefoni: il terreno si prepara una volta sola invece di ridisegnarlo camminando, la minimappa e gli oggetti animati costano meno e, se il telefono non tiene i 60 fotogrammi al secondo, la risoluzione si abbassa da sola. Le versioni per PC restano com'erano.",
        "Nuova copertina: lo sguardo di Ciccio da vicinissimo, con le fiamme negli occhi.",
      ],
      en: [
        "Many more enemies: every raider brings along a pack of zombies and arena waves are packed with extra zombies. Coins, experience orbs, health and batteries rain from every enemy you take down, with experience and loot retuned to stay balanced.",
        "In the browser the game is much smoother, even on phones: the ground is prepared once instead of being redrawn as you walk, the minimap and animated objects cost less and, if the phone can't keep 60 frames per second, the resolution lowers on its own. The PC versions stay as they were.",
        "New cover: Cheech's glare up close, with flames in his eyes.",
      ],
    },
  },
  {
    id: "2026-11-29-ciccio-nuova-partita-plus",
    data: "2026-11-29",
    progetto: "ciccio",
    titolo: { it: "Nuova partita+ e un finale che finisce davvero", en: "New game+ and an ending that really ends" },
    punti: {
      it: [
        "Dopo i titoli di coda il pulsante Torna al titolo ti riporta al menù iniziale: niente più ritorno sul tetto davanti all'elicottero.",
        "Finita la campagna, nel menù compare Nuova partita+: scegli la partita finita e ricomincia dal primo livello con lo stesso Ciccio, livello, armi, oggetti e rottami compresi. A ogni giro i nemici sono più forti e le élite più frequenti.",
      ],
      en: [
        "After the credits the Quit to title button takes you back to the main menu: no more ending up on the roof in front of the helicopter.",
        "Once the campaign is done, New game+ appears in the menu: pick the finished game and start again from the first level with the same Cheech, level, weapons, items and scrap included. Every round the enemies get tougher and elites show up more often.",
      ],
    },
  },
  {
    id: "2026-11-28-ciccio-citta-viva",
    data: "2026-11-28",
    progetto: "ciccio",
    titolo: { it: "Una città che fuma, piove e sfarfalla", en: "A city that smokes, rains and flickers" },
    punti: {
      it: [
        "Le facciate dei palazzi hanno graffiti, porte, insegne spente, condizionatori, grondaie e colature; al chiuso tubi lungo i muri, manifesti, quadri elettrici e il cartello verde dell'uscita d'emergenza.",
        "Ogni livello ha i suoi oggetti: cassonetti, semafori caduti, cartelli piegati, cartelloni e statue in città; merce rovesciata e cestini al supermercato; cavi e luci d'emergenza nella metro, funghi nelle fogne; sedie a rotelle, aste per flebo e paraventi all'ospedale; catene coi ganci in fabbrica; piante, tappeti e stendardi nella torre.",
        "E il clima: nel Centro piove di notte e i lampioni sfarfallano, in periferia la polvere e le carte volano col vento, nelle fogne c'è la nebbia e gocciola dappertutto, dalle auto ribaltate sale il fumo e dai macchinari il vapore. Sul tetto della Torre il boss finale si combatte sotto la pioggia.",
      ],
      en: [
        "Building facades now have graffiti, doors, dead signs, air conditioners, drainpipes and water streaks; indoors, pipes along the walls, posters, electrical boxes and the green emergency exit sign.",
        "Every level has its own props: dumpsters, fallen traffic lights, bent signs, billboards and statues in the city; spilled goods and baskets in the supermarket; cables and emergency lights in the subway, mushrooms in the sewers; wheelchairs, IV poles and folding screens in the hospital; hanging chains and hooks in the factory; plants, rugs and banners in the tower.",
        "And the weather: Downtown it rains at night and the street lamps flicker, in the suburbs dust and paper blow in the wind, the sewers are foggy and dripping, smoke rises from flipped cars and steam from the machines. On the Tower roof the final boss fight happens in the rain.",
      ],
    },
  },
  {
    id: "2026-11-28-ciccio-terreno",
    data: "2026-11-28",
    progetto: "ciccio",
    titolo: { it: "Strade, marciapiedi e tetti pieni di dettagli", en: "Streets, sidewalks and rooftops full of detail" },
    punti: {
      it: [
        "L'asfalto ora ha rattoppi, crepe, buche (a volte piene d'acqua), macchie d'olio, segni di frenata e tombini; i marciapiedi le lastre, il cordolo, lastre rotte ed erbacce; le piazze la pavimentazione a quadri con qualche lastra mancante. Dappertutto carte, vetri e lattine.",
        "Al chiuso piastrelle rotte o mancanti, crepe e macchie d'umido. E i tetti dei palazzi non sono più distese tutte uguali: tegole e comignoli sulle case, condizionatori, sfiati, cisterne e lucernari sugli altri.",
      ],
      en: [
        "The asphalt now has patches, cracks, potholes (sometimes full of water), oil stains, skid marks and manholes; sidewalks have slabs, curbs, broken slabs and weeds; squares have checkered paving with a few missing slabs. Paper, glass and cans everywhere.",
        "Indoors, broken or missing tiles, cracks and damp stains. And the rooftops are no longer flat, identical expanses: tiles and chimneys on houses, air conditioners, vents, water tanks and skylights on the other buildings.",
      ],
    },
  },
  {
    id: "2026-11-27-ciccio-uscite-livelli",
    data: "2026-11-27",
    progetto: "ciccio",
    titolo: { it: "Da un livello all'altro si passa davvero", en: "You really travel from one level to the next" },
    punti: {
      it: [
        "Addio al cavalletto da lavori in corso alla fine di ogni livello: ogni uscita ora è un pezzo del posto, con un leggero bagliore che ti guida. Il ponte crollato della Periferia, la saracinesca del carico merci, la scalinata della metro con la M accesa, una botola che scende nelle fogne, un pozzo con la scala a pioli, il garage delle ambulanze, il montacarichi della fabbrica.",
        "Uscendo, Ciccio fa davvero il passaggio: salta giù dal ponte, scende le scale, si butta nella botola, si arrampica, parte con l'ambulanza o sale col montacarichi. E nel livello dopo lo ritrovi da dove è arrivato: cade dal buco nel soffitto del parcheggio, esce da un tombino, scende dall'ambulanza schiantata contro la recinzione.",
        "Sul tetto della Torre, sconfitto il signore della guerra, arriva un elicottero: ci sali e voli via verso il finale.",
      ],
      en: [
        "Goodbye to the roadworks barrier at the end of every level: each exit is now part of the place, with a soft glow to guide you. The collapsed bridge in the Suburbs, the loading dock shutter, the subway stairs with the lit M sign, a hatch down to the sewers, a shaft with a ladder, the ambulance garage, the factory's freight lift.",
        "When you leave, Cheech really makes the trip: jumps off the bridge, walks down the stairs, drops through the hatch, climbs up, speeds off in the ambulance or rides the freight lift. And in the next level you find Cheech right where the trip ends: falling through the hole in the parking garage ceiling, climbing out of a manhole, stepping out of the ambulance crashed into the fence.",
        "On the Tower roof, once the warlord is down, a helicopter lands: climb aboard and fly off to the ending.",
      ],
    },
  },
  {
    id: "2026-11-25-sito-email-accesso",
    data: "2026-11-25",
    progetto: "sito",
    titolo: { it: "Le email di accesso arrivano", en: "Sign-in emails now arrive" },
    punti: {
      it: [
        "Chi provava a registrarsi o ad accedere con Accedi non riceveva l'email con il link: ora le email partono davvero. Se avevi provato senza successo, riprova pure.",
      ],
      en: [
        "If you tried to sign up or sign in with Sign in, the email with the link never came: now the emails really go out. If it didn't work for you before, give it another try.",
      ],
    },
  },
  {
    id: "2026-11-23-ciccio-aggancio-steam-deck",
    data: "2026-11-23",
    progetto: "ciccio",
    titolo: { it: "L'aggancio funziona anche sullo Steam Deck", en: "Lock-on now works on the Steam Deck too" },
    punti: {
      it: [
        "Sullo Steam Deck l'aggancio dei nemici e la levetta destra non facevano niente: ora Ciccio aggancia da solo il nemico più vicino e con la levetta destra scegli il bersaglio, come con gli altri controller.",
      ],
      en: [
        "On the Steam Deck enemy lock-on and the right stick did nothing: now Cheech locks on by himself to the nearest enemy and the right stick picks the target, as with any other controller.",
      ],
    },
  },
  {
    id: "2026-11-22-ciccio-aggancio",
    data: "2026-11-22",
    progetto: "ciccio",
    titolo: { it: "Torna l'aggancio dei nemici", en: "Enemy lock-on is back" },
    punti: {
      it: [
        "Col controller Ciccio aggancia di nuovo da solo il nemico più vicino che vede: lo guarda, il nemico diventa rosso con un anello rosso ai piedi, e colpi, armi da fuoco, granate e molotov vanno su di lui.",
        "La levetta destra serve a scegliere il bersaglio: inclinala verso un altro nemico e Ciccio aggancia quello, finché non lo abbatti o si allontana troppo.",
        "Granate e molotov cadono addosso al nemico agganciato. Con tastiera e mouse non cambia niente: Ciccio guarda sempre il cursore.",
      ],
      en: [
        "With a controller Cheech once again locks on by himself to the nearest enemy he can see: he faces it, the enemy turns red with a red ring at its feet, and strikes, guns, grenades and molotovs go its way.",
        "The right stick picks the target: tilt it towards another enemy and Cheech locks onto that one, until you take it down or it gets too far away.",
        "Grenades and molotovs land right on the locked enemy. Nothing changes with keyboard and mouse: Cheech always faces the cursor.",
      ],
    },
  },
  {
    id: "2026-11-22-ciccio-levette",
    data: "2026-11-22",
    progetto: "ciccio",
    titolo: { it: "Levette scambiate sul controller", en: "Controller sticks swapped" },
    punti: {
      it: [
        "Sul controller ora la levetta sinistra muove Ciccio e la destra decide dove guarda e mira, come nella maggior parte dei giochi. Chi aveva rimappato le levette dalle opzioni tiene i suoi comandi.",
      ],
      en: [
        "On a controller the left stick now moves Cheech and the right one decides where he looks and aims, as in most games. If you remapped the sticks in the options, your bindings stay as they are.",
      ],
    },
  },
  {
    id: "2026-11-21-ciccio-nemici-nuovi-livelli",
    data: "2026-11-21",
    progetto: "ciccio",
    titolo: { it: "Otto nemici nuovi e livelli senza tregua", en: "Eight new enemies and levels with no respite" },
    punti: {
      it: [
        "Bombaroli che ti corrono addosso con la dinamite accesa: scoppiano anche se li abbatti prima, e feriscono i loro compagni (tirali in mezzo al gruppo!). Celerini con lo scudo antisommossa, che para tutto da davanti: prendili alle spalle o buttalo giù con un colpo potente.",
        "Piromani col lanciafiamme che lasciano pozze di fuoco, lanciatori di molotov col cerchio rosso dove cadranno, cani mutanti in branco, dottori dei predoni che curano e proteggono i compagni (colpiscili per primi), mutanti che morendo si dividono in tre e cecchini col laser che si blocca un attimo prima dello sparo.",
        "Tutti gli otto livelli hanno più nemici, a gruppi misti, e agguati che ti sbucano addosso da tombini, corsie, gallerie e capannoni: da 240 a circa 400 nemici in tutta la campagna, senza lunghi tratti a vuoto.",
        "Nelle arene l'ondata dopo arriva quando della precedente ne restano due, con i cerchi rossi a terra che dicono dove compariranno; le arene grandi hanno un'ondata in più.",
        "Si sale di livello allo stesso ritmo di prima. Nel browser, in Modalità Touch, la mira automatica punta prima dottori e bombaroli e Ciccio salta da solo quando una dinamite vicina sta per scoppiare.",
      ],
      en: [
        "Bombers rushing at you with a lit fuse: they blow up even if you take them down first, and hurt their own mates (send them into the crowd!). Riot cops with shields that block everything from the front: get behind them or knock the shield down with a power strike.",
        "Flamethrowers leaving pools of fire, molotov throwers with a red circle where it will land, mutant hound packs, raider medics healing and shielding their mates (hit them first), mutants that split in three when they die and snipers whose laser locks a moment before the shot.",
        "All eight levels have more enemies, in mixed groups, and ambushes that burst out of manholes, aisles, tunnels and sheds: from 240 to about 400 enemies over the whole campaign, with no long empty stretches.",
        "In arenas the next wave arrives when two of the previous one are left, with red circles on the ground showing where they will appear; big arenas have one more wave.",
        "You level up at the same pace as before. In the browser's Touch Mode, auto-aim goes for medics and bombers first and Cheech jumps by himself when a nearby fuse is about to blow.",
      ],
    },
  },
  {
    id: "2026-11-20-ciccio-nemici-diversi",
    data: "2026-11-20",
    progetto: "ciccio",
    titolo: { it: "Nemici tutti diversi: ognuno con la sua faccia", en: "No two enemies alike: each one has its own face" },
    punti: {
      it: [
        "I nemici restano tondi come Ciccio, ma ogni tipo ha la sua pelle e la sua faccia: occhi tondi e spiritati, a fessura, infossati, uno grande e uno piccolo, la benda, gli occhialoni, tre occhi; denti storti, dente mancante, denti di sotto che sporgono, bocca cucita, zanne, lingua di fuori; creste, ciuffi, baffoni, cicatrici, lentiggini, pustole e strisce di vernice.",
        "Anche braccia e gambe cambiano: lo scout è magro con le gambe lunghe, il bruto e il colosso hanno braccia enormi e gambe tozze, lo stalker mutante ha le braccia lunghissime.",
        "E nessuno è uguale all'altro: la pelle è un po' più chiara o più scura, la testa più grande o più piccola, e ogni tipo ha qualche variante con altri capelli, altri occhi o altri segni sul viso.",
      ],
      en: [
        "Enemies are still round like Cheech, but every kind has its own skin and face: wild round eyes, slit eyes, sunken eyes, one big and one small, an eye patch, goggles, three eyes; crooked teeth, a missing tooth, jutting lower teeth, a stitched mouth, fangs, a tongue sticking out; mohawks, tufts, big mustaches, scars, freckles, pustules and war paint.",
        "Arms and legs change too: the scout is skinny with long legs, the brute and the colossus have huge arms and stubby legs, the mutant stalker has extremely long arms.",
        "And no two are alike: skin a little lighter or darker, a bigger or smaller head, and every kind has a few variants with other hair, other eyes or other marks on the face.",
      ],
    },
  },
  {
    id: "2026-11-20-ciccio-benzina-ritmo",
    data: "2026-11-20",
    progetto: "ciccio",
    titolo: { it: "Chi uccide si ricarica: benzina bilanciata e combattimenti più frenetici", en: "Killing refuels you: balanced fuel and more frantic fights" },
    punti: {
      it: [
        "La motosega non consuma più benzina quando colpisce: costa solo il colpo a vuoto, e gira anche col serbatoio vuoto. Ogni nemico abbattuto ridà benzina in base a quanto era duro da buttare giù, e di più se lo finisci di motosega o a pugni: la motosega fa il pieno, armi da fuoco ed esplosivi lo spendono.",
        "Quando raccogli benzina compare un \"+\" arancione accanto alla barra, a fine ondata le sfere rimaste ti volano addosso da sole e, se resti a secco, la riserva risale da sola fino a un colpo potente in pochi secondi.",
        "La Gatling consuma meno a colpo e cresce coi livelli come la motosega; anche il fucile al plasma consuma meno.",
        "Batteria più leggera: colpi, schivate, salti e pugni costano meno e si ricarica prima, così dopo una combo intera puoi ancora schivare. Ciccio parte subito appena tocchi la levetta e si ferma prima.",
        "Nemici più aggressivi e meno spugne: attaccano fino a quattro insieme, decidono e ripartono più in fretta e ti girano attorno più vicini, ma i nemici comuni vanno giù con una combo o poco più a ogni livello.",
      ],
      en: [
        "The chainsaw no longer burns fuel when it lands: only misses cost a little, and it keeps running with an empty tank. Every enemy you take down gives fuel back depending on how tough it was, and more if you finish it with the chainsaw or your fists: the chainsaw fills you up, firearms and explosives spend it.",
        "When you pick up fuel an orange \"+\" shows next to the bar, the orbs left at the end of a wave fly to you by themselves and, if you run dry, the reserve climbs back to a power strike's worth in a few seconds.",
        "The Gatling burns less per shot and grows with your level like the chainsaw; the plasma rifle burns less too.",
        "Lighter battery: strikes, dodges, jumps and punches cost less and it recharges sooner, so after a full combo you can still dodge. Cheech gets going as soon as you touch the stick and stops sooner.",
        "More aggressive, less spongy enemies: up to four attack at once, they decide and come back faster and circle you closer, but common enemies go down in about one combo at every level.",
      ],
    },
  },
  {
    id: "2026-11-19-ciccio-comandi-mine-molotov",
    data: "2026-11-19",
    progetto: "ciccio",
    titolo: { it: "Mira libera, torcia automatica, mine elettriche e molotov", en: "Free aiming, an automatic flashlight, electric mines and molotovs" },
    punti: {
      it: [
        "Sul controller la levetta destra muove Ciccio e la sinistra decide dove guarda e mira: colpi, armi da fuoco, granate e molotov vanno da quella parte. Con tastiera e mouse Ciccio guarda sempre il cursore. L'aggancio dei nemici non c'è più.",
        "La torcia si accende da sola appena fa un po' buio e si spegne con la luce piena, e il suo cono si vede sempre, anche in penombra.",
        "Granata su L3 e taser su R3. Sulla croce a sinistra (B da tastiera) la mina elettrica: la lasci a terra e quando un nemico si avvicina scatta e immobilizza tutti quelli attorno (costa batteria, al massimo due). Sulla croce a destra (H) la molotov: lascia una pozza di fuoco che brucia i nemici per qualche secondo (costa benzina).",
        "Nelle arene dell'abominio, nella Metro, e del boss finale, sul tetto della Torre, ci sono fusti di benzina e colonnine di batterie: si prendono con Interagisci e dopo un po' tornano pieni.",
        "La raffica di pugni della Frenesia non urla più: resta solo la scritta A-TATATATA. Il tutorial insegna la mira, le mine e le molotov.",
      ],
      en: [
        "On a controller the right stick moves Cheech and the left one decides where he looks and aims: strikes, guns, grenades and molotovs go that way. With keyboard and mouse Cheech always faces the cursor. Locking on to enemies is gone.",
        "The flashlight switches on by itself as soon as it gets a little dark and off in full light, and its beam always shows, even in dim light.",
        "Grenades on L3 and the taser on R3. Left on the D-pad (B on the keyboard) drops an electric mine: when an enemy comes close it goes off and freezes everyone around (it costs battery, two at most). Right on the D-pad (H) throws a molotov: it leaves a pool of fire that burns enemies for a few seconds (it costs fuel).",
        "In the arenas of the abomination, in the Subway, and of the final boss, on the Tower roof, there are fuel drums and battery stations: take them with Interact and after a while they refill.",
        "The Frenzy punch barrage no longer screams: only the A-TATATATA lettering is left. The tutorial teaches aiming, mines and molotovs.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-granate-taser",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Granate, taser, zombie che mordono e una bomba H da super guerriero", en: "Grenades, a taser, biting zombies and a super-warrior H-bomb" },
    punti: {
      it: [
        "Granate infinite: croce sinistra (G da tastiera) ne lancia una sul nemico agganciato, che esplode su tutti quelli attorno. Ognuna costa benzina.",
        "Taser: croce destra (T) dà la scossa al nemico più vicino davanti a te. Pochi danni, ma resta immobile per qualche secondo; costa batteria e ai boss non fa niente.",
        "Croce giù (Q) ora cambia arma a giro: motosega, fucile a pompa, fucile al plasma e Cetriolone, fra quelle che hai trovato.",
        "Gli zombie non scoppiano più addosso a Ciccio: gli si aggrappano e lo mordono, togliendo poca vita alla volta. Al più tre insieme; con loro addosso rallenti e non puoi schivare, ma un pugno o un colpo di motosega ne stacca uno, e lo scudo li scrolla via tutti.",
        "Bomba H: se ti colpiscono mentre la carichi perdi vita, ma la bomba non si ferma. A carica piena Ciccio resta sospeso a mezz'aria con gli occhi rossi, un'aura dorata che gli gira attorno e un urlo che dura finché non la scagli a terra.",
        "I boss però hanno uno scudo anti-bomba: la bomba H non li scalfisce più.",
        "Il tutorial insegna anche granate e taser. La sala criogenica ora è tutta illuminata e la corrente salta quando arriva il momento della torcia; da lì in poi si resta in penombra. E tenendo premuto A per saltare un passo, Ciccio non salta più.",
      ],
      en: [
        "Unlimited grenades: left on the D-pad (G on the keyboard) throws one at the locked enemy, and it explodes on everyone around. Each one costs fuel.",
        "Taser: right on the D-pad (T) zaps the nearest enemy in front of you. Little damage, but it can't move for a few seconds; it costs battery and does nothing to bosses.",
        "Down on the D-pad (Q) now cycles your weapons: chainsaw, pump shotgun, plasma rifle and Big Cucumber, among the ones you have found.",
        "Zombies no longer burst on Cheech: they cling to him and bite, a little at a time. No more than three at once; with them on you, you slow down and can't dodge, but a punch or a chainsaw strike tears one off, and the shield shakes them all off.",
        "H-bomb: getting hit while you charge it costs health, but the bomb doesn't stop. At full charge Cheech floats in mid-air with red eyes, a golden aura spinning around him and a scream that lasts until you slam it down.",
        "Bosses, though, now have an H-bomb shield: the bomb no longer scratches them.",
        "The tutorial now teaches grenades and the taser too. The cryo room is fully lit, and the power goes out right when it's time for the flashlight; from there on it stays dim. And holding A to skip a step no longer makes Cheech jump.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-titoli",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Titoli di coda: chi ha disegnato Ciccio e i ringraziamenti", en: "Credits: who drew Cheech, and thank-yous" },
    punti: {
      it: [
        "Nei titoli di coda, alla fine della Torre, ora c'è anche chi ha disegnato Ciccio: Valle88.",
        "E i ringraziamenti a GG, Ivan e a tutti gli amici che hanno provato il gioco, lasciato feedback e supportato.",
      ],
      en: [
        "The credits at the end of the Tower now also name who drew Cheech: Valle88.",
        "And the thank-yous to GG, Ivan and all the friends who played the game, left feedback and cheered us on.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-torre",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 8: la Torre e il boss finale. La campagna è completa!", en: "Level 8: the Tower and the final boss. The campaign is complete!" },
    punti: {
      it: [
        "Dal montacarichi della fabbrica Ciccio arriva ai piedi della torre del signore della guerra: è l'ottavo e ultimo livello della campagna.",
        "Cinque piani da scalare, uno dopo l'altro: l'atrio con le guardie, gli uffici con le barricate di scrivanie e i tiratori dietro, i laboratori con un élite in ogni stanza vetrata e un custode che tiene chiuse le scale, l'attico per tirare il fiato.",
        "Sul tetto ti aspetta il Signore della Guerra, in tre fasi: prima con la mazza e la doppietta, poi si ripara dietro uno scudo alimentato da tre generatori mentre arrivano i rinforzi, e alla fine, furioso, fa crollare i bordi del tetto.",
        "Abbattuto il boss, dall'eliporto parte il finale con i titoli di coda.",
        "La campagna è completa: otto livelli fatti a mano, dal laboratorio sotterraneo fino alla cima della torre. Grazie a chi ha giocato e giocherà!",
      ],
      en: [
        "From the factory lift, Cheech reaches the foot of the warlord's tower: it's the eighth and last level of the campaign.",
        "Five floors to climb, one after another: the lobby with the guards, the offices with desk barricades and gunners behind them, the labs with an elite in every glass room and a keeper holding the stairs shut, the penthouse to catch your breath.",
        "On the roof the Warlord awaits, in three phases: first with his sledgehammer and shotgun, then he hides behind a shield powered by three generators while reinforcements pour in, and in the end, furious, he brings the edges of the roof crashing down.",
        "Once the boss falls, the ending and the credits roll from the helipad.",
        "The campaign is complete: eight handmade levels, from the underground lab to the top of the tower. Thanks to everyone who played and will play!",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-fabbrica",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 7: la Fabbrica, tra nastri, presse e fiamme", en: "Level 7: the Factory, belts, presses and flames" },
    punti: {
      it: [
        "Dalla rampa dell'ospedale Ciccio arriva in una fabbrica ancora in funzione: è il settimo livello della campagna, il primo diviso in due parti.",
        "Si comincia nel cortile all'aperto, tra camion abbandonati e predoni, poi il portone porta dentro i capannoni.",
        "Nel capannone i nastri trasportatori ti portano via mentre combatti; seguendone uno fino in fondo si trova un deposito segreto con il Cetriolone, il raggio che disintegra tutto.",
        "Nel corridoio delle presse bisogna leggere il ritmo: calano con un sibilo e la spia rossa, e schiacciano chi c'è sotto. La leva della sala controllo, sorvegliata da due golem, le ferma per qualche secondo e apre il cancello.",
        "Nella fonderia l'ultima arena, tra getti di fiamma a tempo e un golem élite.",
        "Manca solo l'ultimo livello: la torre del signore della guerra.",
      ],
      en: [
        "From the hospital ramp, Cheech reaches a factory that's still running: it's the seventh level of the campaign, the first one split in two parts.",
        "You start in the open yard, among abandoned trucks and raiders, then the big gate leads into the sheds.",
        "In the shed, conveyor belts carry you off while you fight; follow one all the way to the end and you'll find a secret storeroom with the Big Cucumber, the beam that disintegrates everything.",
        "In the press corridor you have to read the rhythm: they come down with a hiss and a red light, and crush whoever is underneath. The lever in the control room, guarded by two golems, stops them for a few seconds and opens the gate.",
        "The foundry holds the last arena, among timed flame jets and an elite golem.",
        "Only the last level is left: the warlord's tower.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-ospedale",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 6: l'Ospedale, tra agguati e luci che saltano", en: "Level 6: the Hospital, ambushes and failing lights" },
    punti: {
      it: [
        "Dal pozzo delle fogne Ciccio risale in un ospedale abbandonato: è il sesto livello della campagna.",
        "I corridoi sono stretti e silenziosi, ma non è un buon segno: passando davanti alle stanzette i nemici sbucano tutti insieme, e più avanti i mutanti cadono dal soffitto.",
        "La porta in fondo vuole una tessera magnetica: è nell'obitorio, su un cadavere. Prenderla però sveglia qualcuno nelle celle frigorifere.",
        "In radiologia la luce va e viene come un neon guasto, e lì ti aspetta uno stalker più forte degli altri.",
        "Nella sala operatoria l'ultima arena, con un bruto élite. Poi il garage delle ambulanze e la strada per la fabbrica.",
        "Mancano gli ultimi due livelli, fino alla torre del signore della guerra.",
      ],
      en: [
        "From the sewer shaft, Cheech climbs up into an abandoned hospital: it's the sixth level of the campaign.",
        "The corridors are narrow and quiet, but that's not a good sign: walking past the side rooms, enemies burst out all at once, and further on mutants drop from the ceiling.",
        "The door at the end needs a keycard: it's in the morgue, on a corpse. Grabbing it, though, wakes something up in the cold-storage drawers.",
        "In radiology the lights keep flickering out like a broken neon tube, and a stalker tougher than the rest is waiting there.",
        "The operating theatre holds the last arena, with an elite brute. Then the ambulance garage and the road to the factory.",
        "Only the last two levels are left, all the way to the warlord's tower.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-fogne",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 5: le Fogne e l'acqua tossica", en: "Level 5: the Sewers and the toxic water" },
    punti: {
      it: [
        "Dalla grata della metro Ciccio cade nelle fogne: è il quinto livello della campagna e apre il secondo atto.",
        "Nel collettore scorre un canale d'acqua tossica: ci si può camminare, ma rallenta e brucia la vita a ogni passo, anche se salti. Dall'altra sponda i mutanti ti sputano acido.",
        "La chiusa più avanti è allagata e non si attraversa: bisogna trovare la sala pompe e girare la valvola. Svuotata, sul fondo fangoso ti aspettano i mutanti a ondate.",
        "I mutanti gonfi, quando muoiono, scoppiano in una nube velenosa: meglio allontanarsi in fretta.",
        "Nel labirinto di tubi scegli tu: la via breve dritta nell'acqua tossica o quella lunga ai lati, piena di mutanti. E dietro una grata arrugginita c'è un segreto.",
        "Sotto il cofano, via tutto il codice della vecchia città generata a caso: il gioco è più leggero e i salvataggi mostrano il livello della campagna.",
      ],
      en: [
        "From the subway grate, Cheech drops into the sewers: it's the fifth level of the campaign and it opens the second act.",
        "A channel of toxic water runs through the collector: you can walk in it, but it slows you down and burns your health with every step, even if you jump. From the other bank, mutants spit acid at you.",
        "The lock further on is flooded and can't be crossed: you have to find the pump room and turn the valve. Once drained, the mutants wait for you in waves on the muddy bottom.",
        "Bloated mutants burst into a poison cloud when they die: better get away fast.",
        "In the pipe maze it's your call: the short way straight through the toxic water or the long way around the sides, crawling with mutants. And behind a rusty grate there's a secret.",
        "Under the hood, all the code of the old randomly generated city is gone: the game is lighter and saves show your campaign level.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-metro",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 4: la Metro, e finisce il primo atto", en: "Level 4: the Subway, and the first act is done" },
    punti: {
      it: [
        "Dalla scalinata del Centro Ciccio scende nella metropolitana: è il quarto livello della campagna e chiude il primo atto.",
        "È buio pesto e serve la torcia. Sulla banchina si salta giù sui binari e si risale fra i vagoni abbandonati, mentre arrivano un'orda di zombie e i primi mutanti.",
        "In fondo al tunnel la porta è chiusa: la corrente si ridà con la leva della cabina elettrica, in una stanza laterale.",
        "Nel deposito treni c'è il primo mini-boss, l'abominio, con la sua barra della vita e la musica del boss. Abbattilo e ti lascia il fucile al plasma.",
        "Gli altri quattro livelli, fino alla torre del signore della guerra, arrivano uno alla volta con i prossimi aggiornamenti.",
      ],
      en: [
        "From Downtown's stairway, Cheech goes down into the subway: it's the fourth level of the campaign and it closes the first act.",
        "It's pitch dark and you need your flashlight. On the platform you jump down onto the tracks and climb back up between abandoned carriages, while a zombie horde and the first mutants arrive.",
        "At the end of the tunnel the door is shut: you bring the power back with the lever in the electrical room, off to the side.",
        "In the train depot waits the first mini-boss, the abomination, with its health bar and the boss music. Take it down and it leaves you the plasma rifle.",
        "The other four levels, all the way to the warlord's tower, arrive one at a time with the next updates.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-centro",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 3: il Centro, di notte", en: "Level 3: Downtown, at night" },
    punti: {
      it: [
        "Fuori dal supermercato, Ciccio arriva nel centro della città: è notte, tra torri e uffici in rovina. È il terzo livello della campagna.",
        "Nella piazza della fontana una sirena d'allarme chiude la strada: accendila e resisti trenta secondi ai predoni che arrivano da tutte le parti per aprire il passaggio. Se cadi, la sirena torna pronta e si riprova.",
        "Nella galleria commerciale c'è un palazzo da abbattere: a furia di colpi crolla in macerie e apre un cortile segreto.",
        "L'incrocio grande è l'arena più larga finora: tre ondate, l'ultima con due bruti e un roteatore élite. Poi si scende nella metropolitana.",
        "Gli altri cinque livelli arrivano uno alla volta con i prossimi aggiornamenti.",
      ],
      en: [
        "Out of the supermarket, Cheech reaches downtown: it's night, among ruined towers and offices. It's the third level of the campaign.",
        "In the fountain square an alarm siren blocks the way: switch it on and hold out for thirty seconds against raiders coming from every side to open the passage. If you fall, the siren is ready again and you can retry.",
        "In the shopping arcade there's a building you can bring down: keep hitting it and it collapses into rubble, opening a secret courtyard.",
        "The big crossroads is the widest arena so far: three waves, the last with two brutes and an elite whirler. Then it's down into the metro.",
        "The other five levels arrive one at a time with the next updates.",
      ],
    },
  },
  {
    id: "2026-11-17-ciccio-supermercato",
    data: "2026-11-17",
    progetto: "ciccio",
    titolo: { it: "Livello 2: il Supermercato (e il fucile a pompa)", en: "Level 2: the Supermarket (and the pump shotgun)" },
    punti: {
      it: [
        "Dal ponte crollato della Periferia Ciccio cade nel parcheggio coperto di un ipermercato saccheggiato: è il secondo livello della campagna, il primo al chiuso.",
        "Corsie strette tra scaffali ancora pieni di merce, che si scavalcano con un salto, e predoni appostati in fondo alle corsie con lance e fucili.",
        "In gastronomia la serranda si chiude alle spalle e dalle celle frigo esce un'orda di zombie; quando è a terra arrivano i predoni.",
        "Nel magazzino ti aspettano il checkpoint, il commerciante e il fucile a pompa, devastante da vicino. Dietro una pila di scatoloni da abbattere ci sono gli uffici segreti.",
        "I carrelli e i pallet di scatoloni si fanno a pezzi. Gli altri sei livelli arrivano uno alla volta con i prossimi aggiornamenti.",
      ],
      en: [
        "From the Suburbs' collapsed bridge, Cheech falls into the covered car park of a looted hypermarket: it's the second level of the campaign, and the first one indoors.",
        "Narrow aisles between shelves still full of goods, which you can hop over with a jump, and raiders lurking at the end of the aisles with spears and shotguns.",
        "In the deli the shutter slams down behind you and a zombie horde pours out of the freezers; once it's down, the raiders arrive.",
        "In the warehouse you'll find a checkpoint, the trader and the pump shotgun, devastating up close. Behind a stack of boxes you can smash lie the secret offices.",
        "Shopping carts and pallets of boxes break apart. The other six levels arrive one at a time with the next updates.",
      ],
    },
  },
  {
    id: "2026-11-16-ciccio-campagna-periferia",
    data: "2026-11-16",
    progetto: "ciccio",
    titolo: { it: "Arriva la campagna: livello 1, la Periferia", en: "The campaign begins: level 1, the Suburbs" },
    punti: {
      it: [
        "Uscito dal laboratorio, Ciccio non entra più in una città generata a caso: comincia una campagna di livelli fatti a mano, da attraversare strada per strada fino alla torre del signore della guerra.",
        "Il primo livello è la Periferia: un incrocio con i bracci bloccati da un'auto ribaltata e da una barricata in fiamme, un viale pieno di auto abbandonate, un distributore di benzina dove la strada si chiude alle spalle finché l'ultima ondata non è a terra, un rifugio e un ponte crollato.",
        "Ci sono i checkpoint: arrivandoci la partita si salva e, se cadi, riparti da lì. C'è anche un vicolo segreto da trovare dietro un'auto da abbattere.",
        "Le auto e le pompe di benzina si fanno a pezzi ed esplodono. Il commerciante ti aspetta nel rifugio.",
        "I nemici abbattuti non tornano più. Alla fine del livello vedi il tempo, i nemici abbattuti e i segreti trovati. Gli altri sette livelli arrivano uno alla volta con i prossimi aggiornamenti.",
        "Non ci sono più le missioni dei commercianti né il ciclo del giorno e della notte: ogni livello ha la sua luce. Le partite salvate in città ripartono dal livello 1 con il personaggio com'era.",
      ],
      en: [
        "Out of the lab, Cheech no longer walks into a randomly generated city: a campaign of handcrafted levels begins, to fight through street by street all the way to the warlord's tower.",
        "The first level is the Suburbs: a crossroads with its side roads blocked by a flipped car and a burning barricade, an avenue full of abandoned cars, a gas station where the way shuts behind you until the last wave is down, a shelter and a collapsed bridge.",
        "There are checkpoints: reaching one saves your game and, if you fall, you start again from there. There's also a secret alley to find behind a car you can smash.",
        "Cars and fuel pumps break apart and blow up. The trader is waiting for you in the shelter.",
        "Enemies you take down never come back. At the end of the level you see your time, the enemies you took down and the secrets you found. The other seven levels arrive one at a time with the next updates.",
        "Trader missions and the day and night cycle are gone: every level has its own light. Games saved in the city start again from level 1 with your character as it was.",
      ],
    },
  },
  {
    id: "2026-11-16-ciccio-urlo-raffica",
    data: "2026-11-16",
    progetto: "ciccio",
    titolo: { it: "Un urlo vero per la raffica di pugni", en: "A real scream for the punch flurry" },
    punti: {
      it: [
        "Durante la raffica di pugni della Frenesia Ciccio urla \"A-TATATATA... TAAA!\" con una voce ruvida e tirata, come un vero urlo da combattimento, invece del verso pulito da videogioco di prima.",
        "I \"TA\" sono legati, uno a ogni pugno, la voce è più alta e il \"TAAA!\" finale sul montante è più lungo e acuto.",
      ],
      en: [
        "During the Frenzy punch flurry Cheech now screams \"A-TATATATA... TAAA!\" in a rough, strained voice, like a real battle cry, instead of the clean video-game blip from before.",
        "The \"TA\"s run together, one per punch, the voice is higher and the final \"TAAA!\" on the uppercut is longer and sharper.",
      ],
    },
  },
  {
    id: "2026-11-16-ciccio-slam-bazooka-touch",
    data: "2026-11-16",
    progetto: "ciccio",
    titolo: { it: "Slam touch sistemato, tasto Bazooka e riserva di benzina", en: "Touch slam fixed, a Bazooka button and a fuel reserve" },
    punti: {
      it: [
        "Con i comandi touch il tasto Slam funziona sempre: prima restava quasi sempre grigio. Se lo tocchi un attimo prima che lo slam possa partire, aspetta, e non si annulla più se tieni premuto anche Attacco.",
        "Con i comandi touch Attacco non spara più missili da solo: il bazooka ha il suo tasto, che tenuto premuto spara verso il nemico più vicino.",
        "Quando la benzina sta per finire, una piccola riserva si ricarica da sola: sotto un quarto del serbatoio, dopo un paio di secondi senza consumarne, risale piano fino a un quarto.",
        "Il pugno col tirapugni parte all'istante, senza carica.",
        "Fra i potenziamenti non ci sono più colpi della combo, colpi potenti concatenati, schivate, salti e la scheda in più: nelle partite già iniziate quelle abilità tornano ai valori di partenza.",
      ],
      en: [
        "With touch controls the Slam button now always works: before, it stayed grey almost all the time. If you tap it just before the slam can start, it waits, and it no longer gets cancelled if you're also holding Attack.",
        "With touch controls Attack no longer fires missiles on its own: the bazooka has its own button, which fires at the nearest enemy while you hold it.",
        "When fuel runs low, a small reserve refills on its own: below a quarter of the tank, after a couple of seconds without using any, it slowly climbs back up to a quarter.",
        "The brass knuckles punch is instant, with no wind-up.",
        "Combo hits, chained power strikes, dodges, jumps and the extra card are no longer among the upgrades: in games already under way those abilities go back to their starting values.",
      ],
    },
  },
  {
    id: "2026-11-12-ciccio-taniche-boss",
    data: "2026-11-12",
    progetto: "ciccio",
    titolo: { it: "I boss danno armi e taniche, gli oggetti esplodono e i nemici schivano", en: "Bosses give weapons and fuel cans, objects blow up and enemies dodge" },
    punti: {
      it: [
        "La tanica di riserva non è più fra i potenziamenti: ogni boss sconfitto te ne dà una in più, fino a cinque. Chi le aveva già prese le tiene, e chi ha già battuto dei boss riceve le sue.",
        "Quando sconfiggi un boss il gioco si ferma e un messaggio ti dice cosa hai ottenuto: l'arma nuova arriva subito, senza doverla raccogliere, insieme alla tanica.",
        "A inizio partita, quando appare la città, un messaggio ti spiega che i boss nelle metro e nei palazzi danno armi nuove e che i mercanti offrono missioni con ricompense.",
        "I palazzi hanno circa metà della vita di prima e tremano a ogni colpo.",
        "Alberi, panchine, lampioni, rottami e bidoni distrutti esplodono in una palla di fuoco, con frammenti, fumo e un botto.",
        "I nemici cercano di scansare i tuoi colpi con uno scatto di lato, non sempre: i più agili spesso, i lenti e i boss di rado, gli zombie mai.",
      ],
      en: [
        "The reserve fuel can is no longer an upgrade: every boss you beat gives you one more, up to five. If you already had some you keep them, and if you have already beaten bosses you get yours.",
        "When you beat a boss the game pauses and a message tells you what you got: the new weapon is yours right away, no need to pick it up, along with the fuel can.",
        "At the start of a new game, when the city appears, a message explains that the bosses in the metro stations and buildings give new weapons and that traders offer missions with rewards.",
        "Buildings have about half the health they used to and shake with every hit.",
        "Destroyed trees, benches, lamp posts, wrecks and drums blow up in a fireball, with shards, smoke and a bang.",
        "Enemies try to dodge your hits with a quick sidestep, though not always: the nimble ones often, the slow ones and bosses rarely, zombies never.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-nemici-non-tornano",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "I nemici uccisi non tornano più, e ce ne sono di più", en: "Killed enemies never come back, and there are more of them" },
    punti: {
      it: [
        "I nemici non si rigenerano più: le strade ripulite restano vuote, e negli edifici e nella metro un piano ripulito resta pulito anche se esci e rientri. In compenso in città e nei sotterranei i nemici sono di più.",
        "I nemici deboli sono più deboli e quelli forti, élite e boss più forti.",
        "Benzina e batteria cadono solo quando il nemico muore, non a ogni colpo; i nemici più forti e i boss ne perdono a caso anche mentre li colpisci, ogni tot colpi.",
        "Il pugno col tirapugni è molto più rapido e lo tiri camminando, senza fermarti.",
        "Il fucile a pompa è molto più potente, spara più spesso e fa male anche da lontano.",
        "La tanica di riserva esce molto più spesso fra i potenziamenti.",
      ],
      en: [
        "Enemies no longer respawn: cleared streets stay empty, and in buildings and the metro a cleared floor stays clean even if you leave and come back. To make up for it, there are more enemies in the city and underground.",
        "Weak enemies are weaker, and tough ones, elites and bosses are tougher.",
        "Fuel and battery drop only when an enemy dies, not on every hit; the toughest enemies and bosses also spill some at random while you hit them, every few hits.",
        "The brass knuckles punch is much faster and you throw it while walking, without stopping.",
        "The pump shotgun is much more powerful, fires more often and still hurts from afar.",
        "The reserve fuel can shows up among the upgrades much more often.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-musica-piano-boss",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "La canzone del boss per tutto l'ultimo piano", en: "The boss song for the whole last floor" },
    punti: {
      it: [
        "All'ultimo piano di edifici e metro la canzone del boss parte appena arrivati e resta per tutto il piano, anche dopo averlo sconfitto; nel laboratorio iniziale resta sempre la canzone del tutorial.",
      ],
      en: [
        "On the last floor of buildings and the metro the boss song starts as soon as you arrive and plays for the whole floor, even after you beat the boss; in the starting lab the tutorial song keeps playing.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-musica-rimasterizzata",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Colonna sonora rimasterizzata e strati che entrano in un ordine nuovo", en: "Remastered soundtrack and layers that come in a new order" },
    punti: {
      it: [
        "Nuove versioni rimasterizzate delle canzoni del menù, delle strade, di edifici e metro e del boss.",
        "La musica cresce in un ordine nuovo: nella calma suonano synth, tastiere, voci, archi e fiati, quando i nemici si avvicinano entra il basso, nel combattimento la batteria e al massimo della carneficina la chitarra.",
      ],
      en: [
        "New remastered versions of the songs for the menu, the streets, buildings and metro, and the boss.",
        "The music builds up in a new order: when it's calm you hear synths, keys, vocals, strings and brass, the bass comes in when enemies close in, the drums when the fight breaks out and the guitar at the peak of the carnage.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-basso-altoparlanti",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Basso più pulito sugli altoparlanti dello Steam Deck", en: "Cleaner bass on the Steam Deck speakers" },
    punti: {
      it: [
        "Via la versione del basso con le armoniche, che sugli altoparlanti suonava male: con l'opzione Audio su \"altoparlanti piccoli\" ora il basso originale è più forte e la batteria più bassa, così il basso si sente senza distorcere.",
      ],
      en: [
        "The bass version with added harmonics is gone, since it sounded bad on speakers: with the Sound option set to \"small speakers\" the original bass is now louder and the drums quieter, so you can hear the bass without distortion.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-armi-audio-taniche",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Fucile a pompa a bruciapelo, plasma a raffica, basso anche sullo Steam Deck e taniche di riserva", en: "Point-blank shotgun, rapid-fire plasma, bass on the Steam Deck too and reserve fuel cans" },
    punti: {
      it: [
        "Il fucile a pompa è devastante a bruciapelo (più di una volta e mezza i danni di prima) e perde forza in fretta da lontano.",
        "Il fucile al plasma spara a raffica come un mitra: tenendo premuto escono circa 9 piccole sfere al secondo, ognuna con meno danni e meno benzina.",
        "Nuova opzione Audio (altoparlanti piccoli o cuffie): sullo Steam Deck parte dagli altoparlanti, dove il basso ora si sente grazie a una versione con le armoniche e la batteria è più bassa.",
        "Nella calma la batteria suona a metà volume, e chitarra e brano intero arrivano molto prima: bastano 2 uccisioni ravvicinate per la chitarra e 4 per il brano intero, e contano anche i colpi a segno.",
        "Colpire oggetti e palazzi ora si sente: ogni materiale ha il suo suono, saltano schegge e polvere, gli oggetti tremano e si crepano man mano, e Ciccio arretra un po' a ogni colpo di motosega o di pugno.",
        "Nuovo potenziamento raro, la tanica di riserva: aggiunge una riga di benzina nel pannello in alto a sinistra, fino a 5.",
      ],
      en: [
        "The pump shotgun is devastating point-blank (more than one and a half times the damage it did before) and loses its punch fast at range.",
        "The plasma rifle now fires in bursts like a submachine gun: hold the button for about 9 small orbs a second, each dealing less damage and burning less fuel.",
        "New Sound option (small speakers or headphones): on the Steam Deck it starts on speakers, where you can now hear the bass thanks to a version with added harmonics, and the drums are quieter.",
        "When things are calm the drums play at half volume, and the guitar and full track come in much sooner: 2 quick kills for the guitar and 4 for the full track, and your hits count too.",
        "Hitting objects and buildings now feels like it: every material has its own sound, chips and dust fly, objects shake and crack as they wear down, and Cheech bounces back a little on every chainsaw or punch hit.",
        "New rare upgrade, the reserve fuel can: it adds a fuel bar to the panel at the top left, up to 5.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-musica-serie",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Musica che si scatena solo con le serie di uccisioni, più sfere e meno nemici", en: "Music that only kicks in on kill streaks, more orbs and fewer enemies" },
    punti: {
      it: [
        "Nel menù titolo la canzone suona subito intera, con tutti gli strumenti, anche quando torni dalla partita; nel menù di pausa continua la canzone del livello.",
        "La musica a strati cambia ordine: nella calma suona solo il basso, con qualche nemico attorno entra la batteria, poi la chitarra, poi tutto il resto.",
        "Chitarra e brano intero arrivano solo con una serie di uccisioni ravvicinate (3 in pochi secondi per la chitarra, 6 per il brano intero; contro il boss contano anche i colpi), e se smetti di uccidere la musica scende un passo alla volta. Nei sotterranei non martella più per tutto il piano.",
        "Più sfere: a ogni colpo i nemici perdono il doppio delle sferette di benzina e batteria, la sfera rossa cura il 5%, gli zombie delle orde ne lasciano più spesso e quello che distruggi rende di più (un palazzo crollato vale un pieno).",
        "Circa un terzo di nemici in meno all'aperto, nelle orde, negli edifici e nella metropolitana, e ognuno vale più esperienza: si sale di livello allo stesso ritmo.",
      ],
      en: [
        "On the title menu the song now plays in full right away, with every instrument, even when you come back from a game; on the pause menu the level's song keeps going.",
        "The layered music changes order: when things are calm only the bass plays, with a few enemies around the drums come in, then the guitar, then everything else.",
        "The guitar and the full track only come in on a kill streak (3 quick kills for the guitar, 6 for the full track; against the boss your hits count too), and if you stop killing the music steps down one layer at a time. Underground it no longer pounds for the whole floor.",
        "More orbs: every hit makes enemies drop twice as many fuel and battery orbs, the red orb heals 5%, horde zombies drop them more often and whatever you destroy pays more (a collapsed building is worth a full tank).",
        "About a third fewer enemies outdoors, in hordes, in buildings and in the metro, and each one is worth more experience: you level up at the same pace.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-distruzione",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Si spacca tutto: ostacoli e palazzi distruttibili, e niente più burroni", en: "Everything breaks: destructible obstacles and buildings, and no more ravines" },
    punti: {
      it: [
        "Ogni colpo di Ciccio (motosega, tirapugni, slam, bomba H, Gatling, missili, fucili e Cetriolone) rompe quello che tocca: alberi, lampioni, pensiline, panchine, macerie e rottami saltano in aria con un lampo e una nuvola di polvere, all'aperto come negli edifici abbandonati e nella metropolitana, e lasciano detriti a terra.",
        "Anche i palazzi si abbattono: colpendone le pareti si riempiono di crepe e alla fine crollano in un mare di macerie, con polvere, onda d'urto e lo schermo che trema. Con la Gatling una casa bassa cade in una decina di secondi, un grattacielo in mezzo minuto.",
        "Quello che rompi ti ripaga: metà benzina e metà batteria. Un oggetto piccolo vale circa un decimo del serbatoio, uno grande un quinto, un palazzo quasi un pieno, in 10-14 sferette.",
        "Restano in piedi i palazzi con la porta di un edificio abbandonato, l'ingresso della metropolitana, casse, commercianti, sirene, scale e tutto il laboratorio iniziale. Quello che hai distrutto resta distrutto anche nei salvataggi.",
        "Le fessure dei terremoti non ci sono più: niente più cadute nei burroni, la città si gira tutta a piedi.",
      ],
      en: [
        "Every Cheech attack (chainsaw, brass knuckles, slam, H-bomb, Gatling, missiles, shotguns and the Big Cucumber) breaks whatever it hits: trees, street lamps, bus shelters, benches, rubble and wrecks blow apart in a flash and a cloud of dust, outdoors as well as in abandoned buildings and metro stations, and leave debris on the ground.",
        "Buildings come down too: hit their walls and they crack more and more until they collapse into a sea of rubble, with dust, a shockwave and the screen shaking. With the Gatling a low house falls in about ten seconds, a skyscraper in half a minute.",
        "What you break pays you back: half fuel and half battery. A small object is worth about a tenth of the tank, a big one a fifth, a building almost a full tank, in 10-14 orbs.",
        "Buildings with the door of an abandoned building, metro entrances, chests, traders, sirens, stairs and the whole starting lab stay standing. What you destroy stays destroyed in your saves too.",
        "The earthquake fissures are gone: no more falling into ravines, you can walk the whole city.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-fucile-a-pompa",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Il fucile a pompa ora spacca: più potente, più rumoroso, con rinculo", en: "The pump shotgun now hits like a truck: stronger, louder, with recoil" },
    punti: {
      it: [
        "Ogni colpo è un boato: uno schiocco secco, un corpo profondo e un sub-basso che rimbomba per quasi un secondo, poi due scatti pesanti della pompa. I fucili dei nemici e del boss hanno di nuovo il loro suono.",
        "La rosa è più grossa: 12 pallini spessi invece di 7, una grande fiammata alla bocca che illumina il terreno, fumo che sale e scintille dove i pallini finiscono la corsa o sbattono contro un muro.",
        "L'arma scatta indietro e in alto e torna, lo schermo trema di più, il controller ha la sua vibrazione e Ciccio arretra di qualche passo col rinculo, anche in aria.",
        "Fa più male (4,2 volte un colpo di motosega da vicino, invece di 3) e spinge più lontano, ma consuma più benzina: 13 a colpo invece di 8. Cadenza, gittata e apertura restano uguali.",
      ],
      en: [
        "Every shot is a roar: a sharp crack, a deep body and a sub-bass that rumbles for almost a second, then two heavy pump clacks. Enemy and boss shotguns get their own sound back.",
        "The spread is bigger: 12 thick pellets instead of 7, a huge muzzle flash that lights up the ground, rising smoke, and sparks where the pellets end their flight or hit a wall.",
        "The gun kicks back and up and settles again, the screen shakes harder, the controller gets its own rumble, and Cheech is pushed back a few steps by the recoil, in mid-air too.",
        "It hits harder (4.2 times a chainsaw hit up close, instead of 3) and knocks enemies farther, but burns more fuel: 13 per shot instead of 8. Fire rate, range and spread stay the same.",
      ],
    },
  },
  {
    id: "2026-11-11-ciccio-musica-a-strati",
    data: "2026-11-11",
    progetto: "ciccio",
    titolo: { it: "Musica che cresce con l'azione: canzoni intere, dalla chitarra sola al brano completo", en: "Music that grows with the action: whole songs, from a lone guitar to the full track" },
    punti: {
      it: [
        "Le canzoni del gioco (menù, tutorial, città, sotterranei e boss) ora suonano intere, dall'inizio alla fine, e poi ripartono da capo, invece di ripetere solo un pezzo.",
        "Quanti strumenti senti dipende da quanto si mena: nella calma c'è solo la chitarra, con qualche nemico entra il basso, in pieno combattimento la batteria e, nei momenti più duri (boss, élite, Frenesia, vita agli sgoccioli o tanti nemici addosso), tutto il resto: synth, tastiere, voci e fiati, cioè il brano completo.",
        "Ogni posto tiene la sua canzone anche quando è tutto tranquillo, e contro il boss la musica parte già con chitarra e basso.",
        "Nel browser l'audio va a 32 kHz, così le canzoni intere occupano meno memoria; il primo caricamento è un po' più lungo.",
      ],
      en: [
        "The game's songs (menu, tutorial, city, dungeons and bosses) now play in full, from start to finish, and then start over, instead of repeating just one section.",
        "How many instruments you hear depends on how hard you're fighting: when it's quiet there's only the guitar, with a few enemies the bass comes in, in a full fight the drums, and in the toughest moments (bosses, elites, Frenzy, health running out or lots of enemies on you) everything else: synths, keyboards, vocals and horns, that is the full track.",
        "Every place keeps its own song even when things are calm, and against a boss the music starts with guitar and bass already playing.",
        "In the browser audio runs at 32 kHz, so the whole songs take less memory; the first load takes a little longer.",
      ],
    },
  },
  {
    id: "2026-11-10-ciccio-sotterranei",
    data: "2026-11-10",
    progetto: "ciccio",
    titolo: { it: "Sotterranei più divertenti: meno nemici, un custode per piano e bidoni di benzina", en: "Better dungeons: fewer enemies, a keeper on every floor and fuel drums" },
    punti: {
      it: [
        "Negli edifici abbandonati e nella metropolitana i nemici sono circa la metà: i corridoi sono vuoti e qualche stanza pure, così fra uno scontro e l'altro si respira. In cambio là sotto ogni nemico dà il 50% di esperienza in più.",
        "Ogni piano, tranne l'ultimo, ha un custode: un élite che sta nella stanza delle scale e le tiene chiuse con una saracinesca. Lo trovi seguendo il lucchetto rosso sulla minimappa; quando lo abbatti le scale si aprono e lui lascia un pieno di benzina.",
        "Nei sotterranei ci sono i bidoni di benzina, rossi con le fasce gialle: due o tre per piano, più uno all'ingresso dell'arena del boss. Si rompono con un colpo qualsiasi e lasciano mezzo serbatoio in sfere arancioni.",
        "Là sotto le sfere arancioni dei nemici colpiti valgono di più (3 invece di 2) e tutte le sfere restano a terra 15 secondi invece di 8.",
        "I salvataggi di prima funzionano: se ne riprendi uno a metà di un piano, quel piano ha le scale già aperte.",
      ],
      en: [
        "Abandoned buildings and metro stations now hold about half the enemies: corridors are empty and so are some rooms, so you get a breather between fights. In return every enemy down there gives 50% more experience.",
        "Every floor but the last has a keeper: an elite who stands in the stairs room and keeps the stairs shut behind a roller shutter. Follow the red padlock on the minimap to find him; take him down and the stairs open, and he drops a full tank of fuel.",
        "Dungeons now have fuel drums, red with yellow bands: two or three per floor, plus one at the entrance of the boss arena. Any hit breaks them, and they spill half a tank in orange orbs.",
        "Down there the orange orbs from the enemies you hit are worth more (3 instead of 2), and all orbs stay on the ground for 15 seconds instead of 8.",
        "Older saves still work: if you resume one in the middle of a floor, that floor's stairs are already open.",
      ],
    },
  },
  {
    id: "2026-11-10-ciccio-armi-dei-boss",
    data: "2026-11-10",
    progetto: "ciccio",
    titolo: { it: "Tre armi nuove dai boss: fucile a pompa, plasma e Cetriolone", en: "Three new weapons from the bosses: shotgun, plasma and the Big Cucumber" },
    punti: {
      it: [
        "I primi tre boss che sconfiggi nei sotterranei ora lasciano un'arma da fuoco: il primo il fucile a pompa, il secondo il fucile al plasma, il terzo il Cetriolone. Se li avevi già sconfitti, le armi ti aspettano al prossimo caricamento.",
        "Il fucile a pompa spara una rosa a corto raggio che fa più male da vicino; il fucile al plasma spara sfere verdi che fanno parecchi danni ed esplodono; il Cetriolone è un cannone che accende un raggio laser verde gigantesco: chi ci finisce dentro sparisce all'istante (i boss li brucia soltanto).",
        "Tutte e tre consumano benzina. Il Cetriolone la consuma tutta: il raggio resta acceso finché ce n'è.",
        "Le impugni al posto della motosega con la croce del controller (sinistra pompa, destra plasma, giù Cetriolone; da tastiera 1, 2 e 3) e spari col tasto dell'attacco; premendo di nuovo la stessa freccia torna la motosega. Quando raccogli un'arma il gioco ti spiega come si usa. Su telefoni e tablet ci sono tre tasti piccoli in alto a sinistra.",
        "Nel laboratorio iniziale le istruzioni non stanno più in un riquadro in alto: sono una striscia bassa in fondo allo schermo, che lascia vedere la scena.",
        "Col controller ora si può dare Avanti e Salta nel laboratorio: tieni premuto A (il salto) finché la barra si riempie. Da tastiera vale il tasto del salto.",
      ],
      en: [
        "The first three bosses you beat underground now drop a firearm: the first the pump shotgun, the second the plasma rifle, the third the Big Cucumber. If you had already beaten them, the weapons are waiting for you the next time you load your game.",
        "The pump shotgun fires a short-range spread that hurts more up close; the plasma rifle fires green orbs that deal heavy damage and explode; the Big Cucumber is a cannon that switches on a giant green laser beam: whoever gets caught in it is gone instantly (bosses only get burned).",
        "All three burn fuel. The Big Cucumber burns all of it: the beam stays on as long as there is any left.",
        "You hold them in place of the chainsaw with the controller's D-pad (left shotgun, right plasma, down Big Cucumber; 1, 2 and 3 on the keyboard) and fire with the attack button; press the same arrow again to go back to the chainsaw. When you pick up a weapon the game explains how to use it. On phones and tablets there are three small buttons at the top left.",
        "In the opening lab the instructions no longer sit in a box at the top: they are a low strip at the bottom of the screen, so you can see the scene.",
        "With a controller you can now give Next and Skip in the lab: hold A (jump) until the bar fills up. On the keyboard the jump key does the same.",
      ],
    },
  },
  {
    id: "2026-11-10-ciccio-laboratorio-web",
    data: "2026-11-10",
    progetto: "ciccio",
    titolo: { it: "Il laboratorio iniziale anche nel browser e sul telefono", en: "The opening lab in the browser and on your phone too" },
    punti: {
      it: [
        "Anche qui sul sito una nuova partita può cominciare dal laboratorio sotterraneo: Ciccio esce dalla capsula criogenica e impara una cosa per stanza, trovando le armi strada facendo, fino al montacarichi che porta in città. Chi conosce già il gioco può saltarlo.",
        "Su telefoni e tablet il laboratorio spiega i tasti a schermo: all'inizio c'è solo il Pugno, poi Attacco, Slam e Gatling compaiono quando trovi l'arma. Torcia, salto, parata e piastre di kevlar Ciccio li fa da solo, e il laboratorio te lo dice al momento giusto.",
        "Il vecchio tutorial giocabile del menù non c'è più: lo sostituisce il laboratorio. Il tutorial a pagine resta.",
      ],
      en: [
        "Here on the site too, a new game can start in the underground lab: Cheech crawls out of the cryo pod and learns one thing per room, finding his weapons along the way, up to the freight elevator to the city. If you already know the game you can skip it.",
        "On phones and tablets the lab teaches the on-screen buttons: at first there's only Punch, then Attack, Slam and Gatling appear when you find the weapon. Flashlight, jumping, parrying and the Kevlar plates Cheech handles by himself, and the lab tells you so at the right moment.",
        "The old playable tutorial in the menu is gone: the lab replaces it. The page-by-page tutorial stays.",
      ],
    },
  },
  {
    id: "2026-11-10-ciccio-musica-calma",
    data: "2026-11-10",
    progetto: "ciccio",
    titolo: { it: "La musica del tutorial nei momenti di calma", en: "The tutorial music in the quiet moments" },
    punti: {
      it: [
        "In tutti i livelli, all'aperto e nei sotterranei, quando non combatti da un po' (5 secondi di calma piena) torna la canzone del tutorial, con chitarra e basso. Appena arrivano i nemici riparte la musica del posto, in un attimo.",
        "Arrivando in un posto nuovo si parte con la musica della calma; l'arena del boss resta com'è.",
        "Tornando al menù dalla partita la musica non si interrompe: continua quella del gioco, più tranquilla.",
      ],
      en: [
        "In every level, outdoors and underground, when you haven't fought for a while (5 seconds of full calm) the tutorial song comes back, with guitar and bass. As soon as enemies show up the music of the place kicks back in, instantly.",
        "When you reach a new place the calm music plays first; the boss arena stays as it is.",
        "Going back to the menu from a game, the music doesn't stop: the game's song keeps playing, calmer.",
      ],
    },
  },
  {
    id: "2026-11-10-ciccio-tirapugni",
    data: "2026-11-10",
    progetto: "ciccio",
    titolo: { it: "Il pugno col tirapugni e la raffica A-TATATATA", en: "Brass knuckles and the A-TATATATA barrage" },
    punti: {
      it: [
        "Su R2 (da tastiera V) ora c'è il pugno: Ciccio sferra un cazzottone con un tirapugni a tre punte di ferro. È lento e arriva solo ai nemici attaccati a te, ma picchia forte e li sbalza via; costa batteria ma niente benzina. Ce l'hai da subito, anche nel tutorial. La modalità focus non c'è più.",
        "Con la Frenesia scatenata il pugno diventa una raffica: Ciccio aggancia un nemico, gli scatta addosso e lo tempesta di pugni urlando A-TATATATA, poi lo sbalza via con un montante. Durante la raffica niente gli fa male.",
        "Ogni colpo di motosega ora consuma un po' di benzina (con la Frenesia niente): se il serbatoio è vuoto si va avanti a pugni. Sugli schermi touch c'è il nuovo tasto Pugno sopra Attacco.",
      ],
      en: [
        "R2 (V on the keyboard) is now a punch: Cheech throws a haymaker with brass knuckles topped by three iron spikes. It's slow and only reaches the enemies right next to you, but it hits hard and sends them flying; it costs battery but no fuel. You have it from the start, tutorial included. Focus mode is gone.",
        "During an unleashed Frenzy the punch becomes a barrage: Cheech locks onto an enemy, rushes at it and pounds it screaming A-TATATATA, then sends it flying with an uppercut. Nothing can hurt him during the barrage.",
        "Every chainsaw strike now burns a little fuel (none during the Frenzy): when the tank is empty, keep going with your fists. On touch screens there's a new Punch button above Attack.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-frenesia-l1",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Frenesia su L1 + R1, bomba H su L2 + R2", en: "Frenzy on L1 + R1, H-bomb on L2 + R2" },
    punti: {
      it: [
        "La Frenesia ora si scatena con L1 + R1 insieme (da tastiera L + J), non più con L2 + R1: il colpo potente su L2 parte sempre subito.",
        "A Frenesia piena la Gatling aspetta un attimo prima di sparare, così premendo L1 e R1 non sprechi colpi né benzina. Sugli schermi touch resta il tasto Frenesia.",
        "La bomba H passa su L2 + R2 in aria (da tastiera K + V), non più L1 + R2. Con una bomba nella cintura lo slam di L2 in aria aspetta un attimo, così la bomba parte senza sprecare benzina; sugli schermi touch resta il tasto Bomba H.",
      ],
      en: [
        "Frenzy is now unleashed with L1 + R1 together (L + J on the keyboard) instead of L2 + R1: the power strike on L2 always fires right away.",
        "With a full Frenzy bar the Gatling waits a moment before firing, so pressing L1 and R1 doesn't waste shots or fuel. On touch screens the Frenzy button stays.",
        "The H-bomb moves to L2 + R2 in mid-air (K + V on the keyboard) instead of L1 + R2. With a bomb in your belt the L2 slam in mid-air waits a moment, so the bomb goes off without wasting fuel; on touch screens the H-bomb button stays.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-musica-tutorial",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Il tutorial ha la sua musica", en: "The tutorial gets its own music" },
    punti: {
      it: [
        "Il tutorial ha una canzone tutta sua, a 104 BPM: qui sul sito suona nel tutorial giocabile, nella versione per PC nel laboratorio iniziale.",
        "Come le altre è a strati e segue l'azione: solo la chitarra mentre leggi cosa fare, poi entrano basso e batteria quando arrivano i nemici. Nell'arena del Guardiano del laboratorio resta la musica del boss.",
        "Il giro è più corto di quello delle altre canzoni, così nel browser occupa circa metà della memoria; si carica solo se giochi il tutorial.",
      ],
      en: [
        "The tutorial has a song of its own, at 104 BPM: here on the site it plays in the playable tutorial, in the PC version in the opening lab.",
        "Like the others it comes in layers and follows the action: just the guitar while you read what to do, then bass and drums kick in when the enemies show up. The Lab Warden's arena keeps the boss music.",
        "The loop is shorter than the other songs', so in the browser it takes about half the memory, and it only loads if you play the tutorial.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-laboratorio",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Si comincia dal laboratorio sotterraneo", en: "It all starts in the underground lab" },
    punti: {
      it: [
        "Nella versione per PC (itch.io) una nuova partita comincia in un laboratorio sotterraneo abbandonato, buio, con le luci d'emergenza rosse e pieno di morti e di sangue: Ciccio esce da una capsula criogenica e si fa strada fino al montacarichi che porta in città.",
        "Il laboratorio fa da tutorial: 13 stanze e corridoi in fila, ognuno con una cosa sola da imparare (camminare, la torcia, il salto, la motosega, la parata, la schivata, il bazooka, la Gatling, lo scudo, lo slam, la bomba H, la Frenesia, i livelli e lo zaino), e le armi si trovano strada facendo.",
        "Prima del montacarichi c'è il primo mini-boss, il Guardiano del laboratorio. Se cadi riparti dall'inizio della stanza senza perdere niente, e la partita si salva a ogni stanza superata.",
        "Chi conosce già il gioco può saltarlo: dopo lo slot si sceglie Inizia dal laboratorio o Salta l'introduzione, e c'è Salta il laboratorio nel menù di pausa. Qui sul sito per ora si parte ancora in città, con il tutorial giocabile.",
      ],
      en: [
        "In the PC version (itch.io) a new game starts in an abandoned underground lab, dark, lit by red emergency lights and full of corpses and blood: Cheech crawls out of a cryo pod and fights his way to the freight elevator up to the city.",
        "The lab is the tutorial: 13 rooms and corridors in a row, each with one thing to learn (walking, the flashlight, jumping, the chainsaw, parrying, dodging, the bazooka, the Gatling, the shield, the slam, the H-bomb, Frenzy, levels and the bag), and you find your weapons along the way.",
        "Before the elevator waits the first mini-boss, the Lab Warden. If you fall you start again from the beginning of the room without losing anything, and the game saves after every room you clear.",
        "Already know the game? Skip it: after the save slot you choose Start in the lab or Skip the intro, and Skip the lab is in the pause menu. Here on the site you still start in the city for now, with the playable tutorial.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-tregue",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Musica del boss, tregue e Gatling su L1", en: "Boss music, truces and the Gatling on L1" },
    punti: {
      it: [
        "Nell'arena del boss parte finalmente la sua musica, anche nel browser; sconfitto il boss torna quella del sotterraneo.",
        "In città i combattimenti non vanno più avanti senza sosta: dopo un po' che combatti, e dopo ogni orda, arriva una tregua di quasi un minuto senza nemici nuovi né orde, segnata da un avviso all'inizio e uno alla fine.",
        "L'avviso della benzina compare appena sta per finire, non più solo quando un attacco resta a secco.",
        "Benzina e batteria si consumano il doppio: colpi potenti, slam, missili, Gatling, attacchi, schivate e salti vanno dosati.",
        "Sul controller la Gatling passa su L1 e il colpo potente su L2. Le bombe H cadono il doppio delle volte dai nemici e il boss ne lascia due.",
      ],
      en: [
        "The boss arena finally plays its own music, in the browser too; once the boss is down the dungeon music comes back.",
        "Fights in the city no longer go on nonstop: after a while of fighting, and after every horde, comes a truce of almost a minute with no new enemies or hordes, with a tip when it starts and one when it ends.",
        "The fuel tip shows up as soon as it's running low, not only when an attack fails for lack of it.",
        "Fuel and battery drain twice as fast: power strikes, slams, missiles, the Gatling, attacks, dodges and jumps all need to be rationed.",
        "On the controller the Gatling moves to L1 and the power strike to L2. Enemies drop H-bombs twice as often and the boss leaves two.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-avvisi",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Avvisi in partita e livelli più graduali", en: "In-game tips and slower leveling" },
    punti: {
      it: [
        "Nuovi avvisi sotto il pannello in alto a sinistra: benzina finita (con il consiglio di raccogliere le sfere arancioni), Gatling surriscaldata, scudo pronto, Frenesia pronta e nuovo oggetto da usare nello zaino. Si possono spegnere in Opzioni.",
        "Quando nello zaino c'è un oggetto migliore di quello che indossi, o un libro da leggere, il numero sullo zaino diventa arancione con un punto esclamativo.",
        "Si sale di livello più piano: serve circa il doppio dell'esperienza, così ogni livello pesa di più. Nei salvataggi la barra dell'esperienza resta riempita nella stessa parte.",
        "La scritta della sconfitta non esce più dallo schermo: \"Sconfitto!\" in grande e sotto, più piccolo, quanti rottami hai perso.",
      ],
      en: [
        "New tips below the panel in the top left: out of fuel (with a reminder to pick up the orange orbs), Gatling overheated, shield ready, Frenzy ready and new item to use in your bag. You can turn them off in Options.",
        "When your bag holds an item better than the one you're wearing, or a book to read, the number on the bag turns orange with an exclamation mark.",
        "Leveling up is slower: it takes about twice the experience, so every level counts more. In your saves the experience bar stays filled by the same share.",
        "The defeat message no longer spills off the screen: \"Defeated!\" in big letters and, smaller underneath, how much scrap you lost.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-bilanciamento",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Ciccio è meno invincibile, i nemici resistono di più", en: "Cheech is less invincible, enemies last longer" },
    punti: {
      it: [
        "Ciccio parte più debole: meno vita (80 invece di 100), meno benzina (40 invece di 60), meno batteria (80 invece di 100) e più lenta a ricaricarsi, due bombe H invece di tre e due colpi potenti di fila invece di tre.",
        "Motosega, missili e Gatling fanno meno danni, e la Frenesia dura 4 secondi e raddoppia i danni invece di triplicarli. Per abbattere un nemico serve circa un terzo dei colpi in più, e la Gatling non spazza più via tutto in un attimo.",
        "La vita dei nemici non è più a segmenti: è una barra continua, come la tua, e ogni colpo la accorcia esattamente del danno che fai, quello che vedi nei numeri.",
        "Le sferette lasciate dai nemici danno un po' meno benzina, batteria e vita. I salvataggi restano validi: i personaggi già creati prendono i nuovi valori, con i potenziamenti scelti.",
      ],
      en: [
        "Cheech starts weaker: less health (80 instead of 100), less fuel (40 instead of 60), less battery (80 instead of 100) that recharges more slowly, two H-bombs instead of three and two power strikes in a row instead of three.",
        "The chainsaw, missiles and the Gatling deal less damage, and Frenzy lasts 4 seconds and doubles your damage instead of tripling it. Taking down an enemy takes about a third more hits, and the Gatling no longer wipes everything out in a flash.",
        "Enemy health is no longer split into segments: it's a smooth bar, like yours, and every hit shortens it by exactly the damage you deal, the one you see in the numbers.",
        "The orbs enemies drop give a little less fuel, battery and health. Your saves still work: existing characters get the new values, with the upgrades they already picked.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-gatling-calore",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "La Gatling scotta, e si salva quando vuoi", en: "The Gatling runs hot, and you can save anytime" },
    punti: {
      it: [
        "La Gatling Gun ora consuma molta più benzina a ogni colpo e ogni colpo fa meno danno: è un'arma da usare a raffiche, non da tenere sempre premuta.",
        "Si surriscalda: dopo una quarantina di colpi di fila diventa rovente, fuma, smette di sparare e deve raffreddarsi del tutto prima di ripartire. Il calore si vede sull'arma, che diventa rossa, e in una barra nella sua casella (sul telefono, un anello attorno al tasto).",
        "Nuovo potenziamento a ogni livello: \"Gatling: colpi prima di surriscaldarsi +25%\", per una Gatling più resistente che si scalda più piano.",
        "Si salva in qualsiasi momento: dal menù di pausa anche con i nemici addosso, durante una sfida o in pieno salto, e il salvataggio automatico non aspetta più che la zona sia tranquilla.",
      ],
      en: [
        "The Gatling Gun now burns a lot more fuel per shot and each shot deals less damage: it's a weapon for bursts, not for holding the trigger down.",
        "It overheats: after about forty shots in a row it gets red hot, smokes, stops firing and has to cool down completely before it starts again. You can see the heat on the gun, which turns red, and in a bar in its slot (on phones, a ring around the button).",
        "New level-up upgrade: \"Gatling: shots before overheating +25%\", for a tougher Gatling that heats up slower.",
        "You can save at any moment: from the pause menu even with enemies all over you, during a challenge or mid-jump, and the autosave no longer waits for things to calm down.",
      ],
    },
  },
  {
    id: "2026-11-09-sito-indirizzi",
    data: "2026-11-09",
    progetto: "sito",
    titolo: { it: "Un solo indirizzo per ogni pagina", en: "One address for every page" },
    punti: {
      it: [
        "Gli indirizzi con la barra finale (per esempio /en/devlog/) ora portano alla pagina giusta invece di dare \"pagina non trovata\".",
        "Il vecchio indirizzo /contatti porta a /contattami, e la pagina non trovata risponde davvero \"non trovata\" anche ai motori di ricerca: così Google non vede più pagine doppie.",
      ],
      en: [
        "Addresses with a trailing slash (for example /en/devlog/) now lead to the right page instead of \"page not found\".",
        "The old /contatti address now leads to /contattami, and the not-found page really answers \"not found\" to search engines too, so Google no longer sees duplicate pages.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-gatling",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "Gatling Gun, colpi potenti a raffica e Frenesia esplosiva", en: "Gatling Gun, nonstop power strikes and an explosive Frenzy" },
    punti: {
      it: [
        "Nuova arma: la Gatling Gun su L2. Tenendola premuta le canne girano e sparano una raffica continua di traccianti, con un lampo diverso a ogni colpo; ogni colpo consuma un po' di carburante.",
        "Il colpo potente passa su L1 e non si carica più: tenendolo premuto Ciccio concatena colpi potenti a ripetizione, ma ognuno costa molta più benzina. In aria L1 fa lo slam; la bomba H resta L2 + R2.",
        "Niente più tasto per parare: quando stai fermo Ciccio para da solo, come già succedeva nella versione touch.",
        "Lo scudo di kevlar ora regge 3 colpi e, finché è alzato, niente ti fa male. La Frenesia si scatena con un urlo, gli occhi rossi e un'onda rossa che sbalza via tutti i nemici attorno.",
        "In giro ci sono molti più nemici, e chi prende la mira per sparare non fa più nessun suono di avviso. Sulla mappa non ci sono più le spunte verdi dei posti ripuliti.",
        "Sul telefono: un tasto Gatling, e il tasto Bomba H ora fa da solo tutti i salti e sgancia la bomba dal punto più alto.",
      ],
      en: [
        "New weapon: the Gatling Gun on L2. Hold it and the barrels spin up and fire a nonstop stream of tracers, with a different muzzle flash at every shot; each shot burns a little fuel.",
        "The power strike moves to L1 and no longer charges: hold it and Cheech chains power strikes over and over, but each one burns a lot more fuel. In mid-air L1 does the slam; the H-bomb stays on L2 + R2.",
        "No more parry button: when you stand still Cheech parries by himself, just like in the touch version.",
        "The Kevlar shield now takes 3 hits and, while it's up, nothing can hurt you. Frenzy now kicks off with a scream, red eyes and a red blast that throws back every enemy around.",
        "There are many more enemies on the streets, and gunmen no longer make a warning sound when they take aim. The green checks on cleared places are gone from the map.",
        "On phones: a Gatling button, and the H-bomb button now does all the jumps by itself and drops the bomb from the highest point.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio-musica-browser",
    data: "2026-11-09",
    progetto: "ciccio",
    titolo: { it: "La musica si accende anche nel browser", en: "Music is on in the browser too" },
    punti: {
      it: [
        "Ciccio Massacro qui sul sito ora parte con la musica accesa, come nella versione per PC: chitarra quando è calmo, basso quando i nemici si avvicinano, batteria quando la rissa esplode. Si regola o si spegne da Opzioni → Musica, e chi l'aveva già scelta tiene la sua scelta.",
        "Provandola nel browser abbiamo trovato e corretto due problemi: alla fine di ogni giro della canzone c'era un piccolo buco e gli strati ripartivano sfasati, e il colpo di rullante che annuncia la batteria poteva cadere fuori tempo. Ora gli strati girano senza pause e restano allineati, e il rullante cade sul battere.",
        "La musica non rallenta il gioco; nel browser occupa un po' di memoria in più, quindi se su un telefono vecchio la pagina fatica, spegnerla da Opzioni aiuta.",
      ],
      en: [
        "Cheech Carnage here on the site now starts with the music on, just like the PC version: guitar when it's calm, bass when enemies close in, drums when the brawl breaks out. You can adjust it or turn it off from Options → Music, and if you'd already picked a setting it stays as you left it.",
        "Testing it in the browser we found and fixed two problems: at the end of every pass through the song there was a short gap and the layers came back out of sync, and the snare fill that brings in the drums could land off the beat. Now the layers loop without pauses and stay in sync, and the fill lands on the downbeat.",
        "The music doesn't slow the game down; in the browser it takes a bit more memory, so if the page struggles on an older phone, turning it off from Options helps.",
      ],
    },
  },
  {
    id: "2026-11-08-ciccio-musica-strati",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Arriva la musica a strati", en: "Layered music is here" },
    punti: {
      it: [
        "Ciccio Massacro ha la sua colonna sonora: canzoni originali divise in strati che seguono l'azione. Quando è tutto calmo suona solo la chitarra, quando i nemici si avvicinano entra il basso, e quando la rissa esplode parte la batteria, preceduta da un colpo di rullante.",
        "Una canzone per il menù, una per le strade e una per edifici e metropolitana: cambiando posto la musica sfuma sotto la schermata di caricamento e parte quella nuova. Quando l'azione cala, gli strati sfumano dopo qualche secondo di calma.",
        "Orde, élite, boss, poca vita e la Frenesia fanno salire la musica al massimo; in pausa continua più bassa.",
        "Nella versione per PC è accesa; qui nel browser per ora parte spenta e si accende da Opzioni → Musica, finché non avremo finito di provarla su computer e telefoni.",
      ],
      en: [
        "Cheech Carnage has its own soundtrack: original songs split into layers that follow the action. When things are calm only the guitar plays, when enemies close in the bass comes in, and when the brawl breaks out the drums kick in after a quick fill.",
        "One song for the menu, one for the streets and one for buildings and the subway: when you change place the music fades under the loading screen and the new one starts. When the action dies down, the layers fade out after a few calm seconds.",
        "Hordes, elites, bosses, low health and Frenzy push the music to the top; when paused it keeps playing, quieter.",
        "It's on in the PC version; here in the browser it starts off for now and you can turn it on from Options → Music, until we've finished testing it on computers and phones.",
      ],
    },
  },
  {
    id: "2026-11-08-ciccio-arene-grandi",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Più spazio e più nemici", en: "More room, more enemies" },
    punti: {
      it: [
        "La città si allarga: viali, strade e isolati più larghi, piazze più frequenti, vicoli da due rombi e niente più passaggi da uno. Gli ostacoli non sono più ammassati: fra uno e l'altro si passa sempre.",
        "Edifici e metropolitana più spaziosi: stanze più grandi, corridoi e porte larghi tre rombi, pilastri più distanziati, banchine e passerelle più larghe e arene dei boss più grandi. Crolli e macerie non chiudono più le porte.",
        "Più nemici deboli da falciare: in strada ce ne sono di più a ogni livello, le orde arrivano fino a 90 zombie con 50 in campo insieme (su telefoni e tablet un po' meno) e le stanze degli edifici sono più affollate.",
        "Le piazze delle sirene sono più ampie, per le sfide di sopravvivenza in mezzo all'orda.",
        "Le partite salvate si caricano come prima; la mappa scoperta riparte da zero, perché la città è cambiata.",
      ],
      en: [
        "The city opens up: wider avenues, streets and blocks, more squares, two-tile alleys and no more one-tile passages. Obstacles are no longer piled up: there is always a way between them.",
        "Roomier buildings and subway: bigger rooms, corridors and doors three tiles wide, pillars further apart, wider platforms and walkways and bigger boss arenas. Collapses and rubble no longer block the doors.",
        "More weak enemies to mow down: more of them on the streets at every level, hordes of up to 90 zombies with 50 on the field at once (a little fewer on phones and tablets) and more crowded rooms inside buildings.",
        "Siren squares are larger, for survival challenges in the middle of the horde.",
        "Saved games load as before; the explored map starts over, because the city has changed.",
      ],
    },
  },
  {
    id: "2026-11-08-ciccio-frenesia-buff",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Frenesia scatenata e gioco più fluido", en: "Frenzy unleashed and a smoother game" },
    punti: {
      it: [
        "La Frenesia cambia: a barra piena L1 + R1 (o il tasto Frenesia sul touch) non ferma più il tempo per una raffica automatica. Per 5 secondi Ciccio corre, mena la motosega e fa danni tre volte tanto, e sei tu a guidarlo nella mischia.",
        "Mentre la Frenesia è scatenata i colpi di motosega non consumano batteria; la barra si svuota man mano e i secondi rimasti si vedono in basso a destra.",
        "Il potenziamento della Frenesia ora dà un secondo in più ogni volta; quelli già presi nelle partite salvate valgono subito come secondi.",
        "Più fluidità con tanti nemici: meno sangue e meno pezzi di corpo a terra, sfere d'esperienza più grandi e meno numerose, e il gioco ridisegna solo quello che serve.",
      ],
      en: [
        "Frenzy has changed: with a full bar, L1 + R1 (or the Frenzy button on touch screens) no longer stops time for an automatic flurry. For 5 seconds Cheech runs, swings his chainsaw and deals damage three times as much, and you steer him through the brawl.",
        "While Frenzy is unleashed chainsaw strikes use no battery; the bar drains as you go and the seconds left show in the bottom right.",
        "The Frenzy upgrade now adds one extra second each time; the ones already taken in saved games count as seconds right away.",
        "Smoother with lots of enemies: less blood and fewer body parts on the ground, bigger and fewer experience orbs, and the game only redraws what it needs to.",
      ],
    },
  },
  {
    id: "2026-11-08-ciccio-sfere-rosse",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Ci si cura uccidendo: arrivano le sfere rosse", en: "Heal by killing: red orbs are here" },
    punti: {
      it: [
        "Ogni nemico abbattuto lascia una sfera rossa che vola verso Ciccio e cura il 5% della vita: per restare vivi bisogna continuare a uccidere.",
        "Kit medici, taniche e batterie di ricambio non cadono più da nemici, casse, sfide e orde: carburante e batteria tornano con le sferette arancioni e verdi che i nemici perdono a ogni colpo.",
        "Via i potenziamenti \"Il kit medico cura +20%\" e \"La tanica ridà +20%\"; le partite salvate si caricano come prima.",
        "Solo élite e boss alzano la guardia: i nemici normali non parano più i colpi di motosega.",
      ],
      en: [
        "Every enemy you take down drops a red orb that flies to Cheech and heals 5% of his health: to stay alive you have to keep killing.",
        "Medkits, fuel cans and spare batteries no longer drop from enemies, crates, challenges and hordes: fuel and battery come back with the orange and green orbs enemies drop on every hit.",
        "The \"Medkit heals +20%\" and \"Fuel can refills +20%\" upgrades are gone; saved games load just like before.",
        "Only elites and bosses raise their guard: regular enemies no longer block chainsaw strikes.",
      ],
    },
  },
  {
    id: "2026-11-08-ciccio-musica-spenta",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Musica in pausa", en: "Music on hold" },
    punti: {
      it: [
        "La musica di Ciccio Massacro per ora è spenta: nel browser faceva scattare il gioco e si sentiva male. Tornerà, fatta meglio.",
      ],
      en: [
        "Cheech Carnage's music is switched off for now: in the browser it made the game stutter and sounded bad. It will be back, done better.",
      ],
    },
  },
  {
    id: "2026-11-08-ciccio-musica",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Arriva la musica: il tema di Ciccio segue l'azione", en: "Music is here: Cheech's theme follows the action" },
    punti: {
      it: [
        "Il gioco ha la sua musica: il tema di Ciccio Massacro, che non si ferma mai e cambia con quello che succede.",
        "Nel menù suona la parte calma, solo chitarra; iniziando una partita partono l'intro e poi la parte ritmata.",
        "Quando lo scontro si fa frenetico (tanti nemici addosso, un'orda, il boss, poca vita) un fill di batteria porta alla parte più forte, che torna quella ritmata a fine frase quando l'azione cala.",
        "Cadendo parte la chiusura del brano; in pausa la musica continua più bassa.",
        "Il volume della musica si sceglie in Opzioni.",
      ],
      en: [
        "The game has its own music: the Cheech Carnage theme, which never stops and changes with what's happening.",
        "The menu plays the calm, guitar-only part; starting a game brings in the intro and then the driving groove.",
        "When the fight gets frantic (lots of enemies on you, a horde, the boss, low health) a drum fill leads into the heavy part, which goes back to the groove at the end of the phrase once things calm down.",
        "When you fall the song's ending plays; while paused the music keeps going, quieter.",
        "Music volume can be set in Options.",
      ],
    },
  },
  {
    id: "2026-11-07-ciccio-armi-spappolati",
    data: "2026-11-07",
    progetto: "ciccio",
    titolo: { it: "Predoni armati fino ai denti, nemici che si spappolano e notti più chiare", en: "Raiders armed to the teeth, enemies that burst and brighter nights" },
    punti: {
      it: [
        "I predoni sparano molto di più: arrivano quelli col fucile a pompa e quelli col mitra, pistoleri e fucilieri sono più numerosi e anche chi mena tira fuori la pistola da lontano. Per avvicinarsi bisogna saltare (i proiettili passano sotto) e schivare.",
        "Morendo, i nemici si spappolano in una bomba di sangue e organi.",
        "A ogni colpo che va a segno i nemici perdono sferette di carburante e di batteria da raccogliere.",
        "Più sale il livello di Ciccio, più lui e i nemici diventano veloci.",
        "Niente più corsa: la torcia si accende e si spegne con un solo tocco di L3.",
        "La vita è su 100 punti e i suoi potenziamenti sono in percentuale (vita +20%, il kit medico cura il 20% in più). I salvataggi di prima si convertono da soli.",
        "Di notte, negli edifici e nella metropolitana è meno buio: si vede abbastanza anche senza torcia.",
      ],
      en: [
        "Raiders shoot a lot more: in come shotgunners and submachine gunners, gunmen and riflemen are more common, and even the brawlers draw a pistol from afar. To close in, jump (bullets pass under you) and dodge.",
        "When they die, enemies burst in a bomb of blood and guts.",
        "Every hit you land knocks fuel and battery orbs out of enemies.",
        "The higher Cheech's level, the faster he and the enemies move.",
        "No more running: the flashlight turns on and off with a single tap of L3.",
        "Health is out of 100 and its upgrades are percentages (health +20%, medkits heal 20% more). Earlier saves are converted automatically.",
        "Nights, buildings and the metro are less dark: you can see well enough even without the flashlight.",
      ],
    },
  },
  {
    id: "2026-11-07-ciccio-scorte-sfere",
    data: "2026-11-07",
    progetto: "ciccio",
    titolo: { it: "Scorte al volo, sfere d'esperienza e danni enormi", en: "Grab-and-go supplies, experience orbs and huge damage" },
    punti: {
      it: [
        "Niente più cintura delle scorte: predoni e casse lasciano spesso kit medici, taniche e batterie di ricambio, che si usano appena raccolti. Se nessuno li prende spariscono dopo 15 secondi: per curarsi bisogna uccidere in fretta.",
        "L'esperienza non arriva più uccidendo: nemici e casse lasciano sfere gialle da raccogliere, e i nemici più duri (i più grossi, le élite e i boss) ne lasciano molte di più.",
        "Passandoci vicino, sfere e oggetti a terra volano verso Ciccio come attirati da una calamita.",
        "I numeri dei danni mostrano il danno vero dei colpi: un centinaio all'inizio, poi centinaia e migliaia.",
        "Gli zombie delle orde non restano più bloccati dietro palazzi, muri e rottami: ricalcolano la strada e girano attorno all'ostacolo.",
      ],
      en: [
        "No more supply belt: raiders and crates often drop medkits, fuel cans and spare batteries, used the moment you grab them. If nobody picks them up they vanish after 15 seconds: to heal, you have to kill fast.",
        "Killing no longer gives experience directly: enemies and crates drop yellow orbs to collect, and tougher enemies (the big ones, elites and bosses) drop many more.",
        "Walk close and orbs and items on the ground fly to Cheech as if pulled by a magnet.",
        "Damage numbers show the real damage of your hits: about a hundred at first, then hundreds and thousands.",
        "Horde zombies no longer get stuck behind buildings, walls and wrecks: they recalculate their route and go around the obstacle.",
      ],
    },
  },
  {
    id: "2026-11-07-gobelino-pozioni-sfere",
    data: "2026-11-07",
    progetto: "gobelino",
    titolo: { it: "Pozioni al volo, sfere d'esperienza e danni enormi", en: "Grab-and-go potions, experience orbs and huge damage" },
    punti: {
      it: [
        "Niente più cintura delle pozioni: nemici e forzieri lasciano spesso pozioni di vita, di mana e di vigore, che si bevono appena raccolte. Se nessuno le prende spariscono dopo 15 secondi: per curarsi bisogna uccidere in fretta.",
        "L'esperienza non arriva più uccidendo: nemici e forzieri lasciano sfere gialle da raccogliere, e i nemici più duri (i più grossi, le élite e i boss) ne lasciano molte di più.",
        "Passandoci vicino, sfere e oggetti a terra volano verso il goblin come attirati da una calamita.",
        "I numeri dei danni mostrano il danno vero dei colpi: un centinaio all'inizio, poi centinaia e migliaia.",
        "I non morti delle orde non restano più bloccati dietro pareti, alberi e massi: ricalcolano la strada e girano attorno all'ostacolo.",
      ],
      en: [
        "No more potion belt: enemies and chests often drop health, mana and stamina potions, drunk the moment you grab them. If nobody picks them up they vanish after 15 seconds: to heal, you have to kill fast.",
        "Killing no longer gives experience directly: enemies and chests drop yellow orbs to collect, and tougher enemies (the big ones, elites and bosses) drop many more.",
        "Walk close and orbs and items on the ground fly to the goblin as if pulled by a magnet.",
        "Damage numbers show the real damage of your hits: about a hundred at first, then hundreds and thousands.",
        "Horde undead no longer get stuck behind walls, trees and boulders: they recalculate their route and go around the obstacle.",
      ],
    },
  },
  {
    id: "2026-11-07-ciccio-livelli-scorte",
    data: "2026-11-07",
    progetto: "ciccio",
    titolo: { it: "Livelli più rapidi e scorte ribilanciate", en: "Faster levels and rebalanced supplies" },
    punti: {
      it: [
        "Si sale di livello più in fretta: serve circa un terzo di esperienza in meno per ogni livello. I salvataggi tengono la stessa parte del livello già fatta.",
        "La vita torna a essere una barra continua, come batteria e carburante.",
        "Il bazooka, lo slam e i colpi potenti consumano circa il 40% di carburante in meno. Predoni e casse lasciano più taniche e batterie di ricambio e meno kit medici.",
        "Nel browser, quando la batteria si scarica, Ciccio usa da solo una batteria di ricambio, se ne ha una.",
        "Salendo di livello con una bomba H, la scelta dei potenziamenti aspetta che l'esplosione sia finita.",
      ],
      en: [
        "You level up faster: each level needs about a third less experience. Saves keep the same share of the level you'd already done.",
        "Health is a continuous bar again, like battery and fuel.",
        "The bazooka, slams and power strikes use about 40% less fuel. Raiders and crates drop more fuel cans and spare batteries and fewer medkits.",
        "In the browser, when the battery runs flat, Cheech uses a spare battery by himself, if he has one.",
        "When an H-bomb levels you up, the upgrade choice waits for the explosion to finish.",
      ],
    },
  },
  {
    id: "2026-11-07-gobelino-livelli-pozioni",
    data: "2026-11-07",
    progetto: "gobelino",
    titolo: { it: "Livelli più rapidi, pozioni ribilanciate e un nuovo volto", en: "Faster levels, rebalanced potions and a new face" },
    punti: {
      it: [
        "Si sale di livello più in fretta: serve circa un terzo di esperienza in meno per ogni livello. I salvataggi tengono la stessa parte del livello già fatta.",
        "La vita torna a essere una barra continua, come vigore e mana.",
        "La palla di fuoco, lo slam e i colpi potenti consumano circa il 40% di mana in meno. Nemici e forzieri lasciano più pozioni di mana e di vigore e meno pozioni di vita.",
        "Il goblin e tutti i nemici, non morti e ghoul compresi, hanno un volto nuovo: solo due occhi piccoli e neri, senza bocca.",
        "Nel browser, quando il vigore finisce, il goblin beve da solo una pozione verde, se ne ha una. Salendo di livello con una runa del cataclisma, la scelta dei potenziamenti aspetta che l'esplosione sia finita.",
      ],
      en: [
        "You level up faster: each level needs about a third less experience. Saves keep the same share of the level you'd already done.",
        "Health is a continuous bar again, like stamina and mana.",
        "The fireball, slams and power strikes use about 40% less mana. Enemies and chests drop more mana and stamina potions and fewer health potions.",
        "The goblin and every enemy, undead and ghouls included, have a new face: just two small black eyes, no mouth.",
        "In the browser, when stamina runs out, the goblin drinks a green potion by himself, if he has one. When a Cataclysm rune levels you up, the upgrade choice waits for the explosion to finish.",
      ],
    },
  },
  {
    id: "2026-11-07-ciccio-colpi-missioni",
    data: "2026-11-07",
    progetto: "ciccio",
    titolo: { it: "Colpi che si sentono, contrattacco, élite e missioni", en: "Hits you can feel, counters, elites and missions" },
    punti: {
      it: [
        "Colpi più soddisfacenti: i predoni vengono respinti (molto di più col colpo finale e con quelli potenti), barcollano, lampeggiano e fanno una smorfia di dolore; il sangue schizza nella direzione del colpo, nel punto d'impatto c'è un lampo e la telecamera trema. Il controller vibra.",
        "Dopo una parata perfetta hai un secondo per il contrattacco: uno scatto e un colpo critico dorato che fa il triplo dei danni. Gli attacchi che non si parano hanno un triangolo rosso col «!», i nemici grossi una barra di resistenza da rompere, e sopra i nemici compaiono i numeri dei danni.",
        "Nemici élite più grossi, con l'aura e un anello dorati; orde di zombie a ondate con una ricompensa; missioni dei commercianti (liberare una piazza dai predoni o recuperare una cassa); di notte più nemici ma anche più bottino. La mappa segna i posti ripuliti e le casse ancora chiuse.",
        "Se cadi riparti vicino all'ultimo posto sicuro e un quarto dei rottami resta in una sacca da andare a riprendere. Nuove opzioni: difficoltà (Facile, Normale, Difficile), vibrazione, numeri dei danni, tremolio della telecamera, sangue e dimensione dell'interfaccia.",
        "Corretti un raro errore di disegno durante i combattimenti e l'avviso sulle risorse audio alla chiusura del gioco.",
      ],
      en: [
        "More satisfying hits: raiders get knocked back (much further by the finisher and power strikes), stagger, flash and grimace in pain; blood sprays in the direction of the hit, there's a flash at the point of impact and the camera shakes. The controller vibrates.",
        "After a perfect parry you have one second to counter: a lunge and a golden critical blow with triple damage. Attacks you can't parry show a red triangle with \"!\", big enemies have a poise bar to break, and damage numbers pop up over enemies.",
        "Bigger elite enemies with a golden aura and ring; zombie hordes in waves with a reward; missions from the traders (clear a square of raiders or recover a crate); more enemies at night, but more loot too. The map marks cleared places and unopened crates.",
        "If you fall you start again near the last safe spot and a quarter of your scrap stays in a bag you can go back for. New options: difficulty (Easy, Normal, Hard), vibration, damage numbers, camera shake, blood and interface size.",
        "Fixed a rare drawing error during fights and the audio resources warning when closing the game.",
      ],
    },
  },
  {
    id: "2026-11-07-gobelino-colpi-missioni",
    data: "2026-11-07",
    progetto: "gobelino",
    titolo: { it: "Colpi che si sentono, contrattacco, élite e missioni", en: "Hits you can feel, counters, elites and missions" },
    punti: {
      it: [
        "Colpi più soddisfacenti: i nemici vengono respinti (molto di più col colpo finale e con quelli potenti), barcollano, lampeggiano e strizzano gli occhi dal dolore; il sangue schizza nella direzione del colpo, nel punto d'impatto c'è un lampo e la telecamera trema. Il controller vibra.",
        "Dopo una parata perfetta hai un secondo per il contrattacco: uno scatto e un colpo critico dorato che fa il triplo dei danni. Gli attacchi che non si parano hanno un triangolo rosso col «!», i nemici grossi una barra di resistenza da rompere, e sopra i nemici compaiono i numeri dei danni.",
        "Le orde di non morti non restano più bloccate dal terreno: compaiono solo dove c'è un percorso fino al goblin, scivolano lungo le pareti e arrivano a ondate, con una ricompensa per chi le sbaraglia.",
        "Nemici élite più grossi, con l'aura e un anello dorati; missioni dei mercanti (liberare una radura o recuperare un forziere); di notte più nemici ma anche più bottino. La mappa segna i posti ripuliti e i forzieri ancora chiusi.",
        "Se cadi riparti vicino all'ultimo posto sicuro e un quarto dell'oro resta in una sacca da andare a riprendere. Nuove opzioni: difficoltà (Facile, Normale, Difficile), vibrazione, numeri dei danni, tremolio della telecamera, sangue e dimensione dell'interfaccia. Corretti un raro errore di disegno e l'avviso sulle risorse audio alla chiusura.",
      ],
      en: [
        "More satisfying hits: enemies get knocked back (much further by the finisher and power strikes), stagger, flash and squint in pain; blood sprays in the direction of the hit, there's a flash at the point of impact and the camera shakes. The controller vibrates.",
        "After a perfect parry you have one second to counter: a lunge and a golden critical blow with triple damage. Attacks you can't parry show a red triangle with \"!\", big enemies have a poise bar to break, and damage numbers pop up over enemies.",
        "Undead hordes no longer get stuck on the terrain: they only show up where there's a path to the goblin, slide along walls and come in waves, with a reward if you rout them.",
        "Bigger elite enemies with a golden aura and ring; missions from the merchants (clear a glade or recover a chest); more enemies at night, but more loot too. The map marks cleared places and unopened chests.",
        "If you fall you start again near the last safe spot and a quarter of your gold stays in a bag you can go back for. New options: difficulty (Easy, Normal, Hard), vibration, damage numbers, camera shake, blood and interface size. Fixed a rare drawing error and the audio resources warning when closing.",
      ],
    },
  },
  {
    id: "2026-11-07-ciccio-citta-orde",
    data: "2026-11-07",
    progetto: "ciccio",
    titolo: { it: "Città nuova, orde più eque, torcia rifatta", en: "New city, fairer hordes, reworked flashlight" },
    punti: {
      it: [
        "La città non è più una griglia: viali irregolari con incroci sfalsati, strade che finiscono a T o nei vicoli ciechi, piazze con giardini dalle forme irregolari ed edifici a L. Palazzi, alberi, lampioni e macerie sono più grandi, in proporzione con Ciccio.",
        "Gli interni degli edifici hanno muri crollati e angoli franati; nella metropolitana le gallerie curvano, hanno la passerella e i passaggi trasversali, e sui vagoni abbandonati (anche deragliati) si sale con un salto per combattere dall'alto.",
        "Orde più piccole (al più 35 zombie vivi insieme) e nessun nemico è più veloce di Ciccio che cammina: correndo si scappa sempre. Colpiti durante un'orda si resta invulnerabili più a lungo e gli zombie vicini vengono respinti.",
        "La torcia è un solo cono più largo che parte da dietro le spalle, senza alone; il buio è un po' meno fitto e la telecamera è più vicina all'azione.",
        "La Bomba H (L2 + R2) non fa più partire il colpo potente né la modalità focus. I nemici hanno un aspetto pulito, uguale per tipo, con il contorno spesso come le linee della faccia, e nel menù c'è Ciccio com'è nel gioco. Il gioco è anche più leggero.",
      ],
      en: [
        "The city is no longer a grid: irregular avenues with staggered crossings, streets ending in T-junctions or dead ends, squares with irregular gardens and L-shaped buildings. Buildings, trees, lamps and rubble are bigger, in proportion to Cheech.",
        "Building interiors have collapsed walls and caved-in corners; in the metro the tunnels bend and have a catwalk and cross passages, and you can jump onto the abandoned carriages (some derailed) to fight from above.",
        "Smaller hordes (at most 35 zombies alive at once) and no enemy is faster than Cheech walking: running, you always get away. When hit during a horde you stay invulnerable longer and nearby zombies are pushed back.",
        "The flashlight is a single wider cone starting behind his shoulders, with no halo; the dark is a bit less thick and the camera is closer to the action.",
        "The H-bomb (L2 + R2) no longer triggers the power strike or focus mode. Enemies have a clean look, the same for each type, with an outline as thick as the lines of their face, and the menu shows Cheech as he is in the game. The game also runs lighter.",
      ],
    },
  },
  {
    id: "2026-11-07-gobelino-mondo-orde",
    data: "2026-11-07",
    progetto: "gobelino",
    titolo: { it: "Mondo più vivo, orde più eque, torcia rifatta", en: "Livelier world, fairer hordes, reworked torch" },
    punti: {
      it: [
        "Colline, sentieri e boschi hanno forme irregolari e asimmetriche; alberi, sassi, cespugli e mausolei sono più grandi e le montagne più alte, in proporzione con il goblin.",
        "Le caverne sono fatte di più lobi, con gallerie che serpeggiano e nicchie; nelle catacombe le gallerie curvano, hanno un camminamento e i cunicoli trasversali, e sulle grandi tombe di pietra si sale con un salto per combattere dall'alto.",
        "Orde più piccole (al più 35 non morti vivi insieme) e nessun nemico è più veloce del goblin che cammina: correndo si scappa sempre. Colpiti durante un'orda si resta invulnerabili più a lungo e i non morti vicini vengono respinti.",
        "La torcia è un solo cono più largo che parte da dietro le spalle, senza alone; il buio è un po' meno fitto e la telecamera è più vicina all'azione.",
        "La runa del cataclisma (L2 + R2) non fa più partire il colpo potente né la modalità focus. I goblin nemici hanno un aspetto pulito, uguale per tipo, e la faccia più leggibile. Il gioco è anche più leggero.",
      ],
      en: [
        "Hills, paths and woods have irregular, asymmetric shapes; trees, rocks, bushes and mausoleums are bigger and the mountains taller, in proportion to the goblin.",
        "Caves are made of several lobes, with winding tunnels and alcoves; in the catacombs the tunnels bend and have a walkway and cross tunnels, and you can jump onto the great stone tombs to fight from above.",
        "Smaller hordes (at most 35 undead alive at once) and no enemy is faster than the goblin walking: running, you always get away. When hit during a horde you stay invulnerable longer and nearby undead are pushed back.",
        "The torch is a single wider cone starting behind your shoulders, with no halo; the dark is a bit less thick and the camera is closer to the action.",
        "The cataclysm rune (L2 + R2) no longer triggers the power strike or focus mode. Enemy goblins have a clean look, the same for each type, and a more readable face. The game also runs lighter.",
      ],
    },
  },
  {
    id: "2026-11-03-ciccio-licenze",
    data: "2026-11-03",
    progetto: "ciccio",
    titolo: { it: "Licenze in Opzioni", en: "Licenses in Options" },
    punti: {
      it: [
        "In Opzioni c'è Licenze: le note di copyright e le licenze di Godot, il motore con cui è fatto il gioco, dei suoi componenti e dei font.",
      ],
      en: [
        "Options now has Licenses: the copyright notices and licenses of Godot, the engine the game is made with, of its components and of the fonts.",
      ],
    },
  },
  {
    id: "2026-11-03-gobelino-licenze",
    data: "2026-11-03",
    progetto: "gobelino",
    titolo: { it: "Licenze in Opzioni", en: "Licenses in Options" },
    punti: {
      it: [
        "In Opzioni c'è Licenze: le note di copyright e le licenze di Godot, il motore con cui è fatto il gioco, dei suoi componenti e dei font.",
      ],
      en: [
        "Options now has Licenses: the copyright notices and licenses of Godot, the engine the game is made with, of its components and of the fonts.",
      ],
    },
  },
  {
    id: "2026-11-03-sito-sicurezza",
    data: "2026-11-03",
    progetto: "sito",
    titolo: { it: "Sito più sicuro", en: "A safer site" },
    punti: {
      it: [
        "Dopo l'accesso il sito riporta solo a pagine di ufotizio.com, e le sue pagine non si possono più mettere dentro altri siti.",
      ],
      en: [
        "After signing in, the site only takes you back to ufotizio.com pages, and its pages can no longer be embedded in other sites.",
      ],
    },
  },
  {
    id: "2026-11-02-ciccio-tutorial-nemici",
    data: "2026-11-02",
    progetto: "ciccio",
    titolo: { it: "Tutorial con nemici veri", en: "Tutorial with real enemies" },
    punti: {
      it: [
        "Nel tutorial giocabile arrivano predoni veri invece degli zombie, che correvano addosso a Ciccio e si spappolavano subito: ora c'è il tempo di provare parate, schivate, missili e Frenesia.",
      ],
      en: [
        "The playable tutorial now sends real raiders instead of zombies, which ran into Cheech and burst right away: now there's time to try parries, dodges, missiles and Frenzy.",
      ],
    },
  },
  {
    id: "2026-11-02-gobelino-tutorial-nemici",
    data: "2026-11-02",
    progetto: "gobelino",
    titolo: { it: "Tutorial con nemici veri", en: "Tutorial with real enemies" },
    punti: {
      it: [
        "Nel tutorial giocabile i combattimenti si fanno contro guerrieri, gli altri passi contro esploratori: mai i non morti delle orde, che si spappolano subito.",
      ],
      en: [
        "In the playable tutorial the fights are against warriors and the other steps against scouts: never the undead from the hordes, which burst right away.",
      ],
    },
  },
  {
    id: "2026-11-02-ciccio-tutorial-giocabile",
    data: "2026-11-02",
    progetto: "ciccio",
    titolo: { it: "Tutorial giocabile e bomba H con L2 + R2", en: "Playable tutorial and H-bomb on L2 + R2" },
    punti: {
      it: [
        "Nel tutorial del menù iniziale c'è Inizia il tutorial giocabile: una partita a parte, che non si salva, in cui Ciccio non muore e impari le mosse una alla volta, con controller, tastiera e mouse o col touch.",
        "La bomba H ora si fa a mezz'aria premendo insieme colpo potente e focus (L2 + R2); il colpo potente da solo in aria è sempre lo slam, e parte subito.",
        "Col touch: kit medici, taniche e batterie in basso al centro da toccare per usarli, un nuovo tasto blu Slam e, su telefoni e tablet, la telecamera più vicina.",
        "Nel browser il gioco non si blocca più un attimo la prima volta che si spara col bazooka.",
      ],
      en: [
        "The tutorial in the main menu now has Start the playable tutorial: a separate game, never saved, where Cheech can't die and you learn the moves one at a time, with a controller, keyboard and mouse or touch.",
        "The H-bomb now comes from pressing power strike and focus together in mid-air (L2 + R2); the power strike alone in mid-air is always the slam, and it starts right away.",
        "With touch: medkits, fuel cans and batteries at the bottom center that you tap to use, a new blue Slam button and, on phones and tablets, a closer camera.",
        "In the browser the game no longer freezes for a moment the first time you fire the bazooka.",
      ],
    },
  },
  {
    id: "2026-11-02-gobelino-tutorial-giocabile",
    data: "2026-11-02",
    progetto: "gobelino",
    titolo: { it: "Tutorial giocabile e runa con L2 + R2", en: "Playable tutorial and rune on L2 + R2" },
    punti: {
      it: [
        "Nel tutorial del menù iniziale c'è Inizia il tutorial giocabile: una partita a parte, che non si salva, in cui il goblin non muore e impari le mosse una alla volta, con controller, tastiera e mouse o col touch.",
        "La runa del Cataclisma ora si spacca a mezz'aria premendo insieme colpo potente e focus (L2 + R2); il colpo potente da solo in aria è sempre lo slam, e parte subito.",
        "Col touch: pozioni di vita, mana e vigore in basso al centro da toccare per berle, un nuovo tasto blu Slam e, su telefoni e tablet, la telecamera più vicina.",
        "Nel browser il gioco non si blocca più un attimo la prima volta che si lancia la palla di fuoco.",
      ],
      en: [
        "The tutorial in the main menu now has Start the playable tutorial: a separate game, never saved, where the goblin can't die and you learn the moves one at a time, with a controller, keyboard and mouse or touch.",
        "The Cataclysm rune is now smashed by pressing power strike and focus together in mid-air (L2 + R2); the power strike alone in mid-air is always the slam, and it starts right away.",
        "With touch: health, mana and stamina potions at the bottom center that you tap to drink, a new blue Slam button and, on phones and tablets, a closer camera.",
        "In the browser the game no longer freezes for a moment the first time you cast a fireball.",
      ],
    },
  },
  {
    id: "2026-11-02-sito-contattami-profilo",
    data: "2026-11-02",
    progetto: "sito",
    titolo: { it: "Pagina Contattami e icona del profilo", en: "Contact page and profile icon" },
    punti: {
      it: [
        "Nuova pagina Contattami: scrivi nome, email e messaggio e mi arriva direttamente per email. Un controllo di Cloudflare Turnstile ferma i bot, e il modulo accetta solo testo, niente allegati.",
        "Con l'accesso fatto, nell'intestazione c'è solo l'icona del profilo: toccandola si apre un riquadro con la tua email e il pulsante Esci.",
      ],
      en: [
        "New Contact me page: write your name, email and message and it comes straight to my inbox. A Cloudflare Turnstile check stops bots, and the form only accepts text, no attachments.",
        "When you're signed in, the header just shows a profile icon: tap it to open a box with your email and the Sign out button.",
      ],
    },
  },
  {
    id: "2026-11-01-sito-chi-ha-creato-ufotizio",
    data: "2026-11-01",
    progetto: "sito",
    titolo: { it: "Chi ha creato Ufotizio", en: "Who made Ufotizio" },
    punti: {
      it: [
        "In home, sotto il saluto di Ufotizio, mi presento con foto, nome e cognome: cos'è il progetto, un portale di giochi fatti con Claude Code e altri agenti AI per divertimento e per studio, e cosa so fare.",
        "La presentazione si può nascondere e riaprire quando vuoi dalla pillola \"Chi ha creato Ufotizio?\"; il sito si ricorda la scelta.",
      ],
      en: [
        "On the home page, under Ufotizio's greeting, I introduce myself with a photo and my full name: what the project is, a games portal made with Claude Code and other AI agents for fun and for study, and what I do.",
        "You can hide the introduction and open it again whenever you like from the \"Who made Ufotizio?\" pill; the site remembers your choice.",
      ],
    },
  },
  {
    id: "2026-11-01-ciccio-interagisci-touch",
    data: "2026-11-01",
    progetto: "ciccio",
    titolo: { it: "Interagire col touch", en: "Interacting with touch" },
    punti: {
      it: [
        "Col touch, vicino a casse, mercanti e ingressi compare un tasto verde Interagisci, e il suggerimento sopra l'oggetto dice solo \"Interagisci\", senza il tasto della tastiera.",
        "Il pulsante Chiudi di inventario, mappa e negozio ora sta in alto a destra, così non finisce mai fuori dallo schermo.",
      ],
      en: [
        "With touch controls a green Interact button shows up near chests, merchants and entrances, and the prompt above the object just says \"Interact\", without the keyboard key.",
        "The Close button of the inventory, the map and the shop is now in the top right, so it never ends up off screen.",
      ],
    },
  },
  {
    id: "2026-11-01-gobelino-interagisci-touch",
    data: "2026-11-01",
    progetto: "gobelino",
    titolo: { it: "Interagire col touch", en: "Interacting with touch" },
    punti: {
      it: [
        "Col touch, vicino a casse, mercanti e ingressi compare un tasto verde Interagisci, e il suggerimento sopra l'oggetto dice solo \"Interagisci\", senza il tasto della tastiera.",
        "Il pulsante Chiudi di inventario, mappa e negozio ora sta in alto a destra, così non finisce mai fuori dallo schermo.",
      ],
      en: [
        "With touch controls a green Interact button shows up near chests, merchants and entrances, and the prompt above the object just says \"Interact\", without the keyboard key.",
        "The Close button of the inventory, the map and the shop is now in the top right, so it never ends up off screen.",
      ],
    },
  },
  {
    id: "2026-11-01-ciccio-nemici-somiglianti",
    data: "2026-11-01",
    progetto: "ciccio",
    titolo: { it: "I nemici somigliano a Ciccio", en: "The enemies look like Cheech" },
    punti: {
      it: [
        "I nemici ora hanno gli stessi occhioni e la stessa boccaccia di Ciccio, ognuno con qualcosa di suo: occhi più grandi o più piccoli, di colore diverso, denti serrati o un urlo, cicatrici, capelli, cappelli e occhiali come prima.",
        "Urlano mentre attaccano, e gli zombie hanno gli occhi verdastri.",
        "Braccia e gambe di Ciccio e dei nemici sono lunghe la metà.",
        "Gli occhi dei nemici stanno sempre sopra le armi, e il triangolo che indicava la direzione non c'è più: dove vanno lo dicono gli occhi.",
        "Continua ora mostra gli slot, con già selezionata la partita più recente, invece di caricarla da sola.",
        "Nuovo tasto Carica partita, nel menù iniziale e in quello di pausa: dalla pausa chiede conferma, perché i progressi non salvati si perdono.",
        "Col touch inventario e mappa hanno un tasto Chiudi: prima non c'era modo di uscirne.",
        "Nel browser niente più scatti esplorando: il terreno nuovo si prepara poco per volta mentre giochi, la schermata di caricamento ai bordi del mondo non compare quasi più e gli effetti si preparano all'avvio.",
      ],
      en: [
        "Enemies now have Cheech's huge eyes and big mouth, each with something of their own: bigger or smaller eyes in different colors, clenched teeth or a scream, scars, plus hair, hats and glasses as before.",
        "They scream while attacking, and zombies have greenish eyes.",
        "Cheech's and the enemies' arms and legs are half as long.",
        "The enemies' eyes always stay on top of their weapons, and the triangle that showed their direction is gone: their eyes show where they're going.",
        "Continue now shows the save slots, with the latest game already selected, instead of loading it right away.",
        "New Load game button, in the main menu and in the pause menu: from the pause menu it asks for confirmation, since unsaved progress is lost.",
        "With touch controls the inventory and the map have a Close button: before there was no way out.",
        "No more stutters while exploring in the browser: new terrain is prepared bit by bit while you play, the loading screen at the edges of the world almost never shows up and effects are prepared at startup.",
      ],
    },
  },
  {
    id: "2026-11-01-gobelino-goblin",
    data: "2026-11-01",
    progetto: "gobelino",
    titolo: { it: "Un mondo di goblin", en: "A world of goblins" },
    punti: {
      it: [
        "Niente più forme geometriche: i nemici sono goblin come Gobelino, con le orecchie a punta e gli occhioni, e ognuno è diverso: orecchie lunghe, pendenti o strappate, occhi grandi o piccoli, ghigni, zanne, cicatrici, bende e porri.",
        "Gobelino ha le orecchie e un sorriso, e il triangolo che indicava la direzione non c'è più: dove va lo dicono gli occhi, che la spada non copre mai.",
        "Le gambe sono lunghe la metà, per Gobelino e per i nemici.",
        "Continua ora mostra gli slot, con già selezionata la partita più recente, invece di caricarla da sola.",
        "Nuovo tasto Carica partita, nel menù iniziale e in quello di pausa: dalla pausa chiede conferma, perché i progressi non salvati si perdono.",
        "Col touch inventario e mappa hanno un tasto Chiudi: prima non c'era modo di uscirne.",
        "Nel browser niente più scatti esplorando: il terreno nuovo si prepara poco per volta mentre giochi, la schermata di caricamento ai bordi del mondo non compare quasi più e gli effetti si preparano all'avvio.",
      ],
      en: [
        "No more geometric shapes: enemies are goblins like Gobelino, with pointy ears and big eyes, and each one is different: long, droopy or torn ears, big or small eyes, grins, fangs, scars, eye patches and warts.",
        "Gobelino has ears and a smile, and the triangle that showed his direction is gone: his eyes show where he's going, and the sword never covers them.",
        "Legs are half as long, for Gobelino and for the enemies.",
        "Continue now shows the save slots, with the latest game already selected, instead of loading it right away.",
        "New Load game button, in the main menu and in the pause menu: from the pause menu it asks for confirmation, since unsaved progress is lost.",
        "With touch controls the inventory and the map have a Close button: before there was no way out.",
        "No more stutters while exploring in the browser: new terrain is prepared bit by bit while you play, the loading screen at the edges of the world almost never shows up and effects are prepared at startup.",
      ],
    },
  },
  {
    id: "2026-11-01-ciccio-modalita-touch",
    data: "2026-11-01",
    progetto: "ciccio",
    titolo: { it: "Ciccio si gioca col pollice", en: "Cheech, now with just your thumb" },
    punti: {
      it: [
        "Dal telefono o dal tablet, senza controller né tastiera e mouse, il gioco parte da solo in Modalità Touch.",
        "Pochi tasti: Menù, Zaino e Mappa in alto a sinistra, la levetta in basso a sinistra, Attacco e Schivata in basso a destra.",
        "Tieni premuto Attacco e Ciccio fa tutto da solo: combo di motosega, colpo potente, salto e slam, finché regge la batteria; da lontano spara il bazooka.",
        "Salto, parata, piastre di kevlar, torcia, kit medici, taniche e batterie di scorta sono automatici.",
        "I tasti gialli e rossi di Bomba H e Frenesia compaiono solo quando puoi usarli, e c'è un tutorial apposta per il touch.",
        "Sul PC non cambia niente: controller, oppure tastiera e mouse.",
      ],
      en: [
        "On a phone or tablet, with no controller or keyboard and mouse, the game starts in Touch Mode by itself.",
        "Just a few buttons: Menu, Bag and Map in the top left, the stick in the bottom left, Attack and Dodge in the bottom right.",
        "Hold Attack and Cheech does it all: chainsaw combo, power strike, jump and slam, as long as the battery lasts; from afar he fires the bazooka.",
        "Jumping, parrying, Kevlar plates, flashlight, medkits, fuel cans and spare batteries are automatic.",
        "The yellow and red H-bomb and Frenzy buttons show up only when you can use them, and there's a tutorial made for touch.",
        "Nothing changes on PC: controller, or keyboard and mouse.",
      ],
    },
  },
  {
    id: "2026-11-01-gobelino-modalita-touch",
    data: "2026-11-01",
    progetto: "gobelino",
    titolo: { it: "Gobelino si gioca col pollice", en: "Gobelino, now with just your thumb" },
    punti: {
      it: [
        "Dal telefono o dal tablet, senza controller né tastiera e mouse, il gioco parte da solo in Modalità Touch.",
        "Pochi tasti: Menù, Zaino e Mappa in alto a sinistra, la levetta in basso a sinistra, Attacco e Schivata in basso a destra.",
        "Tieni premuto Attacco e il goblin fa tutto da solo: combo di spada, colpo potente, salto e slam, finché regge il vigore; da lontano lancia palle di fuoco.",
        "Salto, parata, bolla magica, torcia e pozioni sono automatici.",
        "I tasti arancione e rosso di Runa e Frenesia compaiono solo quando puoi usarli, e c'è un tutorial apposta per il touch.",
        "Sul PC non cambia niente: controller, oppure tastiera e mouse.",
      ],
      en: [
        "On a phone or tablet, with no controller or keyboard and mouse, the game starts in Touch Mode by itself.",
        "Just a few buttons: Menu, Bag and Map in the top left, the stick in the bottom left, Attack and Dodge in the bottom right.",
        "Hold Attack and the goblin does it all: sword combo, power strike, jump and slam, as long as stamina lasts; from afar he throws fireballs.",
        "Jumping, parrying, the magic bubble, torch and potions are automatic.",
        "The orange and red Rune and Frenzy buttons show up only when you can use them, and there's a tutorial made for touch.",
        "Nothing changes on PC: controller, or keyboard and mouse.",
      ],
    },
  },
  {
    id: "2026-11-01-ciccio-furioso",
    data: "2026-11-01",
    progetto: "ciccio",
    titolo: { it: "Ciccio è sempre più furioso", en: "Cheech is angrier than ever" },
    punti: {
      it: [
        "Ciccio non si calma mai: occhioni enormi, fusi in un'unica forma, con lo sguardo cattivo e le pupille che puntano dove va.",
        "La bocca è diventata enorme: occupa tutta la parte bassa della palla, con i denti serrati o spalancata in un urlo.",
        "Contorni neri molto più spessi, così Ciccio si vede bene anche nel caos della battaglia.",
        "Braccia e gambe sono solo linee nere: niente più guanti né piedi.",
        "Anche il ritratto in alto a sinistra, la copertina e le immagini del tutorial mostrano il nuovo Ciccio.",
      ],
      en: [
        "Cheech never calms down: huge eyes merged into a single shape, with a mean glare and pupils that point where he's going.",
        "His mouth is now enormous: it fills the whole bottom of the ball, with clenched teeth or wide open in a scream.",
        "Much thicker black outlines, so Cheech stands out even in the chaos of battle.",
        "Arms and legs are just black lines: no more gloves or feet.",
        "The portrait in the top left, the cover and the tutorial images show the new Cheech too.",
      ],
    },
  },
  {
    id: "2026-10-31-ciccio-nuovo-look",
    data: "2026-10-31",
    progetto: "ciccio",
    titolo: { it: "Ciccio ha una faccia nuova", en: "Cheech gets a new face" },
    punti: {
      it: [
        "Il nuovo Ciccio nasce da un disegno di Valentina: una palla color pesca con gli occhioni cattivi e un ghigno pieno di denti, braccia e gambe lunghe come linee e i guanti bianchi.",
        "La motosega è rossa, con la maniglia nera e i denti a punta che girano.",
        "Il ghigno si spalanca negli attacchi e nello slam, e ogni tanto Ciccio sbatte le palpebre.",
        "Niente più naso: dove guarda lo dice la faccia, che resta sempre ben visibile anche mentre mena colpi.",
        "Nello slam la motosega sale dietro la testa e cala di lato con tutto il peso del corpo.",
        "Anche il ritratto in alto a sinistra ha la faccia nuova.",
      ],
      en: [
        "The new Cheech comes from a drawing by Valentina: a peach-colored ball with big mean eyes and a toothy grin, long line arms and legs and white gloves.",
        "The chainsaw is red, with a black handle and spiky teeth that spin.",
        "The grin opens wide when he attacks and slams, and every now and then Cheech blinks.",
        "No more nose: his face shows where he's looking, and it always stays clearly visible, even mid-swing.",
        "In the slam the chainsaw goes up behind his head and comes down from the side with all his weight.",
        "The portrait in the top left has the new face too.",
      ],
    },
  },
  {
    id: "2026-10-31-sito-analytics",
    data: "2026-10-31",
    progetto: "sito",
    titolo: { it: "Statistiche delle visite e pagina della privacy", en: "Visit statistics and privacy page" },
    punti: {
      it: ["Il sito usa Google Analytics per contare le visite, ma solo se accetti nel nuovo banner dei cookie.", "Nuova pagina Privacy e cookie, con il link nel piè di pagina per cambiare la scelta."],
      en: ["The site uses Google Analytics to count visits, but only if you accept in the new cookie banner.", "New Privacy and cookies page, with a footer link to change your choice."],
    },
  },
  {
    id: "2026-10-31-ciccio-muri-trasparenti",
    data: "2026-10-31",
    progetto: "ciccio",
    titolo: { it: "Muri trasparenti e torcia con l'alone", en: "See-through walls and a flashlight glow" },
    punti: {
      it: [
        "Quando Ciccio passa dietro a un palazzo, il muro davanti a lui diventa trasparente attorno a lui.",
        "La sagoma dietro ai muri non ha più le gambe ferme: solo corpo e naso.",
        "La torcia elettrica illumina anche un piccolo cerchio attorno a Ciccio.",
        "Steam Deck: i collegamenti a Steam creati col vecchio nome del file (CiccioMassacro.x86_64) funzionano di nuovo anche in modalità gioco.",
      ],
      en: [
        "When Cheech walks behind a building, the wall in front of him turns see-through around him.",
        "The outline behind walls no longer has frozen legs: just body and nose.",
        "The flashlight also lights a small circle around Cheech.",
        "Steam Deck: Steam shortcuts made with the old file name (CiccioMassacro.x86_64) work again, in Game Mode too.",
      ],
    },
  },
  {
    id: "2026-10-31-gobelino-luce-colline",
    data: "2026-10-31",
    progetto: "gobelino",
    titolo: { it: "La torcia sale sulle colline", en: "The torch climbs the hills" },
    punti: {
      it: [
        "In cima a colline e altopiani la luce della torcia parte dai piedi di Gobelino, non più dal terreno più in basso.",
        "La torcia illumina anche un piccolo cerchio attorno a Gobelino.",
        "Dietro a montagne e pareti il muro davanti a Gobelino diventa trasparente attorno a lui.",
        "La sagoma dietro ai muri non ha più le gambe ferme: solo corpo e naso.",
      ],
      en: [
        "On top of hills and plateaus the torchlight starts at Gobelino's feet, no longer from the lowest ground.",
        "The torch also lights a small circle around Gobelino.",
        "Behind mountains and walls, the wall in front of Gobelino turns see-through around him.",
        "The outline behind walls no longer has frozen legs: just body and nose.",
      ],
    },
  },
  {
    id: "2026-10-31-ciccio-mondo-fumetto",
    data: "2026-10-31",
    progetto: "ciccio",
    titolo: { it: "Anche la città di Ciccio è a fumetto", en: "Cheech's city turns into a comic too" },
    punti: {
      it: [
        "Contorni a inchiostro su Ciccio, predoni, motoseghe, mazze, pistole, lampioni, macerie e palazzi.",
        "Occhi grandi da fumetto: i predoni li hanno arrabbiati, sotto occhiali da sole e bende.",
        "Ombre a terra piene, come nei fumetti.",
      ],
      en: [
        "Ink outlines on Cheech, raiders, chainsaws, clubs, guns, street lamps, rubble and buildings.",
        "Big cartoon eyes: the raiders' are angry, under sunglasses and eyepatches.",
        "Solid shadows on the ground, like in comics.",
      ],
    },
  },
  {
    id: "2026-10-31-gobelino-mondo-fumetto",
    data: "2026-10-31",
    progetto: "gobelino",
    titolo: { it: "Anche il mondo di Gobelino è a fumetto", en: "Gobelino's world turns into a comic too" },
    punti: {
      it: [
        "Contorni a inchiostro su Gobelino, nemici, spade, alberi, rocce, casse, mercanti e pareti del terreno.",
        "Occhi grandi da fumetto: quelli di Gobelino guardano dove va, quelli dei nemici sono arrabbiati.",
        "Ombre a terra piene, come nei fumetti.",
      ],
      en: [
        "Ink outlines on Gobelino, enemies, swords, trees, rocks, chests, merchants and terrain walls.",
        "Big cartoon eyes: Gobelino's look where he goes, the enemies' are angry.",
        "Solid shadows on the ground, like in comics.",
      ],
    },
  },
  {
    id: "2026-10-31-ciccio-stile-fumetto",
    data: "2026-10-31",
    progetto: "ciccio",
    titolo: { it: "Ciccio Massacro diventa un fumetto (nero e rosso)", en: "Cheech Carnage turns into a comic (black and red)" },
    punti: {
      it: [
        "Interfaccia nello stile del sito: font Fredoka, contorni neri spessi, ombre piene e pulsanti a pillola.",
        "Più cupo di Gobelino: pannelli rosso scurissimo e rosso sangue per la scelta.",
        "Nuovo menù iniziale con il retino da fumetto, schizzi di sangue, Ciccio e un punk arrabbiato.",
        "Rifatti anche barre della vita, barra delle azioni, minimappa e schermate di comandi, opzioni e tutorial.",
      ],
      en: [
        "Interface in the style of the site: Fredoka font, thick black outlines, solid shadows and pill buttons.",
        "Darker than Gobelino: very dark red panels and blood red for the selection.",
        "New main menu with comic halftone dots, blood splats, Cheech and an angry punk.",
        "Health bars, action bar, minimap and the controls, options and tutorial screens are redone too.",
      ],
    },
  },
  {
    id: "2026-10-31-gobelino-stile-fumetto",
    data: "2026-10-31",
    progetto: "gobelino",
    titolo: { it: "Gobelino diventa un fumetto", en: "Gobelino turns into a comic" },
    punti: {
      it: [
        "Interfaccia nello stile del sito: font Fredoka, contorni neri spessi, ombre piene e pulsanti a pillola color crema.",
        "Pannelli coi verdi del sito e giallo per la scelta.",
        "Nuovo menù iniziale con i raggi, il titolo storto, Gobelino e un demone arrabbiato.",
        "Rifatti anche barre della vita, barra delle azioni, minimappa e schermate di comandi, opzioni e tutorial.",
      ],
      en: [
        "Interface in the style of the site: Fredoka font, thick black outlines, solid shadows and cream pill buttons.",
        "Panels in the site's greens and yellow for the selection.",
        "New main menu with rays, a tilted title, Gobelino and an angry demon.",
        "Health bars, action bar, minimap and the controls, options and tutorial screens are redone too.",
      ],
    },
  },
  {
    id: "2026-10-31-sito-motori-di-ricerca",
    data: "2026-10-31",
    progetto: "sito",
    titolo: { it: "Il sito si fa trovare", en: "The site gets found" },
    punti: {
      it: [
        "Ogni pagina ha il suo indirizzo in italiano e in inglese (per esempio /ciccio-massacro e /en/cheech-carnage), così i motori di ricerca trovano tutte e due le lingue.",
        "Le pagine dei giochi raccontano cosa si può fare in ogni gioco.",
        "Nasce questo devlog, con la storia dei giochi e del sito dal primo giorno.",
        "Sitemap, descrizioni per i motori di ricerca e anteprime per quando si condivide un link.",
      ],
      en: [
        "Every page has its own address in Italian and in English (for example /ciccio-massacro and /en/cheech-carnage), so search engines find both languages.",
        "The game pages tell what you can do in each game.",
        "This devlog is born, with the story of the games and the site from day one.",
        "Sitemap, descriptions for search engines and previews for when you share a link.",
      ],
    },
  },
  {
    id: "2026-10-30-sito-nasce-ufotizio",
    data: "2026-10-30",
    progetto: "sito",
    titolo: { it: "Nasce ufotizio.com", en: "ufotizio.com is born" },
    punti: {
      it: [
        "I giochi si giocano direttamente nel browser, con tastiera e mouse, controller o touch.",
        "Account senza password, con un link via email: i salvataggi ti seguono su ogni dispositivo.",
        "Schermo intero sempre in orizzontale, anche sui telefoni.",
        "Sotto ogni gioco le immagini e il link per scaricarlo da itch.io.",
        "Il sito è in italiano e in inglese, e la lingua scelta vale anche dentro i giochi.",
        "Il tema verde e la faccia di Ufotizio vengono dal suo logo.",
      ],
      en: [
        "The games are played right in the browser, with keyboard and mouse, controller or touch.",
        "Passwordless accounts, with a link by email: your saves follow you on every device.",
        "Fullscreen always in landscape, phones included.",
        "Under each game, its pictures and the link to download it from itch.io.",
        "The site is in Italian and in English, and the language you pick applies inside the games too.",
        "The green theme and Ufotizio's face come from its logo.",
      ],
    },
  },
  {
    id: "2026-10-30-ciccio-cheech-carnage",
    data: "2026-10-30",
    progetto: "ciccio",
    titolo: { it: "Cheech Carnage, l'inglese e la versione web", en: "Cheech Carnage, English and the web version" },
    punti: {
      it: [
        "Il gioco parla anche inglese, e in inglese si chiama Cheech Carnage.",
        "Pagina itch.io e tutorial in italiano e in inglese.",
        "Versione web per ufotizio.com con i controlli touch, più veloce sui telefoni.",
        "La telecamera si allontana quando esplori e si avvicina appena inizia un combattimento.",
        "Nemici più resistenti.",
        "I muri non sono più trasparenti: dietro si vedono le sagome, e la mappa si scopre un po' alla volta.",
        "Comandi più leggibili, da cambiare con Modifica; nelle Opzioni c'è la lingua.",
      ],
      en: [
        "The game speaks English too, and in English it's called Cheech Carnage.",
        "itch.io page and tutorial in Italian and in English.",
        "Web version for ufotizio.com with touch controls, faster on phones.",
        "The camera pulls back while you explore and moves in as soon as a fight starts.",
        "Tougher enemies.",
        "Walls are no longer see-through: you see outlines behind them, and the map reveals itself bit by bit.",
        "Clearer controls, changed with Edit; the language is in the Options.",
      ],
    },
  },
  {
    id: "2026-10-30-gobelino-catacombe",
    data: "2026-10-30",
    progetto: "gobelino",
    titolo: { it: "Catacombe, buio pesto e versione web", en: "Catacombs, pitch darkness and the web version" },
    punti: {
      it: [
        "Sotto i mausolei si aprono le catacombe, con ghoul, non morti e l'Abominio della cripta.",
        "Buio pesto: la torcia a due fasci e le ombre di montagne e pareti.",
        "Più nemici, orde di non morti, slam in aria con un tocco e mana dal colpo potente.",
        "La vita dei nemici si conta a punti.",
        "I muri non sono più trasparenti, e la mappa si scopre un po' alla volta.",
        "Versione web per ufotizio.com, in italiano e in inglese, più veloce sui telefoni.",
        "Comandi visibili sullo Steam Deck, comandi da lasciare vuoti ed eliminazione dei salvataggi.",
      ],
      en: [
        "Catacombs open under the mausoleums, with ghouls, undead and the Crypt Abomination.",
        "Pitch darkness: a two-beam torch and the shadows of mountains and walls.",
        "More enemies, undead hordes, a one-tap mid-air slam and mana from power strikes.",
        "Enemy health is counted in points.",
        "Walls are no longer see-through, and the map reveals itself bit by bit.",
        "Web version for ufotizio.com, in Italian and in English, faster on phones.",
        "Controls shown on the Steam Deck, bindings that can be left empty and save deletion.",
      ],
    },
  },
  {
    id: "2026-10-29-ciccio-buio-metro",
    data: "2026-10-29",
    progetto: "ciccio",
    titolo: { it: "Buio pesto, orde e metropolitana", en: "Pitch darkness, hordes and the metro" },
    punti: {
      it: [
        "La città è al buio pesto: si vede solo dove arriva la torcia elettrica, con un alone largo e le ombre dei muri.",
        "Orde da 50 a 200 zombie.",
        "Si scende nella metropolitana: stazioni buie, binari, vagoni abbandonati e mostri nati dalle mutazioni.",
        "La vita dei nemici si conta a punti.",
      ],
      en: [
        "The city is pitch dark: you only see where the flashlight reaches, with a wide halo and the shadows of the walls.",
        "Hordes of 50 to 200 zombies.",
        "You can go down into the metro: dark stations, tracks, abandoned carriages and monsters born of mutations.",
        "Enemy health is counted in points.",
      ],
    },
  },
  {
    id: "2026-10-28-ciccio-tastiera-orde",
    data: "2026-10-28",
    progetto: "ciccio",
    titolo: { it: "Tastiera e mouse, zombie più veloci", en: "Keyboard and mouse, faster zombies" },
    punti: {
      it: [
        "Si gioca anche con tastiera e mouse, e tutti i comandi si possono rimappare.",
        "Più nemici, le prime orde di zombie, e zombie molto più veloci.",
        "Slam in aria con un tocco; il carburante si guadagna col colpo potente e non si ricarica più da solo.",
        "Danni dei nemici fissi e cure più rare.",
        "Comandi visibili sullo Steam Deck ed eliminazione dei salvataggi.",
      ],
      en: [
        "You can play with keyboard and mouse too, and every control can be remapped.",
        "More enemies, the first zombie hordes, and much faster zombies.",
        "One-tap mid-air slam; fuel is earned with power strikes and no longer refills by itself.",
        "Fixed enemy damage and rarer healing.",
        "Controls shown on the Steam Deck and save deletion.",
      ],
    },
  },
  {
    id: "2026-10-28-gobelino-meccaniche-nuove",
    data: "2026-10-28",
    progetto: "gobelino",
    titolo: { it: "Le novità di Ciccio Massacro arrivano in Gobelino", en: "Cheech Carnage's new features come to Gobelino" },
    punti: {
      it: [
        "Le meccaniche nate in Ciccio Massacro passano a Gobelino, nella sua ambientazione fantasy: la Frenesia, gli attacchi istantanei, il tutorial a pagine.",
        "Il goblin si sporca di sangue a ogni nemico ucciso.",
        "Col mouse: clic sinistro per attaccare, tasto centrale per camminare verso il cursore.",
        "Pannello dei comandi più leggibile.",
      ],
      en: [
        "The mechanics born in Cheech Carnage move to Gobelino, in its fantasy setting: the Frenzy, instant attacks, the paged tutorial.",
        "The goblin gets covered in blood with every enemy he kills.",
        "With the mouse: left click to attack, middle button to walk towards the cursor.",
        "A clearer controls panel.",
      ],
    },
  },
  {
    id: "2026-10-27-ciccio-nasce",
    data: "2026-10-27",
    progetto: "ciccio",
    titolo: { it: "Nasce Ciccio Massacro", en: "Cheech Carnage is born" },
    punti: {
      it: [
        "Da Gobelino nasce un gioco nuovo, post-apocalittico: Ciccio, un sopravvissuto rosa, con la motosega e il bazooka.",
        "Una città a griglia senza fine, con interni ed edifici abbandonati, e nemici generati a caso.",
        "La batteria al posto della stamina e la torcia elettrica a cono.",
        "Sangue, ferite, voci in 8 bit, aggancio automatico del bersaglio e fuoco amico fra i nemici.",
        "La bomba H col colpo potente in aria e lo slam ovale.",
        "La Frenesia, con l'attacco speciale L1 + R1, e il tutorial a pagine.",
      ],
      en: [
        "A new post-apocalyptic game is born from Gobelino: Cheech, a pink survivor, with a chainsaw and a bazooka.",
        "An endless grid city, with interiors and abandoned buildings, and randomly generated enemies.",
        "A battery instead of stamina, and a cone-shaped flashlight.",
        "Blood, wounds, 8-bit voices, automatic target lock and friendly fire between enemies.",
        "The H-bomb with a mid-air power strike, and the oval slam.",
        "The Frenzy, with the L1 + R1 special attack, and the paged tutorial.",
      ],
    },
  },
  {
    id: "2026-10-26-gobelino-bilanciamento",
    data: "2026-10-26",
    progetto: "gobelino",
    titolo: { it: "Combattimento più rifinito e bilanciamento", en: "Sharper combat and balancing" },
    punti: {
      it: [
        "Carica orientabile, parata istantanea e aggancio del bersaglio più preciso.",
        "Boss nell'arena con le magie, e nemici che saltano e scendono dai rilievi.",
        "Slam aereo da caricare a mezz'aria, con danni in base all'altezza; arrivano gli arcieri.",
        "Crescita dei nemici unica con il livello di minaccia, curva dell'esperienza continua e vita che cresce ogni 4 livelli.",
        "Mouse e rimappatura dei comandi, 60 FPS stabili.",
      ],
      en: [
        "Steerable charge, instant parry and more precise target lock.",
        "Arena bosses with magic, and enemies that jump onto and down from higher ground.",
        "A mid-air slam you charge up, with damage based on height; archers arrive.",
        "One growth curve for enemies tied to the threat level, a continuous experience curve and health that grows every 4 levels.",
        "Mouse support and control remapping, a steady 60 FPS.",
      ],
    },
  },
  {
    id: "2026-10-24-gobelino-souls",
    data: "2026-10-24",
    progetto: "gobelino",
    titolo: { it: "Combattimento in stile Souls", en: "Souls-like combat" },
    punti: {
      it: [
        "Il combattimento diventa in stile Souls, con la stamina e la mappa completa.",
        "Tre slot di salvataggio.",
        "Nemici solidi e più forti, che saltano.",
        "Corsa, focus per vedere meglio gli oggetti e nuovi potenziamenti.",
        "Build per Windows su itch.io, adatta anche all'MSI Claw 8.",
      ],
      en: [
        "Combat turns Souls-like, with stamina and the full map.",
        "Three save slots.",
        "Solid, stronger enemies that jump.",
        "Running, focus to spot items better, and new upgrades.",
        "A Windows build on itch.io, also fit for the MSI Claw 8.",
      ],
    },
  },
  {
    id: "2026-10-23-gobelino-montagne",
    data: "2026-10-23",
    progetto: "gobelino",
    titolo: { it: "Montagne, caverne e mercanti", en: "Mountains, caves and merchants" },
    punti: {
      it: [
        "Montagne, caverne e sotterranei con i boss.",
        "Burroni da saltare, passaggi nelle pareti e muri che diventano trasparenti.",
        "Il goblin disegnato a china, con le espressioni.",
        "Mercanti ambulanti per vendere il bottino e comprare oggetti rari.",
        "Nemici con la guardia e più attacchi; inventario a griglia.",
        "Salvataggi, e schermo intero sullo Steam Deck.",
      ],
      en: [
        "Mountains, caves and dungeons with bosses.",
        "Ravines to jump over, passages in the walls and walls that turn see-through.",
        "The goblin drawn in ink, with facial expressions.",
        "Wandering merchants to sell your loot and buy rare items.",
        "Enemies with a guard and more attacks; a grid inventory.",
        "Saving, and fullscreen on the Steam Deck.",
      ],
    },
  },
  {
    id: "2026-10-22-gobelino-isometrico",
    data: "2026-10-22",
    progetto: "gobelino",
    titolo: { it: "Un mondo isometrico a più altezze", en: "An isometric world on many levels" },
    punti: {
      it: [
        "Terreno isometrico a blocchi su più altezze, da scalare col salto.",
        "Salto, corsa, scivolata e schivata orientabile.",
        "Magia, colpo caricato, la torcia e la notte.",
        "Minimappa, casse e inventario; le sfide dei totem.",
        "Comandi corretti sullo Steam Deck e build per Linux.",
      ],
      en: [
        "Isometric block terrain on several heights, to climb by jumping.",
        "Jump, run, slide and a steerable dodge.",
        "Magic, a charged strike, the torch and the night.",
        "Minimap, chests and inventory; the totem challenges.",
        "Correct controls on the Steam Deck and a Linux build.",
      ],
    },
  },
  {
    id: "2026-10-21-gobelino-nasce",
    data: "2026-10-21",
    progetto: "gobelino",
    titolo: { it: "Nasce Gobelino", en: "Gobelino is born" },
    punti: {
      it: [
        "Primo giorno: un progetto Godot 4 in 2D e il documento di design, con un goblin come protagonista.",
        "Il primo prototipo giocabile: menù e livello di prova con il combattimento.",
        "Combo, colpo potente, schivate concatenate, pozioni, scudo e i primi tipi di nemici.",
        "Suoni sintetizzati e livelli del personaggio.",
        "A ogni modifica le build vanno da sole su itch.io.",
      ],
      en: [
        "Day one: a 2D Godot 4 project and the design document, with a goblin as the hero.",
        "The first playable prototype: menu and test level with combat.",
        "Combos, power strike, chained dodges, potions, shield and the first enemy types.",
        "Synthesized sounds and character levels.",
        "With every change the builds go to itch.io by themselves.",
      ],
    },
  },
];
