"use client";
import {useState} from "react";
import {MarTwinSculpture} from "./MarTwinSculpture";
export function MarTwinDimensionalStage({locale}:{locale:"es"|"en"}){
  const [mode,setMode]=useState<"mobius"|"brand">("mobius");
  const es=locale==="es";
  return <div className="mt-dimensional-stage">
    {mode==="mobius"&&<iframe className="mt-mobius-frame" title={es?"Cinta de Möbius real en 3D":"Real 3D Möbius strip"} src={`/moebius.html?embedded=1&lang=${locale}`} />}
    <div className="mt-symbol-mode" hidden={mode!=="brand"}><MarTwinSculpture locale={locale}/></div>
    <div className="mt-stage-switch" aria-label={es?"Visualización dimensional":"Dimensional visualization"} role="group">
      <button type="button" aria-pressed={mode==="mobius"} onClick={()=>setMode("mobius")}>{es?"Cinta de Möbius":"Möbius strip"}</button>
      <button type="button" aria-pressed={mode==="brand"} onClick={()=>setMode("brand")}>{es?"Símbolo MarTwin":"MarTwin symbol"}</button>
      <a href={`/moebius.html?lang=${locale}`} target="_blank" rel="noopener noreferrer">{es?"Pantalla completa":"Full screen"}</a>
    </div>
  </div>;
}
