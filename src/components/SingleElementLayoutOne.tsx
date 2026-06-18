import { motion } from "motion/react";
import { useState } from "react";

const data = [
  {
    title: "Home",
    to: "/home",
  },
  {
    title: "About",
    to: "/about",
  },
  {
    title: "Contact",
    to: "/contact",
  },
  {
    title: "Login",
    to: "/login",
  },
];
const SingleElementLayoutOne = () => {
    const[hover,setHover]=useState<string | null>(null)
  return (
    <div className="w-130 mx-auto bg-white rounded-full  flex items-center justify-between border">
        {
            data.map(d=>{
                return (
                  <div
                  
                    className="w-full relative py-2 px-4 rounded-full text-gray-500 text-center cursor-pointer"
                    onMouseEnter={() => setHover(d.title)}
                    onMouseLeave={() => setHover(null)}
                  >
                    <p className="relative z-10">{d.title}</p>
                  {hover===`${d.title}` &&  <motion.div layoutId="hallo" className="absolute inset-0 bg-black rounded-full "></motion.div>}
                  </div>
                );
            })
        }
    </div>
  )
}

export default SingleElementLayoutOne