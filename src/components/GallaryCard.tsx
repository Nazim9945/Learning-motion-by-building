import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'motion/react';
import cat from '../../public/cat.jpg'
import { useRef } from 'react';


interface Props{
    
    title: string;
    icon: string;
    description: string;
    img: string;

}
const GallaryCard = (data:Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  
  const ytranslate=useSpring(useTransform(scrollYProgress,[0,1],[200,-300]),{
    mass:5,
    damping:10,
    bounce:2
  })
  const opacity = useTransform(scrollYProgress, [0.2, 0.45, 0.85], [0, 1, 0]);
  const blurVal=useTransform(scrollYProgress,[0.5,1],[0,10])
  const scale = useTransform(scrollYProgress, [0.20, 0.45,1], [0.25, 1, 0.45]);
//   useMotionValueEvent(scrollYProgress, "change", (latest) => {
//     console.log("value is -> ", latest);
//   });
  return (
    <div
      ref={ref}
      key={data.title}
      className="flex  justify-between items-center  py-32  w-xl  text-white"
      
    >
      <motion.div
        style={{
         filter:useMotionTemplate`blur(${blurVal}px)`
        }}
        className="flex flex-col gap-7"
      >
        <div>{data.icon}</div>
        <div className="text-3xl font-semibold">{data.title}</div>
        <div className="text-gray-500 text-sm">{data.description}</div>
      </motion.div>
      <motion.div
        style={{
          scale: scale,
          y: ytranslate,
          opacity
        }}
        className=" rounded-md overflow-hidden  h-80 bg-blue-900"
      >
        <img
          className="h-full w-full object-cover"
          src={cat}
          alt={data.title}
        />
      </motion.div>
    </div>
  );
}

export default GallaryCard