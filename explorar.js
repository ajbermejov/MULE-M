'use strict';
const en=new URLSearchParams(location.search).get('lang')==='en';
document.documentElement.lang=en?'en':'es';
document.title=en?'MULE-M | Measuring repolarization':'MULE-M | Medir la repolarizaci\u00f3n';
if(en) for(const a of document.querySelectorAll('a[data-study]')){
 const u=new URL(a.href);u.searchParams.set('lang','en');a.href=u.href
}
