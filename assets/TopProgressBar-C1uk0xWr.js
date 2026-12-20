import{a as i,b as n,j as l}from"./index-CyJLWdKj.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],g=i("Download",w);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],x=i("LoaderCircle",v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],k=i("Sparkles",y),L=()=>{const[u,a]=n.useState(0),[p,c]=n.useState(!1),e=n.useRef(null),s=n.useRef(0),o=()=>{const t=++s.current;e.current&&window.clearInterval(e.current),c(!0),a(6);const r=Date.now();e.current=window.setInterval(()=>{const h=Date.now()-r;a(d=>h>650?100:Math.min(90,d+(90-d)*.18))},90),window.setTimeout(()=>{t===s.current&&(e.current&&window.clearInterval(e.current),a(100),window.setTimeout(()=>{t===s.current&&(c(!1),a(0))},300))},720)};return n.useEffect(()=>{o();const t=()=>o(),r=()=>o();return window.addEventListener("hashchange",t),window.addEventListener("app:loading",r),()=>{window.removeEventListener("hashchange",t),window.removeEventListener("app:loading",r),e.current&&window.clearInterval(e.current)}},[]),l.jsx("div",{className:"pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]","aria-hidden":"true",children:l.jsx("div",{className:"h-full bg-[#C6A15B] shadow-[0_0_12px_rgba(198,161,91,0.75)] transition-all duration-200 ease-out",style:{width:`${u}%`,opacity:p?1:0}})})};export{g as D,x as L,k as S,L as T};
