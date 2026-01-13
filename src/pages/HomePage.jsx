import ProductCard from "../components/ProductCard";
import NewArrival from "../components/NewArrival";
import Aesthe from "../components/Aesthe";
import Banner from "../components/Banner";
import Watch from "../components/Watch";
import Bann from "../components/Bann";
import ImageSlider from "../components/ImageSilder";
import one from "../assets/output_images/1.png";
import two from "../assets/output_images/2.png";
import three from "../assets/output_images/3.png";
import four from "../assets/output_images/4.png";
import five from "../assets/output_images/5.png";
import six from "../assets/output_images/6.png";
import seven from "../assets/output_images/7.png";

const images = [
  {
    src: one,
    title: "Classic Kerala Kasavu Saree",
    description:
      "A timeless off-white kasavu saree accented with a rich golden zari border, representing the elegance of Kerala tradition.",
    price: 2499,
  },
  {
    src: two,
    title: "Onam Special Handwoven Saree",
    description:
      "A graceful handwoven saree crafted for festive occasions, featuring a soft texture and refined kasavu detailing.",
    price: 2899,
  },
  {
    src: three,
    title: "Pure Silk Kasavu Saree",
    description:
      "Made from premium silk fabric, this saree offers a luxurious drape with intricate golden zari craftsmanship.",
    price: 3299,
  },
  {
    src: four,
    title: "Traditional Kerala Set Saree",
    description:
      "A classic Kerala set saree with an elegant off-white base and subtle golden border, perfect for traditional wear.",
    price: 1999,
  },
  {
    src: five,
    title: "Festive Kasavu Zari Saree",
    description:
      "A premium festive kasavu saree featuring rich zari work, ideal for weddings and special celebrations.",
    price: 3599,
  },
  {
    src: six,
    title: "Elegant Handloom Kasavu Saree",
    description:
      "Crafted on traditional handlooms, this saree blends comfort and elegance with a beautifully finished gold border.",
    price: 2799,
  },
  {
    src: seven,
    title: "Heritage Kasavu Saree",
    description:
      "Inspired by Kerala’s cultural heritage, this grand kasavu saree showcases intricate detailing and timeless appeal.",
    price: 3999,
  },
];


const HomePage = ({ selected, setSelected, cartItems, setCartItems }) => {
  return (
    <div>
      <div className="min-h-screen bg-[bisque] flex flex-col gap-x-10">
        {/* Swiper gallery */}
        <div data-aos="fade-up" className="flex-1 flex items-center justify-center relative overflow-visible">
          <ImageSlider images={images} onSelect={setSelected} />
        </div>

        {/* Modal overlay */}
        {selected && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="relative">
              <ProductCard product={selected} onClose={() => setSelected(null)} cartItems={cartItems}         // pass cart state
                setCartItems={setCartItems} />
            </div>
          </div>
        )}
      </div>

      {/* Sections */}
      <NewArrival
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
      <Aesthe />
      <Banner />
      <Watch />
      <Bann />
    </div>
  );
};

export default HomePage;
