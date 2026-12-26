import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Home, User, Zap, Folder, Code, GraduationCap, Mail } from 'lucide-react'
import { nav, profile } from '../data'
import { Photo, Socials } from './ui'
const icons=[Home,User,Zap,Folder,Code,GraduationCap,Mail]
export default function Sidebar(){
 const [open,setOpen]=useState(false),[active,setActive]=useState('home')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-30% 0px -65% 0px'});nav.forEach(([id])=>{const el=document.getElementById(id);el&&o.observe(el)});return()=>o.disconnect()},[])
 return <motion.aside initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}} transition={{duration:.75,ease:[.16,1,.3,1]}} className="sidebar sticky top-2 z-20 self-start rounded-3xl border border-white/10 bg-card/95 p-4 md:top-6 md:max-h-[calc(100vh-3rem)] md:overflow-y-auto">
  <button className="flex w-full justify-between font-bold md:hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>{profile.name}{open?<X/>:<Menu aria-label="Menu"/>}</button>
  <div className={`${open?'block max-h-[80vh] overflow-y-auto':'hidden'} md:block text-center`}>
   <Photo src="profil.jpeg" alt={profile.name} className="mx-auto mt-3 h-24 w-24 rounded-full"/>
   <p className="mt-3 text-[11px] text-muted">{profile.role}</p><p className="mb-3 text-sm font-bold">{profile.name}</p><Socials/>
   <div className="my-4 flex justify-center gap-2"><a href="#contact" className="primary !px-3 !text-xs">Hire Me</a><a href="#contact" className="ghost !px-3 !text-xs">Contact Me</a></div>
   <nav>{nav.map(([id,label],i)=>{const I=icons[i];return <motion.a key={id} href={`#${id}`} onClick={()=>setOpen(false)} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:.18+i*.055}} whileHover={{x:4}} className={`sidebar-link flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${active===id?'bg-card2 text-cyan':'hover:bg-card2'}`}><I className="sidebar-icon" size={16}/>{label}</motion.a>})}</nav>
  </div></motion.aside>
}
