// Devlog del sito e dei giochi, in italiano e in inglese (sempre allineati),
// dalla voce più recente. Solo dati: il Worker li scrive nella pagina
// /devlog e nelle "Ultime novità" della home (src/pagine.js).
//
// Una voce a settimana (da lunedì a domenica) per ogni progetto. La prima
// novità della settimana apre la voce in cima; le altre la aggiornano (punti,
// titolo e data) invece di aggiungerne un'altra. Si scrive per chi gioca:
// cosa c'è di nuovo e perché è bello, in al massimo 5 punti di una o due
// frasi. Niente dettagli tecnici, numeri del bilanciamento, piccole
// correzioni o cose cambiate e poi rifatte nella stessa settimana: quello sta
// nei commit dei repo. Le novità solo tecniche del sito non entrano.
//
// id: il lunedì della settimana e il progetto (per esempio
// "2026-11-23-ciccio"); è anche l'ancora della voce nella pagina
// (/devlog#id) e non cambia più. data: il giorno dell'ultima novità della
// voce. progetto: "ciccio", "gobelino" o "sito" (vedi PROGETTI).

export const PROGETTI = {
  ciccio: { nome: "ciccio.nome", pagina: "ciccio" },
  gobelino: { nome: "gobelino.nome", pagina: "gobelino" },
  sito: { nome: "devlog.sito", pagina: "home" },
};

export const DEVLOG = [
  {
    id: "2026-12-14-ciccio",
    data: "2026-12-17",
    progetto: "ciccio",
    titolo: { it: "Trentuno traguardi e i nomi dei tasti del tuo controller", en: "Thirty-one achievements and button names for your controller" },
    punti: {
      it: [
        "Arrivano i traguardi: sono 31, dalla fuga dal laboratorio all'ondata 20 dell'Orda, passando per la S in tutti i livelli e i cinquemila nemici abbattuti. Quando ne sblocchi uno scende un avviso con la sua medaglia e una campanella, senza fermare il gioco.",
        "Nel menù principale c'è la pagina Traguardi: quelli fatti, quelli da fare e a che punto sei, più le statistiche della tua carneficina, come nemici abbattuti, élite col nome, bombe H e colpi parati.",
        "Quello che hai già fatto nelle partite salvate si sblocca subito, al primo avvio. Giocando qui con l'accesso fatto i traguardi restano sul tuo account, e quelli fatti su browser diversi si mettono insieme.",
        "I tasti a schermo seguono il controller che stai usando: Xbox, PlayStation coi suoi simboli, Nintendo o Steam Deck. Se il tuo viene riconosciuto male, in Opzioni scegli i nomi a mano.",
      ],
      en: [
        "Achievements are here: 31 of them, from escaping the lab to wave 20 of the Horde, by way of an S in every level and five thousand enemies taken down. Unlock one and a notice drops in with its medal and a bell, without stopping the game.",
        "The main menu has an Achievements page: what you've done, what's left and how far along you are, plus the stats of your carnage, like enemies taken down, named elites, H-bombs and hits parried.",
        "Whatever you've already done in your saved games unlocks right away, the first time you start. Play here signed in and your achievements stay on your account, and the ones earned in different browsers come together.",
        "On-screen buttons follow the controller you're using: Xbox, PlayStation with its symbols, Nintendo or Steam Deck. If yours is misread, pick the names yourself in Options.",
      ],
    },
  },
  {
    id: "2026-12-07-ciccio",
    data: "2026-12-11",
    progetto: "ciccio",
    titolo: { it: "Munizioni per ogni arma, modifiche, pezzi unici, élite col nome e la modalità Orda", en: "Ammo for every weapon, mods, unique gear, named elites and Horde mode" },
    punti: {
      it: [
        "Addio barre di benzina e batteria: ogni arma ha le sue munizioni e i nemici abbattuti lasciano scatole per quelle che stanno finendo; la motosega taglia anche a secco. Col controller granate, molotov e mine stanno su L3: le scegli con la croce e le lanci anche correndo.",
        "Arrivano le modifiche: ogni tre livelli una scheda viola cambia un'azione invece di un numero, come i missili a grappolo o il taser a catena; se ne tengono tre, e dopo i boss se ne sceglie una fra tre. Coi rottami, all'officina dei commercianti, migliori sei armi per sempre.",
        "In fondo a ogni livello senza boss ti aspetta un élite col suo nome, chiuso con te in una piccola arena: il Casellante, il Macellaio, la Sirena e altri tre. Sono veri mini boss: schivano, contrattaccano e, se li martelli, spariscono nel fumo. Battuti, lasciano un pezzo unico.",
        "A fine livello arriva il voto, da S a C, e ogni livello tiene il suo record; con Scegli livello rigiochi i livelli finiti tenendo quello che guadagni. Intanto Topo, un sopravvissuto cinico in cima alla Torre, commenta tutto alla radio senza fermare il gioco.",
        "Nuova modalità Orda, dal menù principale: ondate senza fine in un piazzale tutto suo, con lo stesso Ciccio per tutti, un élite ogni quattro ondate e un boss ogni dieci. Più uccidi senza fermarti, più punti fai, e giocando qui con l'accesso il tuo record entra nella classifica.",
      ],
      en: [
        "Goodbye fuel and battery bars: every weapon has its own ammo, and the enemies you take down drop boxes for the ones running low; the chainsaw cuts even when dry. On a controller grenades, molotovs and mines share L3: pick one with the D-pad and throw it on the run.",
        "Here come the mods: every three levels a purple card changes an action instead of a number, like cluster rockets or a chain taser; you keep three, and after the bosses you pick one out of three. With scrap, at the traders' workshop, you upgrade six weapons for good.",
        "At the end of every level without a boss a named elite is waiting, locked in a small arena with you: the Tollkeeper, the Butcher, the Siren and three more. They're true mini bosses: they dodge, strike back and vanish in smoke if you pound them. Beat one and it drops a unique piece.",
        "Every level now ends with a grade from S to C, and each level keeps its record; Choose level lets you replay finished levels, keeping whatever you earn. Meanwhile Rat, a cynical survivor at the top of the Tower, comments on everything over the radio without stopping the game.",
        "New Horde mode, from the main menu: endless waves in an arena of its own, with the same Cheech for everyone, an elite every four waves and a boss every ten. Keep killing without a break to score more, and play here signed in to get your best score on the leaderboard.",
      ],
    },
  },
  {
    id: "2026-12-07-sito",
    data: "2026-12-08",
    progetto: "sito",
    titolo: { it: "Giochi in cima alla home, pulsante Gioca e gestione dell'account", en: "Games at the top of the home page, a Play button and account management" },
    punti: {
      it: [
        "Il devlog ha una voce a settimana per ogni gioco e per il sito, ed è più facile da leggere; si può seguire anche col feed RSS.",
        "La scheda di Ciccio Massacro racconta il gioco com'è oggi: la campagna in otto livelli, le armi nuove e Nuova partita+.",
        "In home i giochi stanno subito in cima, col nome, una frase e la data dell'ultimo aggiornamento al posto delle vecchie copertine.",
        "Nelle pagine dei giochi il gioco parte col pulsante Gioca, così la pagina si apre subito, e sotto ci sono le sue ultime novità.",
        "Dall'icona del profilo, con Gestisci l'account, vedi i salvataggi che hai sull'account e puoi cancellarli gioco per gioco, o cancellare l'account.",
      ],
      en: [
        "The devlog now has one entry a week per game and for the site, and it's easier to read; you can also follow it via RSS.",
        "The Cheech Carnage page describes the game as it is today: the eight-level campaign, the new weapons and New game+.",
        "On the home page the games are right at the top, with their name, a line of text and the date of their latest update instead of the old covers.",
        "On the game pages the game starts with the Play button, so the page opens right away, and its latest news is shown below.",
        "From the profile icon, under Manage account, you can see the saves on your account and delete them game by game, or delete your account.",
      ],
    },
  },
  {
    id: "2026-11-23-ciccio",
    data: "2026-11-29",
    progetto: "ciccio",
    titolo: { it: "Nuova partita+, una città più viva e un gioco più fluido", en: "New game+, a livelier city and a smoother game" },
    punti: {
      it: [
        "Da un livello all'altro si passa davvero: Ciccio salta giù dal ponte crollato, si butta nella botola, parte con l'ambulanza, e nel livello dopo lo ritrovi dove è arrivato. Sul tetto della Torre, sconfitto il boss, si vola via in elicottero.",
        "La città è ricca di dettagli: buche piene d'acqua, graffiti, insegne spente e oggetti diversi in ogni livello. E c'è il clima: di notte nel Centro piove, nelle fogne c'è la nebbia e dalle auto ribaltate sale il fumo.",
        "Finita la campagna compare Nuova partita+: si ricomincia dal primo livello con lo stesso Ciccio, armi e oggetti compresi, e a ogni giro i nemici sono più forti.",
        "Molti più nemici, con branchi di zombie al seguito dei predoni, e bottino da ognuno. Nel browser il gioco è molto più fluido, anche sui telefoni.",
      ],
      en: [
        "You really travel from one level to the next: Cheech jumps off the collapsed bridge, drops through the hatch, speeds off in the ambulance, and in the next level you find him right where he landed. On the Tower roof, once the boss is down, you fly away by helicopter.",
        "The city is full of detail: potholes full of water, graffiti, dead signs and different props in every level. And there's weather: Downtown it rains at night, the sewers are foggy and smoke rises from flipped cars.",
        "Once the campaign is done, New game+ appears: start again from the first level with the same Cheech, weapons and items included, and every round the enemies get tougher.",
        "Many more enemies, with packs of zombies following the raiders, and loot from every one of them. In the browser the game is much smoother, even on phones.",
      ],
    },
  },
  {
    id: "2026-11-23-sito",
    data: "2026-11-25",
    progetto: "sito",
    titolo: { it: "Le email di accesso arrivano", en: "Sign-in emails now arrive" },
    punti: {
      it: [
        "Chi provava a registrarsi o ad accedere non riceveva l'email con il link: ora parte davvero. Se non ti era arrivata, riprova pure.",
      ],
      en: [
        "If you tried to sign up or sign in, the email with the link never came: now it really goes out. If it didn't reach you before, give it another try.",
      ],
    },
  },
  {
    id: "2026-11-16-ciccio",
    data: "2026-11-22",
    progetto: "ciccio",
    titolo: { it: "La campagna è completa: otto livelli e il boss finale", en: "The campaign is complete: eight levels and the final boss" },
    punti: {
      it: [
        "Al posto della città generata a caso c'è una campagna di otto livelli fatti a mano, dalla Periferia alla Torre del signore della guerra, passando per Supermercato, Centro, Metro, Fogne, Ospedale e Fabbrica, con checkpoint, segreti e arene.",
        "Sul tetto della Torre il Signore della Guerra si affronta in tre fasi, poi arrivano il finale e i titoli di coda, con Valle88, che ha disegnato Ciccio, e i ringraziamenti agli amici che l'hanno provato.",
        "Armi e trucchi nuovi: granate, taser, mine elettriche e molotov. Gli zombie ora ti si aggrappano addosso e ti mordono.",
        "Otto nemici nuovi, dai bombaroli con la dinamite ai cecchini col laser, e ogni tipo ha la sua faccia. Chi uccide si ricarica di benzina, così gli scontri sono più frenetici.",
      ],
      en: [
        "The randomly generated city is replaced by a campaign of eight handmade levels, from the Suburbs to the warlord's Tower, through the Supermarket, Downtown, the Subway, the Sewers, the Hospital and the Factory, with checkpoints, secrets and arenas.",
        "On the Tower roof you face the Warlord in three phases, then come the ending and the credits, with Valle88, who drew Cheech, and thanks to the friends who tested the game.",
        "New weapons and tricks: grenades, a taser, electric mines and molotovs. Zombies now cling to you and bite.",
        "Eight new enemies, from bombers with dynamite to laser snipers, and every type has its own face. Killing refuels you, so fights are more frantic.",
      ],
    },
  },
  {
    id: "2026-11-09-ciccio",
    data: "2026-11-12",
    progetto: "ciccio",
    titolo: { it: "Il laboratorio, armi nuove e una città da radere al suolo", en: "The lab, new weapons and a city to raze" },
    punti: {
      it: [
        "Una nuova partita comincia in un laboratorio sotterraneo abbandonato: Ciccio esce da una capsula criogenica e impara una mossa per stanza, fino al Guardiano del laboratorio, il primo mini-boss. Chi conosce già il gioco può saltarlo.",
        "Armi nuove: la Gatling Gun, che si surriscalda, il tirapugni, che con la Frenesia diventa la raffica A-TATATATA, e dai boss il fucile a pompa, il fucile al plasma e il Cetriolone, un raggio laser che disintegra tutto.",
        "Si spacca tutto: alberi, lampioni e rottami esplodono, i palazzi crollano sotto i colpi e quello che distruggi ti ripaga in benzina e batteria.",
        "La musica si accende anche nel browser: canzoni rimasterizzate che suonano intere e si scatenano con le serie di uccisioni, più una per il boss e una per il tutorial.",
        "I nemici uccisi non tornano più, si salva quando vuoi e nei sotterranei ogni piano ha un custode che tiene chiuse le scale.",
      ],
      en: [
        "A new game starts in an abandoned underground lab: Cheech crawls out of a cryo pod and learns one move per room, up to the Lab Warden, the first mini-boss. If you already know the game you can skip it.",
        "New weapons: the Gatling Gun, which overheats, brass knuckles, which turn into the A-TATATATA barrage during Frenzy, and from the bosses the pump shotgun, the plasma rifle and the Big Cucumber, a laser beam that disintegrates everything.",
        "Everything breaks: trees, street lamps and wrecks blow up, buildings collapse under your blows and whatever you destroy pays you back in fuel and battery.",
        "The music is on in the browser too: remastered songs that play in full and kick in with kill streaks, plus one for the boss and one for the tutorial.",
        "Enemies you kill stay dead, you can save whenever you like and underground every floor has a keeper holding the stairs shut.",
      ],
    },
  },
  {
    id: "2026-11-02-ciccio",
    data: "2026-11-08",
    progetto: "ciccio",
    titolo: { it: "Colpi che si sentono, élite, missioni e la prima musica", en: "Hits you can feel, elites, missions and the first music" },
    punti: {
      it: [
        "Colpi più soddisfacenti: i nemici barcollano e volano via, il sangue schizza, la telecamera trema e il controller vibra. Dopo una parata perfetta parte un contrattacco dorato con il triplo dei danni.",
        "Una città nuova, con viali irregolari, piazze e vicoli ciechi, più larga e più affollata: élite con l'aura dorata, orde a ondate, predoni col fucile a pompa e col mitra, e le missioni dei commercianti.",
        "Ci si cura uccidendo: ogni nemico abbattuto lascia una sfera rossa di vita, e l'esperienza arriva in sfere gialle da raccogliere al volo. La Frenesia ti scatena per 5 secondi con danni tripli.",
        "Arriva la colonna sonora: canzoni originali a strati che crescono con l'azione, accese nella versione per PC e qui nel browser da Opzioni → Musica.",
        "Tutorial giocabile in cui Ciccio non muore, e nuove opzioni: difficoltà, vibrazione, sangue e dimensione dell'interfaccia.",
      ],
      en: [
        "More satisfying hits: enemies stagger and go flying, blood sprays, the camera shakes and the controller vibrates. After a perfect parry comes a golden counter with triple damage.",
        "A new city, with irregular avenues, squares and dead ends, roomier and more crowded: elites with a golden aura, hordes in waves, raiders with shotguns and submachine guns, and missions from the traders.",
        "Killing heals you: every enemy you take down drops a red health orb, and experience comes in yellow orbs you grab on the fly. Frenzy unleashes you for 5 seconds with triple damage.",
        "The soundtrack arrives: original layered songs that grow with the action, on in the PC version and, here in the browser, from Options → Music.",
        "A playable tutorial where Cheech can't die, and new options: difficulty, vibration, blood and interface size.",
      ],
    },
  },
  {
    id: "2026-11-02-gobelino",
    data: "2026-11-07",
    progetto: "gobelino",
    titolo: { it: "Colpi che si sentono, élite e missioni", en: "Hits you can feel, elites and missions" },
    punti: {
      it: [
        "Colpi più soddisfacenti: i nemici barcollano e volano via, il sangue schizza, la telecamera trema e il controller vibra. Dopo una parata perfetta parte un contrattacco dorato con il triplo dei danni.",
        "Un mondo più vivo, con colline e boschi irregolari, caverne che serpeggiano e montagne più alte; élite con l'aura dorata, orde di non morti a ondate e le missioni dei mercanti.",
        "Le pozioni si bevono appena raccolte e l'esperienza arriva in sfere gialle: per curarsi bisogna uccidere in fretta. E si sale di livello prima.",
        "Tutorial giocabile in cui il goblin non muore, e nuove opzioni: difficoltà, vibrazione, sangue e dimensione dell'interfaccia.",
      ],
      en: [
        "More satisfying hits: enemies stagger and go flying, blood sprays, the camera shakes and the controller vibrates. After a perfect parry comes a golden counter with triple damage.",
        "A livelier world, with irregular hills and woods, winding caves and taller mountains; elites with a golden aura, undead hordes in waves and missions from the merchants.",
        "Potions are drunk as soon as you pick them up and experience comes in yellow orbs: to heal you have to kill fast. And you level up sooner.",
        "A playable tutorial where the goblin can't die, and new options: difficulty, vibration, blood and interface size.",
      ],
    },
  },
  {
    id: "2026-11-02-sito",
    data: "2026-11-03",
    progetto: "sito",
    titolo: { it: "Pagina Contattami e icona del profilo", en: "Contact page and profile icon" },
    punti: {
      it: [
        "Nuova pagina Contattami: scrivi nome, email e messaggio e mi arriva direttamente per email.",
        "Con l'accesso fatto, nell'intestazione c'è solo l'icona del profilo: toccandola vedi la tua email e il pulsante Esci.",
      ],
      en: [
        "New Contact me page: write your name, email and message and it comes straight to my inbox.",
        "When you're signed in, the header just shows a profile icon: tap it to see your email and the Sign out button.",
      ],
    },
  },
  {
    id: "2026-10-26-ciccio",
    data: "2026-11-01",
    progetto: "ciccio",
    titolo: { it: "Nasce Ciccio Massacro", en: "Cheech Carnage is born" },
    punti: {
      it: [
        "Da Gobelino nasce un gioco post-apocalittico: Ciccio, un sopravvissuto rosa e rotondo con la motosega e il bazooka, in una città in rovina al buio pesto, con orde fino a 200 zombie e la metropolitana.",
        "La batteria al posto della stamina, la torcia elettrica, la bomba H sganciata con il colpo potente in aria e la Frenesia, con l'attacco speciale L1 + R1.",
        "In inglese si chiama Cheech Carnage, e si gioca anche qui nel browser: con tastiera e mouse, controller o, sul telefono, col pollice nella Modalità Touch.",
        "Stile fumetto nero e rosso: contorni spessi, occhioni cattivi e un ghigno pieno di denti, nati da un disegno di Valentina. E i nemici gli somigliano.",
      ],
      en: [
        "A post-apocalyptic game is born from Gobelino: Cheech, a round pink survivor with a chainsaw and a bazooka, in a ruined city in pitch darkness, with hordes of up to 200 zombies and the subway.",
        "A battery instead of stamina, a flashlight, the H-bomb dropped with a mid-air power strike and the Frenzy, with the L1 + R1 special attack.",
        "In Italian it's called Ciccio Massacro, and you can play it right here in the browser: with keyboard and mouse, a controller or, on your phone, with just your thumb in Touch Mode.",
        "A black and red comic style: thick outlines, big mean eyes and a toothy grin, from a drawing by Valentina. And the enemies look like him.",
      ],
    },
  },
  {
    id: "2026-10-26-gobelino",
    data: "2026-11-01",
    progetto: "gobelino",
    titolo: { it: "Gobelino arriva nel browser e diventa un fumetto", en: "Gobelino comes to the browser and turns into a comic" },
    punti: {
      it: [
        "Si gioca anche qui sul sito, in italiano e in inglese, e dal telefono con la Modalità Touch: tieni premuto Attacco e il goblin fa da solo combo, salti e slam.",
        "Sotto i mausolei si aprono le catacombe, con ghoul, orde di non morti e l'Abominio della cripta, nel buio pesto rotto solo dalla torcia.",
        "Da Ciccio Massacro arrivano la Frenesia, con l'attacco speciale L1 + R1, e il tutorial a pagine; i boss nell'arena lanciano magie e compaiono gli arcieri.",
        "Tutto diventa un fumetto: contorni a inchiostro, occhioni, ombre piene e un'interfaccia nello stile del sito. E i nemici sono goblin come Gobelino, ognuno con la sua faccia.",
      ],
      en: [
        "You can play it right here on the site, in Italian and English, and on your phone in Touch Mode: hold Attack and the goblin does combos, jumps and slams by himself.",
        "Catacombs open under the mausoleums, with ghouls, undead hordes and the Crypt Abomination, in pitch darkness broken only by your torch.",
        "From Cheech Carnage come the Frenzy, with the L1 + R1 special attack, and the paged tutorial; arena bosses cast spells and archers show up.",
        "Everything turns into a comic: ink outlines, big eyes, solid shadows and an interface in the site's style. And the enemies are goblins like Gobelino, each with a face of its own.",
      ],
    },
  },
  {
    id: "2026-10-26-sito",
    data: "2026-11-01",
    progetto: "sito",
    titolo: { it: "Nasce ufotizio.com", en: "ufotizio.com is born" },
    punti: {
      it: [
        "Si gioca direttamente nel browser, con tastiera e mouse, controller o touch, e lo schermo intero è sempre in orizzontale, anche sui telefoni.",
        "Account senza password, con un link via email: i salvataggi ti seguono su ogni dispositivo.",
        "Il sito parla italiano e inglese, e la lingua scelta vale anche dentro i giochi. Nascono anche questo devlog e la pagina Privacy: le visite si contano solo se accetti i cookie.",
        "In home mi presento: chi sono e perché faccio questi giochi con Claude Code e altri agenti AI.",
      ],
      en: [
        "Play the games right in your browser, with keyboard and mouse, a controller or touch, and fullscreen is always landscape, even on phones.",
        "Passwordless accounts with an email link: your saves follow you on every device.",
        "The site speaks Italian and English, and the language you pick carries over into the games. This devlog and the Privacy page are born too: visits are only counted if you accept cookies.",
        "On the home page I introduce myself: who I am and why I make these games with Claude Code and other AI agents.",
      ],
    },
  },
  {
    id: "2026-10-19-gobelino",
    data: "2026-10-24",
    progetto: "gobelino",
    titolo: { it: "Nasce Gobelino", en: "Gobelino is born" },
    punti: {
      it: [
        "Un goblin, una spada e un mondo isometrico a più altezze, da scalare col salto: il primo prototipo giocabile, fatto con Godot 4.",
        "Combattimento in stile Souls: combo, colpo potente, schivate concatenate, scudo e stamina.",
        "Montagne, caverne e sotterranei con i boss, la torcia per la notte e i mercanti ambulanti a cui vendere il bottino.",
        "Tre slot di salvataggio e le versioni per Windows e Linux, anche per Steam Deck, su itch.io.",
      ],
      en: [
        "A goblin, a sword and an isometric world on many levels to climb by jumping: the first playable prototype, made with Godot 4.",
        "Souls-like combat: combos, power strikes, chained dodges, a shield and stamina.",
        "Mountains, caves and dungeons with bosses, a torch for the night and wandering merchants to sell your loot to.",
        "Three save slots, and the Windows and Linux versions, Steam Deck included, on itch.io.",
      ],
    },
  },
];

// Prima di dicembre 2026 c'era una voce per ogni novità, con id
// "<giorno>-<progetto>-<titolo>": qui restano quegli id, sotto la voce della
// settimana in cui sono confluiti. La pagina li scrive come ancore vuote
// dentro quella voce, così i vecchi link /devlog#... portano ancora nel posto
// giusto. Non si aggiungono più.
export const VECCHIE_ANCORE = {
  "2026-12-07-ciccio": ["2026-12-08-ciccio-frecce-aggancio"],
  "2026-11-23-ciccio": [
    "2026-11-29-ciccio-carneficina-web-fluido", "2026-11-29-ciccio-nuova-partita-plus",
    "2026-11-28-ciccio-citta-viva", "2026-11-28-ciccio-terreno", "2026-11-27-ciccio-uscite-livelli",
    "2026-11-23-ciccio-aggancio-steam-deck",
  ],
  "2026-11-23-sito": [
    "2026-11-25-sito-email-accesso",
  ],
  "2026-11-16-ciccio": [
    "2026-11-22-ciccio-aggancio", "2026-11-22-ciccio-levette",
    "2026-11-21-ciccio-nemici-nuovi-livelli", "2026-11-20-ciccio-nemici-diversi",
    "2026-11-20-ciccio-benzina-ritmo", "2026-11-19-ciccio-comandi-mine-molotov",
    "2026-11-17-ciccio-granate-taser", "2026-11-17-ciccio-titoli", "2026-11-17-ciccio-torre",
    "2026-11-17-ciccio-fabbrica", "2026-11-17-ciccio-ospedale", "2026-11-17-ciccio-fogne",
    "2026-11-17-ciccio-metro", "2026-11-17-ciccio-centro", "2026-11-17-ciccio-supermercato",
    "2026-11-16-ciccio-campagna-periferia", "2026-11-16-ciccio-urlo-raffica",
    "2026-11-16-ciccio-slam-bazooka-touch",
  ],
  "2026-11-09-ciccio": [
    "2026-11-12-ciccio-taniche-boss", "2026-11-11-ciccio-nemici-non-tornano",
    "2026-11-11-ciccio-musica-piano-boss", "2026-11-11-ciccio-musica-rimasterizzata",
    "2026-11-11-ciccio-basso-altoparlanti", "2026-11-11-ciccio-armi-audio-taniche",
    "2026-11-11-ciccio-musica-serie", "2026-11-11-ciccio-distruzione",
    "2026-11-11-ciccio-fucile-a-pompa", "2026-11-11-ciccio-musica-a-strati",
    "2026-11-10-ciccio-sotterranei", "2026-11-10-ciccio-armi-dei-boss",
    "2026-11-10-ciccio-laboratorio-web", "2026-11-10-ciccio-musica-calma",
    "2026-11-10-ciccio-tirapugni", "2026-11-09-ciccio-frenesia-l1",
    "2026-11-09-ciccio-musica-tutorial", "2026-11-09-ciccio-laboratorio",
    "2026-11-09-ciccio-tregue", "2026-11-09-ciccio-avvisi", "2026-11-09-ciccio-bilanciamento",
    "2026-11-09-ciccio-gatling-calore", "2026-11-09-ciccio-gatling",
    "2026-11-09-ciccio-musica-browser",
  ],
  "2026-11-02-ciccio": [
    "2026-11-08-ciccio-musica-strati", "2026-11-08-ciccio-arene-grandi",
    "2026-11-08-ciccio-frenesia-buff", "2026-11-08-ciccio-sfere-rosse",
    "2026-11-08-ciccio-musica-spenta", "2026-11-08-ciccio-musica",
    "2026-11-07-ciccio-armi-spappolati", "2026-11-07-ciccio-scorte-sfere",
    "2026-11-07-ciccio-livelli-scorte", "2026-11-07-ciccio-colpi-missioni",
    "2026-11-07-ciccio-citta-orde", "2026-11-03-ciccio-licenze",
    "2026-11-02-ciccio-tutorial-nemici", "2026-11-02-ciccio-tutorial-giocabile",
  ],
  "2026-11-02-gobelino": [
    "2026-11-07-gobelino-pozioni-sfere", "2026-11-07-gobelino-livelli-pozioni",
    "2026-11-07-gobelino-colpi-missioni", "2026-11-07-gobelino-mondo-orde",
    "2026-11-03-gobelino-licenze", "2026-11-02-gobelino-tutorial-nemici",
    "2026-11-02-gobelino-tutorial-giocabile",
  ],
  "2026-11-02-sito": [
    "2026-11-03-sito-sicurezza", "2026-11-02-sito-contattami-profilo",
  ],
  "2026-10-26-ciccio": [
    "2026-11-01-ciccio-interagisci-touch", "2026-11-01-ciccio-nemici-somiglianti",
    "2026-11-01-ciccio-modalita-touch", "2026-11-01-ciccio-furioso", "2026-10-31-ciccio-nuovo-look",
    "2026-10-31-ciccio-muri-trasparenti", "2026-10-31-ciccio-mondo-fumetto",
    "2026-10-31-ciccio-stile-fumetto", "2026-10-30-ciccio-cheech-carnage",
    "2026-10-29-ciccio-buio-metro", "2026-10-28-ciccio-tastiera-orde", "2026-10-27-ciccio-nasce",
  ],
  "2026-10-26-gobelino": [
    "2026-11-01-gobelino-interagisci-touch", "2026-11-01-gobelino-goblin",
    "2026-11-01-gobelino-modalita-touch", "2026-10-31-gobelino-luce-colline",
    "2026-10-31-gobelino-mondo-fumetto", "2026-10-31-gobelino-stile-fumetto",
    "2026-10-30-gobelino-catacombe", "2026-10-28-gobelino-meccaniche-nuove",
    "2026-10-26-gobelino-bilanciamento",
  ],
  "2026-10-26-sito": [
    "2026-11-01-sito-chi-ha-creato-ufotizio", "2026-10-31-sito-analytics",
    "2026-10-31-sito-motori-di-ricerca", "2026-10-30-sito-nasce-ufotizio",
  ],
  "2026-10-19-gobelino": [
    "2026-10-24-gobelino-souls", "2026-10-23-gobelino-montagne", "2026-10-22-gobelino-isometrico",
    "2026-10-21-gobelino-nasce",
  ],
};
