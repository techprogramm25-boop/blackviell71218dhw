const $=s=>document.querySelector(s);
const clock=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-GB');
setInterval(clock,1000);clock();
const help=`AVAILABLE SAFE COMMANDS
 help              show this help
 about             about BLACKVEIL
 whoami            show current lab identity
 date              show local date and time
 clear             clear terminal
 modules           list learning modules
 lesson <name>     open a learning topic
 ip-info           explain private/public IP addresses
 ports             show common network ports
 hash-demo         demonstrate a file hash concept
 password-check    explain password strength
 scan-demo         run a fictional scan against LAB-BOX
 status            show simulator status
 ethics            show rules for authorized testing
`;
const lessons={
network:["Network Fundamentals","An IP address identifies a network interface. DNS maps names to addresses. A port identifies a service endpoint. Learn these concepts using your own lab devices."],
recon:["Asset Discovery","Start with written scope. Build an inventory of devices you own. Document hostname, IP, operating system, exposed services and business purpose. Never scan networks without permission."],
linux:["Linux & Terminal","Useful basics: pwd (current directory), ls (list files), cd (change directory), mkdir (create folder), cat (read text), grep (search text), chmod (permissions). This simulator does not execute operating-system commands."],
defense:["Threat Protection","Keep software updated, use reputable endpoint protection, enable multi-factor authentication, maintain offline backups and avoid unknown attachments. If malware is suspected, isolate the device from the network and seek trusted help."],
web:["Web Security","Use HTTPS, secure session cookies, server-side validation, parameterized database queries, rate limits and multi-factor authentication. Test only applications you own or are authorized to assess."],
privacy:["Digital Footprint","Use unique passwords with a password manager, review public profile information, limit app permissions and enable account login alerts. Do not attempt to identify or track private people."],
incident:["Incident Response","1. Preserve evidence. 2. Disconnect a suspected infected device from networks. 3. Change passwords from a clean device. 4. Revoke unknown sessions. 5. Enable MFA. 6. Contact the service provider or a trusted security professional."],
range:["Cyber Range","Scenario: LAB-BOX reports repeated failed logins. Defensive task: review authentication logs, confirm whether the activity is expected, enable MFA, apply rate limits and document the incident."]
};
function print(s,cls=''){const p=document.createElement('p');p.textContent=s;p.className=cls;$('#output').append(p);$('#output').scrollTop=$('#output').scrollHeight}
function run(raw){const a=raw.trim().split(/\s+/),c=(a.shift()||'').toLowerCase(),arg=a.join(' ').toLowerCase();if(!c)return;
print('visitor@blackveil:~$ '+raw,'dim');
switch(c){
case'help':print(help);break;
case'about':print('BLACKVEIL is a local-first ethical cyber-security learning interface. Simulation only.');break;
case'whoami':print('visitor / role: learner / permissions: local simulator only');break;
case'date':print(new Date().toString());break;
case'clear':$('#output').innerHTML='';break;
case'modules':print(Object.keys(lessons).join('  |  '));break;
case'lesson':if(lessons[arg]){print(lessons[arg][0]);print(lessons[arg][1]);}else print('Usage: lesson network | recon | linux | defense | web | privacy | incident | range');break;
case'ip-info':print('Private IPv4 ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Public addresses are globally routable. This demo does not reveal your IP.');break;
case'ports':print('22 SSH · 53 DNS · 80 HTTP · 443 HTTPS · 25 SMTP · 3389 RDP. A port being open does not by itself prove a vulnerability.');break;
case'hash-demo':print('A cryptographic hash creates a fixed-length digest from input data. Hashes help verify integrity; they are not encryption. Example algorithms: SHA-256.');break;
case'password-check':print('Use a unique passphrase of 16+ characters, avoid reused or personal details, and store it in a password manager. Do not enter a real password into this demo.');break;
case'scan-demo':print('Starting fictional scan: LAB-BOX (192.0.2.10)');print('22/tcp  SSH  simulated: training service');print('80/tcp  HTTP simulated: training web server');print('443/tcp HTTPS simulated: training web server');print('Completed. No network packets were sent.','ok');break;
case'status':print('SYSTEM: ONLINE | MODE: SIMULATION | EXTERNAL ACCESS: DISABLED | TARGETS: FICTIONAL ONLY','ok');break;
case'ethics':print('Only test systems you own or have explicit written permission to assess. No malware, credential theft, account intrusion, spyware, CCTV access or unauthorized Wi-Fi attacks.');break;
default:print('Unknown command. Type help.','bad');
}}
$('#cmdform').addEventListener('submit',e=>{e.preventDefault();const v=$('#command').value;run(v);$('#command').value=''});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.go).scrollIntoView({behavior:'smooth'}));
function openModule(k){const d=lessons[k];if(!d)return;$('#modal-tag').textContent='TRAINING MODULE / '+k.toUpperCase();$('#modal-title').textContent=d[0];$('#modal-body').innerHTML='<p></p>';$('#modal-body p').textContent=d[1];$('#modal').classList.add('show');$('#modal').setAttribute('aria-hidden','false')}
document.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>openModule(b.dataset.module));
$('#close').onclick=()=>{$('#modal').classList.remove('show');$('#modal').setAttribute('aria-hidden','true')};
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')$('#close').click()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#close').click()});