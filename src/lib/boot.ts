import { pagePaths, type Locale } from "@/i18n";

/** The colour behind the page, olive 100 and olive 900 of globals.css. */
export const PAPER = { light: "#f4f4f0", dark: "#1d1d16" };

export const LANGUAGE_KEY = "lang";
/** Pages that were opened from outside: there the back button goes to the parent page. */
export const ENTRY_KEY = "site-entry";

/**
 * Runs in <head>, before anything is painted:
 *  1. sets the light or dark colours, so there is no white flash;
 *  2. sends the visitor to the page in his language. A choice made in the
 *     header counts first. Without one, the English addresses follow the
 *     language of the browser. Search engines are never sent anywhere.
 * An address that starts with two slashes is put right first.
 * It runs again when a page comes back from the memory of the browser.
 */
export function bootScript(kind: Locale | "not-found"): string {
  return `(function(){
var P=${JSON.stringify(pagePaths)},K=${JSON.stringify(kind)},D=document.documentElement,L=window.location;
var M=window.matchMedia("(prefers-color-scheme: dark)");
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function theme(e){
var t=get("theme"),d=e&&typeof e.detail==="boolean"?e.detail:t==="dark"||(t!=="light"&&M.matches),c=d?"${PAPER.dark}":"${PAPER.light}";
D.classList.toggle("dark",d);D.style.backgroundColor=c;
var m=document.querySelector('meta[name="theme-color"]');
if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m)}
m.content=c}
function wanted(){
var s=get("${LANGUAGE_KEY}");if(s==="en"||s==="id")return s;
if(here==="id")return "id";
var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||"en"];
for(var i=0;i<l.length;i++){if(/^(id|in)(-|$)/i.test(l[i]))return "id";if(/^en(-|$)/i.test(l[i]))return "en"}
return "en"}
var p=L.pathname.replace(/\\/index\\.html$/,"/").replace(/\\/+$/,"")||"/";
var here=/^\\/id(\\/|$)/.test(p)?"id":"en",base=here==="id"?p.slice(3)||"/":p;
function language(){
if(/bot|crawl|spider|slurp|inspection|lighthouse|preview/i.test(navigator.userAgent))return;
try{localStorage.getItem("${LANGUAGE_KEY}")}catch(e){return}
var w=wanted();
if(K==="not-found"){if(w==="id")D.lang="id";return}
if(w===here||P.indexOf(base)<0)return;
var to=(w==="id"?"/id":"")+(base==="/"?"/":base+"/");
var r=null;try{r=new URL(document.referrer)}catch(x){}
var ours=r&&r.origin===L.origin&&P.indexOf(r.pathname.replace(/\\/+$/,"").replace(/^\\/id(?=\\/|$)/,"")||"/")>=0;
if(!ours){try{
var e=JSON.parse(sessionStorage.getItem("${ENTRY_KEY}")||"[]");e.push(to.replace(/\\/+$/,"")||"/");
sessionStorage.setItem("${ENTRY_KEY}",JSON.stringify(e))}catch(x){}}
L.replace(to+L.search+L.hash)}
theme();
if(/^\\/\\//.test(L.pathname))L.replace(L.pathname.replace(/^\\/+/,"/")+L.search+L.hash);else language();
window.addEventListener("themechange",theme);
if(M.addEventListener)M.addEventListener("change",theme);
window.addEventListener("pageshow",function(e){if(e.persisted){theme();language()}});
})()`;
}
