
import ButtonAnimate from "./components/ButtonAnimate";
import { useEffect, useRef, useState } from "react";
import Card from "./components/Card";
import { motion, stagger, useAnimate, useInView, useMotionValueEvent, useScroll } from "motion/react";
import GallaryCard from "./components/GallaryCard";
import LayoutCards from "./components/LayoutCards";
import SingleElementLayoutOne from "./components/SingleElementLayoutOne";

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
let text=`A book must be the axe for the frozen sea within us. That is my
            belief. We ought to read only the kind of books that wound and stab
            us.We ought to read only the kind of books that wound and stab us.`
const arr=[""];
text.split(" ").map(t=>{
  if(t!==""){
    arr.push(t);
  }
})



function App(){

const[scope,animate]=useAnimate()
const [scope2,animate2]=useAnimate()


 console.log(arr)
// const scopeRef=useRef<HTMLDivElement>(null)
const inView=useInView(scope)

const[open,setOpen]=useState(true)
const handler=()=>{
  setOpen(false)
}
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
  const start=()=>{
    animate('span',{
      opacity:1,
     filter:'blur(0px)',
      y:0
      
    },{
      duration:0.1,
      delay:stagger(0.3)
      // staggerChildren:0.4


    })
  }
  useEffect(()=>{
   if(inView){
    start()
   }
   else{
    animate(
      "span",
      { opacity: 0, filter: 'blur("10px")', y: 10 },
      {
        duration: 0.2,
        staggerDirection:-1,

      },
    );
   }
  },[inView,scope,animate])

  const handlerAnimate=async()=>{
    (animate2(
      ".text",
      {
        opacity: 0,
      },
      { delay: 0.2 },
    ),
      await animate2(
        "button",
        {
          width: "5rem",
          borderRadius: "1000px",
        },
        {
          delay: 0.1,
          duration: 0.3,
        },
      ),
      await animate2(
        "button",
        {
          scale: [1, 1.2, 0.8, 1.1, 0.98, 1.02, 0.99, 1.03, 0.97, 1.01, 1],
          background: "linear-gradient(to right,#777,#eee)",
        },
        {
          duration: 0.7,
        },
      ),
      await animate2(
        ".icon",
        {
          opacity: 1,
        },
        {
          duration: 0.3,
        },
      ),
      await animate2(
        ".icon path",
        {
          display:"flex",
          pathLength: 1,
          pathOffset:0
          
        },
        {
          duration: 0.6,
          delay: 0.3,
        },
      ));
  }
  return (
    <div className="[perspective::1000px] transform-3d  bg-neutral-100">
      <div className="min-h-screen flex items-center justify-center">
        <ButtonAnimate />
      </div>

      <div className="bg-gray-200 min-h-screen flex items-center justify-center ">
        <Card open={open} handler={handler} />
      </div>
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
      <div className="min-h-screen flex items-center justify-center bg-gray-500 ">
        <div
          ref={scope}
          className="w-200 wrap-break-word text-4xl font-semibold leading-15"
        >
          <p className="flex flex-wrap">
            {arr.map((word, idx) => {
              return (
                <p key={idx} className="flex gap-x-4">
                  <motion.span
                    style={{ opacity: 0, filter: 'blur("10px")', y: 10 }}
                    className="flex"
                  >
                  <span>{word}</span>
                  
                  </motion.span>
                </p>
              );
            })}
          </p>
        </div>
      </div>
      <div className="min-h-screen relative flex items-center justify-center">
        <LayoutCards />
      </div>
      <div className="min-h-screen relative flex items-center justify-center">
        <SingleElementLayoutOne />
      </div>
      <div
        ref={scope2}
        id="textone"
        className="min-h-screen relative flex items-center justify-center "
      >
        <button
          onClick={handlerAnimate}
          className="w-100 bg-linear-to-r from-purple-500 via-violet-600 to-indigo-500 rounded-lg h-20 text-white font-medium cursor-pointer relative flex items-center justify-center"
        >
          <span className="text">Buy Now ($199)</span>
          <motion.svg
            initial={{ pathLength: 0, pathOffset: 1 }}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="h-8 w-8 icon top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  absolute inset-0 lucide lucide-check-icon lucide-check"
          >
            <motion.path
              initial={{
                display:"none",
                pathLength: 0,
                pathOffset:1
              }}
              d="M20 6 9 17l-5-5"
            />
          </motion.svg>
        </button>
      </div>
    </div>
  );
}

export default App