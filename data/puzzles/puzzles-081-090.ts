import { puzzle, wiki } from "./builders";

export const PUZZLES_081_090 = [
  puzzle(81, {
    scout: {
      clue: "Salt cod is gently moved in olive oil with garlic until its gelatin emulsifies the oil into a pale, glossy sauce. The onomatopoeic name evokes the sound of the simmering pan in Basque kitchens.",
      answer: "Bacalao al pil-pil",
      wrong: ["Bacalao a la vizcaína", "Brandade de morue", "Marmitako"],
      explanation: "Bacalao al pil-pil is the Basque salt-cod dish whose sauce is an emulsion of olive oil and gelatin released by the fish. Vizcaína uses a red pepper sauce, brandade is a cod purée, and marmitako is tuna stew.",
      sources: [wiki("Pil-pil")],
    },
    teammates: {
      dishes: ["Piperade", "Ajvar"],
      answer: "Peppers",
      wrong: ["Tomatoes", "Eggplant", "Onions"],
      explanation: "Peppers define both dishes: Basque piperade cooks green peppers with tomato and onion, while Balkan ajvar is a relish based on roasted red peppers.",
      sources: [wiki("Piperade"), wiki("Ajvar")],
    },
    replay: {
      clue: "Poule au pot",
      answer: "Hen in the pot",
      wrong: ["Chicken stew", "Fowl in broth", "Pot-roasted hen"],
      explanation: "Poule au pot means 'hen in the pot': a whole chicken simmered with vegetables and stuffing, traditionally associated with King Henry IV of France.",
      sources: [wiki("Poule_au_pot")],
    },
    timeline: {
      events: [
        ["Johann Gottlieb Benjamin Siegert begins producing Angostura bitters", 1824],
        ["Lea & Perrins begins selling Worcestershire sauce", 1837],
        ["Edmund McIlhenny begins selling Tabasco sauce", 1868],
        ["HP Sauce is registered as a brand", 1899],
      ],
      sources: [wiki("Angostura_bitters"), wiki("Worcestershire_sauce"), wiki("Tabasco_sauce"), wiki("HP_Sauce")],
    },
    overtime: {
      prompt: "Which white grape is the principal variety in the Basque wine Txakoli from Getaria?",
      answer: "Hondarrabi Zuri",
      wrong: ["Albariño", "Verdejo", "Viura"],
      explanation: "Hondarrabi Zuri is the principal white grape of Getariako Txakolina, producing the light, high-acid wine commonly poured from a height.",
      sources: [wiki("Txakoli"), wiki("Hondarrabi_Zuri")],
    },
  }),

  puzzle(82, {
    scout: {
      clue: "Haddock are salted, tied in pairs by their tails, and hot-smoked over hardwood until copper-skinned. This protected Scottish specialty takes its name from a fishing town in Angus.",
      answer: "Arbroath smokie",
      wrong: ["Kipper", "Finnan haddie", "Cullen skink"],
      explanation: "An Arbroath smokie is a whole hot-smoked haddock associated with Arbroath. A kipper is split cold-smoked herring, Finnan haddie is cold-smoked haddock, and Cullen skink is a soup made with smoked haddock.",
      sources: [wiki("Arbroath_smokie")],
    },
    teammates: {
      dishes: ["Cullen skink", "Kedgeree"],
      answer: "Haddock",
      wrong: ["Herring", "Salmon", "Cod"],
      explanation: "Haddock links both dishes: Scottish Cullen skink uses smoked haddock, potatoes and onions, while British kedgeree commonly combines flaked smoked haddock with curried rice and eggs.",
      sources: [wiki("Cullen_skink"), wiki("Kedgeree")],
    },
    replay: {
      clue: "Petit salé",
      answer: "Little salted one",
      wrong: ["Small salt cellar", "Lightly cured", "Salted pork pot"],
      explanation: "Petit salé means 'little salted one' and names salt-cured pork, especially the pork served with lentils in petit salé aux lentilles.",
      sources: [wiki("Petit_salé")],
    },
    timeline: {
      events: [
        ["John Cadbury opens his tea and cocoa shop in Birmingham", 1824],
        ["Joseph Malin opens a fish-and-chip shop in London", 1860],
        ["Marmite is first produced in Burton upon Trent", 1902],
        ["The first Mars bars are made in Slough", 1932],
      ],
      sources: [wiki("Cadbury"), wiki("Fish_and_chips"), wiki("Marmite"), wiki("Mars_bar")],
    },
    overtime: {
      prompt: "Arbroath smokies must be made from which species of fish under their protected geographical status?",
      answer: "Haddock",
      wrong: ["Atlantic herring", "Atlantic cod", "European sprat"],
      explanation: "Haddock is the required fish for an Arbroath smokie; the traditional process hot-smokes whole, salted haddock within the defined area around Arbroath.",
      sources: [wiki("Arbroath_smokie")],
    },
  }),

  puzzle(83, {
    scout: {
      clue: "A towering Porto sandwich layers steak or roast meat with ham and sausage, covers it with melted cheese, and floods it with a hot tomato-and-beer sauce. It is often crowned with an egg and surrounded by fries.",
      answer: "Francesinha",
      wrong: ["Bifana", "Prego", "Croque-monsieur"],
      explanation: "Francesinha is Porto's meat-filled, cheese-covered sandwich served in a spicy beer-based sauce. Bifana and prego are simpler Portuguese pork and beef sandwiches, while croque-monsieur is French.",
      sources: [wiki("Francesinha")],
    },
    teammates: {
      dishes: ["Caldo verde", "Colcannon"],
      answer: "Kale",
      wrong: ["Cabbage", "Spinach", "Leeks"],
      explanation: "Kale appears in both: Portuguese caldo verde contains finely shredded collard greens or kale, and Irish colcannon mixes mashed potatoes with kale or cabbage.",
      sources: [wiki("Caldo_verde"), wiki("Colcannon")],
    },
    replay: {
      clue: "Pêche Melba",
      answer: "Melba peach",
      wrong: ["Peach melody", "Melba sundae", "Poached peach"],
      explanation: "Pêche Melba means 'Melba peach': Auguste Escoffier's dessert of peach, vanilla ice cream and raspberry sauce honoring soprano Nellie Melba.",
      sources: [wiki("Peach_Melba")],
    },
    timeline: {
      events: [
        ["The Fábrica de Pastéis de Belém begins selling pastéis de nata", 1837],
        ["The Portuguese brewer now known as Unicer is founded", 1890],
        ["Super Bock beer is launched", 1927],
        ["The first Nando's restaurant opens in Johannesburg", 1987],
      ],
      sources: [wiki("Pastel_de_nata"), wiki("Super_Bock"), wiki("Nando's")],
    },
    overtime: {
      prompt: "The vineyards that produce Port wine line the valley of which Portuguese river?",
      answer: "Douro",
      wrong: ["Tagus", "Minho", "Guadiana"],
      explanation: "The Douro valley is Port's demarcated growing region; the fortified wine traditionally traveled down the Douro River to mature in Vila Nova de Gaia.",
      sources: [wiki("Port_wine"), wiki("Douro")],
    },
  }),

  puzzle(84, {
    scout: {
      clue: "Short ribbons of buckwheat pasta are boiled with potatoes and Savoy cabbage, then layered with alpine cheese and dressed with butter scented with garlic. This hearty dish comes from Valtellina in Lombardy.",
      answer: "Pizzoccheri",
      wrong: ["Canederli", "Casoncelli", "Passatelli"],
      explanation: "Pizzoccheri are Valtellina buckwheat noodles served with potatoes, greens, butter and cheese. Canederli are bread dumplings, casoncelli are stuffed pasta, and passatelli are breadcrumb noodles.",
      sources: [wiki("Pizzoccheri")],
    },
    teammates: {
      dishes: ["Pizzoccheri", "Sciatt"],
      answer: "Valtellina Casera",
      wrong: ["Fontina", "Taleggio", "Asiago"],
      explanation: "Valtellina Casera cheese is melted through pizzoccheri and forms the molten center of sciatt, the valley's crisp buckwheat fritters.",
      sources: [wiki("Pizzoccheri"), wiki("Valtellina_Casera")],
    },
    replay: {
      clue: "Canard au sang",
      answer: "Duck in blood",
      wrong: ["Duck in wine", "Pressed duck", "Bloody sauce"],
      explanation: "Canard au sang literally means 'duck in blood.' Also called pressed duck, the elaborate preparation uses a press to extract juices from the carcass for its sauce.",
      sources: [wiki("Pressed_duck")],
    },
    timeline: {
      events: [
        ["Gaspare Campari creates his bitter aperitif", 1860],
        ["Luigi Lavazza opens his grocery shop in Turin", 1895],
        ["Ferrero introduces Nutella", 1964],
        ["The first Eataly food hall opens in Turin", 2007],
      ],
      sources: [wiki("Campari"), wiki("Lavazza"), wiki("Nutella"), wiki("Eataly")],
    },
    overtime: {
      prompt: "Fontina cheese originated in which Alpine region of northwestern Italy?",
      answer: "Aosta Valley",
      wrong: ["South Tyrol", "Piedmont", "Trentino"],
      explanation: "The Aosta Valley is the home of Fontina, a cow's-milk cheese central to the region's fonduta and protected as Fontina Val d'Aosta.",
      sources: [wiki("Fontina"), wiki("Aosta_Valley")],
    },
  }),

  puzzle(85, {
    scout: {
      clue: "Slices of beef are braised with root vegetables, then served in a smooth cream sauce sharpened with vinegar and topped with whipped cream, cranberry sauce and lemon. Bread dumplings complete this Czech classic.",
      answer: "Svíčková",
      wrong: ["Vepřo knedlo zelo", "Goulash", "Tafelspitz"],
      explanation: "Svíčková is Czech beef with a creamy puréed root-vegetable sauce, bread dumplings, cranberry preserve and often whipped cream. Vepřo knedlo zelo is pork with dumplings and cabbage, while Tafelspitz is Austrian boiled beef.",
      sources: [wiki("Svíčková")],
    },
    teammates: {
      dishes: ["Sauerkraut", "Caraway seed cake"],
      answer: "Caraway",
      wrong: ["Cumin", "Fennel", "Anise"],
      explanation: "Caraway seasons both: its seeds are common in Central European sauerkraut, and caraway seed cake is explicitly flavored with the same warm, slightly bitter spice.",
      sources: [wiki("Caraway"), wiki("Sauerkraut"), wiki("Seed_cake")],
    },
    replay: {
      clue: "Soupe au pistou",
      answer: "Soup with pistou",
      wrong: ["Pesto broth", "Provençal soup", "Soup from the pestle"],
      explanation: "Soupe au pistou means 'soup with pistou': a Provençal vegetable-and-bean soup finished with the region's basil, garlic and olive-oil paste.",
      sources: [wiki("Soupe_au_pistou"), wiki("Pistou")],
    },
    timeline: {
      events: [
        ["The first batch of Pilsner Urquell is brewed in Plzeň", 1842],
        ["Josef Manner opens his confectionery business in Vienna", 1890],
        ["The Budweiser Budvar brewery is founded in České Budějovice", 1895],
        ["Kofola is developed in Czechoslovakia", 1959],
      ],
      sources: [wiki("Pilsner_Urquell_Brewery"), wiki("Manner_(confectionery)"), wiki("Budweiser_Budvar_Brewery"), wiki("Kofola")],
    },
    overtime: {
      prompt: "The beer style Pilsner takes its name from which Czech city?",
      answer: "Plzeň",
      wrong: ["Brno", "Prague", "České Budějovice"],
      explanation: "Plzeň, known in German as Pilsen, gave Pilsner beer its name after the pale lager first brewed there in 1842.",
      sources: [wiki("Pilsner"), wiki("Plzeň")],
    },
  }),

  puzzle(86, {
    scout: {
      clue: "A thin rye crust is crimped around an open oval of rice porridge, then baked and brushed with butter. In Finland it is traditionally served with egg butter.",
      answer: "Karelian pasty",
      wrong: ["Rieska", "Kalakukko", "Pirozhki"],
      explanation: "A Karelian pasty, or karjalanpiirakka, is the Finnish open rye pastry most often filled with rice porridge and served with munavoi egg butter. Rieska is flatbread, kalakukko encloses fish, and pirozhki are filled buns.",
      sources: [wiki("Karelian_pasty")],
    },
    teammates: {
      dishes: ["Karelian pasty", "Ruisleipä"],
      answer: "Rye flour",
      wrong: ["Oat flour", "Barley flour", "Spelt flour"],
      explanation: "Rye flour makes the thin shell of a Karelian pasty and is the defining grain in ruisleipä, Finland's dense, sour rye bread.",
      sources: [wiki("Karelian_pasty"), wiki("Ruisreikäleipä")],
    },
    replay: {
      clue: "Tarte flambée",
      answer: "Flamed tart",
      wrong: ["Burnt pie", "Fire-baked pastry", "Blazing cake"],
      explanation: "Tarte flambée literally means 'flamed tart.' The Alsatian flatbread is baked rapidly in a very hot oven with crème fraîche, onions and lardons.",
      sources: [wiki("Flammekueche")],
    },
    timeline: {
      events: [
        ["J. C. Jacobsen founds the Carlsberg brewery", 1847],
        ["Karl Fazer opens his French-Russian café in Helsinki", 1891],
        ["Marabou chocolate is founded in Sweden", 1916],
        ["The first MAX Burgers restaurant opens in Gällivare", 1968],
      ],
      sources: [wiki("Carlsberg"), wiki("Fazer"), wiki("Marabou_(chocolate)"), wiki("Max_Hamburgers")],
    },
    overtime: {
      prompt: "What salty chemical gives Finnish salmiakki its characteristic sharp flavor?",
      answer: "Ammonium chloride",
      wrong: ["Sodium bicarbonate", "Potassium chloride", "Calcium carbonate"],
      explanation: "Ammonium chloride gives salmiakki, or salty liquorice, its distinctive saline, astringent taste.",
      sources: [wiki("Salty_liquorice"), wiki("Ammonium_chloride")],
    },
  }),

  puzzle(87, {
    scout: {
      clue: "Grated potatoes are mixed with onion and sometimes egg or flour, then fried into crisp pancakes. Known by this name in Belarus, they are traditionally served hot with sour cream.",
      answer: "Draniki",
      wrong: ["Latkes", "Rösti", "Boxty"],
      explanation: "Draniki are Belarusian grated-potato pancakes, typically served with sour cream. Latkes are associated with Jewish cuisine, rösti is Swiss, and boxty is Irish.",
      sources: [wiki("Potato_pancake")],
    },
    teammates: {
      dishes: ["Vinegret", "Šaltibarščiai"],
      answer: "Beets",
      wrong: ["Turnips", "Red cabbage", "Radishes"],
      explanation: "Beets provide the color and earthy sweetness in both vinegret, an Eastern European chopped salad, and Lithuanian šaltibarščiai, a cold pink beet-and-kefir soup.",
      sources: [wiki("Vinegret"), wiki("Borscht")],
    },
    replay: {
      clue: "Pan bagnat",
      answer: "Bathed bread",
      wrong: ["Wet loaf", "Washed roll", "Soaked sandwich"],
      explanation: "Pan bagnat means 'bathed bread' in Niçard: olive oil and tomato juices soak the round loaf filled with the ingredients of a salade niçoise.",
      sources: [wiki("Pan_bagnat")],
    },
    timeline: {
      events: [
        ["E. Wedel is founded as a confectionery business in Warsaw", 1851],
        ["The Żywiec Brewery is founded in Galicia", 1856],
        ["The first Stolichnaya vodka is produced", 1938],
        ["Baltika Brewery is founded in Saint Petersburg", 1990],
      ],
      sources: [wiki("E._Wedel"), wiki("Żywiec_Brewery"), wiki("Stolichnaya"), wiki("Baltika_Brewery")],
    },
    overtime: {
      prompt: "Oscypek, the spindle-shaped smoked cheese of Poland's Tatra Mountains, is traditionally made chiefly from which animal's milk?",
      answer: "Ewe",
      wrong: ["Goat", "Cow", "Water buffalo"],
      explanation: "Ewe's milk is the traditional base of oscypek, with protected specifications allowing a limited addition of cow's milk.",
      sources: [wiki("Oscypek")],
    },
  }),

  puzzle(88, {
    scout: {
      clue: "Lamb is baked beneath a tangy custard of yogurt and eggs, often over rice. The name simply means 'casserole of yogurt,' and the dish is strongly associated with Elbasan in Albania.",
      answer: "Tavë kosi",
      wrong: ["Moussaka", "Kleftiko", "Fërgesë"],
      explanation: "Tavë kosi is Albania's baked lamb-and-yogurt casserole. Moussaka is layered with eggplant or potato, kleftiko is Greek baked lamb, and fërgesë is an Albanian pepper, tomato and cheese dish.",
      sources: [wiki("Tavë_kosi")],
    },
    teammates: {
      dishes: ["Byrek", "Spanakopita"],
      answer: "Phyllo",
      wrong: ["Puff pastry", "Shortcrust", "Yeasted dough"],
      explanation: "Phyllo is the paper-thin pastry layered around fillings in both Balkan byrek and Greek spanakopita.",
      sources: [wiki("Börek"), wiki("Spanakopita"), wiki("Filo")],
    },
    replay: {
      clue: "Pieds paquets",
      answer: "Feet and parcels",
      wrong: ["Trotters and tripe", "Little foot bundles", "Butcher's packets"],
      explanation: "Pieds paquets means 'feet and parcels': the Marseille specialty braises sheep's feet with small parcels of stuffed sheep tripe.",
      sources: [wiki("Pieds_paquets")],
    },
    timeline: {
      events: [
        ["The Sarajevska Pivara brewery is founded", 1864],
        ["The Podravka food company is founded in Koprivnica", 1934],
        ["Vegeta seasoning is created in Croatia", 1959],
        ["The first international Slow Food congress meets in Venice", 1990],
      ],
      sources: [wiki("Sarajevska_pivara"), wiki("Podravka"), wiki("Vegeta_(condiment)"), wiki("Slow_Food")],
    },
    overtime: {
      prompt: "What is the primary vegetable in the Balkan red relish ajvar?",
      answer: "Red peppers",
      wrong: ["Tomatoes", "Beets", "Red onions"],
      explanation: "Red peppers, roasted and peeled, form the base of ajvar; some versions also include eggplant.",
      sources: [wiki("Ajvar")],
    },
  }),

  puzzle(89, {
    scout: {
      clue: "Chicken or fish is gently simmered with vegetables in broth, then enriched with cream and egg yolk. Ghent is especially associated with this pale Flemish stew.",
      answer: "Waterzooi",
      wrong: ["Carbonnade flamande", "Hochepot", "Moules-frites"],
      explanation: "Waterzooi is a creamy Flemish stew from Ghent, now usually made with chicken but historically with fish. Carbonnade is beer-braised beef, hochepot is a meat-and-vegetable stew, and moules-frites pairs mussels with fries.",
      sources: [wiki("Waterzooi")],
    },
    teammates: {
      dishes: ["Carbonnade flamande", "Welsh rarebit"],
      answer: "Beer",
      wrong: ["Cider", "Red wine", "Brandy"],
      explanation: "Beer supplies the cooking liquid for Flemish carbonnade and is commonly stirred into the cheese sauce for Welsh rarebit.",
      sources: [wiki("Flemish_Stew"), wiki("Welsh_rarebit")],
    },
    replay: {
      clue: "Jonchée",
      answer: "Rush-mat cheese",
      wrong: ["Fresh curds", "Reed basket", "Marsh cheese"],
      explanation: "Jonchée takes its name from the joncs, or rushes, on whose mats the fresh French cheese was traditionally drained; 'rush-mat cheese' captures that culinary meaning.",
      sources: [wiki("Jonchée")],
      notes: "The concise English gloss describes the name's culinary sense rather than a strict word-for-word translation.",
    },
    timeline: {
      events: [
        ["Jean Neuhaus opens his confectionery shop in Brussels", 1857],
        ["Pierre Draps begins making Godiva chocolates in Brussels", 1926],
        ["The first Quick restaurant opens in Schoten", 1971],
        ["The Belgian Beer World museum opens in Brussels", 2023],
      ],
      sources: [wiki("Neuhaus_(chocolatier)"), wiki("Godiva_Chocolatier"), wiki("Quick_(restaurant)"), wiki("Belgian_Beer_World")],
    },
    overtime: {
      prompt: "Lambic beer is traditionally produced by spontaneous fermentation in and around which Belgian city?",
      answer: "Brussels",
      wrong: ["Bruges", "Antwerp", "Liège"],
      explanation: "Brussels and the neighboring Pajottenland are lambic's traditional home, where airborne microorganisms drive spontaneous fermentation.",
      sources: [wiki("Lambic"), wiki("Pajottenland")],
    },
  }),

  puzzle(90, {
    scout: {
      clue: "Small skinless sausages of seasoned minced meat are grilled and tucked into flatbread with chopped onion, often alongside kajmak or ajvar. Variants are found from Bosnia and Serbia to Croatia and Bulgaria.",
      answer: "Ćevapi",
      wrong: ["Pljeskavica", "Mititei", "Sujuk"],
      explanation: "Ćevapi are Balkan grilled minced-meat fingers, typically served in lepinja with onion. Pljeskavica is a flat patty, Romanian mititei are similar but differently seasoned, and sujuk is a cured sausage.",
      sources: [wiki("Ćevapi")],
    },
    teammates: {
      dishes: ["Knedle", "Slivovitz"],
      answer: "Plums",
      wrong: ["Cherries", "Apricots", "Pears"],
      explanation: "Plums fill Central European knedle dumplings and are fermented and distilled to make slivovitz plum brandy.",
      sources: [wiki("Plum_dumplings"), wiki("Slivovitz")],
    },
    replay: {
      clue: "Oeufs en meurette",
      answer: "Eggs in meurette sauce",
      wrong: ["Eggs in red wine", "Burgundy eggs", "Poached eggs"],
      explanation: "Oeufs en meurette means 'eggs in meurette sauce': poached eggs served in a Burgundian red-wine sauce with bacon, onions and mushrooms.",
      sources: [wiki("Oeufs_en_meurette")],
    },
    timeline: {
      events: [
        ["The Zwack company begins producing Unicum commercially", 1840],
        ["Anton Dreher begins building his brewery in Budapest", 1854],
        ["Zagreb Brewery is founded", 1892],
        ["The confectionery company now known as Kraš is founded in Zagreb", 1911],
      ],
      sources: [wiki("Unicum"), wiki("Dreher_Breweries"), wiki("Zagreb_Brewery"), wiki("Kraš")],
    },
    overtime: {
      prompt: "What dairy product is kajmak, the rich Balkan accompaniment often served with grilled ćevapi?",
      answer: "Clotted cream",
      wrong: ["Fresh curd cheese", "Cultured butter", "Strained yogurt"],
      explanation: "Clotted cream is the closest category for kajmak, a rich dairy product made by skimming the skin that forms on slowly heated milk.",
      sources: [wiki("Kaymak")],
    },
  }),
];
