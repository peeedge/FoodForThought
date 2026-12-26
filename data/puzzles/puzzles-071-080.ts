import { puzzle, wiki } from "./builders";

export const PUZZLES_071_080 = [
  puzzle(71, {
    scout: {
      clue: "Thick corn cakes patted by hand around a filling of cheese, refried beans or chicharrón, then cooked on a griddle and served with curtido and tomato salsa. El Salvador celebrates them as its national dish.",
      answer: "Pupusas",
      wrong: ["Arepas", "Gorditas", "Tlacoyos"],
      explanation: "Pupusas are Salvadoran griddled masa cakes stuffed before cooking. Arepas are usually split after cooking, while gorditas and tlacoyos are Mexican.",
      sources: [wiki("Pupusa")],
    },
    teammates: {
      dishes: ["Cochinita pibil", "Moqueca capixaba"],
      answer: "Annatto",
      wrong: ["Saffron", "Paprika", "Turmeric"],
      explanation: "Annatto, called achiote in Spanish and colorau or urucum in Brazil, colors both cochinita pibil and moqueca capixaba a vivid red-orange.",
      sources: [wiki("Annatto"), wiki("Cochinita_pibil"), wiki("Moqueca")],
    },
    replay: {
      clue: "Poulet basquaise",
      answer: "Basque-style chicken",
      wrong: ["Chicken with basil", "Country chicken", "Chicken in butter"],
      explanation: "Poulet basquaise is Basque-style chicken, braised with tomatoes and sweet peppers in a sauce related to piperade.",
      sources: [wiki("Basque_cuisine")],
    },
    timeline: {
      events: [
        ["Postobón is founded in Medellín", 1904],
        ["Guaraná Antarctica is launched in Brazil", 1921],
        ["Inca Kola is introduced in Peru", 1935],
        ["Jarritos is founded in Mexico City", 1950],
      ],
      sources: [wiki("Postobón"), wiki("Guaraná_Antarctica"), wiki("Inca_Kola"), wiki("Jarritos")],
    },
    overtime: {
      prompt: "Nixtamalization traditionally cooks maize with water and which alkaline mineral, also called cal?",
      answer: "Calcium hydroxide",
      wrong: ["Sodium chloride", "Calcium carbonate", "Potassium nitrate"],
      explanation: "Calcium hydroxide, or slaked lime, is the cal used to nixtamalize maize, improving its flavor, workability and nutritional value.",
      sources: [wiki("Nixtamalization"), wiki("Calcium_hydroxide")],
    },
  }),

  puzzle(72, {
    scout: {
      clue: "A Bogotá soup of three kinds of potato, chicken and corn on the cob, perfumed with the herb guascas and served with capers, cream and avocado.",
      answer: "Ajiaco",
      wrong: ["Sancocho", "Mondongo", "Caldo de res"],
      explanation: "Ajiaco santafereño is Bogotá's chicken-and-potato soup; papas criollas dissolve to thicken it, and guascas supply its distinctive flavor.",
      sources: [wiki("Ajiaco")],
    },
    teammates: {
      dishes: ["Ceviche", "Pebre"],
      answer: "Red onion",
      wrong: ["Leeks", "Shallots", "Scallions"],
      explanation: "Red onion brings crisp bite to both citrus-cured ceviche and Chilean pebre, a fresh relish of tomato, chili and herbs.",
      sources: [wiki("Ceviche"), wiki("Pebre")],
    },
    replay: {
      clue: "Crêpes Suzette",
      answer: "Suzette's crêpes",
      wrong: ["Sweet crêpes", "Flaming pancakes", "Orange ribbons"],
      explanation: "Crêpes Suzette means Suzette's crêpes: pancakes in an orange-butter sauce, commonly flambéed with orange liqueur.",
      sources: [wiki("Crêpes_Suzette")],
    },
    timeline: {
      events: [
        ["Nestlé begins selling Nescafé in Brazil", 1938],
        ["Goya Foods is founded in New York", 1936],
        ["Grupo Bimbo is founded in Mexico City", 1945],
        ["Pollo Campero opens its first restaurant in Guatemala", 1971],
      ],
      sources: [wiki("Nescafé"), wiki("Goya_Foods"), wiki("Grupo_Bimbo"), wiki("Pollo_Campero")],
    },
    overtime: {
      prompt: "Which Brazilian spirit is distilled from fermented fresh sugarcane juice rather than molasses?",
      answer: "Cachaça",
      wrong: ["Pisco", "Aguardiente", "Singani"],
      explanation: "Cachaça is Brazil's sugarcane-juice spirit and the base of the caipirinha; most rum is instead distilled from molasses.",
      sources: [wiki("Cachaça")],
    },
  }),

  puzzle(73, {
    scout: {
      clue: "Venezuela's flag on a plate: shredded beef, black beans, white rice and fried ripe plantains arranged in separate bands, sometimes with a fried egg or avocado.",
      answer: "Pabellón criollo",
      wrong: ["Bandeja paisa", "Ropa vieja", "Arroz con gandules"],
      explanation: "Pabellón criollo is Venezuela's national plate of shredded beef, black beans, rice and plantains. Its components are traditionally kept distinct.",
      sources: [wiki("Pabellón_criollo")],
    },
    teammates: {
      dishes: ["Pozole", "Mote pillo"],
      answer: "Hominy",
      wrong: ["Quinoa", "Rice", "Lentils"],
      explanation: "Hominy is nixtamalized maize: its large kernels form the base of Mexican pozole and Ecuadorian mote pillo with scrambled eggs.",
      sources: [wiki("Hominy"), wiki("Pozole"), wiki("Mote_pillo")],
    },
    replay: {
      clue: "Canard à l'orange",
      answer: "Duck with orange",
      wrong: ["Golden duck", "Duck from Orange", "Duck in wine"],
      explanation: "Canard à l'orange is duck with orange, served with a sweet-tart citrus sauce that balances the bird's richness.",
      sources: [wiki("Duck_à_l'orange")],
    },
    timeline: {
      events: [
        ["The first commercial shipment of bananas reaches the United States", 1804],
        ["United Fruit Company is formed", 1899],
        ["The Hass avocado receives a US plant patent", 1935],
        ["The Cavendish becomes the dominant export banana after Panama disease", 1965],
      ],
      sources: [wiki("Banana"), wiki("United_Fruit_Company"), wiki("Hass_avocado"), wiki("Cavendish_banana")],
    },
    overtime: {
      prompt: "The Totonac people first cultivated vanilla in the region of which present-day Mexican state?",
      answer: "Veracruz",
      wrong: ["Oaxaca", "Jalisco", "Chiapas"],
      explanation: "Veracruz contains the Totonac heartland around Papantla, where vanilla was cultivated before the Aztecs and Spanish adopted it.",
      sources: [wiki("Vanilla"), wiki("Totonac")],
    },
  }),

  puzzle(74, {
    scout: {
      clue: "A Brazilian seafood stew simmered with tomatoes, onions, peppers and cilantro. Bahia's version adds coconut milk and red dendê oil, while Espírito Santo cooks it in a black clay pot.",
      answer: "Moqueca",
      wrong: ["Vatapá", "Bobó de camarão", "Caldeirada"],
      explanation: "Moqueca is Brazil's coastal fish stew. Moqueca baiana uses coconut milk and dendê; moqueca capixaba omits both and uses annatto.",
      sources: [wiki("Moqueca")],
    },
    teammates: {
      dishes: ["Enchiladas", "Elote"],
      answer: "Queso fresco",
      wrong: ["Cheddar", "Manchego", "Provolone"],
      explanation: "Queso fresco is the mild, crumbly fresh cheese scattered over both sauced enchiladas and Mexican street corn.",
      sources: [wiki("Queso_fresco"), wiki("Enchilada"), wiki("Corn_on_the_cob")],
    },
    replay: {
      clue: "Steak au poivre",
      answer: "Pepper steak",
      wrong: ["Steak with pears", "Steak in pastry", "Steak from Provence"],
      explanation: "Steak au poivre is pepper steak, pressed with cracked peppercorns and commonly finished with a cognac cream pan sauce.",
      sources: [wiki("Steak_au_poivre")],
    },
    timeline: {
      events: [
        ["Don Francisco de Paula y Marin plants coffee on Oʻahu", 1817],
        ["Coffee cultivation begins commercially in Costa Rica", 1820],
        ["Brazil becomes the world's leading coffee producer", 1840],
        ["The Colombian coffee growers create the Juan Valdez character", 1958],
      ],
      sources: [wiki("Coffee_production_in_Hawaii"), wiki("Coffee_production_in_Costa_Rica"), wiki("Coffee_production_in_Brazil"), wiki("Juan_Valdez")],
    },
    overtime: {
      prompt: "Yerba mate comes from Ilex paraguariensis, a South American species of which kind of plant?",
      answer: "Holly",
      wrong: ["Tea", "Laurel", "Mint"],
      explanation: "Yerba mate is made from the leaves of Ilex paraguariensis, an evergreen holly native to subtropical South America.",
      sources: [wiki("Yerba_mate"), wiki("Ilex_paraguariensis")],
    },
  }),

  puzzle(75, {
    scout: {
      clue: "Beef heart marinated in vinegar, garlic, cumin and ají panca, threaded onto skewers and grilled over charcoal, then served from street carts with potato and corn.",
      answer: "Anticuchos",
      wrong: ["Churrasco", "Pinchos morunos", "Yakitori"],
      explanation: "Anticuchos are Peruvian skewers, classically made from beef heart seasoned with ají panca and vinegar, with roots in Andean cooking.",
      sources: [wiki("Anticucho")],
    },
    teammates: {
      dishes: ["Pão de queijo", "Biscoito de polvilho"],
      answer: "Tapioca starch",
      wrong: ["Cornstarch", "Rice flour", "Potato starch"],
      explanation: "Tapioca starch gives both pão de queijo and biscoito de polvilho their light, crisp-chewy texture; Brazil sells it as sweet or sour polvilho.",
      sources: [wiki("Pão_de_queijo"), wiki("Biscoito_de_polvilho"), wiki("Tapioca")],
    },
    replay: {
      clue: "Œufs en meurette",
      answer: "Eggs in red-wine sauce",
      wrong: ["Eggs with mushrooms", "Eggs in mustard", "Eggs from Meursault"],
      explanation: "Œufs en meurette are eggs in red-wine sauce: poached eggs served with a Burgundian sauce containing bacon, onions and mushrooms.",
      sources: [wiki("Oeufs_en_meurette")],
    },
    timeline: {
      events: [
        ["Domingo Ghirardelli opens a confectionery in San Francisco", 1852],
        ["Henri Nestlé develops his milk-based infant food", 1867],
        ["Milton Hershey begins producing milk chocolate", 1900],
        ["Ecuador's Pacari Chocolate is founded", 2002],
      ],
      sources: [wiki("Ghirardelli_Chocolate_Company"), wiki("Nestlé"), wiki("Hershey_bar"), wiki("Pacari_Chocolate")],
    },
    overtime: {
      prompt: "Colombian aguardiente is traditionally flavored with which seed's licorice-like aroma?",
      answer: "Anise",
      wrong: ["Coriander", "Cumin", "Fennel"],
      explanation: "Anise gives Colombian aguardiente its characteristic licorice fragrance, though some modern versions are sold without sugar.",
      sources: [wiki("Aguardiente"), wiki("Anise")],
    },
  }),

  puzzle(76, {
    scout: {
      clue: "Green poblano chilies stuffed with picadillo and fruit, blanketed in a white walnut sauce and scattered with red pomegranate seeds—the colors of Mexico's flag.",
      answer: "Chiles en nogada",
      wrong: ["Chiles rellenos", "Rajas con crema", "Mole poblano"],
      explanation: "Chiles en nogada pair stuffed poblanos with walnut nogada, parsley and pomegranate. The patriotic dish is associated with Puebla and Mexican Independence season.",
      sources: [wiki("Chiles_en_nogada")],
    },
    teammates: {
      dishes: ["Pipián", "Sikil pak"],
      answer: "Pumpkin seeds",
      wrong: ["Sunflower seeds", "Sesame seeds", "Peanuts"],
      explanation: "Pumpkin seeds, or pepitas, thicken Mexican pipián sauces and Yucatecan sikil pak, a roasted-seed dip with tomato and chili.",
      sources: [wiki("Pipian"), wiki("Sikil_p'ak"), wiki("Pumpkin_seed")],
    },
    replay: {
      clue: "Brandade de morue",
      answer: "Salt cod purée",
      wrong: ["Braised sea bass", "Browned mussels", "Cod in mustard"],
      explanation: "Brandade de morue is a salt cod purée emulsified with olive oil and often enriched with potato or milk.",
      sources: [wiki("Brandade")],
    },
    timeline: {
      events: [
        ["Edmond Albius devises a practical method to hand-pollinate vanilla", 1841],
        ["Joseph Burnett begins selling vanilla extract in the United States", 1847],
        ["The first synthetic vanillin is produced from coniferin", 1874],
        ["Madagascar gains independence while remaining the leading vanilla region", 1960],
      ],
      sources: [wiki("Edmond_Albius"), wiki("Vanilla_extract"), wiki("Vanillin"), wiki("Vanilla_production_in_Madagascar")],
    },
    overtime: {
      prompt: "Which carotenoid pigment supplies most of annatto's orange-red color?",
      answer: "Bixin",
      wrong: ["Lycopene", "Curcumin", "Capsanthin"],
      explanation: "Bixin is the principal reddish carotenoid in annatto seeds; its water-soluble derivative norbixin is also widely used as a food color.",
      sources: [wiki("Bixin"), wiki("Annatto")],
    },
  }),

  puzzle(77, {
    scout: {
      clue: "A communal Latin American stew that simmers meat or fish with starchy vegetables such as yuca, plantain, potato and corn; every country from Colombia to the Dominican Republic claims a version.",
      answer: "Sancocho",
      wrong: ["Ajiaco", "Mondongo", "Asopao"],
      explanation: "Sancocho is a family of hearty Latin American one-pot stews built from meat and local roots, tubers, plantains and corn.",
      sources: [wiki("Sancocho")],
    },
    teammates: {
      dishes: ["Gallo pinto", "Moros y cristianos"],
      answer: "Black beans",
      wrong: ["Navy beans", "Lima beans", "Chickpeas"],
      explanation: "Black beans are mixed with rice in both Costa Rican or Nicaraguan gallo pinto and Cuba's moros y cristianos.",
      sources: [wiki("Gallo_pinto"), wiki("Moros_y_Cristianos_(dish)"), wiki("Black_turtle_bean")],
    },
    replay: {
      clue: "Lapin à la moutarde",
      answer: "Rabbit with mustard",
      wrong: ["Rabbit in wine", "Rabbit from the mountain", "Mustard hare"],
      explanation: "Lapin à la moutarde is rabbit with mustard, braised in a creamy Dijon mustard sauce.",
      sources: [wiki("Rabbit_(food)"), wiki("Dijon_mustard")],
    },
    timeline: {
      events: [
        ["Don Facundo Bacardí begins producing rum in Santiago de Cuba", 1862],
        ["Angostura aromatic bitters moves production to Trinidad", 1875],
        ["The Hotel Nacional de Cuba opens in Havana", 1930],
        ["The piña colada is first made at San Juan's Caribe Hilton, by its account", 1954],
      ],
      sources: [wiki("Bacardi"), wiki("Angostura_bitters"), wiki("Hotel_Nacional_de_Cuba"), wiki("Piña_colada")],
    },
    overtime: {
      prompt: "What aromatic bitters are traditionally dashed onto the foam of a Peruvian pisco sour?",
      answer: "Angostura bitters",
      wrong: ["Orange bitters", "Peychaud's bitters", "Celery bitters"],
      explanation: "Angostura bitters are commonly dotted over a pisco sour's egg-white foam, adding aroma as well as decoration.",
      sources: [wiki("Pisco_sour"), wiki("Angostura_bitters")],
    },
  }),

  puzzle(78, {
    scout: {
      clue: "Fresh corn grated with onion and basil into a soft paste, wrapped in corn husks and steamed or boiled. Chile serves them savory with tomato salad; Andean neighbors make their own versions.",
      answer: "Humitas",
      wrong: ["Tamales", "Hallacas", "Bollos"],
      explanation: "Humitas are Andean fresh-corn parcels wrapped in husks. Unlike many tamales, they use tender grated corn rather than nixtamalized dried-corn dough.",
      sources: [wiki("Humita")],
    },
    teammates: {
      dishes: ["Tamales", "Refried beans"],
      answer: "Lard",
      wrong: ["Butter", "Olive oil", "Coconut oil"],
      explanation: "Lard traditionally lightens tamale masa and fries mashed beans for frijoles refritos, lending both a savory pork richness.",
      sources: [wiki("Tamale"), wiki("Refried_beans"), wiki("Lard")],
    },
    replay: {
      clue: "Salade lyonnaise",
      answer: "Lyon-style salad",
      wrong: ["Lion's salad", "Onion salad", "Salad with Lyon sausage"],
      explanation: "Salade lyonnaise is Lyon-style salad: bitter frisée with bacon lardons, croutons and a poached egg.",
      sources: [wiki("Lyonnaise_cuisine")],
    },
    timeline: {
      events: [
        ["The first refrigerated ship carries frozen meat from Argentina to France", 1877],
        ["La Martona dairy company is founded in Argentina", 1889],
        ["Argentina's first self-service supermarket opens", 1951],
        ["The first Havanna alfajor shop opens in Mar del Plata", 1948],
      ],
      sources: [wiki("Reefer_ship"), wiki("La_Martona"), wiki("Supermarket"), wiki("Havanna_(Argentine_company)")],
    },
    overtime: {
      prompt: "Lúcuma, used to flavor ice cream across Peru, is what kind of food?",
      answer: "Fruit",
      wrong: ["Nut", "Tuber", "Spice"],
      explanation: "Lúcuma is an Andean fruit with dry golden flesh and a maple-like flavor, widely used in Peruvian desserts and ice cream.",
      sources: [wiki("Pouteria_lucuma")],
    },
  }),

  puzzle(79, {
    scout: {
      clue: "An enormous Antioquian platter with beans, rice, ground beef, chicharrón, fried egg, ripe plantain, avocado and an arepa—named for the tray needed to hold it.",
      answer: "Bandeja paisa",
      wrong: ["Pabellón criollo", "Casado", "Feijoada completa"],
      explanation: "Bandeja paisa is the lavish regional platter of Colombia's Paisa country. Bandeja means tray, an apt name for its many components.",
      sources: [wiki("Bandeja_paisa")],
    },
    teammates: {
      dishes: ["Mofongo", "Patacones"],
      answer: "Plantains",
      wrong: ["Cassava", "Breadfruit", "Potatoes"],
      explanation: "Plantains are fried for both dishes: green plantains are mashed with garlic for mofongo and flattened, then fried twice, for patacones.",
      sources: [wiki("Mofongo"), wiki("Tostones"), wiki("Cooking_banana")],
    },
    replay: {
      clue: "Tripes à la mode de Caen",
      answer: "Caen-style tripe",
      wrong: ["Creamed tripe", "Tripe of the countryside", "Norman triplets"],
      explanation: "Tripes à la mode de Caen is Caen-style tripe, slowly cooked with vegetables, cider and Calvados in a covered earthenware pot.",
      sources: [wiki("Tripes_à_la_mode_de_Caen")],
    },
    timeline: {
      events: [
        ["Peru abolishes the colonial-era indigenous tribute", 1854],
        ["Japanese immigrants arrive in Peru aboard the Sakura Maru", 1899],
        ["The first documented restaurant serving pollo a la brasa opens", 1950],
        ["Peru establishes National Ceviche Day", 2008],
      ],
      sources: [wiki("History_of_Peru"), wiki("Japanese_Peruvians"), wiki("Pollo_a_la_brasa"), wiki("Ceviche")],
    },
    overtime: {
      prompt: "Merkén, the Mapuche seasoning from Chile, centers on a smoked variety of which ingredient?",
      answer: "Chili pepper",
      wrong: ["Black pepper", "Paprika root", "Juniper berry"],
      explanation: "Chili pepper—traditionally the smoked cacho de cabra chile—is ground with coriander seed and salt to make merkén.",
      sources: [wiki("Merkén"), wiki("Chili_pepper")],
    },
  }),

  puzzle(80, {
    scout: {
      clue: "A thick Andean stew of squash, corn, beans and potato, often enriched with beef or sausage. Argentina serves it for patriotic holidays, especially the May Revolution anniversary.",
      answer: "Locro",
      wrong: ["Carbonada", "Charquicán", "Feijão tropeiro"],
      explanation: "Locro is an ancient Andean stew adapted across Argentina, Bolivia, Ecuador and Peru; Argentine versions are strongly tied to national holidays.",
      sources: [wiki("Locro")],
    },
    teammates: {
      dishes: ["Champurrado", "Café de olla"],
      answer: "Piloncillo",
      wrong: ["Maple sugar", "Honey", "Molasses"],
      explanation: "Piloncillo, Mexico's unrefined cone-shaped cane sugar, sweetens both thick chocolate champurrado and cinnamon-spiced café de olla.",
      sources: [wiki("Panela"), wiki("Champurrado"), wiki("Café_de_olla")],
    },
    replay: {
      clue: "Tarte Tatin",
      answer: "Tatin tart",
      wrong: ["Upside-down tart", "Caramel apple pie", "Sisters' tart"],
      explanation: "Tarte Tatin literally means Tatin tart, named for the Tatin sisters; apples caramelize beneath the pastry before the tart is inverted.",
      sources: [wiki("Tarte_Tatin")],
    },
    timeline: {
      events: [
        ["Ecuador becomes an independent republic", 1830],
        ["The Nacional cacao variety is described at a world's fair in Paris", 1889],
        ["The witches' broom epidemic reaches Ecuador's cacao plantations", 1918],
        ["Ecuador adopts its protected Arriba cacao designation", 2006],
      ],
      sources: [wiki("Ecuador"), wiki("Cocoa_bean"), wiki("Witches'_broom"), wiki("Cocoa_production_in_Ecuador")],
    },
    overtime: {
      prompt: "Which country is especially associated with the floral Nacional cacao variety, also marketed as Arriba?",
      answer: "Ecuador",
      wrong: ["Venezuela", "Ghana", "Indonesia"],
      explanation: "Ecuador is the home of Nacional cacao, prized for its floral aroma and often sold under the regional name Arriba.",
      sources: [wiki("Cocoa_production_in_Ecuador"), wiki("Cocoa_bean")],
    },
  }),
];
