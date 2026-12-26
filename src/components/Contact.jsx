import { useState } from 'react'
import { profile } from '../data'
import { Section, Socials } from './ui'
const endpoint=import.meta.env.VITE_FORM_ENDPOINT
export default function Contact(){
 const [status,setStatus]=useState(''),[busy,setBusy]=useState(false)
 async function send(e){e.preventDefault();const form=e.currentTarget
  if([...new FormData(form).values()].some(v=>!v.trim()))return setStatus('Remplissez tous les champs.')
  if(!endpoint)return setStatus('Message non envoyé : le service d’envoi n’est pas encore configuré.')
  setBusy(true);setStatus('')
  try{const r=await fetch(endpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw 0;form.reset();setStatus('Message envoyé.')}
  catch{setStatus('L’envoi a échoué. Réessayez.')}finally{setBusy(false)}}
 return <Section id="contact" title="Me contacter"><form onSubmit={send} className="card grid gap-4 sm:grid-cols-2">{[['name','Nom','text'],['email','Adresse email','email'],['subject','Sujet','text']].map(([n,l,t])=><label key={n} className={`text-sm ${n==='subject'?'sm:col-span-2':''}`}>{l}<input className="field" name={n} type={t} required/></label>)}<label className="text-sm sm:col-span-2">Message<textarea className="field" name="message" rows="5" required/></label><button className="primary" disabled={busy}>{busy?'Envoi…':'Send Message'}</button><p role="status" className="text-sm text-cyan">{status}</p></form>
  <p className="my-4 break-all text-center text-sm text-muted">Email : {profile.email||'[MON EMAIL]'}<br/>GitHub : <a href={profile.github}>{profile.github}</a><br/>LinkedIn : {profile.linkedin||'[MON LIEN LINKEDIN]'}<br/>Localisation : Sénégal</p><Socials/></Section>}
