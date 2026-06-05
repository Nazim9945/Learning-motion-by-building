
import ButtonAnimate from "./components/ButtonAnimate";
import { useState } from "react";
import Card from "./components/Card";
function App(){


const[open,setOpen]=useState(true)
const handler=()=>{
  setOpen(false)
}
  return (
    <div className="[perspective::1000px] transform-3d  bg-neutral-100">
      <div className="min-h-screen flex items-center justify-center">
        <ButtonAnimate />
      </div>
      
      <div
      className="bg-gray-200 min-h-screen flex items-center justify-center shadow-[-1px_11px_34px_-6px_rgba(236,72,153,0.15)]">
       <Card open={open} handler={handler}/>
      </div>
    </div>
  );
}

export default App