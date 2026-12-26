import { puzzle, wiki } from "./builders";

export const PUZZLES_091_100 = [
  puzzle(91, {
    scout: {
      clue: "Long-grained rice and marinated meat are sealed in a heavy pot with dough and cooked slowly so the ingredients steam together. Saffron, fried onions and mint perfume this celebratory specialty of Hyderabad.",
      answer: "Hyderabadi biryani",
      wrong: ["Lucknowi pulao", "Tahari", "Mandi"],
      explanation: "Hyderabadi biryani is a dum-cooked rice-and-meat dish associated with Hyderabad. Lucknowi pulao cooks its rice and meat separately, tahari commonly uses vegetables, and mandi is an Arabian rice dish.",
      sources: [wiki("Hyderabadi_biryani")],
    },
    teammates: {
      dishes: ["Sambar", "Gujarati dal"],
      answer: "Toor dal",
      wrong: ["Chana dal", "Urad dal", "Masoor dal"],
      explanation: "Toor dal, the split pigeon pea, is a standard pulse base for both South Indian sambar and the sweet-sour style of Gujarati dal.",
      sources: [wiki("Pigeon_pea"), wiki("Sambar_(dish)"), wiki("Dal")],
    },
    replay: {
      clue: "Sous cloche",
      answer: "Under a bell",
      wrong: ["Under pressure", "Under a crust", "Under the grill"],
      explanation: "Sous cloche means 'under a bell'; a cloche is the bell-shaped cover placed over food or used to trap aromatic smoke at the table.",
      sources: [wiki("Cloche_(tableware)")],
    },
    timeline: {
      events: [
        ["Karim's opens near Delhi's Jama Masjid", 1913],
        ["Veeraswamy opens in London", 1926],
        ["Haldiram's begins as a shop in Bikaner", 1937],
        ["Moti Mahal opens in Delhi", 1947],
      ],
      sources: [wiki("Karim's"), wiki("Veeraswamy"), wiki("Haldiram's"), wiki("Moti_Mahal_Delux")],
    },
    overtime: {
      prompt: "Which pungent resin, called hing in Hindi, is used in small quantities in many Indian lentil and vegetable dishes?",
      answer: "Asafoetida",
      wrong: ["Gum arabic", "Mastic", "Frankincense"],
      explanation: "Asafoetida is the dried latex of Ferula plants; hing is fried briefly in fat to give Indian dishes an onion-and-garlic-like aroma.",
      sources: [wiki("Asafoetida")],
    },
  }),

  puzzle(92, {
    scout: {
      clue: "Mustard greens are simmered until soft, mashed and enriched with ghee, often alongside spinach or bathua. This Punjabi winter dish is traditionally paired with maize flatbread.",
      answer: "Sarson da saag",
      wrong: ["Palak paneer", "Saag aloo", "Hara bhara kebab"],
      explanation: "Sarson da saag is the Punjabi preparation of mustard greens, traditionally served with makki di roti. Palak paneer centers on spinach and cheese, while saag aloo combines greens with potatoes.",
      sources: [wiki("Sarson_ka_saag")],
    },
    teammates: {
      dishes: ["Pakora", "Kadhi"],
      answer: "Gram flour",
      wrong: ["Rice flour", "Semolina", "Cornstarch"],
      explanation: "Gram flour, or besan, forms the batter around pakoras and thickens the yogurt-based sauce in kadhi.",
      sources: [wiki("Gram_flour"), wiki("Pakora"), wiki("Kadhi")],
    },
    replay: {
      clue: "En croûte",
      answer: "In a crust",
      wrong: ["In cream", "On toast", "With crumbs"],
      explanation: "En croûte means 'in a crust' and describes food, such as salmon or pâté, enclosed in pastry before baking.",
      sources: [wiki("En_croûte")],
    },
    timeline: {
      events: [
        ["Britannia Industries is founded in Calcutta", 1892],
        ["MTR begins as a restaurant in Bangalore", 1924],
        ["Amul is founded as a dairy cooperative", 1946],
        ["Mother Dairy is commissioned in Delhi", 1974],
      ],
      sources: [wiki("Britannia_Industries"), wiki("Mavalli_Tiffin_Rooms"), wiki("Amul"), wiki("Mother_Dairy")],
    },
    overtime: {
      prompt: "In which present-day Indian state did local cooks develop vindaloo from the Portuguese dish carne de vinha d'alhos?",
      answer: "Goa",
      wrong: ["Kerala", "Gujarat", "West Bengal"],
      explanation: "Goa is where Portuguese carne de vinha d'alhos was adapted with local spices into vindaloo.",
      sources: [wiki("Vindaloo")],
    },
  }),

  puzzle(93, {
    scout: {
      clue: "A fermented batter of rice and coconut is cooked in a shallow, bowl-shaped pan, producing a lacy crisp rim and a soft, spongy center. In Kerala it accompanies stew or egg curry.",
      answer: "Appam",
      wrong: ["Dosa", "Uttapam", "Neer dosa"],
      explanation: "Appam is the bowl-shaped fermented rice pancake with a lacy edge central to Kerala and Sri Lankan cooking. Dosa is thin and flat, uttapam is thick and topped, and neer dosa is unfermented.",
      sources: [wiki("Appam")],
    },
    teammates: {
      dishes: ["Rasam", "Kerala fish curry"],
      answer: "Curry leaves",
      wrong: ["Bay leaves", "Makrut lime leaves", "Fenugreek leaves"],
      explanation: "Curry leaves are tempered in oil for rasam and are also a common aromatic in Kerala fish curry; they come from the curry tree, Murraya koenigii.",
      sources: [wiki("Curry_tree"), wiki("Rasam_(dish)")],
    },
    replay: {
      clue: "Au jus",
      answer: "With juice",
      wrong: ["With wine", "With stock", "With gravy"],
      explanation: "Au jus means 'with juice' and indicates meat served with the natural cooking juices it releases.",
      sources: [wiki("Au_jus")],
    },
    timeline: {
      events: [
        ["The Assam Company is formed to grow tea", 1839],
        ["James Taylor begins commercial tea planting in Ceylon", 1867],
        ["The Tea Research Association is founded at Tocklai", 1911],
        ["The Tea Board of India is established", 1953],
      ],
      sources: [wiki("Assam_Company"), wiki("James_Taylor_(Ceylon_planter)"), wiki("Tocklai_Tea_Research_Institute"), wiki("Tea_Board_of_India")],
    },
    overtime: {
      prompt: "What unrefined sweetener, made by concentrating sugarcane juice or palm sap without separating the molasses, is called gur across much of South Asia?",
      answer: "Jaggery",
      wrong: ["Muscovado", "Demerara", "Treacle"],
      explanation: "Jaggery is the non-centrifugal sugar known as gur in South Asia, made by boiling down sugarcane juice or palm sap.",
      sources: [wiki("Jaggery")],
    },
  }),

  puzzle(94, {
    scout: {
      clue: "Hard wheat rolls are baked until deeply browned, cracked open and flooded with ghee, then eaten with lentil stew and a sweet crumble of wheat, sugar and more ghee. It is a Rajasthani three-part meal.",
      answer: "Dal baati churma",
      wrong: ["Daal dhokli", "Bajre ki khichdi", "Gatte ki sabzi"],
      explanation: "Dal baati churma combines lentil dal, baked baati and sweet crushed churma. The trio is strongly associated with Rajasthan.",
      sources: [wiki("Dal_baati_churma")],
    },
    teammates: {
      dishes: ["Panch phoron", "Kasundi"],
      answer: "Mustard seeds",
      wrong: ["Cumin seeds", "Nigella seeds", "Carom seeds"],
      explanation: "Mustard seeds are one of the five spices in panch phoron and the defining base of the Bengali mustard condiment kasundi.",
      sources: [wiki("Panch_phoron"), wiki("Kasundi"), wiki("Mustard_seed")],
    },
    replay: {
      clue: "Fleur de sel",
      answer: "Flower of salt",
      wrong: ["Salt crystal", "Sea flower", "Fine salt"],
      explanation: "Fleur de sel literally means 'flower of salt'; it is the delicate surface layer hand-harvested from salt evaporation ponds.",
      sources: [wiki("Fleur_de_sel")],
    },
    timeline: {
      events: [
        ["The first edition of Mrs Beeton's Book of Household Management appears", 1861],
        ["Auguste Escoffier publishes Le Guide Culinaire", 1903],
        ["K. T. Achaya publishes Indian Food: A Historical Companion", 1994],
        ["Madhur Jaffrey publishes Climbing the Mango Trees", 2006],
      ],
      sources: [wiki("Mrs_Beeton's_Book_of_Household_Management"), wiki("Le_Guide_Culinaire"), wiki("K._T._Achaya"), wiki("Madhur_Jaffrey")],
    },
    overtime: {
      prompt: "Which purple fruit of Garcinia indica is dried and used as a souring agent in cuisines along India's Konkan coast?",
      answer: "Kokum",
      wrong: ["Bael", "Jamun", "Amla"],
      explanation: "Kokum is Garcinia indica; its dried rind supplies a dark red-purple color and tart flavor to curries and cooling drinks along the Konkan coast.",
      sources: [wiki("Garcinia_indica")],
    },
  }),

  puzzle(95, {
    scout: {
      clue: "Steaks of hilsa fish are simmered in a vivid yellow sauce of ground mustard and turmeric, often sharpened with green chilies. This prized Bengali dish makes the fish's rich oil part of the gravy.",
      answer: "Shorshe ilish",
      wrong: ["Macher jhol", "Doi maach", "Chingri malai curry"],
      explanation: "Shorshe ilish is hilsa cooked in a mustard-based sauce. Macher jhol is a broader fish curry, doi maach uses yogurt, and chingri malai curry is made with prawns and coconut milk.",
      sources: [wiki("Shorshe_ilish")],
    },
    teammates: {
      dishes: ["Aloo posto", "Khus khus ka halwa"],
      answer: "Poppy seeds",
      wrong: ["Sesame seeds", "Melon seeds", "Sunflower seeds"],
      explanation: "Poppy seeds are posto in Bengali aloo posto and khus khus in the North Indian sweet khus khus ka halwa.",
      sources: [wiki("Poppy_seed"), wiki("Aloo_posto")],
    },
    replay: {
      clue: "Au blanc",
      answer: "In white",
      wrong: ["Without browning", "With milk", "Lightly cooked"],
      explanation: "Au blanc means 'in white' and refers to preparing an ingredient so that it remains pale, often with an acidic blanc cooking liquid.",
      sources: [wiki("Blanching_(cooking)")],
    },
    timeline: {
      events: [
        ["The Michelin Guide is first published", 1900],
        ["The first Indian Coffee House opens in Bombay", 1936],
        ["The first Michelin stars are awarded", 1926],
        ["The Coffee Board of India is constituted", 1942],
      ],
      sources: [wiki("Michelin_Guide"), wiki("Indian_Coffee_House"), wiki("Coffee_Board_of_India")],
      note: "The Michelin Guide introduced restaurant stars in 1926.",
    },
    overtime: {
      prompt: "Hilsa, the fish used in shorshe ilish, is the national fish of which country?",
      answer: "Bangladesh",
      wrong: ["India", "Pakistan", "Sri Lanka"],
      explanation: "Bangladesh recognizes hilsa as its national fish; the migratory fish is culturally and economically important throughout the Bengal delta.",
      sources: [wiki("Ilish")],
    },
  }),

  puzzle(96, {
    scout: {
      clue: "Small flour wrappers are pleated around meat or vegetable filling, then steamed and served with a sharp tomato-sesame achar. The dumplings crossed the Himalayas from Tibet and became a favorite in Nepal.",
      answer: "Momo",
      wrong: ["Modak", "Kozhukatta", "Kachori"],
      explanation: "Momo are Himalayan steamed dumplings, especially popular in Nepal and Tibet. Modak and kozhukatta are rice-flour dumplings, while kachori is a fried pastry.",
      sources: [wiki("Momo_(food)")],
    },
    teammates: {
      dishes: ["Kuttu ki puri", "Pizzoccheri"],
      answer: "Buckwheat",
      wrong: ["Amaranth", "Pearl millet", "Sorghum"],
      explanation: "Buckwheat is kuttu, the flour used for fasting-day puris in India, and it is also the grain-like seed used in the Italian noodles pizzoccheri.",
      sources: [wiki("Buckwheat"), wiki("Pizzoccheri")],
    },
    replay: {
      clue: "À la fermière",
      answer: "Farmhouse style",
      wrong: ["Country breakfast", "Farmer's market", "Rustic stew"],
      explanation: "À la fermière means 'farmhouse style' or 'farmer's wife style' and traditionally signals a rustic garnish of vegetables.",
      sources: [wiki("À_la_carte")],
    },
    timeline: {
      events: [
        ["The Coca-Cola Company is incorporated", 1892],
        ["Pepsi-Cola receives its name", 1898],
        ["Limca is introduced in India", 1971],
        ["Thums Up is launched in India", 1977],
      ],
      sources: [wiki("The_Coca-Cola_Company"), wiki("Pepsi"), wiki("Limca"), wiki("Thums_Up")],
    },
    overtime: {
      prompt: "Chhurpi, a Himalayan cheese that may be eaten soft or dried until extremely hard, is traditionally made from the milk of which animal?",
      answer: "Yak",
      wrong: ["Camel", "Water buffalo", "Reindeer"],
      explanation: "Yak milk, and often milk from yak-cattle hybrids, is used for Himalayan chhurpi; hard chhurpi can be chewed for hours.",
      sources: [wiki("Chhurpi"), wiki("Yak")],
    },
  }),

  puzzle(97, {
    scout: {
      clue: "A cook rhythmically chops strips of flatbread on a hot griddle with vegetables, egg and curry, the clatter of two metal blades announcing this Sri Lankan street food.",
      answer: "Kottu roti",
      wrong: ["Godamba roti", "Paratha", "Roti canai"],
      explanation: "Kottu roti is Sri Lanka's chopped griddle dish made from godamba roti, curry and additions such as vegetables, eggs or meat.",
      sources: [wiki("Kottu")],
    },
    teammates: {
      dishes: ["String hoppers", "Puttu"],
      answer: "Rice flour",
      wrong: ["Wheat flour", "Gram flour", "Millet flour"],
      explanation: "Rice flour is pressed into noodle nests for string hoppers and steamed with grated coconut to make puttu.",
      sources: [wiki("Idiyappam"), wiki("Puttu"), wiki("Rice_flour")],
    },
    replay: {
      clue: "À la maison",
      answer: "In the style of the house",
      wrong: ["Made at home", "Family style", "From the pantry"],
      explanation: "À la maison means 'in the style of the house,' indicating a restaurant's own preparation or specialty.",
      sources: [wiki("Glossary_of_French_words_and_expressions_in_English")],
    },
    timeline: {
      events: [
        ["James Taylor establishes a tea plantation at Loolecondera", 1867],
        ["Lion Brewery is established in Ceylon", 1881],
        ["Ceylon gains independence as a dominion", 1948],
        ["Ceylon is renamed Sri Lanka", 1972],
      ],
      sources: [wiki("James_Taylor_(Ceylon_planter)"), wiki("Lion_Brewery_(Sri_Lanka)"), wiki("Independence_Day_(Sri_Lanka)"), wiki("Sri_Lanka")],
      note: "The country's tea and food exports continued under the Sri Lanka name after 1972.",
    },
    overtime: {
      prompt: "Which fish, cured and dried in the Maldives, gives the Sri Lankan coconut relish pol sambol much of its savory flavor?",
      answer: "Tuna",
      wrong: ["Mackerel", "Sardine", "Anchovy"],
      explanation: "Tuna is processed into Maldive fish, a hard cured product grated or pounded into Sri Lankan dishes including pol sambol.",
      sources: [wiki("Maldive_fish"), wiki("Pol_sambol")],
    },
  }),

  puzzle(98, {
    scout: {
      clue: "A fermented batter of rice and split chickpeas is steamed into a pale, springy cake, cut into squares, and tempered with mustard seeds and curry leaves. This Gujarati snack is served with chutney.",
      answer: "Dhokla",
      wrong: ["Khandvi", "Handvo", "Idli"],
      explanation: "Dhokla is the steamed fermented Gujarati cake. Khandvi is rolled gram-flour batter, handvo is a baked savory cake, and idli is a South Indian steamed rice-and-lentil cake.",
      sources: [wiki("Dhokla")],
    },
    teammates: {
      dishes: ["Mathri", "Ajwain paratha"],
      answer: "Carom seeds",
      wrong: ["Cumin seeds", "Fennel seeds", "Nigella seeds"],
      explanation: "Carom seeds, called ajwain, season both crisp mathri crackers and the layered flatbread known as ajwain paratha.",
      sources: [wiki("Ajwain"), wiki("Mathri"), wiki("Paratha")],
    },
    replay: {
      clue: "Au poivre",
      answer: "With pepper",
      wrong: ["With peppers", "With paprika", "With mustard"],
      explanation: "Au poivre means 'with pepper' and usually describes meat coated with coarsely cracked peppercorns before cooking.",
      sources: [wiki("Steak_au_poivre")],
    },
    timeline: {
      events: [
        ["George Speck is popularly credited with creating potato chips", 1853],
        ["Kellogg's Corn Flakes is introduced", 1906],
        ["Lay's potato chips become a national US brand", 1961],
        ["Kurkure is launched in India", 1999],
      ],
      sources: [wiki("Potato_chip"), wiki("Corn_flakes"), wiki("Lay's"), wiki("Kurkure")],
    },
    overtime: {
      prompt: "Which microorganisms produce the lactic acid that helps sour and leaven traditional fermented batters for foods such as idli and dosa?",
      answer: "Lactic acid bacteria",
      wrong: ["Acetic acid bacteria", "Molds", "Archaea"],
      explanation: "Lactic acid bacteria are central to idli and dosa fermentation, acidifying the batter while working alongside yeasts and other microbes.",
      sources: [wiki("Lactic_acid_bacteria"), wiki("Idli")],
    },
  }),

  puzzle(99, {
    scout: {
      clue: "Roasted balls of wheat dough are stuffed with spiced sattu, broken open and drenched in ghee, then served with smoky mashed eggplant, tomato and potato. This meal is identified with Bihar.",
      answer: "Litti chokha",
      wrong: ["Dal baati", "Sattu paratha", "Baigan bharta"],
      explanation: "Litti chokha pairs sattu-filled baked dough balls with mashed roasted vegetables. Dal baati lacks the sattu filling, while the other choices name only one related component.",
      sources: [wiki("Litti_(cuisine)")],
    },
    teammates: {
      dishes: ["Kasundi", "Achar"],
      answer: "Mustard oil",
      wrong: ["Coconut oil", "Peanut oil", "Sesame oil"],
      explanation: "Mustard oil supplies the pungent base of Bengali kasundi and is widely used to season and preserve South Asian achar.",
      sources: [wiki("Mustard_oil"), wiki("Kasundi"), wiki("South_Asian_pickle")],
    },
    replay: {
      clue: "À la bouchère",
      answer: "Butcher style",
      wrong: ["Meat market style", "Chopped style", "With sausages"],
      explanation: "À la bouchère means 'butcher style'; bouchère is the feminine form of the French word for butcher.",
      sources: [wiki("Butcher")],
    },
    timeline: {
      events: [
        ["The first passenger train in India runs from Bombay to Thane", 1853],
        ["The first dining car enters service on Britain's Great Northern Railway", 1879],
        ["The Compagnie Internationale des Wagons-Lits launches the Orient Express", 1883],
        ["Indian Railway Catering and Tourism Corporation is established", 1999],
      ],
      sources: [wiki("History_of_rail_transport_in_India"), wiki("Dining_car"), wiki("Orient_Express"), wiki("Indian_Railway_Catering_and_Tourism_Corporation")],
      note: "Railways created new markets for portable foods and station specialties across South Asia.",
    },
    overtime: {
      prompt: "Sattu, the flour used to fill litti, is most commonly made by grinding which roasted pulse?",
      answer: "Bengal gram",
      wrong: ["Pigeon pea", "Black gram", "Mung bean"],
      explanation: "Bengal gram, a small dark chickpea also called kala chana, is roasted and ground to make the most common form of sattu.",
      sources: [wiki("Sattu"), wiki("Chickpea")],
    },
  }),

  puzzle(100, {
    scout: {
      clue: "Dozens of meat dishes are prepared by specialist cooks called wazas and presented on a large shared copper platter called a trami. This ceremonial Kashmiri banquet culminates in preparations such as gushtaba.",
      answer: "Wazwan",
      wrong: ["Dastarkhwan", "Sadya", "Dham"],
      explanation: "Wazwan is the multicourse Kashmiri banquet prepared by wazas and shared from a trami. Dastarkhwan is a broader dining spread, sadya is from Kerala, and dham is Himachali.",
      sources: [wiki("Wazwan")],
    },
    teammates: {
      dishes: ["Rogan josh", "Kashmiri pandit aloo dum"],
      answer: "Fennel powder",
      wrong: ["Cumin powder", "Coriander powder", "Black pepper"],
      explanation: "Fennel powder is a characteristic aromatic in Kashmiri Pandit versions of both rogan josh and aloo dum, often paired with dried ginger.",
      sources: [wiki("Rogan_josh"), wiki("Dum_aloo"), wiki("Fennel")],
    },
    replay: {
      clue: "Aux fines herbes",
      answer: "With fine herbs",
      wrong: ["With dried herbs", "With wild greens", "With herb butter"],
      explanation: "Aux fines herbes means 'with fine herbs,' the classic French mixture commonly built from parsley, chives, tarragon and chervil.",
      sources: [wiki("Fines_herbes")],
    },
    timeline: {
      events: [
        ["Nicholas Appert publishes his method of preserving food in sealed containers", 1810],
        ["Louis Pasteur patents a heat treatment for wine", 1865],
        ["Clarence Birdseye founds General Seafood Corporation", 1924],
        ["The microwave oven for home use is introduced by Amana", 1967],
      ],
      sources: [wiki("Nicolas_Appert"), wiki("Pasteurization"), wiki("Clarence_Birdseye"), wiki("Microwave_oven")],
    },
    overtime: {
      prompt: "What is the large tinned-copper platter from which groups of four traditionally share a wazwan?",
      answer: "Trami",
      wrong: ["Degh", "Samovar", "Kansa"],
      explanation: "A trami is the large copper platter used to serve wazwan; diners traditionally sit in groups around it and share the courses.",
      sources: [wiki("Wazwan")],
    },
  }),
];
