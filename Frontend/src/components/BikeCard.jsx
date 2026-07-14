import "../css/Bike.css";

function BikeCard({ bike }) {
  return (
    <div className="bike-card">
      <img src={bike.image} alt={bike.title} />

      <h3>{bike.title}</h3>

      <p>{bike.description}</p>

      <button>Read More</button>
    </div>
  );
}

export default BikeCard;