import ArrivalCard from "./ArrivalCard";
import arrivals from "../data/arrivalsData";

const NewArrival = ({ cartItems, setCartItems }) => {
  return (
    <section className="w-full min-h-[150px] bg-[bisque]">
      <div className="text-center h-[60px]">
        <h3 className="text-3xl font-bold text-black pb-10 mb-10">
          New Arrivals
        </h3>
      </div>

      {/* Grid */}
      <div
        className="
        grid
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-6
        justify-items-center
      "
        data-aos="fade-right"
      >
        {arrivals.map((item, i) => (
          <ArrivalCard
            key={i}
            item={item}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        ))}
      </div>
    </section>
  );
};

export default NewArrival;
