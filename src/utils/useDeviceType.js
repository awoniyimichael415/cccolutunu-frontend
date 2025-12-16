import { useEffect, useState } from "react";

export default function useDeviceType(){
  const [type, setType] = useState("desktop");
  useEffect(()=>{
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setType("mobile");
      else if (w < 1024) setType("tablet");
      else setType("desktop");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  },[]);
  return type;
}
