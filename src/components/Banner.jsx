import React from 'react'
import wid1 from "../assets/arrival/wid1.jpg";
import ArrivalCard from './ArrivalCard';
import NewArrival from './NewArrival';
import a1 from "../assets/arrival/a1.jpg";

const Banner = () => {
  return (
    <div data-aos="fade-right">
      <section className="min-h bg-[bisque] flex flex-rpw ">
        {/* inner wrapper to avoid flex interference */}
        <div className="relative">
          <div
            style={{
              width: "100%",
              marginTop: "10px",
              display: "flex",

            }}
            data-aos="fade-up"
          >
            <img src={wid1}
              style={{
                width: "100%",
                height: "600px",
                display: "block",
                objectFit: "contain"
              }}
            ></img>
          </div>
          <div className="absolute inset-0 flex flex-col items-end justify-center text-right mr-10">
            <h1 className="text-6xl  text-white/70 drop-shadow-lg translate-x-[-90px]">
              Timeless Sarees for
            </h1>
            <p className="text-6xl  text-white/70 drop-shadow-lg translate-x-[-70px]">
              a Timeless Festival
            </p>

          </div>

        </div>
        <div className="relative flex">
          <div
            style={{
              width: "100%",
              marginTop: "40px",
              marginBottom: "60px",
              marginLeft: "30px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",

            }}
          >

            <div className="card w-[400px] shadow-sm relative mt-10" data-aos="fade-up">
              {/* Image as full background */}
              <img
                src={a1}
                alt="Onam Saree"
                className="reveal w-full h-full object-contain mt-1"
              />

              {/* Overlay content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/30">
                <p className="mb-4 text-white text-lg ">
                  “From Kerala’s Looms to Your Festive Heart”
                </p>
                <div className="card-actions">
                  <button className="btn btn-secondary">
                    SHOP NOW
                  </button>
                </div>
              </div>
            </div>




          </div>


        </div>

        <div>

        </div>


      </section>

    </div>
  )
}

export default Banner