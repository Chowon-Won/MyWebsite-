/* =========================================================
   STORE CATALOG — add one object per product.
   Fields: slug, name, tagline, price, category, badge, image, url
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
    url: "products/50-website-templates/"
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
