import { motion } from "motion/react";

function App(){




  return (
    <div className="[perspective::1000px] transform-3d min-h-screen flex items-center justify-center bg-neutral-100"
    >
      <div className="w-100 relative">
        <motion.button
         className="group relative uppercase w-full py-12 px-10 text-white bg-black  rounded-md text-2xl"
             whileHover={{
              rotateY:40,
              rotateX:30
              
             }}
             style={{
              translateZ:100
             }}
             whileTap={{
              scale:0.85
             }}
             >
          SUbscribe
          <div className="absolute inset-x-0 -bottom-1 bg-linear-to-r from-transparent via-blue-700 to-transparent h-2 blur-xs  w-3/4 mx-auto"></div>
          <div className="opacity-0 group-hover:opacity-100 absolute inset-x-0 -bottom-2 bg-linear-to-r from-transparent via-blue-700 to-transparent h-4 blur-md  w-3/4 mx-auto transition-all duration-400 "></div>
        </motion.button>
      </div>
    </div>
  );
}

export default App