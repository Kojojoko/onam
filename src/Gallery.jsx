import { useState } from "react";
import ProductCard from "./ProductCard";
import one from "./output_images/1.png";
import two from "./output_images/2.png";
import three from "./output_images/3.png";
import four from "./output_images/4.png";
import five from "./output_images/5.png";
import six from "./output_images/6.png";
import seven from "./output_images/7.png";

const images = [
    {
      src: one,
      title: "கசவு சேலை",
      description: "உயர்தர பாரம்பரிய கேரள சேலை",
      price: 2499,
    },
    {
      src: two,
      title: "ഓണം സാരി",
      description: "Premium handwoven saree",
      price: 2899,
    },
    {
      src: three,
      title: "பட்டு கசவு சேலை",
      description: "மென்மையான பட்டுத் துணியுடன் கசவு வேலைப்பாடு",
      price: 3299,
    },
    {
      src: four,
      title: "Kerala Set Saree",
      description: "Classic off-white saree with golden kasavu border",
      price: 1999,
    },
    {
      src: five,
      title: "ഓണം സ്പെഷ്യൽ കസവ്",
      description: "Handwoven kasavu saree for festive occasions",
      price: 3599,
    },
    {
      src: six,
      title: "Traditional Kasavu",
      description: "Elegant Kerala traditional saree with rich border",
      price: 2799,
    },
    {
      src: seven,
      title: "ഓണം പാരമ്പര്യം",
      description: "Grand Onam saree with premium zari work",
      price: 3999,
    },
  ];



export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="flex gap-6 justify-center">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt=""
            onClick={() => setSelected(img)
                
            }
            
            className="h-75 cursor-pointer transition-transform hover:scale-105"
          />
        ))}
      </div>

      <div className="flex gap-6 justify-center">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt=""
            onClick={() => setSelected(img)
                
            }
            
            className="h-75 cursor-pointer transition-transform hover:scale-105"
          />
        ))}
      </div>

      {selected && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <ProductCard product={selected} onClose={() => setSelected(null)} />
  </div>
)}
    </>
  );
}
