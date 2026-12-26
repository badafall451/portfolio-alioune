import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Photo } from './ui'
export default function Hero(){const [spot,setSpot]=useState({x:0,y:0,active:false})
 const move=e=>{const r=e.currentTarget.getBoundingClientRect();setSpot({x:e.clientX-r.left,y:e.clientY-r.top,active:true})}
 return <section id="home" onMouseMove={move} onMouseLeave={()=>setSpot(s=>({...s,active:false}))} className="hero-section scroll-mt-20 grid min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-card md:grid-cols-[55%_45%]">
 <div className={`hero-spotlight ${spot.active?'is-active':''}`} style={{left:spot.x,top:spot.y}}/>
 <motion.div initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}} transition={{duration:.7,ease:[.22,1,.36,1]}} className="relative overflow-hidden">
  <div className="hero-grid"/>
  <motion.div animate={{scale:[1,1.025,1]}} transition={{duration:8,repeat:Infinity,ease:'easeInOut'}} className="h-full"><Photo src="profil2.jpeg" alt="Portrait d’Alioune Badara Fall" className="h-80 w-full object-cover object-center md:h-full"/></motion.div>
  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/70"/>
 </motion.div>
 <motion.div initial="hidden" animate="show" variants={{hidden:{},show:{transition:{staggerChildren:.12,delayChildren:.18}}}} className="self-center p-7">
  <motion.p variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0}}}>Hello, I'm</motion.p>
  <motion.h1 variants={{hidden:{opacity:0,y:16},show:{opacity:1,y:0}}} className="my-3 text-5xl font-bold leading-none tracking-tight">Alioune Badara Fall</motion.h1>
  <motion.p variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0}}} className="text-cyan">Full Stack Developer · Sénégal</motion.p>
  <motion.p variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0}}} className="my-4 text-sm leading-relaxed text-muted">Développeur Full Stack passionné par la conception d’applications web modernes, performantes et adaptées aux besoins des utilisateurs.</motion.p>
  <motion.div variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0}}} className="flex flex-wrap gap-3"><a className="primary" href="#contact">Hire Me Now <ArrowUpRight size={16}/></a><a className="ghost" href="#projects">Explore My Work</a></motion.div>
 </motion.div></section>}
