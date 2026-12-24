"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import { Code2, ShieldCheck, Sparkles, Workflow, Layers3, Compass, Menu, X, Check, Copy, Download, Globe2, ChevronDown, Search, LayoutGrid, BriefcaseBusiness, FileText, PenTool, Blocks, ScanLine, RotateCcw } from "lucide-react";
import { copy, sectionIds, type Locale } from "./content";
import { contactCopy } from "./contact-copy";

const commercialEmail = "martwin.innovation@gmail.com";
const linkedInUrl = "https://www.linkedin.com/company/martwin/";
const serviceIcons = [Code2, ShieldCheck, Sparkles, Workflow, Layers3, Compass];
const stepIcons = [Compass,PenTool,Blocks,ScanLine];
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{y:22}} whileInView={{y:0}} viewport={{once:true,amount:.12}} transition={{duration:.65,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
function HeroSculpture({locale}:{locale:Locale}) {
  const stageRef=useRef<HTMLDivElement>(null);
  const drag=useRef<{id:number; x:number; y:number; pitch:number; yaw:number}|null>(null);
  const rotated=useRef(false);
  const angles=useRef({pitch:18,yaw:-20});
  const es=locale==="es";

  function clearHover(stage:HTMLDivElement) {
    for(const name of ["--tilt-x","--tilt-y","--light-x","--light-y"]) stage.style.removeProperty(name);
  }
  function rotate(stage:HTMLDivElement,pitch:number,yaw:number) {
    rotated.current=true;
    angles.current={pitch,yaw};
    stage.dataset.rotated="true";
    stage.style.setProperty("--tilt-x",`${pitch}deg`);
    stage.style.setProperty("--tilt-y",`${yaw}deg`);
  }
  function finish(stage:HTMLDivElement,id:number) {
    if(drag.current?.id!==id)return;
    drag.current=null;
    delete stage.dataset.dragging;
    if(stage.hasPointerCapture(id))stage.releasePointerCapture(id);
  }
  function reset() {
    const stage=stageRef.current;
    if(!stage)return;
    if(drag.current)finish(stage,drag.current.id);
    rotated.current=false;
    angles.current={pitch:18,yaw:-20};
    delete stage.dataset.rotated;
    clearHover(stage);
  }
  return <div className="hero-mark-wrap">
    <div ref={stageRef} className="hero-sculpture" tabIndex={0} role="group"
      aria-label={es?"Logo tridimensional interactivo":"Interactive 3D logo"}
      aria-describedby="sculpture-instructions"
      onPointerDown={event=>{
        if(drag.current || !event.isPrimary || event.button!==0)return;
        // Only the central grab zone captures touch; the rest of the stage scrolls normally.
        if(event.pointerType==="touch" && !(event.target instanceof Element && event.target.closest(".sculpture-grab")))return;
        const stage=event.currentTarget;
        const pitch=Number.parseFloat(stage.style.getPropertyValue("--tilt-x")||String(angles.current.pitch));
        const yaw=Number.parseFloat(stage.style.getPropertyValue("--tilt-y")||String(angles.current.yaw));
        drag.current={id:event.pointerId,x:event.clientX,y:event.clientY,pitch,yaw};
        stage.dataset.dragging="true";
        rotate(stage,pitch,yaw);
        stage.setPointerCapture(event.pointerId);
        if(event.pointerType==="mouse")stage.focus({preventScroll:true});
      }}
      onPointerMove={event=>{
        const stage=event.currentTarget;
        const active=drag.current;
        if(active){
          if(active.id===event.pointerId)rotate(stage,active.pitch-(event.clientY-active.y)*1.2,active.yaw+(event.clientX-active.x)*1.2);
          return;
        }
        if(rotated.current)return;
        if(event.pointerType==="touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
        const rect=stage.getBoundingClientRect();
        const x=Math.max(-1,Math.min(1,(event.clientX-rect.left)/rect.width*2-1));
        const y=Math.max(-1,Math.min(1,(event.clientY-rect.top)/rect.height*2-1));
        stage.style.setProperty("--tilt-x", `${18-y*24}deg`);
        stage.style.setProperty("--tilt-y", `${-20+x*32}deg`);
        stage.style.setProperty("--light-x", `${50+x*35}%`);
        stage.style.setProperty("--light-y", `${50+y*35}%`);
      }}
      onPointerLeave={event=>{if(!drag.current&&!rotated.current)clearHover(event.currentTarget);}}
      onPointerUp={event=>finish(event.currentTarget,event.pointerId)}
      onPointerCancel={event=>finish(event.currentTarget,event.pointerId)}
      onLostPointerCapture={event=>finish(event.currentTarget,event.pointerId)}
      onKeyDown={event=>{
        const {pitch,yaw}=angles.current;
        const step=event.shiftKey?45:15;
        switch(event.key){
          case "ArrowLeft":rotate(event.currentTarget,pitch,yaw-step);break;
          case "ArrowRight":rotate(event.currentTarget,pitch,yaw+step);break;
          case "ArrowUp":rotate(event.currentTarget,pitch-step,yaw);break;
          case "ArrowDown":rotate(event.currentTarget,pitch+step,yaw);break;
          case "Home":reset();break;
          default:return;
        }
        event.preventDefault();
      }}>
      <div className="sculpture-field" aria-hidden="true"/>
      <div className="sculpture-orbit sculpture-orbit-outer" aria-hidden="true"/>
      <div className="sculpture-orbit sculpture-orbit-inner" aria-hidden="true"/>
      <div className="sculpture-shadow" aria-hidden="true"/>
      <div className="sculpture-pivot">
        <img className="hero-mark sculpture-back" src="/martwin-mark.svg" alt="" aria-hidden="true" draggable={false} width="576" height="288"/>
        {Array.from({length:18},(_,i)=><span key={i} className="sculpture-slice" aria-hidden="true" style={{transform:`translateZ(${i*2-18}px)`}}/>)}
        <img className="hero-mark sculpture-face" src="/martwin-mark.svg" draggable={false} alt={es?"Símbolo de MarTwin, dos cintas curvas entrelazadas":"MarTwin symbol, two interwoven curved ribbons"} width="576" height="288"/>
      </div>
      <div className="sculpture-grab" aria-hidden="true"/>
    </div>
    <div className="hero-mark-label"><span>MarTwin</span><i/>Technology with purpose.</div>
    <div className="sculpture-controls">
      <span id="sculpture-instructions">{es?"Arrastrá para girar · Usá también las flechas":"Drag to rotate · Arrow keys work too"}</span>
      <button type="button" className="sculpture-reset" onClick={reset}><RotateCcw size={14} aria-hidden="true"/>{es?"Restablecer":"Reset"}</button>
    </div>
  </div>;
}
function Brand({className=""}:{className?:string}) {
  return <a href="#inicio" className={"brand "+className} aria-label="MarTwin — Technology with purpose"><img src="/brand/martwin-horizontal-compact-dark.svg" alt="" width="571" height="119"/></a>;
}
function ArtVisual(){
  return <div className="project-art" aria-hidden="true"><div className="art-window"><div className="art-nav"><span>ivoiviart.</span><div><i/><i/><i/></div></div><div className="art-body"><div className="art-copy"><small>ART & EXPRESSION</small><b>Una mirada<br/>diferente.</b><span/><span/></div><div className="art-frame"><div className="paint"><div/><div/><div/></div></div></div><div className="art-strip"><i/><i/><i/></div></div></div>;
}
function JobsVisual(){
  return <div className="project-jobs" aria-hidden="true"><div className="jobs-window"><div className="jobs-side"><div className="jobs-logo"><LayoutGrid size={18}/> <b>LabNexus</b></div><i/><i/><i/><i/></div><div className="jobs-main"><span className="jobs-kicker">WORKSPACE</span><b>Find your next opportunity.</b><div className="jobs-search"><Search size={14}/> <span>Explore opportunities</span></div><div className="job-list">{[0,1,2].map(n=><div className="job-line" key={n}><span className="job-icon"><BriefcaseBusiness size={14}/></span><div><i/><i/></div><span className="job-pill"/></div>)}</div></div></div></div>;
}
export default function Home(){
  const [locale,setLocale]=useState<Locale>("es");
  const [ready,setReady]=useState(false);
  const [menu,setMenu]=useState(false);
  const [active,setActive]=useState("inicio");
  const [brief,setBrief]=useState("");
  const resultRef=useRef<HTMLDivElement>(null);
  const menuButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!menu)return;
    const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==="Escape"){setMenu(false);menuButton.current?.focus();}};
    document.addEventListener("keydown",closeOnEscape);
    return()=>document.removeEventListener("keydown",closeOnEscape);
  },[menu]);
  useEffect(()=>{if(brief)resultRef.current?.focus({preventScroll:false});},[brief]);
  const [copied,setCopied]=useState(false);
  const [copyError,setCopyError]=useState(false);
  const t=copy[locale];
  useEffect(()=>{try{const saved=localStorage.getItem("martwin-language");if(saved==="en"||saved==="es")setLocale(saved);}catch{}setReady(true);},[]);
  useEffect(()=>{if(!ready)return;document.documentElement.lang=locale;try{localStorage.setItem("martwin-language",locale);}catch{}},[locale,ready]);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id);},{rootMargin:"-25% 0px -50% 0px"});sectionIds.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[]);
  function prepare(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const form=e.currentTarget;
    const data=new FormData(form);
    const textValue=(key:string)=>{const value=data.get(key);return typeof value==="string"?value:"";};
    const requiredText=locale==="es"?"Completá este campo con texto.":"Enter text in this field.";
    for(const key of ["name","message"]){
      const value=textValue(key).trim();
      const field=form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(value?"":requiredText);
      if(!value){field.reportValidity();return;}
      data.set(key,value);
    }
    const topic=Number(data.get("topic"));setBrief(["MarTwin — Technology with purpose", "",`${t.name}: ${textValue("name")}`,`${t.email}: ${textValue("email")}`,`${t.topic}: ${t.options[topic]??""}`,"",textValue("message")].join("\n"));setCopied(false);setCopyError(false);}
  async function copyBrief(){try{await navigator.clipboard.writeText(brief);setCopied(true);setCopyError(false);}catch{setCopyError(true);}}
  function download(){const blob=new Blob([brief],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob); const a=document.createElement("a");a.href=url;a.download="MarTwin-brief.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#inicio">{locale==="es"?"Ir al contenido":"Skip to content"}</a>
    <header className="header"><div className="shell header-inner"><Brand/><nav id="primary-navigation" className={menu?"nav open":"nav"} aria-label={locale==="es"?"Principal":"Main"}>{t.nav.map((name,i)=><a key={sectionIds[i]} href={"#"+sectionIds[i]} onClick={()=>setMenu(false)} aria-current={active===sectionIds[i]?"location":undefined}>{name}</a>)}</nav><div className="header-actions"><div className="language" aria-label="Idioma / Language"><Globe2 size={16}/><button disabled={!ready} aria-pressed={locale==="es"} onClick={()=>setLocale("es")}>ES</button><span>/</span><button disabled={!ready} aria-pressed={locale==="en"} onClick={()=>setLocale("en")}>EN</button></div><a className="header-contact" href="#contacto">{t.nav[5]}</a><button ref={menuButton} aria-controls="primary-navigation" disabled={!ready} className="menu-toggle" aria-expanded={menu} aria-label={menu?t.close:t.menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
    <main>
      <section id="inicio" className="hero"><div className="hero-scene" aria-hidden="true"><div className="hero-grid"/><div className="orbit one"/><div className="orbit two"/><div className="orbit three"/><div className="orbit four"/><div className="halo"/></div><div className="shell hero-layout">
        <motion.div initial={{y:12}} animate={{y:0}} transition={{duration:.7}} className="hero-content"><div className="eyebrow hero-eyebrow"><span/> TECHNOLOGY WITH PURPOSE</div><h1>{t.heroTitle}<br/><em>{t.heroAccent}</em></h1><p className="hero-lead">{t.heroText}</p><p className="hero-support">{t.heroPrompt}</p><div className="hero-actions"><a href="#contacto" className="button primary">{t.cta}</a><a href="#servicios" className="button secondary">{t.explore}</a></div></motion.div>
        <HeroSculpture locale={locale}/>
      </div><div className="shell capability-bar">{t.capabilities.map((v,i)=><span key={v}>{[<Code2 key="c"/>,<ShieldCheck key="s"/>,<Sparkles key="a"/>,<Workflow key="w"/>][i]}{v}</span>)}</div></section>

      <section id="servicios" className="section services"><div className="shell"><Reveal className="section-head"><div><p className="eyebrow">{t.servicesEyebrow}</p><h2>{t.servicesTitle}</h2></div><p className="section-description">{t.servicesText}</p></Reveal><div className="service-grid">{t.services.map(([title,desc],i)=>{const Icon=serviceIcons[i];return <Reveal key={title} className="service-card"><span className="service-icon"><Icon strokeWidth={1.65}/></span><h3>{title}</h3><p>{desc}</p></Reveal>})}</div></div></section>

      <section id="nosotros" className="section about"><div className="shell about-layout"><Reveal className="about-intro"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p className="about-text">{t.aboutText}</p><div className="principles">{t.aboutPrinciples.map(p=><span key={p}><Check size={17}/>{p}</span>)}</div></Reveal><Reveal className="team"><div className="team-visual"><div className="team-rings"/><img src="/martwin-mark.svg" alt="" width="192" height="96"/><span>Technology with purpose.</span></div><div className="team-people">{t.aboutPeople.map(([name,role,desc],i)=><div key={name} className="person"><span className="person-initial">{i===0?"M":"I"}</span><div><h3>{name}</h3><strong>{role}</strong><p>{desc}</p></div></div>)}</div></Reveal></div></section>

      <section id="proyectos" className="section work"><div className="shell"><Reveal className="section-head"><div><p className="eyebrow">{t.workEyebrow}</p><h2>{t.workTitle}</h2></div><p className="section-description">{t.workText}</p></Reveal><div className="work-grid">{t.projects.map(([name,title,desc,tags],i)=><Reveal className="project" key={name}><div className="project-image">{i===0?<ArtVisual/>:<JobsVisual/>}<span className="conceptual">{t.conceptual}</span></div><div className="project-copy"><p className="project-tags">{tags}</p><h3>{name}</h3><h4>{title}</h4><p>{desc}</p></div></Reveal>)}</div></div></section>

      <section id="metodologia" className="section methodology"><div className="shell"><Reveal className="section-head"><div><p className="eyebrow">{t.methodEyebrow}</p><h2>{t.methodTitle}</h2></div><p className="section-description">{t.methodText}</p></Reveal><div className="step-grid">{t.steps.map(([title,desc],i)=>{const Icon=stepIcons[i];return <Reveal className="step" key={title}><span className="step-icon"><Icon size={25} strokeWidth={1.65}/></span><h3>{title}</h3><p>{desc}</p></Reveal>})}</div></div></section>

      <section id="contacto" className="section contact"><div className="shell contact-layout"><Reveal className="contact-intro"><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="brief-actions"><a className="button secondary" href={`mailto:${commercialEmail}`}>{contactCopy.emailContact[locale]}</a><a className="button secondary" href={linkedInUrl}>{contactCopy.linkedinContact[locale]}</a></div><div className="contact-graphic"><img src="/brand/martwin-horizontal-dark.svg" alt="MarTwin — Technology with purpose" width="698" height="180"/></div></Reveal><Reveal className="contact-panel"><form onSubmit={prepare}><div className="field-row"><label>{t.name}<input onInput={e=>e.currentTarget.setCustomValidity("")} name="name" placeholder={t.namePlaceholder} maxLength={120} required/></label><label>{t.email}<input name="email" type="email" placeholder={t.emailPlaceholder} maxLength={254} required/></label></div><label>{t.topic}<span className="select-wrap"><select name="topic" required defaultValue=""><option value="" disabled>{t.select}</option>{t.options.map((o,i)=><option key={o} value={i}>{o}</option>)}</select><ChevronDown size={18}/></span></label><label>{t.message}<textarea onInput={e=>e.currentTarget.setCustomValidity("")} name="message" rows={4} maxLength={2500} placeholder={t.messagePlaceholder} required/></label><button disabled={!ready} className="button primary form-button" type="submit"><FileText size={18}/>{contactCopy.prepare[locale]}</button><p className="form-note">{contactCopy.contactNote[locale]}</p></form>{brief&&<div ref={resultRef} tabIndex={-1} className="brief-result" aria-live="polite"><strong><Check size={18}/>{contactCopy.result[locale]}</strong><p>{contactCopy.resultText[locale]}</p><textarea aria-label={contactCopy.result[locale]} readOnly value={brief} rows={5}/><div className="brief-actions"><a className="button primary" href={`mailto:${commercialEmail}?subject=${encodeURIComponent(contactCopy.emailSubject[locale])}&body=${encodeURIComponent(brief)}`}>{contactCopy.emailBrief[locale]}</a><button className="button secondary" onClick={copyBrief}><Copy size={16}/>{copied?contactCopy.copied[locale]:contactCopy.copy[locale]}</button><button className="button secondary" onClick={download}><Download size={16}/>{contactCopy.download[locale]}</button></div>{copyError&&<p role="alert">{locale==="es"?"No se pudo acceder al portapapeles. Seleccioná el texto y copialo manualmente.":"Clipboard unavailable. Select and copy the text manually."}</p>}</div>}</Reveal></div></section>
    </main>
    <footer><div className="shell footer-main"><div><Brand/><p>{t.footer}</p></div><nav aria-label={locale==="es"?"Pie de página":"Footer"}>{t.nav.slice(1).map((v,i)=><a key={v} href={"#"+sectionIds[i+1]}>{v}</a>)}</nav></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} MarTwin. {t.footerRights}</span><span>{t.privacy}</span></div></footer>
  </MotionConfig>;
}
