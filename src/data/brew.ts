// Brew methods and recipes. Every step is computed from the dose so the timer can scale any recipe.
export interface Step {
  at: number; // seconds from start
  label: string;
  water?: number; // cumulative grams on the scale after this step
}
export interface Method {
  id: string;
  name: string;
  short: string;
  ratio: number; // grams of water per gram of coffee
  dose: number; // default grams
  temp: string;
  grind: string;
  total: number; // seconds
  schedule: (dose: number, water: number) => Step[];
  tip: string;
}

const r = (x: number) => Math.round(x);

export const METHODS: Method[] = [
  {
    id: 'v60', name: 'V60', short: 'Clean, bright pour-over', ratio: 16, dose: 18, temp: '94 °C', grind: 'Medium-fine (table salt)', total: 165,
    schedule: (d, w) => [
      { at: 0, label: 'Bloom — pour and swirl gently', water: r(d * 2) },
      { at: 45, label: 'Pour in slow spirals', water: r(w * 0.6) },
      { at: 75, label: 'Finish the pour, keep the bed level', water: w },
      { at: 105, label: 'Give the dripper a gentle swirl' },
      { at: 165, label: 'Drawdown done — enjoy' },
    ],
    tip: 'Sour and thin → grind finer. Bitter and dry → grind coarser. Change one thing at a time.',
  },
  {
    id: 'aeropress', name: 'AeroPress', short: 'Forgiving, full and fast', ratio: 15, dose: 15, temp: '85 °C', grind: 'Medium-fine', total: 120,
    schedule: (d, w) => [
      { at: 0, label: 'Pour all the water, stir three times', water: w },
      { at: 10, label: 'Fit the plunger to stop dripping' },
      { at: 90, label: 'Swirl, then press gently for 30 s' },
      { at: 120, label: 'Done — hiss means stop pressing' },
    ],
    tip: 'Lower temperature makes it sweeter; longer steep makes it stronger, not more bitter.',
  },
  {
    id: 'french-press', name: 'French press', short: 'Rich, heavy body', ratio: 15, dose: 30, temp: '95 °C', grind: 'Coarse (sea salt)', total: 540,
    schedule: (_d, w) => [
      { at: 0, label: 'Pour all the water', water: w },
      { at: 240, label: 'Break the crust and stir; skim the foam' },
      { at: 480, label: 'Place the plunger just on the surface — don’t press' },
      { at: 540, label: 'Pour slowly through the mesh' },
    ],
    tip: 'Hoffmann method: the long wait lets fines settle, so you get body without sludge.',
  },
  {
    id: 'chemex', name: 'Chemex', short: 'Very clean, tea-like', ratio: 16, dose: 30, temp: '95 °C', grind: 'Medium-coarse', total: 270,
    schedule: (d, w) => [
      { at: 0, label: 'Bloom', water: r(d * 2) },
      { at: 45, label: 'Pour to half', water: r(w * 0.5) },
      { at: 90, label: 'Pour to three quarters', water: r(w * 0.75) },
      { at: 135, label: 'Finish the pour', water: w },
      { at: 270, label: 'Drawdown done' },
    ],
    tip: 'The thick filter loves a slightly coarser grind than a V60.',
  },
  {
    id: 'moka', name: 'Moka pot', short: 'Strong, espresso-like', ratio: 10, dose: 17, temp: 'Pre-boiled water', grind: 'Fine (finer than filter)', total: 300,
    schedule: (_d, w) => [
      { at: 0, label: 'Fill the base with hot water to the valve', water: w },
      { at: 30, label: 'Level the basket, don’t tamp; assemble with a towel' },
      { at: 60, label: 'Medium-low heat, lid open' },
      { at: 240, label: 'When it turns pale and gurgles, take it off the heat' },
      { at: 300, label: 'Cool the base under the tap and pour' },
    ],
    tip: 'Starting with hot water means less time on the flame — less metallic bitterness.',
  },
  {
    id: 'espresso', name: 'Espresso', short: 'Concentrated, syrupy', ratio: 2, dose: 18, temp: '93 °C', grind: 'Very fine (dial in)', total: 30,
    schedule: (_d, w) => [
      { at: 0, label: 'Start the shot' },
      { at: 8, label: 'First drops should appear' },
      { at: 28, label: `Stop at about ${w} g in the cup`, water: w },
      { at: 30, label: 'Taste: sour → finer, bitter → coarser' },
    ],
    tip: 'A 1:2 ratio in 25–32 s is the classic starting point.',
  },
];

export interface Recipe {
  id: string;
  name: string;
  tag: string;
  blurb: string;
  method: string;
  dose: number;
  water: number;
  temp: string;
  grind: string;
  time: string;
  steps: string[];
  bestFor: string;
  schedule: Step[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'daily-116', name: 'The Daily 1:16', tag: 'Everyday', method: 'v60', dose: 18, water: 288, temp: '94 °C', grind: 'Medium-fine', time: '2:45',
    blurb: 'The forgiving baseline. Balanced sweetness, medium body, and enough clarity to taste origin notes without fuss.',
    steps: ['Rinse the filter, warm the server, discard the water.', 'Bloom with 36 g for 40 seconds and swirl gently.', 'Pour in two stages to 180 g and then 288 g.', 'Gently swirl the dripper and let it draw down by 2:45.'],
    bestFor: 'Washed Central American coffees, medium-light roasts.',
    schedule: [{ at: 0, label: 'Bloom', water: 36 }, { at: 40, label: 'First pour', water: 180 }, { at: 80, label: 'Second pour', water: 288 }, { at: 110, label: 'Swirl' }, { at: 165, label: 'Done' }],
  },
  {
    id: 'hoffmann', name: 'Hoffmann Ultimate', tag: 'Competition', method: 'v60', dose: 15, water: 250, temp: '96 °C', grind: 'Medium-fine', time: '3:30',
    blurb: 'High extraction with a late swirl. Sweet, layered, and remarkably consistent once dialled.',
    steps: ['Bloom with 50 g, swirl, and wait until 0:45.', 'Pour to 150 g by 1:10 in slow spirals.', 'Pour to 250 g by 1:30, keeping the bed level.', 'Swirl once more; drawdown should finish near 3:30.'],
    bestFor: 'Light roasts and floral, high-grown coffees.',
    schedule: [{ at: 0, label: 'Bloom and swirl', water: 50 }, { at: 45, label: 'Pour to 150 g', water: 150 }, { at: 70, label: 'Pour to 250 g', water: 250 }, { at: 90, label: 'Swirl' }, { at: 210, label: 'Done' }],
  },
  {
    id: 'kasuya-46', name: 'Tetsu Kasuya 4:6', tag: 'Method', method: 'v60', dose: 20, water: 300, temp: '92 °C', grind: 'Medium-coarse', time: '3:30',
    blurb: 'Five equal pours split extraction into two dials: the first 40 % sets sweetness and acidity, the last 60 % sets strength.',
    steps: ['Pour 60 g at 0:00, then 60 g at 0:45.', 'Pour 60 g at 1:30, 60 g at 2:10, and 60 g at 2:50.', 'Keep pours gentle and centred to preserve the bed.', 'Drawdown should land around 3:30–4:00.'],
    bestFor: 'Experimenting: sweeter first pours, stronger later pours.',
    schedule: [{ at: 0, label: 'Pour 1', water: 60 }, { at: 45, label: 'Pour 2', water: 120 }, { at: 90, label: 'Pour 3', water: 180 }, { at: 130, label: 'Pour 4', water: 240 }, { at: 170, label: 'Pour 5', water: 300 }, { at: 210, label: 'Done' }],
  },
  {
    id: 'rao-single', name: 'Rao-Style Single Pour', tag: 'Single pour', method: 'v60', dose: 22, water: 352, temp: '96 °C', grind: 'Medium', time: '2:30',
    blurb: 'One controlled pour and a finishing spin. Great for big, sweet coffees when you want body without losing definition.',
    steps: ['Bloom with 66 g for 45 seconds.', 'Pour the remaining 286 g in a single slow spiral.', 'Spin the dripper to level the bed and seal the drawdown.', 'Target 2:30–3:00 total brew time.'],
    bestFor: 'Natural-process coffees and medium roasts.',
    schedule: [{ at: 0, label: 'Bloom', water: 66 }, { at: 45, label: 'One slow pour', water: 352 }, { at: 100, label: 'Spin the dripper' }, { at: 150, label: 'Done' }],
  },
  {
    id: 'iced-v60', name: 'Flash-Chilled Iced V60', tag: 'Cold', method: 'v60', dose: 20, water: 150, temp: '94 °C', grind: 'Medium', time: '2:30',
    blurb: 'Brew hot and straight onto 150 g of ice. The rapid chill locks in aromatics for a bright, juicy summer cup.',
    steps: ['Place 150 g of ice in the server.', 'Bloom with 40 g for 40 seconds.', 'Pour the remaining 110 g of hot water in two stages.', 'Swirl the server until the ice has fully melted.'],
    bestFor: 'Ethiopian and Kenyan coffees with vivid fruit notes.',
    schedule: [{ at: 0, label: 'Bloom (ice in the server)', water: 40 }, { at: 40, label: 'Pour', water: 95 }, { at: 70, label: 'Pour', water: 150 }, { at: 150, label: 'Swirl until the ice melts' }],
  },
];

export const DIAL_IN = [
  ['Sour, sharp, hollow', 'Grind finer · hotter water · slower pour'],
  ['Bitter, ashy, drying', 'Grind coarser · cooler water · faster pour'],
  ['Weak but balanced', 'Increase the dose · tighten the ratio'],
  ['Muddy, low clarity', 'Rinse the filter · reduce agitation'],
];
