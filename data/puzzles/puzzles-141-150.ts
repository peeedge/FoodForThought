import { puzzle, wiki } from "./builders";

export const PUZZLES_141_150 = [
  puzzle(141, {
    scout: {
      clue: "A firm Indonesian cake of whole soybeans bound by the white mycelium of Rhizopus mold. It is sliced, marinated and fried, with a nutty flavor and visible beans.",
      answer: "Tempeh",
      wrong: ["Tofu", "Seitan", "Natto"],
      explanation: "Tempeh is made by fermenting whole soybeans with Rhizopus mold into a compact cake. Tofu is coagulated soy milk, seitan is wheat gluten, and natto is sticky soybeans fermented with bacteria.",
      sources: [wiki("Tempeh")],
    },
    teammates: {
      dishes: ["Mapo tofu", "Chongqing hot pot"],
      answer: "Sichuan pepper",
      wrong: ["White pepper", "Star anise", "Dried ginger"],
      explanation: "Sichuan pepper supplies the citrusy, numbing sensation called málà in mapo tofu and Chongqing hot pot; it is the husk of a Zanthoxylum fruit, not a true peppercorn.",
      sources: [wiki("Sichuan_pepper"), wiki("Mapo_tofu"), wiki("Chongqing_hot_pot")],
    },
    replay: {
      clue: "Chemiser un moule",
      answer: "Line a mold",
      wrong: ["Chill a mold", "Grease a pan", "Unmold a cake"],
      explanation: "Line a mold is the instruction conveyed by chemiser: coat its inside with parchment, jelly, chocolate or ladyfingers before adding the main mixture.",
      sources: [wiki("List_of_cooking_techniques")],
    },
    timeline: {
      events: [
        ["Nicolas Appert publishes his method of preserving food in sealed containers", 1810],
        ["Louis Pasteur patents a heat treatment for wine", 1865],
        ["Clarence Birdseye founds the General Seafood Corporation", 1924],
        ["Tetra Pak is founded in Lund, Sweden", 1951],
      ],
      sources: [wiki("Nicolas_Appert"), wiki("Pasteurization"), wiki("Clarence_Birdseye"), wiki("Tetra_Pak")],
      note: "The four milestones apply heat, sealing or cold to control food spoilage.",
    },
    overtime: {
      prompt: "Which enzyme in fresh pineapple can break down meat proteins—and prevent gelatin from setting?",
      answer: "Bromelain",
      wrong: ["Amylase", "Pectinase", "Lactase"],
      explanation: "Bromelain is a group of protein-digesting enzymes in pineapple. Heating denatures it, so canned pineapple can be used in gelatin desserts while fresh pineapple can keep them from setting.",
      sources: [wiki("Bromelain"), wiki("Gelatin_dessert")],
    },
  }),

  puzzle(142, {
    scout: {
      clue: "A sour, spongy Ethiopian and Eritrean flatbread traditionally fermented from teff. Cooked on one side into a broad pancake, it serves as plate, bread and utensil.",
      answer: "Injera",
      wrong: ["Lahoh", "Dosa", "Appam"],
      explanation: "Injera is a fermented teff flatbread whose bubbles create its characteristic porous surface. Lahoh, dosa and appam are also fermented flatbreads or pancakes, but belong to different regional traditions.",
      sources: [wiki("Injera")],
    },
    teammates: {
      dishes: ["Naan", "Panch phoron"],
      answer: "Nigella seeds",
      wrong: ["Poppy seeds", "Ajwain", "Black sesame"],
      explanation: "Nigella seeds are scattered over many naan breads and are one of the five whole spices in common versions of the Bengali blend panch phoron.",
      sources: [wiki("Nigella_sativa"), wiki("Naan"), wiki("Panch_phoron")],
    },
    replay: {
      clue: "Singer",
      answer: "Dust with flour",
      wrong: ["Whisk until foamy", "Sear until brown", "Season generously"],
      explanation: "Dust with flour is the kitchen meaning of singer: sprinkle flour over sautéed ingredients before adding liquid to help the sauce thicken.",
      sources: [wiki("Roux")],
    },
    timeline: {
      events: [
        ["Louis Pasteur shows that living yeast drives alcoholic fermentation", 1857],
        ["Eduard Buchner demonstrates cell-free fermentation", 1897],
        ["Stamen Grigorov identifies the bacterium central to yogurt fermentation", 1905],
        ["Alexander Fleming observes the antibacterial action of Penicillium mold", 1928],
      ],
      sources: [wiki("Louis_Pasteur"), wiki("Eduard_Buchner"), wiki("Stamen_Grigorov"), wiki("Alexander_Fleming")],
      note: "Buchner's work showed that enzymes could ferment sugar outside intact yeast cells.",
    },
    overtime: {
      prompt: "Which class of enzymes converts starch into smaller sugars during brewing and breadmaking?",
      answer: "Amylase",
      wrong: ["Protease", "Lipase", "Cellulase"],
      explanation: "Amylases cleave starch into shorter carbohydrates and sugars that yeast can ferment. Malted grain supplies abundant amylase in brewing.",
      sources: [wiki("Amylase"), wiki("Mashing")],
    },
  }),

  puzzle(143, {
    scout: {
      clue: "Shanghai-style steamed buns filled with pork and a hot broth created when chilled aspic melts inside the wrapper. They are lifted by the pleated top and eaten carefully from a spoon.",
      answer: "Xiaolongbao",
      wrong: ["Shengjian mantou", "Har gow", "Baozi"],
      explanation: "Xiaolongbao are thin-skinned soup dumplings filled with meat and gelatin-rich stock. Shengjian are pan-fried, har gow contain shrimp, and baozi is a broad category of filled steamed buns.",
      sources: [wiki("Xiaolongbao")],
    },
    teammates: {
      dishes: ["Corn tortillas", "Tamales"],
      answer: "Masa harina",
      wrong: ["Cornstarch", "Polenta", "Semolina"],
      explanation: "Masa harina is dried, ground nixtamalized corn dough. Rehydrated, it forms the masa used for both corn tortillas and many tamales.",
      sources: [wiki("Masa"), wiki("Nixtamalization"), wiki("Tamale")],
    },
    replay: {
      clue: "Chiqueter",
      answer: "Flute a pastry edge",
      wrong: ["Blind-bake a shell", "Brush with egg wash", "Prick a pastry base"],
      explanation: "Flute a pastry edge is the meaning of chiqueter: make small, regular knife cuts around puff pastry to decorate it and help the layers rise evenly.",
      sources: [wiki("Pastry")],
    },
    timeline: {
      events: [
        ["Hobart registers the KitchenAid trademark", 1919],
        ["Stephen Poplawski patents an electric blender", 1922],
        ["Percy Spencer files a patent for microwave cooking", 1945],
        ["Carl Sontheimer introduces the Cuisinart food processor in the United States", 1973],
      ],
      sources: [wiki("KitchenAid"), wiki("Blender"), wiki("Microwave_oven"), wiki("Cuisinart")],
    },
    overtime: {
      prompt: "Which two wheat proteins link together when flour is hydrated and mixed to form gluten?",
      answer: "Gliadin and glutenin",
      wrong: ["Casein and whey", "Actin and myosin", "Albumin and globulin"],
      explanation: "Gliadin and glutenin form gluten together: gliadin contributes extensibility, while glutenin contributes strength and elasticity.",
      sources: [wiki("Gluten"), wiki("Gliadin"), wiki("Glutenin")],
    },
  }),

  puzzle(144, {
    scout: {
      clue: "Small, white South Indian breakfast cakes made from a fermented batter of rice and hulled black gram. They are steamed in round molds and served with sambar and coconut chutney.",
      answer: "Idli",
      wrong: ["Dhokla", "Uttapam", "Paniyaram"],
      explanation: "Idli are steamed fermented rice-and-urad cakes. Dhokla is commonly made from fermented gram or rice batter, uttapam is griddled, and paniyaram cooks in a dimpled pan.",
      sources: [wiki("Idli")],
    },
    teammates: {
      dishes: ["Sambal belacan", "Khao khluk kapi"],
      answer: "Shrimp paste",
      wrong: ["Fish sauce", "Oyster sauce", "Fermented tofu"],
      explanation: "Belacan is the shrimp paste pounded into Malaysian sambal belacan, while Thai khao khluk kapi is fried rice mixed with shrimp paste.",
      sources: [wiki("Shrimp_paste"), wiki("Sambal"), wiki("Khao_khluk_kapi")],
    },
    replay: {
      clue: "Dessécher une panade",
      answer: "Dry the dough over heat",
      wrong: ["Proof the dough slowly", "Chill the dough firmly", "Soak the dough in syrup"],
      explanation: "Dry the dough over heat is the meaning of dessécher for pâte à choux: cook the panade until excess moisture evaporates and a film forms on the pan.",
      sources: [wiki("Choux_pastry")],
    },
    timeline: {
      events: [
        ["Jacob Perkins patents a vapor-compression refrigeration system", 1834],
        ["Carl von Linde patents an improved refrigeration process", 1876],
        ["Frigidaire is founded to manufacture home refrigerators", 1918],
        ["The first US Food Code is published", 1993],
      ],
      sources: [wiki("Jacob_Perkins"), wiki("Carl_von_Linde"), wiki("Frigidaire"), wiki("Food_Code")],
      note: "Mechanical refrigeration transformed cold storage; the Food Code later standardized retail food-safety guidance.",
    },
    overtime: {
      prompt: "Which bacterial species is traditionally used to ferment the sticky Japanese soybeans called nattō?",
      answer: "Bacillus subtilis",
      wrong: ["Lactobacillus delbrueckii", "Acetobacter aceti", "Leuconostoc mesenteroides"],
      explanation: "Nattō is fermented with Bacillus subtilis var. natto, which produces its characteristic sticky polymers and strong aroma.",
      sources: [wiki("Nattō"), wiki("Bacillus_subtilis")],
    },
  }),

  puzzle(145, {
    scout: {
      clue: "A thin, crisp pancake from Nice made with chickpea flour, olive oil and water, traditionally baked in a blazing wood-fired oven and eaten hot with plenty of black pepper.",
      answer: "Socca",
      wrong: ["Farinata", "Pissaladière", "Panisse"],
      explanation: "Socca is Nice's chickpea-flour pancake. Farinata is its Ligurian relative, pissaladière is an onion tart, and panisse is a thicker chickpea preparation cut and fried.",
      sources: [wiki("Farinata"), wiki("Cuisine_of_Nice")],
    },
    teammates: {
      dishes: ["Muhammara", "Kisir"],
      answer: "Pomegranate molasses",
      wrong: ["Date syrup", "Tamarind concentrate", "Carob molasses"],
      explanation: "Pomegranate molasses provides tart fruitiness in Levantine muhammara and in many versions of the Turkish bulgur salad kisir.",
      sources: [wiki("Pomegranate_molasses"), wiki("Muhammara"), wiki("Kısır")],
    },
    replay: {
      clue: "Abaisser une pâte",
      answer: "Roll out dough",
      wrong: ["Fold dough inward", "Score dough deeply", "Glaze dough lightly"],
      explanation: "Roll out dough is the meaning of abaisser: use a pin to reach the required thickness; the resulting sheet is an abaisse.",
      sources: [wiki("Rolling_pin")],
    },
    timeline: {
      events: [
        ["Otto Rohwedder patents a bread-slicing machine", 1928],
        ["Wonder Bread begins selling pre-sliced loaves nationwide", 1930],
        ["The Chorleywood bread process is developed", 1961],
        ["Matsushita releases the first fully automatic home bread machine", 1986],
      ],
      sources: [wiki("Sliced_bread"), wiki("Wonder_Bread"), wiki("Chorleywood_bread_process"), wiki("Bread_machine")],
    },
    overtime: {
      prompt: "What is aquafaba, the foam-forming vegan substitute often whipped in place of egg white?",
      answer: "Legume cooking liquid",
      wrong: ["Almond milk solids", "Fermented rice water", "Coconut cream fat"],
      explanation: "Legume cooking liquid is aquafaba, most often the liquid in a can of chickpeas. Dissolved proteins and carbohydrates let it foam and emulsify.",
      sources: [wiki("Aquafaba")],
    },
  }),

  puzzle(146, {
    scout: {
      clue: "A celebratory Mexican sauce of dried chiles, nuts, seeds, spices and sometimes chocolate, associated with Puebla and commonly served over turkey or chicken.",
      answer: "Mole poblano",
      wrong: ["Pipían verde", "Adobo rojo", "Salsa macha"],
      explanation: "Mole poblano is Puebla's complex dark mole, built from chiles, aromatics, seeds, nuts and spices; chocolate is one component, not the sauce's defining flavor.",
      sources: [wiki("Mole_(sauce)")],
    },
    teammates: {
      dishes: ["Panna cotta", "Aspic"],
      answer: "Gelatin",
      wrong: ["Agar", "Pectin", "Carrageenan"],
      explanation: "Gelatin softly sets panna cotta and forms the savory meat-jelly structure of aspic.",
      sources: [wiki("Gelatin"), wiki("Panna_cotta"), wiki("Aspic")],
    },
    replay: {
      clue: "Torréfier",
      answer: "Roast to develop flavor",
      wrong: ["Simmer under a lid", "Freeze to set firmly", "Whip to incorporate air"],
      explanation: "Roast to develop flavor is the meaning of torréfier: apply dry heat to nuts, spices, coffee or cocoa to brown them and build aroma.",
      sources: [wiki("Roasting_(cooking)")],
    },
    timeline: {
      events: [
        ["Coenraad van Houten patents his cocoa press", 1828],
        ["J. S. Fry & Sons creates a moldable chocolate bar", 1847],
        ["Rodolphe Lindt develops the conching process", 1879],
        ["Ruby chocolate is introduced publicly", 2017],
      ],
      sources: [wiki("Coenraad_Johannes_van_Houten"), wiki("J._S._Fry_&_Sons,_Ltd."), wiki("Rodolphe_Lindt"), wiki("Ruby_chocolate")],
    },
    overtime: {
      prompt: "Which cocoa-butter crystal form is chiefly sought when tempering chocolate for gloss, snap and contraction?",
      answer: "Form V",
      wrong: ["Form I", "Form III", "Form VI"],
      explanation: "Well-tempered chocolate is dominated by stable Form V crystals. Form VI is more stable thermodynamically but tends to develop slowly during storage and is associated with fat bloom.",
      sources: [wiki("Chocolate"), wiki("Tempering_(metallurgy)")],
    },
  }),

  puzzle(147, {
    scout: {
      clue: "A wheel or half-wheel of Alpine cheese heated at the cut face, then scraped as it melts over potatoes, cornichons and cured meats. Its name comes from the French verb 'to scrape.'",
      answer: "Raclette",
      wrong: ["Fondue", "Tartiflette", "Aligot"],
      explanation: "Raclette names both the cheese and the meal in which its melted face is scraped onto accompaniments. Fondue is a melted-cheese pot, tartiflette a baked casserole, and aligot a cheese-rich potato purée.",
      sources: [wiki("Raclette")],
    },
    teammates: {
      dishes: ["Choucroute garnie", "Gin"],
      answer: "Juniper berries",
      wrong: ["Caraway seeds", "Coriander seeds", "Allspice berries"],
      explanation: "Juniper berries commonly season Alsatian choucroute garnie, while juniper is the legally defining botanical flavor of gin.",
      sources: [wiki("Juniper_berry"), wiki("Choucroute_garnie"), wiki("Gin")],
    },
    replay: {
      clue: "Monder une tomate",
      answer: "Peel after blanching",
      wrong: ["Seed before roasting", "Salt before slicing", "Purée after simmering"],
      explanation: "Peel after blanching is the meaning of monder: loosen a tomato's skin briefly in boiling water, cool it and peel it away.",
      sources: [wiki("Blanching_(cooking)")],
    },
    timeline: {
      events: [
        ["Christian D. A. Hansen begins commercial production of standardized rennet", 1874],
        ["James L. Kraft receives a patent for processed cheese", 1916],
        ["Roquefort becomes France's first cheese protected by an appellation of origin", 1925],
        ["Parmigiano Reggiano gains European protected designation of origin status", 1996],
      ],
      sources: [wiki("Chr._Hansen"), wiki("Processed_cheese"), wiki("Roquefort"), wiki("Parmigiano_Reggiano")],
    },
    overtime: {
      prompt: "Which milk-clotting enzyme is the principal active component of traditional calf rennet?",
      answer: "Chymosin",
      wrong: ["Pepsin", "Papain", "Trypsin"],
      explanation: "Chymosin specifically cleaves kappa-casein, allowing casein micelles to aggregate into curds. Calf rennet contains chymosin along with smaller amounts of other enzymes.",
      sources: [wiki("Chymosin"), wiki("Rennet")],
    },
  }),

  puzzle(148, {
    scout: {
      clue: "A Japanese handful of rice shaped into a triangle or ball, often wrapped in nori and filled with salted salmon, umeboshi or tuna mayonnaise. It is a portable staple of lunch boxes and convenience stores.",
      answer: "Onigiri",
      wrong: ["Inarizushi", "Nigiri", "Onigirazu"],
      explanation: "Onigiri is seasoned or filled rice shaped for portable eating. It is not necessarily sushi because its rice is usually salted rather than dressed with sushi vinegar.",
      sources: [wiki("Onigiri")],
    },
    teammates: {
      dishes: ["Dorayaki", "Anpan"],
      answer: "Red bean paste",
      wrong: ["Lotus seed paste", "Chestnut paste", "Black sesame paste"],
      explanation: "Sweet red bean paste, usually made from azuki beans and called anko in Japan, fills both dorayaki pancakes and anpan buns.",
      sources: [wiki("Red_bean_paste"), wiki("Dorayaki"), wiki("Anpan")],
    },
    replay: {
      clue: "Fleurer le plan de travail",
      answer: "Lightly dust the work surface",
      wrong: ["Oil the work surface", "Scrape the work surface", "Warm the work surface"],
      explanation: "Lightly dust the work surface is the meaning of fleurer: scatter a thin film of flour to prevent sticking without incorporating too much.",
      sources: [wiki("Flour")],
    },
    timeline: {
      events: [
        ["The International Rice Research Institute is founded", 1960],
        ["IRRI releases the high-yielding rice variety IR8", 1966],
        ["Golden Rice is first described in Science", 2000],
        ["An international consortium publishes a draft rice genome sequence", 2002],
      ],
      sources: [wiki("International_Rice_Research_Institute"), wiki("IR8"), wiki("Golden_rice"), wiki("Rice_genomics")],
    },
    overtime: {
      prompt: "What process reorganizes gelatinized starch molecules as cooked rice or bread cools, firming the texture and contributing to staling?",
      answer: "Starch retrogradation",
      wrong: ["Caramelization", "Dextrinization", "Protein denaturation"],
      explanation: "During starch retrogradation, amylose and amylopectin chains reassociate into more ordered structures. Reheating can temporarily reverse part of the firming.",
      sources: [wiki("Retrogradation_(starch)"), wiki("Staling")],
    },
  }),

  puzzle(149, {
    scout: {
      clue: "A very thin oval of dough spread with minced meat, tomato, pepper and herbs, baked quickly and served with lemon and parsley. Its name is often mistranslated as 'Turkish pizza.'",
      answer: "Lahmacun",
      wrong: ["Pide", "Manakish", "Gözleme"],
      explanation: "Lahmacun is a thin flatbread baked with a finely minced meat topping. Pide is boat-shaped, manakish commonly carries za'atar or cheese, and gözleme is a filled griddled flatbread.",
      sources: [wiki("Lahmacun")],
    },
    teammates: {
      dishes: ["Ghormeh sabzi", "Kabsa"],
      answer: "Dried lime",
      wrong: ["Preserved lemon", "Tamarind", "Sumac"],
      explanation: "Whole or pierced dried limes, called limu omani or loomi, lend a fermented citrus bitterness to Persian ghormeh sabzi and many Gulf versions of kabsa.",
      sources: [wiki("Dried_lime"), wiki("Ghormeh_sabzi"), wiki("Kabsa")],
    },
    replay: {
      clue: "Clarifier un bouillon",
      answer: "Remove suspended impurities",
      wrong: ["Reduce until syrupy", "Thicken with starch", "Enrich with cream"],
      explanation: "Remove suspended impurities is the goal of clarifying a broth, traditionally by trapping the particles in an egg-white raft to leave a clear consommé.",
      sources: [wiki("Consommé")],
    },
    timeline: {
      events: [
        ["Hans Christian Ørsted isolates piperine from black pepper", 1819],
        ["John Clough Thresh isolates capsaicin in crystalline form", 1876],
        ["Wilbur Scoville devises his organoleptic test for chile heat", 1912],
        ["David Julius and colleagues identify the capsaicin receptor later named TRPV1", 1997],
      ],
      sources: [wiki("Piperine"), wiki("Capsaicin"), wiki("Scoville_scale"), wiki("David_Julius")],
    },
    overtime: {
      prompt: "Which aromatic compound is the dominant terpene in the oil of most citrus peels?",
      answer: "Limonene",
      wrong: ["Eugenol", "Menthol", "Vanillin"],
      explanation: "Limonene is abundant in citrus peel oil and supplies its characteristic bright aroma. Eugenol is associated with cloves, menthol with mint and vanillin with vanilla.",
      sources: [wiki("Limonene"), wiki("Citrus")],
    },
  }),

  puzzle(150, {
    scout: {
      clue: "Chewy Korean cylinders of rice cake simmered in a glossy red sauce commonly made with gochujang, often joined by fish cakes and boiled eggs. A street-food favorite whose name means 'stir-fried rice cake.'",
      answer: "Tteokbokki",
      wrong: ["Japchae", "Sundubu-jjigae", "Dak-galbi"],
      explanation: "Tteokbokki is Korean rice cakes cooked in a spicy-sweet sauce. Japchae is glass noodles, sundubu-jjigae is soft-tofu stew, and dak-galbi is stir-fried chicken.",
      sources: [wiki("Tteokbokki")],
    },
    teammates: {
      dishes: ["Pakora", "Socca"],
      answer: "Chickpea flour",
      wrong: ["Rice flour", "Lentil flour", "Buckwheat flour"],
      explanation: "Pakora batter is commonly made from chickpea flour, called besan, and socca is a Niçoise pancake made from chickpea flour, water and olive oil.",
      sources: [wiki("Gram_flour"), wiki("Pakora"), wiki("Farinata")],
    },
    replay: {
      clue: "Trousser une volaille",
      answer: "Truss a bird",
      wrong: ["Debone a bird", "Baste a bird", "Carve a bird"],
      explanation: "Truss a bird is the meaning of trousser: tie it into a compact shape before roasting so its wings and legs stay close to the body.",
      sources: [wiki("Trussing_needle")],
    },
    timeline: {
      events: [
        ["The Carlsberg Laboratory isolates a pure culture of lager yeast", 1883],
        ["William Painter patents the crown cork bottle cap", 1892],
        ["Krueger's Finest Beer becomes the first canned beer sold commercially", 1935],
        ["The Campaign for Real Ale is founded", 1971],
      ],
      sources: [wiki("Carlsberg_Laboratory"), wiki("Crown_cork"), wiki("Beer_can"), wiki("Campaign_for_Real_Ale")],
    },
    overtime: {
      prompt: "Which milk protein helps lift fat-soluble capsaicin from the mouth, making dairy more effective than water after a hot chile?",
      answer: "Casein",
      wrong: ["Gluten", "Albumin", "Collagen"],
      explanation: "Casein proteins can surround and help disperse capsaicin, while water does little to dissolve the nonpolar compound.",
      sources: [wiki("Casein"), wiki("Capsaicin")],
    },
  }),
];
