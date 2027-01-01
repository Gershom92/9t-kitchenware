window.SHOP_ITEMS=[];window.shopDataReady=Promise.all(["data-0.js", "data-1.js", "data-2.js", "data-3.js", "data-4.js"].map(f=>new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=new URL(f+"?v=20270101-water-set",document.currentScript.src).href;s.onload=resolve;s.onerror=reject;document.head.append(s)})));
// Keep product descriptions current.
