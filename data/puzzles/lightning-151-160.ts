import { lightning, wiki } from "./builders";

export const LIGHTNING_151_160 = [
  lightning(151, {
    title: "Which global staple?",
    options: ["Maize", "Rice", "Wheat", "Potato"],
    questions: [
      ["Which was domesticated from teosinte in what is now Mexico?", "Maize", "Maize was domesticated in southern Mexico from the wild grass teosinte thousands of years ago."],
      ["Which Andean tuber sprouts from buds commonly called eyes?", "Potato", "A potato is a stem tuber, and each of its eyes is a bud that can grow into a new plant."],
      ["Basmati and jasmine are aromatic varieties of which staple?", "Rice", "Basmati and jasmine are long-grain aromatic varieties of rice."],
      ["Durum is the hard variety of which cereal milled into semolina for pasta?", "Wheat", "Durum wheat is milled into semolina, the traditional raw material for dried pasta."],
      ["Which is treated with alkali in nixtamalization to make masa?", "Maize", "Nixtamalization cooks maize in an alkaline solution, making dough for tortillas and tamales."],
      ["Late blight of which crop drove the Great Famine in Ireland?", "Potato", "Potato late blight destroyed successive harvests and triggered the Great Famine in Ireland."],
      ["Which is traditionally grown in flooded fields called paddies?", "Rice", "Wetland rice is cultivated in bunded, flooded fields commonly called paddies."],
      ["Gluten, which gives leavened bread its elastic structure, is most associated with which?", "Wheat", "Wheat flour forms a strong gluten network that traps gas and lets bread rise."],
      ["Polenta and tortillas are both traditionally made from which?", "Maize", "Maize is ground into meal for polenta and processed into masa for tortillas."],
      ["Arborio for risotto and japonica for sushi are varieties of which?", "Rice", "Arborio and japonica are short- or medium-grain types of rice prized for their texture."],
    ],
    sources: [wiki("Maize"), wiki("Rice"), wiki("Wheat"), wiki("Potato")],
  }),
];
