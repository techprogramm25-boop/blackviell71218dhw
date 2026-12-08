/* BLACKVEIL Cyber Lab — app.js (v1.1)
   Hamma modul va 3 ta daraja ochiq (qulf yo'q). Terminal 100% lokal simulyator. */
const $=s=>document.querySelector(s);
const clock=()=>{const c=$('#clock');if(c)c.textContent=new Date().toLocaleTimeString('en-GB')};
setInterval(clock,1000);clock();

/* ---------- LEARNING CONTENT: 8 modules x 3 levels (all unlocked) ---------- */
const LEVELS=['Beginner','Intermediate','Advanced'];
const lessons={
network:{title:'Network Fundamentals',levels:[
 {text:'Every device on a network has an IP address. DNS translates names such as example.com into addresses, and a port selects a service on a device.',points:['IPv4 looks like 192.168.1.10; IPv6 is longer and has far more addresses.','Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.','Common ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS.'],try:['ip-info','ports','nslookup example.com']},
 {text:'TCP is reliable and connection-oriented (three-way handshake); UDP is fast and connectionless. NAT lets many private devices share one public address.',points:['Subnets and CIDR (/24 = 256 addresses) divide networks.','ARP maps IP to MAC on the local network; DHCP hands out addresses.','ping tests reachability; traceroute shows the path of hops.'],try:['ping-demo','traceroute-demo']},
 {text:'Good network design limits blast radius: segmentation, default-deny firewall rules and visibility into traffic on networks you own.',points:['Use VLANs/segments: users, servers, IoT, guests.','Firewall policy: deny by default, allow only what is needed, log denials.','Capture traffic only in your own lab (e.g. Wireshark) to learn protocols.','DNSSEC/DoH and TLS protect name resolution and data in transit.'],try:['netstat','firewall']}]},
recon:{title:'Asset Discovery',levels:[
 {text:'Start with a written scope. Build an inventory of devices you own: hostname, IP, OS, exposed services and business purpose. Never scan networks without permission.',points:['Scope = what, when, who approved it.','Inventory is a simple table; keep it updated.','Unknown device on your network = investigate.'],try:['scan-demo','cat lab/targets.txt']},
 {text:'Host discovery finds live devices; service discovery finds open ports and versions. Scan gently so you do not disrupt production systems.',points:['Compare scan results with your inventory to spot surprises.','Record service versions to match against patch status.','Use rate limits and agreed maintenance windows.'],try:['nmap-demo','ping-demo']},
 {text:'Mature programs automate inventory, diff results over time and prioritise by exposure and impact rather than raw counts.',points:['Schedule recurring authorised scans; alert on new open ports.','Prioritise with severity (CVSS), exploit likelihood and internet exposure.','Report findings with owner, risk, fix and deadline.'],try:['scan-demo','checklist']}]},
linux:{title:'Linux & Terminal',levels:[
 {text:'Basics: pwd (where am I), ls (list), cd (change directory), mkdir (new folder), cat (read a file). This simulator uses a safe in-memory file system.',points:['Try: pwd, ls, cd lab, ls, cat targets.txt','mkdir and touch create folders and files.','Nothing here touches a real computer.'],try:['pwd','ls','cd lab','ls']},
 {text:'Combine tools: grep searches text, echo prints, chmod sets permissions. Permissions decide who can read, write and execute.',points:['chmod 600 file = only owner can read/write.','grep FAILED auth.log finds failed logins.','ls -l shows permissions.'],try:['cd lab','grep FAILED auth.log','chmod 600 notes.txt','ls -l']},
 {text:'Admin hygiene: least-privilege sudo, key-based SSH, log review and auditing on machines you administer.',points:['Disable SSH password login and root login; use keys + MFA.','Review /var/log/auth.log and journalctl regularly.','Use cron/systemd timers for updates and backups.','auditd/file-integrity tools detect unexpected changes.'],try:['uname -a','cat /etc/hosts','history']}]},
defense:{title:'Threat Protection',levels:[
 {text:'Keep software updated, use reputable endpoint protection, enable multi-factor authentication, keep offline backups and avoid unknown attachments.',points:['Turn on automatic updates.','MFA on email, banking and cloud accounts.','If malware is suspected: disconnect the device and get trusted help.'],try:['checklist','status']},
 {text:'Layer defences: EDR/antivirus, least privilege, application allow-listing and the 3-2-1 backup rule (3 copies, 2 media, 1 offsite).',points:['Standard users for daily work, admin only when needed.','Test restoring backups — an untested backup is a hope.','Segment networks so one infected device cannot reach everything.'],try:['firewall','netstat']},
 {text:'Detection engineering: collect logs centrally, map detections to MITRE ATT&CK, and measure time-to-detect and time-to-respond.',points:['SIEM + alert tuning to cut noise.','Immutable/offline backups defeat ransomware extortion.','Patch SLAs: critical internet-facing fixes in days, not months.'],try:['range 3','checklist']}]},
web:{title:'Web Security',levels:[
 {text:'Use HTTPS everywhere, strong unique passwords and multi-factor authentication. Test only applications you own or are authorised to assess.',points:['Padlock = encrypted connection, not proof of a trustworthy site.','Never reuse passwords across sites.'],try:['headers','password-check']},
 {text:'Validate input on the server, use parameterised queries, encode output and set secure cookie flags.',points:['Parameterised queries stop SQL injection.','Output encoding stops stored/reflected XSS.','Cookies: Secure, HttpOnly, SameSite.','CSRF tokens protect state-changing requests.'],try:['headers']},
 {text:'Think in terms of the OWASP Top 10 and secure development: access-control checks on every request, dependency scanning and strict headers.',points:['Broken access control is the #1 risk — enforce authorisation server-side.','Content-Security-Policy limits what scripts may run.','Rate limiting and lockouts slow credential attacks.','Scan dependencies and keep a software bill of materials.'],try:['headers','hash-demo hello']}]},
privacy:{title:'Digital Footprint',levels:[
 {text:'Use unique passwords with a password manager, review public profile information, limit app permissions and enable login alerts.',points:['Search yourself to see what is public.','Remove apps you do not use.'],try:['password-check','phish-check']},
 {text:'Recognise phishing and impersonation, check app permissions regularly and use a breach-notification service for your own email.',points:['Check the sender domain, not just the display name.','Never approve an MFA prompt you did not start.','Prefer passkeys / authenticator apps over SMS.'],try:['phish-check']},
 {text:'Do a personal threat model: what do you protect, from whom, and what is the cost of failure? Then minimise data and compartmentalise accounts.',points:['Separate email addresses for banking, social and shopping.','Hardware security keys for critical accounts.','Encrypted backups; review recovery methods.','Do not attempt to identify or track other private people.'],try:['hash-demo hello','ethics']}]},
incident:{title:'Incident Response',levels:[
 {text:'1. Preserve evidence. 2. Disconnect a suspected infected device. 3. Change passwords from a clean device. 4. Revoke unknown sessions. 5. Enable MFA. 6. Contact the provider or a trusted professional.',points:['Do not wipe the device before saving evidence.','Write down times and what you saw.'],try:['checklist']},
 {text:'Follow the NIST lifecycle: Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-incident review.',points:['Know who to call before something happens.','Contain first, then investigate.','Restore from known-good backups.'],try:['checklist','range 2']},
 {text:'Run incidents like a team: severity triage, a single timeline, clear communication and regular tabletop exercises.',points:['Define severity levels and escalation paths.','Keep an evidence log with hashes of collected files.','Hold a blameless post-incident review and track fixes.'],try:['hash-demo evidence.txt','range 3']}]},
range:{title:'Cyber Range',levels:[
 {text:'Scenario: LAB-BOX reports repeated failed logins. Defensive task: review authentication logs, confirm whether it is expected, enable MFA, apply rate limits and document it.',points:['Run: range 1, then answer with: range 1 b'],try:['range 1','cat lab/auth.log']},
 {text:'Scenario: an employee reports a suspicious invoice email. Decide how to contain and communicate.',points:['Run: range 2, then answer with a, b or c.'],try:['range 2','phish-check']},
 {text:'Scenario: unusual outbound traffic from a server at night. Decide how to triage without destroying evidence.',points:['Run: range 3, then answer with a, b or c.'],try:['range 3','netstat']}]}
};
const rangeQs={
1:{q:'LAB-BOX shows 400 failed SSH logins in 5 minutes from one address. Best first response?',o:{a:'Ignore it, logins fail all the time',b:'Review auth logs, block/rate-limit the source, enforce key-only login + MFA, document it',c:'Unplug every server in the building'},ans:'b'},
2:{q:'A colleague clicked a fake invoice link and typed their password. What first?',o:{a:'Wait to see if anything happens',b:'Delete the email only',c:'Reset the password from a clean device, revoke sessions, check mail rules, report it'},ans:'c'},
3:{q:'A server sends large outbound traffic at 03:00 to an unknown host. What first?',o:{a:'Isolate it from the network (keep it powered on), preserve logs/memory, escalate',b:'Reboot and reinstall immediately',c:'Post about it publicly'},ans:'a'}
};

/* ---------- Simulated in-memory file system ---------- */
const F=(c,m='644')=>({t:'f',c,m}),D=(c,m='755')=>({t:'d',c,m});
let root=D({
 home:D({visitor:D({
  'README.txt':F('Welcome to the BLACKVEIL lab. Everything here is simulated.\n'),
  'notes.txt':F('TODO: patch LAB-BOX, enable MFA, test backups.\n'),
  lab:D({
   'targets.txt':F('LAB-BOX  192.0.2.10  (training server, owned by this lab)\nLAB-WEB  192.0.2.11  (training web server)\n'),
   'auth.log':F('Dec 08 03:11 LAB-BOX sshd: FAILED login for admin from 198.51.100.7\nDec 08 03:11 LAB-BOX sshd: FAILED login for root from 198.51.100.7\nDec 08 03:12 LAB-BOX sshd: Accepted publickey for visitor from 192.0.2.50\n'),
   'evidence.txt':F('example evidence file\n')})})}),
 etc:D({'hosts':F('127.0.0.1 localhost\n192.0.2.10 lab-box\n192.0.2.11 lab-web\n'),'os-release':F('NAME="BLACKVEIL Training OS"\nVERSION="1.1"\n')}),
 tmp:D({})
});
let cwd=['home','visitor'];
const HOME=['home','visitor'];
function resolve(p){let parts=p.startsWith('/')?[]:cwd.slice();
 if(p==='~'||p.startsWith('~/')){parts=HOME.slice();p=p.slice(1)}
 for(const s of p.split('/')){if(!s||s==='.')continue;if(s==='..')parts.pop();else parts.push(s)}
 return parts}
function node(parts){let n=root;for(const s of parts){if(!n||n.t!=='d'||!(s in n.c))return null;n=n.c[s]}return n}
const pathStr=a=>'/'+a.join('/');
const rwx=m=>[...m].map(d=>{d=+d;return(d&4?'r':'-')+(d&2?'w':'-')+(d&1?'x':'-')}).join('');
const validName=n=>/^[\w.\-]+$/.test(n);

/* ---------- SHA-256 (pure JS, works on file:// too) ---------- */
function sha256(str){const m=new TextEncoder().encode(str),pr=[];for(let n=2;pr.length<64;n++)if(pr.every(p=>n%p))pr.push(n);
 const fr=x=>Math.floor((x-Math.floor(x))*4294967296)>>>0,K=pr.map(p=>fr(Math.cbrt(p)));let H=pr.slice(0,8).map(p=>fr(Math.sqrt(p)));
 const l=m.length,T=((l+9+63)>>6)<<6,b=new Uint8Array(T);b.set(m);b[l]=128;const dv=new DataView(b.buffer);
 dv.setUint32(T-4,(l*8)>>>0);dv.setUint32(T-8,Math.floor(l*8/4294967296));const R=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let o=0;o<T;o+=64){const w=[];for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
  for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=(w[i-16]+(R(a,7)^R(a,18)^(a>>>3))+w[i-7]+(R(c,17)^R(c,19)^(c>>>10)))>>>0}
  let[a,c,d,e,f,g,h,j]=H;
  for(let i=0;i<64;i++){const t1=(j+(R(f,6)^R(f,11)^R(f,25))+((f&g)^(~f&h))+K[i]+w[i])>>>0,t2=((R(a,2)^R(a,13)^R(a,22))+((a&c)^(a&d)^(c&d)))>>>0;
   j=h;h=g;g=f;f=(e+t1)>>>0;e=d;d=c;c=a;a=(t1+t2)>>>0}
  H=H.map((v,i)=>(v+[a,c,d,e,f,g,h,j][i])>>>0)}
 return H.map(v=>v.toString(16).padStart(8,'0')).join('')}

/* ---------- Terminal ---------- */
let defaultLevel=1;const hist=[];
function print(s,cls=''){const p=document.createElement('p');p.textContent=s;p.className=cls;const o=$('#output');o.append(p);o.scrollTop=o.scrollHeight}
const lvl=a=>{if(!a)return null;a=a.toLowerCase();const i={'1':1,'2':2,'3':3,beginner:1,intermediate:2,advanced:3,b:1,i:2,a:3}[a];return i||null};
function showLesson(k,l){const d=lessons[k];if(!d)return false;const x=d.levels[l-1];
 print(`${d.title.toUpperCase()} — LEVEL ${l} (${LEVELS[l-1]})`,'ok');print(x.text);x.points.forEach(p=>print(' • '+p));print('Try: '+x.try.join('  |  '),'dim');return true}

const C={};
const cmd=(n,u,d,f)=>C[n]={u,d,f};
cmd('help','help [command]','list all commands (or details of one)',a=>{
 if(a[0]&&C[a[0]]){print('Usage: '+C[a[0]].u);print(C[a[0]].d);return}
 print('AVAILABLE COMMANDS — everything is a local simulation','ok');
 Object.keys(C).forEach(k=>print(' '+k.padEnd(16)+C[k].d));print('Tip: Tab autocompletes, ↑/↓ shows history, or click any command chip below.','dim')});
cmd('about','about','about BLACKVEIL',()=>print('BLACKVEIL is a local-first ethical cyber-security learning interface. Simulation only.'));
cmd('whoami','whoami','current lab identity',()=>print('visitor / role: learner / permissions: local simulator only'));
cmd('date','date','local date and time',()=>print(new Date().toString()));
cmd('clear','clear','clear the terminal',()=>{$('#output').innerHTML=''});
cmd('history','history','commands you have run',()=>hist.forEach((h,i)=>print(String(i+1).padStart(4)+'  '+h)));
cmd('status','status','simulator status',()=>print('SYSTEM: ONLINE | MODE: SIMULATION | EXTERNAL ACCESS: DISABLED | TARGETS: FICTIONAL ONLY | LEVELS: ALL UNLOCKED','ok'));
cmd('ethics','ethics','rules for authorised testing',()=>print('Only test systems you own or have explicit written permission to assess. No malware, credential theft, account intrusion, spyware, CCTV access or unauthorised Wi-Fi attacks.'));
cmd('modules','modules','list modules and levels (all open)',()=>{Object.keys(lessons).forEach(k=>print(' '+k.padEnd(10)+lessons[k].title.padEnd(24)+'levels: 1 2 3  (open)'));print('Use: lesson <name> [1|2|3]   or   open <name> [1|2|3]','dim')});
cmd('lesson','lesson <module> [1|2|3]','print a lesson in the terminal (any level)',a=>{
 const k=(a[0]||'').toLowerCase();if(!lessons[k]){print('Usage: lesson '+Object.keys(lessons).join(' | ')+' [1|2|3]','bad');return}
 const l=lvl(a[1])||defaultLevel;if(a[1]&&!lvl(a[1])){print('Level must be 1, 2, 3, beginner, intermediate or advanced.','bad');return}showLesson(k,l)});
cmd('open','open <module> [1|2|3]','open a module window at any level',a=>{
 const k=(a[0]||'').toLowerCase();if(!lessons[k]){print('Usage: open '+Object.keys(lessons).join(' | ')+' [1|2|3]','bad');return}openModule(k,lvl(a[1])||defaultLevel);print('Opened '+lessons[k].title+'.','ok')});
cmd('level','level [1|2|3]','show or set the default level',a=>{
 if(!a[0]){print('Default level: '+defaultLevel+' ('+LEVELS[defaultLevel-1]+'). All levels are unlocked.');return}
 const l=lvl(a[0]);if(!l){print('Use: level 1 | 2 | 3','bad');return}setLevel(l);print('Default level set to '+l+' ('+LEVELS[l-1]+').','ok')});
cmd('ip-info','ip-info','private vs public IP addresses',()=>print('Private IPv4 ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Public addresses are globally routable. Documentation ranges 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 are used for fictional examples. This demo does not reveal your IP.'));
cmd('ports','ports','common network ports',()=>{print('PORT   SERVICE');[['21','FTP'],['22','SSH'],['25','SMTP'],['53','DNS'],['80','HTTP'],['110','POP3'],['123','NTP'],['143','IMAP'],['443','HTTPS'],['3306','MySQL'],['3389','RDP']].forEach(p=>print(p[0].padEnd(7)+p[1]));print('An open port does not by itself prove a vulnerability.','dim')});
cmd('hash-demo','hash-demo [text]','real SHA-256 of any text (local)',a=>{const t=a.join(' ')||'hello';print('SHA-256("'+t+'") =');print(sha256(t),'ok');print('Hashes verify integrity; they are not encryption.','dim')});
cmd('password-check','password-check [sample]','strength tips / estimate for a SAMPLE string',a=>{const p=a.join(' ');
 if(!p){print('Use a unique passphrase of 16+ characters, avoid reused or personal details, and store it in a password manager. Try: password-check correct-horse-battery-staple');return}
 let s=0;if(p.length>=12)s++;if(p.length>=16)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^\w\s]/.test(p)||/\s/.test(p))s++;
 print('Length '+p.length+' — strength: '+['very weak','weak','fair','good','strong','excellent'][s]+' (rough estimate)',s>=3?'ok':'bad');print('Do NOT enter a real password anywhere. Local-only demo.','dim')});
cmd('scan-demo','scan-demo','fictional scan of LAB-BOX',()=>{print('Starting fictional scan: LAB-BOX (192.0.2.10)');['22/tcp  open  SSH    simulated training service','80/tcp  open  HTTP   simulated training web server','443/tcp open  HTTPS  simulated training web server'].forEach(l=>print(l));print('Completed. No network packets were sent.','ok')});
cmd('nmap-demo','nmap-demo [host]','fictional detailed scan output',a=>{const h=a[0]||'lab-box';print('Starting FICTIONAL scan of '+h+' (192.0.2.10) — simulated');print('PORT     STATE  SERVICE  VERSION');print('22/tcp   open   ssh      OpenSSH 9.x (training)');print('80/tcp   open   http     nginx (training)');print('443/tcp  open   https    nginx (training)');print('3389/tcp closed rdp');print('Done: 1 host up. Nothing was sent to any real network.','ok')});
cmd('ping-demo','ping-demo [host]','simulated ping replies',a=>{const h=a[0]||'lab-box';print('PING '+h+' (192.0.2.10) simulated');for(let i=1;i<=4;i++)print('64 bytes from 192.0.2.10: icmp_seq='+i+' ttl=64 time='+(0.4+Math.random()).toFixed(2)+' ms');print('4 packets transmitted, 4 received, 0% loss','ok')});
cmd('traceroute-demo','traceroute-demo','simulated path of hops',()=>{['192.168.1.1 (router)','10.20.0.1 (ISP edge)','203.0.113.5 (backbone)','192.0.2.10 (lab-box)'].forEach((h,i)=>print(' '+(i+1)+'  '+h+'  '+(i*3+1)+'.'+(i+2)+' ms'));print('Simulated path.','dim')});
cmd('nslookup','nslookup <name>','simulated DNS lookup',a=>{const n=a[0]||'example.com';const t={'example.com':'93.184.216.34','lab-box':'192.0.2.10','lab-web':'192.0.2.11'};
 print('Server: 127.0.0.1 (simulated)');print(t[n]?n+'  A  '+t[n]:'** '+n+' not found in the simulated zone. Try: example.com, lab-box, lab-web','dim')});
cmd('netstat','netstat','simulated listening sockets',()=>{print('Proto  Local Address      State');['tcp   0.0.0.0:22         LISTEN   (sshd)','tcp   0.0.0.0:443        LISTEN   (nginx)','udp   127.0.0.53:53      (resolver)'].forEach(l=>print(l));print('Tip: close ports you do not need.','dim')});
cmd('firewall','firewall','sample default-deny rule set',()=>{['default  INPUT   DENY','allow    tcp/22   from 192.0.2.50 (admin only)','allow    tcp/443  from any','log      denied packets'].forEach(l=>print(' '+l));print('Principle: deny by default, allow only what is needed.','dim')});
cmd('headers','headers','recommended web security headers',()=>{['Strict-Transport-Security: max-age=63072000; includeSubDomains','Content-Security-Policy: default-src \'self\'','X-Content-Type-Options: nosniff','Referrer-Policy: strict-origin-when-cross-origin','Set-Cookie: id=…; Secure; HttpOnly; SameSite=Lax'].forEach(l=>print(' '+l))});
cmd('phish-check','phish-check','phishing red flags',()=>{['Urgent threats or deadlines','Sender domain does not match the real company','Unexpected attachment or login link','Requests for passwords, codes or gift cards','Mismatched link text vs. real URL (hover first)'].forEach(l=>print(' ⚠ '+l));print('When unsure: do not click; open the official site yourself and report it.','dim')});
cmd('checklist','checklist','incident response checklist',()=>{['1. Preserve evidence (screenshots, logs)','2. Isolate the device from the network','3. Change passwords from a clean device','4. Revoke unknown sessions / tokens','5. Enable MFA','6. Restore from known-good backup','7. Report, then write a post-incident review'].forEach(l=>print(' '+l))});
cmd('range','range [1|2|3] [a|b|c]','defensive scenarios with answers',a=>{
 if(!a[0]){print('Scenarios: range 1 (beginner) | range 2 (intermediate) | range 3 (advanced). Answer with e.g. range 1 b');return}
 const q=rangeQs[a[0]];if(!q){print('Choose scenario 1, 2 or 3.','bad');return}
 if(!a[1]){print('SCENARIO '+a[0]+': '+q.q);Object.entries(q.o).forEach(([k,v])=>print('  '+k+') '+v));print('Answer: range '+a[0]+' <a|b|c>','dim');return}
 const x=a[1].toLowerCase();if(!q.o[x]){print('Answer must be a, b or c.','bad');return}
 print(x===q.ans?'✔ Correct — '+q.o[q.ans]:'✘ Not quite. Best answer: '+q.ans+') '+q.o[q.ans],x===q.ans?'ok':'bad')});
cmd('uname','uname [-a]','simulated system info',a=>print(a[0]==='-a'?'BlackveilOS lab-box 1.1 simulated x86_64':'BlackveilOS'));
cmd('pwd','pwd','print working directory',()=>print(pathStr(cwd)));
cmd('ls','ls [-l] [path]','list files',a=>{const long=a.includes('-l'),p=a.find(x=>!x.startsWith('-'));const parts=p?resolve(p):cwd,n=node(parts);
 if(!n){print('ls: cannot access: no such file or directory','bad');return}
 if(n.t==='f'){print(p);return}const k=Object.keys(n.c).sort();if(!k.length)print('(empty)','dim');
 if(long)k.forEach(s=>{const c=n.c[s];print((c.t==='d'?'d':'-')+rwx(c.m)+'  visitor  '+s+(c.t==='d'?'/':''))});else print(k.map(s=>s+(n.c[s].t==='d'?'/':'')).join('   '))});
cmd('cd','cd [path]','change directory',a=>{const parts=a[0]?resolve(a[0]):HOME.slice(),n=node(parts);if(!n||n.t!=='d'){print('cd: no such directory: '+(a[0]||''),'bad');return}cwd=parts});
cmd('cat','cat <file>','read a file',a=>{if(!a[0]){print('Usage: cat <file>','bad');return}const n=node(resolve(a[0]));if(!n||n.t!=='f'){print('cat: '+a[0]+': no such file','bad');return}print(n.c.replace(/\n$/,''))});
cmd('mkdir','mkdir <name>','create a folder (in memory)',a=>{const n=a[0];if(!n||!validName(n)){print('Usage: mkdir <name> (letters, digits, . _ -)','bad');return}const par=node(cwd);if(n in par.c){print('mkdir: already exists','bad');return}par.c[n]=D({})});
cmd('touch','touch <name>','create an empty file (in memory)',a=>{const n=a[0];if(!n||!validName(n)){print('Usage: touch <name>','bad');return}const par=node(cwd);if(!(n in par.c))par.c[n]=F('')});
cmd('echo','echo <text> [> file]','print text or write it to a file',a=>{const i=a.indexOf('>');const t=(i<0?a:a.slice(0,i)).join(' ').replace(/^["']|["']$/g,'');
 if(i<0){print(t);return}const f=a[i+1];if(!f||!validName(f)){print('Usage: echo text > file','bad');return}node(cwd).c[f]=F(t+'\n')});
cmd('grep','grep <text> <file>','search text in a file',a=>{if(a.length<2){print('Usage: grep <text> <file>','bad');return}const n=node(resolve(a[1]));if(!n||n.t!=='f'){print('grep: '+a[1]+': no such file','bad');return}
 const m=n.c.split('\n').filter(l=>l.toLowerCase().includes(a[0].toLowerCase()));m.length?m.forEach(l=>print(l)):print('(no matches)','dim')});
cmd('chmod','chmod <octal> <file>','change permissions (simulated)',a=>{if(!/^[0-7]{3}$/.test(a[0]||'')||!a[1]){print('Usage: chmod 600 <file>  (three octal digits)','bad');return}const n=node(resolve(a[1]));if(!n){print('chmod: no such file','bad');return}n.m=a[0];print('mode of '+a[1]+' set to '+a[0]+' ('+rwx(a[0])+')','ok')});
cmd('rm','rm <file>','delete a file (in memory only)',a=>{const n=a[0];const par=node(cwd);if(!n||!(n in par.c)||par.c[n].t!=='f'){print('Usage: rm <file> (files only)','bad');return}delete par.c[n]});

function run(raw){const line=raw.trim();if(!line)return;hist.push(line);histPos=hist.length;
 print('visitor@blackveil:'+(cwd.join('/')==='home/visitor'?'~':pathStr(cwd))+'$ '+raw,'dim');
 const a=line.split(/\s+/),c=a.shift().toLowerCase();const alias={hash:'hash-demo',scan:'scan-demo',nmap:'nmap-demo',ping:'ping-demo',traceroute:'traceroute-demo',dig:'nslookup',lessons:'modules','?':'help'};
 const name=C[c]?c:alias[c];
 if(!name||!C[name]){print('Unknown command: '+c+'. Type help.','bad');return}
 try{C[name].f(a)}catch(e){print('Error: '+e.message,'bad')}}

/* ---------- Command chips: every command is clickable ---------- */
const NEEDS_ARG={lesson:'lesson network 1',open:'open network 1',cat:'cat README.txt',grep:'grep FAILED lab/auth.log',chmod:'chmod 600 notes.txt',echo:'echo hello',mkdir:'mkdir demo',touch:'touch file.txt',rm:'rm file.txt'};
function buildChips(){const box=$('#chips');if(!box)return;box.innerHTML='';
 Object.keys(C).forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=k;b.title=C[k].d;
  b.onclick=()=>{const v=NEEDS_ARG[k]||k;$('#command').value=v;$('#command').focus();if(!NEEDS_ARG[k]){run(v);$('#command').value=''}};box.append(b)});
 const n=$('#cmdcount');if(n)n.textContent=Object.keys(C).length}

/* ---------- Input: history + Tab completion ---------- */
let histPos=0;
$('#cmdform').addEventListener('submit',e=>{e.preventDefault();const v=$('#command').value;run(v);$('#command').value=''});
$('#command').addEventListener('keydown',e=>{const i=e.target;
 if(e.key==='ArrowUp'){e.preventDefault();if(histPos>0)i.value=hist[--histPos]||''}
 else if(e.key==='ArrowDown'){e.preventDefault();histPos=Math.min(histPos+1,hist.length);i.value=hist[histPos]||''}
 else if(e.key==='Tab'){e.preventDefault();const w=i.value.trim().toLowerCase();if(!w||w.includes(' '))return;const m=Object.keys(C).filter(k=>k.startsWith(w));
  if(m.length===1)i.value=m[0]+' ';else if(m.length>1)print(m.join('   '),'dim')}});

/* ---------- Modal with 3 open levels ---------- */
let curMod=null,curLvl=1;
function renderModal(){const d=lessons[curMod],x=d.levels[curLvl-1];
 $('#modal-tag').textContent='TRAINING MODULE / '+curMod.toUpperCase();$('#modal-title').textContent=d.title;
 const tabs=$('#tabs');tabs.innerHTML='';LEVELS.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent='L'+(i+1)+' · '+n.toUpperCase();b.className=(i+1===curLvl?'on':'');b.onclick=()=>{curLvl=i+1;renderModal()};tabs.append(b)});
 const body=$('#modal-body');body.innerHTML='';const p=document.createElement('p');p.textContent=x.text;body.append(p);
 const ul=document.createElement('ul');x.points.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li)});body.append(ul);
 const tr=document.createElement('div');tr.className='try';const lab=document.createElement('small');lab.textContent='TRY IN TERMINAL →';tr.append(lab);
 x.try.forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>{closeModal();$('#terminal').scrollIntoView({behavior:'smooth'});run(c);$('#command').focus({preventScroll:true})};tr.append(b)});body.append(tr)}
function openModule(k,l){if(!lessons[k])return;curMod=k;curLvl=l||defaultLevel;renderModal();$('#modal').classList.add('show');$('#modal').setAttribute('aria-hidden','false')}
function closeModal(){$('#modal').classList.remove('show');$('#modal').setAttribute('aria-hidden','true')}
$('#close').onclick=closeModal;
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ---------- Global level bar (all levels open) ---------- */
function setLevel(l){defaultLevel=l;document.querySelectorAll('#levelbar button').forEach(b=>b.classList.toggle('on',+b.dataset.level===l))}
document.querySelectorAll('#levelbar button').forEach(b=>b.onclick=()=>setLevel(+b.dataset.level));
document.querySelectorAll('[data-module]').forEach(b=>{const k=b.dataset.module;
 b.onclick=()=>openModule(k,defaultLevel);
 const row=document.createElement('div');row.className='lv';[1,2,3].forEach(n=>{const c=document.createElement('button');c.type='button';c.textContent='L'+n;c.title=LEVELS[n-1];c.onclick=()=>openModule(k,n);row.append(c)});b.parentElement.append(row)});

document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const t=document.getElementById(b.dataset.go);t.scrollIntoView({behavior:'smooth'});if(b.dataset.go==='terminal')setTimeout(()=>$('#command').focus({preventScroll:true}),400)});
buildChips();
