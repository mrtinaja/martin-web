"use client";
import {useEffect,useRef,useState,useId} from "react";
import {RotateCcw,Pause,Play} from "lucide-react";
import {sculpture} from "../presets";
export function MarTwinSculpture({locale}:{locale:"es"|"en"}) {
  const stageRef=useRef<HTMLDivElement>(null);
  // Pause the single CSS transform loop outside the viewport or in a background tab.
  useEffect(()=>{
    const stage=stageRef.current;
    if(!stage)return;
    let inView=true;
    const sync=()=>{stage.dataset.visible=String(inView&&!document.hidden);};
    const observer=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(([entry])=>{inView=!!entry?.isIntersecting;sync();},{threshold:0});
    observer?.observe(stage);document.addEventListener("visibilitychange",sync);sync();
    return()=>{observer?.disconnect();document.removeEventListener("visibilitychange",sync);};
  },[]);
  const instructionsId=useId();
  const [playing,setPlaying]=useState(true);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>{setReduced(media.matches);if(media.matches)setPlaying(false);};
    sync();media.addEventListener("change",sync);
    return()=>media.removeEventListener("change",sync);
  },[]);
  const drag=useRef<{id:number; x:number; y:number; pitch:number; yaw:number}|null>(null);
  const rotated=useRef(false);
  const angles=useRef({...sculpture.rest});
  const es=locale==="es";

  function clearHover(stage:HTMLDivElement) {
    for(const name of ["--tilt-x","--tilt-y"]) stage.style.removeProperty(name);
  }
  function rotate(stage:HTMLDivElement,pitch:number,yaw:number) {
    rotated.current=true;
    setPlaying(false);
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
    angles.current={...sculpture.rest};
    delete stage.dataset.rotated;
    clearHover(stage);
    setPlaying(!reduced);
  }
  function toggleSpin(){
    if(playing){setPlaying(false);return;}
    const stage=stageRef.current;
    if(!stage)return;
    if(rotated.current){rotated.current=false;delete stage.dataset.rotated;clearHover(stage);angles.current={...sculpture.rest};}
    setPlaying(true);
  }
  return <div className="hero-mark-wrap">
    <div ref={stageRef} className="hero-sculpture" tabIndex={0} role="group"
      aria-label={es?"Logo tridimensional interactivo":"Interactive 3D logo"}
      aria-describedby={instructionsId} data-playing={playing&&!reduced?"true":"false"} data-renderer="css"
      onPointerDown={event=>{
        if(drag.current || !event.isPrimary || event.button!==0)return;
        // Only the central grab zone captures touch; the rest of the stage scrolls normally.
        if(event.pointerType==="touch" && !(event.target instanceof Element && event.target.closest(".sculpture-grab")))return;
        const stage=event.currentTarget;
        let pitch=Number.parseFloat(stage.style.getPropertyValue("--tilt-x")||String(angles.current.pitch));
        let yaw=Number.parseFloat(stage.style.getPropertyValue("--tilt-y")||String(angles.current.yaw));
        // Accommodate the actual phase of the autonomous loop before taking over.
        const spin=stage.querySelector(".sculpture-pivot")?.getAnimations().find(animation=>"animationName" in animation && animation.animationName==="mt-infinity");
        if(typeof spin?.currentTime==="number"){
          const phase=(spin.currentTime%sculpture.loopMs)/sculpture.loopMs;
          pitch+=sculpture.twist* (phase<.25?-phase*4:phase<.75?(phase-.5)*4:(1-phase)*4);
          yaw+=phase*360;
        }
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
          if(active.id===event.pointerId)rotate(stage,active.pitch-(event.clientY-active.y)*sculpture.dragSensitivity,active.yaw+(event.clientX-active.x)*sculpture.dragSensitivity);
          return;
        }
        if(rotated.current)return;
        if(event.pointerType==="touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
        const rect=stage.getBoundingClientRect();
        const x=Math.max(-1,Math.min(1,(event.clientX-rect.left)/rect.width*2-1));
        const y=Math.max(-1,Math.min(1,(event.clientY-rect.top)/rect.height*2-1));
        stage.style.setProperty("--tilt-x", `${18-y*24}deg`);
        stage.style.setProperty("--tilt-y", `${-20+x*32}deg`);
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
        <img className="sculpture-back" src="/martwin-mark.svg" alt="" aria-hidden="true" draggable={false} width="576" height="288"/>
        {Array.from({length:sculpture.layers},(_,i)=><span key={i} className="sculpture-slice" aria-hidden="true" style={{transform:`translateZ(${(i-(sculpture.layers-1)/2)*sculpture.layerStep}px)`}}/>)}
        <img className="hero-mark sculpture-face" src="/martwin-mark.svg" draggable={false} alt={es?"Símbolo de MarTwin, dos cintas curvas entrelazadas":"MarTwin symbol, two interwoven curved ribbons"} width="576" height="288"/>
      </div>
      <div className="sculpture-grab" aria-hidden="true"/>
    </div>
    <div className="hero-mark-label"><span>MarTwin</span><i/>Technology with purpose.</div>
    <div className="sculpture-controls">
      <span id={instructionsId}>{es?"Giro automático · Arrastrá para explorar":"Automatic rotation · Drag to explore"}</span>
      {!reduced&&<button type="button" className="sculpture-reset" onClick={toggleSpin}>{playing?<Pause size={14} aria-hidden="true"/>:<Play size={14} aria-hidden="true"/>}{playing?(es?"Pausar":"Pause"):(es?"Reanudar":"Resume")}</button>}
      <button type="button" className="sculpture-reset" onClick={reset}><RotateCcw size={14} aria-hidden="true"/>{es?"Restablecer":"Reset"}</button>
    </div>
  </div>;
}
