import { useState } from 'react';
import catImage from '../../public/cat.jpg'
import {X} from 'lucide-react'
// import useOutsideClick from '../hooks/useOutsideClick';
import { motion } from 'motion/react';
const data = [
  {
    title: "Mountain Sunrise",
    des: "A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.",
    img: catImage,
  },
  {
    title: "City Skyline",
    des: "A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.",
    img: catImage,
  },
  {
    title: "Forest Trail",
    des: "A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.",
    img: catImage,
  },
  {
    title: "A Mad Guy",
    des: "A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.A beautiful sunrise over the mountains with golden light.",
    img: catImage,
  },
];

const LayoutCards = () => {
    
    const [card, setCard] = useState<{
      title: string;
      des: string;
      img: string;
    } | null>(null);
    // const ref=useOutsideClick(()=>setCard(null))
    
  return (
    <div className="flex flex-col items-center justify-center gap-10">
      {card && (
        <div className="absolute inset-0  bg-black/80 backdrop-blur-sm"></div>
      )}
      {card && (
        <motion.div
          className="absolute  z-100  w-70 h-120 flex flex-col items-center justify-center bg-white rounded-md p-3 gap-3 border-gray-400 border"
          layoutId={`cat-${card.title}`}
        >
          <div className="w-full h-[47%] mb-4">
            <div
              className="w-8 h-8 rounded-full p-3 absolute right-0 top-2 "
              onClick={() => setCard(null)}
            >
              <X />
            </div>
            <motion.img
              layoutId={`img-${card.title}`}
              src={card.img}
              alt={card.title}
              className="w-full h-full object-cover  rounded-md"
            />
            <p className="font-semibold">{card.title}</p>
          </div>
          <div className="flex-1 overflow-x-scroll border-gray-400 rounded-md p-2 mask-[linear-gradient(to_top,transparent,black_80%)]">
            <p className="text-gray-400">{card.des}</p>
          </div>
        </motion.div>
      )}
      {data.map((d) => {
        return (
          <motion.div
            layoutId={`cat-${d.title}`}
            key={d.title}
            className="border-gray-400 w-[70%] py-2 px-4 h-20 rounded-md flex items-center justify-center gap-2 p-2 overflow-hidden bg-white cursor-pointer"
            onClick={() => setCard(d)}
          >
            <div className="w-[10%]">
              <motion.img
                layoutId={`img-${d.title}`}
                src={d.img}
                alt={d.title}
                className="w-15 h-15 object-center  rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2 p-2 flex-1">
              <p className="font-semibold">{d.title}</p>
              <p className="text-gray-500">{`${d.des.substring(0, 100)}...`}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default LayoutCards;
