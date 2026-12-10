import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";

const copy: Record<FilmWorkLanguage,{open:string;close:string}> = {
 nb:{open:"Åpne filmstudio",close:"Lukk studio"},
 en:{open:"Open film studio",close:"Close studio"},
 fr:{open:"Ouvrir le studio",close:"Fermer le studio"},
 pt:{open:"Abrir estúdio",close:"Fechar estúdio"}
};

// Render exactly one set of controls. The experiment state belongs to the
// parent laboratory and therefore survives a change of presentation.
export function NorwegianCanonSpecialStudio({title,language,children,onModeChange}:{readonly title:string;readonly language:FilmWorkLanguage;readonly children:ReactNode;readonly onModeChange?:()=>void}) {
 const [focused,setFocused]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const opener=useRef<HTMLButtonElement>(null);
 const ui=copy[language];
 useLayoutEffect(()=>{
   const node=dialog.current;
   if(focused && node && !node.open) node.showModal();
 },[focused]);
 const open=()=>{onModeChange?.();setFocused(true);};
 const closed=()=>{onModeChange?.();setFocused(false);};
 const wasFocused=useRef(false);
 useLayoutEffect(()=>{
   if(wasFocused.current && !focused) opener.current?.focus();
   wasFocused.current=focused;
 },[focused]);
 return <>
  <button type="button" ref={opener} className="norwegian-studio__launch" data-special-studio-open onClick={open}>{ui.open}</button>
  {focused ? <dialog ref={dialog} className="norwegian-studio norwegian-special-studio" aria-label={title} onClose={closed}>
   <header className="norwegian-studio__header">
    <h4>{title}</h4><button type="button" data-special-studio-close onClick={()=>dialog.current?.close()}>{ui.close}</button>
   </header>
   <div className="norwegian-studio__body norwegian-special-studio__body">{children}</div>
  </dialog> : children}
 </>;
}
