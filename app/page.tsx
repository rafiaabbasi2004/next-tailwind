'use client';
import { easeInOut, motion , useAnimation, useInView, useScroll } from "framer-motion";
import { useEffect } from "react";


const gridContainerVarients = {
        hidden : { opacity: 0},
        show : { opacity: 1, transition : { staggerChildren: 0.25}}
  
}

const gridSquareVarients = {
    hidden : {opacity : 0}, show : { opacity : 1}

}

const svgIconVarients ={
  hidden : { pathLength : 0 , fill : "rgba(255,255,255,0)"},
  show : { pathLength : 1 , fill : "rgba(255,255,255,1)", transition : { duration : 2 , ease : easeInOut}}
}
export default function Home() {
  const { scrollYProgress : completionProgress } = useScroll();
  const containerRef = null;
  const mainControllers = useAnimation();

  return (
    <div className="flex flex-col overflow-x-hidden">
      <motion.section 
      variants={ gridContainerVarients}
      initial="hidden"
      animate="show"
      className="grid grid-cols-3 p-10 gap-10">
        
        <motion.div 
        variants={gridSquareVarients}
        className="bg-slate-800 aspect-square rounded-lg justify-center flex items-center gap-10">
        
          <motion.div 
           initial = {{ opacity : 0, y : 100}}
          animate = {{ opacity : 1, y : 0}}
          transition = {{ duration : 1, ease : 'easeInOut', delay : 0.2}}
          className="rounded-lg w-20 h-20 bg-stone-100" />

          <motion.div 
           initial = {{ opacity : 0, y : -100}}
          animate = {{ opacity : 1, y : 0}}
          transition = {{ duration : 1, ease : 'easeInOut', delay : 0.4}}
          className="rounded-full w-20 h-20 bg-stone-100" />
        </motion.div>

        <motion.div 
        variants={gridSquareVarients}
        className="bg-slate-800 aspect-square rounded-lg justify-center flex items-center gap-10">
          <motion.div className="w-1/3 h-1/3 shadow-md bg-rose-400"
            animate = {{
            scale: [1,2,2,1],
            rotate: [0,90,90,0],
            borderRadius: ["10%","10%","50%","10%"]
           
          }}
          transition={{duration: 5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1}}
          /> 
        </motion.div>

        <motion.div 
        variants={gridSquareVarients}
        className="bg-slate-800 aspect-square rounded-lg justify-center flex items-center gap-10">
        
         <motion.button className="bg-emerald-400 w-1/2 py-4 rounded-lg text-2xl text-gray-100 font-light tracking-wide"
         whileTap={{scale: 0.9}}
         whileHover={{scale: 1.1 , backgroundColor: '#d1d5db' , color: 'black'}}
         transition={{bounceDamping: 10, stiffness: 10}}
         
         >
            submit

         </motion.button>   
       
        </motion.div>


        <motion.div 
        variants={gridSquareVarients}
        className="bg-slate-800 aspect-square rounded-lg justify-center flex items-center gap-10">

            <motion.div className="w-1/3 h-1/3 bg-orange-800 cursor-grab " drag 
            dragConstraints={{ top: -125, left: -125, right: 125, bottom: 125 }}
            dragTransition={{bounceStiffness: 600, bounceDamping: 10}}
            />
        </motion.div>


        <motion.div 
        variants={gridSquareVarients}
        className="bg-slate-800 aspect-square rounded-lg justify-center flex items-center gap-10">
          <motion.div className="w-40 aspect-square bg-gray-50/20 rounded-xl">
            <motion.div className="w-full bg-gray-400 rounded-xl h-full origin-bottom" style={{scaleY: completionProgress}}/>
          </motion.div>
        </motion.div>


        <motion.div 
        variants={gridSquareVarients}
        className="bg-slate-800 aspect-square rounded-lg justify-center flex items-center gap-10">
            <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox= "0 0 24 24"
            className="w-1/2 h-1/2 stroke-amber-500 stroke-[0.5] "
            >

             <motion.path 
              d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
              variants={svgIconVarients}
              initial="hidden"
              animate="show"
              transition={
                {
                  default : {duration: 2, ease : 'easeIn', delay: 2 , repeat: Infinity, repeatType : 'reverse', repeatDelay: 1},
                  fill: {duration: 2, ease : 'easeIn', delay: 2 , repeat: Infinity, repeatType : 'reverse', repeatDelay: 1}
                }
              }
            
            />

            </motion.svg>
        </motion.div>
             </motion.section>
    </div>
  );
}
