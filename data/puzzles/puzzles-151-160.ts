import { puzzle, wiki } from "./builders";

export const PUZZLES_151_160 = [
  puzzle(151, {
    scout: {
      clue: "Rice, brown lentils, macaroni and chickpeas piled into one bowl, then covered with spicy tomato sauce, garlicky vinegar and crisp fried onions. This thrifty street food is widely treated as Egypt's national dish.",
      answer: "Koshari",
      wrong: ["Mujaddara", "Ful medames", "Fatteh"],
      explanation: "Koshari is Egypt's layered mixture of rice, lentils, pasta and chickpeas with tomato sauce and fried onions. Mujaddara has lentils and rice but no pasta, ful medames centers on fava beans, and fatteh layers bread with legumes or meat.",
      sources: [wiki("Koshary")],
    },
    teammates: {
      dishes: ["Tabbouleh", "Chimichurri"],
      answer: "Parsley",
      wrong: ["Cilantro", "Mint", "Oregano"],
      explanation: "Parsley is the abundant green herb in Levantine tabbouleh and the fresh base of Argentine chimichurri. Mint may join tabbouleh and oregano may season chimichurri, but parsley anchors both.",
      sources: [wiki("Tabbouleh"), wiki("Chimichurri"), wiki("Parsley")],
    },
    replay: {
      clue: "Chouquette",
      answer: "Little cabbage",
      wrong: ["Sugar puff", "Tiny pastry", "Sweet pearl"],
      explanation: "Chouquette means 'little cabbage': it is a bite-size, hollow choux-pastry puff scattered with crunchy pearl sugar before baking.",
      sources: [wiki("Chouquette"), wiki("Choux_pastry")],
    },
    timeline: {
      events: [
        ["The Food and Agriculture Organization is founded", 1945],
        ["The United Nations establishes the World Food Programme", 1961],
        ["The Consultative Group on International Agricultural Research is established", 1971],
        ["The Svalbard Global Seed Vault opens", 2008],
      ],
      note: "Together, these milestones trace international efforts to fight hunger, improve crops and preserve agricultural diversity.",
      sources: [
        wiki("Food_and_Agriculture_Organization"),
        wiki("World_Food_Programme"),
        wiki("CGIAR"),
        wiki("Svalbard_Global_Seed_Vault"),
      ],
    },
    overtime: {
      prompt: "Which tiny, quick-cooking West African grain, also called acha, comes from the grass Digitaria exilis?",
      answer: "Fonio",
      wrong: ["Teff", "Freekeh", "Amaranth"],
      explanation: "Fonio, also called acha, is a tiny West African cereal harvested from Digitaria grasses; white fonio is classified as Digitaria exilis.",
      sources: [wiki("Fonio"), wiki("Digitaria_exilis")],
    },
  }),
];
