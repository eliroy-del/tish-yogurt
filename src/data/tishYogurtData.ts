export type ProductTabKey = 'tasting' | 'enjoy' | 'ingredients';

export type InquiryType = 'Tasting' | 'Stockist' | 'Event Order';

export type IngredientTheme = 'vanilla' | 'strawberry' | 'banana';

export type OrderProductId = IngredientTheme | 'pack12';

export interface OrderPackProduct {
  id: 'pack12';
  name: string;
  volume: string;
  textureProfile: string;
  price: number;
  imageSrc: string;
  imageAlt: string;
  accentTint: string;
  shortDescription: string;
}

export interface YogurtProduct {
  id: IngredientTheme;
  orderLabel: string;
  name: string;
  subtitle: string;
  status: string;
  volume: string;
  price: number;
  imageSrc: string;
  imageAlt: string;
  accentTint: string;
  canvasColor: string;
  accentColor: string;
  shortDescription: string;
  tags: string[];
  servingIdea: string;
  bestPairedWith: string;
  textureProfile: string;
  batchWindow: string;
  tabs: {
    tasting: {
      headline: string;
      notes: string;
      finish: string;
    };
    enjoy: {
      headline: string;
      guidance: string;
      serveTemp: string;
    };
    ingredients: {
      headline: string;
      list: string[];
      nutritionNote: string;
    };
  };
}

export interface CraftStep {
  step: string;
  title: string;
  detail: string;
}

export interface TishYogurtConfig {
  brand: {
    name: string;
    tagline: string;
    batchOrigin: string;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
  hero: {
    kicker: string;
    headlineLine1: string;
    headlineLine2: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    makerLabel: string;
    makerName: string;
    scrollPrompt: string;
    proofStrip: Array<{
      title: string;
      detail: string;
    }>;
  };
  scrollStory: {
    storyLead: string;
    storyDetail: string;
    spotlightEyebrow: string;
  };
  origin: {
    kicker: string;
    headline: string;
    paragraphs: string[];
    craftSteps: CraftStep[];
  };
  showcase: {
    kicker: string;
    headline: string;
    subheadline: string;
  };
  products: YogurtProduct[];
  orderPack: OrderPackProduct;
  stockistSummary: {
    kicker: string;
    headline: string;
    description: string;
    availabilityNote: string;
    regionalMarkets: string[];
    ctaLabel: string;
  };
  contact: {
    email: string;
    phone: string;
    kitchenAddress: string;
    deliverySchedule: string;
    inquiryTypes: InquiryType[];
  };
  ordering: {
    currencySymbol: string;
    deliveryFee: number;
    freeDeliveryThreshold: number;
  };
  footer: {
    craftNote: string;
    attributionNote: string;
    copyright: string;
  };
}

/**
 * Single editable data configuration for Tish Yogurt.
 * Swap flavor names, bottle imagery, tasting notes, stockists, and contact info here.
 */
export const tishYogurtConfig: TishYogurtConfig = {
  brand: {
    name: 'Tish Yogurt',
    tagline: 'Fresh · Creamy · Delicious',
    batchOrigin: 'Small-Batch Creamery & Bottle Room',
  },
  navigation: [],
  hero: {
    kicker: 'Small-Batch Cultured Dairy',
    headlineLine1: 'Tish',
    headlineLine2: 'Yogurt',
    headline: 'Tish Yogurt',
    subheadline: 'Three cultured yogurts from one creamery’s craft.',
    primaryCta: 'Explore the 3 Yogurts',
    secondaryCta: 'Get in touch',
    makerLabel: 'Crafted by',
    makerName: 'Tish Creamery',
    scrollPrompt: 'Scroll',
    proofStrip: [
      {
        title: 'Slow 18-Hour Culture',
        detail: 'Fermented in small vats for gentle tang and velvety body.',
      },
      {
        title: 'Clean Dairy Craft',
        detail: 'Whole milk with active live cultures and zero synthetic gums.',
      },
      {
        title: 'Shake & Pour Fresh',
        detail: 'Three focused flavors bottled cold for cafés, grocers, and home.',
      },
    ],
  },
  scrollStory: {
    storyLead:
      'Morning milk collected fresh, cultured slowly for eighteen hours, and folded gently with real fruit and vanilla.',
    storyDetail:
      'Zero synthetic thickeners or gums — only whole pasture milk, active probiotic cultures, and bright natural flavor.',
    spotlightEyebrow: 'Bottled Fresh Weekly',
  },
  origin: {
    kicker: 'Farm-to-Bottle Story',
    headline: 'Unhurried fermentation, honest ingredients, and a pour made for everyday rituals.',
    paragraphs: [
      'Every bottle of Tish Yogurt begins with morning-collected milk gently pasteurized at low temperature to preserve its natural sweetness and silky dairy fats. Rather than thickening with starches or gums, we give live probiotic cultures time to work slowly overnight.',
      'Once the yogurt reaches a bright, balanced tang, we fold in real flavor infusions—aromatic vanilla bean, ripe orchard strawberries, or golden mashed banana—before bottling cold in small weekly runs.',
    ],
    craftSteps: [
      {
        step: '01',
        title: 'Pasture Milk Selection',
        detail: 'Fresh whole milk tested each morning for natural richness and clean mineral character.',
      },
      {
        step: '02',
        title: 'Overnight Fermentation',
        detail: 'Eighteen hours of quiet incubation with live cultures develops a smooth, pourable texture.',
      },
      {
        step: '03',
        title: 'Real Ingredient Folding',
        detail: 'Blended gently with whole fruit purées and vanilla before cold-capping each bottle.',
      },
    ],
  },
  showcase: {
    kicker: 'The Core Collection',
    headline: 'Three bottles, three distinct profiles.',
    subheadline:
      'A tight, deliberate lineup designed to cover classic comfort, bright berry freshness, and lush golden sweetness.',
  },
  products: [
    {
      id: 'vanilla',
      orderLabel: '01 · Signature Batch',
      name: 'Vanilla Flavoured',
      subtitle: 'Vanilla Flavored',
      status: 'Signature',
      volume: '350 ml',
      price: 15,
      imageSrc: '/assets/aistudio/Tish_Vanilla_025276dc.webp',
      imageAlt: 'Bottle of Tish Yogurt Vanilla Flavored cultured drinkable yogurt',
      accentTint: '#F4F0E4',
      canvasColor: '#F7F1E4',
      accentColor: '#7A5B32',
      shortDescription:
        'Velvety cultured yogurt infused with warm aromatic vanilla for a clean, mellow sweetness and lingering dairy richness.',
      tags: ['Live Cultures', 'Real Vanilla', 'No Gums'],
      servingIdea: 'Shake well and pour over toasted oats, or enjoy straight from the chilled bottle.',
      bestPairedWith: 'Toasted granola, espresso, baked apples',
      textureProfile: 'Silky & Custard-Smooth',
      batchWindow: 'Bottled Tuesday & Friday',
      tabs: {
        tasting: {
          headline: 'Warm floral aroma with a rounded, lightly sweet finish.',
          notes:
            'Opens with sweet cream and gentle lactic brightness, followed by soft notes of cured vanilla pod without cloying syrupiness.',
          finish: 'Clean, creamy palate with zero chalky aftertaste.',
        },
        enjoy: {
          headline: 'Built for slow mornings and afternoon pauses.',
          guidance:
            'Shake well before drinking. Pour chilled into a glass alongside dark roast coffee, or spoon over warm buckwheat porridge and berries.',
          serveTemp: 'Serve at 4°C directly from the fridge.',
        },
        ingredients: {
          headline: 'Simple dairy and aromatic vanilla.',
          list: [
            'Fresh Pasteurized Whole Milk',
            'Active Probiotic Yogurt Cultures',
            'Natural Vanilla Bean Extract',
            'Unrefined Cane Sweetness',
          ],
          nutritionNote: 'Contains live and active cultures · Gluten-free · No artificial thickeners.',
        },
      },
    },
    {
      id: 'strawberry',
      orderLabel: '02 · Seasonal Batch',
      name: 'Strawberry Flavoured',
      subtitle: 'Strawberry Flavored',
      status: 'Seasonal Batch',
      volume: '350 ml',
      price: 15,
      imageSrc: '/assets/aistudio/Tish_strawberry_a8253522.webp',
      imageAlt: 'Bottle of Tish Yogurt Strawberry Flavored cultured drinkable yogurt',
      accentTint: '#F6EBEB',
      canvasColor: '#FFE3DD',
      accentColor: '#9C2D36',
      shortDescription:
        'Creamy cultured yogurt folded with vibrant sun-ripened strawberries for a bright berry lift and gentle natural tang.',
      tags: ['Real Strawberry', 'Live Cultures', 'Bright Finish'],
      servingIdea: 'Enjoy ice-cold after a brisk walk or swirl with crushed pistachios and fresh berries.',
      bestPairedWith: 'Sourdough toast, fresh mint, almonds',
      textureProfile: 'Lush & Refreshingly Light',
      batchWindow: 'Weekly Small Runs',
      tabs: {
        tasting: {
          headline: 'Juicy summer berry sweetness balanced by crisp yogurt tang.',
          notes:
            'Fresh strawberry aromatics lead up front while the cultured dairy base keeps every sip refreshing rather than overly sugary.',
          finish: 'Bright, fruit-forward lift with soft creaminess.',
        },
        enjoy: {
          headline: 'Best poured cold from midday through sunset.',
          guidance:
            'Give the bottle a gentle shake before opening. Drink chilled straight from the bottle, or pour over chia pudding and sliced peaches.',
          serveTemp: 'Serve well-chilled at 3–4°C.',
        },
        ingredients: {
          headline: 'Whole milk meets real orchard berry purée.',
          list: [
            'Fresh Pasteurized Whole Milk',
            'Crushed Strawberry Purée',
            'Active Probiotic Yogurt Cultures',
            'Light Cane Sugar',
          ],
          nutritionNote: 'Naturally tinted with real berries · No synthetic dyes or preservatives.',
        },
      },
    },
    {
      id: 'banana',
      orderLabel: '03 · Small Batch',
      name: 'Banana Flavoured',
      subtitle: 'Banana Flavored',
      status: 'Small Batch',
      volume: '350 ml',
      price: 15,
      imageSrc: '/assets/aistudio/Tish_Banana_d121be7d.webp',
      imageAlt: 'Bottle of Tish Yogurt Banana Flavored cultured drinkable yogurt',
      accentTint: '#F6F2DF',
      canvasColor: '#F7F0D6',
      accentColor: '#8B6817',
      shortDescription:
        'Rich, satisfying cultured yogurt blended with ripe sweet banana for a naturally velvety texture and mellow orchard finish.',
      tags: ['Ripe Banana', 'Thick & Creamy', 'Live Cultures'],
      servingIdea: 'Ideal post-workout fuel on its own or blended with cold brew and toasted walnuts.',
      bestPairedWith: 'Peanut butter toast, cinnamon oats, walnuts',
      textureProfile: 'Dense, Velvety & Satisfying',
      batchWindow: 'Small-Vat Weekly Release',
      tabs: {
        tasting: {
          headline: 'Mellow honeyed banana folded into cultured sweet cream.',
          notes:
            'Soft tropical fruit warmth meets delicate dairy acidity, yielding a smooth, pudding-like drinkability that feels grounding and nourishing.',
          finish: 'Long, comforting banana-cream finish.',
        },
        enjoy: {
          headline: 'Sustaining nourishment in a single cold pour.',
          guidance:
            'Shake thoroughly before drinking to lift the creamy body. Sip chilled on the morning commute or pour over warm rolled oats with cinnamon.',
          serveTemp: 'Best served chilled at 4°C.',
        },
        ingredients: {
          headline: 'Ripe banana richness with zero artificial essence.',
          list: [
            'Fresh Pasteurized Whole Milk',
            'Ripe Banana Purée',
            'Active Probiotic Yogurt Cultures',
            'Hint of Natural Honeyed Sweetness',
          ],
          nutritionNote: 'Rich natural body · Source of live cultures and calcium.',
        },
      },
    },
  ],
  orderPack: {
    id: 'pack12',
    name: '12-Bottle Pack',
    volume: '12 × 350 ml',
    textureProfile: 'Full Shrink-Wrapped Case',
    price: 180,
    imageSrc: '/assets/aistudio/tish_pack_studio.webp',
    imageAlt: 'Shrink-wrapped 12-bottle pack of Tish Yogurt cultured drinkable yogurt',
    accentTint: '#F5EFE6',
    shortDescription:
      'A full shrink-wrapped pack of twelve chilled 350 ml Tish Yogurt bottles—ideal for families, gatherings, cafés, and weekly stock-ups.',
  },
  stockistSummary: {
    kicker: 'Lineup & Availability',
    headline: 'Stocking farm shops, neighborhood grocers, and breakfast tables.',
    description:
      'All three Tish Yogurt profiles are delivered chilled in recyclable 350 ml bottles. Reach out to request a tasting tray for your café or store, reserve event crates, or ask about local stockists.',
    availabilityNote: 'Chilled wholesale & neighborhood stockist deliveries run Tuesday and Friday mornings.',
    regionalMarkets: [
      'Independent Farm Shops & Delis',
      'Specialty Coffee Bars & Bakeries',
      'Neighborhood Markets & Tasting Events',
    ],
    ctaLabel: 'Open Inquiry Form',
  },
  contact: {
    email: 'hello@tishyogurt.com',
    phone: '0557779230',
    kitchenAddress: '',
    deliverySchedule: 'Tuesday & Friday Chilled Dispatch · 07:00 – 14:00',
    inquiryTypes: ['Tasting', 'Stockist', 'Event Order'],
  },
  ordering: {
    currencySymbol: 'GH₵',
    deliveryFee: 15,
    freeDeliveryThreshold: 120,
  },
  footer: {
    craftNote: 'Tish Yogurt — Fresh, creamy, small-batch cultured yogurt bottled in three signature profiles.',
    attributionNote: '',
    copyright: '© 2026 Tish Yogurt. All rights reserved.',
  },
};
