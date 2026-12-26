import { puzzle, wiki } from "./builders";

export const PUZZLES_061_070 = [
  puzzle(61, {
    scout: {
      clue: "Marinated meat stacked on a vertical rotisserie, shaved off as the outside crisps, and wrapped in flatbread with garlic sauce and pickles. A Levantine cousin of the Ottoman döner.",
      answer: "Shawarma",
      wrong: ["Gyros", "Souvlaki", "Kebab koobideh"],
      explanation: "Shawarma is the Levantine vertical-spit meat, a relative of Turkish döner. Gyros is the Greek version, souvlaki is grilled on skewers, and koobideh is a Persian minced-meat kebab.",
      sources: [wiki("Shawarma")],
    },
    teammates: {
      dishes: ["Gumbo", "Bhindi masala"],
      answer: "Okra",
      wrong: ["Eggplant", "Green beans", "Zucchini"],
      explanation: "Okra is in both: its mucilage helps thicken Louisiana gumbo, whose name may come from a Bantu word for okra, and bhindi masala is okra stir-fried with onion and spices.",
      sources: [wiki("Okra"), wiki("Gumbo")],
    },
    replay: {
      clue: "À la nage",
      answer: "Swimming",
      wrong: ["Wave style", "From the sea", "Lightly salted"],
      explanation: "À la nage means 'swimming': shellfish or fish served in the aromatic court-bouillon they were poached in.",
      sources: [wiki("Court-bouillon")],
    },
    timeline: {
      events: [
        ["Joseph Lodge founds his cast-iron foundry in Tennessee", 1896],
        ["Corning introduces Pyrex glass bakeware", 1915],
        ["Le Creuset is founded in Fresnoy-le-Grand", 1925],
        ["Tefal sells the first nonstick Teflon pans", 1956],
      ],
      sources: [wiki("Lodge_Manufacturing_Company"), wiki("Pyrex"), wiki("Le_Creuset"), wiki("Tefal")],
    },
    overtime: {
      prompt: "Coffea arabica, the source of most of the world's coffee, originated in which country?",
      answer: "Ethiopia",
      wrong: ["Yemen", "Brazil", "Colombia"],
      explanation: "Arabica coffee is native to the highlands of southwestern Ethiopia; Yemen is where it was first cultivated and traded, which is how it came to be called arabica.",
      sources: [wiki("Coffea_arabica")],
    },
  }),

  puzzle(62, {
    scout: {
      clue: "Poached chicken served at room temperature with fragrant rice cooked in chicken fat and stock, plus ginger, chili and dark soy sauces. Singapore treats this immigrant dish from Hainan as a national favorite.",
      answer: "Hainanese chicken rice",
      wrong: ["Nasi lemak", "Khao man gai", "Claypot chicken rice"],
      explanation: "Hainanese chicken rice pairs gently poached chicken with rice enriched by chicken stock and fat. Khao man gai is its Thai relative, nasi lemak is coconut rice, and claypot chicken rice is cooked in a clay pot with toppings.",
      sources: [wiki("Hainanese_chicken_rice")],
    },
    teammates: {
      dishes: ["Nước chấm", "Som tam"],
      answer: "Fish sauce",
      wrong: ["Oyster sauce", "Shrimp paste", "Soy sauce"],
      explanation: "Fish sauce supplies the salty, savory backbone of both: Vietnamese nước chấm dilutes it with water, lime and sugar, while Thai som tam pounds it with green papaya, lime and palm sugar.",
      sources: [wiki("Fish_sauce"), wiki("Nước_chấm"), wiki("Som_tam")],
    },
    replay: {
      clue: "Croque-madame",
      answer: "Madam crunch",
      wrong: ["Lady's toast", "Woman's sandwich", "Madam's breakfast"],
      explanation: "Croque-madame can be read literally as 'madam crunch': it is a croque-monsieur topped with a fried or poached egg, traditionally said to resemble a woman's hat.",
      sources: [wiki("Croque_monsieur")],
    },
    timeline: {
      events: [
        ["Lee Kum Sheung founds Lee Kum Kee", 1888],
        ["Ajinomoto is founded to sell monosodium glutamate", 1909],
        ["Momofuku Ando founds the company later named Nissin Foods", 1948],
        ["David Tran founds Huy Fong Foods", 1980],
      ],
      sources: [wiki("Lee_Kum_Kee"), wiki("Ajinomoto"), wiki("Nissin_Foods"), wiki("Huy_Fong_Foods")],
    },
    overtime: {
      prompt: "Which genus of mold ferments cooked soybeans into tempeh?",
      answer: "Rhizopus",
      wrong: ["Aspergillus", "Penicillium", "Saccharomyces"],
      explanation: "Rhizopus molds, especially Rhizopus oligosporus, knit soybeans together into a firm tempeh cake during fermentation.",
      sources: [wiki("Tempeh"), wiki("Rhizopus_oligosporus")],
    },
  }),

  puzzle(63, {
    scout: {
      clue: "Blanched and raw vegetables, tofu, tempeh and hard-boiled egg covered in a thick peanut dressing, often finished with crackers. Its Indonesian name means 'mix-mix.'",
      answer: "Gado-gado",
      wrong: ["Pecel", "Rojak", "Urap"],
      explanation: "Gado-gado is the Indonesian mixed salad dressed with peanut sauce. Pecel is another Javanese vegetable salad, rojak centers on fruit or vegetables with a pungent dressing, and urap uses seasoned grated coconut.",
      sources: [wiki("Gado-gado")],
    },
    teammates: {
      dishes: ["Kaya", "Klepon"],
      answer: "Pandan",
      wrong: ["Lemongrass", "Matcha", "Coconut"],
      explanation: "Pandan perfumes both: kaya is a coconut-and-egg jam commonly flavored with pandan, and klepon are glutinous-rice balls colored and scented with pandan around molten palm sugar.",
      sources: [wiki("Pandanus_amaryllifolius"), wiki("Coconut_jam"), wiki("Klepon")],
    },
    replay: {
      clue: "Trou normand",
      answer: "Norman hole",
      wrong: ["Normandy glass", "Apple pause", "Calvados course"],
      explanation: "Trou normand means 'Norman hole': a small glass of Calvados taken between courses, traditionally believed to make room for the food still to come.",
      sources: [wiki("Trou_Normand")],
    },
    timeline: {
      events: [
        ["Yoshinoya opens its first beef-bowl shop in Tokyo", 1899],
        ["Din Tai Fung is founded in Taipei as a cooking-oil retailer", 1958],
        ["MOS Burger is founded in Tokyo", 1972],
        ["Jollibee begins as an ice-cream parlor in Quezon City", 1975],
      ],
      sources: [wiki("Yoshinoya"), wiki("Din_Tai_Fung"), wiki("MOS_Burger"), wiki("Jollibee")],
    },
    overtime: {
      prompt: "Which small Philippine citrus is squeezed into pancit, marinades and dipping sauces?",
      answer: "Calamansi",
      wrong: ["Yuzu", "Kumquat", "Makrut lime"],
      explanation: "Calamansi is the small, tart Philippine citrus used much like lime in pancit, marinades, drinks and soy-based dipping sauces.",
      sources: [wiki("Calamansi")],
    },
  }),

  puzzle(64, {
    scout: {
      clue: "Rice noodles in a fish broth thickened with toasted rice and chickpea flour, scented with lemongrass and banana stem, then topped with egg, fritters and lime. Myanmar eats it for breakfast.",
      answer: "Mohinga",
      wrong: ["Khao soi", "Laksa", "Ohn no khao swè"],
      explanation: "Mohinga is Myanmar's fish-and-rice-noodle breakfast soup, often called the national dish. Khao soi and ohn no khao swè are coconut-based chicken noodle soups, while laksa belongs to Malaysia and Singapore.",
      sources: [wiki("Mohinga")],
    },
    teammates: {
      dishes: ["Tom kha gai", "Rendang"],
      answer: "Galangal",
      wrong: ["Ginger", "Turmeric", "Fingerroot"],
      explanation: "Galangal flavors both: tom kha gai takes its kha from the aromatic rhizome, and rendang cooks it with coconut milk, lemongrass and other spices.",
      sources: [wiki("Galangal"), wiki("Tom_kha_kai"), wiki("Rendang")],
    },
    replay: {
      clue: "Petit-suisse",
      answer: "Little Swiss",
      wrong: ["Small cream", "Swiss curd", "Little cheese"],
      explanation: "Petit-suisse means 'little Swiss,' although the rich fresh cow's-milk cheese was developed in Normandy, France, rather than Switzerland.",
      sources: [wiki("Petit-suisse")],
    },
    timeline: {
      events: [
        ["Momofuku Ando introduces Chicken Ramen", 1958],
        ["Nissin launches Cup Noodles in Japan", 1971],
        ["Nongshim introduces Shin Ramyun", 1986],
        ["David Chang opens Momofuku Noodle Bar in New York", 2004],
      ],
      sources: [wiki("Instant_noodles"), wiki("Cup_Noodles"), wiki("Shin_Ramyun"), wiki("Momofuku_(restaurants)")],
    },
    overtime: {
      prompt: "Lahpet, the centerpiece of Myanmar's lahpet thoke salad, is made by fermenting what?",
      answer: "Tea leaves",
      wrong: ["Mustard greens", "Cabbage", "Bamboo shoots"],
      explanation: "Tea leaves are fermented to make lahpet, then mixed with crunchy beans, seeds, garlic and other garnishes for lahpet thoke.",
      sources: [wiki("Lahpet")],
    },
  }),

  puzzle(65, {
    scout: {
      clue: "Egg noodles in a northern Thai coconut-curry broth, topped with a nest of crisp fried noodles and served with pickled mustard greens, shallots, lime and chili oil.",
      answer: "Khao soi",
      wrong: ["Khanom chin", "Boat noodles", "Ohn no khao swè"],
      explanation: "Khao soi is northern Thailand's curry noodle soup with both boiled and crisp noodles. Khanom chin are fermented rice noodles, boat noodles have a dark meat broth, and Myanmar's ohn no khao swè is a close but distinct relative.",
      sources: [wiki("Khao_soi")],
    },
    teammates: {
      dishes: ["Pad thai", "Sinigang"],
      answer: "Tamarind",
      wrong: ["Lime", "Rice vinegar", "Green mango"],
      explanation: "Tamarind provides the defining sourness in both: its pulp balances palm sugar and fish sauce in pad thai and acidifies many versions of Filipino sinigang.",
      sources: [wiki("Tamarind"), wiki("Pad_thai"), wiki("Sinigang")],
    },
    replay: {
      clue: "Poulet chasseur",
      answer: "Hunter's chicken",
      wrong: ["Chicken of the woods", "Country chicken", "Huntsman's stew"],
      explanation: "Poulet chasseur means 'hunter's chicken': browned chicken served in a chasseur sauce commonly made with mushrooms, shallots, tomato and wine.",
      sources: [wiki("Chicken_chasseur")],
    },
    timeline: {
      events: [
        ["The Kaitakushi brewery that becomes Sapporo begins brewing", 1876],
        ["The Osaka Beer Brewing Company, predecessor of Asahi, is founded", 1889],
        ["The Kirin Brewery Company is established", 1907],
        ["Asahi launches Super Dry", 1987],
      ],
      sources: [wiki("Sapporo_Breweries"), wiki("Asahi_Breweries"), wiki("Kirin_Company"), wiki("Dry_beer")],
    },
    overtime: {
      prompt: "Korean sukju-namul is made from the sprouts of which legume?",
      answer: "Mung beans",
      wrong: ["Soybeans", "Adzuki beans", "Black beans"],
      explanation: "Mung beans produce the slender sprouts seasoned as sukju-namul; soybean sprouts are larger and make the related dish kongnamul-muchim.",
      sources: [wiki("Mung_bean"), wiki("Sukjunamul-muchim")],
    },
  }),

  puzzle(66, {
    scout: {
      clue: "Wide rice noodles seared over very high heat with dark soy sauce, egg, bean sprouts, Chinese sausage and often cockles. A smoky wok hei is the prize in this Penang hawker classic.",
      answer: "Char kway teow",
      wrong: ["Pad see ew", "Chow fun", "Mee goreng"],
      explanation: "Char kway teow is the Malaysian and Singaporean stir-fry of flat rice noodles, especially associated with Penang. Pad see ew is Thai, chow fun is Cantonese, and mee goreng uses yellow wheat noodles.",
      sources: [wiki("Char_kway_teow")],
    },
    teammates: {
      dishes: ["Zongzi", "Mango sticky rice"],
      answer: "Glutinous rice",
      wrong: ["Jasmine rice", "Broken rice", "Black rice"],
      explanation: "Glutinous rice gives both dishes their sticky texture: it is packed into leaves for zongzi and steamed with coconut milk for mango sticky rice.",
      sources: [wiki("Glutinous_rice"), wiki("Zongzi"), wiki("Mango_sticky_rice")],
    },
    replay: {
      clue: "Boudin blanc",
      answer: "White sausage",
      wrong: ["White pudding cup", "Pale blood sausage", "Creamed pork"],
      explanation: "Boudin blanc means 'white sausage': unlike dark boudin noir, it contains no blood and is commonly made with pork, poultry, milk and eggs.",
      sources: [wiki("Boudin")],
    },
    timeline: {
      events: [
        ["Ippudo opens its first ramen shop in Fukuoka", 1985],
        ["Wagamama opens its first restaurant in London", 1992],
        ["Momofuku Noodle Bar opens in New York", 2004],
        ["Tsuta becomes the first ramen shop awarded a Michelin star", 2015],
      ],
      sources: [wiki("Ippudo"), wiki("Wagamama"), wiki("Momofuku_(restaurants)"), wiki("Tsuta_(restaurant)")],
    },
    overtime: {
      prompt: "Bangus, commonly grilled, fried or cooked as sinigang in the Philippines, is which fish?",
      answer: "Milkfish",
      wrong: ["Mackerel", "Tilapia", "Grouper"],
      explanation: "Milkfish is bangus in the Philippines, where it is widely farmed and recognized as the national fish.",
      sources: [wiki("Milkfish")],
    },
  }),

  puzzle(67, {
    scout: {
      clue: "A Vietnamese beef stew fragrant with lemongrass, star anise and cinnamon, colored with annatto and served with a baguette or rice noodles. Its name simply joins the words for beef and stew.",
      answer: "Bò kho",
      wrong: ["Bún bò Huế", "Phở bò", "Bò lúc lắc"],
      explanation: "Bò kho is Vietnamese beef stew, eaten with bread or noodles. Bún bò Huế is a spicy noodle soup, phở bò has a clearer broth, and bò lúc lắc is quickly stir-fried 'shaking beef.'",
      sources: [wiki("Bò_kho")],
    },
    teammates: {
      dishes: ["Bibimbap", "Tteokbokki"],
      answer: "Gochujang",
      wrong: ["Doenjang", "Ganjang", "Gochugaru"],
      explanation: "Gochujang is the fermented red chili paste in both: it is stirred into bibimbap and forms the sweet-hot sauce around tteokbokki rice cakes.",
      sources: [wiki("Gochujang"), wiki("Bibimbap"), wiki("Tteokbokki")],
    },
    replay: {
      clue: "Beurre noisette",
      answer: "Hazelnut butter",
      wrong: ["Nut-brown sauce", "Toasted butter", "Browned cream"],
      explanation: "Beurre noisette literally means 'hazelnut butter,' describing the nutty aroma and hazelnut-brown color that butter develops as its milk solids toast.",
      sources: [wiki("Beurre_noisette")],
    },
    timeline: {
      events: [
        ["Jinro is founded as a soju producer", 1924],
        ["Nongshim is founded in Seoul", 1965],
        ["Ottogi is founded in South Korea", 1969],
        ["CJ launches the Bibigo brand", 2010],
      ],
      sources: [wiki("Jinro"), wiki("Nongshim"), wiki("Ottogi"), wiki("Bibigo")],
    },
    overtime: {
      prompt: "Korean diners commonly use the aromatic leaves of which plant as wraps for grilled meat?",
      answer: "Perilla",
      wrong: ["Shiso pepper", "Thai basil", "Mustard"],
      explanation: "Perilla leaves, called kkaennip in Korean, are used fresh as ssam wraps and also pickled as a banchan.",
      sources: [wiki("Perilla_frutescens")],
    },
  }),

  puzzle(68, {
    scout: {
      clue: "A Filipino soup whose broth is deliberately and intensely sour, most often with tamarind, and filled with pork, shrimp or fish plus vegetables such as water spinach, radish and eggplant.",
      answer: "Sinigang",
      wrong: ["Nilaga", "Tinola", "Kare-kare"],
      explanation: "Sinigang is defined by its sour broth, commonly made with tamarind. Nilaga is a mild boiled soup, tinola is a gingered chicken soup, and kare-kare is a peanut stew.",
      sources: [wiki("Sinigang")],
    },
    teammates: {
      dishes: ["Bánh mì", "Takuan"],
      answer: "Daikon",
      wrong: ["Turnip", "Jicama", "Kohlrabi"],
      explanation: "Daikon appears in both: it is julienned and pickled with carrot for bánh mì, while Japanese takuan is daikon preserved until yellow and crisp.",
      sources: [wiki("Daikon"), wiki("Bánh_mì"), wiki("Takuan")],
    },
    replay: {
      clue: "Salade niçoise",
      answer: "Nice-style salad",
      wrong: ["Southern salad", "Market salad", "Nicoise greens"],
      explanation: "Salade niçoise means 'Nice-style salad,' naming the French Riviera city associated with its tomatoes, olives, anchovies or tuna, and other Mediterranean ingredients.",
      sources: [wiki("Salade_niçoise")],
    },
    timeline: {
      events: [
        ["Ya Kun Kaya Toast begins as a Singapore coffee stall", 1944],
        ["Old Chang Kee begins selling curry puffs in Singapore", 1956],
        ["Chowking opens its first restaurant in Makati", 1985],
        ["BreadTalk is founded in Singapore", 2000],
      ],
      sources: [wiki("Ya_Kun_Kaya_Toast"), wiki("Old_Chang_Kee"), wiki("Chowking"), wiki("BreadTalk")],
    },
    overtime: {
      prompt: "Which oily seed, toxic when raw, thickens Indonesian and Malaysian spice pastes and resembles a macadamia?",
      answer: "Candlenut",
      wrong: ["Betel nut", "Kola nut", "Water caltrop"],
      explanation: "Candlenut is ground into many Southeast Asian spice pastes as a thickener; cooking neutralizes toxins present in the raw seed.",
      sources: [wiki("Aleurites_moluccanus")],
    },
  }),

  puzzle(69, {
    scout: {
      clue: "Soft tofu cubes and minced beef simmered in a glossy, brick-red sauce of fermented broad-bean paste, chili oil and Sichuan pepper. Its name honors the pockmarked woman credited with creating it in Chengdu.",
      answer: "Mapo tofu",
      wrong: ["Twice-cooked pork", "Ants climbing a tree", "Fish-fragrant eggplant"],
      explanation: "Mapo tofu is the Chengdu dish of tofu and minced meat in a numbing-hot sauce. The other choices are distinct Sichuan dishes: sliced pork, glass noodles with mince, and eggplant in yuxiang sauce.",
      sources: [wiki("Mapo_tofu")],
    },
    teammates: {
      dishes: ["Klepon", "Som tam"],
      answer: "Palm sugar",
      wrong: ["Brown sugar", "Maltose", "Cane syrup"],
      explanation: "Palm sugar fills klepon with a molten center and balances lime, fish sauce and chili in som tam's dressing.",
      sources: [wiki("Palm_sugar"), wiki("Klepon"), wiki("Som_tam")],
    },
    replay: {
      clue: "Omelette norvégienne",
      answer: "Norwegian omelet",
      wrong: ["Arctic meringue", "Northern egg cake", "Oslo dessert"],
      explanation: "Omelette norvégienne means 'Norwegian omelet,' the French name for baked Alaska: ice cream on cake insulated by browned meringue.",
      sources: [wiki("Baked_Alaska")],
    },
    timeline: {
      events: [
        ["The Michelin Guide publishes its first Tokyo edition", 2007],
        ["The first Michelin Guide to Hong Kong and Macau appears", 2008],
        ["The Michelin Guide launches in Singapore", 2016],
        ["The Michelin Guide publishes its first Bangkok edition", 2017],
      ],
      sources: [wiki("Michelin_Guide"), wiki("List_of_Michelin-starred_restaurants_in_Japan"), wiki("List_of_Michelin-starred_restaurants_in_Singapore"), wiki("List_of_Michelin-starred_restaurants_in_Thailand")],
    },
    overtime: {
      prompt: "The fermented paste doubanjiang, essential to mapo tofu, is traditionally made primarily from which bean?",
      answer: "Broad beans",
      wrong: ["Black soybeans", "Mung beans", "Adzuki beans"],
      explanation: "Broad beans, also called fava beans, are fermented with chili and salt to make the Sichuan paste doubanjiang.",
      sources: [wiki("Doubanjiang")],
    },
  }),

  puzzle(70, {
    scout: {
      clue: "Charcoal-grilled pork patties and slices arrive in a bowl of sweet-sour fish-sauce dressing, with herbs, pickles and a separate plate of rice vermicelli. Hanoi made it famous.",
      answer: "Bún chả",
      wrong: ["Bún thịt nướng", "Bún bò Huế", "Cơm tấm"],
      explanation: "Bún chả is Hanoi's dish of grilled pork served with rice vermicelli, herbs and dipping broth. Bún thịt nướng is assembled as a southern noodle bowl, bún bò Huế is soup, and cơm tấm uses broken rice.",
      sources: [wiki("Bún_chả")],
    },
    teammates: {
      dishes: ["Tom yum", "Rendang"],
      answer: "Makrut lime leaves",
      wrong: ["Curry leaves", "Bay leaves", "Pandan leaves"],
      explanation: "Makrut lime leaves contribute a distinctive citrus perfume to both Thai tom yum and many Indonesian and Malaysian rendang recipes.",
      sources: [wiki("Kaffir_lime"), wiki("Tom_yum"), wiki("Rendang")],
    },
    replay: {
      clue: "Petits pois",
      answer: "Little peas",
      wrong: ["Spring peas", "Green pearls", "Young beans"],
      explanation: "Petits pois means 'little peas': young, small green peas prized for their tenderness and sweetness.",
      sources: [wiki("Pea")],
    },
    timeline: {
      events: [
        ["Zojirushi is founded in Osaka", 1918],
        ["Tiger Corporation is founded in Osaka", 1923],
        ["Toshiba introduces the first commercially successful automatic electric rice cooker", 1955],
        ["Zojirushi introduces a fuzzy-logic rice cooker", 1987],
      ],
      sources: [wiki("Zojirushi_Corporation"), wiki("Tiger_Corporation"), wiki("Rice_cooker"), wiki("Fuzzy_logic")],
    },
    overtime: {
      prompt: "Rau răm, served with Vietnamese salads and fertilized duck egg, is known in English as what?",
      answer: "Vietnamese coriander",
      wrong: ["Thai basil", "Watercress", "Rice paddy herb"],
      explanation: "Vietnamese coriander is the English name for rau răm, a peppery herb used throughout Vietnamese and other Southeast Asian cuisines.",
      sources: [wiki("Persicaria_odorata")],
    },
  }),
];
