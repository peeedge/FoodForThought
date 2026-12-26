import { puzzle, wiki } from "./builders";

export const PUZZLES_121_130 = [
  puzzle(121, {
    scout: {
      clue: "Crawfish tails simmered in a buttery roux with onion, celery and bell pepper, then ladled over rice. Its Louisiana French name describes the seafood as 'smothered.'",
      answer: "Crawfish étouffée",
      wrong: ["Crawfish bisque", "Shrimp Creole", "Seafood gumbo"],
      explanation: "Crawfish étouffée is the Louisiana dish of crawfish smothered in a seasoned roux-based sauce and served over rice; bisque, Creole and gumbo use different preparations.",
      sources: [wiki("Étouffée")],
    },
    teammates: {
      dishes: ["Crawfish étouffée", "Seafood gumbo"],
      answer: "Celery",
      wrong: ["Fennel", "Parsnip", "Leek"],
      explanation: "Celery joins onion and bell pepper in Louisiana's 'holy trinity,' the aromatic base used in both crawfish étouffée and seafood gumbo.",
      sources: [wiki("Holy_trinity_(cooking)"), wiki("Étouffée"), wiki("Gumbo")],
    },
    replay: {
      clue: "À l'étouffée",
      answer: "Smothered",
      wrong: ["Blackened", "Boiled", "Flambéed"],
      explanation: "À l'étouffée means 'smothered' or stewed in a covered vessel with little liquid; Louisiana étouffée takes its name from this technique.",
      sources: [wiki("Étouffée")],
    },
    timeline: {
      events: [
        ["Edmund McIlhenny begins selling Tabasco sauce", 1868],
        ["Aunt Jemima pancake mix is introduced", 1889],
        ["Louisiana names gumbo its official state cuisine", 2004],
        ["The Sazerac becomes New Orleans's official cocktail", 2008],
      ],
      sources: [wiki("Tabasco_sauce"), wiki("Pearl_Milling_Company"), wiki("Gumbo"), wiki("Sazerac")],
    },
    overtime: {
      prompt: "Which Indigenous people are credited with introducing filé powder, ground sassafras leaves, to Louisiana cooking?",
      answer: "Choctaw",
      wrong: ["Seminole", "Navajo", "Haida"],
      explanation: "Choctaw cooks used powdered sassafras leaves as a seasoning and thickener; Louisiana Creole cooking adopted it as filé powder for gumbo.",
      sources: [wiki("Filé_powder"), wiki("Gumbo")],
    },
  }),

  puzzle(122, {
    scout: {
      clue: "Black-eyed peas and rice cooked with onion and smoked pork, eaten in the Southern United States on New Year's Day for luck and prosperity.",
      answer: "Hoppin' John",
      wrong: ["Red beans and rice", "Dirty rice", "Country captain"],
      explanation: "Hoppin' John is the Lowcountry and Southern combination of black-eyed peas, rice and pork traditionally eaten on New Year's Day.",
      sources: [wiki("Hoppin'_John")],
    },
    teammates: {
      dishes: ["Hoppin' John", "Texas caviar"],
      answer: "Black-eyed peas",
      wrong: ["Navy beans", "Lima beans", "Kidney beans"],
      explanation: "Black-eyed peas are the defining pulse in both Hoppin' John and Texas caviar, a chilled bean salad created in Texas.",
      sources: [wiki("Hoppin'_John"), wiki("Texas_caviar")],
    },
    replay: {
      clue: "Benne",
      answer: "Sesame seed",
      wrong: ["Peanut", "Black-eyed pea", "Sorghum grain"],
      explanation: "Benne is a West African-derived Lowcountry name for the sesame seed, preserved in the name of Charleston's benne wafers.",
      sources: [wiki("Sesame"), wiki("Benne_wafers")],
    },
    timeline: {
      events: [
        ["Coca-Cola is first served in Atlanta", 1886],
        ["Caleb Bradham begins selling the drink later named Pepsi-Cola", 1893],
        ["Vernon Rudolph opens the first Krispy Kreme shop", 1937],
        ["The first Waffle House opens in Georgia", 1955],
      ],
      sources: [wiki("Coca-Cola"), wiki("Pepsi"), wiki("Krispy_Kreme"), wiki("Waffle_House")],
    },
    overtime: {
      prompt: "The nut called benne in Lowcountry cooking reached the American South primarily with enslaved people from which continent?",
      answer: "Africa",
      wrong: ["Asia", "Europe", "Australia"],
      explanation: "Benne, an African form and name for sesame, was carried to the American South through the transatlantic slave trade and became central to Lowcountry cooking.",
      sources: [wiki("Sesame"), wiki("Cuisine_of_the_Southern_United_States")],
    },
  }),

  puzzle(123, {
    scout: {
      clue: "A bacon-wrapped frank in a bolillo roll, piled with pinto beans, tomato, onion, jalapeño salsa, mayonnaise and mustard. It is the street-food emblem of Tucson and Hermosillo.",
      answer: "Sonoran hot dog",
      wrong: ["Coney Island hot dog", "Chicago-style hot dog", "Danger dog"],
      explanation: "The Sonoran hot dog is a bacon-wrapped hot dog in a bolillo with beans and many condiments, associated with Sonora and Tucson.",
      sources: [wiki("Sonoran_hot_dog")],
    },
    teammates: {
      dishes: ["Sonoran hot dog", "Frijoles charros"],
      answer: "Pinto beans",
      wrong: ["Cannellini beans", "Fava beans", "Mung beans"],
      explanation: "Pinto beans are spooned onto a Sonoran hot dog and form the base of frijoles charros, where they simmer with onion, chile and pork.",
      sources: [wiki("Sonoran_hot_dog"), wiki("Frijoles_charros")],
    },
    replay: {
      clue: "Carne seca",
      answer: "Dried meat",
      wrong: ["Grilled meat", "Shredded meat", "Salted pork"],
      explanation: "Carne seca literally means 'dried meat'; in Sonoran cooking, thin strips of beef are salted and air-dried before being rehydrated or cooked.",
      sources: [wiki("Carne_seca")],
    },
    timeline: {
      events: [
        ["Charles Elmer Doolin begins selling Fritos in Texas", 1932],
        ["Glen Bell opens the first Taco Bell", 1962],
        ["El Pollo Loco opens its first United States restaurant", 1980],
        ["The first Chipotle Mexican Grill opens in Denver", 1993],
      ],
      sources: [wiki("Fritos"), wiki("Taco_Bell"), wiki("El_Pollo_Loco"), wiki("Chipotle_Mexican_Grill")],
    },
    overtime: {
      prompt: "Which Arizona city was designated a UNESCO City of Gastronomy in 2015, the first in the United States?",
      answer: "Tucson",
      wrong: ["Phoenix", "Santa Fe", "El Paso"],
      explanation: "Tucson became the first United States member of UNESCO's Creative Cities Network as a City of Gastronomy in 2015.",
      sources: [wiki("Tucson,_Arizona"), wiki("Creative_Cities_Network")],
    },
  }),

  puzzle(124, {
    scout: {
      clue: "Spiced beef shaved from a vertical spit into pita with tomato and onion, then drenched in a sweet, garlicky white sauce. This Canadian adaptation of gyro became Halifax's official food.",
      answer: "Halifax donair",
      wrong: ["Montreal smoked meat", "Alberta beef dip", "Newfoundland cold plate"],
      explanation: "The Halifax donair is a Canadian variation on döner or gyro, distinguished by its spiced beef and sweet evaporated-milk sauce.",
      sources: [wiki("Donair")],
    },
    teammates: {
      dishes: ["Halifax donair sauce", "Key lime pie"],
      answer: "Sweetened condensed milk",
      wrong: ["Cultured buttermilk", "Half-and-half", "Crème fraîche"],
      explanation: "Sweetened condensed milk is used in one common Halifax donair sauce and is the sweet dairy base that thickens a Key lime pie filling.",
      sources: [wiki("Donair"), wiki("Key_lime_pie"), wiki("Condensed_milk")],
    },
    replay: {
      clue: "Pâté chinois",
      answer: "Chinese pie",
      wrong: ["Shepherd's loaf", "Railway casserole", "Minced-meat tart"],
      explanation: "Pâté chinois literally means 'Chinese pie,' the Quebec name for a layered casserole of ground beef, corn and mashed potatoes.",
      sources: [wiki("Pâté_chinois")],
    },
    timeline: {
      events: [
        ["John J. McLaughlin creates Canada Dry Pale Ginger Ale", 1904],
        ["Coffee Crisp is introduced under its present name", 1938],
        ["The first Tim Hortons opens in Hamilton", 1964],
        ["Loblaw launches the President's Choice brand", 1984],
      ],
      sources: [wiki("Canada_Dry"), wiki("Coffee_Crisp"), wiki("Tim_Hortons"), wiki("President's_Choice")],
    },
    overtime: {
      prompt: "Halifax's donair descends most directly from which Turkish spit-roasted dish?",
      answer: "Döner kebab",
      wrong: ["İskender köfte", "Adana kebab", "Testi kebab"],
      explanation: "Döner kebab supplied the vertical-spit model that Peter Gamoulakos adapted in Halifax with beef and a sweet sauce.",
      sources: [wiki("Donair"), wiki("Doner_kebab")],
    },
  }),

  puzzle(125, {
    scout: {
      clue: "An Acadian casserole of grated potatoes whose liquid is squeezed out and replaced with hot broth, layered with chicken or pork, then baked until crisp on top and gelatinous within.",
      answer: "Rappie pie",
      wrong: ["Tourtière", "Pâté chinois", "Fish and brewis"],
      explanation: "Rappie pie, or râpure, is an Acadian dish of dehydrated grated potato reconstituted with broth and baked with meat.",
      sources: [wiki("Rappie_pie")],
    },
    teammates: {
      dishes: ["Rappie pie", "Boston baked beans"],
      answer: "Salt pork",
      wrong: ["Pancetta", "Prosciutto", "Pork tenderloin"],
      explanation: "Salt pork is a traditional meat or seasoning in rappie pie and supplies fat and savoriness to Boston baked beans.",
      sources: [wiki("Rappie_pie"), wiki("Boston_baked_beans"), wiki("Salt_pork")],
    },
    replay: {
      clue: "Pouding chômeur",
      answer: "Unemployed person's pudding",
      wrong: ["Poor man's cake", "Worker's custard", "Jobless baker's pie"],
      explanation: "Pouding chômeur means 'unemployed person's pudding,' a Quebec cake baked under maple or brown-sugar sauce and associated with the Great Depression.",
      sources: [wiki("Pouding_chômeur")],
    },
    timeline: {
      events: [
        ["Laura Secord Chocolates is founded in Toronto", 1913],
        ["Fairmount Bagel opens in Montreal", 1919],
        ["The first St-Hubert rotisserie opens in Montreal", 1951],
        ["The first BeaverTails stand opens in Ottawa", 1978],
      ],
      sources: [wiki("Laura_Secord_Chocolates"), wiki("Fairmount_Bagel"), wiki("St-Hubert"), wiki("BeaverTails")],
    },
    overtime: {
      prompt: "Ployes, the thin buckwheat pancakes of Acadian communities, are especially associated with which Canadian province?",
      answer: "New Brunswick",
      wrong: ["Manitoba", "Alberta", "British Columbia"],
      explanation: "Ployes are strongly associated with the Acadian population of New Brunswick and neighboring northern Maine.",
      sources: [wiki("Ploye"), wiki("Acadian_cuisine")],
    },
  }),

  puzzle(126, {
    scout: {
      clue: "Two fried bara flatbreads sandwich curried chickpeas, then get topped with tamarind, pepper sauce and kuchela. The name is plural even when ordering one of Trinidad's favorite breakfasts.",
      answer: "Doubles",
      wrong: ["Bake and shark", "Pholourie", "Aloo pie"],
      explanation: "Doubles is Trinidadian street food made from two bara surrounding curried channa and finished with chutneys and pepper sauce.",
      sources: [wiki("Doubles_(food)")],
    },
    teammates: {
      dishes: ["Doubles", "Pholourie"],
      answer: "Tamarind chutney",
      wrong: ["Mango pickle", "Coconut sambal", "Peanut sauce"],
      explanation: "Tamarind chutney is a customary sweet-sour condiment for both Trinidadian doubles and fried pholourie.",
      sources: [wiki("Doubles_(food)"), wiki("Pholourie"), wiki("Tamarind")],
    },
    replay: {
      clue: "Pain au coco",
      answer: "Coconut bread",
      wrong: ["Cocoa loaf", "Sweet bun", "Island toast"],
      explanation: "Pain au coco means 'coconut bread,' a name used for coconut-enriched breads in French-speaking Caribbean cooking.",
      sources: [wiki("Coconut_bread")],
    },
    timeline: {
      events: [
        ["Johann Siegert formulates Angostura bitters", 1824],
        ["The Caroni sugar estate establishes its rum distillery", 1918],
        ["Carib Brewery begins production in Trinidad", 1950],
        ["Royal Castle opens its first restaurant in Trinidad", 1968],
      ],
      sources: [wiki("Angostura_bitters"), wiki("Caroni_(rum)"), wiki("Carib_Brewery"), wiki("Royal_Castle_(restaurant)")],
    },
    overtime: {
      prompt: "Callaloo in Trinidad and Tobago is traditionally thickened and flavored with the mucilaginous pods of which plant?",
      answer: "Ochro",
      wrong: ["Christophene", "Cassava", "Breadfruit"],
      explanation: "Ochro is the Trinidad and Tobago name for okra, whose pods help give callaloo its characteristic body.",
      sources: [wiki("Callaloo"), wiki("Okra")],
    },
  }),

  puzzle(127, {
    scout: {
      clue: "Jamaica's national dish: creamy yellow fruit sautéed with flaked salted cod, onion, tomato, Scotch bonnet and thyme, usually served at breakfast.",
      answer: "Ackee and saltfish",
      wrong: ["Run down", "Escovitch fish", "Brown stew fish"],
      explanation: "Ackee and saltfish combines cooked ackee with salted cod and aromatics and is widely recognized as Jamaica's national dish.",
      sources: [wiki("Ackee_and_saltfish")],
    },
    teammates: {
      dishes: ["Ackee and saltfish", "Jerk pork"],
      answer: "Scotch bonnet peppers",
      wrong: ["Poblano peppers", "Aleppo peppers", "Shishito peppers"],
      explanation: "Scotch bonnet peppers provide fruity heat in Jamaican ackee and saltfish and are a defining ingredient in jerk seasoning.",
      sources: [wiki("Ackee_and_saltfish"), wiki("Jerk_(cooking)"), wiki("Scotch_bonnet")],
    },
    replay: {
      clue: "Poisson escovitch",
      answer: "Pickled fish",
      wrong: ["Smoked fish", "Steamed fish", "Stuffed fish"],
      explanation: "Poisson escovitch is 'pickled fish': fried fish covered with a sharp vinegar dressing and vegetables, the French wording for Jamaica's escovitch style.",
      sources: [wiki("Escabeche"), wiki("Jamaican_cuisine")],
    },
    timeline: {
      events: [
        ["GraceKennedy is founded in Kingston", 1922],
        ["Red Stripe beer is first brewed", 1928],
        ["Tia Maria coffee liqueur begins commercial production", 1947],
        ["Jamaica establishes the Coffee Industry Board", 1950],
      ],
      sources: [wiki("GraceKennedy"), wiki("Red_Stripe"), wiki("Tia_Maria"), wiki("Jamaican_Blue_Mountain_Coffee")],
    },
    overtime: {
      prompt: "Unripe ackee can be dangerous because it contains which toxin?",
      answer: "Hypoglycin",
      wrong: ["Solanine", "Tetrodotoxin", "Ricin"],
      explanation: "Unripe ackee contains hypoglycin, especially hypoglycin A, which can cause severe hypoglycemia and Jamaican vomiting sickness.",
      sources: [wiki("Ackee"), wiki("Hypoglycin")],
    },
  }),

  puzzle(128, {
    scout: {
      clue: "Grenada's one-pot national dish layers breadfruit, salted meat, callaloo and dumplings in coconut milk; it cooks down until the coconut oil is released, giving the dish its name.",
      answer: "Oil down",
      wrong: ["Pepperpot", "Metemgee", "Cou-cou"],
      explanation: "Oil down is Grenada's national dish, a coconut-milk stew whose name refers to the oil released as the liquid reduces.",
      sources: [wiki("Oil_down")],
    },
    teammates: {
      dishes: ["Trinidadian callaloo", "Saheena"],
      answer: "Taro leaves",
      wrong: ["Mustard greens", "Collard greens", "Grape leaves"],
      explanation: "Taro leaves, called dasheen bush in the Caribbean, form the green base of Trinidadian callaloo and are rolled or chopped into saheena fritters.",
      sources: [wiki("Callaloo"), wiki("Saheena"), wiki("Taro")],
    },
    replay: {
      clue: "Féroce d'avocat",
      answer: "Fierce avocado",
      wrong: ["Fiery guacamole", "Savage cod", "Hot avocado salad"],
      explanation: "Féroce d'avocat literally means 'fierce avocado,' a Martinican mixture of avocado, salt cod and cassava flour sharpened with chile.",
      sources: [wiki("Féroce_d'avocat")],
    },
    timeline: {
      events: [
        ["Gosling Brothers registers the Black Seal rum trademark", 1914],
        ["Mount Gay introduces Eclipse rum", 1919],
        ["Banks beer is first brewed in Barbados", 1961],
        ["The first St. Lucia Food and Rum Festival is held", 2006],
      ],
      sources: [wiki("Gosling_Brothers"), wiki("Mount_Gay_Rum"), wiki("Banks_(Barbados)_Breweries"), wiki("Saint_Lucia")],
    },
    overtime: {
      prompt: "Grenada is nicknamed the Spice Isle chiefly for its production of which aromatic seed?",
      answer: "Nutmeg seed",
      wrong: ["Cumin seed", "Caraway seed", "Fennel seed"],
      explanation: "Grenada is called the Spice Isle for nutmeg seed and mace production; both spices come from the fruit of the nutmeg tree.",
      sources: [wiki("Grenada"), wiki("Nutmeg")],
    },
  }),

  puzzle(129, {
    scout: {
      clue: "Raw queen conch chopped with tomato, onion and bell pepper and cured in citrus juice, often with fiery goat pepper. Vendors make this Bahamian specialty to order.",
      answer: "Conch salad",
      wrong: ["Conch chowder", "Cracked conch", "Conch fritters"],
      explanation: "Bahamian conch salad is uncooked chopped conch and vegetables marinated in citrus juice, unlike fried cracked conch or fritters.",
      sources: [wiki("Conch_salad"), wiki("Bahamian_cuisine")],
    },
    teammates: {
      dishes: ["Bahamian conch salad", "Cuban mojo criollo"],
      answer: "Sour orange",
      wrong: ["Meyer lemon", "Grapefruit", "Tangerine"],
      explanation: "Sour orange supplies characteristic acidity to Bahamian conch salad and to Cuban mojo criollo, often alongside garlic and oregano.",
      sources: [wiki("Conch_salad"), wiki("Mojo_(sauce)"), wiki("Bitter_orange")],
    },
    replay: {
      clue: "Moros y Cristianos",
      answer: "Moors and Christians",
      wrong: ["Rice and beans", "Black and white", "Friends and rivals"],
      explanation: "Moros y Cristianos means 'Moors and Christians,' a Cuban name linking black beans and white rice to medieval Spanish history.",
      sources: [wiki("Moros_y_Cristianos_(dish)")],
    },
    timeline: {
      events: [
        ["The Floridita opens under the name Piña de Plata", 1817],
        ["Don Facundo Bacardí Massó establishes Bacardi in Santiago de Cuba", 1862],
        ["The Piña de Plata bar takes the name El Floridita", 1914],
        ["The Versailles restaurant opens in Miami", 1971],
      ],
      sources: [wiki("Floridita"), wiki("Bacardi"), wiki("Floridita"), wiki("Versailles_(restaurant)")],
    },
    overtime: {
      prompt: "The Bahamian fish commonly called dolphin is actually which species, unrelated to the marine mammal?",
      answer: "Mahi-mahi",
      wrong: ["Wahoo", "Grouper", "Bonefish"],
      explanation: "The fish sold as dolphinfish or dolphin in the Bahamas is mahi-mahi, Coryphaena hippurus, not a cetacean.",
      sources: [wiki("Mahi-mahi"), wiki("Bahamian_cuisine")],
    },
  }),

  puzzle(130, {
    scout: {
      clue: "Chunks of pork slowly simmered in a deep red sauce of dried New Mexico chile and garlic until tender. Despite the similar name, it is not the vinegary Filipino braise.",
      answer: "Carne adovada",
      wrong: ["Chile colorado", "Carne guisada", "Pork chile verde"],
      explanation: "Carne adovada is a New Mexican pork stew or braise in red chile sauce; its spelling and preparation distinguish it from Filipino adobo.",
      sources: [wiki("Carne_adovada")],
    },
    teammates: {
      dishes: ["Green chile stew", "New Mexico chile relleno"],
      answer: "New Mexico chile",
      wrong: ["Cubanelle pepper", "Banana pepper", "Fresno chile"],
      explanation: "New Mexico chile cultivars, harvested green, flavor green chile stew and are roasted and stuffed for New Mexican chiles rellenos.",
      sources: [wiki("New_Mexico_chile"), wiki("Chile_relleno")],
    },
    replay: {
      clue: "Sopaipilla",
      answer: "Bread soaked in oil",
      wrong: ["Little soup", "Sweet pillow", "Fried cloud"],
      explanation: "Sopaipilla derives from a Mozarabic term for 'bread soaked in oil'; in New Mexico it is a puffed square of fried dough.",
      sources: [wiki("Sopaipilla")],
    },
    timeline: {
      events: [
        ["New Mexico College of Agriculture and Mechanic Arts is founded", 1888],
        ["Fabián García graduates from the college", 1894],
        ["Fabián García releases New Mexico No. 9 chile", 1921],
        ["New Mexico names chile and pinto beans its state vegetables", 1965],
      ],
      sources: [wiki("New_Mexico_State_University"), wiki("Fabián_García"), wiki("New_Mexico_chile"), wiki("List_of_New_Mexico_state_symbols")],
    },
    overtime: {
      prompt: "New Mexico's official state question, 'Red or green?', asks diners to choose the color of which sauce?",
      answer: "Chile sauce",
      wrong: ["Mole sauce", "Enchilada cheese", "Salsa cruda"],
      explanation: "The official question asks whether a diner wants red or green chile sauce; requesting both is known as ordering 'Christmas.'",
      sources: [wiki("New_Mexico_chile"), wiki("Cuisine_of_New_Mexico")],
    },
  }),
];
