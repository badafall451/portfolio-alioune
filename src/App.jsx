import { MotionConfig } from 'framer-motion'
import { motion, useScroll, useSpring } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Skills, About, Services, Projects, Education, Toolkit, Process, FAQ, Highlights } from './components/Sections'
export default function App(){const {scrollYProgress}=useScroll(),scaleX=useSpring(scrollYProgress,{stiffness:120,damping:24,mass:.3});return <MotionConfig reducedMotion="user"><motion.div className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-cyan" style={{scaleX}}/><div className="panel mx-auto my-2 grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-4 md:my-6 md:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)]"><Sidebar/><main className="min-w-0 space-y-4"><Hero/><Skills/><About/><Services/><Toolkit/><Process/><Projects/><Education/><FAQ/><Highlights/><Contact/><Footer/></main></div></MotionConfig>}
