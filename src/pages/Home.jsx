import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import BannerSlider from "../components/BannerSlider";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";
import categoryConfig from "../data/categories";
import "../css/Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Fetch Products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);
      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = Object.keys(categoryConfig);

  const filteredProducts = products
    .filter((item) => {
      const matchSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.keyword || "").toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        selected === "All" ||
        item.category === selected;

      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "low":
          return a.price - b.price;

        case "high":
          return b.price - a.price;

        case "az":
          return a.name.localeCompare(b.name);

        case "za":
          return b.name.localeCompare(a.name);

        default:
          return 0;
      }
    });

  return (
    <div className="home">

      {/* Navbar */}
      <Navbar
        search={search}
        setSearch={setSearch}
      />

      {/* Banner */}
      <BannerSlider />

      {/* Product Controls */}
      <section className="product-section">

        <div className="section-header">
          <div>
            <span className="section-tag">
              Fresh & Fast
            </span>

            <h2>
              Shop Your Favorites
            </h2>

            <p>
              Everything you need, delivered quickly.
            </p>
          </div>

          <div className="sort-box">
            <span>Sort:</span>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
            >
              <option value="default">
                Recommended
              </option>

              <option value="low">
                Price: Low → High
              </option>

              <option value="high">
                Price: High → Low
              </option>

              <option value="az">
                Name: A → Z
              </option>

              <option value="za">
                Name: Z → A
              </option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="categories">
          {categories.map((cat) => (
            <CategoryCard
              key={cat}
              category={cat}
              selected={selected}
              setSelected={setSelected}
            />
          ))}
        </div>

        {/* Products */}
        <div className="products">

          {loading ? (
            <div className="empty-products">
              <h2>Loading Products...</h2>
            </div>
          ) : error ? (
            <div className="empty-products">
              <h2>{error}</h2>
            </div>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))
          ) : (
            <div className="empty-products">
              <div className="empty-icon">
                🔍
              </div>

              <h2>
                No Products Found
              </h2>

              <p>
                Try searching for something else.
              </p>
            </div>
          )}

        </div>

      </section>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;