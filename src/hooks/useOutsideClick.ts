import { useEffect, useRef } from "react"


const useOutsideClick=(callback:()=>void)=>{
    
    const ref=useRef<HTMLDivElement>(null)
   const handleClick=(e:MouseEvent)=>{
    if(ref.current && !ref.current.contains(e.target as Node)){
        console.log(ref.current)
        callback()
    }
   }
   useEffect(()=>{
    document.addEventListener('click',handleClick)
    return ()=>{
        document.removeEventListener('click',handleClick)
    }
   },[callback])

    return ref
}
export default useOutsideClick