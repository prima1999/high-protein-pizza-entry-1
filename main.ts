import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for the 1 kg high-protein pizza.
// The pitch is built from four sentences so each one can be tuned on its own.
const PART_1 = "One kilo. One tray. 160 grams of protein and a crust that actually crunches.";
const PART_2 = "Start with Greek-yogurt dough, top it with 300 g of herb chicken, 200 g of low-fat mozzarella, tomato sauce, red onion and jalapeño, then bake it hard at 250°C until the cheese spots brown.";
const PART_3 = "Each quarter is 40 g of protein and tastes like a pizzeria at 9 pm, not a diet.";
const PART_4 = "Shop-bought ingredients, one oven, half an hour — the pizza your gym bag and your Friday night can finally agree on.";

const ENTRY = [PART_1, PART_2, PART_3, PART_4].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
