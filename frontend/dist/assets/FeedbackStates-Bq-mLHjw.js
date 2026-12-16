import{j as e}from"./motion-ZTSvurZu.js";import{c as r,a as l}from"./index-Bgm8LXXN.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=r("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=r("Inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=r("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);function i({message:s,onRetry:t}){return e.jsxs("div",{role:"alert",className:"flex flex-col items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center dark:border-rose-500/20 dark:bg-rose-500/10",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx(d,{className:"mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-medium text-rose-800 dark:text-rose-200",children:"Unable to load data"}),e.jsx("p",{className:"text-xs text-rose-700/80 dark:text-rose-300/80",children:s})]})]}),t&&e.jsxs(l,{variant:"secondary",size:"sm",onClick:t,children:[e.jsx(o,{className:"h-3.5 w-3.5"}),"Retry"]})]})}function m({title:s="No results found",description:t,action:a}){return e.jsxs("div",{className:"flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/50 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/40",children:[e.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",children:e.jsx(x,{className:"h-5 w-5"})}),e.jsx("h3",{className:"mt-3 text-sm font-semibold text-slate-900 dark:text-white",children:s}),t&&e.jsx("p",{className:"mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400",children:t}),a&&e.jsx("div",{className:"mt-4",children:a})]})}export{i as E,o as R,m as a};
