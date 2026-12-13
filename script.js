const modules = [
{title:"Networking fundamentals",time:"5 MIN READ",intro:"Before using networking commands, understand what a computer network is and how devices communicate. These terms appear throughout the course.",sections:[
{title:"What is a computer network?",body:`<p>A <strong>computer network</strong> is a group of connected devices that exchange information and share resources. Devices can communicate over cables, Wi-Fi, or other network technologies.</p><p>Linux includes tools to inspect these connections, configure network settings, and troubleshoot communication problems.</p>`},
{title:"Important networking terms",body:`<table class="lesson-table"><thead><tr><th>TERM</th><th>MEANING</th></tr></thead><tbody><tr><td>LAN</td><td>Local Area Network. Connects devices in a limited area, such as a home or office.</td></tr><tr><td>WAN</td><td>Wide Area Network. Connects networks over larger geographic areas.</td></tr><tr><td>IP address</td><td>A logical address used to identify an interface on an IP network.</td></tr><tr><td>MAC address</td><td>A link-layer address associated with a network interface.</td></tr><tr><td>TCP</td><td>A transport protocol that provides reliable, ordered delivery.</td></tr><tr><td>UDP</td><td>A connectionless transport protocol with lower overhead.</td></tr></tbody></table>`},
{title:"How a home network connects",body:`<p>A typical home setup has devices connected to a router. The router connects the local network to an internet service provider. The router often provides local IP addresses using DHCP and forwards DNS requests to a resolver.</p><div class="info-box"><b>KEY IDEA</b><p>Your Linux computer usually communicates with the local router first when it needs to reach a destination outside your local network.</p></div>`},
{title:"Your first networking command",body:`<p>Open a terminal and run:</p><pre><code>ip address</code></pre><p>This displays the network interfaces and their assigned IP addresses. We will study this command in Module 02.</p>`}
]},
{title:"Network interfaces",time:"6 MIN READ",intro:"A network interface is the connection point your computer uses to communicate with a network. Linux names and manages interfaces such as Ethernet and Wi-Fi devices.",sections:[
{title:"What is a network interface?",body:`<p>A network interface can be a physical device, such as an Ethernet adapter or Wi-Fi card, or a virtual interface created by software. Examples of Linux interface names include <code>enp3s0</code>, <code>wlp2s0</code>, and <code>lo</code>.</p><ul><li><strong>Ethernet:</strong> usually begins with <code>en</code>.</li><li><strong>Wi-Fi:</strong> commonly begins with <code>wl</code>.</li><li><strong>Loopback:</strong> <code>lo</code>, used by the computer to communicate with itself.</li></ul>`},
{title:"List network interfaces",body:`<p>Use <code>ip link</code> to list interfaces and their link state.</p><pre><code>ip link</code></pre><p>Look for interface names and flags such as <code>UP</code>, <code>LOWER_UP</code>, or <code>NO-CARRIER</code>. These flags help describe the interface state and link status.</p>`},
{title:"View addresses",body:`<p>Use:</p><pre><code>ip address show\n# Short form:\nip addr</code></pre><p>Find the interface you are using. An IPv4 address appears after <code>inet</code>, while an IPv6 address appears after <code>inet6</code>.</p><div class="info-box"><b>EXAMPLE</b><p><code>inet 192.168.1.25/24</code> means the interface has IPv4 address 192.168.1.25 with a /24 prefix.</p></div>`},
{title:"Legacy tool: ifconfig",body:`<p><code>ifconfig</code> is an older interface configuration tool. It may not be installed by default on modern distributions. Prefer the <code>ip</code> command for current Linux administration.</p><pre><code>ifconfig\n# Modern alternative:\nip address</code></pre>`}
]},
{title:"IP configuration",time:"7 MIN READ",intro:"IP configuration gives a network interface the addressing information it needs to communicate. Linux systems commonly receive this information automatically through DHCP.",sections:[
{title:"IPv4 address and prefix",body:`<p>An IPv4 address contains 32 bits and is usually written as four decimal numbers, such as <code>192.168.1.25</code>. A prefix such as <code>/24</code> describes how many leading bits identify the network.</p><p>For a typical <code>/24</code> network, the subnet mask is <code>255.255.255.0</code>. The exact usable address range depends on the network address and broadcast address.</p>`},
{title:"DHCP vs static addressing",body:`<table class="lesson-table"><thead><tr><th>DHCP</th><th>STATIC IP</th></tr></thead><tbody><tr><td>Address settings are assigned automatically by a DHCP server.</td><td>An administrator manually configures the address settings.</td></tr><tr><td>Common for laptops and everyday client devices.</td><td>Often used for servers, network equipment, or devices needing a predictable address.</td></tr></tbody></table>`},
{title:"Inspect current IP settings",body:`<pre><code>ip -4 address\nip -6 address\nip route</code></pre><p>These commands show IPv4 addresses, IPv6 addresses, and routes. They inspect settings without changing them.</p>`},
{title:"NetworkManager with nmcli",body:`<p>Many desktop Linux distributions use NetworkManager. Check device status with:</p><pre><code>nmcli device status\nnmcli connection show</code></pre><p><code>nmcli</code> can also modify network connections. Be careful when changing active network settings remotely because you can disconnect yourself.</p><div class="info-box"><b>SAFETY NOTE</b><p>Practice configuration changes in a test environment. Record the original settings before modifying a working connection.</p></div>`}
]},
{title:"Connectivity testing",time:"6 MIN READ",intro:"Connectivity tools help you check whether a destination can be reached and investigate where a connection may be failing.",sections:[
{title:"Test a destination with ping",body:`<p><code>ping</code> sends ICMP Echo Request packets and waits for replies. On Linux, use <code>-c</code> to limit the number of packets.</p><pre><code>ping -c 4 1.1.1.1\nping -c 4 example.com</code></pre><p>Compare the results. If the IP address responds but the domain does not, DNS resolution may be the problem.</p>`},
{title:"Understand ping output",body:`<p>Look at the response time, packet loss, and destination address. Low response time is generally better, but acceptable latency depends on the network and destination.</p><div class="info-box"><b>IMPORTANT</b><p>Some hosts and networks block ICMP. A failed ping does not always mean the device or service is offline.</p></div>`},
{title:"Trace the network path",body:`<p><code>traceroute</code> or <code>tracepath</code> can show hops between your computer and a destination.</p><pre><code>tracepath example.com\n# Alternative, if installed:\ntraceroute example.com</code></pre><p>Some routers do not respond to these probes, so a row of missing hops is not automatically proof of a broken connection.</p>`},
{title:"Check local connectivity first",body:`<p>When troubleshooting, start close to your computer. Check the interface, IP address, and default route before investigating remote destinations.</p><pre><code>ip link\nip address\nip route\nping -c 3 1.1.1.1</code></pre>`}
]},
{title:"DNS basics",time:"6 MIN READ",intro:"The Domain Name System translates human-readable names into records that computers can use, including IP addresses. It is an important part of everyday network access.",sections:[
{title:"What does DNS do?",body:`<p>People prefer names such as <code>example.com</code>, while network connections use IP addresses. DNS allows a system to look up records associated with a domain name.</p><p>A DNS resolver receives a query and returns a result if it can resolve the name. Your computer may cache previous answers to speed up future lookups.</p>`},
{title:"Check name resolution",body:`<p>Use <code>getent hosts</code>, which uses the system's configured name service sources:</p><pre><code>getent hosts example.com</code></pre><p>You can also use tools such as <code>dig</code> or <code>nslookup</code> if they are installed.</p><pre><code>dig example.com\nnslookup example.com</code></pre>`},
{title:"Common DNS record types",body:`<table class="lesson-table"><thead><tr><th>RECORD</th><th>PURPOSE</th></tr></thead><tbody><tr><td>A</td><td>Maps a name to an IPv4 address.</td></tr><tr><td>AAAA</td><td>Maps a name to an IPv6 address.</td></tr><tr><td>CNAME</td><td>Creates an alias from one name to another.</td></tr><tr><td>MX</td><td>Identifies mail servers for a domain.</td></tr><tr><td>NS</td><td>Identifies authoritative name servers.</td></tr><tr><td>TXT</td><td>Stores text data, often used for verification and email policies.</td></tr></tbody></table>`},
{title:"Basic DNS troubleshooting",body:`<p>If a website name does not resolve, compare a domain lookup with a connectivity test to a known IP address. Then inspect the configured resolver and network connection. Do not randomly replace DNS settings on a managed network.</p>`}
]},
{title:"Routing & gateways",time:"6 MIN READ",intro:"Routing determines where network packets go next. A routing table contains paths that Linux uses to decide which interface and next hop should handle traffic.",sections:[
{title:"What is a default gateway?",body:`<p>A <strong>default gateway</strong> is the next-hop router used when no more specific route matches a destination. In a home network, it is commonly the local router.</p>`},
{title:"View the routing table",body:`<pre><code>ip route</code></pre><p>A typical default route may look like:</p><pre><code>default via 192.168.1.1 dev wlp2s0 proto dhcp metric 600</code></pre><p>This indicates that traffic for destinations without a more specific route is sent through gateway <code>192.168.1.1</code> using interface <code>wlp2s0</code>.</p>`},
{title:"Understand a route",body:`<ul><li><code>default</code> means the route is used when no more specific route matches.</li><li><code>via 192.168.1.1</code> identifies the next-hop gateway.</li><li><code>dev wlp2s0</code> identifies the outgoing interface.</li><li><code>metric</code> is a preference value used when choosing between routes.</li></ul>`},
{title:"Ask Linux how it will route traffic",body:`<p>Use <code>ip route get</code> to ask the kernel how it would route traffic to a destination.</p><pre><code>ip route get 1.1.1.1</code></pre><p>This is useful for checking which interface and gateway Linux will select.</p>`}
]},
{title:"Monitoring & ports",time:"7 MIN READ",intro:"Linux includes tools for viewing active sockets, listening services, and network traffic. These help administrators understand what is communicating on a system.",sections:[
{title:"What is a port?",body:`<p>A port is a number used by transport protocols such as TCP and UDP to identify an application endpoint. For example, HTTPS commonly uses TCP port <code>443</code>, while DNS commonly uses port <code>53</code> over UDP or TCP.</p>`},
{title:"View sockets with ss",body:`<p>The <code>ss</code> command displays socket statistics. A common option set is:</p><pre><code>ss -tuln</code></pre><ul><li><code>-t</code>: TCP sockets.</li><li><code>-u</code>: UDP sockets.</li><li><code>-l</code>: listening sockets.</li><li><code>-n</code>: show numeric addresses and port numbers.</li></ul>`},
{title:"Show processes using sockets",body:`<p>On many distributions, elevated privileges show more process details:</p><pre><code>sudo ss -tulpn</code></pre><p>Review the output before stopping a service. A listening port is not automatically a security problem; determine which application owns it and whether it should be exposed.</p>`},
{title:"Packet inspection with tcpdump",body:`<p><code>tcpdump</code> captures and displays packets visible to a network interface. It often requires administrator privileges and may not be installed by default.</p><pre><code>sudo tcpdump -i any -c 10</code></pre><div class="info-box"><b>PRIVACY AND PERMISSION</b><p>Packet captures can contain sensitive information. Capture only traffic you are authorized to inspect and protect any saved capture files.</p></div>`}
]},
{title:"Troubleshooting",time:"8 MIN READ",intro:"Troubleshooting works best when you check one layer at a time. Start with the local interface, then IP settings, routing, reachability, and DNS.",sections:[
{title:"A simple troubleshooting checklist",body:`<ol><li>Check whether the network interface is enabled and connected.</li><li>Check whether it has an expected IP address.</li><li>Check whether a default route exists.</li><li>Test connectivity to a known IP address.</li><li>Test DNS name resolution.</li><li>Check whether the specific application or remote service is available.</li></ol>`},
{title:"Useful diagnostic sequence",body:`<pre><code>ip link\nip address\nip route\nping -c 3 1.1.1.1\ngetent hosts example.com\nss -tuln</code></pre><p>Run each command and read the result before moving to the next step. This helps narrow down where the problem may be happening.</p>`},
{title:"Common symptoms and possible causes",body:`<table class="lesson-table"><thead><tr><th>SYMPTOM</th><th>CHECK</th></tr></thead><tbody><tr><td>No Wi-Fi or Ethernet link</td><td>Interface state, cable, Wi-Fi radio, access point.</td></tr><tr><td>No IP address</td><td>DHCP service, connection profile, network configuration.</td></tr><tr><td>Cannot reach outside network</td><td>Default gateway, routes, router, upstream connection.</td></tr><tr><td>IP works but domain fails</td><td>DNS resolver and name resolution.</td></tr><tr><td>One application fails</td><td>Application status, firewall, destination service and port.</td></tr></tbody></table>`},
{title:"What to collect before asking for help",body:`<p>Record the Linux distribution, connection type (Wi-Fi or Ethernet), exact error message, and relevant command output. Remove public IPs, usernames, MAC addresses, and other private details before sharing logs publicly.</p><div class="info-box"><b>FINAL REMINDER</b><p>Change one thing at a time, keep a note of the original setting, and avoid running unfamiliar commands copied from the internet with sudo.</p></div>`}
]}
];

const commands = [
["ip link","List network interfaces and link state.","ip link"],
["ip address","Show IP addresses assigned to interfaces.","ip address"],
["ip route","Display the routing table.","ip route"],
["ip route get 1.1.1.1","Show the route Linux would use to reach a destination.","ip route get 1.1.1.1"],
["ping -c 4 example.com","Test reachability using ICMP Echo Requests.","ping -c 4 example.com"],
["tracepath example.com","Show the network path toward a destination.","tracepath example.com"],
["getent hosts example.com","Resolve a hostname using system name services.","getent hosts example.com"],
["dig example.com","Query DNS records (if dig is installed).","dig example.com"],
["nslookup example.com","Query DNS information (if installed).","nslookup example.com"],
["ss -tuln","List listening TCP and UDP sockets.","ss -tuln"],
["ss -tulpn","Show listening sockets and process details (often needs sudo).","sudo ss -tulpn"],
["nmcli device status","Show NetworkManager device status.","nmcli device status"],
["nmcli connection show","List NetworkManager connection profiles.","nmcli connection show"],
["ip neigh","Show the neighbor (ARP/NDP) table.","ip neigh"],
["sudo tcpdump -i any -c 10","Capture a limited number of packets (requires permission).","sudo tcpdump -i any -c 10"]
];

const simulated = {
"help":`Available simulated commands:
  ip link
  ip addr
  ip address
  ip route
  ping -c 3 example.com
  ping -c 3 1.1.1.1
  getent hosts example.com
  ss -tuln
  nmcli device status
  clear
  help

This terminal is a learning simulator. It does not access your computer.`,
"ip link":`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
2: enp3s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
3: wlp2s0: <BROADCAST,MULTICAST> mtu 1500 state DOWN`,
"ip addr":`1: lo: <LOOPBACK,UP,LOWER_UP>
    inet 127.0.0.1/8 scope host lo
2: enp3s0: <BROADCAST,MULTICAST,UP,LOWER_UP>
    inet 192.168.1.25/24 brd 192.168.1.255 scope global dynamic enp3s0
    inet6 fe80::a00:27ff:fe4e:66a1/64 scope link`,
"ip address":`1: lo: <LOOPBACK,UP,LOWER_UP>
    inet 127.0.0.1/8 scope host lo
2: enp3s0: <BROADCAST,MULTICAST,UP,LOWER_UP>
    inet 192.168.1.25/24 brd 192.168.1.255 scope global dynamic enp3s0
    inet6 fe80::a00:27ff:fe4e:66a1/64 scope link`,
"ip route":`default via 192.168.1.1 dev enp3s0 proto dhcp metric 100
192.168.1.0/24 dev enp3s0 proto kernel scope link src 192.168.1.25`,
"ping -c 3 example.com":`PING example.com (93.184.216.34) 56(84) bytes of data.
64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=24.1 ms
64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=23.8 ms
64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=24.0 ms

--- example.com ping statistics ---
3 packets transmitted, 3 received, 0% packet loss`,
"ping -c 3 1.1.1.1":`PING 1.1.1.1 (1.1.1.1) 56(84) bytes of data.
64 bytes from 1.1.1.1: icmp_seq=1 ttl=57 time=18.2 ms
64 bytes from 1.1.1.1: icmp_seq=2 ttl=57 time=18.0 ms
64 bytes from 1.1.1.1: icmp_seq=3 ttl=57 time=18.4 ms

--- 1.1.1.1 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss`,
"getent hosts example.com":`93.184.216.34  example.com`,
"ss -tuln":`Netid State  Recv-Q Send-Q Local Address:Port Peer Address:Port
tcp   LISTEN 0      4096   127.0.0.1:631       0.0.0.0:*
tcp   LISTEN 0      128    0.0.0.0:22          0.0.0.0:*
tcp   LISTEN 0      4096   127.0.0.53:53       0.0.0.0:*
udp   UNCONN 0      0      127.0.0.53:53       0.0.0.0:*`,
"nmcli device status":`DEVICE  TYPE      STATE         CONNECTION
enp3s0  ethernet  connected     Wired connection 1
lo      loopback  connected     lo
wlp2s0  wifi      disconnected  --`
};

let currentModule = 0;
let completed = new Set(JSON.parse(localStorage.getItem("linuxnet-completed") || "[]"));
const $ = s => document.querySelector(s);
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function updateProgress(){
  const pct=Math.round(completed.size/modules.length*100);
  $("#progressText").textContent=pct+"%";$("#progressBar").style.width=pct+"%";
  $("#completedCount").textContent=completed.size+" / "+modules.length;
  localStorage.setItem("linuxnet-completed",JSON.stringify([...completed]));
}
function renderModule(index){
  currentModule=Math.max(0,Math.min(modules.length-1,index));
  const m=modules[currentModule];
  $("#crumbTitle").textContent=m.title;$("#lessonTag").textContent="MODULE "+String(currentModule+1).padStart(2,"0");
  $("#readTime").textContent=m.time;$("#lessonTitle").textContent=m.title;$("#lessonIntro").textContent=m.intro;
  $("#lessonContent").innerHTML=m.sections.map((s,i)=>`<section id="topic-${i}"><h3>${i+1}. ${s.title}</h3>${s.body}</section>`).join("");
  $("#moduleContents").innerHTML=m.sections.map((s,i)=>`<a href="#topic-${i}">${String(i+1).padStart(2,"0")} &nbsp; ${s.title}</a>`).join("");
  $("#moduleNav").querySelectorAll(".nav-item").forEach((b,i)=>b.classList.toggle("active",i===currentModule));
  $("#completeBtn").textContent=completed.has(currentModule)?"Completed ✓":"Mark as complete ✓";
  $("#completeBtn").classList.toggle("is-complete",completed.has(currentModule));
  $("#prevBtn").disabled=currentModule===0;$("#nextBtn").disabled=currentModule===modules.length-1;
  updateProgress();window.scrollTo({top:0,behavior:"smooth"});
}
$("#moduleNav").addEventListener("click",e=>{const b=e.target.closest("[data-module]");if(b)renderModule(Number(b.dataset.module));});
$("#completeBtn").addEventListener("click",()=>{if(completed.has(currentModule))completed.delete(currentModule);else completed.add(currentModule);renderModule(currentModule);});
$("#prevBtn").addEventListener("click",()=>renderModule(currentModule-1));
$("#nextBtn").addEventListener("click",()=>renderModule(currentModule+1));
$("#continueBtn").addEventListener("click",()=>{const next=modules.findIndex((_,i)=>!completed.has(i));renderModule(next<0?0:next);$("#main").scrollIntoView();});
$("#moduleContents").addEventListener("click",e=>{const a=e.target.closest("a");if(a){$("#moduleContents").querySelectorAll("a").forEach(x=>x.classList.remove("active"));a.classList.add("active");}});
function renderCommands(filter=""){
  $("#commandRows").innerHTML=commands.filter(c=>c.join(" ").toLowerCase().includes(filter.toLowerCase())).map(c=>`<tr><td>${escapeHTML(c[0])}</td><td>${escapeHTML(c[1])}</td><td>${escapeHTML(c[2])}</td></tr>`).join("")||'<tr><td colspan="3">No matching commands found.</td></tr>';
}
$("#commandFilter").addEventListener("input",e=>renderCommands(e.target.value));
$("#referenceShortcut").addEventListener("click",()=>$("#reference").scrollIntoView({behavior:"smooth"}));
$("#terminalShortcut").addEventListener("click",()=>$("#terminal").scrollIntoView({behavior:"smooth"}));
$("#clearTerminal").addEventListener("click",()=>{$("#terminalOutput").innerHTML='<p>Terminal cleared. Type <code>help</code> for commands.</p>';});
function runCommand(raw){
  const cmd=raw.trim().replace(/\s+/g," ");
  if(!cmd)return;
  const out=$("#terminalOutput");
  if(cmd==="clear"){out.innerHTML="";return;}
  const result=simulated[cmd]||null;
  const row=document.createElement("div");
  row.innerHTML=`<p><span style="color:#8fe2c5">student@linux-lab:~$</span> ${escapeHTML(cmd)}</p><pre style="white-space:pre-wrap;margin:3px 0 12px;color:${result?"#c2d0df":"#e6a3a3"}">${escapeHTML(result||`bash: ${cmd.split(" ")[0]}: command not found in this simulator. Type help to see supported examples.`)}</pre>`;
  out.appendChild(row);out.scrollTop=out.scrollHeight;
}
$("#terminalForm").addEventListener("submit",e=>{e.preventDefault();runCommand($("#terminalInput").value);$("#terminalInput").value="";});
document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>runCommand(b.dataset.command)));
const searchItems=[...modules.map((m,i)=>({label:m.title,detail:"Module "+String(i+1).padStart(2,"0"),module:i})),...commands.map(c=>({label:c[0],detail:c[1],module:null}))];
$("#searchInput").addEventListener("input",e=>{
 const q=e.target.value.trim().toLowerCase(),box=$("#searchResults");
 if(!q){box.classList.remove("show");return;}
 const matches=searchItems.filter(x=>(x.label+" "+x.detail).toLowerCase().includes(q)).slice(0,8);
 box.innerHTML=matches.map((x,i)=>`<button class="search-result" data-result="${i}"><b>${escapeHTML(x.label)}</b><br><small>${escapeHTML(x.detail)}</small></button>`).join("")||'<div class="search-result">No results found.</div>';
 box.classList.add("show");
 box.querySelectorAll("[data-result]").forEach(b=>b.addEventListener("click",()=>{const x=matches[Number(b.dataset.result)];if(x.module!==null)renderModule(x.module);else{ $("#commandFilter").value=x.label;renderCommands(x.label);$("#reference").scrollIntoView({behavior:"smooth"});}box.classList.remove("show");$("#searchInput").value="";}));
});
document.addEventListener("click",e=>{if(!e.target.closest(".top-actions")&&!e.target.closest(".search-results"))$("#searchResults").classList.remove("show");});
$("#searchInput").addEventListener("keydown",e=>{if(e.key==="Escape")$("#searchResults").classList.remove("show");});
$("#themeToggle").addEventListener("click",()=>{document.documentElement.classList.toggle("light");localStorage.setItem("linuxnet-theme",document.documentElement.classList.contains("light")?"light":"dark");});
if(localStorage.getItem("linuxnet-theme")==="light")document.documentElement.classList.add("light");
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#moduleNav").addEventListener("click",e=>{if(e.target.closest("[data-module]"))$("#sidebar").classList.remove("open");});
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#searchInput").focus();}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="t"){e.preventDefault();$("#terminal").scrollIntoView({behavior:"smooth"});$("#terminalInput").focus();}});
$("#year").textContent=new Date().getFullYear();

const quiz=[
{q:"Which command displays IP addresses assigned to Linux interfaces?",a:["ip address","mkdir","chmod"],correct:0,why:"ip address displays IPv4 and IPv6 addresses assigned to interfaces."},
{q:"What is the main job of DNS?",a:["Encrypt files","Translate domain names into records such as IP addresses","Assign file permissions"],correct:1,why:"DNS helps systems look up records associated with domain names."},
{q:"Which command displays the Linux routing table?",a:["ip route","ls -la","whoami"],correct:0,why:"ip route displays the kernel's routing table."}
];
let quizIndex=0,quizScore=0,answered=false;
function renderQuiz(){
 const q=quiz[quizIndex];answered=false;
 $("#quizStep").textContent=`QUESTION ${quizIndex+1} OF ${quiz.length}`;$("#quizScore").textContent=`SCORE: ${quizScore}`;
 $("#quizQuestion").textContent=q.q;$("#quizFeedback").textContent="";$("#quizNext").disabled=true;
 $("#quizNext").textContent=quizIndex===quiz.length-1?"See result":"Next question →";
 $("#quizAnswers").innerHTML=q.a.map((a,i)=>`<button class="quiz-answer" data-answer="${i}">${escapeHTML(a)}</button>`).join("");
 $("#quizAnswers").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
  if(answered)return;answered=true;const chosen=Number(b.dataset.answer);
  if(chosen===q.correct)quizScore++;
  $("#quizAnswers").querySelectorAll("button").forEach((x,i)=>{x.disabled=true;if(i===q.correct)x.classList.add("correct");});
  if(chosen!==q.correct)b.classList.add("incorrect");
  $("#quizFeedback").textContent=(chosen===q.correct?"Correct! ":"Not quite. ")+q.why;
  $("#quizScore").textContent=`SCORE: ${quizScore}`;$("#quizNext").disabled=false;
 }));
}
$("#quizNext").addEventListener("click",()=>{
 if(quizIndex<quiz.length-1){quizIndex++;renderQuiz();}
 else{$("#quizQuestion").textContent=`You scored ${quizScore} out of ${quiz.length}.`;$("#quizAnswers").innerHTML="";$("#quizFeedback").textContent="Review the modules and try again to improve your score.";$("#quizNext").textContent="Try again ↻";$("#quizNext").disabled=false;$("#quizNext").onclick=()=>{quizIndex=0;quizScore=0;renderQuiz();};}
});
renderCommands();renderModule(0);renderQuiz();
