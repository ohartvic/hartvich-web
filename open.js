'use strict';
const el = id => document.getElementById(id);
const enc = new TextEncoder(), dec = new TextDecoder();
let key, files, timer, session = 0;
const main = 'web/index.html';
const blockSize=12000000;
const offsets={
 "7f73105f5de2740900ee0a276e99be23ecd53b87.bin": [
  1024,
  651
 ],
 "02a31f1fa3c66b3cdc48214bb7cc99b1e56876dc.bin": [
  2560,
  2434006
 ],
 "2ffcef091a5cd9cdd6b8183ead58e2f16044dc89.bin": [
  2437120,
  380896
 ],
 "e24ca532ba9853314871fde3bffb85ae3f7192d7.bin": [
  2818560,
  437577
 ],
 "42637b8207ba3d83dcaf6613191f6b2d55609061.bin": [
  3256832,
  5503701
 ],
 "271bd05fdec2cef504817cae57dd3f8a847ef13a.bin": [
  8761344,
  647
 ],
 "feb7d89bfbc03f0c469eb040509e3a5f77ff0dca.bin": [
  8762880,
  97387059
 ],
 "30e27addc62c3a52f491423759eca7ed63f6e5bd.bin": [
  106150912,
  373883
 ],
 "0a03042b68f8436e9793ffb9b8370f5c02bed047.bin": [
  106525696,
  605227
 ],
 "4441bc56e46588c551497cf927e4a6bdb1d6b269.bin": [
  107131904,
  2100125
 ],
 "be2e28612948f0ab1afef0b978f869ec69ca12c0.bin": [
  109232640,
  2569411
 ],
 "1d1bb48c4838d529e630e21fb566fd2e08868739.bin": [
  111802880,
  2420143
 ],
 "3d44bd38842332f3f6e2f207804aec06fa1e4740.bin": [
  114223616,
  131438
 ],
 "cce1b1e0edd9bb6fecb2864d502e83109914d172.bin": [
  114355712,
  2228
 ],
 "3d6f0ca95f417c9f5a0cbb1063eb417d7a770e41.bin": [
  114358784,
  376050
 ],
 "22c8c01b4e5fe668f316859f1e3b4f5ea8d1d015.bin": [
  114738176,
  727360
 ],
 "e33bd63176709b24860ac7fda3b0393d9968950f.bin": [
  115467264,
  89383
 ],
 "b25fb8aa109ca90fb0fc97399a4d2c9698354d34.bin": [
  115557376,
  555
 ],
 "d6e510d193f4c0f46ffe6e39cea8c4adb83c11f6.bin": [
  115558912,
  1321884
 ],
 "122316b6292fc64ee2d5a4103e7abb1cca966e83.bin": [
  116881408,
  343283
 ],
 "2a0fd5b62687aa278b4c38a6527612552fba51e9.bin": [
  117539328,
  2347569
 ],
 "0ded349269b38a743ff73d04774857d960167fb6.bin": [
  119887872,
  2258253
 ],
 "e68a6a22a9004d3c539da977cb9140756e0ddc42.bin": [
  122146816,
  4196
 ],
 "0f9b82750d2320723829a0452e06546eedba9ac0.bin": [
  122151936,
  1389
 ],
 "9a93e88f28e83e46746a0d1e3b8b1e59cd7d8420.bin": [
  122153984,
  559899
 ],
 "2a71c7a3a4827f2d1494a8adf749bbe50145f153.bin": [
  122714624,
  954
 ],
 "9a3cdbbd0356ef4f1f724a8cc7a7509573ce6a97.bin": [
  122716160,
  4137761
 ],
 "2b66e4b38bc49c16078f8b6251189e7de4fbe18c.bin": [
  126854656,
  622
 ],
 "6d62f8e0f98d3c1347bbd0a07ef366b0bbaca166.bin": [
  126856192,
  742110
 ],
 "131a4b5bf165a7636ff406a5ed29357d53c39021.bin": [
  127599104,
  767390
 ],
 "e281c8ba7dbf1e378bd809b51d0f33735619c9f9.bin": [
  128367104,
  73487042
 ],
 "19496c9ec48557dbb5780b69f352149c519ba766.bin": [
  201854976,
  1571
 ],
 "79bcb11831d2eaf35a4d2ba86b537e8bfb554c6b.bin": [
  201857536,
  7198
 ],
 "f4f422b89e350355bba4a5301527c74172feb0e4.bin": [
  201865728,
  3920
 ],
 "5cc449dbbd7d0840dd6062ad5da6e916dc8bc2a0.bin": [
  201870336,
  9845
 ],
 "0c310f7f0db2b3919ce5108cd74b27a8f9fbed46.bin": [
  201881088,
  321049
 ],
 "e5a120ab1c792b78d717910c35564582445f0015.bin": [
  202221056,
  14763226
 ],
 "0612a3e24b3ba370353e923a53d8e72e96ceae5a.bin": [
  216985088,
  659
 ],
 "4746ae7c37da5872526004052cd96c6ea6cb2768.bin": [
  216986624,
  1399
 ],
 "0d5782c42f8d3a8bd6016efc66107f816ad0e632.bin": [
  216988672,
  2291
 ],
 "2ac7c15284149048c27f91531e4b28149d0f70d0.bin": [
  216991744,
  1664
 ],
 "79afa7bc791aa59a0472ddba96d3b7e06b37401b.bin": [
  216994304,
  1390
 ],
 "4774a2fee3056885d0969d667af0ffa3a0138b05.bin": [
  216996352,
  4220842
 ],
 "e63743b1b4b1b70a2c0eceeb9579bc269e1e674b.bin": [
  221217792,
  1469
 ],
 "66207edf471dc438b2b43a27317615ccf5c1585f.bin": [
  221219840,
  1625
 ],
 "d9cd437c09d4bd97e74fb9b0ba67b848127ca4ca.bin": [
  221222400,
  9567891
 ],
 "df68a42a0941898714ed66cb728dea85738bfe5d.bin": [
  230791168,
  7378853
 ],
 "e35d1a6f1bda69a9611b6498ab859116904233e2.bin": [
  238170624,
  733
 ],
 "56ac8a7dc0f6d2343955f5adab7decda38f8223a.bin": [
  238172160,
  324838
 ],
 "f03b206f65b58e4ad68903533d6776c9b15d7547.bin": [
  238497792,
  735078
 ],
 "d9c3de3a61dcd4ca062b676ab846e32e97e198e9.bin": [
  239233536,
  680
 ],
 "fc9dafda0ed298b1aae614dbad4a01740323b791.bin": [
  239235072,
  607
 ],
 "11de6f603f073a85d26e4f39371d1a738a1d982b.bin": [
  239236608,
  321297
 ],
 "2f8e2d0aa8e447ccb187dcb5ebf33c4421d77ffa.bin": [
  239558656,
  9158
 ],
 "cc8eb77478577d7aa202d75d00f8892d35f6b92f.bin": [
  239568384,
  2393267
 ],
 "0f0b99b14f78c451bd470da74b6fafef656422b3.bin": [
  241962496,
  6881
 ],
 "453d5400040616c9e40fefe9978cf7c22e6df857.bin": [
  241970176,
  58865
 ],
 "77275d356c9de98aaa7c0f1c0dd5f1a105cfae2d.bin": [
  242029568,
  206671
 ],
 "25b26a904eff3dfb877fc16f175465e40b0bbaff.bin": [
  242236928,
  15037336
 ],
 "379d16ff9597e7e88f1730673e864eef6db360d9.bin": [
  257274880,
  34910900
 ],
 "0f58c0aea5af461664e2d832ee87d16a1d918d70.bin": [
  292186624,
  1431
 ],
 "d0e945b8b6cdbd214134a6eefa2822441dc04ff4.bin": [
  292188672,
  358037
 ],
 "97811ded4f854226013dcc22cbebf744ce576945.bin": [
  292547584,
  731713
 ],
 "70653f70b877835352bcd564564c47aaddb22509.bin": [
  293280256,
  227130
 ],
 "fc3fe3a45c9d42d0e5176e30ffcde42d0bcc13c8.bin": [
  293508096,
  2842175
 ],
 "48776e4e7a1a5425a7a4831805fbbfafbbedce17.bin": [
  296351232,
  20373557
 ],
 "9877dc34d94c7ef77efab393028188799400f992.bin": [
  316725760,
  3317245
 ],
 "163844bd396153c763f0c9a7f9155a58b6b0609a.bin": [
  320043520,
  1551
 ],
 "cbae407e54fb0617578aab3c0a52037e4f72d57b.bin": [
  320046080,
  1674
 ],
 "bc2146e2774cdbe96909fd9087dc4dcd7e6cff67.bin": [
  320048640,
  619
 ],
 "bac010f757f7ade62349c5715300eba3bff9415d.bin": [
  320050176,
  231884
 ],
 "07480ec27aadfda0fc52aae5cb15109819e01968.bin": [
  320282624,
  364538
 ],
 "4525ac43f7b82a628be4e862c48a58252903cbb6.bin": [
  320647680,
  2083783
 ],
 "726310f0465293119e1f4955f9dee65b076183e0.bin": [
  322732032,
  5572
 ],
 "44c4f92e4b0a143c8c06112cfc0d31be304a5379.bin": [
  322738176,
  759453
 ],
 "bde64d6e57bf875128869c38561a2d2a1ea88f3b.bin": [
  323501056,
  2558427
 ],
 "07198118f799356ed119b31db1ef153360b84724.bin": [
  326060032,
  34099
 ],
 "6f03eceff8f4ec8e85874ee78628556a75d5a552.bin": [
  326094848,
  8451182
 ],
 "61723253234c69fccac054a63f83ae2b3c83fef3.bin": [
  334546944,
  286959
 ],
 "388cf5a12ab42ab1358db7c3475b1fc2247a129d.bin": [
  334834688,
  295075
 ],
 "603ba7795493d31f62e6bd3be29aa281083ae7fd.bin": [
  335130624,
  13791
 ],
 "0f699ac55c915b33e0e747c21452ca2b4f6c688e.bin": [
  335144960,
  2651660
 ],
 "c7da59c1e766f74183599e548b09a01a5ca76d61.bin": [
  337797632,
  288695
 ],
 "1c99f3b996cb7f12ad23ff66baea4152f4591252.bin": [
  338086912,
  3394
 ],
 "7a0d54d0f5898c15f5960b6af2457c7eb0e426d3.bin": [
  338091008,
  941
 ],
 "68729c0ab7454130f44a95d0845cd7995d1c7f03.bin": [
  338092544,
  677
 ],
 "855f93a8ad3a3e207378a52c25cc74f4ab573d2c.bin": [
  338094080,
  641152
 ],
 "d367899ba5a52af30b2b173122cf0bfaeae15742.bin": [
  338736128,
  119077
 ],
 "faf54ba86648e6ebe4fc6ac82ab67abb227801cc.bin": [
  338855936,
  720412
 ],
 "e811e3727a7c0204bc5046cd5bbb70bf0d0cdb6a.bin": [
  339577344,
  1417
 ],
 "47156cc0716e68e60cb98c483f5f7d3a1f639402.bin": [
  339579392,
  679
 ],
 "74427363254c101d096fa896fea7983ef8c67fcb.bin": [
  339580928,
  226885
 ],
 "b88d65a07593ea012923add0440bec676492b839.bin": [
  339814400,
  2586576
 ],
 "fa148cac6341731f242219cbdf76b30e85a6d392.bin": [
  342401536,
  372570
 ],
 "843740cb803e67828c2fdac71fe917d66ebaac98.bin": [
  342774784,
  7915807
 ],
 "e36b8f3ad4695db495c96fc70896e46701ef58fc.bin": [
  350691328,
  1501
 ],
 "686f5ccc71ded343f5c52b97bcf9a51a506dc8f0.bin": [
  350693376,
  2128389
 ],
 "e2250a56535042aed67a0fd67d467c71415da23b.bin": [
  352822784,
  685
 ],
 "ea5adeda9445ef110db59e426a09d502751c342d.bin": [
  352824320,
  2346953
 ],
 "6b29e12dee37b1730ffba456f7330e7d8e829e0c.bin": [
  355171840,
  255293
 ],
 "a368bc3c6f8cdb82066531a11010f0eb499103ec.bin": [
  355427840,
  1498
 ],
 "1b262c1b6326a2551ca651cc5c6f29116cc1b896.bin": [
  355429888,
  117721
 ],
 "9795ab79a12659c8303d45fc149149def5704431.bin": [
  355548160,
  1544
 ],
 "fd538c867617924a2b73c8073cb520eb0f8d2b77.bin": [
  355550720,
  87727
 ],
 "bca3cf643a8ffd8104cda8ed3e62b0f093f27c18.bin": [
  355639296,
  972
 ],
 "bfaf7511d3bf2a3255ca8c5764e981d22d2d1742.bin": [
  355640832,
  2185011
 ],
 "a7ae0580ae6ba57bafd845d7353db3e9c029ce6a.bin": [
  357826560,
  677
 ],
 "29295c8d7c6022c7b98d0274229d1dd5d4c539d0.bin": [
  357828096,
  5520
 ],
 "eb04b2862fd7e2baa3707f56e73878bfb98a3bb1.bin": [
  357834240,
  325436
 ],
 "9bef8fbfd4fcd67f18f67b2e462ee0a490f12c6e.bin": [
  358160384,
  3425
 ],
 "3fd76b00cc8039f34e85ecc67ad7678386b3aa97.bin": [
  358164480,
  687
 ],
 "e707683f8e2672821055671d4e08874e3d038476.bin": [
  358166016,
  19525319
 ],
 "07917a9a0af221fb4c9b88574f4f394880781a18.bin": [
  377692160,
  7543
 ],
 "ff0a6f086a261d791e3557fc5f1216575f07dd3c.bin": [
  377700352,
  946
 ],
 "c115a49cee1ca8a62a7f6f57e60511abcd6cd679.bin": [
  377701888,
  1731442
 ],
 "4a5a44f43c976df0cb5a00d029b2708485a48893.bin": [
  379433984,
  621
 ],
 "8fbfa5de3e47d7f94dc66b71d08d93247da065f2.bin": [
  379435520,
  206671
 ],
 "5c3ed98363ca1af3bacb9acc3a85ede9020c5a11.bin": [
  379642880,
  2206191
 ],
 "cd29db4f16daa49d2c8fa4d7c21501f2a6ee0873.bin": [
  381849600,
  357719
 ]
};
async function get(name) {
  const options = {cache:'no-store',credentials:'omit',redirect:'error'};
  if (name==='salt.bin' || name==='index.bin') {
    const response = await fetch(name,options);
    if (!response.ok) throw Error('Soubor není dostupný.');
    return new Uint8Array(await response.arrayBuffer());
  }
  if (!Object.hasOwn(offsets,name)) throw Error('Neznámý dokument.');
  const [offset,length] = offsets[name];
  const bytes = new Uint8Array(length);
  for (let pos=0; pos<length;) {
    const block = Math.floor((offset+pos)/blockSize);
    const start = (offset+pos)%blockSize;
    const count = Math.min(length-pos,blockSize-start);
    const path = 'balik/'+String(block).padStart(2,'0')+'.bin';
    const response = await fetch(path,{...options,headers:{Range:'bytes='+start+'-'+(start+count-1)}});
    const body = new Uint8Array(await response.arrayBuffer());
    const part = response.status===206 ? body : response.status===200 ? body.subarray(start,start+count) : null;
    if (!part || part.length!==count) throw Error('Neúplný přenos.');
    bytes.set(part,pos);
    pos += count;
  }
  return bytes;
}
async function decrypt(name) {
  const data = await get(name);
  return crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12),additionalData:enc.encode(name)},key,data.slice(12));
}
function resetTimer() {
  clearTimeout(timer);
  timer = setTimeout(lock,15*60*1000);
}
function lock() {
  session++;
  clearTimeout(timer);
  key = files = null;
  el('views').replaceChildren();
  el('inside').hidden = true;
  el('pass').value = '';
  el('status').textContent = '';
  el('back').hidden = true;
  el('gate').hidden = false;
  el('pass').focus();
}
// Executed inside an isolated frame. Only the outer page holds the key.
function bridge() {
  const send = href => parent.postMessage({href},'*');
  for (const event of ['pointerdown','keydown','wheel','touchstart'])
    addEventListener(event,()=>send(null),{passive:true});
  function follow(e) {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (/^https?:\/\//i.test(href)) {
      a.target='_blank'; a.rel='noopener noreferrer'; return;
    }
    if (href.startsWith('blob:') && a.hasAttribute('download')) return;
    e.preventDefault();
    if (href.startsWith('#')) location.hash = href;
    else send(href);
  }
  document.addEventListener('click',follow,true);
  document.addEventListener('auxclick',follow,true);
}
function display(path,data) {
  const frame = document.createElement('iframe');
  frame.title = 'Rodinný archiv';
  frame.sandbox = 'allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox';
  frame.dataset.path = path;
  const html = dec.decode(data);
  frame.srcdoc = html+'<script>('+bridge.toString()+')()</script>';
  const views = el('views');
  if (views.children.length>1) views.lastChild.remove();
  if (views.firstChild) views.firstChild.hidden = true;
  views.append(frame);
  el('back').hidden = path===main;
}
el('back').onclick = () => {
  resetTimer();
  const views = el('views');
  if (views.children.length>1) views.lastChild.remove();
  views.firstChild.hidden = false;
  el('back').hidden = true;
  el('status').textContent = '';
};
addEventListener('message',async event=>{
  const frame = el('views').lastChild;
  if (!frame || frame.contentWindow!==event.source) return;
  resetTimer();
  const href = event.data?.href;
  if (typeof href!=='string') return;
  const current = session;
  try {
    const url = new URL(href,'https://archive.invalid/'+frame.dataset.path);
    const path = decodeURIComponent(url.pathname.slice(1));
    if (url.origin!=='https://archive.invalid'||!Object.hasOwn(files,path)) throw Error();
    const item = files[path];
    el('status').textContent = 'Dešifruji…';
    const data = await decrypt(item.name);
    if (current!==session || frame!==el('views').lastChild) return;
    if (item.html) display(path,data);
    else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));
      a.download = path.split('/').pop();
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }
    el('status').textContent = '';
  } catch {
    if (current===session) el('status').textContent = 'Nelze otevřít. Zkuste obnovit stránku.';
  }
});
el('show').onclick = () => {
  const visible = el('pass').type==='text';
  el('pass').type = visible?'password':'text';
  el('show').textContent = visible?'Ukázat':'Skrýt';
};
el('lock').onclick = lock;
addEventListener('pagehide',lock);
document.querySelector('form').onsubmit = async event=>{
  event.preventDefault();
  const current = session;
  el('enter').disabled = true;
  el('message').textContent = 'Ověřuji heslo…';
  try {
    const secret = enc.encode(el('pass').value.normalize('NFC'));
    el('pass').value = '';
    if (el('pass').type==='text') el('show').click();
    const material = await crypto.subtle.importKey('raw',secret,'PBKDF2',false,['deriveKey']);
    secret.fill(0);
    const k = await crypto.subtle.deriveKey({name:'PBKDF2',salt:await get('salt.bin'),
      iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);
    if (session!==current) return;
    key = k;
    const list = JSON.parse(dec.decode(await decrypt('index.bin')));
    const data = await decrypt(list[main].name);
    if (session!==current) return;
    files = list;
    display(main,data);
    el('message').textContent = '';
    el('gate').hidden = true;
    el('inside').hidden = false;
    resetTimer();
  } catch {
    key = files = null;
    el('message').textContent = 'Ověřte heslo a připojení k archivu.';
  } finally { el('enter').disabled = false; }
};
