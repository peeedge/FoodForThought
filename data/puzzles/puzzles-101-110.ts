import { puzzle, wiki } from "./builders";

export const PUZZLES_101_110 = [
  puzzle(101, {
    scout: {
      clue: "Senegal's one-pot meal of seasoned fish, broken rice, tomato and vegetables, traditionally cooked so a crisp layer forms on the bottom. Its Wolof name means 'rice and fish.'",
      answer: "Thieboudienne",
      wrong: ["Yassa", "Mafé", "Thiéré"],
      explanation: "Thieboudienne is Senegalese fish and rice cooked with tomato and vegetables. Yassa centers on an onion-and-citrus sauce, mafé is a groundnut stew, and thiéré is millet couscous.",
      sources: [wiki("Thieboudienne")],
    },
    teammates: {
      dishes: ["Egusi soup", "Kontomire stew"],
      answer: "Smoked fish",
      wrong: ["Salt beef", "Dried apricots", "Fresh cheese"],
      explanation: "Smoked fish is a customary savory addition to both West African egusi soup and Ghanaian kontomire stew, alongside their respective melon-seed and cocoyam-leaf bases.",
      sources: [wiki("Egusi_soup"), wiki("Kontomire_stew")],
    },
    replay: {
      clue: "Poulet bicyclette",
      answer: "Bicycle chicken",
      wrong: ["Roaming rooster", "Market chicken", "Grilled hen"],
      explanation: "Poulet bicyclette literally means 'bicycle chicken,' a West African name for a lean, free-ranging local chicken hardy enough to evoke a bicycle.",
      sources: [wiki("Poulet_bicyclette")],
    },
    timeline: {
      events: [
        ["Cadbury is founded in Birmingham", 1824],
        ["Fry's produces a moldable chocolate bar", 1847],
        ["Daniel Peter develops milk chocolate", 1875],
        ["The Ghana Cocoa Board is established", 1947],
      ],
      sources: [wiki("Cadbury"), wiki("J._S._Fry_&_Sons"), wiki("Daniel_Peter"), wiki("Ghana_Cocoa_Board")],
    },
    overtime: {
      prompt: "Aframomum melegueta, a West African spice in the ginger family, is sold under which evocative name?",
      answer: "Grains of paradise",
      wrong: ["Cubeb pepper", "Alligator juniper", "Guinea cloves"],
      explanation: "Grains of paradise are the peppery, citrus-scented seeds of Aframomum melegueta, native to West Africa.",
      sources: [wiki("Aframomum_melegueta")],
    },
  }),

  puzzle(102, {
    scout: {
      clue: "A hollowed loaf filled with curry, created by Durban's Indian community and sold in quarter-, half- or full-loaf sizes. Despite its name, no rabbit is involved.",
      answer: "Bunny chow",
      wrong: ["Gatsby", "Kota", "Vetkoek"],
      explanation: "Bunny chow is Durban curry served inside a hollow loaf. A Gatsby is a Cape Town submarine sandwich, kota is a filled quarter-loaf associated with South African townships, and vetkoek is fried dough.",
      sources: [wiki("Bunny_chow")],
    },
    teammates: {
      dishes: ["Doro wat", "Misir wat"],
      answer: "Berbere",
      wrong: ["Dukkah", "Za'atar", "Baharat"],
      explanation: "Berbere supplies the characteristic red heat in both Ethiopian doro wat, a chicken stew, and misir wat, a red-lentil stew.",
      sources: [wiki("Berbere"), wiki("Wat_(food)")],
    },
    replay: {
      clue: "Riz gras",
      answer: "Fat rice",
      wrong: ["Red rice", "Festival rice", "Rich grain"],
      explanation: "Riz gras literally means 'fat rice.' Across francophone West Africa, the name denotes rice cooked in a seasoned tomato sauce, often with meat and vegetables.",
      sources: [wiki("Riz_gras")],
    },
    timeline: {
      events: [
        ["Angelo Moriondo patents an early espresso machine", 1884],
        ["Luigi Bezzera patents espresso-machine improvements", 1901],
        ["Achille Gaggia patents a lever espresso machine", 1938],
        ["The first Starbucks store opens in Seattle", 1971],
      ],
      sources: [wiki("Espresso_machine"), wiki("Luigi_Bezzera"), wiki("Achille_Gaggia"), wiki("Starbucks")],
    },
    overtime: {
      prompt: "What is the round-bellied clay pot used to brew coffee in the Ethiopian coffee ceremony?",
      answer: "Jebena",
      wrong: ["Tagine", "Kanoun", "Makiyato"],
      explanation: "A jebena is the long-necked clay coffee pot central to the Ethiopian and Eritrean coffee ceremony.",
      sources: [wiki("Jebena")],
    },
  }),

  puzzle(103, {
    scout: {
      clue: "Cameroon's stew of bitter leaves and ground peanuts, commonly enriched with shrimp, fish or beef. It is especially associated with the Duala people of the Littoral Region.",
      answer: "Ndolé",
      wrong: ["Eru", "Achu", "Koki"],
      explanation: "Ndolé combines washed bitter leaves with ground peanuts and often seafood or meat. Eru is a leaf stew thickened with waterleaf, achu pairs pounded cocoyam with yellow soup, and koki is steamed cowpea paste.",
      sources: [wiki("Ndolé")],
    },
    teammates: {
      dishes: ["Kelewele", "Alloco"],
      answer: "Ripe plantains",
      wrong: ["Green papayas", "Sweet potatoes", "Breadfruit"],
      explanation: "Ripe plantains are cut and fried for both Ghanaian kelewele, which is aggressively spiced, and Ivorian alloco, commonly served with chili and onions.",
      sources: [wiki("Kelewele"), wiki("Alloco")],
    },
    replay: {
      clue: "Feuilles de manioc",
      answer: "Cassava leaves",
      wrong: ["Banana leaves", "Sweet-potato greens", "Bitter herbs"],
      explanation: "Feuilles de manioc means 'cassava leaves.' Pounded cassava leaves form the base of dishes such as saka-saka, pondu and matapa.",
      sources: [wiki("Cassava")],
    },
    timeline: {
      events: [
        ["The first mechanical refrigerator is demonstrated", 1834],
        ["Carl von Linde patents an efficient refrigeration process", 1876],
        ["Clarence Birdseye founds Birdseye Seafood", 1922],
        ["The first microwave meals reach the US market", 1955],
      ],
      sources: [wiki("Refrigerator"), wiki("Carl_von_Linde"), wiki("Clarence_Birdseye"), wiki("Microwave_oven")],
    },
    overtime: {
      prompt: "South Africa's rooibos tea is native to which mountainous area of the Western Cape?",
      answer: "Cederberg",
      wrong: ["Drakensberg", "Karoo", "Waterberg"],
      explanation: "Rooibos grows naturally in the Cederberg, a mountainous region north of Cape Town with acidic, sandy soils.",
      sources: [wiki("Rooibos"), wiki("Cederberg")],
    },
  }),

  puzzle(104, {
    scout: {
      clue: "Ghanaian rice and black-eyed peas cooked with sorghum-leaf sheaths that stain the grains reddish brown, then sold with stew, gari, spaghetti and shito.",
      answer: "Waakye",
      wrong: ["Kenkey", "Omo tuo", "Tuo zaafi"],
      explanation: "Waakye is Ghanaian rice and beans colored by dried sorghum leaves. Kenkey is fermented maize dough, omo tuo is a rice ball, and tuo zaafi is a soft maize staple.",
      sources: [wiki("Waakye")],
    },
    teammates: {
      dishes: ["Eru", "Afang soup"],
      answer: "Waterleaf",
      wrong: ["Bitter leaf", "Baobab leaves", "Pumpkin leaves"],
      explanation: "Waterleaf supplies moisture and tenderness in both Cameroonian eru and the closely related Nigerian afang soup, paired with shredded leaves of Gnetum africanum.",
      sources: [wiki("Eru_(dish)"), wiki("Afang_soup"), wiki("Talinum_fruticosum")],
    },
    replay: {
      clue: "Poisson braisé",
      answer: "Braised fish",
      wrong: ["Smoked fish", "Salted fish", "Stuffed fish"],
      explanation: "Poisson braisé literally means 'braised fish,' though on many francophone African menus it refers to whole fish marinated and grilled over charcoal.",
      sources: [wiki("Braising"), wiki("Grilling")],
    },
    timeline: {
      events: [
        ["Louis Pasteur demonstrates heat treatment of wine", 1864],
        ["John Tyndall develops intermittent sterilization", 1877],
        ["The flash-pasteurization process is patented", 1899],
        ["Ultra-high-temperature milk processing is introduced", 1960],
      ],
      sources: [wiki("Pasteurization"), wiki("John_Tyndall"), wiki("Flash_pasteurization"), wiki("Ultra-high-temperature_processing")],
    },
    overtime: {
      prompt: "Ugali, nshima, sadza and pap are most commonly made from flour ground from which crop?",
      answer: "Maize",
      wrong: ["Barley", "Rye", "Buckwheat"],
      explanation: "Maize meal is cooked with water into the stiff porridges known regionally as ugali, nshima, sadza and pap.",
      sources: [wiki("Ugali")],
    },
  }),

  puzzle(105, {
    scout: {
      clue: "Tiny freshwater fish from Lake Tanganyika, sun-dried and then fried with tomatoes and onions or simmered in sauce. Their name is widely used in Zambia for a similar dried-fish staple.",
      answer: "Kapenta",
      wrong: ["Biltong", "Boerewors", "Bokkoms"],
      explanation: "Kapenta are small clupeid fish from Lake Tanganyika, preserved by sun-drying. Biltong is dried meat, boerewors is sausage, and bokkoms are salted, wind-dried mullet from South Africa.",
      sources: [wiki("Kapenta")],
    },
    teammates: {
      dishes: ["Akara", "Moi moi"],
      answer: "Cowpeas",
      wrong: ["Pigeon peas", "Mung beans", "Lupini beans"],
      explanation: "Cowpeas, usually black-eyed peas, are ground into the batter for fried akara and the seasoned paste steamed as moi moi.",
      sources: [wiki("Akara"), wiki("Moin_moin"), wiki("Cowpea")],
    },
    replay: {
      clue: "Banane plantain",
      answer: "Plantain banana",
      wrong: ["Cooking fig", "Green date", "Starch pear"],
      explanation: "Banane plantain literally means 'plantain banana,' the starchier cooking banana fried, boiled or pounded across much of Africa.",
      sources: [wiki("Cooking_banana")],
    },
    timeline: {
      events: [
        ["The first edition of The Virginia House-Wife appears", 1824],
        ["Malinda Russell publishes A Domestic Cook Book", 1866],
        ["The Boston Cooking-School Cook Book is published", 1896],
        ["Larousse Gastronomique is first published", 1938],
      ],
      sources: [wiki("The_Virginia_House-Wife"), wiki("Malinda_Russell"), wiki("The_Boston_Cooking-School_Cook_Book"), wiki("Larousse_Gastronomique")],
    },
    overtime: {
      prompt: "The Moroccan spice blend ras el hanout has a name that literally means what?",
      answer: "Head of the shop",
      wrong: ["Heat of the market", "Sultan's pantry", "Scent of the souk"],
      explanation: "Ras el hanout means 'head of the shop,' implying a spice seller's finest or top-shelf blend.",
      sources: [wiki("Ras_el_hanout")],
    },
  }),

  puzzle(106, {
    scout: {
      clue: "Rwandan and Burundian stew of finely pounded cassava leaves, often cooked with eggplant, spinach, leeks and peanut paste until thick and green.",
      answer: "Isombe",
      wrong: ["Ibihaza", "Agatogo", "Sombe"],
      explanation: "Isombe is a Great Lakes cassava-leaf stew, commonly enriched with peanut paste. Ibihaza combines pumpkin and beans, while agatogo is a plantain-based stew; sombe is a related regional name for cassava leaves.",
      sources: [wiki("Isombe")],
    },
    teammates: {
      dishes: ["Kisra", "Tô"],
      answer: "Sorghum flour",
      wrong: ["Chestnut flour", "Potato starch", "Almond meal"],
      explanation: "Sorghum flour is fermented into the thin Sudanese flatbread kisra and cooked into tô, a firm porridge eaten across the western Sahel.",
      sources: [wiki("Kisra"), wiki("Tô")],
    },
    replay: {
      clue: "Poulet directeur général",
      answer: "Director-general chicken",
      wrong: ["Chairman's roast", "Minister's chicken", "Executive stew"],
      explanation: "Poulet directeur général means 'director-general chicken,' a Cameroonian dish of chicken, plantains and vegetables whose name signals prestige.",
      sources: [wiki("Poulet_DG")],
    },
    timeline: {
      events: [
        ["The first roller mills are developed in Hungary", 1834],
        ["Quaker Oats is registered as a trademark", 1877],
        ["The Kellogg brothers develop flaked cereal", 1894],
        ["Cheerios launches as CheeriOats", 1941],
      ],
      sources: [wiki("Roller_mill"), wiki("Quaker_Oats_Company"), wiki("Corn_flakes"), wiki("Cheerios")],
    },
    overtime: {
      prompt: "Which tiny Ethiopian grain supplies the flour traditionally fermented for injera?",
      answer: "Teff",
      wrong: ["Fonio", "Freekeh", "Amaranth"],
      explanation: "Teff is the minute cereal grain traditionally fermented into the batter for Ethiopian and Eritrean injera.",
      sources: [wiki("Teff"), wiki("Injera")],
    },
  }),

  puzzle(107, {
    scout: {
      clue: "Cape Verde's slow-simmered national stew of hominy, beans, cassava, sweet potato and meat or fish. The richest celebration version is called rica.",
      answer: "Cachupa",
      wrong: ["Caldo verde", "Canja", "Muamba"],
      explanation: "Cachupa is Cape Verde's hominy-and-bean stew; cachupa rica contains generous meat and other additions. Caldo verde and canja are Portuguese soups, while muamba is an Angolan palm-oil stew.",
      sources: [wiki("Cachupa")],
    },
    teammates: {
      dishes: ["Matoke", "Ndizi na nyama"],
      answer: "Green bananas",
      wrong: ["Green mangoes", "Unripe breadfruit", "Young jackfruit"],
      explanation: "Green bananas are steamed and mashed for matoke and simmered with meat in the East African stew ndizi na nyama.",
      sources: [wiki("Matoke"), wiki("Cooking_banana")],
    },
    replay: {
      clue: "Pain de singe",
      answer: "Monkey bread",
      wrong: ["Jungle loaf", "Ape cake", "Forest roll"],
      explanation: "Pain de singe means 'monkey bread' and, in francophone Africa, names the dry, tangy pulp of the baobab fruit rather than the American pull-apart pastry.",
      sources: [wiki("Adansonia_digitata")],
    },
    timeline: {
      events: [
        ["Justus von Liebig describes a meat-extract process", 1847],
        ["Julius Maggi introduces powdered soup", 1886],
        ["The Oxo trademark is registered", 1899],
        ["Bouillon brand Royco is introduced", 1957],
      ],
      sources: [wiki("Meat_extract"), wiki("Julius_Maggi"), wiki("Oxo_(food)"), wiki("Royco")],
    },
    overtime: {
      prompt: "Scotch bonnet peppers, widely used in West African and Caribbean cooking, belong to which cultivated chili species?",
      answer: "Capsicum chinense",
      wrong: ["Capsicum annuum", "Capsicum frutescens", "Capsicum pubescens"],
      explanation: "Capsicum chinense is the species that includes Scotch bonnets and habaneros, despite its misleading geographic name.",
      sources: [wiki("Capsicum_chinense"), wiki("Scotch_bonnet")],
    },
  }),

  puzzle(108, {
    scout: {
      clue: "South African relish of onions, tomatoes, peppers, carrots and often beans, served cold or hot beside pap and grilled meat at a braai. Its name is commonly linked to a Tsotsitaal word meaning 'all together.'",
      answer: "Chakalaka",
      wrong: ["Atchar", "Smoor", "Sheba"],
      explanation: "Chakalaka is a spicy South African vegetable relish served with pap, bread or braai meat. Atchar is pickle, smoor is a cooked tomato-onion mixture, and sheba is a tomato-and-onion relish without chakalaka's broader vegetable mix.",
      sources: [wiki("Chakalaka")],
    },
    teammates: {
      dishes: ["Moambe chicken", "Banga soup"],
      answer: "Palm-fruit concentrate",
      wrong: ["Tomato paste", "Tamarind pulp", "Ground sesame"],
      explanation: "Palm-fruit concentrate supplies the rich orange sauce in Central African moambe chicken and the base of Nigerian banga soup.",
      sources: [wiki("Moambe_chicken"), wiki("Banga_soup")],
    },
    replay: {
      clue: "Brochettes",
      answer: "Skewers",
      wrong: ["Cutlets", "Ribs", "Fritters"],
      explanation: "Brochettes means 'skewers.' Across Rwanda and other francophone regions, the word commonly denotes grilled skewers of goat, beef, fish or offal.",
      sources: [wiki("Brochette")],
    },
    timeline: {
      events: [
        ["The first successful tin-canning factory opens in England", 1812],
        ["The first US patent for a tin can is issued", 1825],
        ["The double-seam can is patented", 1897],
        ["The pull-tab beverage can is introduced", 1962],
      ],
      sources: [wiki("Canning"), wiki("Tin_can"), wiki("Double_seam"), wiki("Pull-tab")],
    },
    overtime: {
      prompt: "Palm wine is produced by collecting and fermenting which liquid tapped from a palm?",
      answer: "Sap",
      wrong: ["Fruit oil", "Coconut water", "Root juice"],
      explanation: "Palm wine is made from sap tapped from the trunk or flower stalk of palms and allowed to ferment naturally.",
      sources: [wiki("Palm_wine")],
    },
  }),

  puzzle(109, {
    scout: {
      clue: "A Zanzibar street snack that folds minced meat, onion, peppers and egg inside a thin disk of dough, then fries the sealed parcel on a hot griddle. The name is misleading: it is not an Italian pie.",
      answer: "Zanzibar pizza",
      wrong: ["Murtabak", "Chapati", "Mandazi"],
      explanation: "Zanzibar pizza is a stuffed, griddle-fried dough parcel sold at night markets. Murtabak is a related stuffed pancake, chapati is an unleavened flatbread, and mandazi is a sweet fried bread.",
      sources: [wiki("Zanzibar_pizza")],
    },
    teammates: {
      dishes: ["Mchuzi wa samaki", "Wali wa nazi"],
      answer: "Coconut milk",
      wrong: ["Evaporated milk", "Goat milk", "Fermented cream"],
      explanation: "Coconut milk enriches Swahili fish curry, mchuzi wa samaki, and cooks the grains in wali wa nazi, or coconut rice.",
      sources: [wiki("Coconut_milk"), wiki("Swahili_cuisine")],
    },
    replay: {
      clue: "Beignets de haricots",
      answer: "Bean fritters",
      wrong: ["Bean dumplings", "Lentil cakes", "Pea pastries"],
      explanation: "Beignets de haricots means 'bean fritters,' a French description for West and Central African fried cowpea cakes such as akara.",
      sources: [wiki("Akara")],
    },
    timeline: {
      events: [
        ["John Walker sells his first friction matches", 1827],
        ["The safety match is invented in Sweden", 1844],
        ["The charcoal briquette is patented", 1897],
        ["George Stephen invents the Weber kettle grill", 1952],
      ],
      sources: [wiki("John_Walker_(inventor)"), wiki("Safety_match"), wiki("Charcoal_briquette"), wiki("Weber_Inc.")],
    },
    overtime: {
      prompt: "In what year did UNESCO add the knowledge and practices of couscous to its Intangible Cultural Heritage list?",
      answer: "2020",
      wrong: ["2008", "2014", "2017"],
      explanation: "In 2020, UNESCO inscribed couscous traditions in a joint nomination by Algeria, Mauritania, Morocco and Tunisia.",
      sources: [wiki("Couscous")],
    },
  }),

  puzzle(110, {
    scout: {
      clue: "Cameroon's almost black stew of fish or meat colored and scented with charred mbongo spice, whose smoky bitterness is balanced by tomato, onion and crayfish.",
      answer: "Mbongo tchobi",
      wrong: ["Pepper soup", "Ogbono soup", "Afang soup"],
      explanation: "Mbongo tchobi is a dark, aromatic Cameroonian stew seasoned with roasted mbongo spice. Pepper soup is a thin spiced broth, ogbono is thickened with bush-mango seeds, and afang is a Nigerian leaf soup.",
      sources: [wiki("Cameroonian_cuisine")],
    },
    teammates: {
      dishes: ["Dibibi", "Koko with koose"],
      answer: "Millet porridge",
      wrong: ["Rice noodles", "Cassava dumplings", "Barley bread"],
      explanation: "Millet porridge is central to both: dibibi is a fermented millet porridge in parts of West Africa, while Hausa koko is a spiced millet porridge often served with koose fritters.",
      sources: [wiki("Millet"), wiki("Hausa_cuisine")],
    },
    replay: {
      clue: "Viande de brousse",
      answer: "Bush meat",
      wrong: ["Country beef", "Forest roast", "Wild stew"],
      explanation: "Viande de brousse literally means 'bush meat,' meat from wild terrestrial animals hunted for food.",
      sources: [wiki("Bushmeat")],
    },
    timeline: {
      events: [
        ["The first modern food cooperative opens in Rochdale", 1844],
        ["The International Cooperative Alliance is founded", 1895],
        ["Fairtrade International's precursor is established", 1997],
        ["The African Continental Free Trade Area takes effect", 2019],
      ],
      sources: [wiki("Rochdale_Society_of_Equitable_Pioneers"), wiki("International_Cooperative_Alliance"), wiki("Fairtrade_International"), wiki("African_Continental_Free_Trade_Area")],
    },
    overtime: {
      prompt: "The coco de mer palm, which produces the world's largest seed, is native to which Indian Ocean country?",
      answer: "Seychelles",
      wrong: ["Mauritius", "Comoros", "Maldives"],
      explanation: "Seychelles is the native home of the coco de mer, found naturally on the islands of Praslin and Curieuse.",
      sources: [wiki("Coco_de_mer"), wiki("Seychelles")],
    },
  }),
];
