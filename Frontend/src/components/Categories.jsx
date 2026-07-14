import "../css/Categories.css";

function Categories() {
  return (
    <section className="categories">
      <h2>Categories</h2>

      <div className="category-container">
        <div className="card">Sports Bikes</div>
        <div className="card">Adventure Bikes</div>
        <div className="card">Cruisers</div>
        <div className="card">Accessories</div>
      </div>
    </section>
  );
}

export default Categories;