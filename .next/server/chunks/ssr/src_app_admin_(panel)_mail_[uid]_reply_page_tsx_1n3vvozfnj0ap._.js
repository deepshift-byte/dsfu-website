module.exports=[51281,a=>{"use strict";var b=a.i(7997),c=a.i(95936);a.i(70396);var d=a.i(73727),e=a.i(9307),f=a.i(20568),g=a.i(11934),h=a.i(16648),i=a.i(62121);let j=a=>(a.match(/[^\s<>,;"]+@[^\s<>,;"]+/g)||[]).map(a=>a.toLowerCase());a.s(["default",0,async function({params:a,searchParams:k}){await (0,e.f)();let[{uid:l},m,n,o]=await Promise.all([a,k,(0,g.b)(),(0,h.u)("smtp")]),p="all"===m.mode||"forward"===m.mode?m.mode:"reply",q=await (0,f.b)(m.folder||"INBOX",Number(l)).catch(()=>null);q||(0,d.notFound)();let r=q.msg,s=new Date(r.date).toLocaleString("en-GB",{dateStyle:"full",timeStyle:"short",timeZone:"Africa/Kampala"}),t=(r.text||"").trim(),u=new Set([o.user,o.fromEmail].filter(Boolean).map(a=>a.toLowerCase())),v="",w="",x="",y="";if("forward"===p)x=`Fwd: ${r.subject.replace(/^((re|fwd?|aw|tr)\s*:\s*)+/i,"")}`,y=`

---------- Forwarded email ----------
From: ${r.from} <${r.fromEmail}>
Date: ${s}
Subject: ${r.subject}
To: ${r.to}

${t}`;else{if(v=r.replyTo||r.fromEmail,"all"===p){let a=new Set([v.toLowerCase(),...u]);w=[...j(r.to),...j(r.cc)].filter(b=>!a.has(b)&&(a.add(b),!0)).join(", ")}x=/^re\s*:/i.test(r.subject)?r.subject:`Re: ${r.subject}`,y=`


On ${s}, ${r.from||r.fromEmail} wrote:
${t.split("\n").map(a=>`> ${a}`).join("\n")}`}let z=[r.references,r.messageId].filter(Boolean).join(" ");return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{className:"ad-top",children:(0,b.jsxs)("div",{children:[(0,b.jsx)("p",{children:(0,b.jsx)(c.default,{href:`/admin/mail/${r.uid}?folder=${encodeURIComponent(q.folder.path)}`,children:"Back to the email"})}),(0,b.jsx)("h1",{children:"forward"===p?"Forward":"all"===p?"Reply to all":"Reply"}),(0,b.jsx)("p",{children:r.subject})]})}),n?null:(0,b.jsxs)("p",{className:"note note--info",style:{marginBottom:16},children:["Sending is not set up yet. ",(0,b.jsx)(c.default,{href:"/admin/settings/email",children:"Add your SMTP details"})," first."]}),"forward"===p&&r.attachments.length?(0,b.jsx)("p",{className:"note note--info",style:{marginBottom:16},children:"Attachments are not forwarded. Download them from the email and send them from webmail if they are needed."}):null,(0,b.jsx)("div",{className:"ad-card",style:{maxWidth:820},children:(0,b.jsx)(i.default,{to:v,cc:w,subject:x,body:y,inReplyTo:"forward"===p?"":r.messageId,references:"forward"===p?"":z,disabled:!n})})]})},"dynamic",0,"force-dynamic","metadata",0,{title:"Reply"}])},19497,function(a){a.n(a.i(51281))}];

//# sourceMappingURL=src_app_admin_%28panel%29_mail_%5Buid%5D_reply_page_tsx_1n3vvozfnj0ap._.js.map