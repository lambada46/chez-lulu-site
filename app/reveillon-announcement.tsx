'use client';

import { useEffect, useRef } from 'react';
import type { Locale } from './i18n';

const content = {
 fr: {
  ribbon:'31 décembre · Réveillon chez Lulu · 65 €',
  link:'Voir le menu',
  close:'Fermer cette invitation',
  overline:'CHEZ LULU · 31 DÉCEMBRE 2026',
  title:'Et si on terminait l’année ensemble ?',
  body:'Le 31 décembre, on vous attend chez Lulu pour une soirée un peu particulière. Un joli menu, de bonnes choses dans les assiettes et le plaisir de se retrouver.',
  signoff:'Toujours sans cérémonie.',
  price:'Menu à 65 € · hors boissons',
  note:'Deux services : 18h30 et 21h30 · Places limitées',
  cta:'Découvrir le menu'
 },
 en: {
  ribbon:'31 December · New Year’s Eve at Lulu · €65', link:'See the menu',
  close:'Close invitation', overline:'CHEZ LULU · 31 DECEMBER 2026',
  title:'Shall we end the year together?',
  body:'Join us at Lulu on 31 December for a slightly special evening. A lovely menu, good food on the table and the pleasure of being together.',
  signoff:'Always without the fuss.', price:'€65 menu · drinks not included',
  note:'Two seatings: 6:30 pm and 9:30 pm · Limited availability',cta:'Explore the menu'
 },
 es: {
  ribbon:'31 de diciembre · Nochevieja en Lulu · 65 €',link:'Ver el menú',
  close:'Cerrar la invitación',overline:'CHEZ LULU · 31 DICIEMBRE 2026',
  title:'¿Terminamos el año juntos?',
  body:'El 31 de diciembre os esperamos en Lulu para una noche un poco especial. Un bonito menú, buena comida y el placer de reunirnos.',
  signoff:'Siempre sin ceremonias.',price:'Menú de 65 € · bebidas no incluidas',
  note:'Dos turnos: 18:30 y 21:30 · Plazas limitadas',cta:'Descubrir el menú'
 },
 it: {
  ribbon:'31 dicembre · Capodanno da Lulu · 65 €',link:'Scopri il menù',
  close:'Chiudi invito',overline:'CHEZ LULU · 31 DICEMBRE 2026',
  title:'E se finissimo l’anno insieme?',
  body:'Il 31 dicembre vi aspettiamo da Lulu per una serata un po’ speciale. Un bel menù, cose buone nel piatto e il piacere di ritrovarsi.',
  signoff:'Sempre senza cerimonie.',price:'Menù a 65 € · bevande escluse',
  note:'Due turni: 18:30 e 21:30 · Posti limitati',cta:'Scopri il menù'
 }
} as const;

export default function ReveillonAnnouncement({locale='fr'}:{locale?: Locale}){
 const t=content[locale];
 const dialog=useRef<HTMLDialogElement>(null);

 useEffect(()=>{
   let seen=false;
   try { seen=sessionStorage.getItem('chez-lulu-reveillon-2026')==='seen'; } catch {}
   if(seen)return;
   const timeout=window.setTimeout(()=>dialog.current?.showModal(),1100);
   return ()=>window.clearTimeout(timeout);
 },[]);

 function dismiss(){
   try {sessionStorage.setItem('chez-lulu-reveillon-2026','seen');} catch {}
   dialog.current?.close();
 }
 return <>
  <aside className="reveillonTeaser" aria-label={t.ribbon}>
   <span>{t.ribbon}</span>
   <a href="/reveillon">{t.link} <span aria-hidden="true">↗</span></a>
  </aside>
  <dialog ref={dialog} className="reveillonDialog" aria-labelledby="reveillon-dialog-title"
   onClose={()=>{try{sessionStorage.setItem('chez-lulu-reveillon-2026','seen')}catch{}}}
   onClick={e=>{if(e.target===dialog.current)dismiss()}}>
   <div className="reveillonDialogInner">
    <button className="reveillonDismiss" type="button" onClick={dismiss} aria-label={t.close}>×</button>
    <span className="reveillonDialogOverline">{t.overline}</span>
    <h2 id="reveillon-dialog-title">{t.title}</h2>
    <p>{t.body}</p>
    <p className="reveillonDialogSignoff">{t.signoff}</p>
    <div className="reveillonDialogOffer"><strong>{t.price}</strong><span>{t.note}</span></div>
    <a className="reveillonDialogAction" href="/reveillon" onClick={dismiss}>{t.cta}<span aria-hidden="true">↗</span></a>
   </div>
  </dialog>
 </>;
}
