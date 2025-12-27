import React from 'react'
import r1 from "./arrival/r1.jpg";
import r2 from "./arrival/r2.jpg";
import s1 from "./arrival/s1.jpg";
import wid2 from "./arrival/wid2.jpg";
import wid1 from "./arrival/wid1.jpg";
import a1 from "./arrival/a1.jpg";


const images =[
    r1,r2,s1,wid1,wid2,a1
]

const Aesthe = () => {
  return (
    <section className='bg-[bisque] border'>
          <div className='flex flex-wrap gap-4'>
       {images.map((item,i)=>
       <div key={i} className='object-contain w-[200px]'>
        <img src={item}></img>
       </div>)}
    </div>
    </section>
  
  )
}

export default Aesthe