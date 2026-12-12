/* =========================================================
   STORE CATALOG — add one object per product.
   Fields: slug, name, tagline, price, category, badge, image, url, ds24
   'ds24' is the Digistore24 product ID; product pages use it for the Buy buttons.
   'url' points to the product page; 'image' is a 4:3 picture.
   The home page builds the product grid from this list.
   ========================================================= */
window.PRODUCTS = [
  {
    slug: "50-website-templates",
    name: "50 Premium Responsive Website Templates",
    tagline: "50 ready-to-launch business websites for 10 industries, with live demos, guides and a commercial license.",
    price: "69.99",
    category: "Website templates",
    badge: "New",
    image: "products/50-website-templates/img/card.png",
    url: "products/50-website-templates/",
    ds24: "786926"
  },
  {
    slug: "50-paginas-web",
    name: "Pack de 50 Páginas Web Premium (Español)",
    tagline: "50 páginas web responsivas en español para 10 industrias, con demos en vivo, guías y licencia comercial.",
    price: "47.00",
    category: "Website templates",
    badge: "Español",
    image: "products/50-paginas-web/img/card.png",
    url: "products/50-paginas-web/",
    ds24: "",
    hotmart: ""   /* <- pega aquí el link de pago de Hotmart, ej. "https://pay.hotmart.com/A12345678B" */
  },
  {
    slug: "home-strong",
    name: "Home Strong: 30-Day Home Workout Plan",
    tagline: "A 30-day, no-equipment home workout plan with 16 exercises shown in photos, 3 workouts and a printable tracker.",
    price: "17.00",
    category: "Health & fitness",
    badge: "New",
    image: "products/home-strong/img/card.jpg",
    url: "products/home-strong/",
    ds24: "788190"   /* <- paste the Digistore24 product ID here, e.g. "786926" */
  },
  {
    slug: "keto-kickstart",
    name: "Keto Kickstart: 28-Day Keto Meal Plan & Recipes",
    tagline: "A 28-day keto meal plan with 20 easy recipes with photos and macros, weekly shopping lists and a daily tracker.",
    price: "27.00",
    category: "Health & fitness",
    badge: "New",
    image: "products/keto-kickstart/img/card.jpg",
    url: "products/keto-kickstart/",
    ds24: ""   /* <- paste the Digistore24 product ID here, e.g. "786926" */
  },
  {
    slug: "spanish-basics",
    name: "Spanish Basics: Pocket Dictionary for English Speakers",
    tagline: "340+ essential Spanish words and phrases for travel and everyday life, each with an easy say-it-like pronunciation.",
    price: "15.00",
    category: "Languages",
    badge: "New",
    image: "products/spanish-basics/img/card.jpg",
    url: "products/spanish-basics/",
    ds24: ""   /* <- paste the Digistore24 product ID here, e.g. "786926" */
  },
  {
    slug: "seoul-glow",
    name: "Seoul Glow: The K-Beauty Glow-Up Guide",
    tagline: "The famous Korean 10-step routine explained with photos, routines for every skin type and a 30-day glow-up plan.",
    price: "19.00",
    category: "Beauty",
    badge: "New",
    image: "products/seoul-glow/img/card.jpg",
    url: "products/seoul-glow/",
    ds24: ""   /* <- paste the Digistore24 product ID here, e.g. "786926" */
  }
  /* Example of a second product:
  ,{
    slug: "my-next-product",
    name: "My Next Product",
    tagline: "One sentence about what the buyer gets.",
    price: "19.99",
    category: "Prompts",
    badge: "",
    image: "products/my-next-product/img/card.png",
    url: "products/my-next-product/"
  }
  */
];
