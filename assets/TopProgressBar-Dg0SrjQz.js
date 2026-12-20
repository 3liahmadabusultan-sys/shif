import{a as l,b as t,j as d}from"./index-DmWdEfV6.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],g=l("Download",v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],x=l("LoaderCircle",h),m=()=>{const[u,r]=t.useState(0),[w,i]=t.useState(!1),e=t.useRef(null),s=t.useRef(0),a=()=>{const n=++s.current;e.current&&window.clearInterval(e.current),i(!0),r(6);const o=Date.now();e.current=window.setInterval(()=>{const p=Date.now()-o;r(c=>p>650?100:Math.min(90,c+(90-c)*.18))},90),window.setTimeout(()=>{n===s.current&&(e.current&&window.clearInterval(e.current),r(100),window.setTimeout(()=>{n===s.current&&(i(!1),r(0))},300))},720)};return t.useEffect(()=>{a();const n=()=>a(),o=()=>a();return window.addEventListener("hashchange",n),window.addEventListener("app:loading",o),()=>{window.removeEventListener("hashchange",n),window.removeEventListener("app:loading",o),e.current&&window.clearInterval(e.current)}},[]),d.jsx("div",{className:"pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]","aria-hidden":"true",children:d.jsx("div",{className:"h-full bg-[#C6A15B] shadow-[0_0_12px_rgba(198,161,91,0.75)] transition-all duration-200 ease-out",style:{width:`${u}%`,opacity:w?1:0}})})};export{g as D,x as L,m as T};
