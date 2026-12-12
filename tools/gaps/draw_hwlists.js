// وحدة العتاد: رسوم خاصة بكل موضوع بدل قائمة المستطيلات (نفس ترتيب الإضاءة hlN مع جمل الشرح)
const dT=(x,y,t,c,s,w)=>`<text x="${x}" y="${y}" text-anchor="middle"${/^[\x20-\x7e]+$/.test(t)?' direction="ltr"':''} style="fill:${c||'#fff'};font-size:${s||12}px;font-weight:${w||700}">${gxE(t)}</text>`;
const dChip=(x,y,w,h,c,lab,sub)=>`<g filter="url(#anSh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" rx="4" fill="none" stroke="#fff" stroke-opacity=".35"/>${[...Array(6)].map((_,i)=>`<rect x="${x+8+i*(w-16)/6}" y="${y+h}" width="3" height="5" fill="#c9a227"/><rect x="${x+8+i*(w-16)/6}" y="${y-5}" width="3" height="5" fill="#c9a227"/>`).join('')}${dT(x+w/2,y+h/2-2,lab,'#fff',12,800)}${sub?dT(x+w/2,y+h/2+13,sub,'#fff',9,600):''}</g>`;
const dRam=(x,y,w,c,lab)=>`<g filter="url(#anSh)"><rect x="${x}" y="${y}" width="${w}" height="30" rx="3" fill="${c||'#1f7a4c'}"/>${[...Array(6)].map((_,i)=>`<rect x="${x+6+i*(w-12)/6}" y="${y+5}" width="${(w-12)/6-4}" height="13" rx="1" fill="#1b1f22"/>`).join('')}<rect x="${x+2}" y="${y+26}" width="${w-4}" height="4" fill="#c9a227"/>${lab?dT(x+w/2,y+44,lab,'#fff',10):''}</g>`;
const dPort=(x,y,w,h,inner,lab,sub)=>`<g filter="url(#anSh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#c3ccd1" stroke="#7d868c" stroke-width="2"/><rect x="${x+4}" y="${y+h/2-3}" width="${w-8}" height="${h/2-1}" rx="1" fill="${inner}"/></g>${dT(x+w/2,y+h+18,lab,'#fff',12,800)}${sub?dT(x+w/2,y+h+33,sub,'#9ff0d8',10,600):''}`;
const dKey=(x,y,t,on)=>`<g><rect x="${x}" y="${y}" width="34" height="28" rx="5" fill="${on?'#ffd166':'#2a3336'}" stroke="#56646a"/>${dT(x+17,y+18,t,on?'#3a2a00':'#cfe',11,800)}</g>`;

ANIM.bits=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${[1,0,1,1,0,0,1,0].map((b,i)=>`<g transform="translate(${46+i*38} 42)"><circle r="12" fill="${b?'#ffd166':'#2a3336'}" stroke="${b?'#fff3b0':'#56646a'}" stroke-width="2"/>${b?'<circle r="18" fill="#ffd166" opacity=".18"/>':''}${dT(0,32,String(b),b?'#ffd166':'#9fb3b1',12,800)}</g>`).join('')}${dT(180,96,'Bit = مصباح: مضاء 1، مطفأ 0','#cfe',11)}</g>
<g class="on1 hl1"><rect x="20" y="110" width="150" height="46" rx="8" fill="#14322f" stroke="#2f80ed" stroke-width="2"/>${dT(95,130,'01000001','#9ff0d8',14,800)}${dT(95,148,'8 Bits = Byte = A','#fff',10)}</g>
<g class="on2 hl2"><g transform="translate(212 112)"><rect width="40" height="32" rx="3" fill="#eef3f2"/><path d="M4 28l10 -12l8 8l6 -6l8 10z" fill="#17b890"/><circle cx="30" cy="9" r="4" fill="#ffd166"/></g>${dT(232,162,'3 MB','#fff',11,800)}<g transform="translate(270 112)"><rect width="56" height="32" rx="3" fill="#1b1f22" stroke="#9fb3b1"/>${[0,1,2,3].map(i=>`<rect x="${4+i*13}" y="3" width="8" height="5" fill="#9fb3b1"/><rect x="${4+i*13}" y="24" width="8" height="5" fill="#9fb3b1"/>`).join('')}<path d="M24 11v10l9 -5z" fill="#ffd166"/></g>${dT(298,162,'2 GB','#fff',11,800)}</g>
<g class="on3 hl3"><g transform="translate(120 176)" filter="url(#anSh)"><rect width="120" height="44" rx="6" fill="#2a3336" stroke="#7d868c"/><rect x="8" y="8" width="70" height="28" rx="3" fill="#17b890"/>${dT(43,27,'1 TB','#063',13,800)}<circle cx="100" cy="22" r="6" fill="#56646a"/></g>${dT(180,234,'ألف GB','#ffd166',10)}</g></svg>`;

ANIM.realparts=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${dChip(196,20,140,70,'#1a5fb4','intel','Core i5 / i7')}</g>
<g class="on1 hl1">${dChip(24,20,140,70,'#c4471b','AMD Ryzen','5 / 7')}</g>
<g class="on2 hl2">${dRam(196,130,140,'#1f7a4c','16GB DDR5')}</g>
<g class="on3 hl3"><g filter="url(#anSh)"><rect x="24" y="134" width="140" height="26" rx="3" fill="#1b1f22"/><rect x="30" y="139" width="34" height="16" rx="2" fill="#56646a"/><rect x="70" y="139" width="40" height="16" rx="2" fill="#2a3336"/><rect x="116" y="139" width="40" height="16" rx="2" fill="#2a3336"/><circle cx="160" cy="147" r="3" fill="#c3ccd1"/></g>${dT(94,178,'Samsung 990 Pro 1TB','#fff',10)}</g></svg>`;

ANIM.psu80=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g filter="url(#anSh)"><rect x="216" y="30" width="120" height="80" rx="6" fill="#2a3336" stroke="#7d868c" stroke-width="2"/><circle cx="276" cy="70" r="28" fill="#121a1c" stroke="#56646a"/>${[0,1,2,3,4].map(i=>`<path transform="rotate(${i*72} 276 70)" d="M276 70q5 -18 18 -21q-3 15 -18 21z" fill="#6d7f84"/>`).join('')}</g>
${[['Bronze','#b07a45'],['Gold','#e2b33c'],['Platinum','#c8d1d6']].map(([t,c],i)=>`<g transform="translate(${222+i*40} 118)"><circle cx="14" cy="14" r="14" fill="${c}"/>${dT(14,12,'80','#1b1f22',9,800)}${dT(14,22,'PLUS','#1b1f22',6,800)}${dT(14,40,t,'#fff',8)}</g>`).join('')}</g>
<g class="on1 hl1"><g filter="url(#anSh)"><rect x="24" y="30" width="120" height="70" rx="6" fill="#2a3336" stroke="#7d868c" stroke-width="2"/>${[0,1,2].map(i=>`<rect x="${36+i*34}" y="44" width="24" height="16" rx="3" fill="#121a1c" stroke="#17b890"/>`).join('')}<path d="M48 60c0 30 -10 40 -20 60M82 60c0 30 4 40 10 60" stroke="#e5485d" stroke-width="4" fill="none"/></g>${dT(84,140,'Modular','#ffd166',12,800)}</g>
<g class="on2 hl2"><g filter="url(#anSh)"><rect x="130" y="156" width="100" height="64" rx="8" fill="#1d2b2a" stroke="#17b890" stroke-width="2"/><rect x="146" y="172" width="40" height="22" rx="3" fill="#17b890"/><rect x="186" y="178" width="5" height="10" fill="#17b890"/><path d="M162 174l-6 10h8l-6 10" stroke="#063" stroke-width="2" fill="none"/>${dT(180,212,'UPS','#fff',11,800)}</g></g></svg>`;

ANIM.esdtools=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M232 20h90l5 92h-100z" fill="#aab6bc" stroke="#6f7c83" stroke-width="2"/><path d="M234 28h86" stroke="#6f7c83" stroke-dasharray="5 3"/>${dT(277,80,'ESD','#e5485d',10,800)}</g>
<g class="on1 hl1"><path d="M30 92h130l12 24h-154z" fill="#2f6fe0"/><circle cx="160" cy="104" r="4" fill="#c3ccd1"/></g>
<g class="on2 hl2"><rect x="200" y="160" width="56" height="22" rx="10" fill="#ffd166"/><rect x="254" y="166" width="66" height="10" rx="2" fill="#c3ccd1"/><path d="M320 166l10 5l-10 5z" fill="#9aa4aa"/></g>
<g class="on3 hl3"><rect x="60" y="140" width="40" height="84" rx="8" fill="#17b890"/><rect x="66" y="126" width="28" height="16" rx="4" fill="#c3ccd1"/><path d="M94 132h40" stroke="#e5485d" stroke-width="3"/><path d="M140 128q12 -6 20 2M140 132q14 4 18 12" stroke="#9ff0d8" stroke-width="2" fill="none" stroke-dasharray="4 4" class="flow"/></g></svg>`;

ANIM.mbslots=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g filter="url(#anSh)"><rect x="40" y="14" width="280" height="212" rx="8" fill="#1f6b45" stroke="#2c9a62" stroke-width="2"/></g>
<g stroke="#7fd8a4" stroke-width=".8" opacity=".35" fill="none"><path d="M60 40h60v30h80M280 60v80h-40M70 200h120"/></g>
${dChip(150,26,60,52,'#c9a227','CPU')}
<g class="hl0"><rect x="60" y="100" width="240" height="14" rx="2" fill="#1b1f22" stroke="#ffd166" stroke-width="1.5"/>${dT(180,96,'PCIe x16','#ffd166',11,800)}</g>
<g class="on1 hl1"><rect x="60" y="134" width="60" height="12" rx="2" fill="#1b1f22" stroke="#9ff0d8" stroke-width="1.5"/>${dT(90,162,'PCIe x1','#9ff0d8',11,800)}</g>
<g class="on2 hl2"><rect x="150" y="150" width="110" height="18" rx="2" fill="#1b1f22"/><rect x="154" y="153" width="96" height="12" rx="1" fill="#2a3336" stroke="#c3ccd1"/><circle cx="256" cy="159" r="3" fill="#c3ccd1"/>${dT(205,186,'M.2  NVMe','#fff',11,800)}</g>
<g class="on3 hl3">${[0,1,2,3].map(i=>`<rect x="${268+(i%2)*22}" y="${196+Math.floor(i/2)*14}" width="18" height="10" rx="2" fill="#1b1f22" stroke="#e5485d"/>`).join('')}${dT(240,214,'SATA','#ff9aa6',11,800)}</g></svg>`;

ANIM.bioskeys=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g filter="url(#anSh)"><rect x="14" y="30" width="332" height="96" rx="10" fill="#1d2b2a" stroke="#56646a"/></g>
<g class="hl0">${dKey(306,40,'Del',1)}${dKey(96,40,'F2',1)}</g>
${['Esc','F1'].map((k,i)=>dKey(20+i*38,40,k)).join('')}${['F3','F4','F5','F6','F7','F8','F9','F10'].map((k,i)=>dKey(134+i*0,0,'',0)).join('').slice(0,0)}
<g class="on1 hl1">${dKey(220,40,'F11',1)}${dKey(258,40,'F12',1)}</g>
${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${24+i*40}" y="80" width="34" height="28" rx="5" fill="#2a3336" stroke="#56646a"/>`).join('')}
<g class="on2 hl2"><g transform="translate(120 150)" filter="url(#anSh)"><rect width="80" height="34" rx="6" fill="#2f80ed"/><rect x="80" y="8" width="26" height="18" rx="2" fill="#c3ccd1"/><rect x="86" y="12" width="5" height="4" fill="#56646a"/><rect x="96" y="12" width="5" height="4" fill="#56646a"/>${dT(40,22,'Rufus','#fff',12,800)}</g>${dT(180,212,'ISO  ←  فلاشة إقلاع','#9ff0d8',11)}</g></svg>`;

ANIM.cpuname=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${dChip(90,24,180,90,'#1a5fb4','intel')}
<text x="180" y="150" text-anchor="middle" direction="ltr" style="fill:#fff;font-size:22px;font-weight:800"><tspan class="hl0">Core </tspan><tspan class="hl1" fill="#ffd166">i7</tspan>-<tspan class="hl2" fill="#9ff0d8">14700</tspan><tspan class="hl3" fill="#ff9aa6">K</tspan></text>
<g class="on0">${dT(78,186,'العائلة','#fff',10)}<path d="M78 172v-8" stroke="#fff"/></g>
<g class="on1">${dT(150,196,'المستوى','#ffd166',10)}<path d="M150 182v-24" stroke="#ffd166"/></g>
<g class="on2">${dT(222,186,'الجيل 14','#9ff0d8',10)}<path d="M222 172v-8" stroke="#9ff0d8"/></g>
<g class="on3">${dT(288,196,'يقبل رفع السرعة','#ff9aa6',10)}<path d="M272 182v-24" stroke="#ff9aa6"/></g></svg>`;

ANIM.ramspeed=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${dRam(20,22,150,'#1f7a4c','DDR4-3200')}</g>
<g class="on1 hl1">${dRam(190,22,150,'#2f80ed','DDR5-6000')}</g>
<g class="on2 hl2"><rect x="20" y="126" width="150" height="8" rx="2" fill="#1b1f22"/><rect x="20" y="146" width="150" height="8" rx="2" fill="#1b1f22"/>${dRam(30,108,130,'#1f7a4c')}<path d="M170 130h20M170 150h20" stroke="#ffd166" stroke-width="3"/>${dT(95,190,'A2 + B2 = Dual Channel','#ffd166',10,800)}</g>
<g class="on3 hl3">${dRam(190,120,150,'#6b4fbf','ECC')}<circle cx="330" cy="112" r="10" fill="#17b890"/><path d="M325 112l4 4l6 -8" stroke="#fff" stroke-width="2" fill="none"/></g></svg>`;

ANIM.gpureal=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g filter="url(#anSh)"><rect x="190" y="20" width="150" height="62" rx="8" fill="#2a3336" stroke="#76b900" stroke-width="2.5"/>${[0,1].map(i=>`<circle cx="${230+i*70}" cy="51" r="22" fill="#121a1c" stroke="#56646a"/>`).join('')}<rect x="200" y="82" width="90" height="6" fill="#c9a227"/></g>${dT(265,104,'GeForce RTX 4060','#76b900',10,800)}</g>
<g class="on1 hl1"><g filter="url(#anSh)"><rect x="20" y="20" width="150" height="62" rx="8" fill="#2a3336" stroke="#ed1c24" stroke-width="2.5"/>${[0,1].map(i=>`<circle cx="${60+i*70}" cy="51" r="22" fill="#121a1c" stroke="#56646a"/>`).join('')}<rect x="30" y="82" width="90" height="6" fill="#c9a227"/></g>${dT(95,104,'Radeon RX 7600','#ff6b6b',10,800)}</g>
<g class="on2 hl2"><rect x="190" y="128" width="150" height="70" rx="6" fill="#1f6b45"/><rect x="240" y="146" width="44" height="36" rx="3" fill="#1b1f22"/>${[0,1,2,3].map(i=>`<rect x="${198+(i%2)*120}" y="${136+Math.floor(i/2)*34}" width="16" height="20" rx="2" fill="#ffd166"/>`).join('')}${dT(265,216,'VRAM 8GB','#ffd166',11,800)}</g>
<g class="on3 hl3">${dChip(40,128,100,70,'#1a5fb4','CPU')}<rect x="98" y="150" width="30" height="26" rx="3" fill="#17b890"/>${dT(90,222,'Integrated','#9ff0d8',11,800)}</g></svg>`;

ANIM.usbver=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${dPort(250,50,80,34,'#1b1f22','USB 2.0','480 Mbps')}<rect x="250" y="150" width="80" height="8" rx="4" fill="#2a3336"/><rect x="250" y="150" width="10" height="8" rx="4" fill="#9fb3b1"/></g>
<g class="on1 hl1">${dPort(140,50,80,34,'#2f80ed','USB 3.2','5-20 Gbps')}<rect x="140" y="150" width="80" height="8" rx="4" fill="#2a3336"/><rect x="140" y="150" width="40" height="8" rx="4" fill="#2f80ed"/></g>
<g class="on2 hl2"><g filter="url(#anSh)"><rect x="36" y="56" width="74" height="22" rx="11" fill="#c3ccd1" stroke="#7d868c" stroke-width="2"/><rect x="48" y="64" width="50" height="6" rx="3" fill="#1b1f22"/></g><path d="M74 20l-8 14h8l-6 12" stroke="#ffd166" stroke-width="3" fill="none"/>${dT(73,102,'Thunderbolt','#fff',12,800)}${dT(73,117,'40 Gbps','#9ff0d8',10,600)}<rect x="30" y="150" width="80" height="8" rx="4" fill="#ffd166"/></g>
${dT(180,190,'الشريط = السرعة','#cfe',11)}</svg>`;
