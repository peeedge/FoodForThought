import { puzzle, wiki } from "./builders";

export const PUZZLES_111_120 = [
  puzzle(111, {
    scout: {
      clue: "Long-grain rice steamed with carrots, onions and chunks of lamb, fragrant with cumin and crowned with a whole head of garlic. In Uzbekistan, this communal cauldron dish is called osh.",
      answer: "Plov",
      wrong: ["Beshbarmak", "Lagman", "Shurpa"],
      explanation: "Plov is the Uzbek form of pilaf, cooked in a kazan with rice, meat, carrots and spices. Beshbarmak is meat over noodles, lagman is a noodle dish, and shurpa is soup.",
      sources: [wiki("Pilaf")],
    },
    teammates: {
      dishes: ["Fesenjan", "Churchkhela"],
      answer: "Walnuts",
      wrong: ["Almonds", "Pistachios", "Hazelnuts"],
      explanation: "Walnuts thicken Persian fesenjan and are threaded onto strings before being dipped in thickened grape must to make Georgian churchkhela.",
      sources: [wiki("Fesenjān"), wiki("Churchkhela")],
    },
    replay: {
      clue: "Feuilles de vigne farcies",
      answer: "Stuffed vine leaves",
      wrong: ["Braised vine shoots", "Grape-leaf salad", "Stuffed green leaves"],
      explanation: "Feuilles de vigne farcies means 'stuffed vine leaves', the French menu name for grape leaves rolled around a rice or meat filling.",
      sources: [wiki("Dolma")],
    },
    timeline: {
      events: [
        ["Kurukahveci Mehmet Efendi begins selling roasted coffee in Istanbul", 1871],
        ["Ülker is founded in Istanbul", 1944],
        ["Efes Pilsen begins production in Turkey", 1969],
        ["Turkish coffee culture is inscribed by UNESCO", 2013],
      ],
      sources: [wiki("Kurukahveci_Mehmet_Efendi"), wiki("Ülker"), wiki("Efes_Beverage_Group"), wiki("Turkish_coffee")],
    },
    overtime: {
      prompt: "Which fermented mare's-milk drink is traditional among the peoples of the Central Asian steppe?",
      answer: "Kumis",
      wrong: ["Ayran", "Salep", "Boza"],
      explanation: "Kumis is a lightly alcoholic drink made by fermenting mare's milk. Ayran is diluted yogurt, salep is a hot orchid-root drink, and boza is fermented grain.",
      sources: [wiki("Kumis")],
    },
  }),

  puzzle(112, {
    scout: {
      clue: "Large Georgian dumplings twisted into a pleated top, filled with spiced meat and broth. Diners bite a hole, sip the juice, then eat the rest while leaving the doughy knob behind.",
      answer: "Khinkali",
      wrong: ["Manti", "Pelmeni", "Dushbara"],
      explanation: "Khinkali are Georgian soup-filled dumplings recognized by their pleated tops. Manti, pelmeni and dushbara are smaller dumplings from neighboring traditions.",
      sources: [wiki("Khinkali")],
    },
    teammates: {
      dishes: ["Chakapuli", "Tarkhuna"],
      answer: "Tarragon",
      wrong: ["Dill", "Mint", "Basil"],
      explanation: "Tarragon is piled into Georgian chakapuli stew and gives the bright green soft drink tarkhuna its name and anise-like flavor.",
      sources: [wiki("Chakapuli"), wiki("Tarkhuna_(drink)")],
    },
    replay: {
      clue: "Brochettes d'agneau",
      answer: "Lamb skewers",
      wrong: ["Lamb chops", "Braised lamb", "Stuffed lamb"],
      explanation: "Brochettes d'agneau means 'lamb skewers': pieces of lamb threaded onto brochettes and grilled.",
      sources: [wiki("Shashlik")],
    },
    timeline: {
      events: [
        ["David Sarajishvili establishes his brandy company in Tbilisi", 1884],
        ["Georgia declares independence from the Russian Empire", 1918],
        ["Russia bans imports of Georgian wine", 2006],
        ["Ancient Georgian qvevri winemaking is inscribed by UNESCO", 2013],
      ],
      sources: [wiki("David_Sarajishvili"), wiki("Democratic_Republic_of_Georgia"), wiki("Georgian_wine"), wiki("Kvevri")],
    },
    overtime: {
      prompt: "What is the Georgian name for the large clay vessel buried underground to ferment and store wine?",
      answer: "Qvevri",
      wrong: ["Kazan", "Tagine", "Tandir"],
      explanation: "A qvevri is a large egg-shaped Georgian earthenware vessel buried to keep wine at a stable temperature during fermentation and aging.",
      sources: [wiki("Kvevri")],
    },
  }),

  puzzle(113, {
    scout: {
      clue: "An Iranian noodle soup thick with beans, chickpeas and armfuls of herbs, finished with fried mint, onions and tangy kashk. The noodles traditionally symbolize good fortune on a new path.",
      answer: "Ash reshteh",
      wrong: ["Abgoosht", "Dovga", "Shorbat adas"],
      explanation: "Ash reshteh is a thick Persian herb, legume and noodle soup garnished with kashk. Abgoosht is a meat stew, dovga is a yogurt soup, and shorbat adas is lentil soup.",
      sources: [wiki("Ash_reshteh")],
    },
    teammates: {
      dishes: ["Zereshk polo", "Morasa polo"],
      answer: "Barberries",
      wrong: ["Cranberries", "Sour cherries", "Red currants"],
      explanation: "Barberries provide bright, tart red jewels in both zereshk polo and the elaborate Persian jeweled rice called morasa polo.",
      sources: [wiki("Barberry"), wiki("Iranian_cuisine")],
    },
    replay: {
      clue: "Riz au safran",
      answer: "Saffron rice",
      wrong: ["Golden rice", "Spiced rice", "Yellow pilaf"],
      explanation: "Riz au safran means 'saffron rice', rice perfumed and colored with threads of saffron.",
      sources: [wiki("Saffron")],
    },
    timeline: {
      events: [
        ["The first edition of The Joy of Cooking is privately published", 1931],
        ["Larousse Gastronomique is first published", 1938],
        ["Claudia Roden publishes A Book of Middle Eastern Food", 1968],
        ["Jerusalem by Yotam Ottolenghi and Sami Tamimi is published", 2012],
      ],
      sources: [wiki("Joy_of_Cooking"), wiki("Larousse_Gastronomique"), wiki("Claudia_Roden"), wiki("Jerusalem_(cookbook)")],
    },
    overtime: {
      prompt: "Which souring ingredient in Persian cooking is a whole dried citrus pierced before it goes into stews?",
      answer: "Dried lime",
      wrong: ["Sumac berry", "Sour cherry", "Tamarind pod"],
      explanation: "Dried lime, or limoo amani, is pierced and simmered whole in Persian Gulf cooking to give stews a deep citrus acidity.",
      sources: [wiki("Dried_lime")],
    },
  }),

  puzzle(114, {
    scout: {
      clue: "Boiled horse meat or mutton laid over broad sheets of pasta and spooned with onion broth. Its name means 'five fingers,' recalling the traditional way nomads ate it by hand.",
      answer: "Beshbarmak",
      wrong: ["Kuurdak", "Plov", "Samsa"],
      explanation: "Beshbarmak is the Kazakh and Kyrgyz dish of boiled meat, noodles and broth. Its name is commonly translated as 'five fingers.'",
      sources: [wiki("Beshbarmak")],
    },
    teammates: {
      dishes: ["Mercimek çorbası", "Ezogelin soup"],
      answer: "Red lentils",
      wrong: ["Split peas", "Mung beans", "Black lentils"],
      explanation: "Red lentils form the smooth base of Turkish mercimek çorbası and share the pot with bulgur and rice in ezogelin soup.",
      sources: [wiki("Lentil_soup"), wiki("Ezogelin_soup")],
    },
    replay: {
      clue: "Soupe aux nouilles",
      answer: "Noodle soup",
      wrong: ["Dumpling soup", "Rice soup", "Vegetable broth"],
      explanation: "Soupe aux nouilles means 'noodle soup', a broad French description that fits Central Asian lagman served in broth.",
      sources: [wiki("Noodle_soup")],
    },
    timeline: {
      events: [
        ["The Russian Empire conquers Tashkent", 1865],
        ["The Uzbek Soviet Socialist Republic is created", 1924],
        ["Uzbekistan declares independence", 1991],
        ["Uzbek palov is inscribed by UNESCO", 2016],
      ],
      sources: [wiki("History_of_Tashkent"), wiki("Uzbek_Soviet_Socialist_Republic"), wiki("Independence_Day_(Uzbekistan)"), wiki("Pilaf")],
    },
    overtime: {
      prompt: "What is the name of the heavy, round cooking pot used for plov across Central Asia?",
      answer: "Kazan",
      wrong: ["Qvevri", "Saj", "Donabe"],
      explanation: "A kazan is a large metal cooking pot resembling a cauldron; it is the standard vessel for cooking plov over a fire.",
      sources: [wiki("Kazan_(cookware)")],
    },
  }),

  puzzle(115, {
    scout: {
      clue: "Paper-thin rounds or half-moons of Azerbaijani flatbread filled with herbs, pumpkin, cheese or minced meat, cooked on a convex griddle and brushed with butter.",
      answer: "Qutab",
      wrong: ["Gözleme", "Sambusak", "Lahmacun"],
      explanation: "Qutab is Azerbaijan's thin stuffed griddle bread. Gözleme is Turkish, sambusak is a filled pastry, and lahmacun is topped rather than folded around a filling.",
      sources: [wiki("Qutab")],
    },
    teammates: {
      dishes: ["Tkemali sauce", "Chakapuli"],
      answer: "Sour plums",
      wrong: ["Sour cherries", "Green grapes", "Quinces"],
      explanation: "Sour plums are puréed into Georgian tkemali sauce and simmered with lamb and herbs in chakapuli.",
      sources: [wiki("Tkemali"), wiki("Chakapuli")],
    },
    replay: {
      clue: "Pain farci aux herbes",
      answer: "Herb-stuffed bread",
      wrong: ["Herb-topped bread", "Garden soup", "Stuffed vine leaves"],
      explanation: "Pain farci aux herbes means 'herb-stuffed bread', an apt French description of the greens-filled variety of qutab.",
      sources: [wiki("Qutab")],
    },
    timeline: {
      events: [
        ["The first modern Olympic Games are held in Athens", 1896],
        ["The Republic of Turkey is proclaimed", 1923],
        ["Azerbaijan restores its independence", 1991],
        ["Azerbaijani dolma-making is inscribed by UNESCO", 2017],
      ],
      sources: [wiki("1896_Summer_Olympics"), wiki("Republic_Day_(Turkey)"), wiki("Independence_Day_(Azerbaijan)"), wiki("Dolma")],
    },
    overtime: {
      prompt: "Narsharab, an Azerbaijani sauce served with fish and meat, is reduced from the juice of which fruit?",
      answer: "Pomegranate",
      wrong: ["Quince", "Sour cherry", "Mulberry"],
      explanation: "Narsharab is a thick, tart-sweet Azerbaijani sauce made by reducing pomegranate juice, sometimes with herbs and spices.",
      sources: [wiki("Narsharab")],
    },
  }),

  puzzle(116, {
    scout: {
      clue: "A springtime Georgian stew of lamb or veal simmered with tarragon, cilantro, scallions and tart green plums, traditionally eaten around Orthodox Easter.",
      answer: "Chakapuli",
      wrong: ["Chashushuli", "Chanakhi", "Satsivi"],
      explanation: "Chakapuli is Georgia's tart herb-and-meat stew made with tarragon and unripe plums. Chashushuli and chanakhi are tomato-based stews, while satsivi uses walnut sauce.",
      sources: [wiki("Chakapuli")],
    },
    teammates: {
      dishes: ["Lobio", "Pkhali"],
      answer: "Cilantro",
      wrong: ["Basil", "Oregano", "Marjoram"],
      explanation: "Cilantro is a characteristic fresh herb in Georgian lobio and in many pkhali vegetable-and-walnut mixtures.",
      sources: [wiki("Lobio"), wiki("Pkhali")],
    },
    replay: {
      clue: "Ragoût aux herbes",
      answer: "Herb stew",
      wrong: ["Herb salad", "Green broth", "Garden casserole"],
      explanation: "Ragoût aux herbes means 'herb stew', describing a stew such as chakapuli whose defining flavors come from abundant fresh herbs.",
      sources: [wiki("Chakapuli")],
    },
    timeline: {
      events: [
        ["Pemberton begins selling Coca-Cola in Atlanta", 1886],
        ["Pepsi-Cola receives its name", 1898],
        ["Fanta is created in Germany", 1940],
        ["Red Bull is launched in Austria", 1987],
      ],
      sources: [wiki("Coca-Cola"), wiki("Pepsi"), wiki("Fanta"), wiki("Red_Bull")],
    },
    overtime: {
      prompt: "The Georgian spice blend khmeli suneli gets a distinctive flavor from which herb also called utskho suneli?",
      answer: "Blue fenugreek",
      wrong: ["Summer savory", "Dried tarragon", "Hyssop"],
      explanation: "Blue fenugreek, called utskho suneli in Georgian, is one of the blend's defining spices and is milder than common fenugreek.",
      sources: [wiki("Blue_fenugreek"), wiki("Khmeli_suneli")],
    },
  }),

  puzzle(117, {
    scout: {
      clue: "Tiny Turkish dumplings pinched around a speck of minced lamb or beef, boiled and covered with garlicky yogurt, browned butter, dried mint and red pepper.",
      answer: "Mantı",
      wrong: ["Khinkali", "Pelmeni", "Kreplach"],
      explanation: "Mantı are small Turkic dumplings classically served in Turkey with garlic yogurt and pepper butter. Khinkali are much larger, pelmeni are Russian, and kreplach are Ashkenazi.",
      sources: [wiki("Manti_(food)")],
    },
    teammates: {
      dishes: ["Shirin polo", "Morasa polo"],
      answer: "Candied orange peel",
      wrong: ["Dried apricots", "Sour cherries", "Candied ginger"],
      explanation: "Candied orange peel adds fragrant, bittersweet strips to both Persian shirin polo and the elaborate jeweled rice morasa polo.",
      sources: [wiki("Shirin_polo"), wiki("Iranian_cuisine")],
    },
    replay: {
      clue: "Yaourt égoutté",
      answer: "Strained yogurt",
      wrong: ["Whipped yogurt", "Sour yogurt", "Yogurt sauce"],
      explanation: "Yaourt égoutté means 'strained yogurt', yogurt drained of whey until thick, as in labneh and the base of many mantı sauces.",
      sources: [wiki("Strained_yogurt")],
    },
    timeline: {
      events: [
        ["The Vegetarian Society is founded in England", 1847],
        ["The Vegan Society is founded by Donald Watson", 1944],
        ["Moosewood Restaurant opens in Ithaca", 1973],
        ["Impossible Foods is founded", 2011],
      ],
      sources: [wiki("Vegetarian_Society"), wiki("The_Vegan_Society"), wiki("Moosewood_Restaurant"), wiki("Impossible_Foods")],
    },
    overtime: {
      prompt: "Kayseri mantı are traditionally said to be small enough for how many dumplings to fit on one spoon?",
      answer: "Forty",
      wrong: ["Ten", "Twenty", "One hundred"],
      explanation: "A traditional boast about Kayseri mantı says a skilled cook can make them tiny enough to fit forty dumplings on a spoon.",
      sources: [wiki("Manti_(food)")],
    },
  }),

  puzzle(118, {
    scout: {
      clue: "Crisp, blistered half-moon turnovers filled with minced meat and onion, associated with Crimean Tatar cooking and eaten hot across the Caucasus and Central Asia.",
      answer: "Chebureki",
      wrong: ["Samsa", "Börek", "Pirozhki"],
      explanation: "Chebureki are deep-fried Crimean Tatar turnovers with a thin dough and juicy meat filling. Samsa and pirozhki use different pastries, while börek is usually layered or rolled.",
      sources: [wiki("Chebureki")],
    },
    teammates: {
      dishes: ["Kibbeh", "Sfiha"],
      answer: "Allspice",
      wrong: ["Cloves", "Star anise", "Juniper"],
      explanation: "Allspice is a characteristic warm seasoning in the minced-meat mixtures used for both Levantine kibbeh and open-faced sfiha.",
      sources: [wiki("Kibbeh"), wiki("Sfiha"), wiki("Allspice")],
    },
    replay: {
      clue: "Chausson à la viande",
      answer: "Meat turnover",
      wrong: ["Meat skewer", "Stuffed cabbage", "Minced-meat stew"],
      explanation: "Chausson à la viande means 'meat turnover', a pastry folded over a meat filling like a cheburek.",
      sources: [wiki("Turnover_(food)")],
    },
    timeline: {
      events: [
        ["Piggly Wiggly opens as a self-service grocery store", 1916],
        ["The first 7-Eleven predecessor opens in Dallas", 1927],
        ["Walmart opens its first Supercenter", 1988],
        ["Amazon acquires Whole Foods Market", 2017],
      ],
      sources: [wiki("Piggly_Wiggly"), wiki("7-Eleven"), wiki("Walmart"), wiki("Whole_Foods_Market")],
    },
    overtime: {
      prompt: "Which domed clay oven gives Armenian lavash and Central Asian breads their blistered surface?",
      answer: "Tandoor",
      wrong: ["Kazan", "Qvevri", "Couscoussier"],
      explanation: "A tandoor, called a tonir in Armenia and tandir in parts of Central Asia, bakes flatbread rapidly against its hot inner wall.",
      sources: [wiki("Tandoor"), wiki("Lavash")],
    },
  }),

  puzzle(119, {
    scout: {
      clue: "Iran's deep-green stew of parsley, cilantro, fenugreek and scallions, slowly cooked with kidney beans, lamb and dried limes until the herbs become dark and fragrant.",
      answer: "Ghormeh sabzi",
      wrong: ["Fesenjan", "Gheimeh", "Ash reshteh"],
      explanation: "Ghormeh sabzi is a Persian herb stew with beans, meat and dried lime. Fesenjan uses walnuts and pomegranate, gheimeh uses split peas, and ash reshteh is a noodle soup.",
      sources: [wiki("Ghormeh_sabzi")],
    },
    teammates: {
      dishes: ["Churchkhela", "Pelamushi"],
      answer: "Grape must",
      wrong: ["Pomegranate juice", "Mulberry syrup", "Date molasses"],
      explanation: "Grape must is thickened to coat nuts for churchkhela and cooked with flour into the Georgian pudding pelamushi.",
      sources: [wiki("Churchkhela"), wiki("Pelamushi"), wiki("Must")],
    },
    replay: {
      clue: "Pain au fromage",
      answer: "Cheese bread",
      wrong: ["Cheese pastry", "Baked cheese", "Cheese dumpling"],
      explanation: "Pain au fromage means 'cheese bread', a direct French description of Georgia's many styles of khachapuri.",
      sources: [wiki("Khachapuri")],
    },
    timeline: {
      events: [
        ["Le Cordon Bleu is founded in Paris", 1895],
        ["The Culinary Institute of America is founded", 1946],
        ["The first Bocuse d'Or competition is held", 1987],
        ["The Basque Culinary Center opens", 2011],
      ],
      sources: [wiki("Le_Cordon_Bleu"), wiki("Culinary_Institute_of_America"), wiki("Bocuse_d'Or"), wiki("Basque_Culinary_Center")],
    },
    overtime: {
      prompt: "Which herb gives ghormeh sabzi its faintly bitter aroma and is known in Persian as shanbalileh?",
      answer: "Fenugreek",
      wrong: ["Tarragon", "Dill", "Savory"],
      explanation: "Fenugreek, or shanbalileh, is used more sparingly than parsley and cilantro but provides ghormeh sabzi's unmistakable aroma.",
      sources: [wiki("Ghormeh_sabzi"), wiki("Fenugreek")],
    },
  }),

  puzzle(120, {
    scout: {
      clue: "Cubes of marinated meat threaded onto metal skewers and grilled over charcoal, from a Turkic word for a skewer. It is a picnic and roadside favorite from the Caucasus through Central Asia.",
      answer: "Shashlik",
      wrong: ["Koobideh", "Shawarma", "Khorovats"],
      explanation: "Shashlik is skewered, charcoal-grilled meat popular across the former Russian Empire. Koobideh is minced meat, shawarma turns on a vertical spit, and khorovats is Armenian barbecue.",
      sources: [wiki("Shashlik")],
    },
    teammates: {
      dishes: ["Armenian choreg", "Tsoureki"],
      answer: "Mahleb",
      wrong: ["Mastic", "Cardamom", "Anise"],
      explanation: "Mahleb, ground from the kernels of St Lucie cherries, gives both Armenian choreg and Greek tsoureki their distinctive floral almond aroma.",
      sources: [wiki("Mahleb"), wiki("Tsoureki")],
    },
    replay: {
      clue: "Viande grillée en brochette",
      answer: "Meat grilled on a skewer",
      wrong: ["Meat roasted on coals", "Grilled minced meat", "Fire-roasted meat"],
      explanation: "Viande grillée en brochette means 'meat grilled on a skewer', the defining technique of shashlik.",
      sources: [wiki("Shashlik")],
    },
    timeline: {
      events: [
        ["The first Zagat Survey is published", 1979],
        ["The James Beard Foundation is established", 1986],
        ["The first list of The World's 50 Best Restaurants is published", 2002],
        ["The Michelin Guide publishes its first Dubai selection", 2022],
      ],
      sources: [wiki("Zagat"), wiki("James_Beard_Foundation"), wiki("The_World's_50_Best_Restaurants"), wiki("Michelin_Guide")],
    },
    overtime: {
      prompt: "Which wood is traditionally favored for shashlik skewers in parts of the Caucasus because its aroma perfumes the meat?",
      answer: "Grapevine wood",
      wrong: ["Cedar wood", "Olive wood", "Birch wood"],
      explanation: "Grapevine wood and cuttings are traditionally burned beneath shashlik in wine-growing areas, lending aromatic smoke to the meat.",
      sources: [wiki("Shashlik")],
    },
  }),
];
