import { puzzle, wiki } from "./builders";

export const PUZZLES_131_140 = [
  puzzle(131, {
    scout: {
      clue: "A small fluted pastry from Bordeaux with a deeply caramelized, almost black crust and a soft custardy center scented with vanilla and rum. Traditional molds are copper.",
      answer: "Canelé",
      wrong: ["Financier", "Madeleine", "Kouign-amann"],
      explanation: "Canelé is the fluted Bordeaux pastry with a dark caramelized shell and custard-like center. Financiers and madeleines are small cakes, while kouign-amann is laminated bread dough.",
      sources: [wiki("Canelé")],
    },
    teammates: {
      dishes: ["Black Forest gateau", "Cherries Jubilee"],
      answer: "Kirsch",
      wrong: ["Amaretto", "Grand Marnier", "Dark rum"],
      explanation: "Kirsch, a clear cherry spirit, flavors both Black Forest gateau and the sauce traditionally used for Cherries Jubilee.",
      sources: [wiki("Kirsch"), wiki("Black_Forest_gateau"), wiki("Cherries_jubilee")],
    },
    replay: {
      clue: "Pâte à choux",
      answer: "Cabbage paste",
      wrong: ["Cream dough", "Puffed pastry", "Cooked batter"],
      explanation: "Pâte à choux literally means 'cabbage paste,' named for the cabbage-like shape of baked choux buns.",
      sources: [wiki("Choux_pastry")],
    },
    timeline: {
      events: [
        ["Coenraad van Houten patents a hydraulic cocoa press", 1828],
        ["J. S. Fry & Sons produces a moldable chocolate bar", 1847],
        ["Daniel Peter develops milk chocolate", 1875],
        ["Rodolphe Lindt develops the conching process", 1879],
      ],
      sources: [wiki("Coenraad_Johannes_van_Houten"), wiki("J._S._Fry_&_Sons"), wiki("Daniel_Peter"), wiki("Rodolphe_Lindt")],
    },
    overtime: {
      prompt: "Canelés are the signature pastry of which French city?",
      answer: "Bordeaux",
      wrong: ["Lyon", "Nantes", "Toulouse"],
      explanation: "Bordeaux is the home of the canelé, whose modern name and fluted form are closely associated with the city's pastry tradition.",
      sources: [wiki("Canelé")],
    },
  }),

  puzzle(132, {
    scout: {
      clue: "A Chinese festival pastry pressed in a decorative mold, usually round, with a thin skin around dense lotus-seed or red-bean paste; some versions enclose salted duck-egg yolks.",
      answer: "Mooncake",
      wrong: ["Wife cake", "Pineapple cake", "Sachima"],
      explanation: "Mooncakes are molded pastries exchanged during the Mid-Autumn Festival. Wife cakes have flaky pastry, pineapple cakes are Taiwanese shortcrust sweets, and sachima is made from fried batter strands.",
      sources: [wiki("Mooncake")],
    },
    teammates: {
      dishes: ["Panettone", "Sfogliatelle"],
      answer: "Candied citron",
      wrong: ["Dried apricot", "Glacé cherries", "Candied ginger"],
      explanation: "Candied citron is a traditional fruit in panettone and in the sweet ricotta-semolina filling of sfogliatelle.",
      sources: [wiki("Panettone"), wiki("Sfogliatella"), wiki("Citron")],
    },
    replay: {
      clue: "Crème pâtissière",
      answer: "Pastry cream",
      wrong: ["Whipped cream", "Burnt cream", "Fresh cream"],
      explanation: "Crème pâtissière means 'pastry cream,' the starch-thickened custard used in éclairs, fruit tarts, and many layered pastries.",
      sources: [wiki("Custard")],
    },
    timeline: {
      events: [
        ["John Cadbury opens his tea and cocoa shop in Birmingham", 1824],
        ["McVitie's begins as a provision shop in Edinburgh", 1830],
        ["Jonathan Dodgson Carr establishes Carr's bakery in Carlisle", 1831],
        ["William and Robert Jacob open a biscuit bakery in Waterford", 1851],
      ],
      sources: [wiki("Cadbury"), wiki("McVitie's"), wiki("Carr's"), wiki("Jacob's")],
    },
    overtime: {
      prompt: "Mooncakes are traditionally exchanged for which annual celebration?",
      answer: "Mid-Autumn Festival",
      wrong: ["Dragon Boat Festival", "Lantern Festival", "Qingming Festival"],
      explanation: "The Mid-Autumn Festival is the harvest celebration most closely associated with giving and eating mooncakes.",
      sources: [wiki("Mid-Autumn_Festival"), wiki("Mooncake")],
    },
  }),

  puzzle(133, {
    scout: {
      clue: "A Russian layer cake built from many thin honey-flavored cake rounds and a tangy cream filling. After resting overnight, the crisp layers soften into a sliceable whole.",
      answer: "Medovik",
      wrong: ["Napoleon cake", "Ptichye moloko", "Prague cake"],
      explanation: "Medovik is the Russian honey layer cake whose name derives from med, meaning honey. Napoleon cake uses puff pastry, while ptichye moloko and Prague cake have different sponge-based structures.",
      sources: [wiki("Medovik")],
    },
    teammates: {
      dishes: ["Stollen", "Marzipan"],
      answer: "Ground almonds",
      wrong: ["Ground hazelnuts", "Ground walnuts", "Ground pistachios"],
      explanation: "Ground almonds form marzipan and also make the marzipan rope enclosed by many versions of German stollen.",
      sources: [wiki("Stollen"), wiki("Marzipan")],
    },
    replay: {
      clue: "Sucre filé",
      answer: "Spun sugar",
      wrong: ["Powdered sugar", "Boiled syrup", "Sugar glaze"],
      explanation: "Sucre filé means 'spun sugar,' fine strands of cooked sugar drawn into nests, cages, and other decorations.",
      sources: [wiki("Spun_sugar")],
    },
    timeline: {
      events: [
        ["Mrs Beeton's Book of Household Management is published as a volume", 1861],
        ["The Boston Cooking-School Cook Book is first published", 1896],
        ["The first edition of Larousse Gastronomique appears", 1938],
        ["Mastering the Art of French Cooking is first published", 1961],
      ],
      sources: [
        wiki("Mrs_Beeton's_Book_of_Household_Management"),
        wiki("Boston_Cooking-School_Cook_Book"),
        wiki("Larousse_Gastronomique"),
        wiki("Mastering_the_Art_of_French_Cooking"),
      ],
    },
    overtime: {
      prompt: "Which fat is repeatedly folded into dough to create the separated layers of classic puff pastry?",
      answer: "Butter",
      wrong: ["Lard", "Olive oil", "Cocoa butter"],
      explanation: "Butter is enclosed in the détrempe and repeatedly rolled and folded; its water turns to steam while its fat keeps the puff-pastry layers separate.",
      sources: [wiki("Puff_pastry"), wiki("Laminated_dough")],
    },
  }),

  puzzle(134, {
    scout: {
      clue: "A Levantine dessert of crisp or soft shredded pastry layered with stretchy cheese, soaked in scented syrup, and often colored orange and topped with pistachios.",
      answer: "Knafeh",
      wrong: ["Baklava", "Qatayef", "Basbousa"],
      explanation: "Knafeh combines kataifi-like pastry, cheese, and syrup. Baklava layers phyllo and nuts, qatayef are filled pancakes, and basbousa is a semolina cake.",
      sources: [wiki("Knafeh")],
    },
    teammates: {
      dishes: ["Ma'amoul", "Sticky toffee pudding"],
      answer: "Dates",
      wrong: ["Prunes", "Figs", "Raisins"],
      explanation: "Dates are a traditional filling for ma'amoul and are cooked into the sponge of sticky toffee pudding.",
      sources: [wiki("Ma'amoul"), wiki("Sticky_toffee_pudding"), wiki("Date_palm")],
    },
    replay: {
      clue: "Pain au chocolat",
      answer: "Chocolate bread",
      wrong: ["Chocolate roll", "Cocoa pastry", "Sweet loaf"],
      explanation: "Pain au chocolat literally means 'chocolate bread,' though the item is a laminated viennoiserie wrapped around chocolate batons.",
      sources: [wiki("Pain_au_chocolat")],
    },
    timeline: {
      events: [
        ["Peach Melba is created for singer Nellie Melba", 1892],
        ["Pearle Wait trademarks his gelatin dessert as Jell-O", 1897],
        ["Clarence Crane creates Life Savers candy", 1912],
        ["Frank Epperson patents his frozen ice pop", 1923],
      ],
      sources: [wiki("Peach_Melba"), wiki("Jell-O"), wiki("Life_Savers"), wiki("Popsicle")],
    },
    overtime: {
      prompt: "Mochi is made from which type of rice, traditionally pounded after steaming?",
      answer: "Glutinous rice",
      wrong: ["Basmati rice", "Arborio rice", "Wild rice"],
      explanation: "Glutinous rice, especially Japanese mochigome, supplies the sticky starch structure of mochi; despite its name, it contains no gluten.",
      sources: [wiki("Mochi"), wiki("Glutinous_rice")],
    },
  }),

  puzzle(135, {
    scout: {
      clue: "A Brazilian party sweet made by cooking sweetened condensed milk with cocoa and butter, then rolling the cooled mixture into balls and coating them with chocolate sprinkles.",
      answer: "Brigadeiro",
      wrong: ["Beijinho", "Cajuzinho", "Quindim"],
      explanation: "Brigadeiro is Brazil's cocoa-and-condensed-milk confection. Beijinho is coconut-based, cajuzinho is commonly peanut-based, and quindim is a baked yolk-and-coconut custard.",
      sources: [wiki("Brigadeiro")],
    },
    teammates: {
      dishes: ["Opera cake", "Tiramisu"],
      answer: "Coffee syrup",
      wrong: ["Caramel sauce", "Berry coulis", "Vanilla custard"],
      explanation: "Coffee syrup soaks the almond sponge layers of opera cake and the ladyfingers used to assemble tiramisu.",
      sources: [wiki("Opera_cake"), wiki("Tiramisu"), wiki("Coffee")],
    },
    replay: {
      clue: "Blanc-manger",
      answer: "White dish",
      wrong: ["Milk pudding", "Blank meal", "Pale cream"],
      explanation: "Blanc-manger literally means 'white dish'; the modern dessert is a pale molded pudding related to blancmange.",
      sources: [wiki("Blancmange")],
    },
    timeline: {
      events: [
        ["David Sprüngli-Schwarz and his son found the business that becomes Lindt & Sprüngli", 1845],
        ["Henri Nestlé establishes his company", 1866],
        ["Milton S. Hershey establishes the Hershey Chocolate Company", 1894],
        ["Pietro Ferrero founds the company that becomes Ferrero", 1946],
      ],
      sources: [wiki("Lindt"), wiki("Nestlé"), wiki("The_Hershey_Company"), wiki("Ferrero_SpA")],
    },
    overtime: {
      prompt: "What chocolate ingredient gives brigadeiro its characteristic flavor and brown color?",
      answer: "Cocoa powder",
      wrong: ["Cacao nibs", "Chocolate liqueur", "Carob powder"],
      explanation: "Cocoa powder is cooked with condensed milk and butter to make the classic chocolate brigadeiro mixture.",
      sources: [wiki("Brigadeiro"), wiki("Cocoa_solids")],
    },
  }),

  puzzle(136, {
    scout: {
      clue: "A Hungarian sweet bread wound around a cylinder, coated in sugar, and roasted until its outside caramelizes into a crisp hollow spiral, often finished with cinnamon or walnuts.",
      answer: "Kürtőskalács",
      wrong: ["Trdelník", "Baumkuchen", "Kalács"],
      explanation: "Kürtőskalács is the Hungarian and Transylvanian chimney cake baked on a spit. Trdelník is a related Czech and Slovak pastry, baumkuchen is layered cake, and kalács is a braided enriched bread.",
      sources: [wiki("Kürtőskalács")],
    },
    teammates: {
      dishes: ["Mochi", "Butter mochi"],
      answer: "Glutinous rice flour",
      wrong: ["Tapioca starch", "Potato starch", "Cake flour"],
      explanation: "Glutinous rice flour provides the chewy structure of flour-based mochi and Hawaiian butter mochi.",
      sources: [wiki("Mochi"), wiki("Butter_mochi"), wiki("Glutinous_rice_flour")],
    },
    replay: {
      clue: "Quatre-quarts",
      answer: "Four quarters",
      wrong: ["Four layers", "Quarter cake", "Four corners"],
      explanation: "Quatre-quarts means 'four quarters,' because the Breton pound cake uses equal weights of flour, sugar, butter, and eggs.",
      sources: [wiki("Pound_cake")],
    },
    timeline: {
      events: [
        ["Hobart Manufacturing produces electric stand mixers for commercial use", 1908],
        ["KitchenAid introduces its first household stand mixer", 1919],
        ["Sunbeam introduces the Mixmaster electric mixer", 1930],
        ["The first commercial microwave oven, the Radarange, is introduced", 1947],
      ],
      sources: [wiki("Mixer_(appliance)"), wiki("KitchenAid"), wiki("Sunbeam_Products"), wiki("Microwave_oven")],
    },
    overtime: {
      prompt: "The name kürtőskalács refers to the pastry's resemblance to what object?",
      answer: "A stovepipe",
      wrong: ["A wagon wheel", "A church bell", "A beehive"],
      explanation: "A stovepipe is the object evoked by kürtő, the Hungarian word for the chimney-like pipe whose shape the hollow pastry resembles.",
      sources: [wiki("Kürtőskalács")],
    },
  }),

  puzzle(137, {
    scout: {
      clue: "A syrup-soaked semolina cake found across the Middle East, baked in a tray and cut into diamonds or squares, often with a blanched almond set into each piece.",
      answer: "Basbousa",
      wrong: ["Baklava", "Knafeh", "Qatayef"],
      explanation: "Basbousa is the Arabic semolina cake soaked in syrup. Baklava layers phyllo and nuts, knafeh combines pastry with cheese, and qatayef are stuffed pancakes.",
      sources: [wiki("Basbousa")],
    },
    teammates: {
      dishes: ["Pavlova", "Red velvet cake"],
      answer: "Vinegar",
      wrong: ["Lemon extract", "Cream of tartar", "Corn syrup"],
      explanation: "Vinegar helps stabilize pavlova's meringue and is the acid that reacts with baking soda in traditional red velvet cake recipes.",
      sources: [wiki("Pavlova_(dessert)"), wiki("Red_velvet_cake"), wiki("Vinegar")],
    },
    replay: {
      clue: "Chausson aux pommes",
      answer: "Apple slipper",
      wrong: ["Apple pocket", "Apple turnover", "Apple shoe"],
      explanation: "Chausson aux pommes literally means 'apple slipper,' the French name for a puff-pastry turnover filled with apple.",
      sources: [wiki("Turnover_(food)")],
    },
    timeline: {
      events: [
        ["The Washburn Crosby Company creates the Betty Crocker persona", 1921],
        ["P. Duff and Sons patents a dehydrated cake mix", 1933],
        ["General Mills introduces Betty Crocker cake mixes", 1947],
        ["The first Pillsbury Bake-Off takes place", 1949],
      ],
      sources: [wiki("Betty_Crocker"), wiki("Cake_mix"), wiki("General_Mills"), wiki("Pillsbury_Bake-Off")],
    },
    overtime: {
      prompt: "Which fragrant distillate commonly scents the syrup poured over basbousa?",
      answer: "Orange blossom water",
      wrong: ["Rose hip syrup", "Vanilla essence", "Almond milk"],
      explanation: "Orange blossom water is a common aromatic for the simple syrup that soaks basbousa, although rose water is another regional choice.",
      sources: [wiki("Basbousa"), wiki("Orange_flower_water")],
    },
  }),

  puzzle(138, {
    scout: {
      clue: "A Swedish dome cake layered with sponge, pastry cream, and whipped cream beneath a smooth green marzipan covering, usually finished with a pink marzipan rose.",
      answer: "Prinsesstårta",
      wrong: ["Kladdkaka", "Toscakaka", "Budapest roll"],
      explanation: "Prinsesstårta, or princess cake, is the green marzipan-covered Swedish layer cake. Kladdkaka is a sticky chocolate cake, toscakaka has an almond-caramel top, and Budapest roll is a nut-meringue roulade.",
      sources: [wiki("Princess_cake")],
    },
    teammates: {
      dishes: ["Genoise", "Pão de ló"],
      answer: "Whole eggs",
      wrong: ["Egg whites only", "Egg yolks only", "Powdered egg"],
      explanation: "Whole eggs are whipped to aerate both genoise and pão de ló; neither classic sponge depends on chemical leavening for its main lift.",
      sources: [wiki("Genoise"), wiki("Pão_de_ló"), wiki("Foam_cake")],
    },
    replay: {
      clue: "Biscuit roulé",
      answer: "Rolled sponge",
      wrong: ["Twisted biscuit", "Round cookie", "Layered cake"],
      explanation: "Biscuit roulé means 'rolled sponge,' a thin flexible sponge cake spread with filling and coiled into a roulade.",
      sources: [wiki("Swiss_roll")],
    },
    timeline: {
      events: [
        ["Louis Ernest Ladurée establishes his bakery in Paris", 1862],
        ["Magnolia Bakery opens in New York City", 1996],
        ["Dominique Ansel opens his bakery in New York City", 2011],
        ["Dominique Ansel begins selling the Cronut", 2013],
      ],
      sources: [wiki("Ladurée"), wiki("Magnolia_Bakery"), wiki("Dominique_Ansel"), wiki("Cronut")],
    },
    overtime: {
      prompt: "Prinsesstårta is a classic celebration cake from which country?",
      answer: "Sweden",
      wrong: ["Norway", "Denmark", "Finland"],
      explanation: "Sweden is the home of prinsesstårta, named after three Swedish princesses who were said to favor the cake.",
      sources: [wiki("Princess_cake")],
    },
  }),

  puzzle(139, {
    scout: {
      clue: "A South African baked sponge enriched with apricot jam and a little vinegar, then drenched while hot with a buttery cream sauce and served warm with custard or ice cream.",
      answer: "Malva pudding",
      wrong: ["Cape brandy pudding", "Melktert", "Koeksisters"],
      explanation: "Malva pudding is the warm, sauce-soaked South African sponge. Cape brandy pudding is date-based, melktert is a milk tart, and koeksisters are syrup-soaked plaited doughnuts.",
      sources: [wiki("Malva_pudding")],
    },
    teammates: {
      dishes: ["Turkish delight", "Lemon meringue pie"],
      answer: "Cornstarch",
      wrong: ["Gelatin", "Agar", "Pectin"],
      explanation: "Cornstarch forms the gel structure of traditional Turkish delight and thickens the lemon filling beneath a lemon meringue pie.",
      sources: [wiki("Turkish_delight"), wiki("Lemon_meringue_pie"), wiki("Corn_starch")],
    },
    replay: {
      clue: "Puits d'amour",
      answer: "Well of love",
      wrong: ["Fountain of cream", "Lover's pastry", "Sweetheart tart"],
      explanation: "Puits d'amour means 'well of love,' a French pastry whose hollow center is filled with cream or preserves.",
      sources: [wiki("Puits_d'amour")],
    },
    timeline: {
      events: [
        ["Nancy Johnson patents a hand-cranked ice-cream freezer", 1843],
        ["The ice-cream cone is popularized at the St. Louis World's Fair", 1904],
        ["Frank Epperson receives a patent for his frozen ice pop", 1923],
        ["The first Dairy Queen store opens in Joliet, Illinois", 1940],
      ],
      sources: [wiki("Nancy_Maria_Donaldson_Johnson"), wiki("Ice_cream_cone"), wiki("Popsicle"), wiki("Dairy_Queen")],
    },
    overtime: {
      prompt: "Malva pudding belongs to the dessert tradition of which country?",
      answer: "South Africa",
      wrong: ["Australia", "New Zealand", "Namibia"],
      explanation: "South Africa is the origin and cultural home of malva pudding, now a standard restaurant and home-baked dessert there.",
      sources: [wiki("Malva_pudding"), wiki("South_African_cuisine")],
    },
  }),

  puzzle(140, {
    scout: {
      clue: "A Dutch treat made by sandwiching cinnamon-scented caramel syrup between two very thin patterned waffle rounds, traditionally warmed over a cup of coffee or tea.",
      answer: "Stroopwafel",
      wrong: ["Pizzelle", "Krumkake", "Lacquemant waffle"],
      explanation: "Stroopwafel is the Dutch syrup waffle associated with Gouda. Pizzelle are Italian anise wafers, krumkake are Norwegian rolled wafers, and lacquemant waffles are a Belgian syrup-filled relative.",
      sources: [wiki("Stroopwafel")],
    },
    teammates: {
      dishes: ["Nanaimo bars", "Lamingtons"],
      answer: "Desiccated coconut",
      wrong: ["Toasted oats", "Almond meal", "Cocoa nibs"],
      explanation: "Desiccated coconut is mixed into the crumb base of Nanaimo bars and coats the chocolate-dipped exterior of lamingtons.",
      sources: [wiki("Nanaimo_bar"), wiki("Lamington"), wiki("Dried_coconut")],
    },
    replay: {
      clue: "Pâte sablée",
      answer: "Sandy dough",
      wrong: ["Salted dough", "Crumb dough", "Dry pastry"],
      explanation: "Pâte sablée means 'sandy dough,' describing the crumbly texture of this rich French shortcrust pastry.",
      sources: [wiki("Shortcrust_pastry")],
    },
    timeline: {
      events: [
        ["Charles and Max Fleischmann begin producing compressed yeast in the United States", 1868],
        ["Otto Rohwedder's bread-slicing machine first slices loaves commercially", 1928],
        ["The Chorleywood bread process is developed in Britain", 1961],
        ["Matsushita releases the first fully automatic home bread-making machine", 1986],
      ],
      sources: [wiki("Fleischmann's_Yeast"), wiki("Sliced_bread"), wiki("Chorleywood_bread_process"), wiki("Bread_machine")],
    },
    overtime: {
      prompt: "Stroopwafels originated in which Dutch city, also famous for a namesake cheese?",
      answer: "Gouda",
      wrong: ["Delft", "Leiden", "Utrecht"],
      explanation: "Gouda is credited as the birthplace of the stroopwafel in the early nineteenth century and also lends its name to Gouda cheese.",
      sources: [wiki("Stroopwafel"), wiki("Gouda,_South_Holland")],
    },
  }),
];
