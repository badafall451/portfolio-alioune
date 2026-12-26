import { nav, profile } from '../data'
import { Socials } from './ui'
import { motion } from 'framer-motion'
export default function Footer(){return <motion.footer initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.7}} className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-muted"><p className="text-white">{profile.name}, {profile.role}</p><nav className="my-4 flex flex-wrap justify-center gap-4">{nav.map(([id,l])=><motion.a whileHover={{y:-2,color:'#25D9F2'}} key={id} href={`#${id}`}>{l}</motion.a>)}</nav><Socials/><p className="mt-4">© {new Date().getFullYear()} {profile.name}</p></motion.footer>}
