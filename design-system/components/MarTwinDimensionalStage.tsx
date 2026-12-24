"use client";
import {MarTwinSculpture} from "./MarTwinSculpture";
export function MarTwinDimensionalStage({locale}:{locale:"es"|"en"}){
  return <div className="mt-dimensional-stage"><MarTwinSculpture locale={locale}/></div>;
}
