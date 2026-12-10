# ViRav Studio — store website

Live site: https://virav-studio.netlify.app/

## Add a new product
1. Copy `products/50-website-templates/` to `products/your-product-slug/` and edit its `index.html` (name, price, Digistore24 buy link, refund period).
2. Put a 4:3 picture at `products/your-product-slug/img/card.png`.
3. Add an entry to `assets/products.js`.
4. Add a row to the products table in `terms.html` and a section in `affiliates.html`.

## Digistore24 product IDs
Each product in `assets/products.js` has a `ds24` field. Paste the Digistore24 product ID there and the product page's Buy buttons, affiliate promolinks and promocode tracking switch on automatically. While it is empty, the buttons show "Available soon".
