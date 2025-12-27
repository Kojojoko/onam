import ArrivalCard from "./ArrivalCard";
import arrivals from "./arrivalsData";

const NewArrival = () => {
  return (
    <section className="w-full bg-[bisque] px-6 py-10">
    <div className="mb-10 text-center h-[60px]">
        
    <h3 className="text-3xl font-bold pb-10 mb-10">
      New Arrivals
    </h3>
    </div>
  
  

      {/* Grid */}
      <div className="
        grid
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-13
        justify-items-center
      ">
        {arrivals.map((item, i) => (
          <ArrivalCard key={i} item={item} />
        ))}
      </div>

    </section>
  );
};

export default NewArrival;
