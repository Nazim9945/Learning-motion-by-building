# React + TypeScript + Vite

## To Rotate something in 3d 
- set these tailwindcss at top level div or at the code where you want to run to make it 3d
```json
  [perspective::1000px] transform-3d 
```
 - now the element u want to rotate 3d add this css  
 ```json
  style={{translateZ:100 }}
```
- common motion moves/apis to use in this button 3d rotation

   * intial
   * animate
   * transition
   * whileHover
   * whileTap

- A Bottom button light component
```json
<div className="absolute inset-x-0 -bottom-1 bg-linear-to-r from-transparent via-blue-700 to-transparent h-2 blur-xs  w-3/4 mx-auto"></div>

<div className="opacity-0 group-hover:opacity-100 absolute inset-x-0 -bottom-2 bg-linear-to-r from-transparent via-blue-700 to-transparent h-4 blur-md  w-3/4 mx-auto transition-all duration-400 "></div>
```


## Card

- 4 main thing in this one
```json
  initial={{opacity: 0,
            scale: 0.75,       
            filter: "blur(4px)",
          }}

  exit={{ opacity: 0,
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


  ****
  exit will work only if it wraps within    <AnimatePresence></AnimatePresence> Directly no div in between even fragment 
  ****
```


## Varients
- We write re-usebale animaition code to use it where it needed
- or we can say it's a re-useable peice of code
```json
  const parentsVarient={
              open:{
                transition:{staggerChildren:0.7,delayChildren:0.2},
              }
    close:{
      transition:{staggerChildren:0.6,staggerDirection:-1}
    }
  }
  ```
  - use in div element where varients={parentVarient} 
  - and if top level div have 
  intial={false} and animate={open ? 'open' :'close'} exit="close" no need to set this up in every div level 

# Hooks
   * useScroll
   * useTransform
   * useSpring
   * useMotionTemplate
   * useMotionChangeEvent
 - const {scrollYProgres}=useScroll({target:ref,offset:["start end","end start" ]}) 
 it is being measure  best when use with useTransform(scrollYProgress,[0,1],[0,10])


# LayoutId
  - if You want to change a same element structure/state from one place to another in smooth way make sure they have same layout id
  - for single element just use layoutId once and all set to the element who is moving or changing its position---very imp where to apply
  - "[mask-image:linear-gradient(to_top,transparent_20%,black_80%)]" a tailwind gradient better for paragraph

# Animation Sequences

   ```json
    const [scope,animate]=useAnimate()
  ```
  - ref to this scope to any element then it will work its children also
  ```json
    const handlerAnimate=async()=>{
    (animate(
      ".text",
      {
        opacity: 0,
      },
      { delay: 0.2 },
    ),
      await animate(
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
      await animate(
        "button",
        {
          scale: [1, 1.2, 0.8, 1.1, 0.98, 1.02, 0.99, 1.03, 0.97, 1.01, 1],
          background: "linear-gradient(to right,#777,#eee)",
        },
        {
          duration: 0.7,
        },
      ),
      await animate(
        ".icon",
        {
          opacity: 1,
        },
        {
          duration: 0.3,
        },
      ),
      await animate(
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

  ```
  - Alternate method
  
  ![alt text](image.png)

  - in here in array all the sequence will run one by one but if want to change it do it by using
     * at
  - eg. one of the array property -->
  ```json
  {duration:0.4,at:"+1.2"}
  or
  {duration:0.4,at:"-1.2"}
  ```
  - it changes the sequence 



