import bikes from "../data/bikes";
import BikeCard from "./BikeCard";

function FeaturedBikes() {
  return (
    <section className="featured">
      <h2>Featured Blogs</h2>

      <div className="bike-grid">
        {bikes.map((bike) => (
          <BikeCard key={bike.id} bike={bike} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedBikes;