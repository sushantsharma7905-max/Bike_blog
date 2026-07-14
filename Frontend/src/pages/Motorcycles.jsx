import ListingSection from "../components/ListingSection";

function Motorcycles() {
  return (
    <ListingSection
      title="Motorcycles"
      subtitle="Browse motorcycles shared by the community, or add your own review."
      endpoint="bikes"
      itemLabel="Bike"
    />
  );
}

export default Motorcycles;
