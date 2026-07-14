import "../css/Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">
      <h2>Subscribe for Bike Updates</h2>

      <input
        type="email"
        placeholder="Enter Email"
      />

      <button>Subscribe</button>
    </section>
  );
}

export default Newsletter;