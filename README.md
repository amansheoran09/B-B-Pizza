# B&B Pizza 🍕

A polished, single-page, mobile-first ordering site for **B&B Pizza** (Badhra).
Customers browse a searchable digital menu, build a cart (saved in
`localStorage`), and send the order straight to the restaurant's **WhatsApp** —
no payment gateway, no backend required.

## Highlights

- **Cinematic hero** with rating, trust badges and dual CTAs (Order / Call)
- **Sticky category nav** with live menu **search** + scroll-spy (16 categories)
- **Rich menu cards** — pure-veg mark, bestseller badges, spicy indicators, sizes
- **Smart WhatsApp checkout** — collects name + delivery/pickup + address
- **Sections**: Why Us, About, Reviews, Visit (hours + live "Open now" + map card), FAQ
- **SEO-ready**: meta + Open Graph + Twitter cards + JSON-LD `Restaurant` schema
- **Persistent cart**, scroll-reveal animations, back-to-top, SVG favicon

## Tech Stack

- **React 18** (Vite)
- **Tailwind CSS** for styling
- **lucide-react** for icons

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

## Configuration

Open [`src/data/config.js`](src/data/config.js) and set your real WhatsApp number:

```js
whatsappNumber: "91XXXXXXXXXX", // 91 = India, then the 10-digit number, no '+'/spaces
```

Edit the menu in [`src/data/menu.js`](src/data/menu.js). The data is shaped like
an API response, so it can later be replaced by `fetch('/api/menu')` from a
Node.js backend without touching any UI components.

## Project Structure

```
src/
├─ components/
│  ├─ AnnouncementBar.jsx # scrolling offers strip
│  ├─ Header.jsx          # sticky nav + Call to Order
│  ├─ Hero.jsx            # photo hero, trust badges, CTAs
│  ├─ Features.jsx        # "Why B&B Pizza" strip
│  ├─ Menu.jsx            # search + scroll-spy controller
│  ├─ CategoryNav.jsx     # sticky search + category pills
│  ├─ MenuSection.jsx     # one category group
│  ├─ MenuItem.jsx        # card: veg mark, bestseller, sizes
│  ├─ About.jsx           # brand story + stats
│  ├─ Reviews.jsx         # customer testimonials
│  ├─ Visit.jsx           # hours, "Open now", location card
│  ├─ FAQ.jsx             # accordion
│  ├─ FloatingCart.jsx    # bottom "View Order" bar
│  ├─ CartModal.jsx       # order details + WhatsApp deep link
│  ├─ Footer.jsx          # CTA band, links, socials
│  ├─ ScrollToTop.jsx     # back-to-top button
│  └─ Reveal.jsx          # scroll-reveal wrapper
├─ context/
│  └─ CartContext.jsx     # cart state (reducer + localStorage)
├─ data/
│  ├─ config.js           # restaurant, hours, reviews, FAQ
│  └─ menu.js             # menu data (bestseller/spicy flags)
├─ App.jsx
└─ main.jsx
```

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. Import it on [vercel.com](https://vercel.com) — it auto-detects Vite.
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. Deploy. That's it.

## How the WhatsApp order works

When the user taps **Send Order via WhatsApp**, the app builds a message like:

```
Hello B&B Pizza! I would like to order:
2x Farmhouse Pizza - ₹598
1x Garlic Bread - ₹129

Total: ₹727

Please confirm my order.
```

…URL-encodes it, and opens
`https://wa.me/<number>?text=<encoded-message>` in a new tab.
