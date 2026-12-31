
export type ProductSize = {
  name: string;
  price: string;
};

export type Product = {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  images: string[];
  sizes?: ProductSize[];
  price?: string;
  extra: string;
  gift: string;
};

export const INSTAGRAM = "https://www.instagram.com/maisonde.lia/";

export const products: Product[] = [
  {
    number: "01",
    slug: "round-mixed-bouquet",
    title: "Round Mixed Bouquet",
    subtitle: "A timeless hand-tied arrangement",
    description:
      "A beautifully balanced round bouquet featuring a thoughtful mix of seasonal flowers, colours, and textures. Perfect for birthdays, anniversaries, celebrations, or simply making someone's day.",
    image: "/images/round-bouquet.jpg",
    images: [
      "/images/round-bouquet.jpg",
      "/images/round-bouquet1.jpg",
      "/images/round-bouquet2.jpg",
      "/images/round-bouquet3.jpg",
      "/images/round-bouquet4.jpg",
      "/images/round-bouquet5.jpg",
    ],
    sizes: [
      { name: "Petite", price: "$100" },
      { name: "Classique", price: "$160" },
      { name: "Grande", price: "$220" },
    ],
    extra:
      "Looking for a smaller or larger bouquet? Contact us for a personalized size and quote.",
    gift: "Complimentary gift bag and greeting card included.",
  },

  {
    number: "02",
    slug: "one-sided-mixed-bouquet",
    title: "One-Sided Mixed Bouquet",
    subtitle: "Designed to be admired from the front",
    description:
      "A one-sided floral arrangement with a natural front-facing composition. Designed with seasonal blooms and layered textures, making it a lovely choice for gifting and special occasions.",
    image: "/images/front-facing-bouquet.jpg",
    images: [
      "/images/front-facing-bouquet.jpg",
      "/images/front-facing-bouquet1.jpg",
      "/images/front-facing-bouquet2.jpg",
      "/images/front-facing-bouquet3.jpg",
      "/images/front-facing-bouquet4.jpg",
      "/images/front-facing-bouquet5.jpg",
    ],
    sizes: [
      { name: "Petite", price: "$100" },
      { name: "Classique", price: "$160" },
      { name: "Grande", price: "$220" },
    ],
    extra:
      "Need a different size? Message us on Instagram for a custom quote.",
    gift: "Complimentary gift bag and greeting card included.",
  },

  {
    number: "03",
    slug: "custom-mixed-bouquet",
    title: "Custom Mixed Bouquet",
    subtitle: "Your vision, our floral artistry",
    description:
      "A personalized bouquet created around your preferred colours, flowers, occasion, and budget. From soft and romantic to bold and artistic, every design is made especially for you.",
    image: "/images/custom-mix-bouquet.jpg",
    images: [
      "/images/custom-mix-bouquet.jpg",
      "/images/custom-mix-bouquet1.jpg",
      "/images/custom-mix-bouquet2.jpg",
      "/images/custom-mix-bouquet3.jpg",
      "/images/custom-mix-bouquet4.jpg",
      "/images/custom-mix-bouquet5.jpg",
    ],
    price: "$70 – $350",
    extra:
      "Every custom design is different. Please message us to discuss your ideas and receive a personalized quote.",
    gift: "Complimentary gift bag and greeting card included.",
  },

  {
    number: "04",
    slug: "flower-basket",
    title: "Flower Basket",
    subtitle: "A thoughtful gift, beautifully presented",
    description:
      "A charming arrangement of seasonal flowers styled in a decorative basket. A lovely floral gift for birthdays, celebrations, housewarmings, and meaningful moments.",
    image: "/images/basketpic.jpg",
    images: [
      "/images/basketpic.jpg",
      "/images/basketpic1.jpg",
      "/images/basketpic2.jpg",
      "/images/basketpic3.jpg",
      "/images/basketpic4.jpg",
      "/images/basketpic5.jpg",
    ],
    sizes: [
      { name: "Petite", price: "$100" },
      { name: "Classique", price: "$160" },
      { name: "Grande", price: "$220" },
    ],
    extra:
      "For a larger basket or a special design, contact us for a personalized quote.",
    gift: "Complimentary gift banner or greeting card included.",
  },

  {
    number: "05",
    slug: "ceramic-vase-arrangement",
    title: "Ceramic Vase Arrangement",
    subtitle: "Flowers for a beautiful space",
    description:
      "Seasonal flowers arranged in a carefully selected ceramic vase. Designed to complement your home, brighten a space, or become a thoughtful gift.",
    image: "/images/ceramic.jpg",
    images: [
      "/images/ceramic.jpg",
      "/images/ceramic1.jpg",
      "/images/ceramic2.jpg",
      "/images/ceramic3.jpg",
      "/images/ceramic4.jpg",
      "/images/ceramic5.jpg",
    ],
    price: "From $150",
    extra:
      "Pricing depends on the ceramic vase, flower selection, and arrangement size. Please message us for more details.",
    gift: "Complimentary gift banner or greeting card included.",
  },

  {
    number: "06",
    slug: "flower-subscription",
    title: "Flower Subscription",
    subtitle: "A little beauty, delivered regularly",
    description:
      "Make flowers part of everyday life. Enjoy seasonal arrangements delivered weekly or monthly. Subscription customers receive special pricing, making it easier to keep surprising someone you love with fresh flowers.",
    image: "/images/daily-flowers.jpg",
    images: ["/images/daily-flowers.jpg"],
    price: "From $50",
    extra:
      "Choose your preferred frequency, budget, and delivery details. Contact us to create your subscription plan.",
    gift: "A lovely way to make sure someone always has flowers to enjoy.",
  },

  {
    number: "07",
    slug: "flower-box",
    title: "Flower Box",
    subtitle: "A special gift in a beautiful box",
    description:
      "A thoughtfully styled flower box filled with seasonal blooms. A lovely presentation for birthdays, anniversaries, celebrations, and special surprises.",
    image: "/images/flower-boxes.jpg",
    images: [
      "/images/flower-boxes.jpg",
      "/images/flower-boxes1.jpg",
      "/images/flower-boxes2.jpg",
      "/images/flower-boxes3.jpg",
      "/images/flower-boxes4.jpg",
      "/images/flower-boxes5.jpg",
    ],
    sizes: [
      { name: "Petite", price: "$100" },
      { name: "Classique", price: "$160" },
      { name: "Grande", price: "$220" },
    ],
    extra:
      "For a larger or customized flower box, message us for a personalized quote.",
    gift: "Complimentary gift banner or greeting card included.",
  },

  {
    number: "08",
    slug: "round-funeral-wreath",
    title: "Round Funeral Wreath",
    subtitle: "A graceful floral tribute",
    description:
      "A round floral wreath thoughtfully designed to express sympathy, remembrance, and heartfelt condolences. Created with seasonal flowers in a respectful and elegant style.",
    image: "/images/funeral-flowers.jpg",
    images: ["/images/funeral-flowers.jpg"],
    sizes: [
      { name: "Small", price: "$100" },
      { name: "Medium", price: "$150" },
      { name: "Large", price: "$200" },
    ],
    extra:
      "For personalized colours, flower selections, or larger designs, please contact us.",
    gift: "Complimentary banner or greeting card included.",
  },
];
