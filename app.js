"use strict";(()=>{var _={quiz:{quizId:"city",version:"1.0.0",title:"哪座中国城市与你的生活气质更契合",theme:"city-walk",dimensions:["city_pace","green_affinity","social_radius"],dimensionLabels:{city_pace:"生活节奏",green_affinity:"自然亲近",social_radius:"交流半径"},questions:[{id:"q01",prompt:"给一个周末选城市路线，你更想怎样开始？",options:[{id:"q01_o1",label:"挑几处目的地串起来，走出充实的一天",weights:{city_pace:1,green_affinity:.5,social_radius:.5}},{id:"q01_o2",label:"先找公园、河岸或树荫，给眼睛透透气",weights:{city_pace:.5,green_affinity:1,social_radius:.5}},{id:"q01_o3",label:"叫上朋友边走边聊，路线可以临时改",weights:{city_pace:.5,green_affinity:.5,social_radius:0}},{id:"q01_o4",label:"先留白，到了再决定停在哪里",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}}]},{id:"q02",prompt:"走进一条陌生街区，你会先注意什么？",options:[{id:"q02_o1",label:"树木、光线和可以慢坐的角落",weights:{city_pace:.5,green_affinity:.5,social_radius:1}},{id:"q02_o2",label:"小店门口的人情与交谈声",weights:{city_pace:0,green_affinity:.5,social_radius:.5}},{id:"q02_o3",label:"建筑、招牌和日常细节各自的样子",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q02_o4",label:"街巷如何连接，能不能继续往前探索",weights:{city_pace:.5,green_affinity:1,social_radius:.5}}]},{id:"q03",prompt:"旅途中遇到半天自由时间，你会？",options:[{id:"q03_o1",label:"发消息约熟人一起分享这段时间",weights:{city_pace:.5,green_affinity:0,social_radius:.5}},{id:"q03_o2",label:"找一个舒服的地方停下来，不安排太多",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q03_o3",label:"趁现在多去几个想看的地方",weights:{city_pace:1,green_affinity:.5,social_radius:.5}},{id:"q03_o4",label:"沿着绿道或水边慢慢走一段",weights:{city_pace:.5,green_affinity:.5,social_radius:1}}]},{id:"q04",prompt:"哪种城市晚间画面让你最放松？",options:[{id:"q04_o1",label:"回到自己的房间，听城市慢慢安静",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q04_o2",label:"灯火明亮、活动仍在继续的街区",weights:{city_pace:1,green_affinity:.5,social_radius:.5}},{id:"q04_o3",label:"安静的河岸步道和树影",weights:{city_pace:.5,green_affinity:1,social_radius:.5}},{id:"q04_o4",label:"小馆里熟人轻声聊天的桌边",weights:{city_pace:.5,green_affinity:.5,social_radius:0}}]},{id:"q05",prompt:"选一间临时落脚的小店，你最看重？",options:[{id:"q05_o1",label:"位置方便，能顺路去更多地方",weights:{city_pace:.5,green_affinity:1,social_radius:.5}},{id:"q05_o2",label:"窗边能望见绿意或开阔天空",weights:{city_pace:.5,green_affinity:.5,social_radius:1}},{id:"q05_o3",label:"适合和朋友坐下来好好说话",weights:{city_pace:0,green_affinity:.5,social_radius:.5}},{id:"q05_o4",label:"环境简单安静，自己待着也自在",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}}]},{id:"q06",prompt:"走累了，你希望附近出现什么？",options:[{id:"q06_o1",label:"一块绿地、长椅或水边空间",weights:{city_pace:.5,green_affinity:.5,social_radius:1}},{id:"q06_o2",label:"一家能和同行者歇脚的小店",weights:{city_pace:.5,green_affinity:0,social_radius:.5}},{id:"q06_o3",label:"一个不被打扰、可以慢慢恢复的角落",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q06_o4",label:"下一段值得继续探索的新路线",weights:{city_pace:1,green_affinity:.5,social_radius:.5}}]},{id:"q07",prompt:"城市的哪种声音更像你的节拍？",options:[{id:"q07_o1",label:"邻里招呼、朋友相聚的谈笑",weights:{city_pace:.5,green_affinity:.5,social_radius:0}},{id:"q07_o2",label:"窗内的音乐和自己的思绪",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q07_o3",label:"有序流动的脚步声与交通声",weights:{city_pace:1,green_affinity:.5,social_radius:.5}},{id:"q07_o4",label:"风声、鸟鸣和树叶的轻响",weights:{city_pace:.5,green_affinity:1,social_radius:.5}}]},{id:"q08",prompt:"如果收藏一张城市照片，你会选？",options:[{id:"q08_o1",label:"一扇窗和不疾不徐的日常",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q08_o2",label:"繁忙路口里正在前进的光线",weights:{city_pace:.5,green_affinity:1,social_radius:.5}},{id:"q08_o3",label:"清晨公园里安静的树影",weights:{city_pace:.5,green_affinity:.5,social_radius:1}},{id:"q08_o4",label:"街边桌旁一群人的笑容",weights:{city_pace:0,green_affinity:.5,social_radius:.5}}]},{id:"q09",prompt:"朋友请你推荐一条散步路线，你会？",options:[{id:"q09_o1",label:"安排几个节点，让时间利用得刚刚好",weights:{city_pace:1,green_affinity:.5,social_radius:.5}},{id:"q09_o2",label:"把绿地、水边和舒适步道连起来",weights:{city_pace:.5,green_affinity:.5,social_radius:1}},{id:"q09_o3",label:"挑有趣街巷，方便边走边聊",weights:{city_pace:.5,green_affinity:0,social_radius:.5}},{id:"q09_o4",label:"只给一个起点，剩下随意发现",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}}]},{id:"q10",prompt:"离开一座城市前，你最想带走什么？",options:[{id:"q10_o1",label:"自然与街区交替出现的清新感",weights:{city_pace:.5,green_affinity:1,social_radius:.5}},{id:"q10_o2",label:"和同行者一起记住的小故事",weights:{city_pace:.5,green_affinity:.5,social_radius:0}},{id:"q10_o3",label:"某个安静角落带来的松弛感",weights:{city_pace:.5,green_affinity:.5,social_radius:.5}},{id:"q10_o4",label:"一天里走过很多地方的畅快感",weights:{city_pace:1,green_affinity:.5,social_radius:.5}}]}],outcomes:[{id:"city_pace_high",label:"深圳·街巷快行者",prototype:{city_pace:.85,green_affinity:.5,social_radius:.5},freeSummary:`趣味匹配标签：深圳·街巷快行者。你喜欢城市里清晰、流动的节奏，走一段就能发现下一个目标。对你而言，城市像一张可以边走边更新的地图。

周末试试“两站加一站自选”：先按距离排好两个目的地，再留一个临时停靠点；这样行程有方向，也有发现空间。

城市名称只作为娱乐联想，不代表深圳的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-coral"},{id:"city_pace_low",label:"成都·留白漫游者",prototype:{city_pace:.35,green_affinity:.5,social_radius:.5},freeSummary:`趣味匹配标签：成都·留白漫游者。你更愿意把时间放慢，让一段路真正经过自己。小巷、窗景和临时停留都能成为旅程的一部分。

只定一个起点和返程时间，其余路线留白；途中找一处舒服的位置停几分钟，记下让你愿意放慢的细节。

城市名称只作为娱乐联想，不代表成都的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-ink"},{id:"green_affinity_high",label:"杭州·绿荫寻径者",prototype:{city_pace:.5,green_affinity:.85,social_radius:.5},freeSummary:`趣味匹配标签：杭州·绿荫寻径者。自然空间能帮你重新整理注意力。公园、河岸与树影让城市不只是建筑的集合，也成为可以呼吸和停留的日常环境。

把自然路线和一处喜欢的小店连起来，会是一趟适合你的轻旅行。

安排一段经过公园或水边的散步，中途预留坐下休息的时间；出发前看天气，并准备一条室内替代路线。

城市名称只作为娱乐联想，不代表杭州的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-mint"},{id:"green_affinity_low",label:"南京·街区观察者",prototype:{city_pace:.5,green_affinity:.35,social_radius:.5},freeSummary:`趣味匹配标签：南京·街区观察者。你容易被城市的细部吸引：门牌、店铺、建筑和日常痕迹。比起赶路，你更享受慢慢读懂街区的层次。

用开放的眼光看待每个地方，不把一段散步概括成整座城市。

在开放街区慢走一小段，记下三处门牌、招牌或铺面细节；观察空间即可，避免拍摄陌生人或私人场所。

城市名称只作为娱乐联想，不代表南京的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-violet"},{id:"social_radius_high",label:"广州·同行叙事者",prototype:{city_pace:.5,green_affinity:.5,social_radius:.8},freeSummary:`趣味匹配标签：广州·同行叙事者。一起走、一起看、一起回味，会让城市体验更丰富。你擅长把路线变成对话，也容易从共享的小事中记住一个地方。

偶尔独自走一小段，也能发现只属于自己的城市注脚。

和同行者各选一个想去的点，途中轮流提议下一站；结束前互相说出今天最想保留的一段共同记忆。

城市名称只作为娱乐联想，不代表广州的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-citrus"},{id:"social_radius_low",label:"苏州·独行收藏家",prototype:{city_pace:.5,green_affinity:.5,social_radius:.3},freeSummary:`趣味匹配标签：苏州·独行收藏家。你喜欢按自己的节奏收集城市片段：一处安静座位、一段舒服路线，或一束刚好落下来的光。

你不必把安静当成疏离；它只是你感受环境的一种方式。

独自出行时选择熟悉、开放的路线，提前告知预计返程时间；回来后写下三个只属于这次散步的观察。

城市名称只作为娱乐联想，不代表苏州的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-indigo"}]},description:"找到适合你的城市节奏",edition:"免费在线版",resultArt:{city_pace_high:"./result-art/city_pace_high.webp?v=4fec20a6109151d5",city_pace_low:"./result-art/city_pace_low.webp?v=452f167eda45efc0",green_affinity_high:"./result-art/green_affinity_high.webp?v=968b9ebbbc2a1de9",green_affinity_low:"./result-art/green_affinity_low.webp?v=4b061695d1c42c00",social_radius_high:"./result-art/social_radius_high.webp?v=135323d4f726ab4e",social_radius_low:"./result-art/social_radius_low.webp?v=4121519605549333"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function U(e,t){return e<t?-1:e>t?1:0}function M(e,t,n){return e.reduce((r,i)=>{let c=t[i]-n[i];return r+c*c},0)}function x(e,t){let n=new Set(e.questions.map(s=>s.id)),i=Object.keys(t).filter(s=>!n.has(s));if(i.length)throw new Error(`Unknown question id: ${i.join(", ")}`);let c=e.questions.filter(s=>!(s.id in t));if(c.length)throw new Error(`Missing answers: ${c.map(s=>s.id).join(", ")}`);let o=Object.fromEntries(e.dimensions.map(s=>[s,0])),a={...o},m={...o};for(let s of e.questions){let u=new Set(s.options.map(d=>d.id)),f=s.options.find(d=>d.id===t[s.id]);if(!f||!u.has(t[s.id]))throw new Error(`Invalid option for question ${s.id}`);for(let d of e.dimensions){let g=s.options.map(h=>h.weights[d]);o[d]+=f.weights[d],a[d]+=Math.min(...g),m[d]+=Math.max(...g)}}return Object.fromEntries(e.dimensions.map(s=>{let u=m[s]-a[s];return[s,u===0?.5:Math.min(1,Math.max(0,(o[s]-a[s])/u))]}))}function k(e,t){if(!t.length)throw new Error("At least one outcome is required");let n=Object.keys(e);return t.map(r=>({outcome:r,distance:M(n,e,r.prototype)})).sort((r,i)=>r.distance-i.distance||U(r.outcome.id,i.outcome.id))[0].outcome}var v=e=>Math.round(e*100);function H(e,t){let n=Object.keys(e);return{overall:v(1-Math.sqrt(M(n,e,t)/n.length)),dimensions:n.map(r=>({id:r,answer:v(e[r]),reference:v(t[r]),similarity:v(1-Math.abs(e[r]-t[r]))}))}}function E(e){return e.trim().split(/\r?\n\s*\n/).map(t=>t.trim()).filter(Boolean)}var R={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb",rose:"#e6b8c2"};function q(e){return R[e.split("-").pop()??""]??R.coral}async function z(e,t,n,r=1){if(n)try{await n.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let i=document.createElement("canvas"),c=1080,o=1350;i.width=Math.round(c*r),i.height=Math.round(o*r);let a=i.getContext("2d");if(!a)throw new Error("此浏览器无法生成海报。");if(a.scale(i.width/c,i.height/o),a.fillStyle="#f5f1e8",a.fillRect(0,0,c,o),a.fillStyle="#202b3b",a.font="600 34px sans-serif",a.fillText("personaverse",88,112),a.font="30px sans-serif",a.fillText(e,88,212,904),a.fillStyle=q(t.posterTheme),n){let d=Math.max(904/n.naturalWidth,525/n.naturalHeight),g=904/d,h=525/d;a.drawImage(n,(n.naturalWidth-g)/2,(n.naturalHeight-h)/2,g,h,88,260,904,525),a.fillRect(88,785,904,16)}else a.beginPath(),a.arc(540,547,237,0,Math.PI*2),a.fill(),a.strokeStyle="#586473",a.lineWidth=3,a.beginPath(),a.ellipse(540,547,309,155,-.42,0,Math.PI*2),a.stroke(),a.fillStyle="#202b3b",a.textAlign="center",a.font="600 116px serif",a.fillText(Array.from(t.label)[0],540,583);a.fillStyle="#202b3b",a.textAlign="center",a.font="600 65px sans-serif",a.fillText(t.label,540,890,904),a.textAlign="left",a.font="32px sans-serif";let m=[],s="";for(let u of E(t.freeSummary)[0]??"")s&&a.measureText(s+u).width>895&&(m.push(s),s=""),s+=u;s&&m.push(s);for(let[u,f]of m.slice(0,5).entries()){let d=u===4&&m.length>5;a.fillText(d?f.slice(0,-1)+"…":f,88,991+u*50)}return a.font="24px sans-serif",a.fillText("仅供娱乐 · 每个人都有很多面",88,1262),i}async function P(e,t,n){let r=await z(e,t,n);return new Promise((i,c)=>{r.toBlob(o=>o?i(o):c(new Error("海报导出失败。")),"image/png")})}var C=`
  <section class="poster-preview" id="poster-preview" aria-labelledby="poster-title" hidden>
    <h2 id="poster-title" tabindex="-1">分享海报</h2>
    <p data-poster-status role="status"></p>
    <img data-poster-image alt="测评结果分享海报" width="1080" height="1350" hidden>
    <div class="poster-actions" data-poster-actions hidden>
      <a class="demo-primary" data-poster-download>下载 PNG</a>
      <button type="button" class="demo-secondary" data-poster-share hidden>分享图片</button>
      <a class="demo-secondary" data-poster-open target="_blank" rel="noopener noreferrer">打开原图</a>
    </div>
  </section>
`;function O(e,t,n,r,i){let c=e.querySelector("[data-poster]"),o=e.querySelector("#poster-preview"),a=o.querySelector("#poster-title"),m=o.querySelector("[data-poster-status]"),s=o.querySelector("[data-poster-image]"),u=o.querySelector("[data-poster-actions]"),f=o.querySelector("[data-poster-download]"),d=o.querySelector("[data-poster-open]"),g=o.querySelector("[data-poster-share]"),h;return c.addEventListener("click",async()=>{if(o.hidden=!1,c.setAttribute("aria-expanded","true"),a.focus(),!h){c.disabled=!0,m.textContent="正在生成海报…";try{let y=await P(n,r,i);if(!o.isConnected)return;if(h=URL.createObjectURL(y),s.src=h,s.hidden=!1,f.href=h,f.download=`personaverse-${t}.png`,d.href=h,u.hidden=!1,m.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let L=[new File([y],f.download,{type:"image/png"})];navigator.canShare({files:L})&&(g.hidden=!1,g.addEventListener("click",async()=>{try{await navigator.share({files:L})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(m.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(y){m.textContent=h?"可下载 PNG，或长按图片保存。":y instanceof Error?y.message:"海报生成失败，请再试一次。"}finally{c.disabled=!1}}}),()=>{h&&URL.revokeObjectURL(h)}}var{quiz:b,description:W,edition:w,resultArt:A,directoryUrl:j}=_,p=(()=>{let e=document.querySelector("#app");if(!e)throw new Error("Demo root element is missing");return e})(),l=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),I=j?`<a class="demo-directory" href="${l(j)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function S(){let e=q(b.outcomes[0].posterTheme);p.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${I}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${b.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${l(b.title)}</h1>
        <p class="welcome-description">${l(W)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${l(b.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${e}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,p.querySelector("[data-quiz]").addEventListener("click",()=>$(b))}function $(e,t=0,n={}){let r=e.questions[t];p.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${w}</span></header>
    <main class="demo-question"><div class="demo-step">${l(e.title)} <span>问题 ${t+1} / ${e.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((t+1)/e.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(t+1).padStart(2,"0")}</div><h1>${l(r.prompt)}</h1><div class="demo-options">${r.options.map((i,c)=>`<button type="button" class="demo-option ${n[r.id]===i.id?"chosen":""}" data-option="${l(i.id)}" aria-pressed="${n[r.id]===i.id}"><span>${String.fromCharCode(65+c)}</span>${l(i.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${t===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${t===e.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${w} · 答案只在当前页面内使用</footer>`,p.querySelectorAll("[data-option]").forEach(i=>i.addEventListener("click",()=>{n[r.id]=i.dataset.option,p.querySelectorAll("[data-option]").forEach(c=>{c.classList.remove("chosen"),c.setAttribute("aria-pressed","false")}),i.classList.add("chosen"),i.setAttribute("aria-pressed","true"),p.querySelector(".demo-error").textContent=""})),p.querySelector("[data-prev]")?.addEventListener("click",()=>{t>0&&$(e,t-1,n)}),p.querySelector("[data-next]")?.addEventListener("click",()=>{if(!n[r.id]){p.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(t<e.questions.length-1){$(e,t+1,n);return}let i=x(e,n),c=k(i,e.outcomes);B(e,c,i)}),p.querySelector("[data-home]")?.addEventListener("click",S)}function V(e,t,n){return`<section class="match-details" aria-labelledby="match-title">
    <h2 id="match-title">各维度对照</h2>
    <p class="match-note">分数以 100 为满分。${n?"人物原型参考分由本站根据公开事迹设定。":"原型参考分由本站设定。"}</p>
    <table class="match-table" aria-label="作答与匹配原型的各维度分数">
      <thead><tr><th scope="col">维度</th><th scope="col">你的分数</th><th scope="col">原型分数</th><th scope="col">相似度</th></tr></thead>
      <tbody>${t.dimensions.map(({id:r,answer:i,reference:c,similarity:o})=>`<tr>
        <th scope="row">${l(e.dimensionLabels?.[r]??r)}${e.dimensionDescriptions?.[r]?`<small>${l(e.dimensionDescriptions[r])}</small>`:""}</th>
        <td>${i}</td><td>${c}</td><td>${o}%</td>
      </tr>`).join("")}</tbody>
    </table>
    <details class="match-method"><summary>相似度怎么算</summary>
      <p>维度相似度是满分减去该维度的绝对分差。整体相似度是满分减去所有维度分差的均方根，各维度等权。先计算再四舍五入，整体值以百分比显示。</p>
    </details>
  </section>`}function B(e,t,n){let r=q(t.posterTheme),i=Object.hasOwn(A,t.id)?A[t.id]:void 0,c=H(n,t.prototype),o=t.evidence;p.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${I}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${r}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${l(e.title)} · 测评结果</p>
          <h1 tabindex="-1">${l(t.label)}</h1>
          <p class="match-overview"><strong data-overall-match>${c.overall}%</strong><span>整体相似度</span></p>
        </div>
        ${i?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${l(i)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${E(t.freeSummary).map(s=>`<p>${l(s)}</p>`).join("")}</div>
          ${o?`<p class="match-evidence">${l(o.note)} <a href="${l(o.url)}" target="_blank" rel="noopener noreferrer">${l(o.label)} ↗</a></p>`:""}
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${C}
      ${V(e,c,!!o)}
      
    </main>
    <footer class="demo-footer">${w} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let a=p.querySelector("[data-result-art]"),m=O(p,e.quizId,e.title,t,a);window.scrollTo(0,0),p.querySelector(".demo-result h1")?.focus({preventScroll:!0}),p.querySelector("[data-home]")?.addEventListener("click",()=>{m(),S()})}S();})();
