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

城市名称只作为娱乐联想，不代表苏州的真实生活方式、居民性格或官方合作，也不是城市排名；这段描述只对应你的答题倾向。`,posterTheme:"city-indigo"}]},description:"找到适合你的城市节奏",edition:"免费在线版",resultArt:{city_pace_high:"./result-art/city_pace_high.webp?v=4fec20a6109151d5",city_pace_low:"./result-art/city_pace_low.webp?v=452f167eda45efc0",green_affinity_high:"./result-art/green_affinity_high.webp?v=968b9ebbbc2a1de9",green_affinity_low:"./result-art/green_affinity_low.webp?v=4b061695d1c42c00",social_radius_high:"./result-art/social_radius_high.webp?v=135323d4f726ab4e",social_radius_low:"./result-art/social_radius_low.webp?v=4121519605549333"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function j(t,a){return t<a?-1:t>a?1:0}function $(t,a){let s=new Set(t.questions.map(i=>i.id)),e=Object.keys(a).filter(i=>!s.has(i));if(e.length)throw new Error(`Unknown question id: ${e.join(", ")}`);let n=t.questions.filter(i=>!(i.id in a));if(n.length)throw new Error(`Missing answers: ${n.map(i=>i.id).join(", ")}`);let r=Object.fromEntries(t.dimensions.map(i=>[i,0])),l={...r},c={...r};for(let i of t.questions){let m=new Set(i.options.map(u=>u.id)),h=i.options.find(u=>u.id===a[i.id]);if(!h||!m.has(a[i.id]))throw new Error(`Invalid option for question ${i.id}`);for(let u of t.dimensions){let g=i.options.map(f=>f.weights[u]);r[u]+=h.weights[u],l[u]+=Math.min(...g),c[u]+=Math.max(...g)}}return Object.fromEntries(t.dimensions.map(i=>{let m=c[i]-l[i];return[i,m===0?.5:Math.min(1,Math.max(0,(r[i]-l[i])/m))]}))}function x(t,a){if(!a.length)throw new Error("At least one outcome is required");let s=Object.keys(t);return[...a].sort((o,e)=>{let n=r=>s.reduce((l,c)=>{let i=t[c]-r.prototype[c];return l+i*i},0);return n(o)-n(e)||j(o.id,e.id)})[0]}function q(t){return t.trim().split(/\r?\n\s*\n/).map(a=>a.trim()).filter(Boolean)}var M={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb"};function v(t){return M[t.split("-").pop()??""]??M.coral}async function k(t,a,s){if(s)try{await s.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let o=document.createElement("canvas");o.width=1080,o.height=1350;let e=o.getContext("2d");if(!e)throw new Error("此浏览器无法生成海报。");if(e.fillStyle="#f5f1e8",e.fillRect(0,0,o.width,o.height),e.fillStyle="#202b3b",e.font="600 34px sans-serif",e.fillText("personaverse",88,112),e.font="30px sans-serif",e.fillText(t,88,212,904),e.fillStyle=v(a.posterTheme),s){let i=Math.max(904/s.naturalWidth,525/s.naturalHeight),m=904/i,h=525/i;e.drawImage(s,(s.naturalWidth-m)/2,(s.naturalHeight-h)/2,m,h,88,260,904,525),e.fillRect(88,785,904,16)}else e.beginPath(),e.arc(540,547,237,0,Math.PI*2),e.fill(),e.strokeStyle="#586473",e.lineWidth=3,e.beginPath(),e.ellipse(540,547,309,155,-.42,0,Math.PI*2),e.stroke(),e.fillStyle="#202b3b",e.textAlign="center",e.font="600 116px serif",e.fillText(Array.from(a.label)[0],540,583);e.fillStyle="#202b3b",e.textAlign="center",e.font="600 65px sans-serif",e.fillText(a.label,540,890,904),e.textAlign="left",e.font="32px sans-serif";let n=[],r="";for(let l of q(a.freeSummary)[0])r&&e.measureText(r+l).width>895&&(n.push(r),r=""),r+=l;r&&n.push(r);for(let[l,c]of n.slice(0,5).entries()){let i=l===4&&n.length>5;e.fillText(i?c.slice(0,-1)+"…":c,88,991+l*50)}return e.font="24px sans-serif",e.fillText("仅供娱乐 · 每个人都有很多面",88,1262),new Promise((l,c)=>{o.toBlob(i=>i?l(i):c(new Error("海报导出失败。")),"image/png")})}var H=`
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
`;function R(t,a,s,o,e){let n=t.querySelector("[data-poster]"),r=t.querySelector("#poster-preview"),l=r.querySelector("#poster-title"),c=r.querySelector("[data-poster-status]"),i=r.querySelector("[data-poster-image]"),m=r.querySelector("[data-poster-actions]"),h=r.querySelector("[data-poster-download]"),u=r.querySelector("[data-poster-open]"),g=r.querySelector("[data-poster-share]"),f;return n.addEventListener("click",async()=>{if(r.hidden=!1,n.setAttribute("aria-expanded","true"),l.focus(),!f){n.disabled=!0,c.textContent="正在生成海报…";try{let y=await k(s,o,e);if(!r.isConnected)return;if(f=URL.createObjectURL(y),i.src=f,i.hidden=!1,h.href=f,h.download=`personaverse-${a}.png`,u.href=f,m.hidden=!1,c.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let S=[new File([y],h.download,{type:"image/png"})];navigator.canShare({files:S})&&(g.hidden=!1,g.addEventListener("click",async()=>{try{await navigator.share({files:S})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(c.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(y){c.textContent=f?"可下载 PNG，或长按图片保存。":y instanceof Error?y.message:"海报生成失败，请再试一次。"}finally{n.disabled=!1}}}),()=>{f&&URL.revokeObjectURL(f)}}var{quiz:b,description:I,edition:w,resultArt:C,directoryUrl:O}=_,d=(()=>{let t=document.querySelector("#app");if(!t)throw new Error("Demo root element is missing");return t})(),p=t=>t.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),A=O?`<a class="demo-directory" href="${p(O)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function L(){let t=v(b.outcomes[0].posterTheme);d.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${A}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${b.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${p(b.title)}</h1>
        <p class="welcome-description">${p(I)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${p(b.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${t}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,d.querySelector("[data-quiz]").addEventListener("click",()=>E(b))}function E(t,a=0,s={}){let o=t.questions[a];d.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${w}</span></header>
    <main class="demo-question"><div class="demo-step">${p(t.title)} <span>问题 ${a+1} / ${t.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((a+1)/t.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(a+1).padStart(2,"0")}</div><h1>${p(o.prompt)}</h1><div class="demo-options">${o.options.map((e,n)=>`<button type="button" class="demo-option ${s[o.id]===e.id?"chosen":""}" data-option="${p(e.id)}" aria-pressed="${s[o.id]===e.id}"><span>${String.fromCharCode(65+n)}</span>${p(e.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${a===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${a===t.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${w} · 答案只在当前页面内使用</footer>`,d.querySelectorAll("[data-option]").forEach(e=>e.addEventListener("click",()=>{s[o.id]=e.dataset.option,d.querySelectorAll("[data-option]").forEach(n=>{n.classList.remove("chosen"),n.setAttribute("aria-pressed","false")}),e.classList.add("chosen"),e.setAttribute("aria-pressed","true"),d.querySelector(".demo-error").textContent=""})),d.querySelector("[data-prev]")?.addEventListener("click",()=>{a>0&&E(t,a-1,s)}),d.querySelector("[data-next]")?.addEventListener("click",()=>{if(!s[o.id]){d.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(a<t.questions.length-1){E(t,a+1,s);return}let e=$(t,s),n=x(e,t.outcomes);Q(t,n,e)}),d.querySelector("[data-home]")?.addEventListener("click",L)}function Q(t,a,s){let o=v(a.posterTheme),e=Object.hasOwn(C,a.id)?C[a.id]:void 0,n=Object.entries(s).map(([c,i])=>{let m=Math.round(i*100);return`<div class="demo-dimension"><div><span>${p(t.dimensionLabels?.[c]??c)}</span><span>${m} / 100</span></div><div class="demo-track"><span style="width:${m}%"></span></div></div>`}).join("");d.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${A}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${o}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${p(t.title)} · 测评结果</p>
          <h1 tabindex="-1">${p(a.label)}</h1>
        </div>
        ${e?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${p(e)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${q(a.freeSummary).map(c=>`<p>${p(c)}</p>`).join("")}</div>
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${H}
      
      <section class="demo-snapshot"><h2>这次答案里的倾向</h2>${n}</section>
    </main>
    <footer class="demo-footer">${w} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let r=d.querySelector("[data-result-art]"),l=R(d,t.quizId,t.title,a,r);window.scrollTo(0,0),d.querySelector(".demo-result h1")?.focus({preventScroll:!0}),d.querySelector("[data-home]")?.addEventListener("click",()=>{l(),L()})}L();})();
