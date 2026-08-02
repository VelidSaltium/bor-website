import { Screenshot, Devlog, Feature, SystemSpec, GameMetadata, Region, Character, MagicAbility, Boss, TimelineEvent } from '../types';

import heroBannerImg from '../assets/images/burden_hero_banner_1785443878839.webp';
import screenshot1Img from '../assets/images/burden_screenshot_1_1785443891601.webp';
import screenshot2Img from '../assets/images/burden_screenshot_2_1785443905765.webp';
import screenshot3Img from '../assets/images/burden_screenshot_3_1785443918484.webp';

export const GAME_METADATA: GameMetadata = {
  title: "Burden of Revenge",
  subtitleEn: "A Story-Driven 3D Action-Adventure Puzzle Platformer",
  subtitleDe: "Ein story-basiertes 3D-Action-Adventure-Rätsel-Platformer",
  developer: "Saltium Games",
  publisher: "Saltium Games",
  releaseDateEn: "Coming Soon (Wishlist on Steam)",
  releaseDateDe: "Demnächst erhältlich (Auf die Steam-Wunschliste setzen)",
  steamUrl: "https://store.steampowered.com/app/2780650/Burden_of_Revenge/",
  steamAppId: "2780650",
  genresEn: ["Action-Adventure", "Puzzle Platformer", "Story Rich", "Naturepunk", "Indie"],
  genresDe: ["Action-Adventure", "Rätsel-Platformer", "Story-Reich", "Naturepunk", "Indie"],
  platforms: ["PC (Steam)", "PlayStation 5"],
  tags: [
    "Naturepunk",
    "Story Rich",
    "3D Platformer",
    "Magitech Gauntlet",
    "Atmospheric",
    "Third-Person",
    "Singleplayer",
    "Mystery & Lore"
  ]
};

export const FEATURES: Feature[] = [
  {
    id: "naturepunk-world",
    icon: "Globe",
    titleEn: "Immersive Naturepunk World",
    titleDe: "Immersive Naturepunk-Welt",
    descriptionEn: "Explore six hand-crafted regions where vibrant, magical flora and decaying magitech industry collide.",
    descriptionDe: "Erkunde sechs handgefertigte Regionen, in denen magische Flora und zerfallende Magitech-Industrie aufeinandertreffen.",
    detailEn: "From the overgrown ruins of the Bloomforge War to the untouched Sylvanite Wildlands behind the Rose Wall.",
    detailDe: "Von den überwucherten Ruinen des Bloomforge-Krieges bis zu den unberührten Wildlanden hinter der Rosenmauer.",
    highlight: "Unreal Engine 5 Aesthetics"
  },
  {
    id: "subverted-narrative",
    icon: "BookOpen",
    titleEn: "Subverted Hero's Journey",
    titleDe: "Subvertierte Heldenreise",
    descriptionEn: "Follow Finn Goldenhorn on a journey from a rage-filled teen seeking revenge to a responsible protector.",
    descriptionDe: "Begleite Finn Goldenhorn von einem rachelüsternen Teenager zum verantwortungsvollen Beschützer.",
    detailEn: "Unlearn imperial propaganda and face mature themes of colonialism, guilt, and restoring ecological balance.",
    detailDe: "Überwinde imperiale Propaganda und stelle dich Themen wie Kolonialismus, Schuld und ökologischem Gleichgewicht.",
    highlight: "Deep Lore & 30 Discoverable Murals"
  },
  {
    id: "multitool-magic",
    icon: "Zap",
    titleEn: "Magitech Gauntlet \"Multitool\" Magic",
    titleDe: "Magitech Zauberhandschuh \"Multitool\"",
    descriptionEn: "Master elemental abilities using Leopold's magitech Gauntlet across traversal, combat, and puzzles.",
    descriptionDe: "Meistere elementare Fähigkeiten mit Leopolds Magitech-Handschuh für Bewegung, Kampf und Rätsel.",
    detailEn: "Absorb powers from Verdantis, Florsica, Hydrielle, and Mycellix Everseeds, seamlessly combined with Vinestaff combat.",
    detailDe: "Absorbiere Kräfte aus Verdantis, Florsica, Hydrielle und Mycellix-Everseeds, kombiniert mit dem Rebenstab.",
    highlight: "4 Elemental Powers + Everseed Echo"
  },
  {
    id: "adaptivity-system",
    icon: "Cpu",
    titleEn: "Innovative Adaptivity System",
    titleDe: "Innovatives Adaptivitätssystem",
    descriptionEn: "Real-time psychometric profiler using ONNX in Unreal Engine to tailor lighting, fog, and audio to your playstyle.",
    descriptionDe: "Echtzeit-Psychometrie-Profilierung via ONNX in Unreal Engine, die Atmosphäre und Audio an deinen Spielstil anpasst.",
    detailEn: "Dynamically modulates visual tension and atmospheric cues whether you act as a Conqueror, Wanderer, or Manager.",
    detailDe: "Moduliert visuelle Spannung und Audioeffekte dynamisch für Eroberer, Wanderer oder Strategen.",
    highlight: "AI-Powered Psychological Profiling"
  }
];

export const REGIONS: Region[] = [
  {
    id: "ivy-region",
    nameEn: "Ivy Region (Efeustadt)",
    nameDe: "Efeu-Region (Efeustadt)",
    otherNames: "Western Borderlands / Efeustadt Frontier",
    associatedEverseed: "Connected to Bloomforge & Ancient Verdantis Energy",
    biomeEn: "Borderland mountains, ruined watchtowers, old roads, and forbidden forest edges.",
    biomeDe: "Grenzgebirge, alte Wachtürme, Straßen und Ränder des verbotenen Tempelheim-Waldes.",
    storyRoleEn: "Finn's home and starting point, where House Goldenhorn protected the frontier before ancient secrets stirred.",
    storyRoleDe: "Finns Heimat und Startpunkt, wo das Haus Goldenhorn die Grenze vor der verborgenen Wildnis beschützte.",
    locationsEn: ["Finn's Hideout", "Leopold's Training Ground", "The Bloomforge Ruins", "Tower Gate (Ivelin Gate)"],
    locationsDe: ["Finns Versteck", "Leopolds Trainingsplatz", "Die Bloomforge-Ruinen", "Turmtor (Ivelin-Tor)"],
    colorTheme: "Amber & Slate Gray"
  },
  {
    id: "verdantis",
    nameEn: "Verdantis Region",
    nameDe: "Verdantis-Region",
    otherNames: "Verdantis Forest / Central Tempelheim",
    associatedEverseed: "Verdantis Everseed (Growth, Vines, Strength)",
    biomeEn: "Mighty lush forest, dense canopy, ancient roots, overgrown Deerian colonial outposts.",
    biomeDe: "Üppiger Urwald, dichtes Blätterdach, uralte Wurzeln, überwucherte imperiale Außenposten.",
    storyRoleEn: "The overgrown gateway into central Tempelheim, where dense ancient canopies hide forgotten shrines and naturepunk ruins.",
    storyRoleDe: "Das überwucherte Tor nach Tempelheim, wo dichte Urwaldkronen alte Schreine und Naturepunk-Ruinen bergen.",
    locationsEn: ["Sanctuary Base", "Everseed Shrine", "Temple Key Cave", "Verdantis Temple Tree"],
    locationsDe: ["Sanctuar-Lager", "Everseed-Schrein", "Schlüsselhöhle", "Verdantis-Tempelbaum"],
    colorTheme: "Lush Green & Earthy Brown"
  },
  {
    id: "florsica",
    nameEn: "Florsica Region",
    nameDe: "Florsica-Region",
    otherNames: "Valley of Thorns",
    associatedEverseed: "Florsica Everseed (Flowers, Beauty, Poison, Thorns)",
    biomeEn: "Poisonous flower fields, giant tree-like blooms, thorned terraces, and floral wetlands.",
    biomeDe: "Giftige Blumenfelder, riesige Blütenbäume, dornige Terrassen und blumiges Feuchtgebiet.",
    storyRoleEn: "A beautiful yet treacherous region of giant blooms and poisonous thorn barriers testing those who navigate its secrets.",
    storyRoleDe: "Eine wunderschöne, aber tückische Region mit riesigen Blüten und Giftdornen, die jeden Abenteurer auf die Probe stellt.",
    locationsEn: ["Hilltop Village", "Valley of Thorns", "Forbidden Citadel", "Florsica Temple"],
    locationsDe: ["Hügeldorf", "Tal der Dornen", "Verbotene Zitadelle", "Florsica-Tempel"],
    colorTheme: "Vivid Pink & Deep Purple"
  },
  {
    id: "hydrielle",
    nameEn: "Hydrielle Region",
    nameDe: "Hydrielle-Region",
    otherNames: "Drowned Engineering Ruins",
    associatedEverseed: "Hydrielle Everseed (Water, Weather, Flow, Hydraulics)",
    biomeEn: "Swamps, waterfalls, azure lagoons, hydraulic ruins, Emperor's Fingers stone monoliths.",
    biomeDe: "Sumpfgebiete, Wasserfälle, blaue Lagunen, Hydraulikruinen, Kaiserfinger-Monolithe.",
    storyRoleEn: "Ancient hydraulic engineering ruins where water networks power hidden mechanisms across waterfalls and azure lagoons.",
    storyRoleDe: "Uralte Hydraulikruinen, deren Wassernetzwerke verborgene Mechanismen über Wasserfälle hinweg antreiben.",
    locationsEn: ["Emperor's Fingers", "Engineering Ruins", "Sun Gate Node Cave", "Hydrielle Temple"],
    locationsDe: ["Kaiserfinger", "Ingenieur-Ruinen", "Sonnentor-Knotenhöhle", "Hydrielle-Tempel"],
    colorTheme: "Azure Blue & Misty Teal"
  },
  {
    id: "mycellix",
    nameEn: "Mycellix Region",
    nameDe: "Mycellix-Region",
    otherNames: "Fungal Caverns & Decay",
    associatedEverseed: "Mycellix Everseed (Decay, Fungi, Rot, Renewal)",
    biomeEn: "Fungi-infested forest, spore clouds, underground Sylvanite town, decayed ruins.",
    biomeDe: "Pilzverseuchter Wald, Sporenwolken, unterirdische Sylvaniten-Stadt, morsche Ruinen.",
    storyRoleEn: "A mysterious subterranean cavern system filled with glowing spores, ancient relics, and echoes of House Goldenhorn.",
    storyRoleDe: "Ein mysteriöses unterirdisches Höhlensystem voller leuchtender Sporen, alter Relikte und Echos des Hauses Goldenhorn.",
    locationsEn: ["Underground Sylvanite Haven", "Leopold's Lost Workshop", "Fungi Labyrinth", "Mycellix Temple"],
    locationsDe: ["Unterirdisches Sylvaniten-Refugium", "Leopolds verlorene Werkstatt", "Pilzlabyrinth", "Mycellix-Tempel"],
    colorTheme: "Spore Yellow, Muted Gold & Dark Violet"
  },
  {
    id: "sun-region",
    nameEn: "Sun Region (Solen)",
    nameDe: "Sonnen-Region (Solen)",
    otherNames: "Sacred Sun Temple Grounds",
    associatedEverseed: "Sun Everseed (Major Everseed of Tempelheim)",
    biomeEn: "Sun-kissed grasslands, floating stones, chaotic magical distortions, ancient battlefield.",
    biomeDe: "Sonnengewärmtes Grasland, schwebende Felsen, chaotische Magie, uraltes Schlachtfeld.",
    storyRoleEn: "Sacred, sun-bathed temple grounds where floating monoliths hover above ancient battlefields of legend.",
    storyRoleDe: "Heiliges, sonnenbeschienenes Tempelgelände mit schwebenden Monolithen über uralten Legenden.",
    locationsEn: ["Golden Grasslands", "Floating Stone Fields", "The Ancient Vale", "Ruined Sun Temple"],
    locationsDe: ["Goldenes Grasland", "Schwebende Felsenfelder", "Das alte Tal", "Ruinierter Sonnentempel"],
    colorTheme: "Radiant Gold & Ethereal White"
  },
  {
    id: "sylvanite-wildlands",
    nameEn: "Sylvanite Wildlands",
    nameDe: "Sylvaniten-Wildlande",
    otherNames: "Beyond the Rose Wall / Sylvanite Heartland",
    associatedEverseed: "Sun Everseed Influence",
    biomeEn: "Untouched ancient sacred forest, colossal roots, living tree homes, burning invasion paths.",
    biomeDe: "Unberührter alter Heiliger Wald, riesige Wurzeln, lebende Baumhäuser, brennende Invasionspfade.",
    storyRoleEn: "The pristine, uncharted heartland beyond the Rose Wall where the ultimate secrets of Tempelheim lie guarded.",
    storyRoleDe: "Das unberührte, unerforschte Herzland hinter der Rosenmauer, wo die tiefsten Geheimnisse Tempelheims ruhen.",
    locationsEn: ["The Rose Wall Breach", "Ancient Sylvanite Settlement", "Sanctuary Citadel", "Cliffside Overlook"],
    locationsDe: ["Bresche der Rosenmauer", "Uralte Sylvaniten-Siedlung", "Sanctuar-Zitadelle", "Klippen-Aussichtspunkt"],
    colorTheme: "Luminous Crimson & Fiery Orange"
  }
];

export const CHARACTERS: Character[] = [
  {
    id: "finn",
    name: "Finn Goldenhorn",
    roleEn: "Protagonist & Heir of House Goldenhorn",
    roleDe: "Protagonist & Erbe des Hauses Goldenhorn",
    factionEn: "Borderlander Deerians / Defender of Sylvaris",
    factionDe: "Grenzland-Hirschwesen / Beschützer von Sylvaris",
    descriptionEn: "A courageous young Deerian noble who ventures into forbidden Tempelheim. Armed with his father's magitech Gauntlet and Vinestaff, he seeks justice and answers regarding his family's legacy.",
    descriptionDe: "Ein mutiger junger Hirsch-Edelmann, der in das verbotene Tempelheim zieht. Bewaffnet mit Rebenstab und Handschuh sucht er Antworten über das Erbe seiner Familie.",
    quoteEn: "I came seeking truth. Now I stay to honor my family's sacred duty.",
    quoteDe: "Ich kam auf der Suche nach der Wahrheit. Jetzt bleibe ich, um die Pflicht meiner Familie zu erfüllen."
  },
  {
    id: "leopold",
    name: "Leopold Goldenhorn",
    roleEn: "Former Lord of Ivy Town & Genius Magitech Inventor",
    roleDe: "Ehemaliger Lord von Efeustadt & Magitech-Genie",
    factionEn: "House Goldenhorn",
    factionDe: "Haus Goldenhorn",
    descriptionEn: "Finn's father, former Lord of Ivy Town and a master magitech artisan whose iconic elemental Gauntlet remains Finn's greatest weapon and guide.",
    descriptionDe: "Finns Vater, ehemaliger Lord von Efeustadt und Erfinder, dessen Magitech-Handschuh Finns mächtigstes Werkzeug ist.",
    quoteEn: "Courage, fairness, iron spirit, honor. True strength is built to heal, not conquer.",
    quoteDe: "Mut, Fairness, eiserner Geist, Ehre. Wahre Stärke dient dem Heilen, nicht der Eroberung."
  },
  {
    id: "dietrich",
    name: "High Lord Dietrich",
    roleEn: "Imperial Overseer & Military Commander",
    roleDe: "Imperialer Aufseher & Militärkommandant",
    factionEn: "Deerian Empire / Black Legion",
    factionDe: "Kaiserreich / Schwarze Legion",
    descriptionEn: "The formidable commander of the Deerian Empire's expedition in Tempelheim. Leading the Black Legion with iron resolve, his true motives remain shrouded in empire statecraft.",
    descriptionDe: "Der mächtige Kommandant der imperialen Expedition in Tempelheim. Er führt die Schwarze Legion und verfolgt geheimnisvolle imperiale Ziele.",
    quoteEn: "A sword does not ask why it strikes, Finn. Duty requires absolute conviction.",
    quoteDe: "Ein Schwert fragt nicht, warum es schlägt, Finn. Pflicht verlangt absolute Überzeugung."
  },
  {
    id: "coleus",
    name: "Coleus",
    roleEn: "Sylvanite Leader & Resistance Guardian",
    roleDe: "Sylvaniten-Anführer & Widerstandswächter",
    factionEn: "Tempelheim Sylvanites",
    factionDe: "Tempelheim-Sylvaniten",
    descriptionEn: "A massive, antlered Sylvanite guardian with a wooden arm. Revered as a protector of the Everseeds, standing firm against external intrusion.",
    descriptionDe: "Ein mächtiger, geweihter Sylvaniten-Wächter mit Holzarm. Als Beschützer der Everseeds stellt er sich allen Eindringlingen entgegen.",
    quoteEn: "The Rose Wall is both shield and wound. We must restore what was stolen.",
    quoteDe: "Die Rosenmauer ist Schild und Wunde zugleich. Wir müssen wiederherstellen, was gestohlen wurde."
  },
  {
    id: "alric",
    name: "Captain Alric",
    roleEn: "Imperial Military Enforcer",
    roleDe: "Imperialisicher Militärkommandant",
    factionEn: "Deerian Empire / Black Legion",
    factionDe: "Kaiserreich / Schwarze Legion",
    descriptionEn: "High Lord Dietrich's battlefield commander wearing an ornate mask, enforcing imperial orders with ruthless precision.",
    descriptionDe: "Dietrichs Kommandant mit verzierter Maske, der imperiale Befehle mit eiserner Präzision durchsetzt.",
    quoteEn: "Soldiers decide history, boy, not dreamers.",
    quoteDe: "Soldaten schreiben Geschichte, Junge, nicht Träumer."
  },
  {
    id: "historian",
    name: "The Historian",
    roleEn: "Field Scholar & Lore Interpreter",
    roleDe: "Feldelehrte & Lore-Dolmetscherin",
    factionEn: "Independent Scholar",
    factionDe: "Unabhängige Gelehrte",
    descriptionEn: "Encounters Finn at ancient shrines across Tempelheim, deciphering ancient Sylvanite pictographs and forgotten history.",
    descriptionDe: "Begegnet Finn an alten Schreinen in Tempelheim und hilft ihm, alte Wandbilder und die Geschichte der Welt zu entschlüsseln.",
    quoteEn: "History is not what the Empire writes in books—it is etched in the memory of the trees.",
    quoteDe: "Geschichte steht nicht in imperialen Büchern—sie ist in der Erinnerung der Bäume eingebrannt."
  }
];

export const MAGIC_ABILITIES: MagicAbility[] = [
  {
    id: "echo",
    everseed: "Echo",
    nameEn: "Everseed Echo",
    nameDe: "Everseed-Echo",
    type: "Clairvoyant Sonar / Investigation",
    descriptionEn: "Releases a wave of shimmering energy illuminating hidden pathways, environmental triggers, secret murals, and Spirit Echoes of the past.",
    descriptionDe: "Sendet eine magische Welle aus, die verborgene Pfade, Schalter, Wandbilder und Geister-Echos der Vergangenheit sichtbar macht."
  },
  {
    id: "verdantis-pull",
    everseed: "Verdantis",
    nameEn: "Ivy Pull & Grapple",
    nameDe: "Efeu-Zug & Greifhaken",
    type: "Traversal & Crowd Control",
    descriptionEn: "Shoots a extendable vine from the Gauntlet to pull objects, grapple to Grapple Flowers across chasms, or stun and pull enemies into melee range.",
    descriptionDe: "Feuert eine Ranke ab, um sich über Abgründe zu schwingen, Objekte zu ziehen oder Gegner in Nahkampfreichweite zu befördern."
  },
  {
    id: "florsica-thorn",
    everseed: "Florsica",
    nameEn: "Thorn Shot & Catapult Plant",
    nameDe: "Dornenschuss & Katapultpflanze",
    type: "Precision Ranged & High Launch",
    descriptionEn: "Fires precision thorn projectiles to hit distant levers and boss weakspots. Enables catapult flowers to launch Finn across massive chasms.",
    descriptionDe: "Schießt präzise Dornen auf weit entfernte Schalter und Schwachstellen. Ermöglicht Katapultblumen für weite Sprünge."
  },
  {
    id: "hydrielle-water",
    everseed: "Hydrielle",
    nameEn: "Water Bomb, Geyser & Lily Slide",
    nameDe: "Wasserbombe, Geysir & Seerosen-Gleiter",
    type: "Area Stun & Fluid Navigation",
    descriptionEn: "Launches water spheres to clear toxic fog and stun foes. Activates water geyser platforms and surfs across lagoon waters on magic lily pads.",
    descriptionDe: "Wirft Wasserkugeln gegen Giftnebel. Aktiviert Geysir-Plattformen und gleitet auf Seerosenblättern über Wasserflächen."
  },
  {
    id: "mycellix-spore",
    everseed: "Mycellix",
    nameEn: "Spore Bomb & Fungi Trampoline",
    nameDe: "Sporenbombe & Pilztrampolin",
    type: "AOE Blind & Vertical Bounce",
    descriptionEn: "Explodes spore mushrooms to blind enemies and destroy obstacles. Spawns giant fungi trampolines for extra vertical jump height.",
    descriptionDe: "Zündet Sporenpilze zum Blenden von Feinden. Erzeugt riesige Pilztrampoline für hohe vertikale Sprünge."
  }
];

export const BOSSES: Boss[] = [
  {
    id: "boss-verdantis",
    nameEn: "Verdantis Temple Guardian",
    nameDe: "Verdantis-Tempelwächter",
    region: "Verdantis Region",
    typeEn: "Colossal Forest Entity",
    typeDe: "Kolossale Waldentität",
    descriptionEn: "A massive vertical puzzle titan at the base of the Verdantis Temple Tree, demanding precise Vinestaff mobility and tactical strikes.",
    descriptionDe: "Ein riesiger Wächter am Tempelbaum, der präzise Kletterkunst und taktsiche Angriffe fordert.",
    rewardEn: "Verdantis Everseed (Unlocks Ivy Pull)",
    rewardDe: "Verdantis-Everseed (Schaltet Efeu-Zug frei)"
  },
  {
    id: "boss-florsica",
    nameEn: "Florsica Temple Guardian",
    nameDe: "Florsica-Tempelwächter",
    region: "Florsica Region",
    typeEn: "Poisonous Floral Monarch",
    typeDe: "Giftige Blüten-Monarchin",
    descriptionEn: "A formidable floral titan demanding evasion from thorn barrages and strategic elemental positioning.",
    descriptionDe: "Ein furchterregender Blüten-Gigant, der Ausweichmanöver gegen Dornensalven fordert.",
    rewardEn: "Florsica Everseed (Unlocks Thorn Shot)",
    rewardDe: "Florsica-Everseed (Schaltet Dornenschuss frei)"
  },
  {
    id: "boss-hydrielle",
    nameEn: "Hydrielle Temple Guardian",
    nameDe: "Hydrielle-Tempelwächter",
    region: "Hydrielle Region",
    typeEn: "Hydraulic Golem Engine",
    typeDe: "Hydraulik-Golem-Maschine",
    descriptionEn: "An ancient magitech automaton requiring players to deactivate energy nodes while dodging water cannons.",
    descriptionDe: "Ein uraltes Magitech-Konstrukt, bei dem Energieknoten unter Beschuss deaktiviert werden müssen.",
    rewardEn: "Hydrielle Everseed (Unlocks Water Magic)",
    rewardDe: "Hydrielle-Everseed (Schaltet Wassermagie frei)"
  },
  {
    id: "boss-mycellix",
    nameEn: "Mycellix Temple Guardian",
    nameDe: "Mycellix-Tempelwächter",
    region: "Mycellix Region",
    typeEn: "Spore Sovereign of Decay",
    typeDe: "Sporen-Herrscher der Fäulnis",
    descriptionEn: "Envelops the arena in dense spore clouds, testing aerial acrobatics and ranged spore neutralization.",
    descriptionDe: "Hüllt die Arena in Dichte Sporenwolken und fordert Luftakrobatik sowie Fernkampf.",
    rewardEn: "Mycellix Everseed (Unlocks Fungi Magic)",
    rewardDe: "Mycellix-Everseed (Schaltet Pilzmagie frei)"
  },
  {
    id: "boss-coleus",
    nameEn: "Sylvanite Sentinel Guardian",
    nameDe: "Sylvaniten-Schildwächter",
    region: "Sun Region",
    typeEn: "Ancient Realm Protector",
    typeDe: "Uralter Reichsbeschützer",
    descriptionEn: "A towering ancient sentinel inside the Sun Sanctuary testing Finn's full mastery over all elemental Gauntlet affinities.",
    descriptionDe: "Ein mächtiger Wächter im Sonnentempel, der Finns Beherrschung aller Elementarkräfte auf die Probe stellt.",
    rewardEn: "Sun Temple Key & Gauntlet Shield Upgrade",
    rewardDe: "Sonnentempel-Schlüssel & Handschuh-Schild-Upgrade"
  },
  {
    id: "boss-captain",
    nameEn: "Imperial Vanguard Commander",
    nameDe: "Imperialisicher Vorhut-Kommandant",
    region: "The Rose Wall Frontier",
    typeEn: "Elite Combat Enforcer",
    typeDe: "Elite-Kampfkommandant",
    descriptionEn: "A swift and punishing armored commander testing Finn's timing, parry responses, and elemental counters.",
    descriptionDe: "Ein schneller, gepanzerter Kommandant, der Finns Timing und Elementarkonter fordert.",
    rewardEn: "Rose Wall Access & Master Weapon Upgrade",
    rewardDe: "Zugang zur Rosenmauer & Waffen-Upgrade"
  },
  {
    id: "boss-dietrich",
    nameEn: "Corrupted Magitech Entity",
    nameDe: "Verdorbenes Magitech-Konstrukt",
    region: "Forbidden Vales",
    typeEn: "Primordial Climax Encounter",
    typeDe: "Primordiales Finale",
    descriptionEn: "A colossal titan combining forgotten magitech with corrupted Everseed power in an intense, multi-stage climax.",
    descriptionDe: "Ein kolossaler Titan aus verlorener Magitech und Everseed-Energie in einem hochintensiven Finale.",
    rewardEn: "Restores Elemental Balance to Tempelheim",
    rewardDe: "Stellt das elementare Gleichgewicht von Tempelheim wieder her"
  }
];

export const SCREENSHOTS: Screenshot[] = [
  {
    id: "sc-1",
    titleEn: "Shadows of Efeustadt & Ivy Region",
    titleDe: "Schatten von Efeustadt & Efeu-Region",
    category: "gameplay",
    url: screenshot1Img,
    captionEn: "Navigate claustrophobic Victorian-inspired magitech corridors where every shadow conceals imperial secrets.",
    captionDe: "Erkunde klaustrophobische Magitech-Korridore, in denen jeder Schatten imperiale Geheimnisse birgt."
  },
  {
    id: "sc-2",
    titleEn: "The Relic Altar & Ancient Murals",
    titleDe: "Reliktopferaltar & Uralte Wandbilder",
    category: "environment",
    url: screenshot2Img,
    captionEn: "Decipher ancient Sylvanite pictographs with Everseed Echo to unseal the dark history of the Bloomforge War.",
    captionDe: "Entschlüssele Sylvaniten-Wandbilder mit dem Everseed-Echo, um die Geschichte des Krieges aufzudecken."
  },
  {
    id: "sc-3",
    titleEn: "Valley of Thorns in Florsica",
    titleDe: "Tal der Dornen in Florsica",
    category: "environment",
    url: screenshot3Img,
    captionEn: "Vibrant pink canopy and poisonous floral terrain powered by Unreal Engine 5 naturepunk rendering.",
    captionDe: "Lebendiges rosa Blätterdach und giftige Blütenlandschaften in Unreal Engine 5 Naturepunk-Optik."
  },
  {
    id: "sc-4",
    titleEn: "Finn & The Magitech Gauntlet",
    titleDe: "Finn & Der Magitech-Handschuh",
    category: "concept",
    url: heroBannerImg,
    captionEn: "Finn Goldenhorn carrying the Vinestaff and his father's Gauntlet into the forbidden heart of Tempelheim.",
    captionDe: "Finn Goldenhorn mit dem Rebenstab und dem Handschuh seines Vaters im verbotenen Herzen von Tempelheim."
  }
];

export const MINIMUM_SPECS: SystemSpec = {
  os: "Windows 10 64-bit",
  processor: "Intel Core i5-8400 / AMD Ryzen 5 2600",
  memory: "8 GB RAM",
  graphics: "NVIDIA GeForce GTX 1060 (6GB) / AMD Radeon RX 580 (8GB)",
  directX: "Version 12",
  storage: "25 GB available space (SSD Recommended)",
  soundCard: "DirectX Compatible",
  notesEn: "Targeting 1080p @ 30-60 FPS on Low-Medium Settings.",
  notesDe: "Ziel: 1080p @ 30-60 FPS bei niedrigen bis mittleren Einstellungen."
};

export const RECOMMENDED_SPECS: SystemSpec = {
  os: "Windows 10/11 64-bit",
  processor: "Intel Core i7-10700K / AMD Ryzen 7 3700X",
  memory: "16 GB RAM",
  graphics: "NVIDIA GeForce RTX 3060 (12GB) / AMD Radeon RX 6700 XT",
  directX: "Version 12",
  storage: "25 GB available NVMe SSD space",
  soundCard: "DirectX Compatible with 3D Spatial Audio",
  notesEn: "Targeting 1080p/1440p @ 60+ FPS on High/Ultra Settings with Ray Tracing.",
  notesDe: "Ziel: 1080p/1440p @ 60+ FPS bei hohen bis ultra Einstellungen mit Raytracing."
};

export const DEVLOGS: Devlog[] = [
  {
    id: "devlog-5",
    date: "August 2026",
    titleEn: "Devlog #5: Designing the Magitech Gauntlet & Elemental Synergies",
    titleDe: "Devlog #5: Design des Magitech-Handschuhs & Elementar-Synergien",
    summaryEn: "A deep dive into Finn's signature weapon—how combining Vinestaff melee with four Everseed elemental affinities creates fluid puzzle-solving and combat flow.",
    summaryDe: "Ein tiefer Einblick in Finns Hauptwaffe – wie die Kombination aus Rebenstab-Nahkampf und vier Everseed-Elementarkräften dynamisches Gameplay erzeugt.",
    categoryEn: "Gameplay & Combat",
    categoryDe: "Gameplay & Kampf",
    readTime: "7 min read",
    contentEn: `When we began prototyping *Burden of Revenge*, we knew the player's core tool had to represent both Leopold Goldenhorn's genius craftsmanship and the ancient natural magic of Tempelheim. The result is the Magitech Gauntlet—a brass-and-sylvanite artifact that transforms Finn's Vinestaff into a versatile multitool.

### The Four Everseed Affinities

1. **Verdantis (Ivy Pull & Grapple)**
   - *Traversal:* Hook onto Grapple Flowers across vertical chasms in Ivy Region and ancient canopies.
   - *Combat:* Pull heavy shields away from Deerian Legionnaires or yank flying enemies into Vinestaff combo range.

2. **Florsica (Thorn Shot & Catapult)**
   - *Puzzle:* Fire high-velocity thorn needles at distant levers, crystal switches, and boss weak spots.
   - *Traversal:* Trigger Catapult Plants that launch Finn high into the air for acrobatic platforming.

3. **Hydrielle (Water Spheres & Geysers)**
   - *Environment:* Clear toxic spore clouds and extinguish magical fires in flooded hydraulic ruins.
   - *Utility:* Ride magical lily pads across deep lagoons and summon geyser columns to reach elevated ledges.

4. **Mycellix (Spore Blasts & Trampolines)**
   - *Combat:* Disorient groups of enemies with blinding spore clouds that deal localized decay damage over time.
   - *Traversal:* Spawn giant bioluminescent fungal trampolines for momentum-based aerial traversal.

### Seamless Weapon Swapping
Using fluid wheel navigation and instant keybinds, players can seamlessly switch between elemental modes mid-combo. Hooking an enemy with Verdantis, blasting them with a Florsica thorn, and landing with a Mycellix spore slam feels natural and rewarding.

Stay tuned for our upcoming combat video showcase next month!`,
    contentDe: `Als wir mit dem Prototyping von *Burden of Revenge* begannen, wussten wir, dass das Hauptwerkzeug des Spielers sowohl Leopolds Erfindergeist als auch die uralte Naturmagie verkörpern musste. Das Ergebnis ist der Magitech-Handschuh.

### Die vier Everseed-Fähigkeiten

1. **Verdantis (Efeu-Zug & Greifhaken)**
   - Schwinge dich über Abgründe und ziehe Gegner oder Schilde direkt in den Nahkampf.
2. **Florsica (Dornenschuss & Katapult)**
   - Präzisionsgeschosse für Schalter und Katapultblumen für enorme Sprunghöhen.
3. **Hydrielle (Wassermagie & Geysire)**
   - Entferne Giftnebel, aktiviere Geysire und gleite auf Seerosen über Lagunen.
4. **Mycellix (Sporenfeuer & Pilztrampoline)**
   - Blende Gegnergruppen und nutze leuchtende Pilztrampoline für hohe Sprünge.

### Nahtlose Kombinationen
Spieler können fließend zwischen den Elementen wechseln – das Kombinieren von Greifhaken, Dornenschuss und Nahkampf fühlt sich fantastisch an.`
  },
  {
    id: "devlog-4",
    date: "July 2026",
    titleEn: "Devlog #4: Audio Worldbuilding & Sylvanite Soundscapes",
    titleDe: "Devlog #4: Audio-Worldbuilding & Sylvaniten-Klangwelten",
    summaryEn: "Exploring our organic sound design philosophy: recording real woodland acoustic samples mixed with custom modular synthesizer textures.",
    summaryDe: "Unsere Sounddesign-Philosophie: Kombination aus echten Waldaufnahmen und modularen Synthesizer-Klängen.",
    categoryEn: "Audio & Music",
    categoryDe: "Audio & Musik",
    readTime: "4 min read",
    contentEn: `Sound in *Burden of Revenge* plays a crucial role in establishing the atmosphere of Tempelheim. Because Naturepunk blends untouched wilderness with decaying industrial machinery, our audio team established a dual acoustic pipeline.

### Foley & Nature Recordings
We spent three weeks in dense ancient forests recording real bird calls, rustling foliage, echoing cave drips, and creaking timber. These organic layers form the heartbeat of regions like Verdantis and Sylvanite Wildlands.

### Magitech Synth Synthesis
For the Deerian imperial outposts and Leopold's workshops, we used analog brass synthesizers and metallic resonators. When Finn activates his Gauntlet, you hear a distinctive metallic hum blending seamlessly into a resonant wood chime—a sonic metaphor for the harmony between tech and nature.

### Interactive Music System
Using Unreal Engine's MetaSounds system, the music dynamically swells based on your current psychological state monitored by the Adaptivity System. In quiet moments of exploration, ambient flutes and cello solos dominate; during intense boss encounters, heavy orchestral percussion and brass fanfares take center stage.`,
    contentDe: `Der Sound in *Burden of Revenge* spielt eine Schlüsselrolle bei der Atmosphäre. Da Naturepunk Natur und Technologie verbindet, haben wir ein zweigleisiges Audiosystem entwickelt.

### Echte Naturaufnahmen
Drei Wochen lang zeichneten wir Waldgeräusche, rauschende Blätter und Echo-Effekte in Höhlen auf, um die Natur Tempelheims zum Leben zu erwecken.

### Magitech-Synthesizer
Für imperiale Außenposten nutzten wir analoge Synthesizer und Metallresonanzen. Wenn Finn den Handschuh aktiviert, verschmelzen Metall- und Naturklänge perfekt.

### Interaktives Musiksystem
Dank Unreal Engine MetaSounds passt sich die Musik dynamisch an deinen Erkundungs- oder Kampfzustand an.`
  },
  {
    id: "devlog-3",
    date: "July 2026",
    titleEn: "Devlog #3: The Adaptivity System & ONNX Neural Profiling",
    titleDe: "Devlog #3: Das Adaptivitätssystem & ONNX Neural-Profilierung",
    summaryEn: "How our in-engine Adaptivity System analyzes player behavior (Conqueror, Wanderer, Manager) to dynamically adjust atmospheric density and music.",
    summaryDe: "Wie unser Adaptivitätssystem das Spielerverhalten analysiert und Atmosphäre sowie Musik dynamisch anpasst.",
    categoryEn: "Tech & AI Engine",
    categoryDe: "Technik & KI-Engine",
    readTime: "5 min read",
    contentEn: `Burden of Revenge features an integrative psychometric profiler powered by ONNX runtime in Unreal Engine 5. Without changing mechanical difficulty, the game calculates whether your playstyle aligns with Conqueror, Wanderer, or Manager archetypes, modulating fog, lighting, and audio tension in real-time.

### Player Archetypes & Environmental Response

- **The Conqueror (Aggressive & Swift):** Players who rush into combat and aggressively initiate fights trigger sharper lighting contrasts, tenser string arrangements, and reduced ambient fog for maximum visual clarity.
- **The Wanderer (Explorative & Curious):** Players who inspect every mural, shrine, and hidden path experience richer volumetric fog, softer golden light rays, and serene ambient woodwind tracks.
- **The Manager (Tactical & Methodical):** Players who carefully analyze puzzle mechanics and inventory choices trigger subtle UI cues and steady, rhythmic audio beds.

### Technical Implementation with ONNX
By embedding lightweight ONNX neural net inference models directly into the Unreal Engine C++ tick loop, we compute psychometric weightings in under 0.2 milliseconds per frame with zero impact on rendering performance.`,
    contentDe: `Burden of Revenge bietet ein integriertes psychometrisches Profilierungssystem in Unreal Engine 5 via ONNX. Ohne die mechanische Schwierigkeit zu verändern, passt das Spiel Nebel, Licht und Musik an deinen Spielstil an.

### Spieler-Archetypen
- **Der Eroberer:** Agressive Spieler erleben schärfere Kontrakte und stärkere Musikspannung.
- **Der Wanderer:** Erkunder genießen sanftere Lichtstrahlen und ruhige Waldflöten-Klänge.
- **Der Stratege:** Taktische Spieler erhalten dezente visuelle Hinweise und stetige Rhythmen.`
  },
  {
    id: "devlog-2",
    date: "May 2026",
    titleEn: "Devlog #2: Crafting Naturepunk Aesthetics in Unreal Engine 5",
    titleDe: "Devlog #2: Gestaltung der Naturepunk-Ästhetik in Unreal Engine 5",
    summaryEn: "A deep dive into combining vibrant magical flora with decaying magitech industrial machinery across six distinct biomes.",
    summaryDe: "Einblicke in die Kombination aus leuchtender magischer Flora und zerfallenden Magitech-Maschinen in sechs Biomen.",
    categoryEn: "Graphics & World Design",
    categoryDe: "Grafik & Weltdesign",
    readTime: "6 min read",
    contentEn: `In our game, Naturepunk is not just a visual label—it is the core theme of collision between natural Sylvanite Everseed magic and imperial Deerian magitech extraction.

### Biome Diversity in Tempelheim

1. **Ivy Region (Efeustadt):** Overgrown Victorian-inspired brick fortresses, copper pipelines, and mossy watchtowers.
2. **Verdantis Forest:** Ancient giant trees where massive roots swallow abandoned colonial outposts.
3. **Florsica Valley of Thorns:** Toxic magenta floral canopy with thorned terraces and towering petal structures.
4. **Hydrielle Drowned Ruins:** Azure lagoons, marble aqueducts, and hydraulic machinery driven by water energy.
5. **Mycellix Caverns:** Underground glowing mushroom forests bathed in bioluminescent spores.
6. **Sylvanite Wildlands:** The sacred heartland beyond the Rose Wall where nature reigns completely supreme.

Using Unreal Engine 5 Nanite mesh geometry and Lumen dynamic global illumination, every leaf, moss cluster, and rusting pipe reflects realistic lighting and material density.`,
    contentDe: `In unserem Spiel ist Naturepunk mehr als nur ein Stil—es ist das zentrale Thema des Konflikts zwischen Sylvaniten-Magie und imperialer Ausbeutung.

### Biom-Vielfalt in Tempelheim
Von den überwachsenen Festungen in Efeustadt bis zu den leuchtenden Sporenhöhlen von Mycellix bietet Tempelheim atemberaubende Umgebungen, erschaffen in Unreal Engine 5 mit Nanite und Lumen.`
  },
  {
    id: "devlog-1",
    date: "March 2026",
    titleEn: "Devlog #1: Steam Page Reveal & GDD Story Reveal",
    titleDe: "Devlog #1: Steam-Enthüllung & GDD Story-Vorstellung",
    summaryEn: "Saltium Games officially announces Burden of Revenge! Explore the subverted hero's journey of Finn Goldenhorn and add us on Steam.",
    summaryDe: "Saltium Games kündigt Burden of Revenge offiziell an! Erfahre mehr über Finns Heldenreise und setze uns auf deine Wunschliste.",
    categoryEn: "Announcement",
    categoryDe: "Ankündigung",
    readTime: "3 min read",
    contentEn: `We are thrilled to officially unveil *Burden of Revenge*! As an independent game studio, Saltium Games is dedicated to crafting a deeply personal story-driven 3D action-adventure puzzle platformer.

### The Story of Finn Goldenhorn
Finn Goldenhorn is not your typical chosen one. He begins his journey driven by rage and revenge after a tragedy hits House Goldenhorn. But as he steps across the Rose Wall into forbidden Tempelheim, he realizes that the imperial propaganda he grew up with hid a far darker colonial truth.

Through 30 discoverable lore murals and encounters with characters like Coleus, The Historian, and High Lord Dietrich, players will unravel a rich narrative about responsibility, guilt, and environmental balance.

Please consider **adding Burden of Revenge to your Steam Wishlist**—it helps our indie team immensely!`,
    contentDe: `Wir freuen uns riesig, *Burden of Revenge* offiziell zu enthüllen! Als unabhängiges Entwicklerstudio erschafft Saltium Games ein persönliches 3D-Action-Adventure.

### Die Geschichte von Finn Goldenhorn
Finn begibt sich auf eine Reise voller Spannung, Geheimnisse und Erkenntnisse. Begleite ihn durch Tempelheim und erfahre die Wahrheit hinter dem Krieg.

Bitte setze **Burden of Revenge auf deine Steam-Wunschliste** – das hilft unserem Indie-Team enorm!`
  }
];

export const FAQS = [
  {
    qEn: "What platforms will Burden of Revenge be released on?",
    qDe: "Auf welchen Plattformen wird Burden of Revenge erscheinen?",
    aEn: "Burden of Revenge is planned for release on PC via Steam and PlayStation 5.",
    aDe: "Burden of Revenge ist für PC (Steam) und PlayStation 5 geplant."
  },
  {
    qEn: "Who is developing Burden of Revenge?",
    qDe: "Wer entwickelt Burden of Revenge?",
    aEn: "Burden of Revenge is developed and published by Saltium Games, an independent game studio.",
    aDe: "Burden of Revenge wird vom unabhängigen Entwicklerstudio Saltium Games entwickelt und herausgegeben."
  },
  {
    qEn: "What genre and camera perspective does the game use?",
    qDe: "Welches Genre und welche Kameraperspektive hat das Spiel?",
    aEn: "It is a single-player 3D third-person action-adventure puzzle platformer featuring arcade hack-and-slash combat, ledge traversal, and elemental Gauntlet magic.",
    aDe: "Es ist ein Singleplayer-3D-Action-Adventure-Rätsel-Platformer aus der 3. Person mit Hack-and-Slash-Kampf und Zauberhandschuh-Magie."
  },
  {
    qEn: "How can I support development?",
    qDe: "Wie kann ich die Entwicklung unterstützen?",
    aEn: "The single best way to support Saltium Games is to ADD BURDEN OF REVENGE TO YOUR STEAM WISHLIST! Wishlists directly boost visibility on Steam.",
    aDe: "Die beste Unterstützung ist es, BURDEN OF REVENGE AUF DIE STEAM-WUNSCHLISTE ZU SETZEN! Das hilft der Sichtbarkeit auf Steam enorm."
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "era-1",
    eraEn: "Age of Harmony",
    eraDe: "Zeitalter der Harmonie",
    year: "Before 0 B.W.",
    titleEn: "The Sylvanites & The Sun Everseed",
    titleDe: "Die Sylvaniten & Die Sonnen-Everseed",
    descriptionEn: "Deep within the virgin vales of Tempelheim, the antlered Sylvanites lived in total ecological resonance with six primordial Everseeds—ancient botanical conduits powering growth, rainfall, and elemental equilibrium.",
    descriptionDe: "In den unberührten Tälern von Tempelheim lebten die geweihten Sylvaniten in ökologischer Resonanz mit den sechs Everseeds—uralten botanischen Quellen von Wachstum und Magie.",
    keyFigure: "Coleus & Sylvanite Ancients",
    location: "Sacred Sun Temple",
    iconName: "Sun"
  },
  {
    id: "era-2",
    eraEn: "The Bloomforge Expansion",
    eraDe: "Die Bloomforge-Expansion",
    year: "15 Years Ago",
    titleEn: "The Industrial Ambition of Maximillian III",
    titleDe: "Der industrielle Ehrgeiz von Maximillian III.",
    descriptionEn: "Emperor Maximillian III sent imperial Deerian legions across the Rose Wall. Seeking magitech power, imperial engineers forged Bloomforge factories, siphoning Everseed essence and triggering the catastrophic Bloomforge War.",
    descriptionDe: "Kaiser Maximillian III. entsandte imperiale Legionen über die Rosenmauer. Auf der Suche nach Magitech-Energie errichteten Ingenieure Bloomforge-Fabriken und lösten den Bloomforge-Krieg aus.",
    keyFigure: "Emperor Maximillian III & Leopold Goldenhorn",
    location: "Ivy Region & Bloomforge Factory",
    iconName: "Hammer"
  },
  {
    id: "era-3",
    eraEn: "The Sacred Pact",
    eraDe: "Der Heilige Pakt",
    year: "10 Years Ago",
    titleEn: "Leopold & Coleus Forge the Gauntlet",
    titleDe: "Leopold & Coleus schmieden den Handschuh",
    descriptionEn: "Horrified by imperial devastation, Lord Leopold Goldenhorn defected to partner secretly with Coleus. Together, they engineered a Magitech Gauntlet designed not to extract Everseeds, but to channel and heal them.",
    descriptionDe: "Abschreckung von der imperialen Zerstörung getrieben, schloss sich Leopold Goldenhorn heimlich mit Coleus zusammen. Sie entwickelten den Magitech-Handschuh zum Schutz der Everseeds.",
    keyFigure: "Leopold Goldenhorn & Coleus",
    location: "Mycellix Underground Workshop",
    iconName: "Shield"
  },
  {
    id: "era-4",
    eraEn: "The Conflict",
    eraDe: "Der Konflikt",
    year: "3 Years Ago",
    titleEn: "The Tragedy at Ivy Border",
    titleDe: "Tragödie an der Efeu-Grenze",
    descriptionEn: "A dark night fell upon House Goldenhorn when Lord Leopold's sanctuary was attacked and a sacred Everseed vanished, shattering the peace and plunging the borderlands into uncertainty.",
    descriptionDe: "Eine dunkle Nacht brach über das Haus Goldenhorn herein, als Lord Leopolds Versteck angegriffen wurde und eine Heilige Saat verschwand.",
    keyFigure: "House Goldenhorn & Imperial Forces",
    location: "Efeustadt Borderlands",
    iconName: "Flame"
  },
  {
    id: "era-5",
    eraEn: "The Awakening",
    eraDe: "Das Erwachen",
    year: "Present Day",
    titleEn: "Finn's Quest into Tempelheim",
    titleDe: "Finns Reise nach Tempelheim",
    descriptionEn: "Armed with his father's Vinestaff and magitech Gauntlet, Finn Goldenhorn steps into forbidden Tempelheim. Guided by ancient Everseed Echoes, he seeks to uncover the truth and restore balance.",
    descriptionDe: "Bewaffnet mit Rebenstab und Handschuh zieht Finn nach Tempelheim, um das Geheimnis zu lüften und das Gleichgewicht wiederherzustellen.",
    keyFigure: "Finn Goldenhorn & The Historian",
    location: "Tempelheim Frontiers",
    iconName: "Sparkles"
  }
];
