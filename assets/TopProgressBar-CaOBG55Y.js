import{c as u,b as n,j as d}from"./index-m0WH7-vx.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],g=u("Check",p);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],m=u("LoaderCircle",f),x=()=>{const[l,r]=n.useState(0),[w,i]=n.useState(!1),e=n.useRef(null),o=n.useRef(0),a=()=>{const t=++o.current;e.current&&window.clearInterval(e.current),i(!0),r(6);const s=Date.now();e.current=window.setInterval(()=>{const h=Date.now()-s;r(c=>h>650?100:Math.min(90,c+(90-c)*.18))},90),window.setTimeout(()=>{t===o.current&&(e.current&&window.clearInterval(e.current),r(100),window.setTimeout(()=>{t===o.current&&(i(!1),r(0))},300))},720)};return n.useEffect(()=>{a();const t=()=>a(),s=()=>a();return window.addEventListener("hashchange",t),window.addEventListener("app:loading",s),()=>{window.removeEventListener("hashchange",t),window.removeEventListener("app:loading",s),e.current&&window.clearInterval(e.current)}},[]),d.jsx("div",{className:"pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]","aria-hidden":"true",children:d.jsx("div",{className:"h-full bg-[#C6A15B] shadow-[0_0_12px_rgba(198,161,91,0.75)] transition-all duration-200 ease-out",style:{width:`${l}%`,opacity:w?1:0}})})};export{g as C,m as L,x as T};
