# ✨ CLOTHÉ — The Art of Dressing

<p align="center">
  
**Live Demo:** https://clothe-store-wine.vercel.app/
  
### A Modern & Elegant Fashion E-Commerce Experience

Discover timeless fashion, explore curated collections, and enjoy a seamless shopping experience.

</p>

---

## 🛍️ About The Project

**CLOTHÉ** is a modern, responsive fashion e-commerce frontend website designed to deliver a premium online shopping experience.

The platform features dedicated collections for Men, Women, and Kids, interactive product cards, wishlist management, shopping cart functionality, product search, filtering, and a complete frontend checkout experience.

Built with a focus on elegant UI, responsive layouts, and interactive functionality.

---

## ✨ Key Features

### 🏠 Shopping Experience
- Elegant and modern homepage.
- Dedicated Men, Women, and Kids collections.
- New Arrivals section.
- Dynamic fashion product fetching through API.
- Product details pages.
- Interactive product cards.
- Quick View navigation.

### 🛒 Shopping Cart
- Add products to cart.
- Remove products from cart.
- Update product quantities.
- Dynamic cart item count.
- Automatic price calculations.
- Checkout interface.
- Order confirmation page.
- Interactive toast notifications.

### ❤️ Wishlist
- Add products to favourites.
- Remove products from wishlist.
- Dedicated Wishlist page.
- Wishlist persistence using LocalStorage.

### 🔎 Search & Filters
- Product search functionality.
- Category filtering.
- Price: Low to High.
- Price: High to Low.
- Alphabetical sorting.
- Clear filters option.

### 👤 Account
- Login interface.
- Create Account interface.
- Frontend demo authentication.
- Account data persistence using LocalStorage.

### 📱 Responsive Design
- Desktop-friendly layouts.
- Tablet responsiveness.
- Mobile-friendly navigation.
- Responsive product grids.
- Adaptive shopping experience.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| React Router DOM | Page navigation |
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| Lucide React | Interface icons |
| REST API / Fetch | Product data fetching |
| LocalStorage | Browser-side data persistence |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
CLOTHE-Store/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── Toast.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Men.jsx
│   │   ├── Women.jsx
│   │   ├── Kids.jsx
│   │   ├── NewArrivals.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Account.jsx
│   │   └── Search.jsx
│   │
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   │
│   ├── services/
│   │   └── productsApi.js
│   │
│   ├── data/
│   │   └── products.json
│   │
│   ├── App.js
│   ├── index.js
│   └── style.css
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run CLOTHÉ locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd CLOTHE-Store
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🎨 Design Philosophy

CLOTHÉ follows a minimal and elegant fashion-inspired design approach.

- Neutral and sophisticated color palette.
- Clean typography.
- Smooth hover interactions.
- Consistent spacing and layouts.
- User-friendly navigation.
- Responsive shopping experience.

---

## 🔐 Project Scope

This project is a **frontend e-commerce implementation**.

Account authentication, LocalStorage persistence, cart management, and checkout interactions are implemented on the client side. Real payment processing, secure authentication, and backend order management are not included.

---

## 🚀 Deployment

The project is prepared for deployment using **Vercel**.

Deployment can be completed by connecting the GitHub repository to Vercel.

---

## 👩‍💻 Developer

**Ayesha Khalid**

Frontend Developer | React.js Developer | UI/UX Enthusiast

---

## 💖 Acknowledgements

- React.js documentation
- Lucide Icons
- Fashion product dataset/API
- Open-source developer community

---

<p align="center">

### ✨ CLOTHÉ — Style That Speaks. Elegance That Lasts. ✨

Made with ❤️ and React.js.

</p>
