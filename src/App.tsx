
import ButtonAnimate from "./components/ButtonAnimate";
import { useRef, useState } from "react";
import Card from "./components/Card";
import cat from '../public/cat.jpg'
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import GallaryCard from "./components/GallaryCard";
const Datas = [
  {
    title: "Fast Performance",
    icon: "⚡",
    description: "Optimized for speed and smooth user experience.",
    img: "",
  },
  {
    title: "Secure Authentication",
    icon: "🔒",
    description: "Advanced security features to protect user data.",
    img: "https://example.com/images/security.jpg",
  },
  {
    title: "Cloud Sync",
    icon: "☁️",
    description: "Access your data from anywhere with real-time syncing.",
    img: "https://example.com/images/cloud-sync.jpg",
  },
  {
    title: "Analytics Dashboard",
    icon: "📊",
    description: "Track key metrics and gain valuable insights.",
    img: "https://example.com/images/analytics.jpg",
  },
  {
    title: "24/7 Support",
    icon: "🎧",
    description: "Get help anytime from our dedicated support team.",
    img: "https://example.com/images/support.jpg",
  },
];
function App(){


// const[open,setOpen]=useState(true)
// const handler=()=>{
//   setOpen(false)
// }
const ref=useRef<HTMLDivElement>(null)
 const {scrollYProgress}=useScroll({
  target:ref,
  offset:['start end','end start']
 })
 const [backGround,setbackGround]=useState("")
  const background = ["#38b000", "#ffffff", "#ccc"];
  useMotionValueEvent(scrollYProgress,'change',(latest)=>{
    console.log(backGround)
    setbackGround(background[Math.floor(latest * (Datas.length)) % 3])
  })
  
  return (
    <div className="[perspective::1000px] transform-3d  bg-neutral-100">
      {/* <div className="min-h-screen flex items-center justify-center">
        <ButtonAnimate />
      </div>
      
      <div
      className="bg-gray-200 min-h-screen flex items-center justify-center ">
       <Card open={open} handler={handler}/>
      </div> */}
      <motion.div
        ref={ref}
        animate={{
          background: backGround,
        }}
        className="bg-gray-900 min-h-screen flex items-center justify-center"
      >
        <div className="max-w-4xl  mx-auto flex flex-col items-center justify-center p-4 gap-4">
          {Datas.map((data) => {
            return <GallaryCard key={data.title} {...data} />;
          })}
        </div>
      </motion.div>
    </div>
  );
}

export default App