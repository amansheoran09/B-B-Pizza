# B&B Pizza 🍕

A single-page, mobile-first ordering site for **B&B Pizza** (Badhra). Customers
browse a digital menu, build a cart in local state, and send the order straight
to the restaurant's **WhatsApp** — no payment gateway, no backend required.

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
│  ├─ Header.jsx        # sticky nav + "View Menu" anchor
│  ├─ Hero.jsx          # headline + "Order Now" CTA
│  ├─ MenuSection.jsx   # one category group
│  ├─ MenuItem.jsx      # item card + Add / qty stepper
│  ├─ FloatingCart.jsx  # bottom "View Order" bar
│  ├─ CartModal.jsx     # order summary + WhatsApp deep link
│  └─ Footer.jsx
├─ context/
│  └─ CartContext.jsx   # cart state (reducer + hook)
├─ data/
│  ├─ config.js         # restaurant + WhatsApp config
│  └─ menu.js           # dummy menu data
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
