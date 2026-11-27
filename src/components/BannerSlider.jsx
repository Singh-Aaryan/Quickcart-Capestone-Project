import { useEffect, useState } from "react";
import "../css/BannerSlider.css";

const banners = [
  {
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85",
    title: "Fresh Groceries",
    subtitle: "Everything you need, delivered fast",
    button: "Shop Now",
  },
  {
    image:
      "https://images.unsplash.com/photo-1601598851547-4302969dcd8f?auto=format&fit=crop&w=1200&q=85",
    title: "Fresh Fruits & Vegetables",
    subtitle: "Healthy choices for your everyday needs",
    button: "Explore Now",
  },
  {
    image:
      "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=1200&q=85",
    title: "Dairy & Essentials",
    subtitle: "Milk, cheese, butter and more",
    button: "Shop Now",
  },
];

function BannerSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="banner-section">
      <div className="banner-slider">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`banner-slide ${
              current === index ? "active" : ""
            }`}
            style={{
              backgroundImage: `url(${banner.image})`,
            }}
          >
            <div className="banner-overlay"></div>

            <div className="banner-content">
              <span className="banner-label">
                ⚡ Quick Delivery
              </span>

              <h1>{banner.title}</h1>

              <p>{banner.subtitle}</p>

              <button>{banner.button}</button>
            </div>
          </div>
        ))}

        <div className="banner-dots">
          {banners.map((_, index) => (
            <button
              key={index}
              className={current === index ? "active" : ""}
              onClick={() => setCurrent(index)}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BannerSlider;