import { AnimatePresence, motion } from "motion/react";

import cat from '../../public/cat.jpg'
const Card = ({open,handler}:{open:boolean,handler:()=>void}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.75,
            filter: "blur(4px)",
          }}
          exit={{
            opacity: 0,
            filter: "blur(10px)",
            scale: 0.75,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0)",
          }}
          transition={{
            delay: 0.4,
            duration: 1,
          }}
          className="w-80 rounded-md h-120 bg-white p-8 shadow-[-1px_11px_34px_-6px_rgba(236,72,153)]"
        >
          <div>
            <div className="text-black font-bold text-[13px] mb-2">
              Shadcn UI Component
            </div>
            <div className="text-xs text-neutral-400">
              A componet Ui liabrary which makes your life easy.
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="py-1 px-4 rounded-lg bg-gray-100 text-sm shadow-gray-400 shadow-[-1px_11px_34px_-6px_rgba(236,72,153,0.15)] mb-4">
              <span className="mr-2">Shadcn UI </span>
              <span className="cursor-pointer" onClick={handler}>
                ❌
              </span>
            </div>
          </div>
          <motion.div className="h-80 border rounded-lg bg-gray-100 overflow-hidden border-gray-200">
            <motion.img
              initial={{
                opacity: 0,
                filter: "blur(4px)",
              }}
              whileHover={{
                opacity: 1,
                filter: "blur(0)",
              }}
              transition={{
                delay: 0.1,
                duration: 0.5,
              }}
              src={cat}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Card