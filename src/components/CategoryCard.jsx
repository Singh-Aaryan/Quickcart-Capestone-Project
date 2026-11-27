import "../css/CategoryCard.css";
import categoryConfig from "../data/categories";

function CategoryCard({ category, selected, setSelected }) {
  const config = categoryConfig[category] || categoryConfig.All;

  return (
    <button
      className={`category-btn ${selected === category ? "active" : ""}`}
      onClick={() => setSelected(category)}
    >
      <div
        className="category-image"
        style={{ background: `linear-gradient(145deg, ${config.from}, ${config.to})` }}
      >
        <span className="category-emoji">{config.emoji}</span>
      </div>

      <span className="category-name">{category}</span>
    </button>
  );
}

export default CategoryCard;
