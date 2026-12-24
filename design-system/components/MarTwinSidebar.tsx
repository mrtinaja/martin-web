"use client";
import type {Ref} from "react";
import {House,Layers3,UsersRound,BriefcaseBusiness,Workflow,Mail,PanelLeftOpen,PanelLeftClose, type LucideIcon} from "lucide-react";
const symbols:Record<string,LucideIcon>={inicio:House,servicios:Layers3,nosotros:UsersRound,proyectos:BriefcaseBusiness,metodologia:Workflow,contacto:Mail};
export function MarTwinSidebar({open,onToggle,onNavigate,toggleRef,locale,active,items}:{open:boolean;onToggle:()=>void;onNavigate:()=>void;toggleRef:Ref<HTMLButtonElement>;locale:"es"|"en";active:string;items:ReadonlyArray<{label:string;id:string}>}) {
  const es=locale==="es";
  return <nav id="primary-navigation" className={open?"nav mt-sidebar open":"nav mt-sidebar"} aria-label={es?"Principal":"Main"}>
    <button ref={toggleRef} type="button" className="mt-sidebar-toggle" onClick={onToggle} aria-expanded={open} aria-controls="primary-navigation" aria-label={open?(es?"Colapsar barra lateral":"Collapse sidebar"):(es?"Expandir barra lateral":"Expand sidebar")}>
      {open?<PanelLeftClose size={22}/>:<PanelLeftOpen size={22}/>}
    </button>
    {items.map(({id,label},index)=>{
      const Icon=symbols[id]??Layers3;
      return <a className="mt-sidebar-link" key={id} href={"#"+id} aria-current={active===id?"location":undefined} aria-label={label} title={label} onClick={onNavigate} style={{transitionDelay:open?`${index*30}ms`:"0ms"}}>
        <span className="mt-sidebar-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.65}/></span><span className="mt-sidebar-label">{label}</span>
      </a>;
    })}
  </nav>;
}
