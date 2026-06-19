import React, { useMemo, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const menuDrinks = [
  {
    name: "Caramel Bloom Latte",
    price: "$7.50",
    tag: "House favorite",
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Velvet Mocha",
    price: "$6.80",
    tag: "Chocolate",
    image:
      "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Golden Cappuccino",
    price: "$6.30",
    tag: "Classic",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cinnamon Cloud",
    price: "$7.20",
    tag: "Spiced",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Iced Vanilla Cream",
    price: "$6.90",
    tag: "Cold",
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Honey Espresso",
    price: "$7.00",
    tag: "Sweet",
    image:
      "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cocoa Affogato",
    price: "$8.00",
    tag: "Dessert",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Brown Sugar Cold Brew",
    price: "$7.80",
    tag: "Bold",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
  },
];

const bites = [
  {
    name: "Chocolate Croissant",
    price: "$5.50",
    image:
      "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Garden Toast",
    price: "$9.00",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Berry Pancakes",
    price: "$10.50",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cocoa Layer Cake",
    price: "$8.75",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
  },
];

const trends = [
  {
    name: "Ube Flavoured Something Coffee",
    short: "A creamy iced latte with soft vanilla, coconut milk, and a dreamy purple ube finish.",
    price: "$10",
    accent: "#8d4c94",
    image:
      "https://images.unsplash.com/photo-1558122104-355edad709f6?auto=format&fit=crop&w=900&q=80",
    splash: "radial-gradient(circle at 30% 30%, #b46ab8, #6f3778 66%)",
    ingredients: [
      "Fresh ube powder",
      "A hint of vanilla",
      "Creamy coconut milk",
      "Locally brewed coffee",
      "Finished with heavy cream",
      "Served over ice",
    ],
  },
  {
    name: "Strawberry Matcha Drink",
    short: "Earthy matcha, strawberry syrup, brown sugar, and cream over ice.",
    price: "$9",
    accent: "#d56074",
    image:
      "https://images.unsplash.com/photo-1749104028327-a33087ea4f47?auto=format&fit=crop&w=900&q=80",
    splash: "linear-gradient(135deg, #f08aa1, #83b46c)",
    ingredients: [
      "Fresh matcha powder",
      "Fresh strawberries",
      "Creamy milk",
      "Brown sugar",
      "Finished with heavy cream",
      "Served over ice",
    ],
  },
  {
    name: "Buttery Caramel Drizzle Latte",
    short: "A rich espresso latte finished with caramel ribbons and cold cream.",
    price: "$8",
    accent: "#d7842d",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
    splash: "linear-gradient(135deg, #f1a23b, #b45a17)",
    ingredients: [
      "Double espresso",
      "Buttery caramel",
      "Steamed milk",
      "Whipped cream",
      "Sea salt",
      "Served chilled or hot",
    ],
  },
  {
    name: "Pistachio Cake Matcha",
    short: "Matcha foam, pistachio cream, oat milk, and a small square of cocoa cake.",
    price: "$11",
    accent: "#7a9d4b",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80",
    splash: "linear-gradient(135deg, #9dbd62, #5d7839)",
    ingredients: [
      "Ceremonial matcha",
      "Pistachio cream",
      "Oat milk",
      "Cocoa cake crumb",
      "Brown sugar",
      "Served over ice",
    ],
  },
  {
    name: "Mocha Cloud Cold Brew",
    short: "Cold brew folded through chocolate cream with a soft mocha cloud topper.",
    price: "$9",
    accent: "#704229",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80",
    splash: "linear-gradient(135deg, #7b432a, #2d1d17)",
    ingredients: [
      "Slow steeped cold brew",
      "Dark cocoa",
      "Vanilla cream",
      "Chocolate curls",
      "Light foam",
      "Served over ice",
    ],
  },
];

const comments = [
  ["Princess", "I tried this latte because the color was really pretty, and I'm literally obsessed!"],
  ["Jonathan", "These drinks are dangerously good. Might regret my financial decisions later."],
  ["Maya", "The cream is so smooth and the flavors actually taste fresh."],
];

function Header({ page, setPage }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => setPage("home")} aria-label="Coffee shop home">
        <span className="brand-mark">cs</span>
        <span>Coffee Shop</span>
      </button>
      <nav aria-label="Main navigation">
        {["home", "menu", "trending"].map((item) => (
          <button
            key={item}
            className={page === item ? "active" : ""}
            onClick={() => setPage(item)}
          >
            {item === "trending" ? "Trending drinks" : item}
          </button>
        ))}
      </nav>
      <button className="order-button" onClick={() => setPage("menu")}>Order</button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-mark">cs</div>
      <div>
        <h3>Coffee Shop</h3>
        <p>Warm drinks, good bites, and small moments worth lingering over.</p>
      </div>
      <div className="footer-cols">
        <span>Home</span>
        <span>Menu</span>
        <span>Trending</span>
        <span>Contact</span>
      </div>
    </footer>
  );
}

function Home({ setPage }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Enjoy your</p>
          <h1>Morning Coffee.</h1>
          <p>
            Freshly brewed comfort, soft pastries, and calm corners made for
            slow starts and sweet conversations.
          </p>
          <button className="pill-button" onClick={() => setPage("menu")}>Explore menu</button>
        </div>
        <div className="hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85"
            alt="Coffee beans and a cup of coffee"
          />
        </div>
      </section>

      <section className="stats">
        <article>
          <strong>16+</strong>
          <span>coffee blends</span>
        </article>
        <article>
          <strong>32</strong>
          <span>fresh menu items</span>
        </article>
        <article>
          <strong>4.9</strong>
          <span>guest rating</span>
        </article>
      </section>

      <section className="featured">
        <div className="section-heading">
          <p className="eyebrow">The favourite</p>
          <h2>Roasted daily, served with care.</h2>
        </div>
        <div className="feature-band">
          <p>
            We use balanced espresso, creamy milk options, and seasonal flavors
            for drinks that feel familiar but still a little special.
          </p>
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1100&q=85"
            alt="Roasted coffee beans"
          />
        </div>
      </section>

      <Reviews />
    </main>
  );
}

function Menu() {
  return (
    <main className="menu-page">
      <section className="menu-intro">
        <p className="eyebrow">Menu</p>
        <h1>Good coffee, no shortcuts.</h1>
        <p>Choose your mood: soft, bold, iced, sweet, or something to share.</p>
      </section>

      <ProductGrid title="Coffee and drinks" items={menuDrinks} />
      <ProductGrid title="Quick bites" items={bites} compact />

      <section className="quote-row">
        <blockquote>
          "There is a little bit of joy in every cup, especially the first one."
        </blockquote>
      </section>
    </main>
  );
}

function ProductGrid({ title, items, compact }) {
  return (
    <section className={compact ? "product-section compact" : "product-section"}>
      <div className="section-heading">
        <h2>{title}</h2>
      </div>
      <div className="product-grid">
        {items.map((item) => (
          <article className="product-card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <light>{item.tag || "Fresh today"}</light>
              <strong>{item.price}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Trending() {
  const [index, setIndex] = useState(0);
  const [spin, setSpin] = useState(0);
  const drink = trends[index];
  const nextDrink = useMemo(() => trends[(index + 1) % trends.length], [index]);

  function next() {
    setSpin((value) => value + 1);
    setIndex((value) => (value + 1) % trends.length);
  }

  return (
    <main className="trend-page">
      <section className="trend-hero" style={{ "--accent": drink.accent }}>
        <div className="swirl swirl-one" style={{ background: drink.splash }} />
        <div className="swirl swirl-two" style={{ background: nextDrink.splash }} />
        <div className="trend-title">
          <p className="eyebrow">Trending now</p>
          <h1 key={`title-${index}-${spin}`}>{drink.name}</h1>
          <span>Price: {drink.price}</span>
        </div>

        <button className="arrow-button" onClick={next} aria-label="Show next trending drink">
          <span>→</span>
        </button>
      </section>

      <section className="crafted" key={`drink-${index}-${spin}`}>
        <div className="crafted-copy">
          <h2>Crafted With</h2>
          <ul>
            {drink.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </div>
        <img src={drink.image} alt={drink.name} />
      </section>

      <section className="drink-note">
        <p>{drink.short}</p>
      </section>

      <Reviews />
    </main>
  );
}

function Reviews() {
  return (
    <section className="reviews">
      <h2>What people are saying</h2>
      <div className="review-list">
        {comments.map(([name, text]) => (
          <article className="review" key={name}>
            <img
              src={`https://i.pravatar.cc/96?u=${name}`}
              alt=""
              aria-hidden="true"
            />
            <div>
              <p>{text}</p>
              <span>{name} | Coffee lover</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Header page={page} setPage={setPage} />
      {page === "home" && <Home setPage={setPage} />}
      {page === "menu" && <Menu />}
      {page === "trending" && <Trending />}
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
