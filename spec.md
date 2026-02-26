# Specification

## Summary
**Goal:** Rebuild Fashion PrintX as a minimal premium ecommerce site with a direct "Buy Now" purchase flow and a full-page dedicated checkout, removing the slide-in cart drawer entirely.

**Planned changes:**
- Remove the slide-in cart drawer (CartDrawer, CartDrawerContent, CartItem components) and the cart icon badge from the Navbar; Navbar retains logo, nav links (Home, Shop, About, Contact), and a red "Shop Now" button only
- Redesign the homepage Featured Product section to showcase a single product ("Iron Stringer") with a large image, price below, size selection dropdown, quantity selector, and a red "BUY NOW" button that navigates to /checkout
- Create a dedicated product page at route /product/:id with a large image gallery, product description, size guide, fabric details, shipping info sections, and a single red "BUY NOW" button navigating to /checkout
- Create a full-page checkout route (/checkout) with fields for Full Name, Email, Phone, Address, City, and Pincode, plus selectable payment options (UPI, Razorpay, Stripe, Debit/Credit Card, Cash on Delivery), styled with matte black background (#111111), red accents (#CC0000), white typography, and a red "Place Order" button
- Update React Router in App.tsx to support routes: / (homepage), /product/:id (product detail), and /checkout (checkout page)

**User-visible outcome:** Users can browse the homepage featuring a single product, click "BUY NOW" to go directly to a full dedicated checkout page, fill in their details, select a payment method, and place an order — all without any slide-in cart drawer.
