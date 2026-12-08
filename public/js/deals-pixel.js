var PIXEL_ID="4641377499413960";
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
if(PIXEL_ID){fbq('init',PIXEL_ID);fbq('track','PageView');}

// Outbound click event: fires when a visitor clicks any link to the store (tracked link on snapmaker.sjv.io)
document.addEventListener("click",function(e){
 var a=e.target.closest&&e.target.closest('a[href*="snapmaker.sjv.io"]');
 if(!a||typeof fbq!=="function"||!PIXEL_ID)return;
 var m=(a.href.match(/subId1=fb_sale_([a-z0-9]+)/)||[])[1]||"unknown";
 fbq('trackCustom','OutboundClick',{product:m,destination:'snapmaker'});
 fbq('track','ViewContent',{content_name:m});
},true);
