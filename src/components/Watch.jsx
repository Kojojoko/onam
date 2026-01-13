import React from 'react'
import v1 from '../assets/watch/v1.mp4'
import v2 from '../assets/watch/v2.mp4'
import v3 from '../assets/watch/v3.mp4'
import v4 from '../assets/watch/v4.mp4'
import v5 from '../assets/watch/v5.mp4'

let v = [v1, v2, v3, v4, v5]

const Watch = () => {
  return (
    <div>
      <section className="w-full min-h-150 bg-[bisque] ">
        <div className="text-center h-[60px]">

          <h3 className="text-3xl text-black font-mono font-bold pb-10 mb-10">
            Buy By Watching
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
      "
          data-aos="fade-up"
        >

          {
            v.map((item, i) => (
              <video key={i} autoPlay muted playsInline loop>
                <source src={item} />
              </video>
            ))}


        </div>

      </section>
    </div>
  )
}

export default Watch