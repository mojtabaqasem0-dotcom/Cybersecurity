// ================= v2.0: الوحدات المفصلة (أدوات مشتركة) =================
// MODS[lessonId] = [{id,t,sub,vids:[[label,url]],pages:[{h,b,q}],bank:[...]}]
const MODS={};
const YTV={"aplus":{"l":"PLH-n8YK76vIiDdOMRB-ylvns-_8Zl1euV","v":["3ewpchhw3nA","HCdzduik1ZE","GQFeSgssCAo","A9rExIbfyzs","3ff7XXnZET0","5I2HMPNanTo","7psnHQXElyk","uUmFTIJ4sBk","HiMjKMOjAzA","hKDtYu-FUbY","z4yqa1vBRAc","zkMLzPCXLRo","WYKNyiqGLlc","2gUwqcZk3JE","QKHaVQNrJqA","U_PSPVcCYi0","dfZNx5xD644","-hzDwesStq0","hcGn3zKwm98","PFLg12OBlwc","m_JIvFFghJg","lP0byYKhbi0","Fx4aSN3sjKI","53VvXupXASw","KNIzw0HftVg","QoVopdv0qds","bFgnUfr8Izg","Qna640T0fNE","Gornp-tO0uA","qIXqS421Meg","PsjE96NTb7k","P4kf3adHxa0","oVv12se6BmM","pAZcxzC2K-E","CU6RW6D6jKQ","Kg7rF5jnbV8","Y_w1-dqax_c","7IVz45CH3zk","Wey5FAfnzhw","SGxVl_sA3G8","qxDnPx8ZZ98","EePTbL7aTJA","y21QBUx53I0","M89n0wOOIPM","qMYz5Y8ibRI","K6QLJAqRFi0","LUmT3LVEzvI","gBst-BB830w","D36k-l6zO0g","jMnWP77Vu4I","0q2mFeS1oos","1jDekrHOMWg","jfNlOOqAON4","bFGU-D67zH4","EBLBBpbwbzo"]},"secplus":{"l":"PLky4bd7_03m8o1NB0j96OsxZs0KcKlgMO","v":["dyKg_bQOXfU","H_u72hlzyoE","PQSF_1cWMCk","Z6sxhcyJ8Kc","NFTVFOubAUg","vyaBoVd_Zj8","IfUGpBZbBkQ","0eWWS5g0KHU","q8kzykuxWpk","nAZjbj0nq8A","5bwzteyoUsU","f-pgjZzid-o","r69MX51XzEQ","3eZjVNCpyDU","q1rLVrMFbcY","9RUzcNv37Wk","ftIpzBeBIqw","GJAN7oU0kKA","sls2j_jTrHc","0v51j2EmzFY","xy0GPXg-yss","6A0cUYVbdK0","AEAEmsywsbE","0uZ_lxxYrxk","Gmjuy6m5_9s","X24w8M7SLCE","LwUHbTfjOZU","LyxLUdrsLuU","yh3AfEmD4MQ","6oCNbljA7Zo","xzz2cxzTtMw","fx6OsgNl7Bk","kVUK3SSHl88","EToNpewImjs","DG5kfBgT7r4","T1JXEG85r40","cs4lKSsgvkY","BxvjYO3G4Ew","xPLSITWpx3w","hevbOcH0S8s","8Ad2-DIJRpc","GrEINwEZSm0","QLbr-I6DP4Y","hn4XGgsc6nI","xd6HXJfSKJc","jr6RNQZaihg","VRlldq5snmM","8QCMP-nYW-A","piw75hexagQ","QT4xFnC1Mh4","JvcnnC__008","rcYIAlazvjI"]},"python":{"l":"PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mocs","v":["mvZHDpCHphk","02a5T6ktx8M","xiMHoMVWdI4","YsENRLNaYug","zlkIcCHj3Dg","43lT7k0Zws0","hQnZxqp3Q0Y","U0307lBCiDk","cr2Nk2E0f5A","7I_fUo5mO-U","j0Wktr70Cgw","PEp4oqzthnw","HmDLsnLgt0M","doDJDkUOEJQ","kgb96E9ogUw","jbV9d9H-udY","m_OUIywn_XE","nn4qN90A7X4","x7fFnKVAzDI","prv7cVm2dxE","EpZH9JozUzA","b5cFjJ278Vk","pP0QJbJalik","gwKxpFG_h_8","MDR7c5ozo7I","PSc6QX4Py7k","N06_D5wWobg","o8pr--y5vuU","rs9eebZpcaE","BQ7jFrysbQU","oNLaNJrU8r8","rgOdxQa830Q","eDmGoHk1Y8k","zN6ZYGSBKbM","mvyEHxIX_lE","bBxO141Jq6I","j26DuY69HYA","2EY1CCnByK4","jQVMF7kEzvI","S6dhvob-4DM","v8ZehXS3XF0","W6KsrqVvg2E","1E7z7r61b2s","MpO84gVARdE","FGnMK1y9TkE","r9MaqQ0Iis0","A0oBGPSUbeI","9rU2fImqSR4","jRGJjckgSlA","7NIcsmfHIrg","4YolrVX6f1Q","9JJDDKj_tGA","x_GyjV2Nb6k","KtjJxOr5sp0","zTLmupb3cKg","Izwd_n-Ufqo","CCMKMBGUxkc","61i7VvPLVns","BNXasw_j4sY","pMeKs94OrxQ","7o58LMti2po","VQHLn1wuDBw","zFVdMyr6CIo","oNp5wwu9S7c","6TFJs9uzEjI","9ZU9FQQbOYE","FBcElrNaiZQ","wwe40Ngpp3A","-PfCcZ2Q_MI","2ed3aomFliA","XRw7mArOyok","JvbLI0z8t8c","0Zmdu7OgVl0","bgV0RHfRhB4","nS-uled9biI","z7g9gCYYLiU","tyOULB29Hs8","aA96q7oBdVk","NH7Qd1_IGqM","Qa6p-eQ7k0U","MwBk42xwjjA","QNN3w7Na7HA","BnBJVh1DBGw","ZVCPwfyAcBE","WQk_j8KMExY","Z1gwFze9e94","mwmyhIzfkl4","6skfWbMu9MY","YvqKqam_3zY","5umR9zAidoc","LBf_8txij3I","RjkKwZ-p7YU","U2ePyJsiVdw","J_e-r7NcwPU","QrYB2S1IZKo","3B8qYBBml68","MnIPbqYoOaI","bxssGTLjktA","CD8HsbCG-T8","UKA-3O7XwPs"]},"ccna":{"l":"PLLlr6jKKdyK2cNjQnBcSfGab2k9KNsUmg","v":["JaLlJ2hUXC8","R_DQKj07cok","11yJoDQw4e0","oYo-RV0AqbY","7ChaY6QBupE","QV_7l449jZg","I1Bg8u5dQMs","u4MwjUAdlUw","22Qb3yvxJfs","3bz4CNJS0cQ","QBd7H-h6KHk","dHk9TjVSU38","YYxO96COdnU","P28E8QG9-kE","dwUO_qLt0Vo","4Jh0FYEXNr8","Nlko6oUUqlo","jsyOeOjOOFI","tqXeiLLLJGI","Ye0wfjsgmi8","vEh5P7x8qfc","sQiyQKG-P2Y","vEAIMDTsThA","p7-4N0UqwKk","mxlOOJW1AxE","GXxiF_KeFXA","5nx7JneNmc0","eWs27u7DxYc","sOvvlcw57Bk","J8j1f5DBr9M","aE0jOQSxH5g","KFS9xRuQheA","5KVS1K2Xfyg","geDlum4Lx4Q","NRHVQOOBdok","tRsOEKcmcYE","EhGCi2WY0lM","-bMfPDcB3Ds","nFeM3HYnm6E","uBVxDLyXIJM","1SFv9Z_qarQ","nWRi9vwv3uA","8gXChAXaN8Y","gTh4q5qtROk","gKDuFVX5_0Q","MVFZzJJl0DU","uBtcY_wJAUA","ZIZz6yqfuHQ","IrnX-yqkw1g","TiBvLj9iE6I","MdgXb2NXfAQ"]}};
// V('aplus',[2,10],'A+') => روابط حلقات الفيديو المقابلة (index يبدأ من 1 كما في قائمة التشغيل)
function V(pl,r,lab){const p=YTV[pl];const [a,b]=Array.isArray(r)?r:[r,r];const u=i=>`https://www.youtube.com/watch?v=${p.v[i-1]}&list=${p.l}&index=${i}`;return a===b?[[lab+' '+a,u(a)]]:[[lab+' '+a,u(a)],[lab+' '+b,u(b)]]}
const WT='https://upload.wikimedia.org/wikipedia/commons/thumb/',WU='https://upload.wikimedia.org/wikipedia/commons/';
// صور تعليمية حرة الترخيص من ويكيميديا كومنز: [رابط، اسم الملف]
const IMG={
mb:[WT+'a/a6/Abit-kt7-large.jpg/960px-Abit-kt7-large.jpg','Abit-kt7-large.jpg'],
cpu:[WT+'0/0a/Intel_i9-14900KF_CPU.jpg/960px-Intel_i9-14900KF_CPU.jpg','Intel_i9-14900KF_CPU.jpg'],
socket:[WT+'0/0c/AM5_Socket_Open.jpg/960px-AM5_Socket_Open.jpg','AM5_Socket_Open.jpg'],
dimm:[WT+'2/20/168_pin_and_184_pin_DIMM.jpg/960px-168_pin_and_184_pin_DIMM.jpg','168_pin_and_184_pin_DIMM.jpg'],
psu:[WT+'6/62/PSU-Open1.jpg/960px-PSU-Open1.jpg','PSU-Open1.jpg'],
esd:[WT+'8/8a/AntiStatic-Wrist-Guard.jpg/960px-AntiStatic-Wrist-Guard.jpg','AntiStatic-Wrist-Guard.jpg'],
bios:[WT+'1/15/Pair_of_BIOS_chips.jpg/960px-Pair_of_BIOS_chips.jpg','Pair_of_BIOS_chips.jpg'],
uefi:[WT+'e/eb/Lenovo_ThinkPad_T470_UEFI_BIOS_1.75_setup_-_boot_menu_selection.JPG/960px-Lenovo_ThinkPad_T470_UEFI_BIOS_1.75_setup_-_boot_menu_selection.JPG','Lenovo_ThinkPad_T470_UEFI_BIOS_1.75_setup_-_boot_menu_selection.JPG'],
hdd:[WT+'8/86/ST3320620AS.jpg/960px-ST3320620AS.jpg','ST3320620AS.jpg'],
nvme:[WT+'9/94/NVMe_SSd.jpg/960px-NVMe_SSd.jpg','NVMe_SSd.jpg'],
m2:[WT+'c/c2/M.2_connector_on_a_computer_motherboard.jpg/960px-M.2_connector_on_a_computer_motherboard.jpg','M.2_connector_on_a_computer_motherboard.jpg'],
heatsink:[WT+'2/25/AMD_heatsink_and_fan.jpg/960px-AMD_heatsink_and_fan.jpg','AMD_heatsink_and_fan.jpg'],
paste:[WT+'c/c6/Thermal_greases.JPG/960px-Thermal_greases.JPG','Thermal_greases.JPG'],
case:[WT+'c/ca/Gabinete99.jpg/960px-Gabinete99.jpg','Gabinete99.jpg'],
gpu:[WT+'5/5a/Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png/960px-Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png','Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png'],
chipset:[WT+'5/51/Chipset_schematic.svg/960px-Chipset_schematic.svg.png','Chipset_schematic.svg'],
nic:[WT+'9/9e/Network_card.jpg/960px-Network_card.jpg','Network_card.jpg'],
hdmi:[WT+'c/c2/HDMI-Connector.jpg/960px-HDMI-Connector.jpg','HDMI-Connector.jpg'],
bsod:[WU+'3/3b/Windows_9X_BSOD.png','Windows_9X_BSOD.png'],
gparted:[WT+'a/a3/GParted_1.3.1_screenshot.png/960px-GParted_1.3.1_screenshot.png','GParted_1.3.1_screenshot.png'],
defrag:[WU+'d/d0/FragmentationDefragmentation.gif','FragmentationDefragmentation.gif'],
laser:[WU+'b/b8/Hp_laserjet_4200dtns.jpg','Hp_laserjet_4200dtns.jpg'],
inkjet:[WT+'6/6f/Canon_PIXMA_TS207_Printer_picture.jpg/960px-Canon_PIXMA_TS207_Printer_picture.jpg','Canon_PIXMA_TS207_Printer_picture.jpg'],
tpm:[WT+'6/64/Lenovo_N20_Chrome_-_motherboard_-_Infineon_SLB9655TT12-49890.jpg/960px-Lenovo_N20_Chrome_-_motherboard_-_Infineon_SLB9655TT12-49890.jpg','Lenovo_N20_Chrome_-_motherboard_-_Infineon_SLB9655TT12-49890.jpg'],
hsm:[WT+'9/9b/NCipher_nShield_F3_Hardware_Security_Module.jpg/960px-NCipher_nShield_F3_Hardware_Security_Module.jpg','NCipher_nShield_F3_Hardware_Security_Module.jpg'],
smartcard:[WT+'3/3f/New_Finnish_ID_card_%28front_side%29.jpg/960px-New_Finnish_ID_card_%28front_side%29.jpg','New_Finnish_ID_card_(front_side).jpg'],
token:[WT+'2/24/RFkey.jpg/960px-RFkey.jpg','RFkey.jpg'],
finger:[WT+'2/2c/Fingerprint_scanner_in_Tel_Aviv.jpg/960px-Fingerprint_scanner_in_Tel_Aviv.jpg','Fingerprint_scanner_in_Tel_Aviv.jpg'],
ups:[WU+'f/f4/UPSFrontView.jpg','UPSFrontView.jpg'],
tape:[WT+'1/13/IBM_Ultrium_LTO_2.jpg/960px-IBM_Ultrium_LTO_2.jpg','IBM_Ultrium_LTO_2.jpg'],
cctv:[WT+'a/a1/Three_Surveillance_cameras.jpg/960px-Three_Surveillance_cameras.jpg','Three_Surveillance_cameras.jpg'],
faraday:[WT+'c/c0/Cage_de_Faraday.jpg/960px-Cage_de_Faraday.jpg','Cage_de_Faraday.jpg'],
mantrap:[WU+'b/b1/Security_portals_with_BR3_rated_glass_and_steel_construction_for_ballistics_and_burglary_protection_in_a_data_center_environment.jpg','Security_portals_with_BR3_rated_glass_and_steel_construction_for_ballistics_and_burglary_protection_in_a_data_center_environment.jpg'],
lockpick:[WT+'a/a0/Lockpicking-Set.jpg/960px-Lockpicking-Set.jpg','Lockpicking-Set.jpg'],
dc:[WT+'1/17/Utah_Data_Center_Panorama_%28cropped%29.jpg/960px-Utah_Data_Center_Panorama_%28cropped%29.jpg','Utah_Data_Center_Panorama_(cropped).jpg'],
cli:[WT+'2/29/Linux_command-line._Bash._GNOME_Terminal._screenshot.png/960px-Linux_command-line._Bash._GNOME_Terminal._screenshot.png','Linux_command-line._Bash._GNOME_Terminal._screenshot.png'],
};
function imgSrc(u){if(typeof IMGMAP==='undefined'||!u)return u;const n=IMGMAP[u]||IMGMAP[String(u).replace('//upload.wikimedia.org/','//thumb.wikimedia.org/')]||IMGMAP[String(u).replace('//thumb.wikimedia.org/','//upload.wikimedia.org/')];return n?'img/'+n:u}
function fig(k,cap){const x=IMG[k];return `<figure class="fig"><img loading="lazy" referrerpolicy="no-referrer" src="${imgSrc(x[0])}" alt="${cap}" onerror="tvImgErr(this)"><figcaption>${cap} <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x[1])}" target="_blank" rel="noopener">المصدر: ويكيميديا كومنز</a></figcaption></figure>`}
const figs=(...a)=>`<div class="figs">${a.map(x=>fig(x[0],x[1])).join('')}</div>`;
const flow=(a,hot)=>`<div class="flow">${a.map((x,i)=>`<span class="${i===hot?'hot':''}">${x}</span>`).join('<i>←</i>')}</div>`;
const steps=a=>`<ol class="steps">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const cycle=a=>`<div class="cycle">${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
const cmp=(h,rows)=>`<table class="cmp"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${/^[\x20-\x7E]+$/.test(c)&&c[0]!=="<"?`<span dir="ltr">${c}</span>`:c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const pyr=(a,cols)=>`<div class="pyr">${a.map((x,i)=>{const [t,dd]=x.split('|');return `<div style="width:${dd?100:35+i*(65/(a.length-1||1))}%;background:${cols[i%cols.length]}"><b>${t}</b>${dd?`<small>${dd}</small>`:''}</div>`}).join('')}</div>`;
const warn=x=>`<div class="warnbox">⚠️ ${x}</div>`,tip=x=>`<div class="tipbx">💡 ${x}</div>`,note=x=>`<div class="note">${x}</div>`;
const dg=(svg,cap)=>`<div class="dg">${svg}${cap?`<div class="cap">${cap}</div>`:''}</div>`;
