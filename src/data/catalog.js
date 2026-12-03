
export const catalogCategories = [
  {
    id: "cakes",
    title: "Cakes",
    description: "Thoughtfully crafted cakes for every celebration.",
    image: "/images/cakes/category-cakes.jpg",
    path: "/sasharitycakes/cakes",
  },
  {
    id: "pastries",
    title: "Pastries",
    description: "Freshly prepared pastries and cookies.",
    image: "/images/pastries/category-pastries.jpg",
    path: "/sasharitycakes/pastries",
  },
  {
      id: "healthy-cakes-pastries",
      title: "Healthy Cakes & Pastries",
      description:
        "Wholesome treats for a healthier you. Carefully prepared cakes and pastries for people who want to lose weight, eat healthier and stay in a calorie deficit without giving up the joy of good food.",
      image: "/images/healthy/healthy-collection.jpg",
      path: "/sasharitycakes/healthy-cakes-pastries",
    },
  {
    id: "drinks",
    title: "Drinks",
    description: "Refreshing drinks for everyday moments and events.",
    image: "/images/drinks/category-drinks.jpg",
    path: "/sasharitycakes/drinks",
  },
  {
    id: "food-trays",
    title: "Food Trays",
    description: "Food packages for gatherings and special occasions.",
    image: "/images/food-trays/category-food-trays.jpg",
    path: "/sasharitycakes/food-trays",
  },
  {
    id: "flowers-gifts",
    title: "Flowers and Gifts",
    description: "Flowers, thoughtful gifts and beautiful surprises.",
    image: "/images/flowers-gifts/category-flowers.jpg",
    path: "/sasharitycakes/flowers-gifts",
  },
  {
    id: "event-styling",
    title: "Event Styling & Decoration",
    description: "Beautifully styled spaces for memorable occasions.",
    image: "/images/event-styling/category-events.jpg",
    path: "/sasharitycakes/event-styling",
  },
];

export const cakeSubcategories = [
  {
    id: "ready-to-go",
    title: "Ready-to-Go Cakes",
    description: "One-layer cakes available in 7, 8 or 9 inches.",
    startingPrice: 30000,
    deliveryNote: "Available for next-day delivery.",
  },
  {
    id: "kids-cakes",
    title: "Cakes for Kids",
    description: "Fun, colourful cakes for children's celebrations.",
    startingPrice: null,
  },
  {
    id: "adult-cakes",
    title: "Adult Cakes",
    description: "Elegant cakes for birthdays and milestones.",
    startingPrice: null,
  },
  {
    id: "football-cakes",
    title: "Football Lovers' Cakes",
    description: "Football-inspired cakes for fans and supporters.",
    startingPrice: null,
  },
  {
    id: "custom-cakes",
    title: "Custom Cakes",
    description: "Personalised designs made around your ideas.",
    startingPrice: 100000,
  },
  {
    id: "wedding-cakes",
    title: "Wedding Cakes",
    description: "Wedding cakes tailored to your celebration.",
    startingPrice: "180000",
  },
];


export const catalogProducts = {
  "ready-to-go": [
    {
      id: "ready-cake-01",
      name: "Ready-to-Go Cake Design 01",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
      price: 30000,
      description: "One layer, available in 7, 8 or 9 inches.",
      deliveryNote: "Available for next-day delivery.",
    },
    {
      id: "ready-cake-02",
      name: "Ready-to-Go Cake Design 02",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
      price: 30000,
      description: "One layer, available in 7, 8 or 9 inches.",
      deliveryNote: "Available for next-day delivery.",
    },
  ],

  "kids-cakes": [
    {
      id: "kids-cake-01",
      name: "Children's Celebration Cake",
      image: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Colourful cake designs for children's celebrations.",
    },
  ],

  "adult-cakes": [
    {
      id: "adult-cake-01",
      name: "Elegant Birthday Cake",
      image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Elegant cakes for birthdays and milestones.",
    },
  ],

  "football-cakes": [
    {
      id: "football-cake-01",
      name: "Football Celebration Cake",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "A cake concept for football lovers.",
    },
  ],

  "custom-cakes": [
    {
      id: "custom-cake-01",
      name: "Custom Designer Cake",
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
      price: 100000,
      description: "Personalised cakes designed around your ideas.",
    },
  ],

  "wedding-cakes": [
    {
      id: "wedding-cake-01",
      name: "Wedding Cake Inspiration",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Wedding cake designs tailored to your celebration.",
    },
  ],

  pastries: [
    {
      id: "pastry-01",
      name: "Pastry Collection",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "A selection of pastries for everyday treats and events.",
    },
    {
      id: "pastry-02",
      name: "Cookies and Sweet Treats",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Sweet treats for gifting and celebrations.",
    },
  ],

  drinks: [
    {
      id: "drink-01",
      name: "Fresh Juice Selection",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Refreshing drinks for gatherings and everyday enjoyment.",
    },
    {
      id: "drink-02",
      name: "Specialty Drinks",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "A selection of drinks for special occasions.",
    },
  ],

  "food-trays": [
    {
      id: "food-tray-01",
      name: "Celebration Food Tray",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Food packages for gatherings and celebrations.",
    },
    {
      id: "food-tray-02",
      name: "Party Food Selection",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Food selections for sharing with guests.",
    },
  ],

  "flowers-gifts": [
    {
      id: "flower-01",
      name: "Rose Bouquet",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "A thoughtful floral gift for a special person.",
    },
    {
      id: "gift-01",
      name: "Luxury Gift Box",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "A curated gift for birthdays and celebrations.",
    },
  ],

  "event-styling": [
    {
      id: "event-01",
      name: "Elegant Celebration Setup",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Inspiration for an elegant celebration setup.",
    },
    {
      id: "event-02",
      name: "Event Styling Inspiration",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
      price: null,
      description: "Styling concepts for memorable occasions.",
    },
  ],
    "healthy-cakes-pastries": [
    {
      id: "healthy-wheat-loaf",
      name: "Wheat Cake Loaf",
      image: "/images/healthy/wheat-cake-loaf.jpg",
      price: 20000,
      description:
        "A wholesome wheat cake loaf, carefully prepared for a satisfying everyday treat.",
    },
    {
      id: "healthy-vanilla-oat-loaf",
      name: "Vanilla Oat Cake Loaf",
      image: "/images/healthy/vanilla-oat-cake-loaf.jpg",
      price: 25000,
      description:
        "A soft vanilla oat cake loaf made for those who enjoy a more wholesome sweet treat.",
    },
    {
      id: "healthy-wheat-meat-pie",
      name: "Wheat Meatpies",
      image: "/images/healthy/wheat-meatpies.jpg",
      price: 2000,
      description:
        "Savory wheat-crust meat pies with a delicious filling.",
      minimumOrder: 15,
      deliveryNote: "Minimum order: 15 pieces.",
    },
    {
      id: "healthy-wheat-chicken-pie",
      name: "Wheat Chicken Pies",
      image: "/images/healthy/wheat-chicken-pies.jpg",
      price: 2000,
      description:
        "Savory wheat-crust chicken pies prepared for a satisfying snack.",
      minimumOrder: 15,
      deliveryNote: "Minimum order: 15 pieces.",
    },
    {
      id: "healthy-wheat-carrot-cake",
      name: "Wheat Carrot Cake",
      image: "/images/healthy/wheat-carrot-cake.jpg",
      price: 25000,
      description:
        "A moist wheat carrot cake with a naturally rich flavour.",
    },
  ],
};


