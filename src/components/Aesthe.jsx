import React from 'react'
import r1 from "../assets/arrival/r1.jpg";
import r2 from "../assets/arrival/r2.jpg";
import s1 from "../assets/arrival/s1.jpg";
import wid2 from "../assets/arrival/wid2.jpg";
import wid1 from "../assets/arrival/wid1.jpg";
import a1 from "../assets/arrival/a1.jpg";
import wi1 from "../assets/arrival/wi1.jpg";


const images = [
  r1, r2, s1, wid1, wid2, a1, wi1
]
const Aesthe = () => {
  return (
    <section className="min-h bg-[bisque]  flex flex-rpw">
      {/* inner wrapper to avoid flex interference */}
      <div className="relative">

        {/* THIS is the element we move */}
        <div
          style={{
            width: "600px",
            marginLeft: "20px",
            marginTop: "20px",
            display: "flex",

          }}
          data-aos="fade-up"
        >
          <img
            src={r1}
            alt="aesthe"
            style={{
              width: "40%",
              display: "block",
            }}
          />
          <img
            src={r2}
            alt="aesthe"
            style={{
              width: "40%",
              display: "block",
              marginLeft: "20px",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          />
        </div>

      </div>
      <div className='relative'>
        <div
          style={{
            width: "500px",
            marginTop: "40px",
            display: "flex",
          }}
        >

          <div className='w-150 h-96 flex border mt-32 items-center justify-center'>
            <div className='w-[300px] '>
              <h2 className=' text-3xl text-blue-950'>
                Onam greetings to you and your family. May this festival bring success and prosperity to all your endeavors.
              </h2>
            </div>
          </div>

        </div>

      </div>

      <div className='relative'>
        <div
          style={{
            width: "300px",
            marginLeft: "10px",
            display: "flex",
            flexDirection: "column"

          }}
          data-aos="fade-left"
        >

          <img src={s1}
            style={{
              width: "100%",
              display: "block",
            }}
          >
          </img>
          <img src={wi1}
            style={{
              width: "100%",
              display: "inline",
              marginBottom: "20px",
              marginTop: "5px"
            }}
          >
          </img>

        </div>
      </div>

    </section>
  );
};

export default Aesthe