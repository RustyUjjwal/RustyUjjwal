// Auto-generated standalone GitHub Actions README updater (Node 20+, zero dependencies).

import _ from"node:fs";import it from"node:path";var ct={TypeScript:"#3178c6",MATLAB:"#e16737",JavaScript:"#f1e05a",CSS:"#563d7c",Java:"#b07219",Python:"#3572a5",Rust:"#dea584",Go:"#00add8",HTML:"#e34c26","C++":"#f34b7d",C:"#555555","C#":"#178600",Swift:"#f05138",Kotlin:"#a97bff",Ruby:"#701516",PHP:"#4f5d95",Shell:"#89e051",Dart:"#00b4ab",Vue:"#41b883",Svelte:"#ff3e00",SCSS:"#c6538c",Jupyter:"#da5b0b","Jupyter Notebook":"#da5b0b"};function Ae(e){let t=e.toLowerCase();return t==="github.com"||t==="githubusercontent.com"||t.endsWith(".githubusercontent.com")}async function Le(e,t){let i=[];if(e)try{let r=new URL(e);r.protocol==="https:"&&Ae(r.hostname)&&(r.searchParams.set("s","200"),i.push(r.toString()))}catch{}t&&i.push(`https://github.com/${encodeURIComponent(t)}.png?size=200`);for(let r of i)try{let a=await fetch(r,{redirect:"follow",headers:{"User-Agent":"gitdeck"},signal:AbortSignal.timeout(6e3)});if(!a.ok)continue;let o=a.url?new URL(a.url):null;if(o&&(o.protocol!=="https:"||!Ae(o.hostname)))continue;let l=(a.headers.get("content-type")||"image/jpeg").split(";")[0];if(!l.startsWith("image/")||Number(a.headers.get("content-length")||0)>2097152)continue;let f=Buffer.from(await a.arrayBuffer());if(f.length>0&&f.length<=2097152)return`data:${l};base64,${f.toString("base64")}`}catch{}return""}var te=class{constructor(t={}){this.ttlMs=t.ttlMs??5*6e4,this.maxEntries=t.maxEntries??250,this.store=new Map,this.inFlight=new Map}get(t,i=Date.now()){let r=this.store.get(t);if(r){if(r.expiresAt<=i){this.store.delete(t);return}return this.store.delete(t),this.store.set(t,r),r.value}}set(t,i,r=Date.now()){if(this.store.has(t))this.store.delete(t);else if(this.store.size>=this.maxEntries)for(this.pruneExpired(r);this.store.size>=this.maxEntries;){let a=this.store.keys().next().value;if(a===void 0)break;this.store.delete(a)}this.store.set(t,{value:i,expiresAt:r+this.ttlMs})}pruneExpired(t=Date.now()){for(let[i,r]of this.store.entries())r.expiresAt<=t&&this.store.delete(i)}async getOrFetch(t,i,r=()=>!0){let a=this.get(t);if(a!==void 0)return{value:a,cached:!0};let o=this.inFlight.get(t);if(o)return{value:await o,cached:!1};let l=i().then(f=>(r(f)&&this.set(t,f),f)).finally(()=>{this.inFlight.delete(t)});return this.inFlight.set(t,l),{value:await l,cached:!1}}clear(){this.store.clear(),this.inFlight.clear()}};var Pe=()=>Array(52).fill(0);function Te(){return{available:!1,totalContributions:0,currentStreak:0,longestStreak:0,weeklyBars:Pe()}}function Ie(e){let t=0,i=!1,r=e.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);r&&(t=parseInt(r[1].replace(/,/g,""),10)||0,i=!0);let a=new Map,o=/<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi,l;for(;(l=o.exec(e))!==null;){let m=l[1],b=l[2].trim(),w=b.match(/([\d,]+)\s+contribution/i);w?a.set(m,parseInt(w[1].replace(/,/g,""),10)||0):/no\s+contributions/i.test(b)&&a.set(m,0)}let s=[],f=!1,g=/<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi,h;for(;(h=g.exec(e))!==null;){let m=h[0],b=m.match(/data-date="(\d{4}-\d{2}-\d{2})"/),w=m.match(/data-level="(\d+)"/),S=m.match(/data-count="(\d+)"/),v=m.match(/id="([^"]+)"/);if(!b)continue;let k=b[1],M=w?parseInt(w[1],10):0,A=null;if(v&&a.has(v[1])?A=a.get(v[1])??0:S?A=parseInt(S[1],10)||0:M===0&&(A=0),A===null){f=!0;continue}s.push({date:k,count:A,level:M})}if(f||!(s.length>0||i))return Te();s.sort((m,b)=>m.date.localeCompare(b.date)),!i&&s.length>0&&(t=s.reduce((m,b)=>m+b.count,0));let $=0,x=0;for(let m of s)m.count>0?(x+=1,x>$&&($=x)):x=0;let p=0;if(s.length>0){let m=s.length-1;for(s[m].count===0&&m>0&&(m-=1);m>=0&&s[m].count>0;)p+=1,m-=1}let y=[];if(s.length>0){let m=s.slice(-364),b=Math.max(0,364-m.length),w=[...Array(b).fill(0),...m.map(S=>S.count)];for(let S=0;S<52;S++){let v=0;for(let k=0;k<7;k++)v+=w[S*7+k]||0;y.push(v)}}return{available:!0,totalContributions:t,currentStreak:p,longestStreak:$,weeklyBars:y.length===52?y:Pe()}}var gr="https://api.github.com/graphql",Re=8e3,$r=`
  query ($login: String!) {
    user(login: $login) {
      avatarUrl
      followers {
        totalCount
      }
      pullRequests(states: [OPEN, MERGED, CLOSED]) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`,xr=`
  query ($login: String!) {
    user(login: $login) {
      avatarUrl
      followers {
        totalCount
      }
      pullRequests(states: [OPEN, MERGED, CLOSED]) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            stargazerCount
            url
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }
  }
`;function pr(e){let t=0,i=0;for(let a of e)a.count>0?(i+=1,i>t&&(t=i)):i=0;let r=0;if(e.length>0){let a=e.length-1;for(e[a].count===0&&a>0&&(a-=1);a>=0&&e[a].count>0;)r+=1,a-=1}return{currentStreak:r,longestStreak:t}}async function ze(e,t,i=Re){if(!t)return null;let r=typeof i=="number"?{timeoutMs:i}:i,a=r.timeoutMs??Re,o=!!r.includePinnedRepos,l=r.userAgent||"gitdeck";try{let s=await fetch(gr,{method:"POST",headers:{Accept:"application/vnd.github+json",Authorization:`Bearer ${t}`,"Content-Type":"application/json","User-Agent":l},body:JSON.stringify({query:o?xr:$r,variables:{login:e}}),signal:AbortSignal.timeout(a)});if(!s.ok)return null;let g=(await s.json())?.data?.user;if(!g)return null;let h=g.contributionsCollection?.contributionCalendar,d=[],$=[];if(h&&Array.isArray(h.weeks))for(let k of h.weeks){let M=Array.isArray(k.contributionDays)?k.contributionDays:[],A=0;for(let L of M){let I=Number.isFinite(L.contributionCount)?Math.max(0,Math.round(L.contributionCount)):0;d.push({date:L.date||"",count:I}),A+=I}$.push(A)}let x=d.length>0;d.sort((k,M)=>k.date.localeCompare(M.date));let p=x?pr(d):{currentStreak:0,longestStreak:0},y=x?$.length>=52?$.slice($.length-52):[...Array(52-$.length).fill(0),...$]:Array(52).fill(0),m=x?typeof h?.totalContributions=="number"&&Number.isFinite(h.totalContributions)?Math.max(0,Math.round(h.totalContributions)):d.reduce((k,M)=>k+M.count,0):0,b=typeof g.pullRequests?.totalCount=="number"&&Number.isFinite(g.pullRequests.totalCount)?Math.max(0,Math.round(g.pullRequests.totalCount)):null,S=(g.pinnedItems?.nodes??[]).filter(k=>!!(k&&k.name)).map((k,M)=>{let A=k.primaryLanguage?.name||"Other";return{id:`track-pin-${M+1}`,name:k.name||"repo",description:k.description||`${A} repository by @${e}`,stars:k.stargazerCount||0,language:A,languageColor:k.primaryLanguage?.color||ct[A]||"#8b949e",url:k.url||`https://github.com/${e}/${k.name}`}}),v=typeof g.followers?.totalCount=="number"&&Number.isFinite(g.followers.totalCount)?Math.max(0,Math.round(g.followers.totalCount)):void 0;return{avatarUrl:g.avatarUrl,followers:v,contributions:{available:x,totalContributions:m,currentStreak:p.currentStreak,longestStreak:p.longestStreak,weeklyBars:y},pullRequests:b,pinnedRepos:S}}catch{return null}}var fe=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,yr=8e3,mr=Array(52).fill(0),ur=new te({ttlMs:5*6e4,maxEntries:250});function br(e){let t=(e||"").trim();return!t||/^your[_-]/i.test(t)||t==="MY_GITHUB_TOKEN"?"":t}function wr(e){if(!e||typeof e!="object")return!1;let t="name"in e?String(e.name):"";return t==="TimeoutError"||t==="AbortError"}async function Be(e){let t=e.headers?.get("x-ratelimit-remaining"),i=e.headers?.get("x-ratelimit-reset"),r=e.headers?.get("retry-after"),a="";try{let s=await e.clone().json();typeof s?.message=="string"&&(a=s.message)}catch{}let o=e.status===429||t==="0"||!!r||/rate limit/i.test(a),l;if(r){let s=parseInt(r,10);Number.isFinite(s)&&s>0&&(l=s)}else if(i){let s=parseInt(i,10);if(Number.isFinite(s)){let f=Math.ceil(s-Date.now()/1e3);f>0&&(l=f)}}return{isRateLimit:o,retryAfterSeconds:l,detailMessage:a||void 0}}function kr(e){if(e&&e>0){let t=Math.max(1,Math.ceil(e/60));return`GitHub API rate limit reached. Try again in about ${t} minute${t===1?"":"s"} or edit fields manually.`}return"GitHub API rate limit reached. Try again in a few minutes or edit fields manually."}function Cr(e,t,i,r){let a=t.filter(y=>!y.fork&&y.name.toLowerCase()!==e.toLowerCase()),o=a.length>0?a:t,l=t.reduce((y,m)=>y+(m.stargazers_count||0),0),f=[...o].sort((y,m)=>m.stargazers_count!==y.stargazers_count?m.stargazers_count-y.stargazers_count:(m.pushed_at||"").localeCompare(y.pushed_at||"")).slice(0,8).map((y,m)=>({id:`track-${m+1}`,name:y.name,description:y.description||`${y.language||"Code"} repository by @${e}`,stars:y.stargazers_count||0,language:y.language||"Other",languageColor:ct[y.language||""]||"#8b949e",url:y.html_url})),g=f;if(r&&i.length>0){let y=new Set(i.map(b=>b.name.toLowerCase())),m=[...i];for(let b of f){if(m.length>=8)break;y.has(b.name.toLowerCase())||(y.add(b.name.toLowerCase()),m.push(b))}g=m.map((b,w)=>({...b,id:`track-${w+1}`}))}let h={};for(let y of t)h[y.name.toLowerCase()]=y.stargazers_count||0;for(let y of i)h[y.name.toLowerCase()]=y.stars;let d=new Map;for(let y of o){if(!y.language)continue;let m=Math.max(1,Math.round(Math.sqrt(Math.max(1,y.size||1))));d.set(y.language,(d.get(y.language)||0)+m)}let $=[...d.entries()].sort((y,m)=>m[1]-y[1]).slice(0,5),x=$.reduce((y,[,m])=>y+m,0)||1,p=$.map(([y,m])=>({name:y,percent:Math.max(1,Math.round(m/x*100)),color:ct[y]||"#64748b"}));return{tracks:g,genres:p,totalStars:l,repoStars:h}}async function Sr(e){let t=[],i=0,r=!!(e&&e.ok);if(!e||!e.ok)return{recentCommits:t,prEventCount:i,eventsAvailable:r};try{let a=await e.json();if(Array.isArray(a))for(let o of a){let l=o.repo?.name||"",s=l.includes("/")&&l.split("/").pop()||l;if(o.type==="PushEvent"&&Array.isArray(o.payload?.commits))for(let f of o.payload.commits){let g=(f.message||"").split(`
`)[0].trim();if(!g)continue;let h=s?`${s}: ${g}`:g;if(t.includes(h)||t.push(h),t.length>=10)break}else if(o.type==="PullRequestEvent"){i+=1;let f=(o.payload?.pull_request?.title||"").trim();if(f&&t.length<10){let g=s?`${s}: pr: ${f}`:`pr: ${f}`;t.includes(g)||t.push(g)}}if(t.length>=10)break}}catch{}return{recentCommits:t,prEventCount:i,eventsAvailable:r}}async function Ee(e,t,i){let r=i.timeoutMs??yr,a=i.userAgent||"gitdeck",o=i.useGraphQL!==!1,l=!!i.includePinnedRepos,s=i.fetchAvatar!==!1,f=g=>{let h={Accept:"application/vnd.github+json","User-Agent":a};return g&&t&&(h.Authorization=`Bearer ${t}`),h};try{let g=encodeURIComponent(e),h=V=>{let ot=f(V);return Promise.all([fetch(`https://api.github.com/users/${g}`,{headers:ot,signal:AbortSignal.timeout(r)}),fetch(`https://api.github.com/users/${g}/repos?sort=updated&per_page=100&type=owner`,{headers:ot,signal:AbortSignal.timeout(r)}),fetch(`https://api.github.com/users/${g}/events/public?per_page=30`,{headers:ot,signal:AbortSignal.timeout(r)}).catch(()=>null),V&&t&&o?ze(e,t,{timeoutMs:r,includePinnedRepos:l,userAgent:a}):Promise.resolve(null)])},d=!!t,[$,x,p,y]=await h(d);if(d&&($.status===401||$.status===403)&&($.status===401||!(await Be($)).isRateLimit)&&(d=!1,[$,x,p,y]=await h(!1)),$.status===404)return{status:404,body:{error:`GitHub user "@${e}" was not found.`}};if($.status===403||$.status===429){let V=await Be($);return V.isRateLimit?{status:429,retryAfterSeconds:V.retryAfterSeconds,body:{error:kr(V.retryAfterSeconds)}}:{status:403,body:{error:"GitHub denied access to this profile (HTTP 403). Check permissions or edit fields manually."}}}if(!$.ok)return{status:502,body:{error:`Could not fetch profile from GitHub right now (HTTP ${$.status}).`}};let m=await $.json(),b=x.ok?await x.json():[],{tracks:w,genres:S,totalStars:v,repoStars:k}=Cr(m.login,b,y?.pinnedRepos??[],l),M={available:!1,totalContributions:0,currentStreak:0,longestStreak:0,weeklyBars:[...mr]},A="unavailable";if(y?.contributions.available)M=y.contributions,A="graphql";else{let V=await fetch(`https://github.com/users/${g}/contributions`,{headers:{"User-Agent":a},signal:AbortSignal.timeout(r)}).catch(()=>null);if(V&&V.ok){let ot=await V.text(),Jt=Ie(ot);Jt.available&&(M=Jt,A="html")}}let{recentCommits:L,prEventCount:I,eventsAvailable:T}=await Sr(p),B=y?.pullRequests!==null&&y?.pullRequests!==void 0,N=B||T,D=typeof y?.pullRequests=="number"?y.pullRequests:I,W=s?await Le(y?.avatarUrl||m.avatar_url||"",m.login):"",Z=new Date(m.created_at).getFullYear(),q=Number.isFinite(Z)?Math.max(1,new Date().getFullYear()-Z):1,lt=S[0]?.name||"Software",st=m.bio||`${lt} developer.${w[0]?` Working on ${w[0].name} right now.`:""}`;return{status:200,body:{username:m.login,displayName:m.name||m.login,bio:st,location:m.location||"Earth",role:m.company?m.company.replace(/^@/,""):"Developer",website:m.blog?m.blog.startsWith("http")?m.blog:`https://${m.blog}`:"",followers:typeof y?.followers=="number"?y.followers:m.followers,repoCount:m.public_repos,totalStars:v,yearsActive:q,pullRequests:D,pullRequestsAvailable:N,recentCommits:L,avatarDataUri:W,tracks:w,genres:S,contributionsAvailable:M.available,contributionsSource:A,contributions:M},meta:{repoStars:k,usedGraphQLPullRequests:B}}}catch(g){return wr(g)?{status:504,body:{error:`GitHub API request timed out after ${Math.round(r/1e3)}s. Please try again later.`}}:(console.error("GitHub sync error:",g),{status:500,body:{error:"Unexpected error while syncing GitHub profile."}})}}async function Ne(e,t,i={}){let r=(e||"").trim();if(!fe.test(r))return{status:400,body:{error:"Please enter a valid GitHub username."}};let a=br(t);if(i.bypassCache)return Ee(r,a,i);let o=`${r.toLowerCase()}:${a?"auth":"pub"}:${i.includePinnedRepos?"pin":"std"}`,{value:l,cached:s}=await ur.getOrFetch(o,()=>Ee(r,a,i),f=>f.status===200);return{...l,cached:s}}var De={mixtape:{styleKey:"themeId",darkId:"classic",lightId:"daylight-deck",darkLabel:"Classic C-90",lightLabel:"Daylight Deck",isTrueDarkLight:!0},holo:{styleKey:"holoStyleId",darkId:"prismatic-dark",lightId:"pearl-foil",darkLabel:"Prismatic Obsidian",lightLabel:"Pearl Edition",isTrueDarkLight:!0},metro:{styleKey:"metroStyleId",darkId:"night-transit",lightId:"daylight-map",darkLabel:"Night Transit",lightLabel:"Daylight Map",isTrueDarkLight:!0},solar:{styleKey:"solarStyleId",darkId:"deep-space",lightId:"observatory-chart",darkLabel:"Deep Space",lightLabel:"Celestial Atlas",isTrueDarkLight:!0},galaxy:{styleKey:"galaxyStyleId",darkId:"nebula-aurora",lightId:"celestial-ivory",darkLabel:"Nebula Aurora",lightLabel:"Celestial Ivory",isTrueDarkLight:!0},pixel:{styleKey:"pixelStyleId",darkId:"midnight-room",lightId:"sunlit-studio",darkLabel:"Midnight Room",lightLabel:"Sunlit Studio",isTrueDarkLight:!0},signal:{styleKey:"signalStyleId",darkId:"midnight-blueprint",lightId:"daylight-telemetry",darkLabel:"Midnight Blueprint",lightLabel:"Daylight Telemetry",isTrueDarkLight:!0},circuit:{styleKey:"circuitStyleId",darkId:"obsidian",lightId:"ceramic-pcb",darkLabel:"Obsidian PCB",lightLabel:"Ceramic PCB",isTrueDarkLight:!0},anime:{styleKey:"animeStyleId",darkId:"sakura-night",lightId:"manga-ink",darkLabel:"Sakura Night",lightLabel:"Manga Ink",isTrueDarkLight:!0},valorant:{styleKey:"valorantStyleId",darkId:"protocol-crimson",lightId:"radianite-light",darkLabel:"Protocol Crimson",lightLabel:"Radianite Light",isTrueDarkLight:!0},gtavi:{styleKey:"gtaViStyleId",darkId:"leonida-night",lightId:"ocean-drive-day",darkLabel:"Leonida Night",lightLabel:"Ocean Drive Day",isTrueDarkLight:!0},f1:{styleKey:"f1StyleId",darkId:"carbon-telemetry",lightId:"paddock-white",darkLabel:"Carbon Telemetry",lightLabel:"Paddock White",isTrueDarkLight:!0},classicos:{styleKey:"classicOsStyleId",darkId:"phosphor-crt",lightId:"mac-classic",darkLabel:"Phosphor CRT",lightLabel:"Macintosh Classic",isTrueDarkLight:!0},vinyl:{styleKey:"vinylStyleId",darkId:"midnight-pressing",lightId:"studio-ivory",darkLabel:"Midnight Pressing",lightLabel:"Studio Ivory",isTrueDarkLight:!0},grimoire:{styleKey:"grimoireStyleId",darkId:"obsidian-slate",lightId:"parchment-ink",darkLabel:"Obsidian Slate",lightLabel:"Parchment Ink",isTrueDarkLight:!0},broadsheet:{styleKey:"broadsheetStyleId",darkId:"noir-edition",lightId:"archival-newsprint",darkLabel:"Noir Edition",lightLabel:"Archival Newsprint",isTrueDarkLight:!0},apollo:{styleKey:"apolloStyleId",darkId:"flight-deck",lightId:"mission-manual",darkLabel:"Flight Deck",lightLabel:"Mission Manual",isTrueDarkLight:!0},chrono:{styleKey:"chronoStyleId",darkId:"slate-steel",lightId:"ivory-dial",darkLabel:"Slate Steel",lightLabel:"Ivory Dress Dial",isTrueDarkLight:!0},ukiyoe:{styleKey:"ukiyoeStyleId",darkId:"sumi-indigo",lightId:"washi-vermilion",darkLabel:"Sumi Indigo",lightLabel:"Washi Vermilion",isTrueDarkLight:!0},cad:{styleKey:"cadStyleId",darkId:"prussian-blue",lightId:"graphite-vellum",darkLabel:"Prussian Blueprint",lightLabel:"Graphite Vellum",isTrueDarkLight:!0},botanical:{styleKey:"botanicalStyleId",darkId:"night-conservatory",lightId:"archival-linen",darkLabel:"Night Conservatory",lightLabel:"Archival Linen",isTrueDarkLight:!0},cinema:{styleKey:"cinemaStyleId",darkId:"noir-silver",lightId:"daylight-contact",darkLabel:"Noir Silver",lightLabel:"Daylight Contact",isTrueDarkLight:!0},aviation:{styleKey:"aviationStyleId",darkId:"terminal-dark",lightId:"lounge-cream",darkLabel:"Terminal Dark",lightLabel:"Lounge Cream",isTrueDarkLight:!0}};function Oe(e,t){let i=De[e.templateId],r=t==="dark"?i.darkId:i.lightId;return e.templateId==="valorant"&&t==="dark"&&e.valorantStyleId==="rank-edition"?e:{...e,[i.styleKey]:r}}function Ge(e){return{pair:De[e.templateId],darkConfig:Oe(e,"dark"),lightConfig:Oe(e,"light")}}var ee={templateId:"mixtape",username:"rustyujjwal",displayName:"Ujjwal Keshri",tapeEdition:"Greatest Hits, 2026",bio:"TypeScript developer. Working on anilist-bio right now.",location:"India",role:"Student",website:"https://github.com/rustyujjwal",linkedin:"",twitter:"",email:"",followers:1,repoCount:9,totalStars:0,yearsActive:10,avatarDataUri:"",nowPlayingIndex:0,tracks:[{id:"track-1",name:"AniTube",description:"Scrobbles anime from official YouTube channels to AniList automatically",stars:0,language:"TypeScript",languageColor:"#3178c6",url:"https://github.com/rustyujjwal/AniTube"},{id:"track-2",name:"koyomi",description:"Turn your AniList watchlist into a live .ics calendar",stars:0,language:"TypeScript",languageColor:"#3178c6",url:"https://github.com/rustyujjwal/koyomi"},{id:"track-3",name:"fault-detection-strategy",description:"Signal analysis and automated fault detection modeling",stars:0,language:"MATLAB",languageColor:"#e16737",url:"https://github.com/rustyujjwal/fault-detection-strategy"},{id:"track-4",name:"anilist-bio",description:"Auto-update your AniList bio with GitHub Actions & live stats",stars:0,language:"TypeScript",languageColor:"#3178c6",url:"https://github.com/rustyujjwal/anilist-bio"},{id:"track-5",name:"AniManga-Exporter-and-Scraper",description:"Export, analyze and back up your public MyAnimeList & AniList library",stars:0,language:"Python",languageColor:"#3572a5",url:"https://github.com/rustyujjwal/AniManga-Exporter-and-Scraper"},{id:"track-6",name:"Cyber-attack-and-physical-fault-differentiation",description:"Physics-Based Intrusion Detection System (IDS) for cyber-physical grids",stars:0,language:"MATLAB",languageColor:"#e16737",url:"https://github.com/rustyujjwal/Cyber-attack-and-physical-fault-differentiation"},{id:"track-7",name:"My-CV",description:"Minimalist typographic curriculum vitae template",stars:0,language:"CSS",languageColor:"#563d7c",url:"https://github.com/rustyujjwal/My-CV"},{id:"track-8",name:"Automated-Solar-Tracking-System",description:"Dual-axis solar tracking controller simulation and firmware",stars:0,language:"JavaScript",languageColor:"#f1e05a",url:"https://github.com/rustyujjwal/Automated-Solar-Tracking-System"}],genres:[{name:"TypeScript",percent:50,color:"#3178c6"},{name:"MATLAB",percent:18,color:"#e16737"},{name:"Python",percent:16,color:"#3572a5"},{name:"CSS",percent:6,color:"#563d7c"},{name:"JavaScript",percent:5,color:"#f1e05a"}],currentStreak:0,longestStreak:4,totalContributions:121,pullRequests:14,recentCommits:["AniTube: feat(player): add sponsorblock skip hooks","koyomi: fix(ics): handle timezone DST transitions","anilist-bio: chore(ci): update workflow schedule","AniTube: refactor(sync): batch channel playlist calls","koyomi: feat(calendar): include episode air countdown","fault-detection-strategy: docs: add matlab benchmark plots","anilist-bio: feat(themes): add compact card variant","My-CV: style(print): refine typographic margins"],weeklyBars:[1,0,1,0,1,1,0,1,1,0,1,2,1,0,1,1,0,1,2,1,1,0,1,1,2,1,0,2,1,1,2,1,1,2,1,2,1,2,3,2,1,2,3,2,3,2,4,2,8,12,6,15],themeId:"classic",circuitStyleId:"cyberpunk",animeStyleId:"sakura-night",valorantStyleId:"protocol-crimson",valorantRankId:"auto",valorantFontDataUri:"",valorantFontName:"",valorantFontScope:"display",customFonts:{},accentOverrides:{},adaptiveColorScheme:!1,adaptiveColorStrategy:"github-toggle",gtaViStyleId:"vice-sunset",f1StyleId:"carbon-telemetry",classicOsStyleId:"mac-classic",vinylStyleId:"warm-walnut",grimoireStyleId:"obsidian-slate",broadsheetStyleId:"archival-newsprint",apolloStyleId:"flight-deck",holoStyleId:"prismatic-dark",metroStyleId:"night-transit",solarStyleId:"deep-space",galaxyStyleId:"nebula-aurora",pixelStyleId:"midnight-room",signalStyleId:"midnight-blueprint",chronoStyleId:"slate-steel",ukiyoeStyleId:"washi-vermilion",cadStyleId:"prussian-blue",botanicalStyleId:"archival-linen",cinemaStyleId:"noir-silver",aviationStyleId:"terminal-dark",hiddenCards:{},cardOrder:{},workflow:{enabled:!0,schedule:"daily",syncStats:!0,syncTracks:!0,syncLanguages:!0,syncCommits:!0,useGraphQL:!0,usePinnedRepos:!0,syncAvatar:!0,rotateThemes:!1,rotationPool:["mixtape","valorant","circuit"],branch:"main",commitMessage:"chore(readme): refresh live GitHub stats & SVGs",showLastUpdated:!1},animateReels:!0,animateSpine:!0,showSpine:!0};var ut=new Set(["mixtape","holo","metro","solar","galaxy","pixel","signal","circuit","anime","valorant","gtavi","f1","classicos","vinyl","grimoire","broadsheet","apollo","chrono","ukiyoe","cad","botanical","cinema","aviation"]),vr=/^data:(?:font\/[a-z0-9.+-]+|application\/(?:x-font-[a-z0-9.+-]+|font-[a-z0-9.+-]+|octet-stream));base64,[A-Za-z0-9+/=]+$/i,Mr=/^#[0-9a-f]{6}$/i;function Ar(e){return typeof e=="string"&&ut.has(e)?e:"mixtape"}function Fe(e){return e==="all"||e==="full"?e:"display"}function He(e){return typeof e=="string"?e.replace(/[\r\n<>"]/g,"").trim().slice(0,80):""}function Ue(e){if(typeof e!="string")return"";let t=e.trim();return vr.test(t)?t:""}function Lr(e){let t={};if(e.customFonts&&typeof e.customFonts=="object"&&!Array.isArray(e.customFonts))for(let[r,a]of Object.entries(e.customFonts)){if(r!=="global"&&!ut.has(r)||!a||typeof a!="object")continue;let o=Ue(a.dataUri);o&&(t[r]={dataUri:o,name:He(a.name)||"Custom Font",scope:Fe(a.scope),skipLinkButtons:!!a.skipLinkButtons})}let i=Ue(e.valorantFontDataUri);return i&&!t.valorant&&(t.valorant={dataUri:i,name:He(e.valorantFontName)||"Custom Valorant Font",scope:Fe(e.valorantFontScope)}),t}function Tr(e){let t={};if(e.accentOverrides&&typeof e.accentOverrides=="object"&&!Array.isArray(e.accentOverrides))for(let[i,r]of Object.entries(e.accentOverrides)){if(i!=="global"&&!ut.has(i)||typeof r!="string")continue;let a=r.trim().toLowerCase();Mr.test(a)&&(t[i]=a)}return t}function U(e,t,i){return typeof e=="string"&&t.includes(e)?e:i}function ie(e){let t=Lr(e),i=Tr(e),r=t.valorant,a=ee,o=e.workflow;return{...a,...e,templateId:Ar(e.templateId),adaptiveColorScheme:!!e.adaptiveColorScheme,adaptiveColorStrategy:U(e.adaptiveColorStrategy,["github-toggle","os-picture"],"github-toggle"),accentOverrides:i,linkedin:typeof e.linkedin=="string"?e.linkedin:"",twitter:typeof e.twitter=="string"?e.twitter:"",email:typeof e.email=="string"?e.email:"",hiddenCards:e.hiddenCards&&typeof e.hiddenCards=="object"&&!Array.isArray(e.hiddenCards)?Object.fromEntries(Object.entries(e.hiddenCards).filter(([,l])=>l===!0)):{},cardOrder:e.cardOrder&&typeof e.cardOrder=="object"&&!Array.isArray(e.cardOrder)?Object.fromEntries(Object.entries(e.cardOrder).filter(([l,s])=>ut.has(l)&&Array.isArray(s)).map(([l,s])=>[l,s.filter(f=>typeof f=="string")])):{},lastUpdatedAt:typeof e.lastUpdatedAt=="string"&&e.lastUpdatedAt.trim()?e.lastUpdatedAt.trim():void 0,workflow:{enabled:typeof o?.enabled=="boolean"?o.enabled:a.workflow.enabled,schedule:U(o?.schedule,["6h","12h","daily","weekly"],a.workflow.schedule),syncStats:typeof o?.syncStats=="boolean"?o.syncStats:a.workflow.syncStats,syncTracks:typeof o?.syncTracks=="boolean"?o.syncTracks:a.workflow.syncTracks,syncLanguages:typeof o?.syncLanguages=="boolean"?o.syncLanguages:a.workflow.syncLanguages,syncCommits:typeof o?.syncCommits=="boolean"?o.syncCommits:a.workflow.syncCommits,useGraphQL:typeof o?.useGraphQL=="boolean"?o.useGraphQL:a.workflow.useGraphQL,usePinnedRepos:typeof o?.usePinnedRepos=="boolean"?o.usePinnedRepos:a.workflow.usePinnedRepos,syncAvatar:typeof o?.syncAvatar=="boolean"?o.syncAvatar:a.workflow.syncAvatar,rotateThemes:typeof o?.rotateThemes=="boolean"?o.rotateThemes:a.workflow.rotateThemes,rotationPool:Array.isArray(o?.rotationPool)?Array.from(new Set(o.rotationPool.filter(l=>typeof l=="string"&&ut.has(l)))):a.workflow.rotationPool,branch:typeof o?.branch=="string"&&o.branch.trim()?o.branch.trim().replace(/[^a-zA-Z0-9._/-]/g,"")||"main":a.workflow.branch,commitMessage:typeof o?.commitMessage=="string"&&o.commitMessage.trim()?o.commitMessage.replace(/[\r\n]+/g," ").trim().slice(0,120):a.workflow.commitMessage,showLastUpdated:typeof o?.showLastUpdated=="boolean"?o.showLastUpdated:a.workflow.showLastUpdated},tracks:Array.isArray(e.tracks)&&e.tracks.length>0?e.tracks:a.tracks,genres:Array.isArray(e.genres)&&e.genres.length>0?e.genres:a.genres,weeklyBars:Array.isArray(e.weeklyBars)&&e.weeklyBars.length===52?e.weeklyBars:a.weeklyBars,recentCommits:Array.isArray(e.recentCommits)&&e.recentCommits.length>0?e.recentCommits:a.recentCommits,pullRequests:typeof e.pullRequests=="number"?e.pullRequests:a.pullRequests,themeId:U(e.themeId,["classic","chrome","crimson","studio-mono","daylight-deck"],a.themeId),circuitStyleId:U(e.circuitStyleId,["obsidian","cyberpunk","ceramic-pcb"],a.circuitStyleId),animeStyleId:U(e.animeStyleId,["sakura-night","manga-ink"],a.animeStyleId),valorantStyleId:U(e.valorantStyleId,["protocol-crimson","radianite-light","rank-edition"],a.valorantStyleId),valorantRankId:U(e.valorantRankId,["auto","iron","bronze","silver","gold","platinum","diamond","ascendant","immortal","radiant"],a.valorantRankId),valorantFontDataUri:r?.dataUri??"",valorantFontName:r?.name??"",valorantFontScope:r?.scope??"display",customFonts:t,gtaViStyleId:U(e.gtaViStyleId,["vice-sunset","leonida-night","ocean-drive-day"],a.gtaViStyleId),f1StyleId:U(e.f1StyleId,["carbon-telemetry","heritage-racing","paddock-white"],a.f1StyleId),classicOsStyleId:U(e.classicOsStyleId,["mac-classic","phosphor-crt"],a.classicOsStyleId),vinylStyleId:U(e.vinylStyleId,["warm-walnut","midnight-pressing","studio-ivory"],a.vinylStyleId),grimoireStyleId:U(e.grimoireStyleId,["obsidian-slate","parchment-ink"],a.grimoireStyleId),broadsheetStyleId:U(e.broadsheetStyleId,["archival-newsprint","noir-edition"],a.broadsheetStyleId),apolloStyleId:U(e.apolloStyleId,["flight-deck","blueprint","mission-manual"],a.apolloStyleId),holoStyleId:U(e.holoStyleId,["prismatic-dark","pearl-foil"],a.holoStyleId),metroStyleId:U(e.metroStyleId,["night-transit","daylight-map"],a.metroStyleId),solarStyleId:U(e.solarStyleId,["deep-space","observatory-chart"],a.solarStyleId),galaxyStyleId:U(e.galaxyStyleId,["nebula-aurora","solar-dust","celestial-ivory"],a.galaxyStyleId),pixelStyleId:U(e.pixelStyleId,["midnight-room","amber-crt","sunlit-studio"],a.pixelStyleId),signalStyleId:U(e.signalStyleId,["midnight-blueprint","radar-emerald","daylight-telemetry"],a.signalStyleId),chronoStyleId:U(e.chronoStyleId,["slate-steel","ivory-dial"],a.chronoStyleId),ukiyoeStyleId:U(e.ukiyoeStyleId,["washi-vermilion","sumi-indigo"],a.ukiyoeStyleId),cadStyleId:U(e.cadStyleId,["prussian-blue","graphite-vellum"],a.cadStyleId),botanicalStyleId:U(e.botanicalStyleId,["archival-linen","night-conservatory"],a.botanicalStyleId),cinemaStyleId:U(e.cinemaStyleId,["noir-silver","warm-kodak","daylight-contact"],a.cinemaStyleId),aviationStyleId:U(e.aviationStyleId,["terminal-dark","lounge-cream"],a.aviationStyleId)}}function ft(e,t){return e.templateId==="mixtape"&&t==="spine.svg"&&!e.showSpine?!1:!e.hiddenCards?.[t]}function he(e,t){let i=e.cardOrder?.[e.templateId];if(!Array.isArray(i)||i.length===0)return t;let r=new Set(t),a=new Set,o=[];for(let l of i)r.has(l)&&!a.has(l)&&(o.push(l),a.add(l));for(let l of t)a.has(l)||o.push(l);return o}function ge(e){let t=e.lastUpdatedAt?new Date(e.lastUpdatedAt):new Date,i=Number.isNaN(t.getTime())?new Date:t,r=i.toISOString().slice(0,10),a=i.toISOString().slice(11,16);return`${r} ${a} UTC`}var $e=/^(?:javascript|vbscript|data|file):/i,Ze=/^[a-z][a-z0-9+.-]*:/i;function de(e){let t=e.trim().replace(/\s+/g,"");if(!t||$e.test(t))return null;let i=Ze.test(t)?t:`https://${t}`;if(!/^https?:\/\//i.test(i))return null;try{let r=new URL(i);return r.protocol!=="https:"&&r.protocol!=="http:"?null:r.href}catch{return null}}function We(e,t){let i=e.trim().replace(/\s+/g,"");if(!i||$e.test(i))return null;if(Ze.test(i))return de(i);let r=i.replace(/^@/,"").replace(/^\/+/,"");return r?de(t(r)):null}function Ir(e){let t=e.trim().replace(/\s+/g,"");if(!t||$e.test(t))return null;let i=t.replace(/^mailto:/i,"");return!i||!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(i)?null:`mailto:${i}`}function bt(e){let i=[{kind:"github",filename:"link-github.svg",label:"GitHub",href:`https://github.com/${e.username.trim().replace(/[^a-zA-Z0-9-]/g,"")||"username"}`}],r=de(e.website||"");r&&i.push({kind:"website",filename:"link-website.svg",label:"Website",href:r});let a=We(e.linkedin||"",s=>`https://linkedin.com/in/${s.replace(/^in\//i,"")}`);a&&i.push({kind:"linkedin",filename:"link-linkedin.svg",label:"LinkedIn",href:a});let o=We(e.twitter||"",s=>`https://x.com/${s}`);o&&i.push({kind:"twitter",filename:"link-twitter.svg",label:"X / Twitter",href:o});let l=Ir(e.email||"");return l&&i.push({kind:"email",filename:"link-email.svg",label:"Email",href:l}),i}function G(e){let[t,i,r,a]=e.tabs;return{id:e.id,label:e.label,setupTitle:e.setupTitle??e.label.toUpperCase(),folder:e.folder??e.id,activeButtonClass:e.activeButtonClass,ui:{tabs:[{id:"profile",label:t},{id:"tracks",label:i},{id:"genres",label:r},{id:"activity",label:a},{id:"style",label:"Style"}],showTapeEdition:!1,showYearsActive:!0,showLocationRole:!0,showAvatar:!0,showWeeklyCurve:!0,showNowSpinning:!1,...e.ui},svgMeta:e.svgMeta,heroCaption:typeof e.heroCaption=="string"?()=>e.heroCaption:e.heroCaption,footerCaption:typeof e.footerCaption=="string"?()=>e.footerCaption:e.footerCaption}}var je={holo:G({id:"holo",label:"Holo Card",activeButtonClass:"bg-fuchsia-500 text-white shadow-xs",tabs:["Collector","Cards","Powers","Season"],ui:{bioLabel:"Collector Bio",avatarLabel:"Collector Card Artwork",avatarHelp:"Embedded directly as base64 inside your holographic trading card and collector bio SVGs.",tracksHint:"Top 4 repositories appear in the Card 01\u201304 holographic grid.",addTrackLabel:"Add Card",trackPrefix:"CARD ",addGenreLabel:"Add Power",streakLabel:"Current Streak",longestLabel:"Best Streak",totalLabel:"Contributions",curveLabel:"52-Week Season Curve",motionLabel:"Animate card tilt, foil shimmer & peak glow"},svgMeta:{"holo-hero.svg":{title:"Holographic Trading Card",subtitle:"Prismatic foil card with subtle to-and-fro tilt, owner artwork, PWR moves, and 2x2 collector stats"},"holo-profile.svg":{title:"Collector Card Bio",subtitle:"Display name, bio, inline stats strip, and framed square holographic avatar"},"holo-cards.svg":{title:"Repository Cards 01\u201304",subtitle:"2x2 grid of holographic-bordered repository cards with descriptions and languages"},"holo-powers.svg":{title:"Powers \u2014 Language Bars",subtitle:"Vibrant holographic gradient language bars with tabular percentages"},"holo-season.svg":{title:"Season \u2014 26 Weeks Heatmap",subtitle:"Glowing 26x7 holographic contribution matrix with streak and annual readouts"}},footerCaption:"Holo Card \xB7 collector's edition"}),metro:G({id:"metro",label:"Metro",setupTitle:"COMMIT METRO",activeButtonClass:"bg-blue-500 text-white shadow-xs",tabs:["Interchange","Stations","Lines","Timetable"],ui:{bioLabel:"Interchange Bio",avatarLabel:"Interchange Hub Avatar",avatarHelp:"Embedded directly as base64 inside your central metro hub and interchange card SVGs.",showYearsActive:!1,tracksHint:"Top 8 appear as stops on the Metro Map; top 4 appear in Station 01\u201304.",addTrackLabel:"Add Station",trackPrefix:"STATION ",addGenreLabel:"Add Line",streakLabel:"Running Now",longestLabel:"Longest Service",totalLabel:"Trips / Year",curveLabel:"52-Week Timetable Curve",motionLabel:"Animate moving metro trains & timetable pulses"},svgMeta:{"metro-hero.svg":{title:"Commit Metro Transit Map",subtitle:"Subway network radiating from your central avatar hub with live animated trains and project stations"},"metro-interchange.svg":{title:"Interchange Bio Card",subtitle:"Transit-striped profile header with bio, stats, and blue-ringed circular avatar"},"metro-stations.svg":{title:"Stations 01\u201304 Grid",subtitle:"2x2 transit station cards color-coded by each repository language line"},"metro-lines.svg":{title:"Lines \u2014 Language Network",subtitle:"Color-coded subway line bars with line codes and percentage shares"},"metro-timetable.svg":{title:"Timetable \u2014 26 Weeks",subtitle:"26x7 transit-blue activity heatmap with Running Now, Longest Service, and Trips This Year"}},heroCaption:"Every line is a language I write; every stop is one of my projects."}),solar:G({id:"solar",label:"Solar System",activeButtonClass:"bg-amber-400 text-slate-950 shadow-xs",tabs:["The Sun","Moons","Planets","Orbit Log"],ui:{bioLabel:"Solar Bio",avatarLabel:"Sun Center Avatar",avatarHelp:"Embedded directly as base64 inside your central sun avatar and profile card SVGs.",showYearsActive:!1,tracksHint:"Top 5 orbit as moons in the Solar System; top 4 appear in Moon 01\u201304.",addTrackLabel:"Add Moon",trackPrefix:"MOON ",addGenreLabel:"Add Planet",streakLabel:"Days in Orbit",longestLabel:"Longest Orbit",totalLabel:"Revolutions",curveLabel:"52-Week Orbit Curve",motionLabel:"Animate orbiting planets, moons & twinkling stars"},svgMeta:{"solar-hero.svg":{title:"Solar System Orrery",subtitle:"Glowing sun avatar surrounded by orbiting language planets, project moons, and twinkling stars"},"solar-sun.svg":{title:"The Sun \u2014 Profile Card",subtitle:"Deep-space bio header with stats strip and golden corona-ringed circular avatar"},"solar-moons.svg":{title:"Moons 01\u201304 Grid",subtitle:"2x2 cosmic grid of featured repository moons with descriptions, stars, and language dots"},"solar-planets.svg":{title:"Planets \u2014 Language Mix",subtitle:"Glowing planetary dot markers and gradient orbit bars showing top language shares"},"solar-orbit-log.svg":{title:"Orbit Log \u2014 26 Weeks",subtitle:"Cosmic blue-to-gold 26x7 contribution calendar with Days in Orbit, Longest Orbit, and Revolutions"}},heroCaption:"I am the sun; my languages are the planets and my projects their moons.",footerCaption:"Solar System \xB7 planets are languages, moons are repos"}),galaxy:G({id:"galaxy",label:"Repo Galaxy",activeButtonClass:"bg-indigo-500 text-white shadow-xs",tabs:["Galaxy","Stars","Arms","Stats"],ui:{bioLabel:"Subtitle / Tagline",avatarLabel:"Avatar",avatarHelp:"",showYearsActive:!1,showLocationRole:!1,showAvatar:!1,showWeeklyCurve:!1,tracksHint:"Top 8 plot as stars in the galaxy; top 4 appear in Brightest Stars.",addTrackLabel:"Add Star",trackPrefix:"STAR ",addGenreLabel:"Add Arm",streakLabel:"Current Streak",longestLabel:"Longest Streak",totalLabel:"Yearly Contribs",curveLabel:"52-Week Activity Curve",motionLabel:"Animate spiral galaxy rotation & star twinkle"},svgMeta:{"galaxy-hero.svg":{title:"Repo Galaxy Map",subtitle:"Animated spiral galaxy with language arms and repository stars sized by star count"},"galaxy-projects.svg":{title:"Brightest Stars \u2014 Projects List",subtitle:"2x2 aurora-lit terminal cards with language donut gauges, topic tags, and star counts"},"galaxy-elements.svg":{title:"Elements \u2014 Language Stack",subtitle:"Repository-weighted technology breakdown inside a glowing cosmic frame"},"galaxy-transmission.svg":{title:"Transmission \u2014 Signal Pill",subtitle:"Centered luminous GitHub contact badge inside an aurora nebula card"}},footerCaption:e=>`${e.displayName} \xB7 Repo galaxy`}),signal:G({id:"signal",label:"Living Signal",activeButtonClass:"bg-blue-400 text-slate-950 shadow-xs",tabs:["Identity","Projects","Spectrum","Energy"],ui:{bioLabel:"Identity Bio",avatarLabel:"Halftone Portrait Avatar",avatarHelp:"Embedded directly as base64 and rendered through a halftone dot-matrix blueprint screen in your Living Identity hero SVG.",showYearsActive:!1,tracksHint:"Top 4 appear in Constellation, Launch Sequence, and Shipped Signals.",addTrackLabel:"Add Node",trackPrefix:"NODE ",addGenreLabel:"Add Tool",streakLabel:"Current Streak",longestLabel:"Longest Streak",totalLabel:"Contributions",curveLabel:"52-Week Contribution Energy",motionLabel:"Animate blueprint scanner, rings & star energy"},svgMeta:{"signal-hero.svg":{title:"Living Identity Hero Blueprint",subtitle:"Midnight blueprint grid with halftone dot-matrix portrait, bio, focus chips, rotating radar rings, scanner beam, and 4 KPIs"},"signal-focus.svg":{title:"Current Focus (01\u201303)",subtitle:"Numbered focus queue highlighting your top three languages and active direction"},"signal-spectrum.svg":{title:"Technology Spectrum",subtitle:"4-column tool stack with crisp language badges, public code percentages, and hairline bars"},"signal-constellation.svg":{title:"Project Constellation",subtitle:"Orbital repository nodes connected by dotted telemetry curves with rotating rings"},"signal-sequence.svg":{title:"Project Launch Sequence",subtitle:"Alternating above/below launch timeline with an animated traveling signal pulse"},"signal-projects.svg":{title:"Shipped Signals \u2014 Featured Repos",subtitle:"4-column blueprint repository dossier with descriptions, language badges, and star telemetry"},"signal-momentum.svg":{title:"Profile Signal \u2014 Momentum",subtitle:"4-column telemetry readout with pulsing radar nodes and dotted rails"},"signal-energy.svg":{title:"Contribution Energy Matrix",subtitle:"52x7 circular star-dot calendar scaled by daily radius and luminous signal intensity"},"signal-channel.svg":{title:"Open Channel Contact Card",subtitle:"Direct channel telemetry paired with an animated live radar scanner & signal beacon"}},footerCaption:e=>`${e.displayName} \xB7 Living Identity`}),circuit:G({id:"circuit",label:"Cyber Circuit",activeButtonClass:"bg-[#42e8e0] text-slate-950 shadow-xs",tabs:["Core","Modules","Signal Bus","Clock"],ui:{bioLabel:"System Bio",avatarLabel:"Silicon Die Avatar",avatarHelp:"Embedded directly as base64 inside your chamfered Processor Core silicon die SVG.",showYearsActive:!1,tracksHint:"Top 6 wire directly to the hero circuit endpoints; top 4 mount as IC chips below.",addTrackLabel:"Add Module",trackPrefix:"MOD-",addGenreLabel:"Add Bus",streakLabel:"Current Streak",longestLabel:"Peak Streak",totalLabel:"Annual Cycles",curveLabel:"52-Week Clock Signal",motionLabel:"Animate PCB traces, laptop code & signal pulses"},svgMeta:{"circuit-hero.svg":{title:"Cyber Circuit Isometric Hero",subtitle:"Symmetrical notched HUD visor framing the animated isometric circuit board, laptop, and 6 wired repo endpoints"},"circuit-core.svg":{title:"Processor Core (// PROCESSOR CORE)",subtitle:"Microchip identity package with IC pins, bio, 4-cell hardware registers, and chamfered silicon die avatar"},"circuit-modules.svg":{title:"Mounted Modules (MOD-01\u201304)",subtitle:"2x2 surface-mount repository chips wired to a central data bus with animated signal packet"},"circuit-bus.svg":{title:"Signal Bus \u2014 Languages",subtitle:"PCB trace bars terminating in circular solder via pads with percentage readouts"},"circuit-pulse.svg":{title:"Clock Signal \u2014 26 Weeks",subtitle:"26x7 via matrix paired with Current Streak, Peak Streak, and Annual Cycles counters"}},heroCaption:"Animated isometric PCB traces route signal to the core workstation \u2014 modules are repositories, channels are languages.",footerCaption:"Cyber Circuit \xB7 animated PCB developer profile"})};var Ye={broadsheet:G({id:"broadsheet",label:"Broadsheet",setupTitle:"SWISS BROADSHEET",activeButtonClass:"bg-stone-300 text-stone-950 shadow-xs",tabs:["Masthead","Dispatches","Index","Almanac"],ui:{bioLabel:"Editorial Lead / Deck",avatarLabel:"Front-Page Author Portrait",avatarHelp:"Embedded directly as base64 inside your newspaper front-page and byline cards.",tracksHint:"Top 4 repositories headline as Front-Page Dispatches (No. 01\u201304).",addTrackLabel:"Add Dispatch",trackPrefix:"NO. ",addGenreLabel:"Add Column",streakLabel:"Print Run",longestLabel:"Longest Run",totalLabel:"Editions / Yr",curveLabel:"52-Week Publication Almanac",motionLabel:"Animate edition ticker pulse & press indicator"},svgMeta:{"broadsheet-hero.svg":{title:"Front-Page Masthead Hero",subtitle:"Editorial newspaper front page with bold masthead, dateline rules, author portrait box, vermilion press seal, and lead stats"},"broadsheet-byline.svg":{title:"Editorial Byline \u2014 Profile",subtitle:"Column-ruled author profile with crisp portrait, editorial deck, and 4 tabulated print figures"},"broadsheet-dispatches.svg":{title:"Featured Dispatches (No. 01\u201304)",subtitle:"2x2 Swiss hairline-ruled news columns covering top repositories with language tags and star citations"},"broadsheet-index.svg":{title:"Language Index \u2014 Print Chart",subtitle:"Clean newspaper bar chart with tabular percentages and Swiss typographic alignment"},"broadsheet-almanac.svg":{title:"Publication Almanac \u2014 26 Weeks",subtitle:"26x7 ink-density print matrix paired with Print Run, Longest Run, and Annual Editions counters"}},heroCaption:"Set in crisp column rules \u2014 repositories are front-page dispatches, languages form the index, and commits mark every edition.",footerCaption:"Swiss Broadsheet \xB7 editorial print developer profile"}),apollo:G({id:"apollo",label:"Apollo Flight",setupTitle:"APOLLO MISSION CONTROL",activeButtonClass:"bg-sky-600 text-white shadow-xs",tabs:["Commander","Missions","Subsystems","Telemetry"],ui:{bioLabel:"Flight Directive / Bio",avatarLabel:"Flight Crew Portrait",avatarHelp:"Embedded directly as base64 inside your Mission Control banner and Crew Dossier.",tracksHint:"Top 4 repositories deploy as Apollo Mission Patches (STS-01\u201304).",addTrackLabel:"Add Mission",trackPrefix:"STS-",addGenreLabel:"Add Subsystem",streakLabel:"MET Streak",longestLabel:"Max Orbit",totalLabel:"Telemetry Pts",curveLabel:"52-Week Launch Window Log",motionLabel:"Animate orbital spacecraft trajectory, radar sweep & GO beacon"},svgMeta:{"apollo-hero.svg":{title:"Mission Control Flight Deck Hero",subtitle:"Vintage aerospace console with animated Earth-to-Moon trajectory plot, crew portrait, GO/NO-GO status, and flight metrics"},"apollo-crew.svg":{title:"Flight Crew Manifest \u2014 Profile",subtitle:"Aerospace personnel card with portrait frame, mission directive bio, and 4 flight-ready counters"},"apollo-missions.svg":{title:"Mission Patches (STS-01\u201304)",subtitle:"2x2 orbital mission grid featuring bespoke vector mission emblems, descriptions, and star counts"},"apollo-subsystems.svg":{title:"Subsystem Allocation \u2014 Languages",subtitle:"Flight-computer bus gauges displaying language shares with crisp instrumentation ticks"},"apollo-telemetry.svg":{title:"Launch Telemetry \u2014 26 Weeks",subtitle:"26x7 orbital telemetry heatmap paired with MET Streak, Max Orbit, and Annual Telemetry counters"}},heroCaption:"All stations report GO \u2014 repositories are flight missions, languages power onboard subsystems, and commits log mission elapsed time.",footerCaption:"Apollo Mission Control \xB7 aerospace telemetry developer profile"}),chrono:G({id:"chrono",label:"Swiss Chronograph",activeButtonClass:"bg-amber-600 text-white shadow-xs",tabs:["Caliber","Works","Gears","Chrono"],ui:{bioLabel:"Horologist Note",avatarLabel:"Caliber Portrait",avatarHelp:"Embedded as base64 inside your watch dial and caliber specification sheet.",tracksHint:"Top 4 repositories render as machined mechanical complication plates.",addTrackLabel:"Add Work",trackPrefix:"CAL-",addGenreLabel:"Add Gear",streakLabel:"Power Reserve",longestLabel:"Max Cadence",totalLabel:"Beats / Year",curveLabel:"52-Week Escapement Rhythm",motionLabel:"Animate sweeping chronograph second hand"},svgMeta:{"chrono-hero.svg":{title:"Swiss Chronograph \u2014 Dial Hero",subtitle:"Machined mechanical watch dial with animated sweeping hand, sub-dial counters, and date aperture"},"chrono-caliber.svg":{title:"Caliber Specification \u2014 Profile",subtitle:"Precision watchmaker bio card with portrait aperture and four horological metric jewels"},"chrono-complications.svg":{title:"Complications \u2014 Featured Works",subtitle:"2x2 machined watch-case repository plates with horology emblems and star ratings"},"chrono-gears.svg":{title:"Gear Train \u2014 Languages",subtitle:"Calibrated torque gauges showing top language shares across your codebase"},"chrono-chronograph.svg":{title:"Chronograph Log \u2014 26 Weeks",subtitle:"26x7 mechanical cadence grid paired with power-reserve streak readouts"}},heroCaption:"Swiss-precision engineering \u2014 repositories are mechanical complications, languages drive the gear train, and commits keep time.",footerCaption:"Swiss Chronograph \xB7 horology developer edition"}),ukiyoe:G({id:"ukiyoe",label:"Zen Ukiyo-e",activeButtonClass:"bg-rose-700 text-white shadow-xs",tabs:["Scroll","Plates","Pigments","Seasons"],ui:{bioLabel:"Monograph Bio",avatarLabel:"Portrait Medallion",avatarHelp:"Embedded as base64 inside your woodblock scroll and monograph header.",tracksHint:"Top 4 repositories appear as numbered woodblock exhibition plates.",addTrackLabel:"Add Plate",trackPrefix:"PLATE ",addGenreLabel:"Add Pigment",streakLabel:"Current Flow",longestLabel:"Longest Flow",totalLabel:"Strokes / Year",curveLabel:"52-Week Ink Rhythm",motionLabel:"Animate drifting mountain mist"},svgMeta:{"ukiyoe-hero.svg":{title:"Zen Ukiyo-e \u2014 Woodblock Hero",subtitle:"Archival Japanese woodblock horizon with drifting mist, vermilion hanko seal, and calm typography"},"ukiyoe-scroll.svg":{title:"Monograph Scroll \u2014 Profile",subtitle:"Editorial biography card with portrait medallion, seal mark, and four metrics"},"ukiyoe-plates.svg":{title:"Exhibition Plates (01\u201304)",subtitle:"2x2 woodblock repository plates with bespoke wave, fan, pine, and lantern seals"},"ukiyoe-pigments.svg":{title:"Pigment Palette \u2014 Languages",subtitle:"Mineral pigment bars displaying language composition and shares"},"ukiyoe-seasons.svg":{title:"Four Seasons \u2014 26 Weeks",subtitle:"26x7 ink-wash cadence blocks with flow streak and annual stroke readouts"}},heroCaption:"Crafted in quiet balance \u2014 each repository is an exhibition plate, each language a mineral pigment.",footerCaption:"Zen Ukiyo-e \xB7 archival woodblock developer monograph"}),cad:G({id:"cad",label:"Architectural CAD",activeButtonClass:"bg-sky-700 text-white shadow-xs",tabs:["Title Block","Modules","Materials","Schedule"],ui:{bioLabel:"Design Brief",avatarLabel:"Architect Elevation Portrait",avatarHelp:"Embedded as base64 inside your drafting sheet and specification block.",tracksHint:"Top 4 repositories render as dimensioned CAD structural module callouts.",addTrackLabel:"Add Module",trackPrefix:"DWG-",addGenreLabel:"Add Material",streakLabel:"Build Streak",longestLabel:"Peak Sprint",totalLabel:"Revisions / Year",curveLabel:"52-Week Revision Cadence",motionLabel:"Animate drafting scanline"},svgMeta:{"cad-hero.svg":{title:"Architectural CAD \u2014 Master Sheet",subtitle:"Orthographic blueprint with isometric wireframe structure, animated drafting scanline, and engineering title block"},"cad-spec.svg":{title:"Specification Block \u2014 Profile",subtitle:"Drafting title block featuring architect portrait, design brief, and four metric callouts"},"cad-modules.svg":{title:"Structural Modules (DWG-01\u201304)",subtitle:"2x2 dimensioned blueprint cards with orthographic crosshairs, descriptions, and star counts"},"cad-materials.svg":{title:"Bill of Materials \u2014 Languages",subtitle:"Calibrated drafting scales displaying language allocation percentages"},"cad-schedule.svg":{title:"Revision Schedule \u2014 26 Weeks",subtitle:"26x7 blueprint revision matrix with build streak and annual revision totals"}},heroCaption:"Drawn to scale \u2014 repositories are structural modules, languages form the bill of materials, and commits mark revisions.",footerCaption:"Architectural CAD \xB7 technical blueprint developer profile"}),botanical:G({id:"botanical",label:"Botanical Journal",activeButtonClass:"bg-emerald-700 text-white shadow-xs",tabs:["Naturalist","Specimens","Flora","Bloom"],ui:{bioLabel:"Field Notes",avatarLabel:"Naturalist Portrait",avatarHelp:"Embedded as base64 inside your herbarium cover and field notes card.",tracksHint:"Top 4 repositories appear as catalogued botanical specimen plates.",addTrackLabel:"Add Specimen",trackPrefix:"FIG. ",addGenreLabel:"Add Species",streakLabel:"Growing Streak",longestLabel:"Longest Bloom",totalLabel:"Entries / Year",curveLabel:"52-Week Seasonal Growth",motionLabel:"Animate drifting pollen specks"},svgMeta:{"botanical-hero.svg":{title:"Botanical Journal \u2014 Herbarium Cover",subtitle:"Naturalist specimen plate with botanical line illustration, taxonomic metadata, and gentle floating pollen"},"botanical-notes.svg":{title:"Field Notes \u2014 Profile",subtitle:"Naturalist dossier with portrait vignette, field observations, and four catalogued metrics"},"botanical-specimens.svg":{title:"Pressed Specimens (FIG. 01\u201304)",subtitle:"2x2 herbarium specimen plates featuring bespoke leaf, fern, blossom, and seed sketches"},"botanical-flora.svg":{title:"Flora Taxonomy \u2014 Languages",subtitle:"Botanical swatch bars mapping language distribution across the archive"},"botanical-bloom.svg":{title:"Seasonal Bloom \u2014 26 Weeks",subtitle:"26x7 botanical growth heatmap paired with streak and annual field entries"}},heroCaption:"Catalogued in the field \u2014 repositories are pressed specimens, languages classify the flora, and commits track the season.",footerCaption:"Botanical Journal \xB7 archival herbarium developer profile"}),aviation:G({id:"aviation",label:"Boarding Pass",activeButtonClass:"bg-teal-700 text-white shadow-xs",tabs:["Passenger","Passes","Routes","Logbook"],ui:{bioLabel:"Flight Manifest Note",avatarLabel:"Crew ID Photo",avatarHelp:"Embedded as base64 inside your departure board and crew manifest.",tracksHint:"Top 4 repositories render as perforated boarding-pass flight stubs.",addTrackLabel:"Add Flight",trackPrefix:"FLT ",addGenreLabel:"Add Route",streakLabel:"Flight Streak",longestLabel:"Longest Haul",totalLabel:"Miles / Year",curveLabel:"52-Week Flight Log",motionLabel:"Animate flight-route marker"},svgMeta:{"aviation-hero.svg":{title:"Departure Board \u2014 Boarding Hero",subtitle:"Split-flap airport departure banner with animated flight path, gate/seat callouts, barcode strip, and crew ID"},"aviation-manifest.svg":{title:"Crew Manifest \u2014 Profile",subtitle:"First-class passenger/pilot dossier with ID portrait, bio, and four flight-hour metrics"},"aviation-passes.svg":{title:"Boarding Stubs (FLT 01\u201304)",subtitle:"2x2 perforated boarding-pass cards with tear notches, flight numbers, and star counts"},"aviation-routes.svg":{title:"Route Allocation \u2014 Languages",subtitle:"Runway telemetry bars showing language shares across active airframes"},"aviation-logbook.svg":{title:"Pilot Logbook \u2014 26 Weeks",subtitle:"26x7 flight-hours heatmap with active flight streak and annual logbook total"}},heroCaption:"Now boarding at Gate A1 \u2014 repositories are flight stubs, languages chart the routes, and commits fill the logbook.",footerCaption:"Boarding Pass \xB7 aviation departure developer profile"})};var Ve={anime:G({id:"anime",label:"Anime Studio",activeButtonClass:"bg-rose-500 text-white shadow-xs",tabs:["Character","Arcs","Abilities","Season"],ui:{bioLabel:"Character Catchphrase / Bio",avatarLabel:"Character Eyecatch Portrait",avatarHelp:"Embedded directly as base64 inside your opening title card and character sheet SVGs.",tracksHint:"Top 4 repositories star as featured Episode Arcs in the manga panel grid.",addTrackLabel:"Add Arc",trackPrefix:"EP.",addGenreLabel:"Add Ability",streakLabel:"Airing Streak",longestLabel:"Longest Arc",totalLabel:"Yearly Frames",curveLabel:"52-Week Broadcast Schedule",motionLabel:"Animate drifting sakura petals, lanterns & power gauges"},svgMeta:{"anime-hero.svg":{title:"Anime Opening Title Card",subtitle:"Widescreen twilight shrine & Tokyo skyline scene with drifting sakura petals, swaying lanterns, and character eyecatch"},"anime-character.svg":{title:"Character Sheet (\u8A2D\u5B9A\u8CC7\u6599)",subtitle:"Production character card with hanko seal stamp, portrait frame, catchphrase, and 4 protagonist attributes"},"anime-arcs.svg":{title:"Featured Arcs (EP.01\u201304)",subtitle:"2x2 manga panel grid featuring top repositories with custom anime crests, synopses, and star ratings"},"anime-abilities.svg":{title:"Ability Arsenal (\u5FC5\u6BBA\u6280)",subtitle:"Shonen rank-graded skill tree with slanted cel-shaded power meters and animated energy shimmer"},"anime-episodes.svg":{title:"Broadcast Log \u2014 26 Weeks",subtitle:"26x7 sakura/ink episode heatmap paired with Airing Streak, Longest Arc, and Yearly Frames counters"}},heroCaption:"Every repository is an episode arc, every language a signature technique \u2014 drifting petals mark the season.",footerCaption:"Anime Studio \xB7 crafted in shonen & twilight cel style"}),valorant:G({id:"valorant",label:"Valorant",setupTitle:"VALORANT PROTOCOL",activeButtonClass:"bg-[#ff4655] text-white shadow-xs",tabs:["Agent","Contracts","Loadout","Career"],ui:{bioLabel:"Agent Briefing / Bio",avatarLabel:"Agent Select Portrait",avatarHelp:"Embedded directly as base64 inside your Agent Select hero banner and tactical dossier card.",tracksHint:"Top 4 repositories deploy as Active Contracts (01\u201304) with tactical role crests.",addTrackLabel:"Add Contract",trackPrefix:"OP-",addGenreLabel:"Add Weapon",streakLabel:"Win Streak",longestLabel:"Best Streak",totalLabel:"Act Matches",curveLabel:"52-Week Act Match History",motionLabel:"Animate tactical radar, crosshair pulse & ultimate bar"},svgMeta:{"valorant-hero.svg":{title:"Agent Select Tactical Hero",subtitle:"Widescreen Valorant briefing HUD with chamfered portrait, rotating crosshair reticle, ability keycaps, and ultimate charge bar"},"valorant-agent.svg":{title:"Agent Dossier (// AGENT DOSSIER)",subtitle:"Clearance profile card with V-wing emblem, framed portrait, briefing bio, and 4 tactical combat metrics"},"valorant-missions.svg":{title:"Active Contracts (OP-01\u201304)",subtitle:"2x2 chamfered mission cards featuring Duelist, Initiator, Controller, and Sentinel crests with star commendations"},"valorant-loadout.svg":{title:"Weapon Loadout \u2014 Language Arsenal",subtitle:"Valorant buy-menu inspired language breakdown with weapon class tiers, notched power bars, and credit readouts"},"valorant-career.svg":{title:"Career Act Log \u2014 26 Weeks",subtitle:"26x7 tactical match matrix paired with a dynamic Act Rank emblem, Win Streak, Best Streak, and Act Matches"}},heroCaption:"Agent dossier synchronized \u2014 contracts are repositories, weapon loadout tracks active languages, and career logs record the act.",footerCaption:"Valorant Protocol \xB7 tactical agent developer dossier"}),gtavi:G({id:"gtavi",label:"GTA",setupTitle:"GTA \u2014 VICE CITY",activeButtonClass:"bg-[#c9648e] text-white shadow-xs",tabs:["Leonida ID","Heists","Skills","Wanted"],ui:{bioLabel:"Vice City Tagline / Bio",avatarLabel:"Leonida Character Portrait",avatarHelp:"Embedded directly as base64 inside your Vice City postcard hero and Leonida ID dossier card.",tracksHint:"Top 4 repositories roll out as Active Heists (01\u201304) across Leonida districts.",addTrackLabel:"Add Heist",trackPrefix:"JOB ",addGenreLabel:"Add Skill",streakLabel:"Hot Streak",longestLabel:"Max Streak",totalLabel:"Total Jobs",curveLabel:"52-Week Vice City Heat Curve",motionLabel:"Animate swaying palms, neon cruiser streak & wanted stars"},svgMeta:{"gtavi-hero.svg":{title:"Welcome to Leonida \u2014 Vice City Hero",subtitle:"Widescreen Vice sunset skyline with striped sun, swaying palm trees, GTA emblem, 5-star wanted level, and character card"},"gtavi-dossier.svg":{title:"Leonida State ID \u2014 Profile Card",subtitle:"Art Deco developer dossier with portrait frame, bio, wanted stars, and Jobs, Respect, Score, and Crew counters"},"gtavi-heists.svg":{title:"Active Heists (JOB 01\u201304)",subtitle:"2x2 Leonida district mission grid showcasing top repositories with Art Deco corner trims and star payouts"},"gtavi-skills.svg":{title:"Character Skills \u2014 Language Bars",subtitle:"Classic GTA segmented 10-block character stat meters mapped to your top programming languages"},"gtavi-wanted.svg":{title:"Vice Heat Log \u2014 26 Weeks",subtitle:"26x7 sunset-to-neon activity heatmap paired with a 5-Star Wanted Level display and streak readouts"}},heroCaption:"Welcome to Leonida \u2014 repositories are heists, languages are character skills, and commits raise the Vice City heat.",footerCaption:"GTA \xB7 Vice City & Leonida developer edition"}),f1:G({id:"f1",label:"F1 Pit Wall",activeButtonClass:"bg-red-600 text-white shadow-xs",tabs:["Driver","Circuits","Compounds","Season"],ui:{bioLabel:"Driver Radio / Bio",avatarLabel:"Driver Superlicense Portrait",avatarHelp:"Embedded directly as base64 inside your Pit Wall hero and Superlicense card.",tracksHint:"Top 4 repositories run as Grand Prix Featured Builds (P1\u2013P4).",addTrackLabel:"Add Circuit",trackPrefix:"P",addGenreLabel:"Add Compound",streakLabel:"Lap Streak",longestLabel:"Best Stint",totalLabel:"Season Laps",curveLabel:"52-Week Telemetry Pace",motionLabel:"Animate race car tracker dot, sector ticks & fastest-lap shimmer"},svgMeta:{"f1-hero.svg":{title:"Pit Wall Telemetry Hero",subtitle:"Widescreen motorsport timing tower with animated circuit track dot, sector splits, driver badge, and telemetry metrics"},"f1-driver.svg":{title:"Driver Superlicense Card",subtitle:"Paddock superlicense bio card with framed portrait, driver number, and Starts, Podiums, Laps, and Fans KPIs"},"f1-circuits.svg":{title:"Featured Builds (P1\u2013P4)",subtitle:"2x2 Grand Prix project grid with checkered flags, sector timing tags, and repository star counts"},"f1-compounds.svg":{title:"Tire Compounds \u2014 Languages",subtitle:"Soft, Medium, Hard, Inter, and Wet compound rings paired with telemetry language share bars"},"f1-season.svg":{title:"Season Pace \u2014 26 Weeks",subtitle:"26x7 sector-colored lap consistency matrix paired with Lap Streak, Best Stint, and Season Laps"}},heroCaption:"Live from the pit wall \u2014 repositories are podium builds, languages are tire compounds, and commits log every lap.",footerCaption:"F1 Pit Wall \xB7 motorsport telemetry developer profile"}),grimoire:G({id:"grimoire",label:"RPG Grimoire",activeButtonClass:"bg-amber-700 text-amber-50 shadow-xs",tabs:["Hero","Quests","Attributes","Chronicle"],ui:{bioLabel:"Adventurer Lore / Bio",avatarLabel:"Hero Crest Portrait",avatarHelp:"Embedded directly as base64 inside your Grimoire banner and character sheet.",tracksHint:"Top 4 repositories inscribe as Active Quests (I\u2013IV) with rune emblems.",addTrackLabel:"Add Quest",trackPrefix:"QUEST ",addGenreLabel:"Add Attribute",streakLabel:"Bonfire Streak",longestLabel:"Longest Quest",totalLabel:"XP Earned",curveLabel:"52-Week Campaign Chronicle",motionLabel:"Animate rotating rune ring, ember motes & XP shimmer"},svgMeta:{"grimoire-hero.svg":{title:"Dark Fantasy Grimoire Hero",subtitle:"Ornate codex title plate with rotating arcane rune circle, hero portrait medallion, level badge, and HP/MP bars"},"grimoire-sheet.svg":{title:"Character Sheet \u2014 Lore & Stats",subtitle:"Framed adventurer dossier with portrait medallion, lore bio, and Quests, Renown, XP, and Party counters"},"grimoire-quests.svg":{title:"Quest Board (I\u2013IV)",subtitle:"2x2 illuminated quest scroll grid with Roman numerals, arcane crests, synopses, and star renown"},"grimoire-attributes.svg":{title:"Attribute Tree \u2014 Languages",subtitle:"RPG stat bars (INT, DEX, ARC, STR, WIS, LCK) mapped to your programming languages with mastery tiers"},"grimoire-chronicle.svg":{title:"Campaign Chronicle \u2014 26 Weeks",subtitle:"26x7 ember-and-gold rune activity matrix paired with Bonfire Streak, Longest Quest, and XP Earned"}},heroCaption:"Inscribed in the codex \u2014 repositories are completed quests, languages forge your attributes, and commits kindle the flame.",footerCaption:"RPG Grimoire \xB7 dark fantasy developer codex"})};var _e={mixtape:G({id:"mixtape",label:"Mixtape",activeButtonClass:"bg-sky-500 text-slate-950 shadow-xs",tabs:["Profile","Tracks","Genres","Activity"],ui:{bioLabel:"Bio / Liner Notes",avatarLabel:"Cassette & Liner Notes Avatar",avatarHelp:"Embedded directly as base64 inside your cassette and liner notes SVGs so GitHub always displays it cleanly.",showTapeEdition:!0,showNowSpinning:!0,tracksHint:"Top 8 appear on the Cassette Deck; top 6 appear in Side B.",addTrackLabel:"Add Track",trackPrefix:"",addGenreLabel:"Add Language",streakLabel:"On Repeat",longestLabel:"Longest Play",totalLabel:"Plays / Year",curveLabel:"52-Week Equalizer Curve",motionLabel:"Animate spinning cassette reels"},svgMeta:{"cassette-hero.svg":{title:"Cassette Deck & Tracklist",subtitle:"Equal spinning reels, owner cover photo, Now Playing progress bar, and animated visualizer"},"liner-notes.svg":{title:"Liner Notes",subtitle:"Display name, bio, inline profile stats, and embedded circular avatar"},"tracks.svg":{title:"Side B \u2014 The Tracks",subtitle:"Featured repository tracklist with descriptions, pixel covers, and stars"},"spine.svg":{title:"Cassette Spine Ticker",subtitle:"Dark horizontal track chain strip between Side B and Genres"},"genres.svg":{title:"Genres \u2014 Language Mix",subtitle:"Segmented multi-color VU-meter blocks showing top language shares"},"equalizer.svg":{title:"Equalizer \u2014 26 Weeks",subtitle:"Animated 26-column stacked LED brick equalizer paired with streak readouts"}},footerCaption:"Mixtape \xB7 tracks are my repos, plays are stars"}),pixel:G({id:"pixel",label:"Pixel Studio",activeButtonClass:"bg-emerald-500 text-slate-950 shadow-xs",tabs:["Room","Projects","Shelf","Activity"],ui:{bioLabel:"About Bio",avatarLabel:"Pixel Studio Avatar",avatarHelp:"Embedded directly as base64 inside your crisp white-framed Pixel Studio About card.",showYearsActive:!1,tracksHint:"Top 4 projects appear with unique 8x8 pixel-art sprites in > PROJECTS.",addTrackLabel:"Add Project",trackPrefix:"PRJ ",addGenreLabel:"Add Book",streakLabel:"Current Streak",longestLabel:"Best Streak",totalLabel:"This Year",curveLabel:"52-Week Pixel Activity Curve",motionLabel:"Animate scrolling TV commits, stars & cat tail"},svgMeta:{"pixel-hero.svg":{title:"Pixel Studio Room",subtitle:"Cozy pixel room with continuously scrolling commit monitor, language bookshelf, trophies, and cat"},"pixel-about.svg":{title:"About Card (> ABOUT)",subtitle:"Retro terminal bio card with metadata strip and white-framed pixel avatar"},"pixel-stats.svg":{title:"4-Column Pixel KPIs",subtitle:"Commits, Pull Requests, Stars, and Best Streak in chunky monospace numerals"},"pixel-projects.svg":{title:"Projects Grid (> PROJECTS)",subtitle:"2x2 repository cards paired with unique 8x8 symmetric pixel-art sprites and star counts"},"pixel-activity.svg":{title:"Activity Heatmap (> ACTIVITY)",subtitle:"26x7 retro phosphor-green pixel activity grid with streak and annual readouts"}},heroCaption:e=>`The window shows the weather in ${e.location.trim()||"my city"} right now. The monitor scrolls my latest commits; the shelf holds a book for each language I write.`,footerCaption:"Pixel Studio"}),classicos:G({id:"classicos",label:"Classic OS",setupTitle:"CLASSIC OS 1984",activeButtonClass:"bg-zinc-200 text-zinc-950 shadow-xs",tabs:["About Mac","Folders","Memory","Disk Log"],ui:{bioLabel:"System ReadMe Note",avatarLabel:"Desktop Profile Icon",avatarHelp:"Embedded directly as base64 inside your Classic OS desktop and About window.",tracksHint:"Top 4 repositories mount as crisp desktop folder cards in Projects HD.",addTrackLabel:"Add Folder",trackPrefix:"DIR ",addGenreLabel:"Add Process",streakLabel:"Uptime",longestLabel:"Peak Uptime",totalLabel:"Writes / Yr",curveLabel:"52-Week Disk I/O Activity",motionLabel:"Animate blinking menu cursor, progress bar & disk LED"},svgMeta:{"classicos-hero.svg":{title:"Classic OS Desktop Hero",subtitle:"1984 desktop with top menu bar, pinstripe window chrome, floppy disk icons, portrait window, and live status strip"},"classicos-about.svg":{title:"About This Developer Window",subtitle:"Classic System dialog window featuring embedded avatar, ReadMe bio, and 4 compact system counters"},"classicos-folders.svg":{title:"Projects HD \u2014 Folder Grid",subtitle:"2x2 desktop finder window showcasing top repositories with pixel folder icons and star counts"},"classicos-memory.svg":{title:"Memory Allocation \u2014 Languages",subtitle:"Classic System memory bar allocation showing top languages with striped retro progress bars"},"classicos-disk.svg":{title:"Disk Activity \u2014 26 Weeks",subtitle:"26x7 bitmap block activity matrix paired with Uptime, Peak Uptime, and Annual Writes readouts"}},heroCaption:"Booted into Classic OS \u2014 repositories live in Projects HD, languages share system memory, and commits write to disk.",footerCaption:"Classic OS \xB7 retro desktop developer profile"}),vinyl:G({id:"vinyl",label:"Vinyl Deck",setupTitle:"VINYL TURNTABLE",activeButtonClass:"bg-amber-600 text-white shadow-xs",tabs:["Sleeve","Pressings","Grooves","Spins"],ui:{bioLabel:"Sleeve Liner Notes",avatarLabel:"Center LP Label Artwork",avatarHelp:"Embedded directly as base64 on the spinning LP center label and sleeve card.",tracksHint:"Top 4 repositories display as collectible LP record sleeves.",addTrackLabel:"Add Pressing",trackPrefix:"LP-",addGenreLabel:"Add Groove",streakLabel:"Spin Streak",longestLabel:"Longest Side",totalLabel:"Yearly Spins",curveLabel:"52-Week Acoustic Spin Log",motionLabel:"Animate rotating 33 RPM vinyl platter & strobe dots"},svgMeta:{"vinyl-hero.svg":{title:"33 RPM Turntable Hero",subtitle:"Overhead walnut/slate turntable with slowly spinning grooved LP record, resting tonearm, and sleeve notes"},"vinyl-sleeve.svg":{title:"Gatefold Sleeve \u2014 Profile",subtitle:"Archival record-sleeve bio card with circular LP avatar, catalog number, and 4 hi-fi metrics"},"vinyl-pressings.svg":{title:"Featured Pressings (LP-01\u201304)",subtitle:"2x2 collectible album-sleeve cards with peeking vinyl discs, descriptions, and star ratings"},"vinyl-grooves.svg":{title:"Groove Mix \u2014 Languages",subtitle:"Hi-fi fader tracks and RPM percentage bars displaying your primary programming languages"},"vinyl-spins.svg":{title:"Spin Log \u2014 26 Weeks",subtitle:"26x7 warm analog activity matrix paired with Spin Streak, Longest Side, and Yearly Spins"}},heroCaption:"Spinning at 33\u2153 RPM \u2014 repositories are limited pressings, languages shape the tone, and commits keep the needle moving.",footerCaption:"Vinyl Deck \xB7 analog hi-fi developer profile"}),cinema:G({id:"cinema",label:"35mm Film Reel",activeButtonClass:"bg-amber-700 text-white shadow-xs",tabs:["Director","Reels","Grading","Timeline"],ui:{bioLabel:"Director Statement",avatarLabel:"Director Still",avatarHelp:"Embedded as base64 inside your 35mm film strip hero and production slate.",tracksHint:"Top 4 repositories appear as featured 35mm screening reels.",addTrackLabel:"Add Reel",trackPrefix:"REEL ",addGenreLabel:"Add Channel",streakLabel:"Shoot Streak",longestLabel:"Longest Run",totalLabel:"Frames / Year",curveLabel:"52-Week Editing Timeline",motionLabel:"Animate rotating 35mm projector reel"},svgMeta:{"cinema-hero.svg":{title:"35mm Film Reel \u2014 Opening Title",subtitle:"Sprocket-perforated cinema frame with clapperboard stripes, animated rotating projector reel, and director credit"},"cinema-slate.svg":{title:"Production Slate \u2014 Profile",subtitle:"Director clapperboard slate with portrait still, production note, and four box-office counters"},"cinema-reels.svg":{title:"Featured Reels (REEL 01\u201304)",subtitle:"2x2 screening cards with scene/take callouts, aperture marks, and star ratings"},"cinema-grading.svg":{title:"Color Grading \u2014 Languages",subtitle:"Cinema exposure bars displaying language balance across your filmography"},"cinema-cuts.svg":{title:"Editing Timeline \u2014 26 Weeks",subtitle:"26x7 cinema timeline strip with shoot streak and annual frame count"}},heroCaption:"Shot on 35mm \u2014 repositories are feature reels, languages shape the color grade, and commits cut the timeline.",footerCaption:"35mm Film Reel \xB7 cinema studio developer profile"})};var F={..._e,...je,...Ve,...Ye},Cl=[F.mixtape,F.holo,F.metro,F.solar,F.galaxy,F.pixel,F.signal,F.circuit,F.anime,F.valorant,F.gtavi,F.f1,F.classicos,F.vinyl,F.grimoire,F.broadsheet,F.apollo,F.chrono,F.ukiyoe,F.cad,F.botanical,F.cinema,F.aviation];var j={iron:{id:"iron",label:"Iron",title:"IRON III",tier:"RR 45",bg:"#121518",surface:"#191d22",surfaceAlt:"#21272e",border:"#2e353e",borderStrong:"#46505c",gridLine:"#1b2026",watermark:"#191e24",primary:"#9aa3ad",primaryDim:"#6f7882",secondary:"#cbd3dc",secondaryDim:"#89939e",gold:"#c7b897",ink:"#eceef0",inkMuted:"#a2acb6",inkSubtle:"#6d7782",barTrack:"#222830",heat:["#1a1f25","#343c45","#55606d","#7d8997","#b6c0cb"]},bronze:{id:"bronze",label:"Bronze",title:"BRONZE III",tier:"RR 68",bg:"#17120e",surface:"#211913",surfaceAlt:"#2b2119",border:"#3d2f24",borderStrong:"#5b4534",gridLine:"#211a14",watermark:"#211812",primary:"#c48654",primaryDim:"#966138",secondary:"#e2b58b",secondaryDim:"#ad8059",gold:"#e0bc75",ink:"#f2ebe3",inkMuted:"#baa99a",inkSubtle:"#827163",barTrack:"#2b211a",heat:["#201813","#493121","#785035","#a87048","#d9a473"]},silver:{id:"silver",label:"Silver",title:"SILVER III",tier:"RR 82",bg:"#11161c",surface:"#181f28",surfaceAlt:"#202935",border:"#2d3948",borderStrong:"#47596e",gridLine:"#19222c",watermark:"#18202a",primary:"#b4c4d4",primaryDim:"#8495a8",secondary:"#dde8f2",secondaryDim:"#96a8ba",gold:"#d8cfa8",ink:"#f1f5f9",inkMuted:"#a4b3c2",inkSubtle:"#6c7c8e",barTrack:"#222c38",heat:["#18202a","#354454","#586e85","#87a0b8","#c6d6e6"]},gold:{id:"gold",label:"Gold",title:"GOLD III",tier:"RR 94",bg:"#16130d",surface:"#201b12",surfaceAlt:"#2a2417",border:"#3e3522",borderStrong:"#5e4f30",gridLine:"#211c13",watermark:"#201b11",primary:"#dba944",primaryDim:"#ad8129",secondary:"#f2d385",secondaryDim:"#c29c49",gold:"#f5d787",ink:"#f5f0e4",inkMuted:"#bfb49a",inkSubtle:"#857a62",barTrack:"#2a2418",heat:["#1f1a11","#4b3c1c","#7e6328","#b88d35","#ecc464"]},platinum:{id:"platinum",label:"Platinum",title:"PLATINUM III",tier:"RR 115",bg:"#0c161c",surface:"#122029",surfaceAlt:"#182a36",border:"#243d4d",borderStrong:"#385d75",gridLine:"#14232d",watermark:"#13212b",primary:"#43b3cc",primaryDim:"#2b869c",secondary:"#8adbe9",secondaryDim:"#4ea0b5",gold:"#d9c482",ink:"#ebf4f7",inkMuted:"#99b6c2",inkSubtle:"#607e8c",barTrack:"#192b36",heat:["#122029","#1e4252","#2b6a82","#3d98b3","#7bd3e6"]},diamond:{id:"diamond",label:"Diamond",title:"DIAMOND III",tier:"RR 160",bg:"#130f1e",surface:"#1b162b",surfaceAlt:"#241d38",border:"#352b52",borderStrong:"#52427d",gridLine:"#1d172e",watermark:"#1c162c",primary:"#ad80eb",primaryDim:"#8257bd",secondary:"#d9bdfc",secondaryDim:"#9a72cc",gold:"#e6c57a",ink:"#f2eef9",inkMuted:"#b2a6c9",inkSubtle:"#776b91",barTrack:"#251f3a",heat:["#1b162b","#382a59","#5e4391","#8b62c9","#c9a6f7"]},ascendant:{id:"ascendant",label:"Ascendant",title:"ASCENDANT III",tier:"RR 235",bg:"#0b1713",surface:"#11221c",surfaceAlt:"#172e26",border:"#234237",borderStrong:"#366655",gridLine:"#13251e",watermark:"#12231d",primary:"#34bd8b",primaryDim:"#228f67",secondary:"#7de3bc",secondaryDim:"#47a884",gold:"#e0c26e",ink:"#eaf5f0",inkMuted:"#96b8aa",inkSubtle:"#5e8073",barTrack:"#182e26",heat:["#11221c","#1c4738","#257056","#31a178","#74deb6"]},immortal:{id:"immortal",label:"Immortal",title:"IMMORTAL III",tier:"RR 360",bg:"#180f14",surface:"#23151d",surfaceAlt:"#2e1c26",border:"#452838",borderStrong:"#693c54",gridLine:"#25171f",watermark:"#24161e",primary:"#dc4b66",primaryDim:"#aa3249",secondary:"#f093a5",secondaryDim:"#be5c70",gold:"#e8c16b",ink:"#f6ecef",inkMuted:"#c2a3ae",inkSubtle:"#856772",barTrack:"#2e1d27",heat:["#22151c","#4d2131","#822e46","#ba3d58","#eb8397"]},radiant:{id:"radiant",label:"Radiant",title:"RADIANT",tier:"TOP 500",bg:"#151410",surface:"#1f1d17",surfaceAlt:"#29261e",border:"#3e382b",borderStrong:"#63583f",gridLine:"#211f18",watermark:"#201e17",primary:"#e6c067",primaryDim:"#b89340",secondary:"#f7e5b0",secondaryDim:"#cab06c",gold:"#f5dc93",ink:"#f8f5ec",inkMuted:"#c2baa6",inkSubtle:"#877f6c",barTrack:"#2b271e",heat:["#1e1c16","#4a4024","#826d35","#bf9c48","#f5db8c"]}},vl=[j.iron,j.bronze,j.silver,j.gold,j.platinum,j.diamond,j.ascendant,j.immortal,j.radiant];function rt(e){if(e.valorantRankId&&e.valorantRankId!=="auto"&&j[e.valorantRankId])return j[e.valorantRankId];let t=e.totalContributions;return t>=600?j.radiant:t>=300?j.immortal:t>=150?j.ascendant:t>=80?j.diamond:t>=40?j.platinum:t>=20?j.gold:t>=10?j.silver:t>=3?j.bronze:j.iron}var $t={classic:{id:"classic",label:"Classic C-90",description:"Exact video look \u2014 dark graphite deck, archival cream paper, steel blue headers, retro multi-color VU blocks",deckBg:"#12171e",deckBorder:"#242c37",shellColor:"#1b222c",labelBg:"#f3efe6",stripe1:"#4a7fb5",stripe2:"#e5a93b",stripe3:"#d66b47",spectrumColor:"#4882bc",spectrumAccent:"#5ea0e0",cardPaper:"#f3efe6",cardInk:"#171b20",cardMuted:"#656c76",cardDivider:"#dfd9cc",headerBand:"#467ab0",headerPinstripe:"#467ab0",barFill:"#4a7fb5",barTrack:"#e4dfd2",eqBarPrimary:"#467ab0",eqBarPeak:"#e5a93b"},chrome:{id:"chrome",label:"Chrome Type II",description:"Cool archival stock with deep slate bands and cyan equalizer bars",deckBg:"#0f1318",deckBorder:"#242c37",shellColor:"#1a212a",labelBg:"#edf1f5",stripe1:"#233b5d",stripe2:"#38bdf8",stripe3:"#6366f1",spectrumColor:"#38bdf8",spectrumAccent:"#818cf8",cardPaper:"#f0f3f7",cardInk:"#111827",cardMuted:"#526071",cardDivider:"#d8e0e8",headerBand:"#233b5d",headerPinstripe:"#233b5d",barFill:"#3b82f6",barTrack:"#dce3eb",eqBarPrimary:"#233b5d",eqBarPeak:"#0ea5e9"},crimson:{id:"crimson",label:"TDK Crimson",description:"Warm newsprint stock with vermilion headers and copper VU meters",deckBg:"#151212",deckBorder:"#2e2626",shellColor:"#221c1c",labelBg:"#f5efe6",stripe1:"#b83d32",stripe2:"#e5a93b",stripe3:"#4a7fb5",spectrumColor:"#e0664a",spectrumAccent:"#f59e0b",cardPaper:"#f5efe6",cardInk:"#1b1716",cardMuted:"#635956",cardDivider:"#e3dad0",headerBand:"#b83d32",headerPinstripe:"#b83d32",barFill:"#d96b38",barTrack:"#e6ddd2",eqBarPrimary:"#b83d32",eqBarPeak:"#e5a93b"},"studio-mono":{id:"studio-mono",label:"Studio Mono",description:"High-contrast graphite and bone editorial edition",deckBg:"#111214",deckBorder:"#27292e",shellColor:"#1c1e23",labelBg:"#f0efe9",stripe1:"#1e2126",stripe2:"#646972",stripe3:"#a3a8b0",spectrumColor:"#cbd5e1",spectrumAccent:"#94a3b8",cardPaper:"#f2f1ec",cardInk:"#141517",cardMuted:"#5d6067",cardDivider:"#dcdad3",headerBand:"#1e2126",headerPinstripe:"#1e2126",barFill:"#2c3038",barTrack:"#e1dfd8",eqBarPrimary:"#2c3038",eqBarPeak:"#64748b"},"daylight-deck":{id:"daylight-deck",label:"Daylight Deck",description:"Brushed silver-ivory hi-fi cassette deck with crisp archival linen cards and steel-blue meters",deckBg:"#f3efe6",deckBorder:"#d2cabd",shellColor:"#e5dfd3",labelBg:"#fcfaf5",stripe1:"#2f659c",stripe2:"#d48b28",stripe3:"#c4583b",spectrumColor:"#2f659c",spectrumAccent:"#3d82c4",cardPaper:"#fbf9f4",cardInk:"#171c24",cardMuted:"#586270",cardDivider:"#dcd5c7",headerBand:"#2f659c",headerPinstripe:"#2f659c",barFill:"#2f659c",barTrack:"#e3ddd0",eqBarPrimary:"#2f659c",eqBarPeak:"#d48b28"}};var wt=/^#[0-9a-f]{6}$/i;function xe(e){let t=e.accentOverrides?.[e.templateId]?.trim();if(t&&wt.test(t))return{color:t.toLowerCase(),isShared:!1};let i=e.accentOverrides?.global?.trim();return i&&wt.test(i)?{color:i.toLowerCase(),isShared:!0}:null}function Ke(e){let t=e.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}function Rr(e,t,i){let r=a=>Math.max(0,Math.min(255,Math.round(a)));return"#"+[r(e),r(t),r(i)].map(a=>a.toString(16).padStart(2,"0")).join("")}function qe(e,t,i){let[r,a,o]=Ke(e),[l,s,f]=Ke(t),g=1-i;return Rr(r*g+l*i,a*g+s*i,o*g+f*i)}function zr(e){switch(e.templateId){case"mixtape":switch(e.themeId){case"chrome":return{primary:["#233b5d","#3b82f6"],bright:["#38bdf8","#0ea5e9"],dim:["#6366f1"]};case"crimson":return{primary:["#b83d32","#d96b38","#e0664a"],bright:["#f59e0b","#e5a93b"]};case"studio-mono":return{primary:["#2c3038"],bright:["#cbd5e1","#94a3b8"],dim:["#646972"]};case"daylight-deck":return{primary:["#2f659c"],bright:["#3d82c4","#d48b28"],dim:["#c4583b"]};default:return{primary:["#4a7fb5","#467ab0","#4882bc"],bright:["#5ea0e0","#e5a93b"]}}case"holo":return e.holoStyleId==="pearl-foil"?{primary:["#0284c7","#a855f7"],bright:["#38bdf8","#c084fc"]}:{primary:["#38bdf8","#c084fc","#d946ef"],bright:["#7dd3fc","#e879f9"]};case"metro":return e.metroStyleId==="daylight-map"?{primary:["#2563eb","#1d4ed8"],bright:["#3b82f6"]}:{primary:["#3b82f6","#38bdf8"],bright:["#60a5fa","#7dd3fc"]};case"solar":return e.solarStyleId==="observatory-chart"?{primary:["#a8641c","#b87324","#c98532","#c6832c"],bright:["#d99a38","#d9a04c"],dim:["#9a5b18","#9a5414","#8c571b","#8c5620","#2e5c8a"]}:{primary:["#fbbf24","#f59e0b"],bright:["#fde68a","#38bdf8"],dim:["#b45309"]};case"galaxy":return e.galaxyStyleId==="celestial-ivory"?{primary:["#4f46e5","#6366f1"],bright:["#4338ca","#818cf8","#0284c7","#0d9488"],dim:["#3730a3"]}:e.galaxyStyleId==="solar-dust"?{primary:["#e0a458","#c96f53"],bright:["#f3c98b"],dim:["#8c5f32"]}:{primary:["#818cf8","#6366f1"],bright:["#a5b4fc","#14b8a6","#38bdf8"],dim:["#4338ca"]};case"pixel":return e.pixelStyleId==="sunlit-studio"?{primary:["#15803d","#16a34a"],bright:["#4ade80","#0284c7"],dim:["#166534"]}:e.pixelStyleId==="amber-crt"?{primary:["#e5a54b","#f0b354","#d97757"],bright:["#fcd58d","#f5c97a"],dim:["#8c5e27"]}:{primary:["#4ade80","#34d399","#22c55e"],bright:["#86efac","#f7d969","#38bdf8"],dim:["#166534"]};case"signal":return e.signalStyleId==="daylight-telemetry"?{primary:["#2563eb","#1d4ed8"],bright:["#3b82f6","#0284c7"],dim:["#1e40af","#6090e0"]}:e.signalStyleId==="radar-emerald"?{primary:["#34d399","#2e9e79"],bright:["#5eead4","#6ee7b7"],dim:["#296e59","#2d7a62"]}:{primary:["#4c82f7","#3b5ea8"],bright:["#60a5fa","#93c5fd","#7aa8ff","#38bdf8"],dim:["#2c4987","#263f73"]};case"circuit":return e.circuitStyleId==="ceramic-pcb"?{primary:["#0b8a87","#0d6e8c"],bright:["#14b8a6","#54c2bd"],dim:["#065f5d"]}:e.circuitStyleId==="obsidian"?{primary:["#42e8e0","#2dd4bf"],bright:["#7ff5ef"],dim:["#1c3b4a"]}:{primary:["#42e8e0","#ff2e97"],bright:["#7ff5ef","#facc15"],dim:["#227a78"]};case"anime":return e.animeStyleId==="manga-ink"?{primary:["#dc2626","#b91c1c"],bright:["#ef4444"]}:{primary:["#f43f5e","#fb7185"],bright:["#f9a8d4","#fda4af"],dim:["#9f1239"]};case"valorant":if(e.valorantStyleId==="rank-edition"){let i=rt(e);return{primary:[i.primary],bright:[i.secondary],dim:[i.primaryDim]}}return e.valorantStyleId==="radianite-light"?{primary:["#ff4655","#df3646","#e63946"],bright:["#ff6b78"],dim:["#1b7a6e","#0f8b7d"]}:{primary:["#ff4655","#e63946"],bright:["#2ee8c2","#ff6b78"],dim:["#b8323e"]};case"gtavi":return e.gtaViStyleId==="ocean-drive-day"?{primary:["#d93d76","#d65f3e","#b87a14"],bright:["#0d8a9c","#e6789d"],dim:["#9f1239"]}:e.gtaViStyleId==="leonida-night"?{primary:["#5cb3c4","#c9648e"],bright:["#88d4e3"]}:{primary:["#cf8264","#d47096","#d9b16e"],bright:["#f0c987","#68b5c2"],dim:["#7a425b"]};case"f1":return e.f1StyleId==="paddock-white"?{primary:["#d62828","#b45309"],bright:["#7c3aed","#15803d"],dim:["#991b1b"]}:e.f1StyleId==="heritage-racing"?{primary:["#d4a853","#c94a3c","#d93838","#c89b3c"],bright:["#e0b765","#ebd08d"],dim:["#c49844","#8c6d2f"]}:{primary:["#d93838","#dc2626","#ef4444"],bright:["#9d6de8","#f87171","#a855f7"],dim:["#991b1b"]};case"classicos":return e.classicOsStyleId==="phosphor-crt"?{primary:["#6ee7b7","#34d399"],bright:["#a7f3d0","#d9a45b"],dim:["#5bb894"]}:{primary:["#4f46e5","#27272a","#2563eb"],bright:["#60a5fa"],dim:["#4b5563"]};case"vinyl":return e.vinylStyleId==="studio-ivory"?{primary:["#b5632f","#8c4b22"],bright:["#c98e5b"],dim:["#7d3f19"]}:e.vinylStyleId==="midnight-pressing"?{primary:["#6da8c9","#5694b8"],bright:["#a7c6d9","#9bc9e3"],dim:["#3d6a85"]}:{primary:["#c9854b","#d97706"],bright:["#dfb384","#e3a974"],dim:["#8a562a"]};case"grimoire":return e.grimoireStyleId==="parchment-ink"?{primary:["#9e3832","#8c6525","#8a2f2a"],bright:["#c4544d"]}:{primary:["#c8a45d","#b84a4a","#b84b47"],bright:["#e3c481"],dim:["#8a6e37"]};case"broadsheet":return e.broadsheetStyleId==="noir-edition"?{primary:["#c95649","#b84337"],bright:["#e37b6f"]}:{primary:["#b83c2f","#a63327"],bright:["#d65c4f"]};case"apollo":return e.apolloStyleId==="mission-manual"?{primary:["#c2591e","#1d5b7a"],bright:["#4b8eab","#1f7a4c"],dim:["#9a3412"]}:e.apolloStyleId==="blueprint"?{primary:["#e07a47","#f08c59"],bright:["#f5a67d","#7ec4e8"]}:{primary:["#e09f45","#52b2bf"],bright:["#f2be72","#7dd3df"]};case"chrono":return e.chronoStyleId==="ivory-dial"?{primary:["#a34a3c","#2b4d7d","#9c6e3b"],bright:["#4c74ad"],dim:["#4a6482"]}:{primary:["#c8685a","#d4af70","#c8a05b"],bright:["#7ea2c6","#ebd09d"],dim:["#8f7240"]};case"ukiyoe":return e.ukiyoeStyleId==="sumi-indigo"?{primary:["#c9624c","#c9654a","#63a692"],bright:["#e08970","#7da6c2"]}:{primary:["#b84735","#b93b2f"],bright:["#d65b4f"],dim:["#31526d","#2d4d6e"]};case"cad":return e.cadStyleId==="graphite-vellum"?{primary:["#30557a","#2b5582","#b3433a"],bright:["#4c7eb0"],dim:["#b46238"]}:{primary:["#7ec4e8","#72bde8","#e2a656"],bright:["#a6daf5","#e09f45"]};case"botanical":return e.botanicalStyleId==="night-conservatory"?{primary:["#7aa885","#6ea87e","#d19854"],bright:["#98cca6","#c89b6e"]}:{primary:["#4a6e54","#497354","#b37a3a"],bright:["#6c9a76"],dim:["#9c6644"]};case"cinema":return e.cinemaStyleId==="daylight-contact"?{primary:["#b56e1e","#8f3a2e"],bright:["#c58c44"],dim:["#7a4412"]}:e.cinemaStyleId==="warm-kodak"?{primary:["#d89b52","#dfa44a","#c25748"],bright:["#f2c474"],dim:["#c46c52"]}:{primary:["#c2b59b","#d89b4e","#c98c3e"],bright:["#edc082"],dim:["#8d99ae"]};case"aviation":return e.aviationStyleId==="lounge-cream"?{primary:["#b85c38","#b84239","#a6362e"],bright:["#d45f56"],dim:["#2b557a"]}:{primary:["#e09a4b","#e2a848","#4faea8"],bright:["#f5c773","#76d1cb","#6ea8cf"]};default:return{primary:["#38bdf8"],bright:["#7dd3fc"]}}}function re(e,t){let i=xe(t);if(!i)return e;let r=i.color,a=qe(r,"#ffffff",.28),o=qe(r,"#000000",.34),l=zr(t),s=new Map;for(let f of l.primary)wt.test(f)&&s.set(f.toLowerCase(),r);for(let f of l.bright||[])wt.test(f)&&!s.has(f.toLowerCase())&&s.set(f.toLowerCase(),a);for(let f of l.dim||[])wt.test(f)&&!s.has(f.toLowerCase())&&s.set(f.toLowerCase(),o);return s.size===0?e:e.replace(/#[0-9a-f]{6}\b/gi,f=>s.get(f.toLowerCase())??f)}var at="StudioCustomFont",Br=/Barlow Condensed|DIN Condensed|DIN Alternate|Bahnschrift|Impact|Georgia|Cinzel|Palatino|Times New Roman/i,Er=/monospace|JetBrains Mono|SFMono|Consolas|Menlo|Monaco/i;function xt(e){let t=e.customFonts?.[e.templateId];if(t?.dataUri?.trim())return{font:{dataUri:t.dataUri.trim(),name:t.name||"Custom Font",scope:t.scope||"display",skipLinkButtons:!!t.skipLinkButtons},isShared:!1};if(e.templateId==="valorant"&&e.valorantFontDataUri?.trim()){let r=e.valorantFontScope==="all"||e.valorantFontScope==="full"?e.valorantFontScope:"display";return{font:{dataUri:e.valorantFontDataUri.trim(),name:e.valorantFontName||"Custom Valorant Font",scope:r,skipLinkButtons:!1},isShared:!1}}let i=e.customFonts?.global;return i?.dataUri?.trim()?{font:{dataUri:i.dataUri.trim(),name:i.name||"Custom Font",scope:i.scope||"display",skipLinkButtons:!!i.skipLinkButtons},isShared:!0}:null}function pe(e,t=at){let i=e?.dataUri?.trim();if(!i)return"";let r=(e?.name||"").toLowerCase(),a="truetype";return r.endsWith(".woff2")||i.startsWith("data:font/woff2")?a="woff2":r.endsWith(".woff")||i.startsWith("data:font/woff")?a="woff":(r.endsWith(".otf")||i.startsWith("data:font/otf")||i.includes("opentype"))&&(a="opentype"),`
    @font-face {
      font-family: '${t}';
      src: url("${i}") format("${a}");
      font-weight: 100 900;
      font-style: normal;
    }`}function Nr(e,t,i){let r=e.match(/\bfont-size=["']([0-9.]+)["']/i),a=r?parseFloat(r[1]):12;if(i)return t==="full"||a>=10.5;if(t==="full")return!0;let o=e.match(/\bfont-family=(?:"([^"]*)"|'([^']*)')/i),l=o?o[1]??o[2]??"":"",f=(e.match(/\bfont-weight=["']([^"']+)["']/i)?.[1]||"").toLowerCase(),g=f==="bold"?700:f==="semibold"?600:parseInt(f,10)||400,h=Br.test(l),d=Er.test(l),$=/\bletter-spacing=/i.test(e);return t==="all"?h||a>=14||g>=600||$:h||a>=16||a>=14&&g>=700&&!d}function Or(e){let i=(e.match(/\bfont-weight=["']([^"']+)["']/i)?.[1]||"").toLowerCase();return(i==="bold"?700:i==="semibold"?600:parseInt(i,10)||400)>=700&&/\bletter-spacing=/i.test(e)}function Xe(e,t){let i=!1;return{svg:e.replace(/<text\b[^>]*>/gi,a=>{if(!t(a))return a;let o=/\bfont-family=(?:"([^"]*)"|'([^']*)')/i,l=a.match(o);if(l){let s=l[1]??l[2]??"";if(s.includes(at))return a;i=!0;let f=`'${at}', ${s}`;return a.replace(o,`font-family="${f}"`)}return i=!0,a.replace(/^<text\b/i,`<text font-family="'${at}', sans-serif"`)}),didRewrite:i}}function ae(e,t,i){let r=pe(t);if(!r||!t)return e;let a=!!i?.isLinkButton,o=t.scope||"display",{svg:l,didRewrite:s}=Xe(e,g=>Nr(g,o,a));if(!s&&!a&&o==="display"){let g=Xe(e,Or);l=g.svg,s=g.didRewrite}return l.includes(`font-family: '${at}'`)?l:s?l.replace(/<svg\b[^>]*>/i,g=>`${g}
  <style>${r}
  </style>`):e}var C="-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif",n="'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",P="Georgia, 'Times New Roman', 'Palatino Linotype', serif";function c(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function u(e,t){let i=String(e??"").trim();return i.length<=t?i:`${i.slice(0,Math.max(0,t-1)).trimEnd()}\u2026`}function Y(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return Math.abs(t)}function R(e,t,i=2){let r=String(e??"").trim().split(/\s+/).filter(Boolean);if(r.length===0)return[""];let a=[],o="";for(let l of r){let s=o?`${o} ${l}`:l;if(s.length<=t)o=s;else{if(o&&(a.push(o),a.length>=i))break;o=l.length>t?`${l.slice(0,Math.max(0,t-1))}\u2026`:l}}if(o&&a.length<i&&a.push(o),a.length===i){let l=a.join(" "),s=r.join(" ");l.length<s.length&&!a[i-1].endsWith("\u2026")&&(a[i-1]=u(a[i-1],t))}return a.slice(0,i)}function tt(e,t){let i=String(e??"").trim();if(i.length<=t)return[i,""];let r=i.lastIndexOf(" ",t);if(r>Math.floor(t*.45)){let a=i.slice(0,r).trim(),o=i.slice(r+1).trim();return[a,u(o,t)]}return[i.slice(0,t),u(i.slice(t),t)]}function z(e,t,i="GD"){let r=String(e||t||i).trim().split(/\s+/).filter(Boolean);return r.length>=2?`${r[0][0]}${r[1][0]}`.toUpperCase():(r[0]||i).slice(0,2).toUpperCase()}function H(e){return e>=1e6?`${(e/1e6).toFixed(1).replace(/\.0$/,"")}M`:e>=1e4?`${(e/1e3).toFixed(1).replace(/\.0$/,"")}K`:e>=1e3?`${(e/1e3).toFixed(1).replace(/\.0$/,"")}K`:e.toLocaleString()}var Dr={TypeScript:"TS",JavaScript:"JS",Python:"PY",MATLAB:"ML",CSS:"CS",HTML:"H5",Rust:"RS",Go:"GO",Java:"JV","C++":"C+",C:"C","C#":"C#",Vue:"VU",Svelte:"SV",Ruby:"RB",PHP:"PH",Swift:"SW",Kotlin:"KT",Shell:"SH",Dart:"DT",Markdown:"MD"};function dt(e){return Dr[e]||(e||"CO").slice(0,2).toUpperCase()}function ye(e){let t=String(e??"").trim();return t?t.replace(/^https?:\/\//i,"").replace(/\/+$/,""):""}var Gr=/^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i,Fr=/^data:image\/(?:png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=]+$/i;function kt(e,t="#38bdf8"){let i=String(e??"").trim();return Gr.test(i)?i:t}function Qe(e){let t=String(e??"").trim();return Fr.test(t)?t:""}function oe(e){return{...e,avatarDataUri:Qe(e.avatarDataUri),tracks:e.tracks.map(t=>({...t,languageColor:kt(t.languageColor,"#38bdf8")})),genres:e.genres.map(t=>({...t,color:kt(t.color,"#38bdf8")}))}}function Je(e,t){let i=re(e,t),r=xt(t);return!r||t.templateId==="valorant"&&r.font.scope!=="full"?i:ae(i,r.font)}function K(e){switch(e){case"github":return{label:"GitHub",upperLabel:"GITHUB",code:"GH",width:136,isPrimary:!0};case"website":return{label:"Website",upperLabel:"WEBSITE",code:"WB",width:142,isPrimary:!1};case"linkedin":return{label:"LinkedIn",upperLabel:"LINKEDIN",code:"IN",width:148,isPrimary:!1};case"twitter":return{label:"X",upperLabel:"X",code:"X",width:102,isPrimary:!1};case"email":return{label:"Email",upperLabel:"EMAIL",code:"EM",width:126,isPrimary:!1}}}function me(e,t){let i=K(t).width,r=36;switch(e){case"mixtape":case"solar":case"galaxy":return{width:i,height:r};case"holo":return{width:i-4,height:r};case"metro":return{width:i+12,height:r};case"circuit":case"anime":case"valorant":case"gtavi":return{width:i+6,height:r};default:return{width:i+4,height:r}}}function Hr(e,t,i){return`<g transform="translate(${e}, ${t}) scale(0.667)">
    <path fill="${i}" fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </g>`}function Ur(e,t,i){return`<g transform="translate(${e}, ${t}) scale(0.667)" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19" />
    <path d="M12 2.5a14.5 14.5 0 0 1 3.8 9.5 14.5 14.5 0 0 1-3.8 9.5 14.5 14.5 0 0 1-3.8-9.5A14.5 14.5 0 0 1 12 2.5z" />
  </g>`}function Wr(e,t,i){return`<g transform="translate(${e}, ${t}) scale(0.667)">
    <path fill="${i}" d="M4.98 3.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2zM3.2 9h3.56v11.5H3.2V9zm5.8 0h3.41v1.57h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.44V20.5h-3.56v-5.6c0-1.34-.02-3.06-1.86-3.06-1.86 0-2.15 1.46-2.15 2.96v5.7H9V9z" />
  </g>`}function Zr(e,t,i){return`<g transform="translate(${e}, ${t}) scale(0.667)">
    <path fill="${i}" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </g>`}function jr(e,t,i){return`<g transform="translate(${e}, ${t}) scale(0.667)" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3.5 6.5L12 13l8.5-6.5" />
  </g>`}function J(e,t,i,r){switch(e){case"github":return Hr(t,i,r);case"website":return Ur(t,i,r);case"linkedin":return Wr(t,i,r);case"twitter":return Zr(t,i,r);case"email":return jr(t,i,r)}}function ti(e,t,i){return`<g transform="translate(${e}, ${t})" fill="none" stroke="${i}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 8L8 1" />
    <path d="M3 1h5v5" />
  </g>`}function Q(e){return{"link-github.svg":e("github"),"link-website.svg":e("website"),"link-linkedin.svg":e("linkedin"),"link-twitter.svg":e("twitter"),"link-email.svg":e("email")}}function Yr(e,t){let i=$t[e.themeId]||$t.classic,r=K(t),a=r.upperLabel,o=r.width,l=36,s=r.isPrimary?i.stripe2:i.barFill,f=J(t,20,10,i.cardInk);return`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${l}" viewBox="0 0 ${o} ${l}" role="img" aria-label="${r.label}">
  <rect x="1.5" y="1.5" width="${o-3}" height="${l-3}" rx="7" fill="${i.cardPaper}" stroke="${i.cardDivider}" stroke-width="1.5" />
  <rect x="6" y="7" width="3.5" height="22" rx="1.75" fill="${s}" />
  <rect x="11" y="7" width="1.8" height="22" rx="0.9" fill="${i.stripe1}" opacity="0.7" />
  <line x1="12" y1="${l-3.5}" x2="${o-12}" y2="${l-3.5}" stroke="${i.cardDivider}" stroke-width="0.9" opacity="0.7" />
  ${f}
  <text x="43" y="22.5" font-family="${n}" font-size="11.5" font-weight="700" letter-spacing="0.9" fill="${i.cardInk}">${a}</text>
  <polygon points="${o-19},14.5 ${o-19},21.5 ${o-13},18" fill="${s}" />
</svg>`}function Vr(e,t){let i=K(t),r=e.holoStyleId==="pearl-foil",a=i.label,o=i.width-4,l=36,s=`holo-btn-border-${t}`,f=`holo-btn-sheen-${t}`,g=`holo-btn-clip-${t}`,h=r?i.isPrimary?"#7c3aed":"#0284c7":i.isPrimary?"#c084fc":"#38bdf8",d=r?"#fbfaf7":"#100e1c",$=r?"#181526":"#f8fafc",x=r?i.isPrimary?"#8b5cf6":"#0ea5e9":i.isPrimary?"#c084fc":"#38bdf8",p=r?i.isPrimary?"#0ea5e9":"#10b981":i.isPrimary?"#38bdf8":"#34d399",y=r?i.isPrimary?"#ec4899":"#8b5cf6":i.isPrimary?"#f472b6":"#c084fc",m=r?"#a78bfa":"#ffffff",b=J(t,16,10,$),w=e.animateReels?`<style>
    @keyframes holoBtnSweep {
      0%, 100% { transform: translateX(-110px); opacity: 0.12; }
      50% { transform: translateX(130px); opacity: 0.32; }
    }
    .btn-sheen { animation: holoBtnSweep 5.5s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${l}" viewBox="0 0 ${o} ${l}" role="img" aria-label="${a}">
  <defs>
    <linearGradient id="${s}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${x}" />
      <stop offset="50%" stop-color="${p}" />
      <stop offset="100%" stop-color="${y}" />
    </linearGradient>
    <linearGradient id="${f}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${m}" stop-opacity="0" />
      <stop offset="50%" stop-color="${m}" stop-opacity="${r?"0.28":"0.7"}" />
      <stop offset="100%" stop-color="${m}" stop-opacity="0" />
    </linearGradient>
    <clipPath id="${g}">
      <rect x="2" y="2" width="${o-4}" height="${l-4}" rx="8" />
    </clipPath>
  </defs>
  ${w}
  <rect x="1.5" y="1.5" width="${o-3}" height="${l-3}" rx="8.5" fill="${d}" stroke="url(#${s})" stroke-width="1.5" />
  <g clip-path="url(#${g})">
    <rect x="0" y="0" width="${o}" height="15" fill="#ffffff" opacity="${r?"0.6":"0.04"}" />
    <polygon class="btn-sheen" points="0,0 26,0 10,${l} -16,${l}" fill="url(#${f})" opacity="${r?"0.24":"0.18"}" />
  </g>
  ${b}
  <text x="39" y="22.5" font-family="${C}" font-size="12.5" font-weight="700" fill="${$}">${a}</text>
  ${ti(o-21,13.5,h)}
</svg>`}function _r(e,t){let i=K(t),r=e.metroStyleId==="daylight-map",a=i.label,o=i.code,l=t==="github"?0:t==="website"?1:t==="linkedin"?2:t==="twitter"?3:4,s=["#3b82f6","#22c55e","#f59e0b","#a855f7","#06b6d4"],f=xe(e),g=kt(i.isPrimary&&f?f.color:e.genres[l]?.color||s[l],s[l]),h=i.width+12,d=36,$=r?"#fbfaf6":"#0f141e",x=r?"#d8d2c6":"#28354a",p=r?"#334155":"#e2e8f0",y=r?"#141923":"#f1f5f9",m=r?"#ffffff":"#0a0e16",b=J(t,39,10,p);return`<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${d}" viewBox="0 0 ${h} ${d}" role="img" aria-label="${a}">
  <rect x="1.5" y="1.5" width="${h-3}" height="${d-3}" rx="6.5" fill="${$}" stroke="${x}" stroke-width="1.4" />
  <rect x="1.5" y="1.5" width="${h-3}" height="3" rx="1.5" fill="${g}" />
  <rect x="9" y="10.5" width="23" height="16" rx="3.5" fill="${g}" />
  <text x="20.5" y="21.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" fill="${m}">${o}</text>
  ${b}
  <text x="61" y="22.5" font-family="${C}" font-size="12.5" font-weight="700" fill="${y}">${a}</text>
  <path d="M${h-18} 14.5 L${h-13.5} 18.5 L${h-18} 22.5" fill="none" stroke="${g}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
</svg>`}function Kr(e,t){let i=K(t),r=e.solarStyleId==="observatory-chart",a=i.label,o=i.width,l=36,s=`solar-btn-border-${t}`,f=`solar-btn-glow-${t}`,g=r?i.isPrimary?"#b87324":"#2e5c8a":i.isPrimary?"#fbbf24":"#38bdf8",h=r?i.isPrimary?"#8c5620":"#4a6b8a":i.isPrimary?"#f59e0b":"#818cf8",d=r?"#faf7ef":"#090d1a",$=r?"#162033":"#f8fafc",x=r?"#1e293b":i.isPrimary?"#fffbeb":"#f0f9ff",p=r?"#8b7a5e":"#e2e8f0",y=J(t,18,10,x),m=e.animateReels?`<style>
    @keyframes solarPulse {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    .orb-dot { animation: solarPulse 3.2s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${l}" viewBox="0 0 ${o} ${l}" role="img" aria-label="${a}">
  <defs>
    <linearGradient id="${s}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${g}" stop-opacity="${r?"0.78":"0.85"}" />
      <stop offset="100%" stop-color="${h}" stop-opacity="${r?"0.42":"0.45"}" />
    </linearGradient>
    <radialGradient id="${f}" cx="22%" cy="50%" r="60%">
      <stop offset="0%" stop-color="${g}" stop-opacity="${r?"0.12":"0.22"}" />
      <stop offset="100%" stop-color="${g}" stop-opacity="0" />
    </radialGradient>
  </defs>
  ${m}
  <rect x="1.5" y="1.5" width="${o-3}" height="${l-3}" rx="18" fill="${d}" stroke="url(#${s})" stroke-width="1.4" />
  <rect x="2" y="2" width="${o-4}" height="${l-4}" rx="17" fill="url(#${f})" />
  <circle cx="${o-32}" cy="9" r="0.9" fill="${p}" opacity="0.55" />
  <circle cx="${o-14}" cy="26" r="0.7" fill="${g}" opacity="0.65" />
  <circle cx="11" cy="25" r="0.7" fill="${p}" opacity="0.45" />
  ${y}
  <text x="41" y="22.5" font-family="${C}" font-size="12.5" font-weight="700" fill="${$}">${a}</text>
  <circle cx="${o-18}" cy="18" r="6" fill="none" stroke="${g}" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.65" />
  <circle class="orb-dot" cx="${o-18}" cy="18" r="2.6" fill="${g}" />
</svg>`}function qr(e,t){let i=K(t),r=e.galaxyStyleId==="solar-dust",a=e.galaxyStyleId==="celestial-ivory",o=i.label,l=i.width,s=36,f=`galaxy-btn-border-${t}`,g=`galaxy-btn-glow-${t}`,h=a?i.isPrimary?"#4f46e5":"#0284c7":r?i.isPrimary?"#e0a458":"#c96f53":i.isPrimary?"#818cf8":"#38bdf8",d=a?i.isPrimary?"#6366f1":"#0d9488":r?i.isPrimary?"#c96f53":"#d49a6a":i.isPrimary?"#38bdf8":"#34d399",$=a?"#f8f6f0":r?"#16110e":"#070b1a",x=a?"#a5b4fc":r?"#f5d9b2":"#c7d2fe",p=a?"#475569":r?"#f3dfc1":"#e0e7ff",y=a?"#6366f1":r?"#d8a47f":"#93c5fd",m=a?"#0f172a":r?"#faf5ee":"#f8fafc",b=a?"#1e293b":r?"#faf5ee":i.isPrimary?"#eef2ff":"#ecfeff",w=J(t,18,10,b),S=e.animateReels?`<style>
    @keyframes galaxyStarPulse {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }
    .g-star { animation: galaxyStarPulse 3s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${s}" viewBox="0 0 ${l} ${s}" role="img" aria-label="${o}">
  <defs>
    <linearGradient id="${f}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${x}" stop-opacity="0.72" />
      <stop offset="50%" stop-color="${h}" stop-opacity="0.82" />
      <stop offset="100%" stop-color="${d}" stop-opacity="0.55" />
    </linearGradient>
    <radialGradient id="${g}" cx="50%" cy="0%" r="85%">
      <stop offset="0%" stop-color="${h}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${$}" stop-opacity="0" />
    </radialGradient>
  </defs>
  ${S}
  <rect x="1.5" y="1.5" width="${l-3}" height="${s-3}" rx="18" fill="${$}" stroke="url(#${f})" stroke-width="1.4" />
  <rect x="2" y="2" width="${l-4}" height="${s-4}" rx="17" fill="url(#${g})" />
  <circle cx="${l-28}" cy="10" r="0.9" fill="${p}" opacity="0.7" />
  <circle cx="${l-14}" cy="24" r="0.8" fill="${d}" opacity="0.65" />
  <circle cx="12" cy="25" r="0.75" fill="${y}" opacity="0.5" />
  ${w}
  <text x="41" y="22.5" font-family="${C}" font-size="12.5" font-weight="700" fill="${m}">${o}</text>
  <path class="g-star" d="M${l-17} 13 L${l-15.6} 16.6 L${l-12} 18 L${l-15.6} 19.4 L${l-17} 23 L${l-18.4} 19.4 L${l-22} 18 L${l-18.4} 16.6 Z" fill="${h}" />
</svg>`}function Xr(e,t){let i=K(t),r=e.pixelStyleId==="amber-crt",a=e.pixelStyleId==="sunlit-studio",o=i.upperLabel,l=i.width+4,s=36,f=a?i.isPrimary?"#15803d":"#0284c7":r?i.isPrimary?"#e5a54b":"#d97757":i.isPrimary?"#4ade80":"#38bdf8",g=a?"#faf7f0":r?"#161311":"#11151d",h=a?"#cfc5b2":r?"#382f28":"#2c374b",d=a?"#1c1917":r?"#faf4ec":"#f8fafc",$=J(t,24,10,d),x=e.animateReels?`<style>
    @keyframes pxCursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0.2; }
    }
    .px-blink { animation: pxCursorBlink 1.2s steps(1) infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${s}" viewBox="0 0 ${l} ${s}" role="img" aria-label="${i.label}">
  ${x}
  <rect x="1.5" y="1.5" width="${l-3}" height="${s-3}" rx="4" fill="${g}" stroke="${h}" stroke-width="1.5" />
  <rect x="4" y="4" width="4" height="4" fill="${f}" />
  <rect x="${l-8}" y="${s-8}" width="4" height="4" fill="${f}" opacity="0.65" />
  <text x="11" y="22.5" font-family="${n}" font-size="12" font-weight="800" fill="${f}">&gt;</text>
  ${$}
  <text x="46" y="22.5" font-family="${n}" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="${d}">${o}</text>
  <rect class="px-blink" x="${l-17}" y="13.5" width="5" height="10" fill="${f}" />
</svg>`}function Qr(e,t){let i=K(t),r=e.signalStyleId==="radar-emerald",a=e.signalStyleId==="daylight-telemetry",o=i.upperLabel,l=i.width+4,s=36,f=a?i.isPrimary?"#2563eb":"#0284c7":r?i.isPrimary?"#34d399":"#5eead4":i.isPrimary?"#60a5fa":"#38bdf8",g=a?"#ffffff":r?"#071411":"#070b18",h=a?"#cbd7ea":r?"#193d32":"#22355f",d=a?"#93b4e8":r?"#225949":"#2d4780",$=a?"#1e293b":r?"#d1fae5":"#e2e8f0",x=a?"#0f172a":r?"#ecfdf5":"#f1f5f9",p=J(t,16,10,$),y=e.animateReels?`<style>
    @keyframes sigDotPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .sig-dot { animation: sigDotPulse 2.6s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${s}" viewBox="0 0 ${l} ${s}" role="img" aria-label="${i.label}">
  ${y}
  <rect x="1.5" y="1.5" width="${l-3}" height="${s-3}" rx="10" fill="${g}" stroke="${h}" stroke-width="1.35" />
  <line x1="12" y1="2" x2="${l-12}" y2="2" stroke="${f}" stroke-opacity="0.45" stroke-width="1" />
  ${p}
  <text x="40" y="22.5" font-family="${n}" font-size="11" font-weight="700" letter-spacing="1.4" fill="${x}">${o}</text>
  <circle cx="${l-18}" cy="18" r="5.5" fill="none" stroke="${d}" stroke-width="1" stroke-dasharray="2 2" />
  <circle class="sig-dot" cx="${l-18}" cy="18" r="2.5" fill="${f}" />
</svg>`}function Jr(e,t){let i=K(t),r=(e.circuitStyleId||"cyberpunk")==="cyberpunk",a=e.circuitStyleId==="ceramic-pcb",o=i.upperLabel,l=i.width+6,s=36,f=r?i.isPrimary?"#ff2e97":"#42e8e0":a?"#0b8a87":"#42e8e0",g=r?i.isPrimary?"#42e8e0":"#facc15":f,h=r?"#080614":a?"#f3f6fa":"#090d14",d=a?"#0f172a":"#f4f5f9",$=a?"#c5d2e0":"#1d4450",x=`cb-btn-grad-${t}`,p=J(t,20,10,d),y=e.animateReels?`<style>
    @keyframes cbPadPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .cb-pad { animation: cbPadPulse 2.4s ease-in-out infinite; }
  </style>`:"",m=`8,1.5 ${l-1.5},1.5 ${l-1.5},${s-8} ${l-8},${s-1.5} 1.5,${s-1.5} 1.5,8`;return r?`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${s}" viewBox="0 0 ${l} ${s}" role="img" aria-label="${i.label}">
  <defs>
    <linearGradient id="${x}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${f}" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="${g}" />
    </linearGradient>
  </defs>
  ${y}
  <polygon points="${m}" fill="${h}" stroke="url(#${x})" stroke-width="1.5" />
  <rect x="6" y="8" width="3" height="20" rx="1" fill="${f}" />
  ${p}
  <text x="44" y="22.5" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.4" fill="#f8fafc">${o}</text>
  <circle cx="${l-18}" cy="18" r="5" fill="none" stroke="${g}" stroke-width="1" opacity="0.65" />
  <circle class="cb-pad" cx="${l-18}" cy="18" r="2.4" fill="${g}" />
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${s}" viewBox="0 0 ${l} ${s}" role="img" aria-label="${i.label}">
  ${y}
  <polygon points="${m}" fill="${h}" stroke="${$}" stroke-width="1.4" />
  <path d="M2 12 L9 12 L13 8" fill="none" stroke="${f}" stroke-width="1.2" opacity="0.7" />
  <path d="M${l-2} ${s-12} L${l-9} ${s-12} L${l-13} ${s-8}" fill="none" stroke="${f}" stroke-width="1.2" opacity="0.7" />
  <circle cx="13" cy="8" r="1.7" fill="${f}" />
  <circle cx="${l-13}" cy="${s-8}" r="1.7" fill="${f}" opacity="0.75" />
  ${p}
  <text x="44" y="22.5" font-family="${n}" font-size="11" font-weight="700" letter-spacing="1.4" fill="${d}">${o}</text>
  <circle cx="${l-18}" cy="18" r="5" fill="none" stroke="${f}" stroke-width="1" opacity="0.55" />
  <circle class="cb-pad" cx="${l-18}" cy="18" r="2.3" fill="${f}" />
</svg>`}function ta(e,t){let i=K(t),r=e.animeStyleId==="manga-ink",a=i.upperLabel,o=i.width+6,l=36,s=r?"#f7f4ec":"#0c0e21",f=r?"#141416":"#342c5c",g=r?"#dc2626":i.isPrimary?"#f43f5e":"#f9a8d4",h=r?"#141416":"#faf7ff",d=`8,1.5 ${o-1.5},1.5 ${o-1.5},${l-8} ${o-8},${l-1.5} 1.5,${l-1.5} 1.5,8`,$=J(t,20,10,h);return`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${l}" viewBox="0 0 ${o} ${l}" role="img" aria-label="${i.label}">
  <polygon points="${d}" fill="${s}" stroke="${f}" stroke-width="${r?"2":"1.4"}" />
  <rect x="6" y="7" width="3.5" height="22" rx="1" fill="${g}" />
  ${$}
  <text x="44" y="22.5" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.4" fill="${h}">${a}</text>
  <path d="M ${o-18} 13.5 C ${o-14} 11.5, ${o-10} 15, ${o-12} 19 C ${o-14.5} 22, ${o-19} 20.5, ${o-18} 13.5 Z" fill="${g}" />
</svg>`}function ea(e,t,i){if(e.valorantStyleId==="rank-edition")switch(t){case"github":return i.primary;case"website":return i.secondary;case"linkedin":return i.id==="platinum"||i.id==="silver"?"#d9a944":"#56a8e8";case"twitter":return i.id==="gold"||i.id==="radiant"||i.id==="bronze"?"#34bd8b":i.gold;case"email":return i.id==="diamond"?"#dc4b66":"#a97be8"}if(e.valorantStyleId==="radianite-light")switch(t){case"github":return"#df3646";case"website":return"#0f8b7d";case"linkedin":return"#2b6cb0";case"twitter":return"#b7791f";case"email":return"#744ea8"}switch(t){case"github":return"#ff4655";case"website":return"#2ee8c2";case"linkedin":return"#56a8e8";case"twitter":return"#e5b94c";case"email":return"#a97be8"}}function ia(e,t){let i=K(t),r=e.valorantStyleId==="rank-edition",a=e.valorantStyleId==="radianite-light",o=rt(e),l=i.upperLabel,s=i.width+6,f=36,g=r?o.bg:a?"#ece8e1":"#0f1923",h=r?o.borderStrong:a?"#0f1923":"#364f69",d=ea(e,t,o),$=r?o.ink:a?"#0f1923":"#ece8e1",x=`8,1.5 ${s-1.5},1.5 ${s-1.5},${f-8} ${s-8},${f-1.5} 1.5,${f-1.5} 1.5,8`,p=J(t,20,10,$);return`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${f}" viewBox="0 0 ${s} ${f}" role="img" aria-label="${i.label}">
  <polygon points="${x}" fill="${g}" stroke="${h}" stroke-width="${a?"1.6":"1.4"}" />
  <rect x="6" y="7" width="3.5" height="22" fill="${d}" />
  ${p}
  <text x="44" y="22.5" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.5" fill="${$}">${l}</text>
  <polygon points="${s-16},13.5 ${s-11.5},18 ${s-16},22.5 ${s-20.5},18" fill="${d}" />
</svg>`}function ra(e,t){let i=K(t),r=e.gtaViStyleId==="leonida-night",a=e.gtaViStyleId==="ocean-drive-day",o=i.upperLabel,l=i.width+6,s=36,f=a?"#faf4ec":r?"#111420":"#181322",g=a?"#dcd0c0":r?"#2a3044":"#3a2e4c",h=a?i.isPrimary?"#d93d76":"#0d8a9c":i.isPrimary?r?"#c9648e":"#d47096":r?"#5cb3c4":"#68b5c2",d=a?"#1a1c28":"#f1ecf2",$=a?"#b87a14":"#d9b16e",x=J(t,20,10,d);return`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${s}" viewBox="0 0 ${l} ${s}" role="img" aria-label="${i.label}">
  <rect x="1.5" y="1.5" width="${l-3}" height="${s-3}" rx="7.5" fill="${f}" stroke="${g}" stroke-width="1.4" />
  <rect x="6" y="7" width="3.5" height="22" rx="1.5" fill="${h}" />
  ${x}
  <text x="44" y="22.5" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.5" fill="${d}">${o}</text>
  <polygon points="${l-16},12.2 ${l-14.3},16.1 ${l-10.2},16.4 ${l-13.3},19.1 ${l-12.4},23.2 ${l-16},21 ${l-19.6},23.2 ${l-18.7},19.1 ${l-21.8},16.4 ${l-17.7},16.1" fill="${$}" />
</svg>`}function aa(e,t){let i=K(e),r=i.upperLabel,a=i.width+4,o=36,l=J(e,20,10,t.ink);return`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${o}" viewBox="0 0 ${a} ${o}" role="img" aria-label="${i.label}">
  <rect x="1.5" y="1.5" width="${a-3}" height="${o-3}" rx="${t.rx}" fill="${t.bg}" stroke="${t.border}" stroke-width="${t.borderWidth??1.4}" />
  <rect x="6" y="7" width="3.5" height="22" rx="1" fill="${t.accent}" />
  ${l}
  <text x="44" y="22.5" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.4" fill="${t.ink}">${r}</text>
  ${ti(a-21,13.5,t.accent)}
</svg>`}function X(e){return Q(t=>aa(t,{bg:e.bg,border:e.border,ink:e.ink,rx:e.rx,borderWidth:e.borderWidth,accent:t==="github"?e.primaryAccent:e.secondaryAccent}))}function oa(e){if(e.templateId==="chrono"){let t=e.chronoStyleId==="ivory-dial";return X({bg:t?"#f5f2ea":"#12151a",border:t?"#d5cfc0":"#2a313c",ink:t?"#1a1e24":"#eceef2",rx:6,primaryAccent:t?"#a34a3c":"#c8685a",secondaryAccent:t?"#4a6482":"#7ea2c6"})}if(e.templateId==="ukiyoe"){let t=e.ukiyoeStyleId==="sumi-indigo";return X({bg:t?"#101824":"#f4eee1",border:t?"#2d4059":"#c8bea8",ink:t?"#ede6d8":"#1d2430",rx:4,primaryAccent:t?"#c9624c":"#b84735",secondaryAccent:t?"#7da6c2":"#2d4d6e"})}if(e.templateId==="cad"){let t=e.cadStyleId==="graphite-vellum";return X({bg:t?"#f4f2ec":"#12263d",border:t?"#c4c0b4":"#355982",ink:t?"#1e242b":"#e8f1fa",rx:2,borderWidth:1.5,primaryAccent:t?"#30557a":"#7ec4e8",secondaryAccent:t?"#b46238":"#e09f45"})}if(e.templateId==="botanical"){let t=e.botanicalStyleId==="night-conservatory";return X({bg:t?"#111814":"#f5f0e6",border:t?"#2d4034":"#cfc5b2",ink:t?"#e8e4d8":"#222b24",rx:6,primaryAccent:t?"#7aa885":"#4a6e54",secondaryAccent:t?"#c89b6e":"#9c6644"})}if(e.templateId==="cinema"){let t=e.cinemaStyleId==="daylight-contact",i=e.cinemaStyleId==="warm-kodak";return X({bg:t?"#f5f1e8":i?"#191410":"#121316",border:t?"#c7bca8":i?"#3f3227":"#2b2e35",ink:t?"#1a1816":i?"#f0e6d8":"#eceef0",rx:5,primaryAccent:t?"#b56e1e":i?"#d89b52":"#c2b59b",secondaryAccent:t?"#8f3a2e":i?"#c46c52":"#8d99ae"})}if(e.templateId==="aviation"){let t=e.aviationStyleId==="lounge-cream";return X({bg:t?"#f4efe6":"#10151c",border:t?"#cfc6b6":"#273447",ink:t?"#18212d":"#eef2f6",rx:6,primaryAccent:t?"#b85c38":"#e09a4b",secondaryAccent:t?"#2b557a":"#6ea8cf"})}if(e.templateId==="f1"){let t=e.f1StyleId==="paddock-white",i=e.f1StyleId==="heritage-racing";return X({bg:t?"#f4f6f8":i?"#0d1d17":"#0d1015",border:t?"#cfd6df":i?"#294c3f":"#27303f",ink:t?"#111827":i?"#ede6d6":"#f0f3f7",rx:6,primaryAccent:t?"#d62828":"#d93838",secondaryAccent:t?"#7c3aed":i?"#d4a853":"#9d6de8"})}if(e.templateId==="classicos"){let t=e.classicOsStyleId==="phosphor-crt";return X({bg:t?"#121a17":"#faf8f3",border:t?"#5bb894":"#18181b",ink:t?"#d7f2e5":"#18181b",rx:2,borderWidth:1.6,primaryAccent:t?"#6ee7b7":"#18181b",secondaryAccent:t?"#d9a45b":"#4f46e5"})}if(e.templateId==="vinyl"){let t=e.vinylStyleId==="studio-ivory",i=e.vinylStyleId==="midnight-pressing";return X({bg:t?"#f5f0e7":i?"#0e1116":"#19130f",border:t?"#d3c8b6":i?"#2b3444":"#45352a",ink:t?"#1c1917":i?"#edf0f5":"#f0e8dc",rx:8,primaryAccent:t?"#b5632f":i?"#6da8c9":"#c9854b",secondaryAccent:t?"#8c4b22":i?"#a7c6d9":"#dfb384"})}if(e.templateId==="grimoire"){let t=e.grimoireStyleId==="parchment-ink";return X({bg:t?"#efe7d6":"#111015",border:t?"#8f7754":"#473d2c",ink:t?"#211a14":"#eae3d4",rx:5,primaryAccent:t?"#8c6525":"#c8a45d",secondaryAccent:t?"#9e3832":"#b84b47"})}if(e.templateId==="broadsheet"){let t=e.broadsheetStyleId==="noir-edition";return X({bg:t?"#121214":"#f3eee4",border:t?"#e8e3d9":"#171614",ink:t?"#ece7dd":"#171614",rx:3,borderWidth:1.5,primaryAccent:t?"#c95649":"#b83c2f",secondaryAccent:t?"#ece7dd":"#171614"})}if(e.templateId==="apollo"){let t=e.apolloStyleId==="mission-manual",i=e.apolloStyleId==="blueprint";return X({bg:t?"#f4f1e8":i?"#10223b":"#0f141a",border:t?"#c7bfae":i?"#35598a":"#2b3847",ink:t?"#182230":i?"#ebf2fa":"#edf1f5",rx:6,primaryAccent:t?"#c2591e":i?"#e07a47":"#e09f45",secondaryAccent:t?"#1d5b7a":i?"#7ec4e8":"#52b2bf"})}return e.templateId==="gtavi"?Q(t=>ra(e,t)):e.templateId==="valorant"?Q(t=>ia(e,t)):e.templateId==="anime"?Q(t=>ta(e,t)):e.templateId==="circuit"?Q(t=>Jr(e,t)):e.templateId==="signal"?Q(t=>Qr(e,t)):e.templateId==="pixel"?Q(t=>Xr(e,t)):e.templateId==="galaxy"?Q(t=>qr(e,t)):e.templateId==="solar"?Q(t=>Kr(e,t)):e.templateId==="metro"?Q(t=>_r(e,t)):e.templateId==="holo"?Q(t=>Vr(e,t)):Q(t=>Yr(e,t))}function ue(e){let t=oe(e),i=oa(t),r=xt(t),a=!!(r&&!r.font.skipLinkButtons),o=l=>{let s=re(l,t);return a&&r?ae(s,r.font,{isLinkButton:!0}):s};return{"link-github.svg":o(i["link-github.svg"]),"link-website.svg":o(i["link-website.svg"]),"link-linkedin.svg":o(i["link-linkedin.svg"]),"link-twitter.svg":o(i["link-twitter.svg"]),"link-email.svg":o(i["link-email.svg"])}}function be(e){return String(e||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function pt(e,t,i,r,a){let o=be(i);return r?a==="github-toggle"?[`  <img src="./${e}/dark/${t}#gh-dark-mode-only" alt="${o}" width="100%" />`,`  <img src="./${e}/light/${t}#gh-light-mode-only" alt="${o}" width="100%" />`].join(`
`):["  <picture>",`    <source media="(prefers-color-scheme: dark)" srcset="./${e}/dark/${t}" />`,`    <source media="(prefers-color-scheme: light)" srcset="./${e}/light/${t}" />`,`    <img src="./${e}/dark/${t}" alt="${o}" width="100%" />`,"  </picture>"].join(`
`):`  <img src="./${e}/${t}" alt="${o}" width="100%" />`}function na(e,t){let i=!!t.adaptiveColorScheme;return bt(t).map(r=>{let a=be(r.href),o=be(r.label),{width:l,height:s}=me(t.templateId,r.kind);return i?`  <a href="${a}"><img src="./${e}/dark/${r.filename}#gh-dark-mode-only" alt="${o}" width="${l}" height="${s}" /><img src="./${e}/light/${r.filename}#gh-light-mode-only" alt="${o}" width="${l}" height="${s}" /></a>`:`  <a href="${a}"><img src="./${e}/${r.filename}" alt="${o}" width="${l}" height="${s}" /></a>`}).join(`&nbsp;&nbsp;
`)}function ei(e,t,i){let r=i.filter(l=>ft(t,l.file));if(r.length===0)return"";let a=!!t.adaptiveColorScheme,o=t.adaptiveColorStrategy??"github-toggle";return`<p align="center">
${r.map(l=>pt(e,l.file,l.alt,a,o)).join(`<br /><br />
`)}
</p>`}function ii(e,t){t.workflow?.showLastUpdated&&e.push(`<p align="center">
  <sub>Auto-updated via GitHub Actions \xB7 Last synced ${ge(t)}</sub>
</p>`)}function ri(e){let t=F[e.templateId],{folder:i}=t,r=!!e.adaptiveColorScheme,a=e.adaptiveColorStrategy??"github-toggle",o=na(i,e),l=Object.keys(t.svgMeta),s=he(e,l);if(e.templateId==="galaxy"){let $=[`<h1 align="center">${e.displayName}</h1>`,`<p align="center">${e.bio}</p>`],x=!1,p=()=>{x||(x=!0,$.push(`<p align="center">
  <strong>${e.repoCount.toLocaleString()}</strong> public repositories, <strong>${e.totalStars.toLocaleString()}</strong> stars, <strong>${e.totalContributions.toLocaleString()}</strong> contributions in the last year, a longest streak of <strong>${e.longestStreak}</strong> days and <strong>${e.followers.toLocaleString()}</strong> followers.
</p>`))};for(let y of s){if(!ft(e,y)){y==="galaxy-hero.svg"&&p();continue}y==="galaxy-hero.svg"?($.push(`<p align="center">
${pt(i,y,`${e.displayName} Repo Galaxy`,r,a)}
</p>`),p()):y==="galaxy-projects.svg"?$.push("## Brightest stars",`<p align="center">
${pt(i,y,"Brightest Stars \u2014 Projects List",r,a)}
</p>`):y==="galaxy-elements.svg"?$.push("## Elements",`<p align="center">
${pt(i,y,"Elements \u2014 Language Stack",r,a)}
</p>`):y==="galaxy-transmission.svg"&&$.push("## Transmission",`<p align="center">
${pt(i,y,"Transmission",r,a)}
</p>`)}return p(),$.push(`<p align="center">
${o}
</p>`),$.push(`<p align="center">
  <sub>${e.displayName} \xB7 Repo galaxy</sub>
</p>`),ii($,e),`${$.join(`

`)}
`}let f=l[0],g=t.heroCaption?t.heroCaption(e):"",h=t.footerCaption?t.footerCaption(e):"",d=[];if(g){let $=[],x=()=>{if($.length===0)return;let p=ei(i,e,$);p&&d.push(p),$=[]};for(let p of s)ft(e,p)&&(p===f?(x(),d.push(`<p align="center">
${pt(i,p,`${e.displayName} ${t.svgMeta[p]?.title||t.label}`,r,a)}
</p>`),d.push(`<p align="left">
  <sub>${g}</sub>
</p>`)):$.push({file:p,alt:t.svgMeta[p]?.title||p}));x()}else{let $=ei(i,e,s.map(x=>({file:x,alt:x===f?`${e.displayName} ${t.svgMeta[x]?.title||t.label}`:t.svgMeta[x]?.title||x})));$&&d.push($)}return d.push(`<p align="center">
${o}
</p>`),h&&d.push(`<p align="center">
  <sub>${h}</sub>
</p>`),ii(d,e),`${d.join(`

`)}
`}function Ct(e){return e==="manga-ink"?{isInk:!0,skyTop:"#f7f4ec",skyMid:"#f2ede1",skyBot:"#ebe4d4",cardBg:"#f7f4ec",cardAlt:"#efeae0",panelBg:"#ffffff",border:"#141416",borderSubtle:"#c8c0b0",inkRule:"#141416",heading:"#111113",body:"#2c2c30",muted:"#5c5852",primary:"#dc2626",secondary:"#141416",gold:"#b45309",petalA:"#dc2626",petalB:"#141416",fujiFill:"#242428",fujiSnow:"#f7f4ec",cityFill:"#18181b",cityWin:"#f7f4ec",toriiFill:"#dc2626",toriiDark:"#991b1b",moonFill:"#dc2626",screentoneDot:"#141416",screentoneOpacity:"0.11",heatmap:["#ebe5d8","#d4cdc0","#969087","#3f3d3a","#dc2626"],heatmapBorder:"#cfc7b8",barTrack:"#e3dcd0",barColors:["#141416","#dc2626","#27272a","#b91c1c","#3f3f46","#991b1b"]}:{isInk:!1,skyTop:"#090b1c",skyMid:"#141332",skyBot:"#29173d",cardBg:"#0c0e21",cardAlt:"#131530",panelBg:"#151735",border:"#342c5c",borderSubtle:"#252147",inkRule:"#4a3d7a",heading:"#faf7ff",body:"#d8d2eb",muted:"#988eb8",primary:"#f43f5e",secondary:"#f9a8d4",gold:"#fbbf24",petalA:"#f9a8d4",petalB:"#fbcfe8",fujiFill:"#1c193f",fujiSnow:"#e9d5ff",cityFill:"#101028",cityWin:"#fbbf24",toriiFill:"#e11d48",toriiDark:"#9f1239",moonFill:"#fef3c7",screentoneDot:"#f9a8d4",screentoneOpacity:"0.07",heatmap:["#141630","#3d1d4f","#8a2356","#f43f5e","#fbcfe8"],heatmapBorder:"#232044",barTrack:"#1c1a3d",barColors:["#f43f5e","#f9a8d4","#fbbf24","#a78bfa","#38bdf8","#fb7185"]}}function ai(e,t,i,r){return`<g transform="translate(${e}, ${t}) rotate(-4)">
    <rect x="0" y="0" width="28" height="28" rx="4" fill="none" stroke="${r}" stroke-width="2" />
    <rect x="3" y="3" width="22" height="22" rx="2" fill="none" stroke="${r}" stroke-width="0.9" opacity="0.7" />
    <text x="14" y="19.5" text-anchor="middle" font-family="${C}" font-size="14" font-weight="900" fill="${r}">${i}</text>
  </g>`}function la(e,t,i,r,a){let o=e%4;return o===0?`<g transform="translate(${t}, ${i})">
      <rect x="0" y="0" width="32" height="32" rx="6" fill="${a}" stroke="${r}" stroke-width="1.3" />
      <path d="M 7 25 L 24 8 L 26 7 L 25 10 L 10 25 Z" fill="${r}" />
      <line x1="8" y1="20" x2="13" y2="25" stroke="${r}" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="22" cy="22" r="2" fill="${r}" opacity="0.65" />
    </g>`:o===1?`<g transform="translate(${t}, ${i})">
      <rect x="0" y="0" width="32" height="32" rx="6" fill="${a}" stroke="${r}" stroke-width="1.3" />
      <g transform="translate(16, 16)" fill="${r}">
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(72)" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(144)" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(216)" />
        <path d="M 0 -2 C -3 -6, -3 -11, 0 -10 C 3 -11, 3 -6, 0 -2 Z" transform="rotate(288)" />
        <circle cx="0" cy="0" r="2.2" fill="${a}" />
      </g>
    </g>`:o===2?`<g transform="translate(${t}, ${i})">
      <rect x="0" y="0" width="32" height="32" rx="6" fill="${a}" stroke="${r}" stroke-width="1.3" />
      <path d="M 16 5 L 19 13 L 27 16 L 19 19 L 16 27 L 13 19 L 5 16 L 13 13 Z" fill="${r}" />
      <circle cx="16" cy="16" r="3" fill="${a}" />
    </g>`:`<g transform="translate(${t}, ${i})">
    <rect x="0" y="0" width="32" height="32" rx="6" fill="${a}" stroke="${r}" stroke-width="1.3" />
    <polygon points="18,5 9,17 15,17 13,27 23,14 17,14" fill="${r}" />
  </g>`}function sa(e){let t=Ct(e.animeStyleId),i=860,r=376,a=e.username.trim()||"developer",o=u(e.displayName.trim()||a,24),l=[e.role.trim(),e.location.trim()].filter(Boolean).join(" \xB7 ")||"Anime Studio Protagonist",s=e.tracks[0]?.name||"main-arc",f=o.split(/\s+/).slice(0,2).map(k=>k[0]?.toUpperCase()||"").join("")||"AN",g=e.animateReels?`<style>
    @keyframes anPetalDriftA {
      0% { transform: translate(0px, -20px) rotate(0deg); opacity: 0; }
      12% { opacity: 0.92; }
      85% { opacity: 0.85; }
      100% { transform: translate(-150px, 270px) rotate(220deg); opacity: 0; }
    }
    @keyframes anPetalDriftB {
      0% { transform: translate(0px, -16px) rotate(25deg); opacity: 0; }
      15% { opacity: 0.85; }
      82% { opacity: 0.8; }
      100% { transform: translate(-190px, 250px) rotate(-190deg); opacity: 0; }
    }
    @keyframes anLanternSway {
      0%, 100% { transform: rotate(-3.2deg); }
      50% { transform: rotate(3.2deg); }
    }
    @keyframes anStarTwinkle {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 1; }
    }
    @keyframes anProgress {
      0% { transform: scaleX(0.18); }
      50% { transform: scaleX(0.84); }
      100% { transform: scaleX(0.18); }
    }
    .an-p1 { animation: anPetalDriftA 9.5s linear infinite; }
    .an-p2 { animation: anPetalDriftB 11.2s linear infinite; }
    .an-lantern { animation: anLanternSway 4.2s ease-in-out infinite; transform-box: fill-box; transform-origin: top center; }
    .an-star { animation: anStarTwinkle 3.2s ease-in-out infinite; }
    .an-bar { animation: anProgress 14s ease-in-out infinite; transform-box: fill-box; transform-origin: left center; }
  </style>`:"",h=[[108,52,4.5,"0s"],[224,38,3.2,"0.7s"],[352,64,4,"1.4s"],[470,42,3.6,"0.3s"],[548,86,4.8,"1.9s"],[296,98,2.8,"1.1s"]],d=t.isInk?`<g stroke="#141416" stroke-opacity="0.14" stroke-width="1.2">
        <line x1="650" y1="0" x2="430" y2="180" />
        <line x1="710" y1="0" x2="495" y2="210" />
        <line x1="780" y1="0" x2="560" y2="230" />
        <line x1="860" y1="20" x2="620" y2="250" />
        <line x1="860" y1="88" x2="650" y2="265" />
        <line x1="590" y1="0" x2="380" y2="140" />
      </g>`:h.map(([k,M,A,L])=>`<path class="an-star" style="animation-delay:${L}" d="M ${k} ${M-A} L ${k+A*.28} ${M-A*.28} L ${k+A} ${M} L ${k+A*.28} ${M+A*.28} L ${k} ${M+A} L ${k-A*.28} ${M+A*.28} L ${k-A} ${M} L ${k-A*.28} ${M-A*.28} Z" fill="#fef3c7" />`).join(""),x=[{x:250,y:12,cls:"an-p1",delay:"0s",fill:t.petalA,scale:1},{x:410,y:20,cls:"an-p2",delay:"1.8s",fill:t.petalB,scale:.88},{x:560,y:8,cls:"an-p1",delay:"3.6s",fill:t.petalA,scale:1.1},{x:700,y:16,cls:"an-p2",delay:"5.1s",fill:t.petalB,scale:.92},{x:820,y:28,cls:"an-p1",delay:"2.4s",fill:t.petalA,scale:.85},{x:320,y:6,cls:"an-p2",delay:"6.8s",fill:t.petalB,scale:.95},{x:640,y:4,cls:"an-p1",delay:"7.5s",fill:t.petalA,scale:.8}].map(k=>`<g transform="translate(${k.x}, ${k.y})">
        <path class="${k.cls}" style="animation-delay:${k.delay}" d="M 0 0 C ${5*k.scale} ${-3*k.scale}, ${11*k.scale} ${1*k.scale}, ${9*k.scale} ${6*k.scale} C ${6*k.scale} ${10*k.scale}, ${-1*k.scale} ${8*k.scale}, 0 0 Z" fill="${k.fill}" opacity="${t.isInk?"0.68":"0.88"}" />
      </g>`).join(""),p=638,y=74,m=176,b=196,w=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="${p}" y="${y}" width="${m}" height="${b}" preserveAspectRatio="xMidYMid slice" clip-path="url(#an-hero-avatar)" />`:`<rect x="${p}" y="${y}" width="${m}" height="${b}" fill="${t.panelBg}" clip-path="url(#an-hero-avatar)" />
       <circle cx="${p+m/2}" cy="${y+86}" r="42" fill="none" stroke="${t.primary}" stroke-width="2" />
       <path d="M ${p+26} ${y+158} L ${p+150} ${y+34}" stroke="${t.primary}" stroke-width="1.6" opacity="0.45" />
       <text x="${p+m/2}" y="${y+98}" text-anchor="middle" font-family="${C}" font-size="36" font-weight="900" fill="${t.heading}">${c(f)}</text>
       <text x="${p+m/2}" y="${y+154}" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${t.primary}">PROTAGONIST</text>`,v=[[280,266,26,62],[310,248,30,80],[344,272,22,56],[370,242,34,86],[408,258,24,70],[436,232,30,96],[470,264,28,64],[502,246,36,82],[542,260,28,68],[574,238,32,90],[610,268,24,60]].map(([k,M,A,L],I)=>{let T=M+10,B=I%2===0?`<rect x="${k+6}" y="${T}" width="4" height="5" fill="${t.cityWin}" opacity="0.7" />
             <rect x="${k+A-10}" y="${T+12}" width="4" height="5" fill="${t.cityWin}" opacity="0.55" />`:`<rect x="${k+8}" y="${T+6}" width="5" height="4" fill="${t.cityWin}" opacity="0.6" />`;return`<rect x="${k}" y="${M}" width="${A}" height="${L}" fill="${t.cityFill}" />${B}`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(o)} Anime Studio Opening Card">
  <defs>
    <linearGradient id="an-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.skyTop}" />
      <stop offset="58%" stop-color="${t.skyMid}" />
      <stop offset="100%" stop-color="${t.skyBot}" />
    </linearGradient>
    <linearGradient id="an-accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.primary}" />
      <stop offset="100%" stop-color="${t.isInk?"#141416":t.gold}" />
    </linearGradient>
    <pattern id="an-screentone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.15" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
    <clipPath id="an-hero-clip">
      <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" />
    </clipPath>
    <clipPath id="an-hero-avatar">
      <polygon points="${p+12},${y} ${p+m},${y} ${p+m},${y+b-12} ${p+m-12},${y+b} ${p},${y+b} ${p},${y+12}" />
    </clipPath>
  </defs>
  ${g}

  <g clip-path="url(#an-hero-clip)">
    <!-- Anime Twilight / Manga Sky Backdrop -->
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#an-sky)" />
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#an-screentone)" />

    <!-- Stars or Manga Speed-Lines -->
    ${d}

    <!-- Rising Moon / Crimson Manga Sun Disc -->
    <circle cx="516" cy="116" r="46" fill="${t.moonFill}" opacity="${t.isInk?"0.92":"0.95"}" />
    ${t.isInk?"":`<circle cx="530" cy="106" r="40" fill="${t.skyMid}" opacity="0.2" />`}

    <!-- Mount Fuji Silhouette -->
    <path d="M 332 328 L 478 188 L 516 188 L 664 328 Z" fill="${t.fujiFill}" />
    <path d="M 454 211 L 478 188 L 516 188 L 540 211 L 522 204 L 508 214 L 496 202 L 481 213 L 467 204 Z" fill="${t.fujiSnow}" />

    <!-- Distant Tokyo Skyline -->
    ${v}

    <!-- Left Shrine Hill & Crisp Vermilion Torii Gate -->
    <path d="M 0 328 L 0 264 Q 94 248 210 286 L 284 328 Z" fill="${t.isInk?"#26262a":"#11102a"}" />
    <g transform="translate(56, 206)">
      <!-- Kasagi (Top Curved Lintel) -->
      <path d="M -8 4 Q 44 -4 96 4 L 92 12 Q 44 6 -4 12 Z" fill="${t.toriiFill}" />
      <rect x="2" y="12" width="84" height="4" fill="${t.toriiDark}" />
      <!-- Nuki (Lower Tie Beam) -->
      <rect x="4" y="24" width="80" height="7" fill="${t.toriiFill}" />
      <!-- Center Gakuzuka Plaque -->
      <rect x="39" y="13" width="10" height="14" fill="${t.toriiDark}" />
      <!-- Two Pillars -->
      <rect x="16" y="14" width="9" height="78" fill="${t.toriiFill}" />
      <rect x="63" y="14" width="9" height="78" fill="${t.toriiFill}" />
      <rect x="14" y="84" width="13" height="8" fill="${t.isInk?"#141416":"#090b1c"}" />
      <rect x="61" y="84" width="13" height="8" fill="${t.isInk?"#141416":"#090b1c"}" />
    </g>

    <!-- Hanging Shrine Wire & Gently Swaying Chochin Lanterns -->
    <path d="M 0 58 Q 220 96 472 52" fill="none" stroke="${t.isInk?"#141416":"#4a3d7a"}" stroke-width="1.3" />
    <g class="an-lantern" transform="translate(154, 74)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="${t.inkRule}" stroke-width="1.2" />
      <rect x="-8" y="9" width="16" height="22" rx="7" fill="${t.primary}" stroke="${t.isInk?"#141416":"#fef3c7"}" stroke-width="1.1" />
      <line x1="-7" y1="16" x2="7" y2="16" stroke="${t.toriiDark}" stroke-width="0.9" />
      <line x1="-7" y1="24" x2="7" y2="24" stroke="${t.toriiDark}" stroke-width="0.9" />
      <rect x="-5" y="7" width="10" height="3" fill="${t.isInk?"#141416":"#1f1638"}" />
      <rect x="-5" y="30" width="10" height="3" fill="${t.isInk?"#141416":"#1f1638"}" />
    </g>
    <g class="an-lantern" style="animation-delay: 1.1s" transform="translate(362, 68)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="${t.inkRule}" stroke-width="1.2" />
      <rect x="-7" y="8" width="14" height="19" rx="6" fill="${t.isInk?"#dc2626":"#fbbf24"}" stroke="${t.isInk?"#141416":"#fef3c7"}" stroke-width="1.1" />
      <line x1="-6" y1="14" x2="6" y2="14" stroke="${t.toriiDark}" stroke-width="0.8" />
      <line x1="-6" y1="21" x2="6" y2="21" stroke="${t.toriiDark}" stroke-width="0.8" />
      <rect x="-4" y="6" width="8" height="2.8" fill="${t.isInk?"#141416":"#1f1638"}" />
      <rect x="-4" y="26.5" width="8" height="2.8" fill="${t.isInk?"#141416":"#1f1638"}" />
    </g>

    <!-- Drifting Sakura Petals -->
    ${x}

    <!-- Top Opening Credit Header -->
    <g transform="translate(32, 24)">
      <rect x="0" y="0" width="4" height="24" fill="${t.primary}" />
      <text x="14" y="10" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.6" fill="${t.primary}">\u7B2C 01 \u8A71 \xB7 OPENING</text>
      <text x="14" y="23" font-family="${n}" font-size="9" font-weight="600" letter-spacing="0.8" fill="${t.muted}">@${c(a)} \xB7 SEASON ${new Date().getFullYear()}</text>
    </g>

    <!-- Top-Right Handle Ticket -->
    <g transform="translate(658, 22)">
      <polygon points="8,0 170,0 170,22 162,30 0,30 0,8" fill="${t.panelBg}" stroke="${t.border}" stroke-width="1.4" />
      <text x="85" y="19" text-anchor="middle" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.heading}">EP. ${String(e.repoCount).padStart(2,"0")} \xB7 ON AIR</text>
    </g>

    <!-- Hero Title Card Plate (Left Foreground, Crisp High Contrast) -->
    <g transform="translate(32, 118)">
      <polygon points="0,0 426,0 440,14 440,146 14,146 0,132" fill="${t.cardBg}" fill-opacity="${t.isInk?"0.96":"0.92"}" stroke="${t.border}" stroke-width="${t.isInk?"2.2":"1.5"}" />
      <rect x="0" y="0" width="426" height="3.5" fill="url(#an-accent)" />

      <!-- Hanko Stamp -->
      ${ai(394,18,"\u5275",t.primary)}

      <text x="22" y="34" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.primary}">MAIN PROTAGONIST</text>
      <text x="22" y="72" font-family="${C}" font-size="${o.length>16?23:o.length>12?27:31}" font-weight="900" letter-spacing="-0.6" fill="${t.heading}">${c(u(o,20))}</text>
      <text x="22" y="96" font-family="${n}" font-size="11.5" font-weight="600" fill="${t.muted}">${c(u(l,36))}</text>

      <line x1="22" y1="110" x2="416" y2="110" stroke="${t.borderSubtle}" stroke-width="1" />
      <text x="22" y="131" font-family="${n}" font-size="10" font-weight="700" fill="${t.body}">\u2605 ${c(H(e.totalStars))} STARS</text>
      <text x="154" y="131" font-family="${n}" font-size="10" font-weight="700" fill="${t.body}">${c(H(e.totalContributions))} FRAMES</text>
      <text x="292" y="131" font-family="${n}" font-size="10" font-weight="700" fill="${t.primary}">${e.tracks.length} ARCS</text>
    </g>

    <!-- Right-Side Angled Manga Eyecatch Character Frame -->
    <polygon points="${p+16},${y+6} ${p+m+6},${y+6} ${p+m+6},${y+b-6} ${p+m-6},${y+b+6} ${p+6},${y+b+6} ${p+6},${y+16}" fill="${t.primary}" opacity="${t.isInk?"1":"0.85"}" />
    ${w}
    <polygon points="${p+12},${y} ${p+m},${y} ${p+m},${y+b-12} ${p+m-12},${y+b} ${p},${y+b} ${p},${y+12}" fill="none" stroke="${t.isInk?"#141416":"#faf7ff"}" stroke-width="2" />
    <rect x="${p+16}" y="${y+b-12}" width="144" height="22" rx="3" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.3" />
    <text x="${p+m/2}" y="${y+b+2.5}" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${t.primary}">LVL ${Math.max(1,e.yearsActive*5+e.repoCount)}</text>

    <!-- Bottom Anime Broadcast Player Bar -->
    <rect x="0" y="${r-48}" width="${i}" height="48" fill="${t.cardBg}" />
    <line x1="0" y1="${r-48}" x2="${i}" y2="${r-48}" stroke="${t.border}" stroke-width="${t.isInk?"2":"1.2"}" />
    <rect x="28" y="${r-36}" width="320" height="4" rx="2" fill="${t.barTrack}" />
    <rect class="an-bar" x="28" y="${r-36}" width="320" height="4" rx="2" fill="url(#an-accent)" />
    <text x="28" y="${r-15}" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.heading}">\u266A NOW AIRING: <tspan fill="${t.primary}">${c(u(s,26))}</tspan></text>
    <text x="${i-28}" y="${r-15}" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${t.muted}">ANIME STUDIO \xB7 24 FPS</text>
  </g>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="${t.isInk?"2.5":"1.6"}" />
</svg>`}function ca(e){let t=Ct(e.animeStyleId),i=860,r=204,a=e.username.trim()||"developer",o=u(e.displayName.trim()||a,32),l=R(e.bio||"Shipping resilient software arcs and open-source tools.",64,2),s=o.split(/\s+/).slice(0,2).map(p=>p[0]?.toUpperCase()||"").join("")||"AN",f=28,g=30,h=114,d=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="${f}" y="${g}" width="${h}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#an-char-clip)" />`:`<rect x="${f}" y="${g}" width="${h}" height="${h}" rx="8" fill="${t.panelBg}" />
       <text x="${f+h/2}" y="${g+h/2+12}" text-anchor="middle" font-family="${C}" font-size="34" font-weight="900" fill="${t.primary}">${c(s)}</text>`,x=[{label:"EPISODES",value:H(e.repoCount),accent:t.heading},{label:"APPLAUSE",value:H(e.totalStars),accent:t.primary},{label:"FRAMES",value:H(e.totalContributions),accent:t.heading},{label:"NAKAMA",value:H(e.followers),accent:t.heading}].map((p,y)=>`
      <g transform="translate(${166+y*168}, 134)">
        <polygon points="7,0 156,0 156,41 149,48 0,48 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk?"1.6":"1.1"}" />
        <text x="12" y="18" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">${p.label}</text>
        <text x="12" y="38" font-family="${n}" font-size="15.5" font-weight="800" fill="${p.accent}">${c(p.value)}</text>
      </g>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Character Sheet \u2014 ${c(o)}">
  <defs>
    <pattern id="an-char-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
    <clipPath id="an-char-clip">
      <rect x="${f}" y="${g}" width="${h}" height="${h}" rx="8" />
    </clipPath>
  </defs>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk?"2.4":"1.5"}" />
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="url(#an-char-tone)" />

  <!-- Top Japanese Production Header Strip -->
  <text x="166" y="34" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.primary}">\u8A2D\u5B9A\u8CC7\u6599 \xB7 CHARACTER SHEET</text>
  <line x1="382" y1="30" x2="782" y2="30" stroke="${t.borderSubtle}" stroke-width="1.2" />
  ${ai(804,18,"\u5370",t.primary)}

  <!-- Framed Portrait Bust + Class Tag -->
  <rect x="${f+4}" y="${g+4}" width="${h}" height="${h}" rx="8" fill="${t.primary}" opacity="${t.isInk?"1":"0.85"}" />
  ${d}
  <rect x="${f}" y="${g}" width="${h}" height="${h}" rx="8" fill="none" stroke="${t.border}" stroke-width="${t.isInk?"2.2":"1.6"}" />
  <rect x="${f+10}" y="${g+h+14}" width="${h-20}" height="22" rx="4" fill="${t.panelBg}" stroke="${t.border}" stroke-width="1.2" />
  <text x="${f+h/2}" y="${g+h+28.5}" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="800" fill="${t.primary}">@${c(u(a,12))}</text>

  <!-- Name, Role & Catchphrase -->
  <text x="166" y="68" font-family="${C}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="${t.heading}">${c(o)}</text>
  <text x="166" y="92" font-family="${C}" font-size="13" fill="${t.body}">${c(l[0]||"")}</text>
  ${l[1]?`<text x="166" y="111" font-family="${C}" font-size="13" fill="${t.muted}">${c(l[1])}</text>`:`<text x="166" y="111" font-family="${n}" font-size="10.5" fill="${t.muted}">${c([e.role.trim(),e.location.trim(),`${e.yearsActive} yrs active`].filter(Boolean).join(" \xB7 "))}</text>`}

  ${x}
</svg>`}function fa(e){let t=Ct(e.animeStyleId),i=860,r=342,a=e.tracks.slice(0,4),o=a.map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=f===0?26:440,d=g===0?64:198,$=394,x=118,p=R(l.description||"Featured repository episode arc.",42,2),y=l.languageColor||t.primary,m=`EP.0${s+1}`,b=t.isInk?s%2===0?"#dc2626":"#141416":t.barColors[s%6];return`
      <g transform="translate(${h}, ${d})">
        <!-- Crisp Manga Panel Shadow Offset -->
        <polygon points="12,4 ${$+4},4 ${$+4},${x-8} ${$-8},${x+4} 4,${x+4} 4,14" fill="${t.isInk?"#141416":"#060714"}" opacity="${t.isInk?"0.92":"0.7"}" />
        <polygon points="10,0 ${$},0 ${$},${x-10} ${$-10},${x} 0,${x} 0,10" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk?"2":"1.35"}" />

        <!-- Episode Header Stripe -->
        <rect x="18" y="0" width="64" height="3.2" fill="${b}" />

        <!-- Custom Anime Slot Crest -->
        ${la(s,18,18,b,t.cardBg)}

        <text x="62" y="29" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${t.primary}">${m}</text>
        <text x="${$-18}" y="29" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.gold}">\u2605 ${c(H(l.stars))}</text>

        <text x="62" y="49" font-family="${C}" font-size="15.5" font-weight="800" fill="${t.heading}">${c(u(l.name,25))}</text>

        <text x="18" y="72" font-family="${C}" font-size="11.5" fill="${t.body}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="18" y="88" font-family="${C}" font-size="11.5" fill="${t.muted}">${c(p[1])}</text>`:""}

        <circle cx="22" cy="${x-14}" r="3.6" fill="${c(y)}" />
        <text x="32" y="${x-10.5}" font-family="${n}" font-size="10" font-weight="700" fill="${t.body}">${c(u(l.language||"Code",18))}</text>
        <text x="${$-18}" y="${x-10.5}" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" letter-spacing="0.9" fill="${t.muted}">ARC COMPLETE</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Featured Arcs \u2014 Episodes 01 to 04">
  <defs>
    <pattern id="an-arcs-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
  </defs>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk?"2.4":"1.5"}" />
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="url(#an-arcs-tone)" />

  <text x="26" y="38" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.6" fill="${t.primary}">\u7B2C 01\u201304 \u8A71 \xB7 FEATURED ARCS</text>
  <line x1="254" y1="34" x2="720" y2="34" stroke="${t.borderSubtle}" stroke-width="1.2" />
  <text x="${i-26}" y="38" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1" fill="${t.muted}">${a.length} EPISODES</text>

  ${o}
</svg>`}function da(e){let t=Ct(e.animeStyleId),i=e.genres.slice(0,6),r=860,a=34,o=Math.max(204,78+i.length*a+20),l=228,s=524,f=["S","A+","A","B+","B","C"],g=e.animateReels?`<style>
    @keyframes anGaugeShine {
      0%, 100% { opacity: 0.25; }
      50% { opacity: 0.7; }
    }
    .an-shine { animation: anGaugeShine 2.8s ease-in-out infinite; }
  </style>`:"",h=i.map((d,$)=>{let x=78+$*a,p=Math.max(2,Math.min(100,d.percent)),y=Math.max(20,Math.round(p/100*s)),m=f[$]||"C",b=t.isInk?$===0?"#dc2626":"#18181b":d.color||t.barColors[$%6],w=`${($*.28).toFixed(2)}s`;return`
      <g>
        <!-- Shonen Rank Box -->
        <polygon points="30,${x-12} 54,${x-12} 50,${x+6} 26,${x+6}" fill="${$===0?t.primary:t.panelBg}" stroke="${t.border}" stroke-width="1.2" />
        <text x="40" y="${x+1}" text-anchor="middle" font-family="${n}" font-size="10.5" font-weight="900" fill="${$===0?"#ffffff":t.heading}">${m}</text>

        <text x="68" y="${x+1}" font-family="${C}" font-size="13" font-weight="700" fill="${t.heading}">${c(u(d.name,16))}</text>

        <!-- Slanted Cel-Shaded Power Meter -->
        <polygon points="${l+6},${x-10} ${l+s+6},${x-10} ${l+s},${x+4} ${l},${x+4}" fill="${t.barTrack}" stroke="${t.borderSubtle}" stroke-width="1" />
        <polygon points="${l+6},${x-10} ${l+y+6},${x-10} ${l+y},${x+4} ${l},${x+4}" fill="${b}" />
        <line class="an-shine" style="animation-delay:${w}" x1="${l+8}" y1="${x-7.5}" x2="${l+y+2}" y2="${x-7.5}" stroke="#ffffff" stroke-width="1.8" opacity="0.45" />

        <text x="${r-28}" y="${x+1}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${$===0?t.primary:t.heading}">${p}%</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Ability Arsenal \u2014 Language Techniques">
  <defs>
    <pattern id="an-ab-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
  </defs>
  ${g}

  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk?"2.4":"1.5"}" />
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" fill="url(#an-ab-tone)" />

  <text x="28" y="38" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.6" fill="${t.primary}">\u5FC5\u6BBA\u6280 \xB7 ABILITY ARSENAL</text>
  <line x1="238" y1="34" x2="720" y2="34" stroke="${t.borderSubtle}" stroke-width="1.2" />
  <text x="${r-28}" y="38" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1" fill="${t.muted}">POWER GAUGE</text>

  ${h}
</svg>`}function ha(e){let t=Ct(e.animeStyleId),i=860,r=250,a=e.weeklyBars.length>=26?e.weeklyBars.slice(-26):e.weeklyBars,o=Array.from({length:26},(x,p)=>a[p]??0),l=Math.max(1,...o),s=e.animateReels?`<style>
    @keyframes anBloom {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .an-peak { animation: anBloom 2.6s ease-in-out infinite; }
  </style>`:"",f=16,g=5,h=30,d=74,$=[];for(let x=0;x<26;x++){let p=o[x];for(let y=0;y<7;y++){let m=(x*37+y*17+13)%11/10,b=p/l,w=0;if(p>0){let L=b*.78+m*.32;L>.86?w=4:L>.62?w=3:L>.36?w=2:L>.14&&(w=1)}let S=h+x*(f+g),v=d+y*(f+g),k=w>=3,M=k&&e.animateReels?' class="an-peak"':"",A=k?` style="animation-delay: ${((x*.13+y*.21)%2.4).toFixed(2)}s"`:"";$.push(`<rect${M}${A} x="${S}" y="${v}" width="${f}" height="${f}" rx="3" fill="${t.heatmap[w]}" stroke="${t.heatmapBorder}" stroke-width="0.9" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Broadcast Schedule \u2014 26 Weeks Activity">
  <defs>
    <pattern id="an-ep-tone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.screentoneDot}" opacity="${t.screentoneOpacity}" />
    </pattern>
  </defs>
  ${s}

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="${t.cardBg}" stroke="${t.border}" stroke-width="${t.isInk?"2.4":"1.5"}" />
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="url(#an-ep-tone)" />

  <text x="30" y="38" font-family="${n}" font-size="11" font-weight="800" letter-spacing="1.6" fill="${t.primary}">\u653E\u9001\u8A18\u9332 \xB7 26-WEEK BROADCAST LOG</text>
  <line x1="294" y1="34" x2="720" y2="34" stroke="${t.borderSubtle}" stroke-width="1.2" />
  <text x="${i-28}" y="38" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1" fill="${t.muted}">SEASON LOG</text>

  ${$.join(`
  `)}

  <line x1="598" y1="68" x2="598" y2="220" stroke="${t.borderSubtle}" stroke-width="1.2" />

  <g transform="translate(620, 72)">
    <polygon points="7,0 210,0 210,37 203,44 0,44 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk?"1.6":"1.2"}" />
    <text x="14" y="16" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">AIRING STREAK</text>
    <text x="14" y="35" font-family="${n}" font-size="15.5" font-weight="800" fill="${t.primary}">${e.currentStreak} ${e.currentStreak===1?"day":"days"}</text>
  </g>

  <g transform="translate(620, 124)">
    <polygon points="7,0 210,0 210,37 203,44 0,44 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk?"1.6":"1.2"}" />
    <text x="14" y="16" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">LONGEST ARC</text>
    <text x="14" y="35" font-family="${n}" font-size="15.5" font-weight="800" fill="${t.heading}">${e.longestStreak} ${e.longestStreak===1?"day":"days"}</text>
  </g>

  <g transform="translate(620, 176)">
    <polygon points="7,0 210,0 210,37 203,44 0,44 0,7" fill="${t.panelBg}" stroke="${t.border}" stroke-width="${t.isInk?"1.6":"1.2"}" />
    <text x="14" y="16" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">YEARLY FRAMES</text>
    <text x="14" y="35" font-family="${n}" font-size="15.5" font-weight="800" fill="${t.gold}">${c(e.totalContributions.toLocaleString())}</text>
  </g>
</svg>`}function oi(e){return{"anime-hero.svg":sa(e),"anime-character.svg":ca(e),"anime-arcs.svg":fa(e),"anime-abilities.svg":da(e),"anime-episodes.svg":ha(e)}}var St="'Barlow Condensed', 'DIN Alternate', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";function vt(e){return e.apolloStyleId==="mission-manual"?{isBlueprint:!1,bg:"#f4f1e8",surface:"#faf8f2",surfaceAlt:"#ebe6d9",border:"#c7bfae",grid:"#e2dccd",amber:"#c2591e",teal:"#1d5b7a",go:"#1f7a4c",ink:"#182230",inkMuted:"#4b5868",inkSubtle:"#6e7b8a",barTrack:"#e2dcd0",heat:["#e6e0d2","#a8cad9","#4b8eab","#1d5b7a","#c2591e"]}:e.apolloStyleId==="blueprint"?{isBlueprint:!0,bg:"#10223b",surface:"#152c4d",surfaceAlt:"#1b365e",border:"#35598a",grid:"#1d3961",amber:"#e07a47",teal:"#7ec4e8",go:"#66c992",ink:"#ebf2fa",inkMuted:"#a9c2de",inkSubtle:"#7393b8",barTrack:"#1c375e",heat:["#162f52","#264d7d","#3e74ad","#74aed9","#e07a47"]}:{isBlueprint:!1,bg:"#0f141a",surface:"#151c24",surfaceAlt:"#1c2530",border:"#2b3847",grid:"#18212b",amber:"#e09f45",teal:"#52b2bf",go:"#52b87a",ink:"#edf1f5",inkMuted:"#9aa8b8",inkSubtle:"#647385",barTrack:"#1e2833",heat:["#161e27","#243c47","#356673","#52b2bf","#e09f45"]}}function ni(e,t,i){let r=[];for(let a=40;a<e;a+=40)r.push(`<line x1="${a}" y1="0" x2="${a}" y2="${t}" stroke="${i}" stroke-width="0.7" />`);for(let a=40;a<t;a+=40)r.push(`<line x1="0" y1="${a}" x2="${e}" y2="${a}" stroke="${i}" stroke-width="0.7" />`);return`<g opacity="0.65">${r.join("")}</g>`}function ga(e,t,i,r){let a=e%4,o=t+14,l=i+14;return a===0?`<g>
      <circle cx="${o}" cy="${l}" r="12" fill="${r.surfaceAlt}" stroke="${r.amber}" stroke-width="1.3" />
      <ellipse cx="${o}" cy="${l}" rx="9" ry="4" transform="rotate(-25 ${o} ${l})" fill="none" stroke="${r.teal}" stroke-width="1.2" />
      <circle cx="${o}" cy="${l}" r="3" fill="${r.amber}" />
    </g>`:a===1?`<g>
      <circle cx="${o}" cy="${l}" r="12" fill="${r.surfaceAlt}" stroke="${r.teal}" stroke-width="1.3" />
      <polygon points="${o},${l-7} ${o+5},${l+5} ${o},${l+2} ${o-5},${l+5}" fill="${r.ink}" />
    </g>`:a===2?`<g>
      <circle cx="${o}" cy="${l}" r="12" fill="${r.surfaceAlt}" stroke="${r.go}" stroke-width="1.3" />
      <path d="M ${o+2},${l-6.2} A 6.5,6.5 0 1 0 ${o+6.2},${l+2} A 5.4,5.4 0 0 1 ${o+2},${l-6.2} Z" fill="${r.amber}" />
      <circle cx="${o+3.8}" cy="${l-2.6}" r="1.3" fill="${r.teal}" />
    </g>`:`<g>
    <circle cx="${o}" cy="${l}" r="12" fill="${r.surfaceAlt}" stroke="${r.inkMuted}" stroke-width="1.3" />
    <polygon points="${o},${l-7} ${o+2},${l-2} ${o+7},${l} ${o+2},${l+2} ${o},${l+7} ${o-2},${l+2} ${o-7},${l} ${o-2},${l-2}" fill="${r.teal}" />
  </g>`}function li(e){let t=vt(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"COMMANDER").toUpperCase(),o=(e.username.trim()||"flight").toUpperCase(),l=(e.role.trim()||"FLIGHT DIRECTOR").toUpperCase(),s=(e.location.trim()||"HOUSTON").toUpperCase(),f=String(Math.max(11,10+(e.yearsActive||1))),g=R(e.bio.trim()||"Executing nominal trajectories and mission-critical software builds.",48,2),h=z(e.displayName,e.username),d="M 604,176 C 646,118 742,110 780,132 C 802,145 796,176 766,184 C 718,196 654,236 604,236 C 574,236 574,182 604,176 Z",$=a.length>15?30:36,x=e.animateReels?`<style>
    @keyframes goPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .go-led { animation: goPulse 2s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Apollo Mission Control Hero">
  <defs>
    <clipPath id="ap-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="ap-hero-av"><rect x="28" y="66" width="84" height="84" rx="5" /></clipPath>
  </defs>
  ${x}

  <g clip-path="url(#ap-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    ${ni(i,r,t.grid)}

    <!-- Top Flight Director Strip -->
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1.2" />
    <rect x="0" y="0" width="6" height="44" fill="${t.amber}" />
    <text x="22" y="26.5" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">APOLLO MISSION CONTROL</text>
    <text x="242" y="26.5" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${t.amber}">// APOLLO ${f} \xB7 LOOP A</text>

    <circle class="go-led" cx="690" cy="22" r="4" fill="${t.go}" />
    <text x="702" y="26.5" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.3" fill="${t.go}">ALL STATIONS GO</text>

    <!-- Left Commander Manifest -->
    <g clip-path="url(#ap-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="66" width="84" height="84" preserveAspectRatio="xMidYMid slice" />`:`<rect x="28" y="66" width="84" height="84" fill="${t.surfaceAlt}" />
             <text x="70" y="116" text-anchor="middle" font-family="${St}" font-size="28" font-weight="800" fill="${t.amber}">${c(h)}</text>`}
    </g>
    <rect x="28" y="66" width="84" height="84" rx="5" fill="none" stroke="${t.amber}" stroke-width="1.4" />

    <text x="128" y="86" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${t.teal}">CDR // ${c(u(l,16))} \xB7 ${c(u(s,12))}</text>
    <text x="128" y="126" font-family="${St}" font-size="${$}" font-weight="900" letter-spacing="1.4" fill="${t.ink}">${c(u(a,19))}</text>
    <text x="128" y="146" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">CALLSIGN: @${c(u(o,18))}</text>

    <!-- Flight Directive Box -->
    <rect x="28" y="166" width="486" height="58" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="28" y="166" width="3.5" height="58" rx="1" fill="${t.teal}" />
    <text x="44" y="183" font-family="${n}" font-size="8.5" font-weight="800" letter-spacing="1.4" fill="${t.amber}">FLIGHT DIRECTIVE //</text>
    <text x="44" y="200" font-family="${C}" font-size="12" fill="${t.ink}">${c(g[0]||"")}</text>
    ${g[1]?`<text x="44" y="216" font-family="${C}" font-size="12" fill="${t.inkMuted}">${c(g[1])}</text>`:""}

    <!-- 3 Telemetry Instrument Cards -->
    <rect x="28" y="238" width="154" height="60" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="42" y="257" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">MISSIONS</text>
    <text x="42" y="284" font-family="${n}" font-size="19" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <rect x="194" y="238" width="154" height="60" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="208" y="257" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">TELEMETRY</text>
    <text x="208" y="284" font-family="${n}" font-size="19" font-weight="800" fill="${t.teal}">${e.totalContributions.toLocaleString()}</text>

    <rect x="360" y="238" width="154" height="60" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="374" y="257" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">STARS \u2605</text>
    <text x="374" y="284" font-family="${n}" font-size="19" font-weight="800" fill="${t.amber}">${e.totalStars.toLocaleString()}</text>

    <!-- Right Orbital Trajectory Console -->
    <rect x="536" y="64" width="296" height="234" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1.2" />
    <text x="552" y="83" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${t.amber}">TRANSLUNAR INJECTION</text>
    <text x="816" y="83" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" fill="${t.go}">NOMINAL</text>
    <line x1="552" y1="92" x2="816" y2="92" stroke="${t.border}" stroke-width="0.9" />

    <!-- Free-Return Trajectory Path (behind planets) -->
    <path d="${d}" fill="none" stroke="${t.inkMuted}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7" />

    <!-- Earth & Lunar Nodes -->
    <circle cx="604" cy="206" r="21" fill="${t.surfaceAlt}" stroke="${t.teal}" stroke-width="1.6" />
    <ellipse cx="604" cy="206" rx="9" ry="21" fill="none" stroke="${t.teal}" stroke-width="0.8" opacity="0.55" />
    <line x1="583" y1="206" x2="625" y2="206" stroke="${t.teal}" stroke-width="0.8" opacity="0.55" />
    <text x="604" y="254" text-anchor="middle" font-family="${n}" font-size="8" font-weight="700" fill="${t.teal}">EARTH</text>

    <circle cx="764" cy="152" r="13" fill="${t.surfaceAlt}" stroke="${t.amber}" stroke-width="1.5" />
    <circle cx="759" cy="148" r="2.2" fill="${t.border}" />
    <circle cx="769" cy="156" r="2.6" fill="${t.border}" />
    <text x="764" y="206" text-anchor="middle" font-family="${n}" font-size="8" font-weight="700" fill="${t.amber}">LUNAR ORBIT</text>

    <!-- Animated Command Module Spacecraft -->
    <g>
      <polygon points="0,-4.5 5.5,3.5 -5.5,3.5" fill="${t.amber}" stroke="${t.ink}" stroke-width="0.9" />
      ${e.animateReels?`<animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="${d}" />`:`<animateMotion dur="0.01s" fill="freeze" rotate="auto" path="${d}" />`}
    </g>

    <line x1="552" y1="264" x2="816" y2="264" stroke="${t.border}" stroke-width="1" />
    <text x="552" y="282" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkMuted}">MET: <tspan fill="${t.go}">${e.currentStreak}D</tspan></text>
    <text x="816" y="282" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkMuted}">CREW: <tspan fill="${t.ink}">${e.followers.toLocaleString()}</tspan></text>

    <!-- Bottom Telemetry Status Console Strip -->
    <rect x="28" y="314" width="804" height="40" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="44" y="338" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.go}">GUIDO: GO</text>
    <text x="148" y="338" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.go}">FIDO: GO</text>
    <text x="244" y="338" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.go}">EECOM: GO</text>
    <text x="352" y="338" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.go}">CAPCOM: GO</text>
    <text x="816" y="338" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.amber}">PRIMARY BUS: ${c((e.genres[0]?.name||"GUIDANCE").toUpperCase())}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function $a(e){let t=vt(e),i=860,r=206,a=(e.displayName.trim()||e.username.trim()||"COMMANDER").toUpperCase(),o=u(e.bio.trim()||"Aerospace-grade software engineering & open source.",84),l=z(e.displayName,e.username),f=[{label:"MISSIONS",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.amber},{label:"TELEMETRY",value:e.totalContributions.toLocaleString(),color:t.teal},{label:"GROUND CREW",value:e.followers.toLocaleString(),color:t.go}].map((g,h)=>{let d=168+h*169;return`<g>
        <rect x="${d}" y="130" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="150" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="172" font-family="${n}" font-size="16" font-weight="800" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Flight Crew Manifest">
  <defs>
    <clipPath id="ap-cr-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="ap-cr-av"><rect x="28" y="64" width="118" height="118" rx="6" /></clipPath>
  </defs>
  <g clip-path="url(#ap-cr-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${t.amber}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">FLIGHT CREW MANIFEST</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.teal}">@${c((e.username||"flight").toUpperCase())} \xB7 ${c((e.location||"HOUSTON").toUpperCase())}</text>

    <g clip-path="url(#ap-cr-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`:`<rect x="28" y="64" width="118" height="118" fill="${t.surfaceAlt}" />
             <text x="87" y="132" text-anchor="middle" font-family="${St}" font-size="34" font-weight="800" fill="${t.amber}">${c(l)}</text>`}
    </g>
    <rect x="28" y="64" width="118" height="118" rx="6" fill="none" stroke="${t.amber}" stroke-width="1.5" />

    <text x="168" y="88" font-family="${St}" font-size="28" font-weight="900" letter-spacing="1.6" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${n}" font-size="10" font-weight="800" fill="${t.go}">${c((e.role||"Commander").toUpperCase())}</text>
    <text x="168" y="112" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function xa(e){let t=vt(e),i=860,r=346,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=64+g*136,$=394,x=122,p=R(l.description||"Orbital engineering mission payload.",46,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        ${ga(s,h+14,d+12,t)}
        <text x="${h+50}" y="${d+25}" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.amber}">STS-0${s+1} // PAYLOAD</text>
        <text x="${h+$-16}" y="${d+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.amber}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+44}" x2="${h+$-16}" y2="${d+44}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${h+14}" y="${d+65}" font-family="${St}" font-size="19" font-weight="800" letter-spacing="1" fill="${t.ink}">${c(u(l.name.toUpperCase(),28))}</text>
        <text x="${h+14}" y="${d+83}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+98}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <text x="${h+14}" y="${d+114}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.teal}">${c(u(l.language||"ORBIT",16).toUpperCase())}</text>
        <text x="${h+$-16}" y="${d+114}" text-anchor="end" font-family="${n}" font-size="9" font-weight="800" fill="${t.go}">STATUS: GO</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Apollo Mission Patches">
  <defs><clipPath id="ap-mi-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#ap-mi-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    ${ni(i,r,t.grid)}
    <rect x="0" y="0" width="${i}" height="42" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${t.amber}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">MISSION PATCHES</text>
    <text x="180" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.amber}">// STS-01 \u2014 04</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.teal}">ORBITAL PAYLOADS</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function pa(e){let t=vt(e),i=e.genres.slice(0,6),r=860,a=44,o=Math.max(180,72+i.length*a+18),l=["GUIDANCE","PROPULSION","TELEMETRY","POWER","OPTICS","COMMS"],s=i.map((f,g)=>{let h=62+g*a,d=Math.max(14,Math.round(f.percent/100*450)),$=g===0?t.amber:g===1?t.teal:t.go;return`<g>
        <rect x="28" y="${h}" width="804" height="36" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="42" y="${h+22}" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1" fill="${$}">${l[g%l.length]}</text>
        <text x="134" y="${h+22.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(f.name,14))}</text>
        <rect x="272" y="${h+12}" width="450" height="12" rx="2" fill="${t.barTrack}" stroke="${t.border}" stroke-width="0.9" />
        <rect x="273" y="${h+13}" width="${d}" height="10" rx="1.5" fill="${$}" opacity="0.9" />
        <text x="816" y="${h+22.5}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${f.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Apollo Subsystems Languages">
  <defs><clipPath id="ap-su-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#ap-su-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="42" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${t.amber}" />
    <line x1="0" y1="42" x2="${r}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">SUBSYSTEM ALLOCATION</text>
    <text x="218" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.teal}">// FLIGHT COMPUTER BUS</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.go}">NOMINAL</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function ya(e){let t=vt(e),i=860,r=250,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=[];for(let f=0;f<26;f++){let g=o[f]||0,h=g/l;for(let d=0;d<7;d++){let $=(f*17+d*19+g*11)%100/100,x=0;if(g>0){let p=h*.72+$*.45;p>.92?x=4:p>.66?x=3:p>.42?x=2:p>.22&&(x=1)}s.push(`<rect x="${28+f*20}" y="${66+d*20}" width="15" height="15" rx="2" fill="${t.heat[x]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Apollo Launch Telemetry">
  <defs><clipPath id="ap-te-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#ap-te-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="42" fill="${t.amber}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="22" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">LAUNCH TELEMETRY</text>
    <text x="192" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.amber}">// 26-WEEK ORBITAL LOG</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.go}">DOWNLINK LOCK</text>

    ${s.join(`
`)}
    <text x="28" y="226" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">26-WEEK LAUNCH WINDOW</text>

    <rect x="566" y="64" width="266" height="50" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="84" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">MET STREAK</text>
    <text x="816" y="97" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.go}">${e.currentStreak}d</text>

    <rect x="566" y="120" width="266" height="50" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="140" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">MAX ORBIT</text>
    <text x="816" y="153" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.amber}">${e.longestStreak}d</text>

    <rect x="566" y="176" width="266" height="50" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="196" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">TELEMETRY PTS</text>
    <text x="816" y="209" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.teal}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function si(e){return{"apollo-hero.svg":li(e),"apollo-crew.svg":$a(e),"apollo-missions.svg":xa(e),"apollo-subsystems.svg":pa(e),"apollo-telemetry.svg":ya(e)}}var ht="'DIN Alternate', 'Helvetica Neue', Arial, sans-serif";function Mt(e){return e.aviationStyleId==="lounge-cream"?{isLight:!0,bg:"#f6f2e8",surface:"#fcf9f2",surfaceAlt:"#ebe5d7",border:"#d3cbb9",accent:"#1c314f",secondary:"#b84239",ink:"#17253a",inkMuted:"#4c5969",inkSubtle:"#7b8491",barTrack:"#e4ddd0",heat:["#e7e1d3","#c2cedf","#89a3c4","#446894","#b84239"]}:{isLight:!1,bg:"#0f141c",surface:"#161e2a",surfaceAlt:"#1e2838",border:"#2c394d",accent:"#e2a848",secondary:"#4faea8",ink:"#f0f3f7",inkMuted:"#9aa7b8",inkSubtle:"#687689",barTrack:"#1f2938",heat:["#1a2330","#234549","#347475","#4faea8","#e2a848"]}}function ma(e,t,i,r,a){let o=[],l=e,s=0;for(;l<e+i-3;){let f=s%3===0?3:s%2===0?2:1;o.push(`<rect x="${l}" y="${t}" width="${f}" height="${r}" fill="${a}" />`),l+=f+(s%4===0?3:2),s++}return`<g opacity="0.72">${o.join("")}</g>`}function ci(e){let t=Mt(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"CAPTAIN").toUpperCase(),o=(e.username.trim()||"pilot").toUpperCase(),l=(e.role.trim()||"CAPTAIN \xB7 ENGINEER").toUpperCase(),s=(e.location.trim().replace(/[^A-Za-z]/g,"").slice(0,3)||"DEV").toUpperCase(),f=R(e.bio.trim()||"Shipping production flights on schedule across distributed cloud hubs.",44,2),g=z(e.displayName,e.username),h=e.animateReels?`<style>
    @keyframes flightCruise {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(18px); }
    }
    .av-plane { animation: flightCruise 4.2s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Aviation Boarding Pass">
  <defs>
    <clipPath id="av-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="av-hero-av"><rect x="34" y="90" width="76" height="76" rx="8" /></clipPath>
  </defs>
  ${h}
  <g clip-path="url(#av-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <!-- Top Boarding Header Strip -->
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${t.accent}" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.accent}">BOARDING PASS // FIRST CLASS</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.secondary}">GATE A1 \xB7 BOARDING NOW</text>

    <!-- Perforated Vertical Tear Line between Main Pass & Stub -->
    <line x1="596" y1="44" x2="596" y2="${r}" stroke="${t.border}" stroke-width="1.3" stroke-dasharray="5 5" />
    <circle cx="596" cy="44" r="9" fill="${t.bg}" stroke="${t.border}" stroke-width="1.1" />
    <circle cx="596" cy="${r}" r="9" fill="${t.bg}" stroke="${t.border}" stroke-width="1.1" />

    <!-- Left Main Pass Section -->
    <g clip-path="url(#av-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="34" y="90" width="76" height="76" preserveAspectRatio="xMidYMid slice" />`:`<rect x="34" y="90" width="76" height="76" fill="${t.surfaceAlt}" />
             <text x="72" y="138" text-anchor="middle" font-family="${ht}" font-size="26" font-weight="900" fill="${t.accent}">${c(g)}</text>`}
    </g>
    <rect x="34" y="90" width="76" height="76" rx="8" fill="none" stroke="${t.accent}" stroke-width="1.4" />

    <text x="128" y="106" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.secondary}">PASSENGER \xB7 ${c(u(l,30))}</text>
    <text x="128" y="140" font-family="${ht}" font-size="${a.length>15?28:34}" font-weight="900" letter-spacing="1.4" fill="${t.ink}">${c(u(a,21))}</text>
    <text x="128" y="160" font-family="${n}" font-size="11" fill="${t.inkMuted}">@${c(o)}</text>

    <text x="34" y="200" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="34" y="219" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Route Banner (ORIGIN -> PROD) -->
    <rect x="34" y="246" width="532" height="98" rx="9" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="58" y="270" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">ORIGIN</text>
    <text x="58" y="308" font-family="${ht}" font-size="34" font-weight="900" letter-spacing="2" fill="${t.ink}">${c(s)}</text>
    <text x="58" y="328" font-family="${n}" font-size="9" fill="${t.inkMuted}">${c(u(e.location||"HOME BASE",18))}</text>

    <!-- Flight Arc & Animated Plane -->
    <path d="M 164,296 Q 298,256 424,296" fill="none" stroke="${t.accent}" stroke-width="1.4" stroke-dasharray="4 4" />
    <g class="av-plane">
      <polygon points="282,274 302,279 282,284 287,279" fill="${t.secondary}" />
    </g>
    <text x="296" y="316" text-anchor="middle" font-family="${n}" font-size="9" font-weight="700" fill="${t.accent}">FLIGHT GH-${Math.max(101,100+e.repoCount)}</text>

    <text x="542" y="270" text-anchor="end" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">DESTINATION</text>
    <text x="542" y="308" text-anchor="end" font-family="${ht}" font-size="34" font-weight="900" letter-spacing="2" fill="${t.accent}">SHIP</text>
    <text x="542" y="328" text-anchor="end" font-family="${n}" font-size="9" fill="${t.inkMuted}">PRODUCTION</text>

    <!-- Right Tear-Off Stub -->
    <text x="622" y="84" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">FLIGHTS / REPOS</text>
    <text x="622" y="110" font-family="${n}" font-size="22" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <text x="742" y="84" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">STARS \u2605</text>
    <text x="742" y="110" font-family="${n}" font-size="22" font-weight="800" fill="${t.accent}">${e.totalStars.toLocaleString()}</text>

    <line x1="622" y1="130" x2="832" y2="130" stroke="${t.border}" stroke-width="0.9" />

    <text x="622" y="156" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">ANNUAL MILES</text>
    <text x="622" y="182" font-family="${n}" font-size="22" font-weight="800" fill="${t.secondary}">${e.totalContributions.toLocaleString()}</text>

    <line x1="622" y1="202" x2="832" y2="202" stroke="${t.border}" stroke-width="0.9" />

    <text x="622" y="226" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">SEAT</text>
    <text x="622" y="246" font-family="${n}" font-size="14" font-weight="800" fill="${t.ink}">01A</text>

    <text x="702" y="226" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">ZONE</text>
    <text x="702" y="246" font-family="${n}" font-size="14" font-weight="800" fill="${t.accent}">PRIO</text>

    <text x="774" y="226" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">STREAK</text>
    <text x="774" y="246" font-family="${n}" font-size="14" font-weight="800" fill="${t.secondary}">${e.currentStreak}D</text>

    <!-- Barcode Strip -->
    <rect x="622" y="272" width="210" height="72" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    ${ma(636,286,182,34,t.ink)}
    <text x="727" y="335" text-anchor="middle" font-family="${n}" font-size="8" letter-spacing="2.2" fill="${t.inkSubtle}">${c(s)}-SHIP-${e.yearsActive}026</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function ua(e){let t=Mt(e),i=860,r=200,a=(e.displayName.trim()||e.username.trim()||"CAPTAIN").toUpperCase(),o=u(e.bio.trim()||"Cleared for takeoff across production engineering routes.",86),l=z(e.displayName,e.username),f=[{label:"FLIGHTS",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.accent},{label:"MILES / YR",value:e.totalContributions.toLocaleString(),color:t.secondary},{label:"CREW",value:e.followers.toLocaleString(),color:t.ink}].map((g,h)=>{let d=166+h*169;return`<g>
        <rect x="${d}" y="124" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="144" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="166" font-family="${n}" font-size="16" font-weight="800" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Crew Manifest">
  <defs>
    <clipPath id="av-mf-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="av-mf-av"><rect x="30" y="60" width="114" height="114" rx="8" /></clipPath>
  </defs>
  <g clip-path="url(#av-mf-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="38" fill="${t.accent}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="26" y="24" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${t.accent}">CREW MANIFEST</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.secondary}">@${c((e.username||"pilot").toUpperCase())} \xB7 ${c((e.location||"HUB").toUpperCase())}</text>

    <g clip-path="url(#av-mf-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="30" y="60" width="114" height="114" preserveAspectRatio="xMidYMid slice" />`:`<rect x="30" y="60" width="114" height="114" fill="${t.surfaceAlt}" />
             <text x="87" y="128" text-anchor="middle" font-family="${ht}" font-size="32" font-weight="900" fill="${t.accent}">${c(l)}</text>`}
    </g>
    <rect x="30" y="60" width="114" height="114" rx="8" fill="none" stroke="${t.accent}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${ht}" font-size="26" font-weight="900" letter-spacing="1.4" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.secondary}">${c((e.role||"CAPTAIN").toUpperCase())}</text>
    <text x="166" y="106" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function ba(e){let t=Mt(e),i=860,r=344,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=62+g*136,$=394,x=122,p=h+$-86,y=R(l.description||"Scheduled repository flight payload.",35,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="9" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        <rect x="${h}" y="${d}" width="5" height="${x}" rx="2" fill="${s%2===0?t.accent:t.secondary}" />
        <!-- Perforated tear divider -->
        <line x1="${p}" y1="${d+10}" x2="${p}" y2="${d+x-10}" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 3" />
        <circle cx="${p}" cy="${d}" r="5.5" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />
        <circle cx="${p}" cy="${d+x}" r="5.5" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />

        <text x="${h+18}" y="${d+24}" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.accent}">FLT 0${s+1} \xB7 BOARDING</text>
        <text x="${h+18}" y="${d+52}" font-family="${ht}" font-size="18" font-weight="800" letter-spacing="0.6" fill="${t.ink}">${c(u(l.name.toUpperCase(),22))}</text>
        <text x="${h+18}" y="${d+72}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(y[0]||"")}</text>
        ${y[1]?`<text x="${h+18}" y="${d+88}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(y[1])}</text>`:""}
        <text x="${h+18}" y="${d+110}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.secondary}">${c(u(l.language||"ROUTE",16).toUpperCase())}</text>

        <!-- Stub details -->
        <text x="${p+43}" y="${d+28}" text-anchor="middle" font-family="${n}" font-size="8" font-weight="700" fill="${t.inkSubtle}">GATE</text>
        <text x="${p+43}" y="${d+48}" text-anchor="middle" font-family="${n}" font-size="15" font-weight="800" fill="${t.ink}">A${s+1}</text>
        <text x="${p+43}" y="${d+74}" text-anchor="middle" font-family="${n}" font-size="8" font-weight="700" fill="${t.inkSubtle}">STARS</text>
        <text x="${p+43}" y="${d+94}" text-anchor="middle" font-family="${n}" font-size="13" font-weight="800" fill="${t.accent}">\u2605 ${l.stars}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Boarding Pass Stubs">
  <defs><clipPath id="av-ps-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#av-ps-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="40" fill="${t.accent}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${t.accent}">BOARDING STUBS // FLT 01 \u2014 04</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.secondary}">DEPARTURES</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function wa(e){let t=Mt(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,68+i.length*a+18),l=i.map((s,f)=>{let g=58+f*a,h=Math.max(14,Math.round(s.percent/100*510)),d=f===0?t.accent:f===1?t.secondary:s.color||t.accent;return`<g>
        <rect x="28" y="${g}" width="804" height="34" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="44" y="${g+21}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkSubtle}">RW${f+1}</text>
        <text x="84" y="${g+21.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(s.name,16))}</text>
        <rect x="228" y="${g+12}" width="510" height="10" rx="5" fill="${t.barTrack}" />
        <rect x="228" y="${g+12}" width="${h}" height="10" rx="5" fill="${d}" opacity="0.9" />
        <text x="816" y="${g+21.5}" text-anchor="end" font-family="${n}" font-size="12" font-weight="800" fill="${t.ink}">${s.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Route Allocation Languages">
  <defs><clipPath id="av-rt-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#av-rt-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="40" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="40" fill="${t.accent}" />
    <line x1="0" y1="40" x2="${r}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${t.accent}">ROUTE ALLOCATION // LANGUAGES</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">AIRFRAME MIX</text>
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function ka(e){let t=Mt(e),i=860,r=228,a=e.weeklyBars.slice(-26),o=Math.max(1,...a),l=[];for(let s=0;s<26;s++){let g=(a[s]??0)/o;for(let h=0;h<7;h++){let d=(s*3+h*5)%9/9,$=g<=.01?0:Math.min(4,Math.max(1,Math.round(g*3.5+d*.85))),x=32+s*20,p=72+h*18;l.push(`<rect x="${x}" y="${p}" width="14" height="14" rx="3" fill="${t.heat[$]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Pilot Logbook 26 Weeks">
  <defs><clipPath id="av-lg-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#av-lg-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <rect x="0" y="0" width="6" height="40" fill="${t.accent}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.8" fill="${t.accent}">PILOT LOGBOOK // 26 WEEKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.secondary}">FLIGHT HOURS</text>

    ${l.join("")}

    <rect x="576" y="64" width="256" height="140" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">FLIGHT STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.accent}">${e.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST HAUL</text>
    <text x="812" y="132" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.secondary}">${e.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">MILES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function fi(e){return{"aviation-hero.svg":ci(e),"aviation-manifest.svg":ua(e),"aviation-passes.svg":ba(e),"aviation-routes.svg":wa(e),"aviation-logbook.svg":ka(e)}}function At(e){return e.botanicalStyleId==="night-conservatory"?{isDark:!0,bg:"#101915",surface:"#16231d",surfaceAlt:"#1d2f27",border:"#2d463a",leaf:"#6ea87e",leafSoft:"#457554",ochre:"#d19854",ink:"#ebe6da",inkMuted:"#a2b0a6",inkSubtle:"#708276",barTrack:"#1f3129",heat:["#1a2922","#294737","#3f6e53","#6ea87e","#d19854"]}:{isDark:!1,bg:"#f4efe3",surface:"#faf6ec",surfaceAlt:"#eae3d2",border:"#d3cab7",leaf:"#497354",leafSoft:"#7fa185",ochre:"#b37a3a",ink:"#1d2821",inkMuted:"#4c5950",inkSubtle:"#7a857c",barTrack:"#e4ddcc",heat:["#e8e1d1","#c6d8c8","#8eb496","#497354","#b37a3a"]}}function Ca(e,t,i,r){let a=t+13,o=i+13,l=e%4;return l===0?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.leaf}" stroke-width="1.2" />
      <path d="M ${a-5},${o+5} Q ${a-5},${o-4} ${a+5},${o-5} Q ${a+4},${o+5} ${a-5},${o+5} Z" fill="${r.leaf}" opacity="0.88" />
      <line x1="${a-5}" y1="${o+5}" x2="${a+4}" y2="${o-4}" stroke="${r.surfaceAlt}" stroke-width="1" />
    </g>`:l===1?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.ochre}" stroke-width="1.2" />
      <line x1="${a}" y1="${o+6}" x2="${a}" y2="${o-6}" stroke="${r.leaf}" stroke-width="1.3" />
      <line x1="${a}" y1="${o+2}" x2="${a-5}" y2="${o}" stroke="${r.leaf}" stroke-width="1.3" stroke-linecap="round" />
      <line x1="${a}" y1="${o+2}" x2="${a+5}" y2="${o}" stroke="${r.leaf}" stroke-width="1.3" stroke-linecap="round" />
      <line x1="${a}" y1="${o-2}" x2="${a-4}" y2="${o-4}" stroke="${r.leaf}" stroke-width="1.3" stroke-linecap="round" />
      <line x1="${a}" y1="${o-2}" x2="${a+4}" y2="${o-4}" stroke="${r.leaf}" stroke-width="1.3" stroke-linecap="round" />
    </g>`:l===2?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.leaf}" stroke-width="1.2" />
      <circle cx="${a}" cy="${o-3.6}" r="2.6" fill="${r.ochre}" opacity="0.9" />
      <circle cx="${a}" cy="${o+3.6}" r="2.6" fill="${r.ochre}" opacity="0.9" />
      <circle cx="${a-3.6}" cy="${o}" r="2.6" fill="${r.ochre}" opacity="0.9" />
      <circle cx="${a+3.6}" cy="${o}" r="2.6" fill="${r.ochre}" opacity="0.9" />
      <circle cx="${a}" cy="${o}" r="1.8" fill="${r.surfaceAlt}" />
    </g>`:`<g>
    <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.ochre}" stroke-width="1.2" />
    <ellipse cx="${a}" cy="${o+1}" rx="4.4" ry="5.5" fill="${r.leaf}" opacity="0.88" />
    <path d="M ${a-5.2},${o-2} Q ${a},${o-7} ${a+5.2},${o-2} Z" fill="${r.ochre}" />
  </g>`}function di(e){let t=At(e),i=860,r=376,a=e.displayName.trim()||e.username.trim()||"Naturalist",o=e.username.trim()||"botanist",l=e.role.trim()||"Systems Naturalist",s=(e.location.trim()||"HERBARIUM").toUpperCase(),f=R(e.bio.trim()||"Cultivating resilient software ecosystems and field-tested open source.",44,2),g=z(e.displayName,e.username),h=e.animateReels?`<style>
    @keyframes sporeFloat {
      0%, 100% { transform: translateY(0px); opacity: 0.45; }
      50% { transform: translateY(-9px); opacity: 0.9; }
    }
    .bot-spore-a { animation: sporeFloat 5.2s ease-in-out infinite; }
    .bot-spore-b { animation: sporeFloat 6.8s ease-in-out infinite 1.2s; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Botanical Journal">
  <defs>
    <clipPath id="bt-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="bt-hero-av"><circle cx="78" cy="126" r="34" /></clipPath>
    <clipPath id="bt-plate"><rect x="524" y="42" width="302" height="292" rx="8" /></clipPath>
  </defs>
  ${h}
  <g clip-path="url(#bt-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="12" y="12" width="${i-24}" height="${r-24}" rx="6" fill="none" stroke="${t.border}" stroke-width="1.1" />

    <!-- Left Herbarium Cover Copy -->
    <text x="42" y="54" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="2" fill="${t.leaf}">HERBARIUM ARCHIVE \xB7 ${c(s)}</text>
    <line x1="42" y1="66" x2="492" y2="66" stroke="${t.border}" stroke-width="1" />

    <g clip-path="url(#bt-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="44" y="92" width="68" height="68" preserveAspectRatio="xMidYMid slice" />`:`<rect x="44" y="92" width="68" height="68" fill="${t.surfaceAlt}" />
             <text x="78" y="135" text-anchor="middle" font-family="${P}" font-size="22" font-weight="700" fill="${t.leaf}">${c(g)}</text>`}
    </g>
    <circle cx="78" cy="126" r="34" fill="none" stroke="${t.leaf}" stroke-width="1.4" />

    <text x="128" y="114" font-family="${P}" font-style="italic" font-size="12" fill="${t.ochre}">${c(u(l,34))}</text>
    <text x="128" y="148" font-family="${P}" font-size="${a.length>15?28:34}" font-weight="700" fill="${t.ink}">${c(u(a,21))}</text>
    <text x="128" y="168" font-family="${n}" font-size="11" fill="${t.inkMuted}">@${c(o)}</text>

    <text x="42" y="210" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="42" y="230" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Archival Specimen Ledger Strip -->
    <rect x="42" y="264" width="450" height="70" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="60" y="288" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">SPECIMENS</text>
    <text x="60" y="318" font-family="${P}" font-size="22" font-weight="700" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <line x1="190" y1="276" x2="190" y2="322" stroke="${t.border}" stroke-width="1" />
    <text x="208" y="288" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">STARS \u2605</text>
    <text x="208" y="318" font-family="${P}" font-size="22" font-weight="700" fill="${t.ochre}">${e.totalStars.toLocaleString()}</text>

    <line x1="332" y1="276" x2="332" y2="322" stroke="${t.border}" stroke-width="1" />
    <text x="350" y="288" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">ANNUAL GROWTH</text>
    <text x="350" y="318" font-family="${P}" font-size="22" font-weight="700" fill="${t.leaf}">${e.totalContributions.toLocaleString()}</text>

    <!-- Right Pressed Herbarium Specimen Plate -->
    <g clip-path="url(#bt-plate)">
      <rect x="524" y="42" width="302" height="292" fill="${t.surface}" />
      <!-- Tape mounting strips -->
      <rect x="652" y="286" width="46" height="10" rx="1" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="0.8" transform="rotate(-12 675 291)" />
      <!-- Main botanical branch -->
      <path d="M 676,304 C 668,244 684,186 672,90" fill="none" stroke="${t.leaf}" stroke-width="2.4" stroke-linecap="round" />
      <!-- Symmetrical pressed leaves -->
      <path d="M 674,244 C 638,238 614,218 608,196 C 634,196 660,214 674,244 Z" fill="${t.leaf}" opacity="0.82" />
      <path d="M 676,226 C 712,220 738,200 744,176 C 716,178 690,196 676,226 Z" fill="${t.leafSoft}" opacity="0.85" />
      <path d="M 674,184 C 638,176 616,154 612,130 C 638,134 662,154 674,184 Z" fill="${t.leafSoft}" opacity="0.85" />
      <path d="M 674,162 C 708,154 732,132 736,110 C 710,114 686,134 674,162 Z" fill="${t.leaf}" opacity="0.85" />
      <path d="M 672,118 C 654,104 652,82 672,66 C 692,82 690,104 672,118 Z" fill="${t.ochre}" opacity="0.88" />
      <!-- Delicate leaf center veins -->
      <line x1="674" y1="242" x2="620" y2="204" stroke="${t.surface}" stroke-width="0.9" opacity="0.7" />
      <line x1="676" y1="224" x2="732" y2="184" stroke="${t.surface}" stroke-width="0.9" opacity="0.7" />
      <line x1="674" y1="182" x2="624" y2="140" stroke="${t.surface}" stroke-width="0.9" opacity="0.7" />
      <line x1="674" y1="160" x2="724" y2="120" stroke="${t.surface}" stroke-width="0.9" opacity="0.7" />
      <!-- Floating pollen specks -->
      <circle class="bot-spore-a" cx="584" cy="112" r="2.2" fill="${t.ochre}" />
      <circle class="bot-spore-b" cx="764" cy="146" r="1.8" fill="${t.leaf}" />
      <circle class="bot-spore-a" cx="596" cy="248" r="1.6" fill="${t.leafSoft}" />
      <circle class="bot-spore-b" cx="758" cy="244" r="2.1" fill="${t.ochre}" />
      <!-- Taxonomic label footer inside plate -->
      <line x1="544" y1="308" x2="806" y2="308" stroke="${t.border}" stroke-width="0.8" />
      <text x="675" y="324" text-anchor="middle" font-family="${P}" font-style="italic" font-size="10.5" fill="${t.inkMuted}">Flora GitHubensis \xB7 Plate ${e.yearsActive}</text>
    </g>
    <rect x="524" y="42" width="302" height="292" rx="8" fill="none" stroke="${t.border}" stroke-width="1.15" />
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Sa(e){let t=At(e),i=860,r=200,a=e.displayName.trim()||e.username.trim()||"Naturalist",o=u(e.bio.trim()||"Field observations in software craft and maintainable tooling.",88),l=z(e.displayName,e.username),f=[{label:"SPECIMENS",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.ochre},{label:"ENTRIES",value:e.totalContributions.toLocaleString(),color:t.leaf},{label:"FELLOWS",value:e.followers.toLocaleString(),color:t.ink}].map((g,h)=>{let d=166+h*169;return`<g>
        <rect x="${d}" y="124" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="144" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="166" font-family="${P}" font-size="18" font-weight="700" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Field Notes">
  <defs>
    <clipPath id="bt-nt-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="bt-nt-av"><circle cx="88" cy="118" r="50" /></clipPath>
  </defs>
  <g clip-path="url(#bt-nt-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.leaf}">FIELD JOURNAL \xB7 NATURALIST</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">@${c(e.username||"botanist")} \xB7 ${c(e.location||"Herbarium")}</text>

    <g clip-path="url(#bt-nt-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="38" y="68" width="100" height="100" preserveAspectRatio="xMidYMid slice" />`:`<rect x="38" y="68" width="100" height="100" fill="${t.surfaceAlt}" />
             <text x="88" y="128" text-anchor="middle" font-family="${P}" font-size="28" font-weight="700" fill="${t.leaf}">${c(l)}</text>`}
    </g>
    <circle cx="88" cy="118" r="50" fill="none" stroke="${t.leaf}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${P}" font-size="26" font-weight="700" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${P}" font-style="italic" font-size="12" fill="${t.ochre}">${c(e.role||"Naturalist")}</text>
    <text x="166" y="106" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function va(e){let t=At(e),i=860,r=342,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=60+g*136,$=394,x=122,p=R(l.description||"Catalogued botanical software specimen.",46,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1.1" />
        ${Ca(s,h+14,d+12,t)}
        <text x="${h+48}" y="${d+25}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.leaf}">FIG. 0${s+1} \xB7 SPECIMEN</text>
        <text x="${h+$-16}" y="${d+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.ochre}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+44}" x2="${h+$-16}" y2="${d+44}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${h+14}" y="${d+65}" font-family="${P}" font-size="18" font-weight="700" fill="${t.ink}">${c(u(l.name,28))}</text>
        <text x="${h+14}" y="${d+83}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+98}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <text x="${h+14}" y="${d+114}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.leaf}">${c(u(l.language||"FLORA",16).toUpperCase())}</text>
        <text x="${h+$-16}" y="${d+114}" text-anchor="end" font-family="${P}" font-style="italic" font-size="10" fill="${t.inkSubtle}">pressed</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Pressed Botanical Specimens">
  <defs><clipPath id="bt-sp-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#bt-sp-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.leaf}">PRESSED SPECIMENS \xB7 FIG. 01 \u2014 04</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">CATALOGUED WORKS</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Ma(e){let t=At(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,66+i.length*a+18),l=[t.leaf,t.ochre,t.leafSoft,"#6d8b74","#a07d4f","#5a7a6d"],s=i.map((f,g)=>{let h=56+g*a,d=Math.max(14,Math.round(f.percent/100*510)),$=l[g%l.length];return`<g>
        <rect x="28" y="${h}" width="804" height="34" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <circle cx="48" cy="${h+17}" r="5" fill="${$}" />
        <text x="66" y="${h+21.5}" font-family="${P}" font-size="13.5" font-weight="700" fill="${t.ink}">${c(u(f.name,16))}</text>
        <rect x="228" y="${h+12}" width="510" height="10" rx="5" fill="${t.barTrack}" />
        <rect x="228" y="${h+12}" width="${d}" height="10" rx="5" fill="${$}" opacity="0.9" />
        <text x="816" y="${h+21.5}" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.ink}">${f.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Flora Taxonomy Languages">
  <defs><clipPath id="bt-fl-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#bt-fl-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${r}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.leaf}">FLORA TAXONOMY \xB7 LANGUAGES</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">SPECIES RATIO</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Aa(e){let t=At(e),i=860,r=226,a=e.weeklyBars.slice(-26),o=Math.max(1,...a),l=[];for(let s=0;s<26;s++){let g=(a[s]??0)/o;for(let h=0;h<7;h++){let d=(s*4+h*7)%9/9,$=g<=.01?0:Math.min(4,Math.max(1,Math.round(g*3.5+d*.85))),x=32+s*20,p=70+h*18;l.push(`<rect x="${x}" y="${p}" width="14" height="14" rx="4" fill="${t.heat[$]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Seasonal Bloom 26 Weeks">
  <defs><clipPath id="bt-bl-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#bt-bl-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.leaf}">SEASONAL BLOOM \xB7 26 WEEKS</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">GROWTH LOG</text>

    ${l.join("")}

    <rect x="576" y="62" width="256" height="140" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">GROWING STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${P}" font-size="18" font-weight="700" fill="${t.leaf}">${e.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST BLOOM</text>
    <text x="812" y="132" text-anchor="end" font-family="${P}" font-size="18" font-weight="700" fill="${t.ochre}">${e.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">ENTRIES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${P}" font-size="18" font-weight="700" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function hi(e){return{"botanical-hero.svg":di(e),"botanical-notes.svg":Sa(e),"botanical-specimens.svg":va(e),"botanical-flora.svg":Ma(e),"botanical-bloom.svg":Aa(e)}}function Lt(e){return e.broadsheetStyleId==="noir-edition"?{isNoir:!0,paper:"#121214",surface:"#1a1a1d",rule:"#e8e3d9",ruleSoft:"#333338",ink:"#ece7dd",inkMuted:"#a6a198",inkSubtle:"#736f68",vermilion:"#c95649",barTrack:"#252529",heat:["#1c1c20","#3d3935","#736960","#b89f8a","#c95649"]}:{isNoir:!1,paper:"#f3eee4",surface:"#e9e2d4",rule:"#171614",ruleSoft:"#cbc3b4",ink:"#171614",inkMuted:"#4c4943",inkSubtle:"#78736a",vermilion:"#b83c2f",barTrack:"#dfd7c8",heat:["#e6dfd1","#c7bfb0","#8f887b","#4d4a44","#b83c2f"]}}function gi(e){let t=Lt(e),i=860,r=376,a=e.displayName.trim()||e.username.trim()||"Correspondent",o=(e.username.trim()||"editor").toUpperCase(),l=(e.role.trim()||"ENGINEERING").toUpperCase(),s=(e.location.trim()||"Z\xDCRICH").toUpperCase(),f=R(e.bio.trim()||"Special report on modern software architecture, open-source craft, and clean design.",50,3),g=e.tracks[0]?.name||"featured-edition",h=z(e.displayName,e.username),d=u(o,12),$=d.length>9?17:20,x=a.length>14?30:38,p=e.animateReels?`<style>
    @keyframes pressPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .press-dot { animation: pressPulse 2.4s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Swiss Broadsheet Front Page">
  <defs>
    <clipPath id="bs-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" /></clipPath>
    <clipPath id="bs-hero-photo"><rect x="614" y="106" width="214" height="162" /></clipPath>
  </defs>
  ${p}

  <g clip-path="url(#bs-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.paper}" />

    <!-- Top Masthead Banner -->
    <line x1="28" y1="22" x2="832" y2="22" stroke="${t.rule}" stroke-width="2.5" />
    <text x="28" y="40" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${t.inkMuted}">VOL. ${String(e.yearsActive||1).padStart(2,"0")} \xB7 NO. ${String(e.repoCount).padStart(3,"0")}</text>
    <text x="430" y="42" text-anchor="middle" font-family="${P}" font-size="${$}" font-weight="700" letter-spacing="2.4" fill="${t.ink}">THE ${c(d)} CHRONICLE</text>
    <circle class="press-dot" cx="732" cy="36" r="3" fill="${t.vermilion}" />
    <text x="832" y="40" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${t.vermilion}">LATE EDITION</text>

    <line x1="28" y1="54" x2="832" y2="54" stroke="${t.rule}" stroke-width="1" />
    <line x1="28" y1="58" x2="832" y2="58" stroke="${t.rule}" stroke-width="2" />

    <!-- Dateline Strip -->
    <text x="28" y="75" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">${c(s)}  \xB7  ${c(l)} DESK</text>
    <text x="832" y="75" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">GITHUB.COM/${c(o)}</text>
    <line x1="28" y1="84" x2="832" y2="84" stroke="${t.ruleSoft}" stroke-width="1" />

    <!-- Left Editorial Lead Column -->
    <rect x="28" y="102" width="88" height="18" fill="${t.vermilion}" />
    <text x="72" y="114.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.4" fill="#ffffff">FRONT PAGE</text>

    <text x="28" y="158" font-family="${P}" font-size="${x}" font-weight="700" fill="${t.ink}">${c(u(a,20))}</text>
    <line x1="28" y1="176" x2="586" y2="176" stroke="${t.rule}" stroke-width="1.2" />

    <text x="28" y="200" font-family="${C}" font-size="13.5" font-weight="500" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="28" y="219" font-family="${C}" font-size="13.5" font-weight="500" fill="${t.inkMuted}">${c(f[1])}</text>`:""}
    ${f[2]?`<text x="28" y="238" font-family="${C}" font-size="13.5" font-weight="500" fill="${t.inkMuted}">${c(f[2])}</text>`:""}

    <text x="28" y="268" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${t.vermilion}">LEAD DISPATCH:</text>
    <text x="142" y="268" font-family="${P}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(g,30))}</text>

    <!-- Vertical Column Rule -->
    <line x1="600" y1="98" x2="600" y2="288" stroke="${t.ruleSoft}" stroke-width="1" />

    <!-- Right Photographic Portrait Box -->
    <g clip-path="url(#bs-hero-photo)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="614" y="106" width="214" height="162" preserveAspectRatio="xMidYMid slice" />`:`<rect x="614" y="106" width="214" height="162" fill="${t.surface}" />
             <text x="721" y="198" text-anchor="middle" font-family="${P}" font-size="44" font-weight="700" fill="${t.ink}">${c(h)}</text>`}
    </g>
    <rect x="614" y="106" width="214" height="162" fill="none" stroke="${t.rule}" stroke-width="1.2" />
    <text x="614" y="284" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">FIG. 01 \u2014 ${c(u(a.toUpperCase(),22))}</text>

    <!-- Bottom 4-Column Tabulated Newspaper Strip -->
    <line x1="28" y1="298" x2="832" y2="298" stroke="${t.rule}" stroke-width="1.5" />

    <text x="28" y="318" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">DISPATCHES</text>
    <text x="28" y="346" font-family="${P}" font-size="24" font-weight="700" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>
    <line x1="224" y1="306" x2="224" y2="354" stroke="${t.ruleSoft}" stroke-width="1" />

    <text x="240" y="318" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">CITATIONS \u2605</text>
    <text x="240" y="346" font-family="${P}" font-size="24" font-weight="700" fill="${t.vermilion}">${e.totalStars.toLocaleString()}</text>
    <line x1="430" y1="306" x2="430" y2="354" stroke="${t.ruleSoft}" stroke-width="1" />

    <text x="446" y="318" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">EDITIONS / YR</text>
    <text x="446" y="346" font-family="${P}" font-size="24" font-weight="700" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
    <line x1="636" y1="306" x2="636" y2="354" stroke="${t.ruleSoft}" stroke-width="1" />

    <text x="652" y="318" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">SUBSCRIBERS</text>
    <text x="652" y="346" font-family="${P}" font-size="24" font-weight="700" fill="${t.ink}">${e.followers.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" fill="none" stroke="${t.rule}" stroke-width="1.5" />
</svg>`}function La(e){let t=Lt(e),i=860,r=206,a=e.displayName.trim()||e.username.trim()||"Correspondent",o=u(e.bio.trim()||"Editorial software engineering & open-source builds.",84),l=z(e.displayName,e.username),f=[{label:"DISPATCHES",value:e.repoCount.toLocaleString()},{label:"CITATIONS \u2605",value:e.totalStars.toLocaleString()},{label:"EDITIONS",value:e.totalContributions.toLocaleString()},{label:"READERS",value:e.followers.toLocaleString()}].map((g,h)=>{let d=168+h*169;return`<g>
        <line x1="${d}" y1="132" x2="${d+152}" y2="132" stroke="${t.rule}" stroke-width="1" />
        <text x="${d}" y="150" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d}" y="176" font-family="${P}" font-size="20" font-weight="700" fill="${h===1?t.vermilion:t.ink}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Editorial Byline">
  <defs>
    <clipPath id="bs-by-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" /></clipPath>
    <clipPath id="bs-by-av"><rect x="28" y="64" width="118" height="118" /></clipPath>
  </defs>
  <g clip-path="url(#bs-by-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.paper}" />
    <text x="28" y="30" font-family="${n}" font-size="10" font-weight="800" letter-spacing="2" fill="${t.vermilion}">SECTION A \xB7 EDITORIAL BYLINE</text>
    <text x="832" y="30" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">@${c(e.username||"editor")} \xB7 ${c(e.location||"Desk")}</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${t.rule}" stroke-width="1.5" />

    <g clip-path="url(#bs-by-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`:`<rect x="28" y="64" width="118" height="118" fill="${t.surface}" />
             <text x="87" y="132" text-anchor="middle" font-family="${P}" font-size="32" font-weight="700" fill="${t.ink}">${c(l)}</text>`}
    </g>
    <rect x="28" y="64" width="118" height="118" fill="none" stroke="${t.rule}" stroke-width="1.2" />

    <text x="168" y="88" font-family="${P}" font-size="28" font-weight="700" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">${c((e.role||"Editor").toUpperCase())}</text>
    <text x="168" y="114" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" fill="none" stroke="${t.rule}" stroke-width="1.5" />
</svg>`}function Ta(e){let t=Lt(e),i=860,r=346,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*412,d=62+g*136,$=392,x=122,p=R(l.description||"Front-page engineering dispatch and release notes.",48,2);return`<g>
        <line x1="${h}" y1="${d}" x2="${h+$}" y2="${d}" stroke="${t.rule}" stroke-width="1.8" />
        <text x="${h}" y="${d+20}" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.4" fill="${t.vermilion}">DISPATCH NO. 0${s+1}</text>
        <text x="${h+$}" y="${d+20}" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.ink}">\u2605 ${l.stars.toLocaleString()}</text>

        <text x="${h}" y="${d+48}" font-family="${P}" font-size="19" font-weight="700" fill="${t.ink}">${c(u(l.name,28))}</text>
        <text x="${h}" y="${d+70}" font-family="${C}" font-size="12" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h}" y="${d+87}" font-family="${C}" font-size="12" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <line x1="${h}" y1="${d+104}" x2="${h+$}" y2="${d+104}" stroke="${t.ruleSoft}" stroke-width="1" />
        <text x="${h}" y="${d+118}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.ink}">${c(u(l.language||"Print",18).toUpperCase())}</text>
        <text x="${h+$}" y="${d+118}" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">COLUMN ${s+1}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Broadsheet Dispatches">
  <defs><clipPath id="bs-di-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" /></clipPath></defs>
  <g clip-path="url(#bs-di-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.paper}" />
    <text x="28" y="30" font-family="${n}" font-size="10" font-weight="800" letter-spacing="2" fill="${t.vermilion}">SECTION B \xB7 FEATURED DISPATCHES</text>
    <text x="832" y="30" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">NO. 01 \u2014 04</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${t.rule}" stroke-width="1.5" />
    <line x1="430" y1="58" x2="430" y2="324" stroke="${t.ruleSoft}" stroke-width="1" />
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" fill="none" stroke="${t.rule}" stroke-width="1.5" />
</svg>`}function Pa(e){let t=Lt(e),i=e.genres.slice(0,6),r=860,a=40,o=Math.max(176,68+i.length*a+18),l=i.map((s,f)=>{let g=60+f*a,h=Math.max(12,Math.round(s.percent/100*490));return`<g>
        <text x="28" y="${g+18}" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">0${f+1}</text>
        <text x="64" y="${g+18}" font-family="${P}" font-size="14" font-weight="700" fill="${t.ink}">${c(u(s.name,16))}</text>
        <rect x="242" y="${g+7}" width="490" height="12" fill="${t.barTrack}" />
        <rect x="242" y="${g+7}" width="${h}" height="12" fill="${f===0?t.vermilion:t.ink}" opacity="${f===0?"0.92":"0.82"}" />
        <text x="832" y="${g+18}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${s.percent}%</text>
        <line x1="28" y1="${g+31}" x2="832" y2="${g+31}" stroke="${t.ruleSoft}" stroke-width="0.8" />
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Broadsheet Language Index">
  <defs><clipPath id="bs-in-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="6" /></clipPath></defs>
  <g clip-path="url(#bs-in-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.paper}" />
    <text x="28" y="30" font-family="${n}" font-size="10" font-weight="800" letter-spacing="2" fill="${t.vermilion}">SECTION C \xB7 LANGUAGE INDEX</text>
    <text x="832" y="30" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">STATISTICAL CHART</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${t.rule}" stroke-width="1.5" />
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="6" fill="none" stroke="${t.rule}" stroke-width="1.5" />
</svg>`}function Ia(e){let t=Lt(e),i=860,r=248,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=[];for(let f=0;f<26;f++){let g=o[f]||0,h=g/l;for(let d=0;d<7;d++){let $=(f*11+d*29+g*13)%100/100,x=0;if(g>0){let p=h*.72+$*.45;p>.92?x=4:p>.66?x=3:p>.42?x=2:p>.22&&(x=1)}s.push(`<rect x="${28+f*20}" y="${64+d*20}" width="15" height="15" fill="${t.heat[x]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Broadsheet Publication Almanac">
  <defs><clipPath id="bs-al-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" /></clipPath></defs>
  <g clip-path="url(#bs-al-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.paper}" />
    <text x="28" y="30" font-family="${n}" font-size="10" font-weight="800" letter-spacing="2" fill="${t.vermilion}">SECTION D \xB7 PUBLICATION ALMANAC</text>
    <text x="832" y="30" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">26-WEEK PRINT LEDGER</text>
    <line x1="28" y1="42" x2="832" y2="42" stroke="${t.rule}" stroke-width="1.5" />

    ${s.join(`
`)}
    <text x="28" y="224" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">26 WEEKS IN PRINT</text>

    <line x1="564" y1="62" x2="564" y2="224" stroke="${t.ruleSoft}" stroke-width="1" />

    <text x="582" y="80" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">PRINT RUN</text>
    <text x="832" y="96" text-anchor="end" font-family="${P}" font-size="24" font-weight="700" fill="${t.vermilion}">${e.currentStreak}d</text>
    <line x1="582" y1="110" x2="832" y2="110" stroke="${t.ruleSoft}" stroke-width="1" />

    <text x="582" y="134" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST RUN</text>
    <text x="832" y="150" text-anchor="end" font-family="${P}" font-size="24" font-weight="700" fill="${t.ink}">${e.longestStreak}d</text>
    <line x1="582" y1="164" x2="832" y2="164" stroke="${t.ruleSoft}" stroke-width="1" />

    <text x="582" y="188" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">ANNUAL EDITIONS</text>
    <text x="832" y="206" text-anchor="end" font-family="${P}" font-size="24" font-weight="700" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="6" fill="none" stroke="${t.rule}" stroke-width="1.5" />
</svg>`}function $i(e){return{"broadsheet-hero.svg":gi(e),"broadsheet-byline.svg":La(e),"broadsheet-dispatches.svg":Ta(e),"broadsheet-index.svg":Pa(e),"broadsheet-almanac.svg":Ia(e)}}var Tt="'DIN Alternate', 'Bahnschrift', 'Helvetica Neue', Arial, sans-serif";function Pt(e){return e.cadStyleId==="graphite-vellum"?{isLight:!0,bg:"#f4f0e6",surface:"#faf7f0",surfaceAlt:"#eae4d7",grid:"#dfd8c8",border:"#bfb7a6",line:"#2b5582",accent:"#2b5582",secondary:"#b3433a",ink:"#1a2028",inkMuted:"#4c5562",inkSubtle:"#7b838f",barTrack:"#e3ddd0",heat:["#e6e0d2","#c3d2e1","#8baac8","#4c79a6","#2b5582"]}:{isLight:!1,bg:"#0e2642",surface:"#133154",surfaceAlt:"#193d66",grid:"#1d4570",border:"#386899",line:"#72bde8",accent:"#72bde8",secondary:"#e2a656",ink:"#eef5fc",inkMuted:"#a6c4df",inkSubtle:"#7297ba",barTrack:"#183b63",heat:["#16365b","#225282","#3a78ad","#5ca3d6","#e2a656"]}}function It(e,t,i){let r=[];for(let a=32;a<e;a+=32)r.push(`<line x1="${a}" y1="0" x2="${a}" y2="${t}" stroke="${i}" stroke-width="0.6" />`);for(let a=32;a<t;a+=32)r.push(`<line x1="0" y1="${a}" x2="${e}" y2="${a}" stroke="${i}" stroke-width="0.6" />`);return`<g opacity="0.6">${r.join("")}</g>`}function Ra(e,t,i,r){let a=t+13,o=i+13,l=e%4;return l===0?`<g stroke="${r.accent}" stroke-width="1.2" fill="none">
      <rect x="${t}" y="${i}" width="26" height="26" rx="3" fill="${r.surfaceAlt}" stroke="${r.border}" stroke-width="1" />
      <polygon points="${a},${o-7} ${a+6.5},${o-3.5} ${a+6.5},${o+3.5} ${a},${o+7} ${a-6.5},${o+3.5} ${a-6.5},${o-3.5}" />
      <line x1="${a}" y1="${o}" x2="${a}" y2="${o+7}" />
      <line x1="${a}" y1="${o}" x2="${a+6.5}" y2="${o-3.5}" />
      <line x1="${a}" y1="${o}" x2="${a-6.5}" y2="${o-3.5}" />
    </g>`:l===1?`<g stroke="${r.secondary}" stroke-width="1.2" fill="none">
      <rect x="${t}" y="${i}" width="26" height="26" rx="3" fill="${r.surfaceAlt}" stroke="${r.border}" stroke-width="1" />
      <circle cx="${a}" cy="${o}" r="6.5" />
      <line x1="${a-9}" y1="${o}" x2="${a+9}" y2="${o}" />
      <line x1="${a}" y1="${o-9}" x2="${a}" y2="${o+9}" />
    </g>`:l===2?`<g stroke="${r.accent}" stroke-width="1.2" fill="none">
      <rect x="${t}" y="${i}" width="26" height="26" rx="3" fill="${r.surfaceAlt}" stroke="${r.border}" stroke-width="1" />
      <polygon points="${a},${o-6.5} ${a+7},${o+5.5} ${a-7},${o+5.5}" />
      <line x1="${a}" y1="${o-6.5}" x2="${a}" y2="${o+5.5}" stroke="${r.secondary}" />
    </g>`:`<g stroke="${r.accent}" stroke-width="1.2" fill="none">
    <rect x="${t}" y="${i}" width="26" height="26" rx="3" fill="${r.surfaceAlt}" stroke="${r.border}" stroke-width="1" />
    <rect x="${a-6}" y="${o-6}" width="12" height="12" />
    <line x1="${a-6}" y1="${o}" x2="${a+6}" y2="${o}" stroke="${r.secondary}" />
    <line x1="${a}" y1="${o-6}" x2="${a}" y2="${o+6}" stroke="${r.secondary}" />
  </g>`}function xi(e){let t=Pt(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"ARCHITECT").toUpperCase(),o=(e.username.trim()||"architect").toUpperCase(),l=(e.role.trim()||"SYSTEMS ARCHITECT").toUpperCase(),s=(e.location.trim()||"STUDIO 01").toUpperCase(),f=R(e.bio.trim()||"Drafting modular systems with structural clarity and engineering rigor.",46,2),g=z(e.displayName,e.username),h=e.animateReels?`<style>
    @keyframes cadScan {
      0%, 100% { transform: translateY(0px); opacity: 0.45; }
      50% { transform: translateY(156px); opacity: 0.85; }
    }
    .cad-scan { animation: cadScan 6.5s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Architectural CAD Sheet">
  <defs>
    <clipPath id="cad-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" /></clipPath>
    <clipPath id="cad-hero-av"><rect x="34" y="84" width="76" height="76" rx="4" /></clipPath>
  </defs>
  ${h}
  <g clip-path="url(#cad-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    ${It(i,r,t.grid)}
    <!-- Technical sheet margin frame -->
    <rect x="14" y="14" width="${i-28}" height="${r-28}" fill="none" stroke="${t.border}" stroke-width="1.4" />

    <!-- Top drafting title ribbon -->
    <line x1="14" y1="48" x2="${i-14}" y2="48" stroke="${t.border}" stroke-width="1.1" />
    <text x="30" y="35" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">SHEET A-01 // MASTER ELEVATION</text>
    <text x="830" y="35" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.secondary}">SCALE 1:100 \xB7 REV ${e.yearsActive}.0</text>

    <!-- Portrait elevation -->
    <g clip-path="url(#cad-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="34" y="84" width="76" height="76" preserveAspectRatio="xMidYMid slice" />`:`<rect x="34" y="84" width="76" height="76" fill="${t.surfaceAlt}" />
             <text x="72" y="131" text-anchor="middle" font-family="${Tt}" font-size="24" font-weight="800" fill="${t.accent}">${c(g)}</text>`}
    </g>
    <rect x="34" y="84" width="76" height="76" rx="4" fill="none" stroke="${t.accent}" stroke-width="1.4" />

    <!-- Identity & Bio -->
    <text x="128" y="102" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.secondary}">${c(u(l,30))} \xB7 ${c(s)}</text>
    <text x="128" y="136" font-family="${Tt}" font-size="${a.length>15?28:34}" font-weight="900" letter-spacing="1.4" fill="${t.ink}">${c(u(a,22))}</text>
    <text x="128" y="156" font-family="${n}" font-size="11" fill="${t.inkMuted}">@${c(o)}</text>

    <text x="34" y="198" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="34" y="218" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Engineering Title Block Schedule (bottom-left) -->
    <rect x="34" y="250" width="464" height="94" fill="${t.surface}" stroke="${t.border}" stroke-width="1.2" />
    <line x1="188" y1="250" x2="188" y2="344" stroke="${t.border}" stroke-width="1" />
    <line x1="342" y1="250" x2="342" y2="344" stroke="${t.border}" stroke-width="1" />
    <line x1="34" y1="278" x2="498" y2="278" stroke="${t.border}" stroke-width="0.9" />

    <text x="48" y="268" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">MODULES</text>
    <text x="48" y="318" font-family="${n}" font-size="22" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <text x="202" y="268" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">STARS \u2605</text>
    <text x="202" y="318" font-family="${n}" font-size="22" font-weight="800" fill="${t.secondary}">${e.totalStars.toLocaleString()}</text>

    <text x="356" y="268" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">REVISIONS / YR</text>
    <text x="356" y="318" font-family="${n}" font-size="22" font-weight="800" fill="${t.accent}">${e.totalContributions.toLocaleString()}</text>

    <!-- Isometric Architectural Wireframe Drawing (right) -->
    <rect x="524" y="72" width="302" height="272" fill="${t.surface}" stroke="${t.border}" stroke-width="1.2" />
    <text x="538" y="92" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">ISO PROJECTION // FIG 01</text>

    <!-- Dimension callout rails -->
    <line x1="548" y1="322" x2="802" y2="322" stroke="${t.secondary}" stroke-width="0.9" stroke-dasharray="3 3" />
    <text x="675" y="335" text-anchor="middle" font-family="${n}" font-size="8.5" fill="${t.secondary}">SPAN 860.0 MM</text>

    <!-- Isometric architectural pavilion wireframe -->
    <g stroke="${t.line}" stroke-width="1.4" fill="none">
      <!-- Outer base slab -->
      <polygon points="675,286 780,236 675,186 570,236" fill="${t.accent}" fill-opacity="0.06" />
      <!-- Upper cantilevered roof -->
      <polygon points="675,204 780,154 675,104 570,154" fill="${t.accent}" fill-opacity="0.1" />
      <!-- Structural columns -->
      <line x1="675" y1="204" x2="675" y2="286" />
      <line x1="780" y1="154" x2="780" y2="236" />
      <line x1="570" y1="154" x2="570" y2="236" />
      <line x1="675" y1="104" x2="675" y2="186" stroke-dasharray="4 3" opacity="0.55" />
      <!-- Inner mezzanine core -->
      <polygon points="675,238 726,214 675,190 624,214" stroke="${t.secondary}" stroke-width="1.2" />
      <line x1="624" y1="176" x2="624" y2="214" stroke="${t.secondary}" stroke-width="1.1" />
      <line x1="726" y1="176" x2="726" y2="214" stroke="${t.secondary}" stroke-width="1.1" />
    </g>
    <!-- Animated drafting scanline -->
    <line class="cad-scan" x1="538" y1="112" x2="812" y2="112" stroke="${t.secondary}" stroke-width="1.3" />
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function za(e){let t=Pt(e),i=860,r=200,a=(e.displayName.trim()||e.username.trim()||"ARCHITECT").toUpperCase(),o=u(e.bio.trim()||"Engineering clean architecture with measurable specifications.",86),l=z(e.displayName,e.username),f=[{label:"MODULES",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.secondary},{label:"REVISIONS",value:e.totalContributions.toLocaleString(),color:t.accent},{label:"REVIEWERS",value:e.followers.toLocaleString(),color:t.ink}].map((g,h)=>{let d=166+h*169;return`<g>
        <rect x="${d}" y="124" width="157" height="52" rx="4" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="144" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="166" font-family="${n}" font-size="16" font-weight="800" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Specification Block">
  <defs>
    <clipPath id="cad-sp-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" /></clipPath>
    <clipPath id="cad-sp-av"><rect x="30" y="60" width="114" height="114" rx="4" /></clipPath>
  </defs>
  <g clip-path="url(#cad-sp-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    ${It(i,r,t.grid)}
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1.1" />
    <text x="26" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">TITLE BLOCK // SPECIFICATION</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">@${c((e.username||"arch").toUpperCase())} \xB7 ${c((e.location||"STUDIO").toUpperCase())}</text>

    <g clip-path="url(#cad-sp-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="30" y="60" width="114" height="114" preserveAspectRatio="xMidYMid slice" />`:`<rect x="30" y="60" width="114" height="114" fill="${t.surfaceAlt}" />
             <text x="87" y="128" text-anchor="middle" font-family="${Tt}" font-size="32" font-weight="800" fill="${t.accent}">${c(l)}</text>`}
    </g>
    <rect x="30" y="60" width="114" height="114" rx="4" fill="none" stroke="${t.accent}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${Tt}" font-size="26" font-weight="900" letter-spacing="1.2" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.secondary}">${c((e.role||"ARCHITECT").toUpperCase())}</text>
    <text x="166" y="106" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function Ba(e){let t=Pt(e),i=860,r=342,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=60+g*136,$=394,x=122,p=R(l.description||"Dimensioned structural software blueprint.",46,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="5" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        ${Ra(s,h+14,d+12,t)}
        <text x="${h+50}" y="${d+25}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.accent}">DWG-0${s+1} // DETAIL</text>
        <text x="${h+$-16}" y="${d+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.secondary}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+44}" x2="${h+$-16}" y2="${d+44}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${h+14}" y="${d+65}" font-family="${Tt}" font-size="18.5" font-weight="800" letter-spacing="0.8" fill="${t.ink}">${c(u(l.name.toUpperCase(),28))}</text>
        <text x="${h+14}" y="${d+83}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+98}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <text x="${h+14}" y="${d+114}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.accent}">${c(u(l.language||"SPEC",16).toUpperCase())}</text>
        <text x="${h+$-16}" y="${d+114}" text-anchor="end" font-family="${n}" font-size="9" fill="${t.inkSubtle}">APPROVED</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="CAD Structural Modules">
  <defs><clipPath id="cad-md-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" /></clipPath></defs>
  <g clip-path="url(#cad-md-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    ${It(i,r,t.grid)}
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1.1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">STRUCTURAL MODULES // DWG-01 \u2014 04</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.secondary}">TOLERANCE \xB10.01</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function Ea(e){let t=Pt(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,66+i.length*a+18),l=i.map((s,f)=>{let g=56+f*a,h=Math.max(14,Math.round(s.percent/100*510)),d=f===0?t.accent:f===1?t.secondary:t.line;return`<g>
        <rect x="28" y="${g}" width="804" height="34" rx="4" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="42" y="${g+21}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.secondary}">M-0${f+1}</text>
        <text x="88" y="${g+21.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(s.name,16))}</text>
        <rect x="228" y="${g+11}" width="510" height="12" rx="2" fill="${t.barTrack}" stroke="${t.border}" stroke-width="0.8" />
        <rect x="229" y="${g+12}" width="${h}" height="10" rx="1.5" fill="${d}" opacity="0.88" />
        <text x="816" y="${g+21.5}" text-anchor="end" font-family="${n}" font-size="12" font-weight="800" fill="${t.ink}">${s.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Bill of Materials Languages">
  <defs><clipPath id="cad-mt-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="8" /></clipPath></defs>
  <g clip-path="url(#cad-mt-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    ${It(r,o,t.grid)}
    <rect x="0" y="0" width="${r}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${r}" y2="38" stroke="${t.border}" stroke-width="1.1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">BILL OF MATERIALS // LANGUAGES</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">SPECIFIED SHARE</text>
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="8" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function Na(e){let t=Pt(e),i=860,r=226,a=e.weeklyBars.slice(-26),o=Math.max(1,...a),l=[];for(let s=0;s<26;s++){let g=(a[s]??0)/o;for(let h=0;h<7;h++){let d=(s*3+h*7)%10/10,$=g<=.01?0:Math.min(4,Math.max(1,Math.round(g*3.5+d*.85))),x=32+s*20,p=70+h*18;l.push(`<rect x="${x}" y="${p}" width="14" height="14" rx="2" fill="${t.heat[$]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Revision Schedule 26 Weeks">
  <defs><clipPath id="cad-sc-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" /></clipPath></defs>
  <g clip-path="url(#cad-sc-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    ${It(i,r,t.grid)}
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1.1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">REVISION SCHEDULE // 26 WEEKS</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.secondary}">BUILD CADENCE</text>

    ${l.join("")}

    <rect x="576" y="62" width="256" height="140" rx="5" fill="${t.surface}" stroke="${t.border}" stroke-width="1.1" />
    <text x="596" y="88" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">BUILD STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.accent}">${e.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">PEAK SPRINT</text>
    <text x="812" y="132" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.secondary}">${e.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">REVISIONS / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="8" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function pi(e){return{"cad-hero.svg":xi(e),"cad-spec.svg":za(e),"cad-modules.svg":Ba(e),"cad-materials.svg":Ea(e),"cad-schedule.svg":Na(e)}}function Rt(e){return e.chronoStyleId==="ivory-dial"?{isLight:!0,bg:"#f5f1e8",surface:"#fbf8f2",surfaceAlt:"#ece6d9",dialFace:"#faf7f0",bezel:"#d5cbb8",border:"#d6cebe",accent:"#2b4d7d",secondary:"#9c6e3b",ink:"#171c24",inkMuted:"#4c5460",inkSubtle:"#7b828e",barTrack:"#e4ddd0",heat:["#e7e1d4","#c5d1e2","#8da7c7","#4e73a1","#2b4d7d"]}:{isLight:!1,bg:"#101318",surface:"#161b23",surfaceAlt:"#1e2530",dialFace:"#121720",bezel:"#2c3544",border:"#27303e",accent:"#d4af70",secondary:"#7fa4c4",ink:"#f1eee8",inkMuted:"#a2aab7",inkSubtle:"#6c7585",barTrack:"#1f2633",heat:["#1b212c","#3c3629","#6b5b3c","#a38652","#d4af70"]}}function Oa(e,t,i,r){let a=t+13,o=i+13,l=e%4;return l===0?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.accent}" stroke-width="1.2" />
      <circle cx="${a}" cy="${o}" r="6" fill="none" stroke="${r.secondary}" stroke-width="1" />
      <line x1="${a-6}" y1="${o}" x2="${a+6}" y2="${o}" stroke="${r.accent}" stroke-width="1.1" />
      <line x1="${a}" y1="${o-6}" x2="${a}" y2="${o+6}" stroke="${r.accent}" stroke-width="1.1" />
      <circle cx="${a}" cy="${o}" r="2.2" fill="${r.accent}" />
    </g>`:l===1?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.secondary}" stroke-width="1.2" />
      <circle cx="${a}" cy="${o}" r="5.2" fill="none" stroke="${r.accent}" stroke-width="1.5" stroke-dasharray="2.6 2" />
      <circle cx="${a}" cy="${o}" r="2" fill="${r.ink}" />
    </g>`:l===2?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.accent}" stroke-width="1.2" />
      <line x1="${a}" y1="${o}" x2="${a}" y2="${o-6.5}" stroke="${r.ink}" stroke-width="1.4" stroke-linecap="round" />
      <line x1="${a}" y1="${o}" x2="${a+4.8}" y2="${o+2.5}" stroke="${r.accent}" stroke-width="1.3" stroke-linecap="round" />
      <circle cx="${a}" cy="${o}" r="1.8" fill="${r.accent}" />
    </g>`:`<g>
    <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.secondary}" stroke-width="1.2" />
    <polygon points="${a},${o-6.5} ${a+5.5},${o} ${a},${o+6.5} ${a-5.5},${o}" fill="none" stroke="${r.accent}" stroke-width="1.3" />
    <circle cx="${a}" cy="${o}" r="2.2" fill="${r.secondary}" />
  </g>`}function yi(e){let t=Rt(e),i=860,r=376,a=e.displayName.trim()||e.username.trim()||"Horologist",o=e.username.trim()||"watchmaker",l=(e.role.trim()||"Systems Architect").toUpperCase(),s=(e.location.trim()||"GENEVA").toUpperCase(),f=R(e.bio.trim()||"Engineering software with Swiss mechanical precision and enduring craft.",46,2),g=z(e.displayName,e.username),h=`CAL. ${Math.max(19,20+(e.yearsActive||1))}04`,d=678,$=194,x=[];for(let y=0;y<60;y++){let m=y*6*Math.PI/180,b=y%5===0,w=114,S=b?100:108,v=(d+Math.sin(m)*S).toFixed(1),k=($-Math.cos(m)*S).toFixed(1),M=(d+Math.sin(m)*w).toFixed(1),A=($-Math.cos(m)*w).toFixed(1);x.push(`<line x1="${v}" y1="${k}" x2="${M}" y2="${A}" stroke="${b?t.accent:t.inkSubtle}" stroke-width="${b?2:.9}" stroke-linecap="round" opacity="${b?.95:.55}" />`)}let p=e.animateReels?`<style>
    @keyframes chronoSweep {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .chrono-sec {
      transform-origin: ${d}px ${$}px;
      animation: chronoSweep 18s linear infinite;
    }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Swiss Chronograph Hero">
  <defs>
    <clipPath id="ch-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="ch-hero-av"><circle cx="72" cy="144" r="36" /></clipPath>
  </defs>
  ${p}
  <g clip-path="url(#ch-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <!-- Top horological rail -->
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="2" fill="${t.accent}">CHRONOM\xC8TRE CERTIFI\xC9 \xB7 ${c(h)}</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${t.inkMuted}">${c(s)} \xB7 ${e.yearsActive}Y RESERVE</text>

    <!-- Portrait medallion + Identity -->
    <g clip-path="url(#ch-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="36" y="108" width="72" height="72" preserveAspectRatio="xMidYMid slice" />`:`<rect x="36" y="108" width="72" height="72" fill="${t.surfaceAlt}" />
             <text x="72" y="153" text-anchor="middle" font-family="${P}" font-size="24" font-weight="700" fill="${t.accent}">${c(g)}</text>`}
    </g>
    <circle cx="72" cy="144" r="36" fill="none" stroke="${t.accent}" stroke-width="1.6" />
    <circle cx="72" cy="144" r="40" fill="none" stroke="${t.border}" stroke-width="0.9" stroke-dasharray="3 3" />

    <text x="128" y="130" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.6" fill="${t.secondary}">${c(u(l,32))}</text>
    <text x="128" y="164" font-family="${P}" font-size="${a.length>16?28:34}" font-weight="700" fill="${t.ink}">${c(u(a,22))}</text>
    <text x="128" y="185" font-family="${n}" font-size="11" fill="${t.inkMuted}">@${c(o)}</text>

    <!-- Bio copy -->
    <text x="36" y="226" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="36" y="246" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Three machined metric plates -->
    <g>
      <rect x="36" y="274" width="144" height="68" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
      <text x="50" y="296" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">REPOSITORIES</text>
      <text x="50" y="324" font-family="${n}" font-size="20" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

      <rect x="194" y="274" width="144" height="68" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
      <text x="208" y="296" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">STARS EARNED</text>
      <text x="208" y="324" font-family="${n}" font-size="20" font-weight="800" fill="${t.accent}">${e.totalStars.toLocaleString()}</text>

      <rect x="352" y="274" width="144" height="68" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
      <text x="366" y="296" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">ANNUAL BEATS</text>
      <text x="366" y="324" font-family="${n}" font-size="20" font-weight="800" fill="${t.secondary}">${e.totalContributions.toLocaleString()}</text>
    </g>

    <!-- Machined Swiss Watch Dial -->
    <g>
      <!-- Crown & pushers -->
      <rect x="${d+124}" y="${$-14}" width="12" height="28" rx="3" fill="${t.bezel}" stroke="${t.border}" stroke-width="1" />
      <rect x="${d+104}" y="${$-78}" width="12" height="18" rx="3" transform="rotate(32 ${d+110} ${$-69})" fill="${t.bezel}" stroke="${t.border}" stroke-width="1" />
      <rect x="${d+104}" y="${$+60}" width="12" height="18" rx="3" transform="rotate(-32 ${d+110} ${$+69})" fill="${t.bezel}" stroke="${t.border}" stroke-width="1" />

      <!-- Outer bezel & dial -->
      <circle cx="${d}" cy="${$}" r="128" fill="${t.surface}" stroke="${t.bezel}" stroke-width="5" />
      <circle cx="${d}" cy="${$}" r="120" fill="${t.dialFace}" stroke="${t.accent}" stroke-width="1" opacity="0.9" />
      ${x.join("")}

      <!-- Dial brand signature -->
      <text x="${d}" y="${$-54}" text-anchor="middle" font-family="${P}" font-size="11" font-weight="700" letter-spacing="2.2" fill="${t.ink}">GEN\xC8VE</text>
      <text x="${d}" y="${$-41}" text-anchor="middle" font-family="${n}" font-size="7.5" letter-spacing="1.4" fill="${t.inkSubtle}">AUTOMATIC \xB7 28,800 VPH</text>

      <!-- 3 Sub-dials -->
      <circle cx="${d-46}" cy="${$+8}" r="24" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="1" />
      <text x="${d-46}" y="${$+6}" text-anchor="middle" font-family="${n}" font-size="11" font-weight="800" fill="${t.ink}">${e.currentStreak}D</text>
      <text x="${d-46}" y="${$+19}" text-anchor="middle" font-family="${n}" font-size="6.5" letter-spacing="0.8" fill="${t.inkSubtle}">STREAK</text>

      <circle cx="${d+46}" cy="${$+8}" r="24" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="1" />
      <text x="${d+46}" y="${$+6}" text-anchor="middle" font-family="${n}" font-size="11" font-weight="800" fill="${t.accent}">${e.followers}</text>
      <text x="${d+46}" y="${$+19}" text-anchor="middle" font-family="${n}" font-size="6.5" letter-spacing="0.8" fill="${t.inkSubtle}">CREW</text>

      <circle cx="${d}" cy="${$+54}" r="24" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="1" />
      <text x="${d}" y="${$+52}" text-anchor="middle" font-family="${n}" font-size="11" font-weight="800" fill="${t.secondary}">${e.longestStreak}D</text>
      <text x="${d}" y="${$+65}" text-anchor="middle" font-family="${n}" font-size="6.5" letter-spacing="0.8" fill="${t.inkSubtle}">PEAK</text>

      <!-- Hour & minute hands -->
      <line x1="${d}" y1="${$}" x2="${d-40}" y2="${$-36}" stroke="${t.ink}" stroke-width="3.6" stroke-linecap="round" />
      <line x1="${d}" y1="${$}" x2="${d+64}" y2="${$-46}" stroke="${t.ink}" stroke-width="2.4" stroke-linecap="round" />
      <!-- Animated sweeping second hand -->
      <g class="chrono-sec">
        <line x1="${d}" y1="${$+22}" x2="${d}" y2="${$-98}" stroke="${t.accent}" stroke-width="1.3" stroke-linecap="round" />
        <circle cx="${d}" cy="${$-72}" r="2.2" fill="${t.accent}" />
      </g>
      <circle cx="${d}" cy="${$}" r="5" fill="${t.accent}" stroke="${t.dialFace}" stroke-width="1.5" />
    </g>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Da(e){let t=Rt(e),i=860,r=204,a=e.displayName.trim()||e.username.trim()||"Horologist",o=u(e.bio.trim()||"Building calibrated software systems with mechanical reliability.",88),l=z(e.displayName,e.username),f=[{label:"REPOSITORIES",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.accent},{label:"BEATS / YR",value:e.totalContributions.toLocaleString(),color:t.secondary},{label:"FOLLOWERS",value:e.followers.toLocaleString(),color:t.ink}].map((g,h)=>{let d=166+h*169;return`<g>
        <rect x="${d}" y="128" width="157" height="54" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="148" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="170" font-family="${n}" font-size="16" font-weight="800" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Caliber Specification">
  <defs>
    <clipPath id="ch-cal-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="ch-cal-av"><circle cx="88" cy="122" r="52" /></clipPath>
  </defs>
  <g clip-path="url(#ch-cal-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="26" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">CALIBER SPECIFICATION</text>
    <text x="834" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">@${c(e.username||"watchmaker")} \xB7 ${c(e.location||"Geneva")}</text>

    <g clip-path="url(#ch-cal-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="36" y="70" width="104" height="104" preserveAspectRatio="xMidYMid slice" />`:`<rect x="36" y="70" width="104" height="104" fill="${t.surfaceAlt}" />
             <text x="88" y="132" text-anchor="middle" font-family="${P}" font-size="30" font-weight="700" fill="${t.accent}">${c(l)}</text>`}
    </g>
    <circle cx="88" cy="122" r="52" fill="none" stroke="${t.accent}" stroke-width="1.5" />

    <text x="166" y="86" font-family="${P}" font-size="26" font-weight="700" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="834" y="82" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.secondary}">${c((e.role||"Watchmaker").toUpperCase())}</text>
    <text x="166" y="110" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Ga(e){let t=Rt(e),i=860,r=344,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=62+g*136,$=394,x=122,p=R(l.description||"Calibrated mechanical engineering module.",46,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="9" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        ${Oa(s,h+14,d+12,t)}
        <text x="${h+48}" y="${d+25}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.accent}">CAL-0${s+1} \xB7 COMPLICATION</text>
        <text x="${h+$-16}" y="${d+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.accent}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+44}" x2="${h+$-16}" y2="${d+44}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${h+14}" y="${d+65}" font-family="${P}" font-size="18" font-weight="700" fill="${t.ink}">${c(u(l.name,28))}</text>
        <text x="${h+14}" y="${d+83}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+98}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <text x="${h+14}" y="${d+114}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.secondary}">${c(u(l.language||"CALIBER",16).toUpperCase())}</text>
        <text x="${h+$-16}" y="${d+114}" text-anchor="end" font-family="${n}" font-size="9" fill="${t.inkSubtle}">CERTIFIED</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Swiss Chronograph Complications">
  <defs><clipPath id="ch-comp-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#ch-comp-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">COMPLICATIONS \xB7 FEATURED WORKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">4 CALIBERS</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Fa(e){let t=Rt(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,68+i.length*a+18),l=i.map((s,f)=>{let g=58+f*a,h=Math.max(14,Math.round(s.percent/100*510)),d=f===0?t.accent:f===1?t.secondary:s.color||t.accent;return`<g>
        <rect x="28" y="${g}" width="804" height="34" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="44" y="${g+21}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkSubtle}">0${f+1}</text>
        <text x="74" y="${g+21.5}" font-family="${C}" font-size="13" font-weight="600" fill="${t.ink}">${c(u(s.name,16))}</text>
        <rect x="228" y="${g+12}" width="510" height="10" rx="5" fill="${t.barTrack}" />
        <rect x="228" y="${g+12}" width="${h}" height="10" rx="5" fill="${d}" opacity="0.9" />
        <text x="816" y="${g+21.5}" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.ink}">${s.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Gear Train Languages">
  <defs><clipPath id="ch-gears-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#ch-gears-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${r}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">GEAR TRAIN \xB7 LANGUAGE TORQUE</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">SHARE ALLOCATION</text>
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Ha(e){let t=Rt(e),i=860,r=228,a=e.weeklyBars.slice(-26),o=Math.max(1,...a),l=[];for(let s=0;s<26;s++){let g=(a[s]??0)/o;for(let h=0;h<7;h++){let d=(s*7+h*5)%9/9,$=g<=.01?0:Math.min(4,Math.max(1,Math.round(g*3.5+d*.9))),x=32+s*20,p=72+h*18;l.push(`<rect x="${x}" y="${p}" width="14" height="14" rx="3" fill="${t.heat[$]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Chronograph 26-Week Cadence">
  <defs><clipPath id="ch-act-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#ch-act-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.accent}">CHRONOGRAPH LOG \xB7 26 WEEKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">ESCAPEMENT CADENCE</text>

    ${l.join("")}

    <rect x="576" y="64" width="256" height="140" rx="9" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">POWER RESERVE</text>
    <text x="812" y="90" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.accent}">${e.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">MAX CADENCE</text>
    <text x="812" y="132" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.secondary}">${e.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">BEATS / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function mi(e){return{"chrono-hero.svg":yi(e),"chrono-caliber.svg":Da(e),"chrono-complications.svg":Ga(e),"chrono-gears.svg":Fa(e),"chrono-chronograph.svg":Ha(e)}}var zt="'DIN Alternate', 'Helvetica Neue', Arial, sans-serif";function Bt(e){return e.cinemaStyleId==="daylight-contact"?{bg:"#f5f1e8",surface:"#eae3d5",surfaceAlt:"#dfd6c4",sprocket:"#d0c6b3",border:"#c7bca8",gold:"#b56e1e",crimson:"#8f3a2e",ink:"#1a1816",inkMuted:"#4e4840",inkSubtle:"#746c62",barTrack:"#dcd4c4",heat:["#e6dfd1","#d6b687","#c58c44","#a8641b","#7a4412"]}:e.cinemaStyleId==="warm-kodak"?{bg:"#181412",surface:"#221c18",surfaceAlt:"#2d251f",sprocket:"#110e0c",border:"#3f342b",gold:"#dfa44a",crimson:"#c25748",ink:"#f5ede0",inkMuted:"#b5a594",inkSubtle:"#7e6f60",barTrack:"#2d251f",heat:["#261f1a","#523b26","#8a5f32","#c4863f","#dfa44a"]}:{bg:"#101216",surface:"#171b22",surfaceAlt:"#202631",sprocket:"#090a0d",border:"#2d3544",gold:"#d89b4e",crimson:"#7f93b0",ink:"#f0eee9",inkMuted:"#9ea6b3",inkSubtle:"#697281",barTrack:"#202631",heat:["#1b2029","#353e4e","#58677f","#9c835d","#d89b4e"]}}function ui(e,t,i){let r=[];for(let a=22;a<t-24;a+=34)r.push(`<rect x="${a}" y="${e}" width="18" height="11" rx="2.5" fill="${i.sprocket}" stroke="${i.border}" stroke-width="0.8" />`);return r.join("")}function Ua(e,t,i,r){let a=t+13,o=i+13,l=e%4;return l===0?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.gold}" stroke-width="1.2" />
      <circle cx="${a}" cy="${o}" r="2.2" fill="${r.gold}" />
      <circle cx="${a}" cy="${o-5.5}" r="2" fill="${r.sprocket}" />
      <circle cx="${a}" cy="${o+5.5}" r="2" fill="${r.sprocket}" />
      <circle cx="${a-5.5}" cy="${o}" r="2" fill="${r.sprocket}" />
      <circle cx="${a+5.5}" cy="${o}" r="2" fill="${r.sprocket}" />
    </g>`:l===1?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.crimson}" stroke-width="1.2" />
      <polygon points="${a},${o-6} ${a+5.5},${o-3} ${a+5.5},${o+3} ${a},${o+6} ${a-5.5},${o+3} ${a-5.5},${o-3}" fill="none" stroke="${r.gold}" stroke-width="1.3" />
      <circle cx="${a}" cy="${o}" r="2.2" fill="${r.crimson}" />
    </g>`:l===2?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.gold}" stroke-width="1.2" />
      <polygon points="${a-3.5},${o-5} ${a+5.5},${o} ${a-3.5},${o+5}" fill="${r.gold}" />
    </g>`:`<g>
    <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.crimson}" stroke-width="1.2" />
    <rect x="${a-6}" y="${o-4.5}" width="12" height="9" rx="1.5" fill="none" stroke="${r.ink}" stroke-width="1.2" />
    <line x1="${a-6}" y1="${o-1}" x2="${a+6}" y2="${o-1}" stroke="${r.gold}" stroke-width="1.4" />
  </g>`}function bi(e){let t=Bt(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"DIRECTOR").toUpperCase(),o=(e.username.trim()||"director").toUpperCase(),l=(e.role.trim()||"DIRECTOR OF ENGINEERING").toUpperCase(),s=(e.location.trim()||"STUDIO").toUpperCase(),f=R(e.bio.trim()||"Directing resilient software features from storyboard to release.",44,2),g=z(e.displayName,e.username),h=682,d=188,$=e.animateReels?`<style>
    @keyframes reelSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .cinema-reel {
      transform-origin: ${h}px ${d}px;
      animation: reelSpin 14s linear infinite;
    }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} 35mm Film Reel Hero">
  <defs>
    <clipPath id="cm-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="cm-hero-av"><rect x="38" y="102" width="76" height="76" rx="6" /></clipPath>
  </defs>
  ${$}
  <g clip-path="url(#cm-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <!-- Top & bottom 35mm sprocket rails -->
    <rect x="0" y="0" width="${i}" height="32" fill="${t.surface}" />
    ${ui(10,i,t)}
    <line x1="0" y1="32" x2="${i}" y2="32" stroke="${t.border}" stroke-width="1" />

    <rect x="0" y="${r-32}" width="${i}" height="32" fill="${t.surface}" />
    ${ui(r-21,i,t)}
    <line x1="0" y1="${r-32}" x2="${i}" y2="${r-32}" stroke="${t.border}" stroke-width="1" />

    <!-- Clapperboard header metadata bar -->
    <text x="38" y="64" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="2" fill="${t.gold}">35MM FEATURE \xB7 SCENE 01 \xB7 TAKE ${e.yearsActive}</text>
    <text x="822" y="64" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">24 FPS \xB7 ${c(s)}</text>
    <line x1="38" y1="76" x2="822" y2="76" stroke="${t.border}" stroke-width="1" />

    <!-- Director still & title -->
    <g clip-path="url(#cm-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="38" y="102" width="76" height="76" preserveAspectRatio="xMidYMid slice" />`:`<rect x="38" y="102" width="76" height="76" fill="${t.surfaceAlt}" />
             <text x="76" y="149" text-anchor="middle" font-family="${zt}" font-size="26" font-weight="900" fill="${t.gold}">${c(g)}</text>`}
    </g>
    <rect x="38" y="102" width="76" height="76" rx="6" fill="none" stroke="${t.gold}" stroke-width="1.4" />

    <text x="132" y="118" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.crimson}">${c(u(l,32))}</text>
    <text x="132" y="152" font-family="${zt}" font-size="${a.length>15?28:34}" font-weight="900" letter-spacing="1.6" fill="${t.ink}">${c(u(a,21))}</text>
    <text x="132" y="172" font-family="${n}" font-size="11" fill="${t.inkMuted}">@${c(o)}</text>

    <text x="38" y="214" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="38" y="234" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Cinema Slate Stats -->
    <rect x="38" y="262" width="464" height="62" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="56" y="283" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">REELS</text>
    <text x="56" y="310" font-family="${n}" font-size="20" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <line x1="186" y1="274" x2="186" y2="312" stroke="${t.border}" stroke-width="1" />
    <text x="204" y="283" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">RATING \u2605</text>
    <text x="204" y="310" font-family="${n}" font-size="20" font-weight="800" fill="${t.gold}">${e.totalStars.toLocaleString()}</text>

    <line x1="334" y1="274" x2="334" y2="312" stroke="${t.border}" stroke-width="1" />
    <text x="352" y="283" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">FRAMES / YR</text>
    <text x="352" y="310" font-family="${n}" font-size="20" font-weight="800" fill="${t.crimson}">${e.totalContributions.toLocaleString()}</text>

    <!-- Animated 35mm Projector Film Reel -->
    <g>
      <circle cx="${h}" cy="${d}" r="102" fill="${t.surface}" stroke="${t.border}" stroke-width="2" />
      <g class="cinema-reel">
        <circle cx="${h}" cy="${d}" r="90" fill="${t.surfaceAlt}" stroke="${t.gold}" stroke-width="1.5" />
        <circle cx="${h}" cy="${d-50}" r="22" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2" />
        <circle cx="${h+48}" cy="${d-16}" r="22" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2" />
        <circle cx="${h+30}" cy="${d+40}" r="22" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2" />
        <circle cx="${h-30}" cy="${d+40}" r="22" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2" />
        <circle cx="${h-48}" cy="${d-16}" r="22" fill="${t.bg}" stroke="${t.border}" stroke-width="1.2" />
        <circle cx="${h}" cy="${d}" r="18" fill="${t.surface}" stroke="${t.gold}" stroke-width="1.5" />
        <circle cx="${h}" cy="${d}" r="6" fill="${t.gold}" />
      </g>
      <text x="${h}" y="${d+124}" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.8" fill="${t.inkSubtle}">KODAK 5219 \xB7 35MM</text>
    </g>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Wa(e){let t=Bt(e),i=860,r=204,a=(e.displayName.trim()||e.username.trim()||"DIRECTOR").toUpperCase(),o=u(e.bio.trim()||"Crafting sharp developer tools with cinematic pacing.",86),l=z(e.displayName,e.username),f=[{label:"REELS",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.gold},{label:"FRAMES",value:e.totalContributions.toLocaleString(),color:t.crimson},{label:"CREW",value:e.followers.toLocaleString(),color:t.ink}].map((g,h)=>{let d=166+h*169;return`<g>
        <rect x="${d}" y="128" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="148" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="170" font-family="${n}" font-size="16" font-weight="800" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Production Slate">
  <defs>
    <clipPath id="cm-sl-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="cm-sl-av"><rect x="28" y="64" width="116" height="116" rx="6" /></clipPath>
  </defs>
  <g clip-path="url(#cm-sl-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <!-- Subtle clapper stripes on left corner -->
    <polygon points="0,0 20,0 8,40 0,40" fill="${t.gold}" opacity="0.85" />
    <polygon points="28,0 44,0 32,40 16,40" fill="${t.surfaceAlt}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="58" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.ink}">PRODUCTION SLATE</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.gold}">@${c((e.username||"dir").toUpperCase())} \xB7 ${c((e.location||"STUDIO").toUpperCase())}</text>

    <g clip-path="url(#cm-sl-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="116" height="116" preserveAspectRatio="xMidYMid slice" />`:`<rect x="28" y="64" width="116" height="116" fill="${t.surfaceAlt}" />
             <text x="86" y="132" text-anchor="middle" font-family="${zt}" font-size="32" font-weight="900" fill="${t.gold}">${c(l)}</text>`}
    </g>
    <rect x="28" y="64" width="116" height="116" rx="6" fill="none" stroke="${t.gold}" stroke-width="1.4" />

    <text x="166" y="88" font-family="${zt}" font-size="26" font-weight="900" letter-spacing="1.4" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.crimson}">${c((e.role||"DIRECTOR").toUpperCase())}</text>
    <text x="166" y="110" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Za(e){let t=Bt(e),i=860,r=344,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=62+g*136,$=394,x=122,p=R(l.description||"Featured 35mm repository screening.",46,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        ${Ua(s,h+14,d+12,t)}
        <text x="${h+48}" y="${d+25}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.gold}">REEL 0${s+1} \xB7 SCENE</text>
        <text x="${h+$-16}" y="${d+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.gold}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+44}" x2="${h+$-16}" y2="${d+44}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${h+14}" y="${d+65}" font-family="${zt}" font-size="18.5" font-weight="800" letter-spacing="0.8" fill="${t.ink}">${c(u(l.name.toUpperCase(),28))}</text>
        <text x="${h+14}" y="${d+83}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+98}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <text x="${h+14}" y="${d+114}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.crimson}">${c(u(l.language||"35MM",16).toUpperCase())}</text>
        <text x="${h+$-16}" y="${d+114}" text-anchor="end" font-family="${n}" font-size="9" fill="${t.inkSubtle}">FINAL CUT</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Featured 35mm Reels">
  <defs><clipPath id="cm-rl-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#cm-rl-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.gold}">FEATURED REELS \xB7 01 \u2014 04</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">NOW SCREENING</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function ja(e){let t=Bt(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,68+i.length*a+18),l=i.map((s,f)=>{let g=58+f*a,h=Math.max(14,Math.round(s.percent/100*510)),d=f===0?t.gold:f===1?t.crimson:s.color||t.gold;return`<g>
        <rect x="28" y="${g}" width="804" height="34" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="44" y="${g+21}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkSubtle}">CH${f+1}</text>
        <text x="80" y="${g+21.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(s.name,16))}</text>
        <rect x="228" y="${g+12}" width="510" height="10" rx="2" fill="${t.barTrack}" />
        <rect x="228" y="${g+12}" width="${h}" height="10" rx="2" fill="${d}" opacity="0.9" />
        <text x="816" y="${g+21.5}" text-anchor="end" font-family="${n}" font-size="12" font-weight="800" fill="${t.ink}">${s.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Color Grading Languages">
  <defs><clipPath id="cm-gr-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#cm-gr-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${r}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.gold}">COLOR GRADING \xB7 LANGUAGES</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">LUT CHANNELS</text>
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Ya(e){let t=Bt(e),i=860,r=228,a=e.weeklyBars.slice(-26),o=Math.max(1,...a),l=[];for(let s=0;s<26;s++){let g=(a[s]??0)/o;for(let h=0;h<7;h++){let d=(s*5+h*3)%9/9,$=g<=.01?0:Math.min(4,Math.max(1,Math.round(g*3.5+d*.85))),x=32+s*20,p=72+h*18;l.push(`<rect x="${x}" y="${p}" width="14" height="14" rx="2" fill="${t.heat[$]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Editing Timeline 26 Weeks">
  <defs><clipPath id="cm-ct-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#cm-ct-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="40" fill="${t.surface}" />
    <line x1="0" y1="40" x2="${i}" y2="40" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.gold}">EDITING TIMELINE \xB7 26 WEEKS</text>
    <text x="832" y="25" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">FRAME EXPOSURE</text>

    ${l.join("")}

    <rect x="576" y="64" width="256" height="140" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">SHOOT STREAK</text>
    <text x="812" y="90" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.gold}">${e.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST RUN</text>
    <text x="812" y="132" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.crimson}">${e.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">FRAMES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${n}" font-size="16" font-weight="800" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function wi(e){return{"cinema-hero.svg":bi(e),"cinema-slate.svg":Wa(e),"cinema-reels.svg":Za(e),"cinema-grading.svg":ja(e),"cinema-cuts.svg":Ya(e)}}var ki='<svg fill="none" height="100%" width="100%" viewBox="0 0 1303 816" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="i0"><path d="M1146.25,526.5C1146.25,526.5,1146.25,565.958,1146.25,565.958C1146.25,565.958,1189.859,565.958,1189.859,565.958C1189.859,565.958,1189.359,525.5,1189.359,525.5C1189.359,525.5,1146.25,526.5,1146.25,526.5Z"><animate repeatCount="indefinite" begin="0s" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" fill="freeze" dur="14.967s" keyTimes="0; 0.157016; 0.178174; 0.211581; 1" values="M1146.25,526.5C1146.25,526.5,1146.25,565.958,1146.25,565.958C1146.25,565.958,1189.859,565.958,1189.859,565.958C1189.859,565.958,1189.359,525.5,1189.359,525.5C1189.359,525.5,1146.25,526.5,1146.25,526.5Z; M1146.25,526.5C1146.25,526.5,1146.25,565.958,1146.25,565.958C1146.25,565.958,1189.859,565.958,1189.859,565.958C1189.859,565.958,1189.359,525.5,1189.359,525.5C1189.359,525.5,1146.25,526.5,1146.25,526.5Z; M958.25,550.5C958.25,550.5,936.25,629.958,936.25,629.958C936.25,629.958,1188.859,565.958,1188.859,565.958C1188.859,565.958,1185.359,496.5,1185.359,496.5C1185.359,496.5,958.25,550.5,958.25,550.5Z; M775.25,400.5C775.25,400.5,588.25,470.958,588.25,470.958C588.25,470.958,1157.859,678.958,1157.859,678.958C1157.859,678.958,1167.359,511.5,1167.359,511.5C1167.359,511.5,775.25,400.5,775.25,400.5Z; M775.25,400.5C775.25,400.5,588.25,470.958,588.25,470.958C588.25,470.958,1157.859,678.958,1157.859,678.958C1157.859,678.958,1167.359,511.5,1167.359,511.5C1167.359,511.5,775.25,400.5,775.25,400.5Z" attributeName="d" /></path></clipPath><clipPath id="i1"><path d="M934,189.969C934,189.969,914,222.428,914,222.428C914,222.428,942.109,239.428,942.109,239.428C942.109,239.428,965.109,207.969,965.109,207.969C965.109,207.969,934,189.969,934,189.969Z"><animate repeatCount="indefinite" begin="0s" keySplines="0 0 1 1; 0.167 0 0.833 1; 0.167 0 0.833 1; 0 0 1 1" calcMode="spline" fill="freeze" dur="14.967s" keyTimes="0; 0.473274; 0.494432; 0.517817; 1" values="M934,189.969C934,189.969,914,222.428,914,222.428C914,222.428,942.109,239.428,942.109,239.428C942.109,239.428,965.109,207.969,965.109,207.969C965.109,207.969,934,189.969,934,189.969Z; M934,189.969C934,189.969,914,222.428,914,222.428C914,222.428,942.109,239.428,942.109,239.428C942.109,239.428,965.109,207.969,965.109,207.969C965.109,207.969,934,189.969,934,189.969Z; M934,189.969C934,189.969,918,272.428,918,272.428C918,272.428,946.109,289.428,946.109,289.428C946.109,289.428,965.109,207.969,965.109,207.969C965.109,207.969,934,189.969,934,189.969Z; M934,189.969C934,189.969,706,282.428,706,282.428C706,282.428,740.109,497.428,740.109,497.428C740.109,497.428,1021.109,263.969,1021.109,263.969C1021.109,263.969,934,189.969,934,189.969Z; M934,189.969C934,189.969,706,282.428,706,282.428C706,282.428,740.109,497.428,740.109,497.428C740.109,497.428,1021.109,263.969,1021.109,263.969C1021.109,263.969,934,189.969,934,189.969Z" attributeName="d" /></path></clipPath><clipPath id="i2"><path d="M224,631.969C224,631.969,204,664.428,204,664.428C204,664.428,232.109,681.428,232.109,681.428C232.109,681.428,255.109,649.969,255.109,649.969C255.109,649.969,224,631.969,224,631.969Z"><animate repeatCount="indefinite" begin="0s" keySplines="0 0 1 1; 0.167 0 0.833 1; 0 0 1 1" calcMode="spline" fill="freeze" dur="14.967s" keyTimes="0; 0.262806; 0.334076; 1" values="M224,631.969C224,631.969,204,664.428,204,664.428C204,664.428,232.109,681.428,232.109,681.428C232.109,681.428,255.109,649.969,255.109,649.969C255.109,649.969,224,631.969,224,631.969Z; M224,631.969C224,631.969,204,664.428,204,664.428C204,664.428,232.109,681.428,232.109,681.428C232.109,681.428,255.109,649.969,255.109,649.969C255.109,649.969,224,631.969,224,631.969Z; M499.5,420.969C499.5,420.969,179,642.428,179,642.428C179,642.428,232.109,681.428,232.109,681.428C232.109,681.428,530.609,438.969,530.609,438.969C530.609,438.969,499.5,420.969,499.5,420.969Z; M499.5,420.969C499.5,420.969,179,642.428,179,642.428C179,642.428,232.109,681.428,232.109,681.428C232.109,681.428,530.609,438.969,530.609,438.969C530.609,438.969,499.5,420.969,499.5,420.969Z" attributeName="d" /></path></clipPath><clipPath id="i3"><path d="M224,112.5C224,112.5,204,144.958,204,144.958C204,144.958,232.109,161.958,232.109,161.958C232.109,161.958,255.109,130.5,255.109,130.5C255.109,130.5,224,112.5,224,112.5Z"><animate repeatCount="indefinite" begin="0s" keySplines="0.167 0 0.833 1; 0.167 0 0.833 1; 0 0 1 1" calcMode="spline" fill="freeze" dur="14.967s" keyTimes="0; 0.0902; 0.13363; 1" values="M224,112.5C224,112.5,204,144.958,204,144.958C204,144.958,232.109,161.958,232.109,161.958C232.109,161.958,255.109,130.5,255.109,130.5C255.109,130.5,224,112.5,224,112.5Z; M224,112.5C224,112.5,204,144.958,204,144.958C204,144.958,232.109,161.958,232.109,161.958C232.109,161.958,255.109,130.5,255.109,130.5C255.109,130.5,224,112.5,224,112.5Z; M251.5,72.5C251.5,72.5,204,144.958,204,144.958C204,144.958,472.609,366.458,472.609,366.458C472.609,366.458,523.109,295,523.109,295C523.109,295,251.5,72.5,251.5,72.5Z; M251.5,72.5C251.5,72.5,204,144.958,204,144.958C204,144.958,472.609,366.458,472.609,366.458C472.609,366.458,523.109,295,523.109,295C523.109,295,251.5,72.5,251.5,72.5Z" attributeName="d" /></path></clipPath><clipPath id="i4"><path d="M596,713.5C596,713.5,596,727.958,596,727.958C596,727.958,732.109,727.958,732.109,727.958C732.109,727.958,732.109,713.5,732.109,713.5C732.109,713.5,596,713.5,596,713.5Z"><animate repeatCount="indefinite" begin="0s" keySplines="0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" calcMode="spline" fill="freeze" dur="14.967s" keyTimes="0; 0.017817; 0.044543; 1" values="M596,713.5C596,713.5,596,727.958,596,727.958C596,727.958,732.109,727.958,732.109,727.958C732.109,727.958,732.109,713.5,732.109,713.5C732.109,713.5,596,713.5,596,713.5Z; M596,713.5C596,713.5,596,727.958,596,727.958C596,727.958,732.109,727.958,732.109,727.958C732.109,727.958,732.109,713.5,732.109,713.5C732.109,713.5,596,713.5,596,713.5Z; M596,463.5C596,463.5,596,727.958,596,727.958C596,727.958,732.109,727.958,732.109,727.958C732.109,727.958,732.109,463.5,732.109,463.5C732.109,463.5,596,463.5,596,463.5Z; M596,463.5C596,463.5,596,727.958,596,727.958C596,727.958,732.109,727.958,732.109,727.958C732.109,727.958,732.109,463.5,732.109,463.5C732.109,463.5,596,463.5,596,463.5Z" attributeName="d" /></path></clipPath><mask id="i5"><rect fill="white" height="100%" width="100%" /><path fill="white" d="M180.5,439.469C180.5,439.469,153,410.428,153,410.428C153,410.428,184.109,475.428,184.109,475.428C184.109,475.428,200.609,452.969,200.609,452.969C200.609,452.969,180.5,439.469,180.5,439.469Z"><animate repeatCount="indefinite" begin="0s" keySplines="0 0 1 1; 0.167 0 0.833 1; 0 0 1 1" calcMode="spline" fill="freeze" dur="14.967s" keyTimes="0; 0.373051; 0.445434; 1" values="M180.5,439.469C180.5,439.469,153,410.428,153,410.428C153,410.428,184.109,475.428,184.109,475.428C184.109,475.428,200.609,452.969,200.609,452.969C200.609,452.969,180.5,439.469,180.5,439.469Z; M180.5,439.469C180.5,439.469,153,410.428,153,410.428C153,410.428,184.109,475.428,184.109,475.428C184.109,475.428,200.609,452.969,200.609,452.969C200.609,452.969,180.5,439.469,180.5,439.469Z; M414.5,337.469C414.5,337.469,135,413.428,135,413.428C135,413.428,184.109,475.428,184.109,475.428C184.109,475.428,463.609,390.469,463.609,390.469C463.609,390.469,414.5,337.469,414.5,337.469Z; M414.5,337.469C414.5,337.469,135,413.428,135,413.428C135,413.428,184.109,475.428,184.109,475.428C184.109,475.428,463.609,390.469,463.609,390.469C463.609,390.469,414.5,337.469,414.5,337.469Z" attributeName="d" /></path></mask></defs><g transform="matrix(1,0,0,1,0,0)" opacity="0.2" id="i6"><g id="i7" transform="matrix(1,0,0,1,378.364,260.207)"><path fill="#42e8e0" d="M152.648,125.936C152.648,125.936,73.498,80.238,73.498,80.238C73.498,80.238,73.496,5.737,73.496,5.737C73.496,5.737,-153.129,-125.104,-153.129,-125.104C-153.129,-125.104,-152.649,-125.936,-152.649,-125.936C-152.649,-125.936,74.457,5.184,74.457,5.184C74.457,5.184,74.459,79.686,74.459,79.686C74.459,79.686,153.129,125.104,153.129,125.104C153.129,125.104,152.648,125.936,152.648,125.936Z" /></g><g id="i8" transform="matrix(1,0,0,1,381.175,190.056)"><path fill="#42e8e0" d="M47.792,62.394C47.792,62.394,47.789,-5.825,47.789,-5.825C47.789,-5.825,-48.753,-61.562,-48.753,-61.562C-48.753,-61.562,-48.272,-62.394,-48.272,-62.394C-48.272,-62.394,48.75,-6.378,48.75,-6.378C48.75,-6.378,48.753,62.394,48.753,62.394C48.753,62.394,47.792,62.394,47.792,62.394Z" /></g><g id="i9" transform="matrix(1,0,0,1,352.501,338.226)"><path fill="#42e8e0" d="M163.673,56.486C163.673,56.486,86.954,12.193,86.954,12.193C86.954,12.193,-46.861,12.191,-46.861,12.191C-46.861,12.191,-164.152,-55.525,-164.152,-55.525C-164.152,-55.525,-163.894,-56.486,-163.894,-56.486C-163.894,-56.486,-46.603,11.23,-46.603,11.23C-46.603,11.23,87.212,11.232,87.212,11.232C87.212,11.232,164.152,55.655,164.152,55.655C164.152,55.655,163.673,56.486,163.673,56.486Z" /></g><g id="i10" transform="matrix(1,0,0,1,782.583,305.983)"><path fill="#42e8e0" d="M-152.318,88.729C-152.318,88.729,-152.798,87.898,-152.798,87.898C-152.798,87.898,2.029,-1.493,2.029,-1.493C2.029,-1.493,94.218,-1.491,94.218,-1.491C94.218,-1.491,151.836,-34.755,151.836,-34.755C151.836,-34.755,151.836,-88.729,151.836,-88.729C151.836,-88.729,152.797,-88.729,152.797,-88.729C152.797,-88.729,152.797,-34.202,152.797,-34.202C152.797,-34.202,152.557,-34.063,152.557,-34.063C152.557,-34.063,94.475,-0.53,94.475,-0.53C94.475,-0.53,2.286,-0.533,2.286,-0.533C2.286,-0.533,-152.318,88.729,-152.318,88.729Z" /></g><g id="i11" transform="matrix(1,0,0,1,718.112,295.147)"><path fill="#42e8e0" d="M-106.352,88.884C-106.352,88.884,-106.832,88.051,-106.832,88.051C-106.832,88.051,49.727,-2.336,49.727,-2.336C49.727,-2.336,49.724,-56.19,49.724,-56.19C49.724,-56.19,49.964,-56.329,49.964,-56.329C49.964,-56.329,106.352,-88.884,106.352,-88.884C106.352,-88.884,106.831,-88.052,106.831,-88.052C106.831,-88.052,50.685,-55.636,50.685,-55.636C50.685,-55.636,50.688,-1.783,50.688,-1.783C50.688,-1.783,50.446,-1.643,50.446,-1.643C50.446,-1.643,-106.352,88.884,-106.352,88.884Z" /></g><g id="i12" transform="matrix(1,0,0,1,604.397,276.685)"><path fill="#42e8e0" d="M-12.025,96.15C-12.025,96.15,-12.506,95.318,-12.506,95.318C-12.506,95.318,79.532,42.181,79.532,42.181C79.532,42.181,79.532,-2.929,79.532,-2.929C79.532,-2.929,-80.493,-95.318,-80.493,-95.318C-80.493,-95.318,-80.012,-96.15,-80.012,-96.15C-80.012,-96.15,80.493,-3.482,80.493,-3.482C80.493,-3.482,80.493,42.734,80.493,42.734C80.493,42.734,80.252,42.874,80.252,42.874C80.252,42.874,-12.025,96.15,-12.025,96.15Z" /></g><g id="i13" transform="matrix(1,0,0,1,898.876,514.545)"><path fill="#42e8e0" d="M191.524,63.638C191.524,63.638,49.387,63.638,49.387,63.638C49.387,63.638,-52.95,4.553,-52.95,4.553C-52.95,4.553,-137.583,4.553,-137.583,4.553C-137.583,4.553,-254.25,-62.806,-254.25,-62.806C-254.25,-62.806,-253.769,-63.638,-253.769,-63.638C-253.769,-63.638,-137.326,3.592,-137.326,3.592C-137.326,3.592,-52.693,3.592,-52.693,3.592C-52.693,3.592,49.645,62.677,49.645,62.677C49.645,62.677,191.267,62.677,191.267,62.677C191.267,62.677,253.769,26.593,253.769,26.593C253.769,26.593,254.25,27.426,254.25,27.426C254.25,27.426,191.524,63.638,191.524,63.638Z" /></g><g id="i14" transform="matrix(1,0,0,1,787.091,490.179)"><path fill="#42e8e0" d="M128.804,46.881C128.804,46.881,78.268,17.704,78.268,17.704C78.268,17.704,-18.859,17.704,-18.859,17.704C-18.859,17.704,-129.284,-46.049,-129.284,-46.049C-129.284,-46.049,-128.802,-46.881,-128.802,-46.881C-128.802,-46.881,-18.602,16.743,-18.602,16.743C-18.602,16.743,78.526,16.743,78.526,16.743C78.526,16.743,129.284,46.049,129.284,46.049C129.284,46.049,128.804,46.881,128.804,46.881Z" /></g><g id="i15" transform="matrix(1,0,0,1,796.717,449.44)"><path fill="#42e8e0" d="M-87.955,23.831C-87.955,23.831,-88.435,22.998,-88.435,22.998C-88.435,22.998,-7.327,-23.83,-7.327,-23.83C-7.327,-23.83,50.861,-23.83,50.861,-23.83C50.861,-23.83,88.436,-2.135,88.436,-2.135C88.436,-2.135,87.956,-1.302,87.956,-1.302C87.956,-1.302,50.604,-22.869,50.604,-22.869C50.604,-22.869,-7.07,-22.869,-7.07,-22.869C-7.07,-22.869,-87.955,23.831,-87.955,23.831Z" /></g><g id="i16" transform="matrix(1,0,0,1,906.037,565.244)"><path fill="#42e8e0" d="M22.516,24.591C22.516,24.591,-22.997,-1.688,-22.997,-1.688C-22.997,-1.688,-22.997,-24.591,-22.997,-24.591C-22.997,-24.591,-22.036,-24.591,-22.036,-24.591C-22.036,-24.591,-22.036,-2.242,-22.036,-2.242C-22.036,-2.242,22.997,23.758,22.997,23.758C22.997,23.758,22.516,24.591,22.516,24.591Z" /></g><g id="i17" transform="matrix(1,0,0,1,592.773,231.266)"><path fill="#42e8e0" d="M51.309,19.411C51.309,19.411,14.497,19.411,14.497,19.411C14.497,19.411,-51.308,-18.579,-51.308,-18.579C-51.308,-18.579,-50.828,-19.411,-50.828,-19.411C-50.828,-19.411,14.755,18.451,14.755,18.451C14.755,18.451,51.309,18.451,51.309,18.451C51.309,18.451,51.309,19.411,51.309,19.411Z" /></g><g id="i18" transform="matrix(1,0,0,1,632.506,324.4)"><path fill="#42e8e0" d="M-22.284,37.852C-22.284,37.852,-23.245,37.852,-23.245,37.852C-23.245,37.852,-23.245,13.542,-23.245,13.542C-23.245,13.542,-23.005,13.404,-23.005,13.404C-23.005,13.404,22.284,-12.745,22.284,-12.745C22.284,-12.745,22.284,-37.852,22.284,-37.852C22.284,-37.852,23.245,-37.852,23.245,-37.852C23.245,-37.852,23.245,-12.191,23.245,-12.191C23.245,-12.191,23.005,-12.052,23.005,-12.052C23.005,-12.052,-22.284,14.096,-22.284,14.096C-22.284,14.096,-22.284,37.852,-22.284,37.852Z" /></g><g id="i19" transform="matrix(1,0,0,1,437.165,546.808)"><path fill="#42e8e0" d="M-82.395,85.377C-82.395,85.377,-82.875,84.544,-82.875,84.544C-82.875,84.544,-4.029,39.023,-4.029,39.023C-4.029,39.023,-4.03,-35.479,-4.03,-35.479C-4.03,-35.479,-3.79,-35.619,-3.79,-35.619C-3.79,-35.619,82.396,-85.377,82.396,-85.377C82.396,-85.377,82.875,-84.545,82.875,-84.545C82.875,-84.545,-3.069,-34.926,-3.069,-34.926C-3.069,-34.926,-3.067,39.575,-3.067,39.575C-3.067,39.575,-3.309,39.715,-3.309,39.715C-3.309,39.715,-82.395,85.377,-82.395,85.377Z" /></g><g id="i20" transform="matrix(1,0,0,1,470.813,566.234)"><path fill="#42e8e0" d="M-62.624,96.794C-62.624,96.794,-63.104,95.962,-63.104,95.962C-63.104,95.962,-32.126,78.076,-32.126,78.076C-32.126,78.076,-32.126,45.231,-32.126,45.231C-32.126,45.231,-31.885,45.093,-31.885,45.093C-31.885,45.093,-1.6,27.608,-1.6,27.608C-1.6,27.608,-1.602,-59.712,-1.602,-59.712C-1.602,-59.712,-1.361,-59.852,-1.361,-59.852C-1.361,-59.852,62.623,-96.793,62.623,-96.793C62.623,-96.793,63.104,-95.961,63.104,-95.961C63.104,-95.961,-0.641,-59.159,-0.641,-59.159C-0.641,-59.159,-0.639,28.161,-0.639,28.161C-0.639,28.161,-0.879,28.301,-0.879,28.301C-0.879,28.301,-31.165,45.785,-31.165,45.785C-31.165,45.785,-31.165,78.63,-31.165,78.63C-31.165,78.63,-31.405,78.77,-31.405,78.77C-31.405,78.77,-62.624,96.794,-62.624,96.794Z" /></g><g id="i21" transform="matrix(1,0,0,1,318.003,484.419)"><path fill="#42e8e0" d="M-154.38,50.227C-154.38,50.227,-154.86,49.393,-154.86,49.393C-154.86,49.393,-129.852,34.953,-129.852,34.953C-129.852,34.953,-76.97,34.953,-76.97,34.953C-76.97,34.953,18.354,-20.082,18.354,-20.082C18.354,-20.082,102.165,-20.08,102.165,-20.08C102.165,-20.08,154.379,-50.227,154.379,-50.227C154.379,-50.227,154.86,-49.394,154.86,-49.394C154.86,-49.394,102.422,-19.119,102.422,-19.119C102.422,-19.119,18.611,-19.121,18.611,-19.121C18.611,-19.121,-76.713,35.914,-76.713,35.914C-76.713,35.914,-129.594,35.914,-129.594,35.914C-129.594,35.914,-154.38,50.227,-154.38,50.227Z" /></g><g id="i22" transform="matrix(1,0,0,1,266.016,486.886)"><path fill="#42e8e0" d="M-48.358,10.061C-48.358,10.061,-48.838,9.229,-48.838,9.229C-48.838,9.229,-15.425,-10.061,-15.425,-10.061C-15.425,-10.061,48.838,-10.061,48.838,-10.061C48.838,-10.061,48.838,-9.1,48.838,-9.1C48.838,-9.1,-15.168,-9.1,-15.168,-9.1C-15.168,-9.1,-48.358,10.061,-48.358,10.061Z" /></g><g id="i23" transform="matrix(1,0,0,1,365.072,544.438)"><path fill="#42e8e0" d="M-132.598,95.646C-132.598,95.646,-133.078,94.814,-133.078,94.814C-133.078,94.814,-10.717,24.167,-10.717,24.167C-10.717,24.167,-10.717,-12.904,-10.717,-12.904C-10.717,-12.904,-10.476,-13.043,-10.476,-13.043C-10.476,-13.043,132.598,-95.646,132.598,-95.646C132.598,-95.646,133.078,-94.814,133.078,-94.814C133.078,-94.814,-9.756,-12.35,-9.756,-12.35C-9.756,-12.35,-9.756,24.72,-9.756,24.72C-9.756,24.72,-9.996,24.86,-9.996,24.86C-9.996,24.86,-132.598,95.646,-132.598,95.646Z" /></g><g id="i24" transform="matrix(1,0,0,1,231.318,640.372)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i25" transform="matrix(1,0,0,1,355.318,632.372)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.711,-0.785,4.711,0.785,3.035,1.753Z" /></g><g id="i26" transform="matrix(1,0,0,1,406.318,663.372)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.711,-0.785,4.711,0.785,3.035,1.753Z" /></g><g id="i27" transform="matrix(1,0,0,1,339.864,354.835)"><path fill="#42e8e0" d="M160.97,48.733C160.97,48.733,105.75,16.853,105.75,16.853C105.75,16.853,-49.298,16.851,-49.298,16.851C-49.298,16.851,-161.451,-47.901,-161.451,-47.901C-161.451,-47.901,-160.971,-48.733,-160.971,-48.733C-160.971,-48.733,-49.04,15.89,-49.04,15.89C-49.04,15.89,106.008,15.892,106.008,15.892C106.008,15.892,161.45,47.9,161.45,47.9C161.45,47.9,160.97,48.733,160.97,48.733Z" /></g><g id="i28" transform="matrix(1,0,0,1,348.576,380.393)"><path fill="#42e8e0" d="M26.889,9.604C26.889,9.604,-58.711,9.602,-58.711,9.602C-58.711,9.602,-58.711,8.641,-58.711,8.641C-58.711,8.641,26.632,8.643,26.632,8.643C26.632,8.643,58.23,-9.603,58.23,-9.603C58.23,-9.603,58.711,-8.771,58.711,-8.771C58.711,-8.771,26.889,9.604,26.889,9.604Z" /></g><g id="i29" transform="matrix(1,0,0,1,667.051,594.112)"><path fill="#42e8e0" d="M-62.245,124.178C-62.245,124.178,-62.247,71.604,-62.247,71.604C-62.247,71.604,-62.007,71.464,-62.007,71.464C-62.007,71.464,61.286,0.282,61.286,0.282C61.286,0.282,61.284,-55.992,61.284,-55.992C61.284,-55.992,-55.379,-123.345,-55.379,-123.345C-55.379,-123.345,-54.898,-124.178,-54.898,-124.178C-54.898,-124.178,62.245,-56.545,62.245,-56.545C62.245,-56.545,62.247,0.836,62.247,0.836C62.247,0.836,62.006,0.977,62.006,0.977C62.006,0.977,-61.286,72.158,-61.286,72.158C-61.286,72.158,-61.284,124.178,-61.284,124.178C-61.284,124.178,-62.245,124.178,-62.245,124.178Z" /></g><g id="i30" transform="matrix(1,0,0,1,626.769,638.849)"><path fill="#42e8e0" d="M-46.176,12.765C-46.176,12.765,-46.656,11.932,-46.656,11.932C-46.656,11.932,-3.88,-12.765,-3.88,-12.765C-3.88,-12.765,46.656,-12.765,46.656,-12.765C46.656,-12.765,46.656,-11.804,46.656,-11.804C46.656,-11.804,-3.623,-11.804,-3.623,-11.804C-3.623,-11.804,-46.176,12.765,-46.176,12.765Z" /></g><g id="i31" transform="matrix(1,0,0,1,638.268,504.702)"><path fill="#42e8e0" d="M42.688,25.2C42.688,25.2,-43.168,-24.368,-43.168,-24.368C-43.168,-24.368,-42.688,-25.2,-42.688,-25.2C-42.688,-25.2,43.167,24.367,43.167,24.367C43.167,24.367,42.688,25.2,42.688,25.2Z" /></g><g id="i32" transform="matrix(1,0,0,1,527.407,567.228)"><path fill="#42e8e0" d="M-24.891,87.172C-24.891,87.172,-24.895,-58.702,-24.895,-58.702C-24.895,-58.702,-24.655,-58.842,-24.655,-58.842C-24.655,-58.842,24.415,-87.172,24.415,-87.172C24.415,-87.172,24.895,-86.34,24.895,-86.34C24.895,-86.34,-23.934,-58.15,-23.934,-58.15C-23.934,-58.15,-23.93,87.172,-23.93,87.172C-23.93,87.172,-24.891,87.172,-24.891,87.172Z" /></g><g id="i33" transform="matrix(1,0,0,1,503.318,656.372)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.711,-0.785,4.711,0.785,3.035,1.753Z" /></g><g id="i34" transform="matrix(1,0,0,1,515.776,600.536)"><path fill="#42e8e0" d="M12.062,32.836C12.062,32.836,12.06,-17.522,12.06,-17.522C12.06,-17.522,-13.022,-32.004,-13.022,-32.004C-13.022,-32.004,-12.542,-32.836,-12.542,-32.836C-12.542,-32.836,13.019,-18.076,13.019,-18.076C13.019,-18.076,13.023,32.836,13.023,32.836C13.023,32.836,12.062,32.836,12.062,32.836Z" /></g><g id="i35" transform="matrix(1,0,0,1,335.971,416.621)"><path fill="#42e8e0" d="M-151.249,34.073C-151.249,34.073,-151.73,33.24,-151.73,33.24C-151.73,33.24,-74.549,-11.318,-74.549,-11.318C-74.549,-11.318,44.31,-11.318,44.31,-11.318C44.31,-11.318,83.724,-34.073,83.724,-34.073C83.724,-34.073,103.146,-34.073,103.146,-34.073C103.146,-34.073,151.729,-6.024,151.729,-6.024C151.729,-6.024,151.248,-5.192,151.248,-5.192C151.248,-5.192,102.888,-33.112,102.888,-33.112C102.888,-33.112,83.982,-33.112,83.982,-33.112C83.982,-33.112,44.568,-10.357,44.568,-10.357C44.568,-10.357,-74.292,-10.357,-74.292,-10.357C-74.292,-10.357,-151.249,34.073,-151.249,34.073Z" /></g><g id="i36" transform="matrix(1,0,0,1,644.44,517.896)"><path fill="#42e8e0" d="M65.375,29.138C65.375,29.138,34.123,29.138,34.123,29.138C34.123,29.138,-65.375,-28.305,-65.375,-28.305C-65.375,-28.305,-64.895,-29.138,-64.895,-29.138C-64.895,-29.138,34.38,28.178,34.38,28.178C34.38,28.178,65.375,28.178,65.375,28.178C65.375,28.178,65.375,29.138,65.375,29.138Z" /></g><g id="i37" transform="matrix(1,0,0,1,585.042,530.211)"><path fill="#42e8e0" d="M40.597,40.642C40.597,40.642,-41.077,-6.512,-41.077,-6.512C-41.077,-6.512,-41.077,-26.591,-41.077,-26.591C-41.077,-26.591,-40.837,-26.731,-40.837,-26.731C-40.837,-26.731,-16.744,-40.642,-16.744,-40.642C-16.744,-40.642,-16.263,-39.809,-16.263,-39.809C-16.263,-39.809,-40.116,-26.038,-40.116,-26.038C-40.116,-26.038,-40.116,-7.066,-40.116,-7.066C-40.116,-7.066,41.077,39.81,41.077,39.81C41.077,39.81,40.597,40.642,40.597,40.642Z" /></g><g id="i38" transform="matrix(1,0,0,1,597.964,545.295)"><path fill="#42e8e0" d="M33.05,10.938C33.05,10.938,-3.175,-9.977,-3.175,-9.977C-3.175,-9.977,-33.53,-9.977,-33.53,-9.977C-33.53,-9.977,-33.53,-10.938,-33.53,-10.938C-33.53,-10.938,-2.918,-10.938,-2.918,-10.938C-2.918,-10.938,33.53,10.105,33.53,10.105C33.53,10.105,33.05,10.938,33.05,10.938Z" /></g><g id="i39" transform="matrix(1,0,0,1,590.386,564.017)"><path fill="#42e8e0" d="M39.979,37.152C39.979,37.152,2.102,15.283,2.102,15.283C2.102,15.283,2.102,-2.066,2.102,-2.066C2.102,-2.066,-40.458,-26.637,-40.458,-26.637C-40.458,-26.637,-40.458,-37.152,-40.458,-37.152C-40.458,-37.152,-39.497,-37.152,-39.497,-37.152C-39.497,-37.152,-39.497,-27.191,-39.497,-27.191C-39.497,-27.191,3.062,-2.619,3.062,-2.619C3.062,-2.619,3.062,14.73,3.062,14.73C3.062,14.73,40.458,36.32,40.458,36.32C40.458,36.32,39.979,37.152,39.979,37.152Z" /></g><g id="i40" transform="matrix(1,0,0,1,631.254,555.817)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.711,-0.785,-3.034,-1.753C-1.358,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i41" transform="matrix(1,0,0,1,625.987,570.375)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.711,-0.785,4.712,0.785,3.035,1.753Z" /></g><g id="i42" transform="matrix(1,0,0,1,539.091,561.962)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g><g id="i43" transform="matrix(1,0,0,1,356.867,430.942)"><path fill="#42e8e0" d="M3.035,1.752C1.359,2.72,-1.359,2.72,-3.035,1.752C-4.712,0.784,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.711,-0.785,4.711,0.784,3.035,1.752Z" /></g><g id="i44" transform="matrix(1,0,0,1,239.358,457.167)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.035,1.752C-4.712,0.784,-4.712,-0.785,-3.035,-1.753C-1.36,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i45" transform="matrix(1,0,0,1,394.104,412.948)"><path fill="#42e8e0" d="M3.035,1.752C1.358,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.753C-1.36,-2.721,1.358,-2.721,3.035,-1.753C4.711,-0.785,4.711,0.784,3.035,1.752Z" /></g><g id="i46" transform="matrix(1,0,0,1,407.381,442.079)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.035,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i47" transform="matrix(1,0,0,1,605.286,718.289)"><path fill="#42e8e0" d="M3.036,1.753C1.359,2.721,-1.359,2.721,-3.036,1.753C-4.712,0.785,-4.712,-0.785,-3.036,-1.753C-1.36,-2.721,1.359,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i48" transform="matrix(1,0,0,1,580.352,651.198)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.712,-0.785,4.712,0.785,3.035,1.753Z" /></g><g id="i49" transform="matrix(1,0,0,1,985.245,712.241)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.712,-0.785,-3.036,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i50" transform="matrix(1,0,0,1,836.919,715.363)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.711,-0.784,-3.034,-1.752C-1.359,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g><g id="i51" transform="matrix(1,0,0,1,792.471,614.249)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.034,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i52" transform="matrix(1,0,0,1,289.866,389.514)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.784,-3.035,-1.752C-1.359,-2.72,1.359,-2.72,3.035,-1.752C4.711,-0.784,4.712,0.785,3.035,1.753Z" /></g><g id="i53" transform="matrix(1,0,0,1,178.653,306.519)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i54" transform="matrix(1,0,0,1,186.725,281.118)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.035,1.752C-4.712,0.784,-4.712,-0.784,-3.035,-1.752C-1.359,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i55" transform="matrix(1,0,0,1,331.968,128.478)"><path fill="#42e8e0" d="M3.035,1.752C1.359,2.72,-1.359,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.751C-1.36,-2.72,1.359,-2.72,3.035,-1.751C4.711,-0.784,4.711,0.784,3.035,1.752Z" /></g><g id="i56" transform="matrix(1,0,0,1,630.605,600.753)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.711,-0.785,-3.034,-1.753C-1.358,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i57" transform="matrix(1,0,0,1,528.318,633.372)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.711,-0.785,-3.034,-1.753C-1.358,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i58" transform="matrix(1,0,0,1,217.418,496.532)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.753C-1.36,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i59" transform="matrix(1,0,0,1,294.236,529.067)"><path fill="#42e8e0" d="M3.035,1.753C1.359,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.712,-0.785,4.712,0.785,3.035,1.753Z" /></g><g id="i60" transform="matrix(1,0,0,1,184.549,450.318)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g><g id="i61" transform="matrix(1,0,0,1,709.815,546.555)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.712,-0.785,-3.036,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i62" transform="matrix(1,0,0,1,882.956,446.592)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.034,-1.752C-1.358,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i63" transform="matrix(1,0,0,1,809.664,384.618)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.36,2.721,-3.036,1.753C-4.712,0.785,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g><g id="i64" transform="matrix(1,0,0,1,768.228,406.088)"><path fill="#42e8e0" d="M3.036,1.752C1.359,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i65" transform="matrix(1,0,0,1,728.421,372.491)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.359,2.721,-3.036,1.753C-4.712,0.785,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g><g id="i66" transform="matrix(1,0,0,1,655.27,286.548)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i67" transform="matrix(1,0,0,1,935.787,217.766)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i68" transform="matrix(1,0,0,1,824.703,206.679)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i69" transform="matrix(1,0,0,1,604.187,292.453)"><path fill="#42e8e0" d="M3.036,1.752C1.359,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i70" transform="matrix(1,0,0,1,598.551,261.162)"><path fill="#42e8e0" d="M3.035,1.752C1.359,2.72,-1.359,2.72,-3.035,1.752C-4.712,0.784,-4.712,-0.785,-3.035,-1.752C-1.359,-2.72,1.359,-2.72,3.035,-1.752C4.711,-0.785,4.712,0.784,3.035,1.752Z" /></g><g id="i71" transform="matrix(1,0,0,1,510.603,224.219)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.784,-3.034,-1.752C-1.358,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i72" transform="matrix(1,0,0,1,541.706,212.27)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.784,-3.034,-1.752C-1.358,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i73" transform="matrix(1,0,0,1,225.474,134.686)"><path fill="#42e8e0" d="M3.036,1.752C1.359,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i74" transform="matrix(1,0,0,1,524.144,180.952)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i75" transform="matrix(1,0,0,1,710.974,441.666)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.034,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i76" transform="matrix(1,0,0,1,506.197,337.917)"><path fill="#42e8e0" d="M3.035,1.752C1.359,2.72,-1.359,2.72,-3.035,1.752C-4.712,0.784,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.359,-2.721,3.035,-1.753C4.712,-0.785,4.712,0.784,3.035,1.752Z" /></g><g id="i77" transform="matrix(1,0,0,1,329.717,276.782)"><path fill="#42e8e0" d="M3.035,1.752C1.359,2.72,-1.359,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.035,-1.752C4.711,-0.784,4.711,0.784,3.035,1.752Z" /></g><g id="i78" transform="matrix(1,0,0,1,200.644,210.106)"><path fill="#42e8e0" d="M3.036,1.752C1.359,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i79" transform="matrix(1,0,0,1,240.999,199.325)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.035,1.752C-4.712,0.784,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g><g id="i80" transform="matrix(1,0,0,1,783.535,446.068)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.712,-0.784,-3.036,-1.752C-1.36,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g><g id="i81" transform="matrix(1,0,0,1,928.793,589.417)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.358,2.721,-3.034,1.753C-4.711,0.785,-4.712,-0.785,-3.036,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i82" transform="matrix(1,0,0,1,987.153,436.258)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.359,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.753C-1.36,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i83" transform="matrix(1,0,0,1,916.134,536.643)"><path fill="#42e8e0" d="M3.036,1.753C1.359,2.721,-1.36,2.721,-3.036,1.753C-4.712,0.785,-4.712,-0.785,-3.036,-1.753C-1.36,-2.721,1.359,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g><g id="i84" transform="matrix(1,0,0,1,1152.886,541.553)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.035,-1.752C-1.358,-2.721,1.36,-2.721,3.036,-1.752C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i85" transform="matrix(1,0,0,1,681.196,529.487)"><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.034,-1.753C-1.358,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g><g id="i86" transform="matrix(1,0,0,1,520.989,551.635)"><path fill="#42e8e0" d="M17.755,10.806C17.755,10.806,-18.234,-9.974,-18.234,-9.974C-18.234,-9.974,-17.754,-10.805,-17.754,-10.805C-17.754,-10.805,18.234,9.973,18.234,9.973C18.234,9.973,17.755,10.806,17.755,10.806Z" /></g><g id="i87" transform="matrix(1,0,0,1,692.03,446.677)"><path fill="#42e8e0" d="M1.096,5.779C1.096,5.779,-19.672,5.779,-19.672,5.779C-19.672,5.779,-19.672,4.818,-19.672,4.818C-19.672,4.818,0.839,4.818,0.839,4.818C0.839,4.818,19.192,-5.779,19.192,-5.779C19.192,-5.779,19.672,-4.947,19.672,-4.947C19.672,-4.947,1.096,5.779,1.096,5.779Z" /></g><g id="i88" transform="matrix(1,0,0,1,731.242,370.058)"><path fill="#42e8e0" d="M78.182,14.977C78.182,14.977,27.966,-14.016,27.966,-14.016C27.966,-14.016,-5.825,-14.016,-5.825,-14.016C-5.825,-14.016,-50.365,11.699,-50.365,11.699C-50.365,11.699,-78.661,11.699,-78.661,11.699C-78.661,11.699,-78.661,10.738,-78.661,10.738C-78.661,10.738,-50.622,10.738,-50.622,10.738C-50.622,10.738,-6.083,-14.977,-6.083,-14.977C-6.083,-14.977,28.224,-14.977,28.224,-14.977C28.224,-14.977,78.661,14.144,78.661,14.144C78.661,14.144,78.182,14.977,78.182,14.977Z" /></g><g id="i89" transform="matrix(1,0,0,1,722.595,407.284)"><path fill="#42e8e0" d="M-44.542,15.021C-44.542,15.021,-45.022,14.188,-45.022,14.188C-45.022,14.188,5.568,-15.02,5.568,-15.02C5.568,-15.02,22.649,-15.02,22.649,-15.02C22.649,-15.02,45.022,-2.103,45.022,-2.103C45.022,-2.103,44.541,-1.271,44.541,-1.271C44.541,-1.271,22.392,-14.059,22.392,-14.059C22.392,-14.059,5.826,-14.059,5.826,-14.059C5.826,-14.059,-44.542,15.021,-44.542,15.021Z" /></g><g id="i90" transform="matrix(1,0,0,1,709.895,392.998)"><path fill="#42e8e0" d="M-17.805,20.924C-17.805,20.924,-18.766,20.924,-18.766,20.924C-18.766,20.924,-18.766,0.471,-18.766,0.471C-18.766,0.471,-18.526,0.332,-18.526,0.332C-18.526,0.332,18.285,-20.924,18.285,-20.924C18.285,-20.924,18.766,-20.091,18.766,-20.091C18.766,-20.091,-17.805,1.025,-17.805,1.025C-17.805,1.025,-17.805,20.924,-17.805,20.924Z" /></g><g id="i91" transform="matrix(1,0,0,1,396.597,443.216)"><path fill="#42e8e0" d="M39.97,12.689C39.97,12.689,2.547,12.689,2.547,12.689C2.547,12.689,-39.97,-11.857,-39.97,-11.857C-39.97,-11.857,-39.49,-12.689,-39.49,-12.689C-39.49,-12.689,2.805,11.728,2.805,11.728C2.805,11.728,39.97,11.728,39.97,11.728C39.97,11.728,39.97,12.689,39.97,12.689Z" /></g><g id="i92" transform="matrix(1,0,0,1,807.637,586.067)"><path fill="#42e8e0" d="M177.37,126.591C177.37,126.591,48.083,51.948,48.083,51.948C48.083,51.948,48.083,4.684,48.083,4.684C48.083,4.684,-177.849,-125.758,-177.849,-125.758C-177.849,-125.758,-177.37,-126.59,-177.37,-126.59C-177.37,-126.59,49.045,4.13,49.045,4.13C49.045,4.13,49.045,51.394,49.045,51.394C49.045,51.394,177.849,125.758,177.849,125.758C177.849,125.758,177.37,126.591,177.37,126.591Z" /></g><g id="i93" transform="matrix(1,0,0,1,434.725,403.589)"><path fill="#42e8e0" d="M-40.467,9.725C-40.467,9.725,-40.948,8.893,-40.948,8.893C-40.948,8.893,-8.699,-9.725,-8.699,-9.725C-8.699,-9.725,4.563,-9.723,4.563,-9.723C4.563,-9.723,21.647,0.138,21.647,0.138C21.647,0.138,40.948,0.138,40.948,0.138C40.948,0.138,40.948,1.099,40.948,1.099C40.948,1.099,21.389,1.099,21.389,1.099C21.389,1.099,4.306,-8.762,4.306,-8.762C4.306,-8.762,-8.442,-8.764,-8.442,-8.764C-8.442,-8.764,-40.467,9.725,-40.467,9.725Z" /></g><g id="i94" transform="matrix(1,0,0,1,517.976,301.169)"><path fill="#42e8e0" d="M26.218,77.366C26.218,77.366,-34.98,42.031,-34.98,42.031C-34.98,42.031,-34.982,1.192,-34.982,1.192C-34.982,1.192,-34.742,1.052,-34.742,1.052C-34.742,1.052,34.021,-38.646,34.021,-38.646C34.021,-38.646,34.021,-52.497,34.021,-52.497C34.021,-52.497,-7.612,-76.534,-7.612,-76.534C-7.612,-76.534,-7.131,-77.367,-7.131,-77.367C-7.131,-77.367,34.982,-53.05,34.982,-53.05C34.982,-53.05,34.982,-38.092,34.982,-38.092C34.982,-38.092,34.742,-37.953,34.742,-37.953C34.742,-37.953,-34.021,1.745,-34.021,1.745C-34.021,1.745,-34.019,41.478,-34.019,41.478C-34.019,41.478,26.698,76.535,26.698,76.535C26.698,76.535,26.218,77.366,26.218,77.366Z" /></g><g id="i95" transform="matrix(1,0,0,1,518.285,353.681)"><path fill="#42e8e0" d="M12.328,16.18C12.328,16.18,11.367,16.18,11.367,16.18C11.367,16.18,11.367,-1.667,11.367,-1.667C11.367,-1.667,-12.329,-15.348,-12.329,-15.348C-12.329,-15.348,-11.849,-16.18,-11.849,-16.18C-11.849,-16.18,12.328,-2.22,12.328,-2.22C12.328,-2.22,12.328,16.18,12.328,16.18Z" /></g><g id="i96" transform="matrix(1,0,0,1,302.992,280.073)"><path fill="#42e8e0" d="M101.935,70.283C101.935,70.283,-42.749,-13.253,-42.749,-13.253C-42.749,-13.253,-42.749,-35.003,-42.749,-35.003C-42.749,-35.003,-102.414,-69.449,-102.414,-69.449C-102.414,-69.449,-101.934,-70.282,-101.934,-70.282C-101.934,-70.282,-41.788,-35.556,-41.788,-35.556C-41.788,-35.556,-41.788,-13.805,-41.788,-13.805C-41.788,-13.805,102.414,69.45,102.414,69.45C102.414,69.45,101.935,70.283,101.935,70.283Z" /></g><g id="i97" transform="matrix(1,0,0,1,296.838,244.404)"><path fill="#42e8e0" d="M56.08,45.495C56.08,45.495,55.119,45.495,55.119,45.495C55.119,45.495,55.119,19.536,55.119,19.536C55.119,19.536,-56.08,-44.662,-56.08,-44.662C-56.08,-44.662,-55.599,-45.495,-55.599,-45.495C-55.599,-45.495,56.08,18.982,56.08,18.982C56.08,18.982,56.08,45.495,56.08,45.495Z" /></g><g id="i98" transform="matrix(1,0,0,1,384.892,313.221)"><path fill="#42e8e0" d="M54.935,36.856C54.935,36.856,-18.191,-5.363,-18.191,-5.363C-18.191,-5.363,-18.191,-14.533,-18.191,-14.533C-18.191,-14.533,-55.414,-36.024,-55.414,-36.024C-55.414,-36.024,-54.935,-36.856,-54.935,-36.856C-54.935,-36.856,-17.232,-15.086,-17.232,-15.086C-17.232,-15.086,-17.232,-5.916,-17.232,-5.916C-17.232,-5.916,55.414,36.024,55.414,36.024C55.414,36.024,54.935,36.856,54.935,36.856Z" /></g><g id="i99" transform="matrix(1,0,0,1,760.643,582.054)"><path fill="#42e8e0" d="M31.588,32.611C31.588,32.611,-11.667,7.636,-11.667,7.636C-11.667,7.636,-11.667,-20.002,-11.667,-20.002C-11.667,-20.002,-32.068,-31.778,-32.068,-31.778C-32.068,-31.778,-31.588,-32.611,-31.588,-32.611C-31.588,-32.611,-10.706,-20.556,-10.706,-20.556C-10.706,-20.556,-10.706,7.084,-10.706,7.084C-10.706,7.084,32.068,31.779,32.068,31.779C32.068,31.779,31.588,32.611,31.588,32.611Z" /></g><g id="i100" transform="matrix(1,0,0,1,754.647,454.596)"><path fill="#42e8e0" d="M-0.415,8.945C-0.415,8.945,-29.128,8.945,-29.128,8.945C-29.128,8.945,-29.128,7.984,-29.128,7.984C-29.128,7.984,-0.672,7.984,-0.672,7.984C-0.672,7.984,28.648,-8.945,28.648,-8.945C28.648,-8.945,29.128,-8.113,29.128,-8.113C29.128,-8.113,-0.415,8.945,-0.415,8.945Z" /></g><g id="i101" transform="matrix(1,0,0,1,868.382,466.98)"><path fill="#42e8e0" d="M13.625,30.539C13.625,30.539,-117.974,30.539,-117.974,30.539C-117.974,30.539,-117.974,29.578,-117.974,29.578C-117.974,29.578,13.367,29.578,13.367,29.578C13.367,29.578,117.492,-30.539,117.492,-30.539C117.492,-30.539,117.973,-29.707,117.973,-29.707C117.973,-29.707,13.625,30.539,13.625,30.539Z" /></g><g id="i102" transform="matrix(1,0,0,1,582.255,330.421)"><path fill="#42e8e0" d="M-20.517,37.983C-20.517,37.983,-21.479,37.983,-21.479,37.983C-21.479,37.983,-21.479,-13.46,-21.479,-13.46C-21.479,-13.46,-21.237,-13.599,-21.237,-13.599C-21.237,-13.599,20.997,-37.983,20.997,-37.983C20.997,-37.983,21.479,-37.151,21.479,-37.151C21.479,-37.151,-20.517,-12.905,-20.517,-12.905C-20.517,-12.905,-20.517,37.983,-20.517,37.983Z" /></g><g id="i103" transform="matrix(1,0,0,1,564.371,299.689)"><path fill="#42e8e0" d="M-3.354,38.944C-3.354,38.944,-34.421,21.008,-34.421,21.008C-34.421,21.008,-34.421,0.525,-34.421,0.525C-34.421,0.525,-34.181,0.384,-34.181,0.384C-34.181,0.384,33.939,-38.944,33.939,-38.944C33.939,-38.944,34.42,-38.112,34.42,-38.112C34.42,-38.112,-33.46,1.078,-33.46,1.078C-33.46,1.078,-33.46,20.453,-33.46,20.453C-33.46,20.453,-2.874,38.112,-2.874,38.112C-2.874,38.112,-3.354,38.944,-3.354,38.944Z" /></g><g id="i104" transform="matrix(1,0,0,1,365.175,506.875)"><path fill="#42e8e0" d="M-70.698,22.609C-70.698,22.609,-71.178,21.776,-71.178,21.776C-71.178,21.776,5.698,-22.609,5.698,-22.609C5.698,-22.609,71.178,-22.609,71.178,-22.609C71.178,-22.609,71.178,-21.648,71.178,-21.648C71.178,-21.648,5.954,-21.648,5.954,-21.648C5.954,-21.648,-70.698,22.609,-70.698,22.609Z" /></g><g id="i105" transform="matrix(1,0,0,1,310.323,451.104)"><path fill="#42e8e0" d="M-24.632,6.544C-24.632,6.544,-70.965,6.544,-70.965,6.544C-70.965,6.544,-70.965,5.583,-70.965,5.583C-70.965,5.583,-24.889,5.583,-24.889,5.583C-24.889,5.583,-3.885,-6.544,-3.885,-6.544C-3.885,-6.544,70.966,-6.542,70.966,-6.542C70.966,-6.542,70.966,-5.581,70.966,-5.581C70.966,-5.581,-3.628,-5.583,-3.628,-5.583C-3.628,-5.583,-24.632,6.544,-24.632,6.544Z" /></g><g id="i106" transform="matrix(1,0,0,1,438.105,431.822)"><path fill="#42e8e0" d="M-30.229,10.525C-30.229,10.525,-30.709,9.694,-30.709,9.694C-30.709,9.694,4.311,-10.526,4.311,-10.526C4.311,-10.526,30.709,-10.526,30.709,-10.526C30.709,-10.526,30.709,-9.565,30.709,-9.565C30.709,-9.565,4.568,-9.565,4.568,-9.565C4.568,-9.565,-30.229,10.525,-30.229,10.525Z" /></g><g id="i107" transform="matrix(1,0,0,1,776.819,658.509)"><path fill="#42e8e0" d="M59.86,57.27C59.86,57.27,8.15,27.416,8.15,27.416C8.15,27.416,8.15,-16.897,8.15,-16.897C8.15,-16.897,-60.34,-56.437,-60.34,-56.437C-60.34,-56.437,-59.859,-57.269,-59.859,-57.269C-59.859,-57.269,9.11,-17.451,9.11,-17.451C9.11,-17.451,9.11,26.862,9.11,26.862C9.11,26.862,60.34,56.438,60.34,56.438C60.34,56.438,59.86,57.27,59.86,57.27Z" /></g><g id="i108" transform="matrix(1,0,0,1,161.318,534.372)"><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g></g><g clip-path="url(#i0)" transform="matrix(1,0,0,1,0,0)" id="i109"><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.152561; 0.157016; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g id="i107" transform="translate(898.877,514.545)"><path fill="#42e8e0" d="M191.524,63.638C191.524,63.638,49.387,63.638,49.387,63.638C49.387,63.638,-52.95,4.553,-52.95,4.553C-52.95,4.553,-137.583,4.553,-137.583,4.553C-137.583,4.553,-254.25,-62.806,-254.25,-62.806C-254.25,-62.806,-253.769,-63.638,-253.769,-63.638C-253.769,-63.638,-137.326,3.592,-137.326,3.592C-137.326,3.592,-52.693,3.592,-52.693,3.592C-52.693,3.592,49.645,62.677,49.645,62.677C49.645,62.677,191.267,62.677,191.267,62.677C191.267,62.677,253.769,26.593,253.769,26.593C253.769,26.593,254.25,27.426,254.25,27.426C254.25,27.426,191.524,63.638,191.524,63.638Z" /></g></g><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.144766; 0.14588; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(1152.886,541.553)"><g id="i108" transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 2 2; 1 1; 1 1" keyTimes="0; 0.14588; 0.151448; 0.157016; 1" keySplines="0 0 1 1; 0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" fill="freeze" /><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.711,-0.785,-3.035,-1.752C-1.358,-2.721,1.36,-2.721,3.036,-1.752C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g></g></g></g><g clip-path="url(#i1)" transform="matrix(1,0,0,1,0,0)" id="i110"><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.47216; 0.473274; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g id="i107" transform="translate(782.583,305.983)"><path fill="#42e8e0" d="M-152.318,88.729C-152.318,88.729,-152.798,87.897,-152.798,87.897C-152.798,87.897,2.029,-1.494,2.029,-1.494C2.029,-1.494,94.218,-1.491,94.218,-1.491C94.218,-1.491,151.836,-34.756,151.836,-34.756C151.836,-34.756,151.836,-88.73,151.836,-88.73C151.836,-88.73,152.797,-88.73,152.797,-88.73C152.797,-88.73,152.797,-34.203,152.797,-34.203C152.797,-34.203,152.557,-34.064,152.557,-34.064C152.557,-34.064,94.475,-0.53,94.475,-0.53C94.475,-0.53,2.286,-0.533,2.286,-0.533C2.286,-0.533,-152.318,88.729,-152.318,88.729Z" /></g></g><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 0; 1; 1" keyTimes="0; 0.455457; 0.461024; 0.462138; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(935.787,217.766)"><g id="i108" transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 2 2; 1 1; 1 1" keyTimes="0; 0.462138; 0.467706; 0.473274; 1" keySplines="0 0 1 1; 0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" fill="freeze" /><path fill="#42e8e0" d="M3.036,1.752C1.36,2.72,-1.358,2.72,-3.034,1.752C-4.711,0.784,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.36,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.784,3.036,1.752Z" /></g></g></g></g><g clip-path="url(#i2)" transform="matrix(1,0,0,1,0,0)" id="i111"><g id="i107" transform="matrix(1,0,0,1,365.072,544.438)"><path fill="#42e8e0" d="M-132.598,95.646C-132.598,95.646,-133.078,94.814,-133.078,94.814C-133.078,94.814,-10.717,24.167,-10.717,24.167C-10.717,24.167,-10.717,-12.904,-10.717,-12.904C-10.717,-12.904,-10.476,-13.043,-10.476,-13.043C-10.476,-13.043,132.598,-95.646,132.598,-95.646C132.598,-95.646,133.078,-94.814,133.078,-94.814C133.078,-94.814,-9.756,-12.35,-9.756,-12.35C-9.756,-12.35,-9.756,24.72,-9.756,24.72C-9.756,24.72,-9.996,24.86,-9.996,24.86C-9.996,24.86,-132.598,95.646,-132.598,95.646Z" /></g><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 0; 1; 1" keyTimes="0; 0.244989; 0.250557; 0.25167; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(231.318,640.372)"><g id="i108" transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 2 2; 1 1; 1 1" keyTimes="0; 0.25167; 0.257238; 0.262806; 1" keySplines="0 0 1 1; 0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" fill="freeze" /><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.785,-3.035,-1.753C-1.359,-2.721,1.36,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g></g></g></g><g clip-path="url(#i3)" transform="matrix(1,0,0,1,0,0)" id="i112"><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.089087; 0.0902; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g id="i107" transform="translate(378.364,260.207)"><path fill="#42e8e0" d="M152.648,125.937C152.648,125.937,73.498,80.239,73.498,80.239C73.498,80.239,73.496,5.737,73.496,5.737C73.496,5.737,-153.129,-125.104,-153.129,-125.104C-153.129,-125.104,-152.649,-125.936,-152.649,-125.936C-152.649,-125.936,74.457,5.184,74.457,5.184C74.457,5.184,74.459,79.686,74.459,79.686C74.459,79.686,153.129,125.104,153.129,125.104C153.129,125.104,152.648,125.937,152.648,125.937Z" /></g></g><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 0; 1; 1" keyTimes="0; 0.077951; 0.083519; 0.084633; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(225.474,134.686)"><g id="i108" transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 2 2; 1 1; 1 1" keyTimes="0; 0.084633; 0.0902; 0.095768; 1" keySplines="0 0 1 1; 0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" fill="freeze" /><path fill="#42e8e0" d="M3.036,1.752C1.359,2.72,-1.36,2.72,-3.036,1.752C-4.712,0.784,-4.712,-0.785,-3.036,-1.752C-1.36,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.785,4.712,0.784,3.036,1.752Z" /></g></g></g></g><g clip-path="url(#i4)" transform="matrix(1,0,0,1,0,0)" id="i113"><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.005568; 0.006682; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(605.286,718.289)"><g id="i107" transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 2 2; 1 1; 1 1" keyTimes="0; 0.006682; 0.012249; 0.017817; 1" keySplines="0 0 1 1; 0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" fill="freeze" /><path fill="#42e8e0" d="M3.036,1.753C1.359,2.721,-1.359,2.721,-3.036,1.753C-4.712,0.785,-4.712,-0.785,-3.036,-1.753C-1.36,-2.721,1.359,-2.721,3.036,-1.753C4.712,-0.785,4.712,0.785,3.036,1.753Z" /></g></g></g><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.017817; 0.020045; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g id="i114" transform="translate(667.051,594.112)"><path fill="#42e8e0" d="M-62.245,124.178C-62.245,124.178,-62.247,71.604,-62.247,71.604C-62.247,71.604,-62.007,71.464,-62.007,71.464C-62.007,71.464,61.286,0.282,61.286,0.282C61.286,0.282,61.284,-55.992,61.284,-55.992C61.284,-55.992,-55.379,-123.345,-55.379,-123.345C-55.379,-123.345,-54.898,-124.178,-54.898,-124.178C-54.898,-124.178,62.245,-56.545,62.245,-56.545C62.245,-56.545,62.247,0.836,62.247,0.836C62.247,0.836,62.006,0.977,62.006,0.977C62.006,0.977,-61.286,72.158,-61.286,72.158C-61.286,72.158,-61.284,124.178,-61.284,124.178C-61.284,124.178,-62.245,124.178,-62.245,124.178Z" /></g></g></g><g mask="url(#i5)" transform="matrix(1,0,0,1,0,-2)" id="i115"><g id="i107" transform="matrix(1,0,0,1,335.971,416.621)"><path d="" /></g><g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 0; 1; 1" keyTimes="0; 0.355234; 0.360802; 0.361915; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(184.549,450.318)"><g id="i108" transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 2 2; 1 1; 1 1" keyTimes="0; 0.361915; 0.367483; 0.373051; 1" keySplines="0 0 1 1; 0 0 1 1; 0.167 0.167 0.667 1; 0 0 1 1" fill="freeze" /><path fill="#42e8e0" d="M3.036,1.753C1.36,2.721,-1.359,2.721,-3.035,1.753C-4.712,0.785,-4.712,-0.784,-3.036,-1.752C-1.359,-2.72,1.359,-2.72,3.036,-1.752C4.712,-0.784,4.712,0.785,3.036,1.753Z" /></g></g></g><g id="i116" opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.371938; 0.373051; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><path stroke-width="1" stroke="#42e8e0" d="M416.5,387.25C416.5,387.25,380.5,407.75,380.5,407.75C380.5,407.75,261.75,407.25,261.75,407.25C261.75,407.25,188,449.5,188,449.5" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i117"><g id="i15" transform="matrix(1,0,0,1,636.156,538.019)"><path fill="#f4f5f9" d="M-113.418,14.173C-113.418,14.173,-88.841,-131.646,-88.841,-131.646C-88.841,-131.646,-90.815,-132.479,-90.815,-132.479C-90.815,-132.479,-87.846,-134.181,-87.846,-134.181C-87.846,-134.181,-87.852,-134.164,-87.852,-134.164C-87.275,-134.548,-86.46,-134.523,-85.563,-134.005C-85.563,-134.005,110.867,-20.596,110.867,-20.596C112.479,-19.664,113.702,-17.277,113.418,-15.607C113.418,-15.607,88.643,131.371,88.643,131.371C88.514,132.138,88.137,132.645,87.609,132.867C87.609,132.867,87.613,132.868,87.613,132.868C87.613,132.868,84.707,134.547,84.707,134.547C84.707,134.547,84.208,131.834,84.208,131.834C84.208,131.834,84.372,131.885,84.372,131.885C84.372,131.885,-110.867,19.162,-110.867,19.162C-112.481,18.232,-113.701,15.843,-113.418,14.173Z" /></g><g id="i16" transform="matrix(1,0,0,1,633.074,539.07)"><path fill="#f4f5f9" d="M-110.868,19.88C-110.868,19.88,85.563,133.289,85.563,133.289C87.079,134.164,88.378,133.658,88.644,132.089C88.644,132.089,113.418,-14.89,113.418,-14.89C113.701,-16.56,112.481,-18.949,110.867,-19.88C110.867,-19.88,-85.563,-133.289,-85.563,-133.289C-87.08,-134.164,-88.378,-133.659,-88.644,-132.089C-88.644,-132.089,-113.418,14.89,-113.418,14.89C-113.701,16.56,-112.481,18.948,-110.868,19.88Z" /></g><g id="i17" transform="matrix(1,0,0,1,633.13,539.137)"><path fill="#161616" d="M-86.279,-130.622C-86.279,-130.622,111.075,-16.732,111.075,-16.732C111.075,-16.732,86.151,130.621,86.151,130.621C86.151,130.621,-111.075,16.805,-111.075,16.805C-111.075,16.805,-86.279,-130.622,-86.279,-130.622Z" /></g><g id="i18" transform="matrix(1,0,0,1,558.971,659.768)"><path fill="#e9ecf3" d="M-160.241,-31.233C-160.241,-31.233,-149.522,-25.634,-149.522,-25.634C-149.522,-25.634,-42.031,-87.695,-42.031,-87.695C-40.232,-88.733,-37.09,-88.603,-35.013,-87.404C-35.013,-87.404,150.378,19.632,150.378,19.632C152.152,18.64,160.242,14.75,160.242,14.75C160.242,14.75,156.318,21.128,156.318,21.128C156.318,21.128,156.304,21.118,156.302,21.116C156.14,21.571,155.791,21.995,155.205,22.332C155.205,22.332,41.995,87.695,41.995,87.695C40.197,88.733,37.055,88.603,34.979,87.404C34.979,87.404,-154.737,-22.129,-154.737,-22.129C-155.59,-22.621,-156.111,-23.216,-156.328,-23.821C-156.328,-23.821,-156.344,-23.811,-156.344,-23.811C-156.344,-23.811,-160.241,-31.233,-160.241,-31.233Z" /></g><g id="i19" transform="matrix(1,0,0,1,558.954,651.005)"><path fill="#f4f5f9" d="M-158.567,-20.707C-158.567,-20.707,35.866,91.549,35.866,91.549C37.994,92.777,41.214,92.911,43.057,91.847C43.057,91.847,159.082,24.859,159.082,24.859C160.925,23.795,160.694,21.937,158.565,20.708C158.565,20.708,-35.867,-91.548,-35.867,-91.548C-37.995,-92.776,-41.214,-92.91,-43.058,-91.846C-43.058,-91.846,-159.083,-24.858,-159.083,-24.858C-160.926,-23.795,-160.695,-21.936,-158.567,-20.707Z" /></g><g id="i20" transform="matrix(1,0,0,1,558.925,685.71)"><path fill="#ffffff" d="M-158.537,-56.284C-158.537,-56.284,35.896,55.973,35.896,55.973C38.024,57.201,41.243,57.335,43.086,56.271C43.086,56.271,159.111,-10.717,159.111,-10.717C159.76,-11.091,160.137,-11.566,160.279,-12.076C160.485,-11.25,160.121,-10.429,159.111,-9.845C159.111,-9.845,43.086,57.142,43.086,57.142C41.243,58.206,38.024,58.072,35.896,56.844C35.896,56.844,-158.537,-55.412,-158.537,-55.412C-159.916,-56.209,-160.485,-57.268,-160.223,-58.206C-160.052,-57.524,-159.499,-56.84,-158.537,-56.284Z" /></g><g id="i21" transform="matrix(1,0,0,1,491.417,613.383)"><path fill="#28283d" d="M-1.593,4.483C-1.593,4.483,-7.765,0.92,-7.765,0.92C-8.261,0.633,-8.198,0.133,-7.626,-0.197C-7.626,-0.197,-0.341,-4.403,-0.341,-4.403C0.231,-4.734,1.097,-4.769,1.593,-4.484C1.593,-4.484,7.765,-0.919,7.765,-0.919C8.261,-0.633,8.199,-0.134,7.626,0.197C7.626,0.197,0.341,4.403,0.341,4.403C-0.232,4.733,-1.097,4.769,-1.593,4.483Z" /></g><g id="i22" transform="matrix(1,0,0,1,500.949,618.886)"><path fill="#28283d" d="M-1.593,4.483C-1.593,4.483,-7.765,0.92,-7.765,0.92C-8.261,0.633,-8.199,0.134,-7.627,-0.197C-7.627,-0.197,-0.341,-4.403,-0.341,-4.403C0.231,-4.733,1.097,-4.769,1.593,-4.483C1.593,-4.483,7.765,-0.919,7.765,-0.919C8.261,-0.633,8.198,-0.133,7.626,0.197C7.626,0.197,0.34,4.403,0.34,4.403C-0.232,4.734,-1.097,4.769,-1.593,4.483Z" /></g><g id="i23" transform="matrix(1,0,0,1,510.481,624.39)"><path fill="#28283d" d="M-1.593,4.483C-1.593,4.483,-7.765,0.92,-7.765,0.92C-8.261,0.633,-8.198,0.133,-7.627,-0.197C-7.627,-0.197,-0.341,-4.404,-0.341,-4.404C0.231,-4.734,1.097,-4.77,1.593,-4.484C1.593,-4.484,7.765,-0.92,7.765,-0.92C8.261,-0.634,8.199,-0.134,7.626,0.196C7.626,0.196,0.341,4.403,0.341,4.403C-0.232,4.733,-1.097,4.769,-1.593,4.483Z" /></g><g id="i24" transform="matrix(1,0,0,1,523.08,620.183)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.614,-0.205,-7.042,-0.535C-7.042,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.204,7.041,0.534C7.041,0.534,0.925,4.065,0.925,4.065C0.353,4.395,-0.513,4.432,-1.008,4.146Z" /></g><g id="i25" transform="matrix(1,0,0,1,532.611,625.686)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.925,-4.065,-0.925,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.397,-0.512,4.432,-1.008,4.146Z" /></g><g id="i26" transform="matrix(1,0,0,1,542.144,631.189)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.582,-7.18,0.582C-7.676,0.295,-7.614,-0.204,-7.042,-0.535C-7.042,-0.535,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.204,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i27" transform="matrix(1,0,0,1,551.676,636.692)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.352,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i28" transform="matrix(1,0,0,1,561.207,642.195)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.925,-4.066,-0.925,-4.066C-0.353,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.205,7.042,0.536C7.042,0.536,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i29" transform="matrix(1,0,0,1,570.739,647.699)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.536C-7.041,-0.536,-0.926,-4.066,-0.926,-4.066C-0.354,-4.397,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.204,7.042,0.534C7.042,0.534,0.926,4.065,0.926,4.065C0.353,4.395,-0.512,4.432,-1.008,4.146Z" /></g><g id="i30" transform="matrix(1,0,0,1,580.272,653.202)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.613,-0.204,-7.041,-0.534C-7.041,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.513,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i31" transform="matrix(1,0,0,1,589.804,658.706)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.582,-7.181,0.582C-7.676,0.295,-7.614,-0.204,-7.042,-0.535C-7.042,-0.535,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.204,7.041,0.535C7.041,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.513,4.431,-1.008,4.146Z" /></g><g id="i32" transform="matrix(1,0,0,1,599.336,664.209)"><path fill="#28283d" d="M-1.009,4.146C-1.009,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.179,-0.583,7.179,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.925,4.066,0.925,4.066C0.352,4.396,-0.513,4.432,-1.009,4.146Z" /></g><g id="i33" transform="matrix(1,0,0,1,608.867,669.712)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.205,7.042,0.536C7.042,0.536,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i34" transform="matrix(1,0,0,1,537.125,617.577)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.675,0.296,-7.613,-0.204,-7.041,-0.534C-7.041,-0.534,-0.925,-4.065,-0.925,-4.065C-0.353,-4.395,0.513,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i35" transform="matrix(1,0,0,1,527.45,611.991)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.925,-4.066,-0.925,-4.066C-0.353,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.582,7.18,-0.582C7.676,-0.296,7.614,0.205,7.041,0.536C7.041,0.536,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i36" transform="matrix(1,0,0,1,514.199,604.341)"><path fill="#28283d" d="M2.553,6.202C2.553,6.202,-10.74,-1.474,-10.74,-1.474C-11.236,-1.76,-11.174,-2.26,-10.602,-2.59C-10.602,-2.59,-4.486,-6.121,-4.486,-6.121C-3.914,-6.451,-3.048,-6.487,-2.552,-6.201C-2.552,-6.201,10.741,1.474,10.741,1.474C11.237,1.761,11.175,2.26,10.602,2.591C10.602,2.591,4.487,6.121,4.487,6.121C3.914,6.452,3.049,6.487,2.553,6.202Z" /></g><g id="i37" transform="matrix(1,0,0,1,522.225,598.261)"><path fill="#28283d" d="M1.3,5.477C1.3,5.477,-9.488,-0.75,-9.488,-0.75C-9.984,-1.037,-9.922,-1.536,-9.349,-1.867C-9.349,-1.867,-3.234,-5.398,-3.234,-5.398C-2.661,-5.729,-1.796,-5.763,-1.3,-5.477C-1.3,-5.477,9.488,0.751,9.488,0.751C9.984,1.038,9.922,1.536,9.349,1.867C9.349,1.867,3.234,5.398,3.234,5.398C2.661,5.729,1.796,5.763,1.3,5.477Z" /></g><g id="i38" transform="matrix(1,0,0,1,546.656,623.08)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.397,-0.513,4.432,-1.008,4.146Z" /></g><g id="i39" transform="matrix(1,0,0,1,556.189,628.584)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.582,-7.181,0.582C-7.676,0.295,-7.614,-0.205,-7.042,-0.536C-7.042,-0.536,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i40" transform="matrix(1,0,0,1,565.721,634.087)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.205,-7.042,-0.535C-7.042,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.204,7.041,0.534C7.041,0.534,0.925,4.065,0.925,4.065C0.352,4.395,-0.513,4.432,-1.008,4.146Z" /></g><g id="i41" transform="matrix(1,0,0,1,575.252,639.59)"><path fill="#28283d" d="M-1.008,4.145C-1.008,4.145,-7.18,0.582,-7.18,0.582C-7.676,0.295,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.926,-4.066,-0.926,-4.066C-0.353,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.204,7.042,0.535C7.042,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.431,-1.008,4.145Z" /></g><g id="i42" transform="matrix(1,0,0,1,584.784,645.094)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.613,-0.204,-7.041,-0.534C-7.041,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.513,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i43" transform="matrix(1,0,0,1,594.317,650.597)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.613,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i44" transform="matrix(1,0,0,1,603.849,656.101)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.582,-7.181,0.582C-7.676,0.295,-7.614,-0.205,-7.042,-0.536C-7.042,-0.536,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.204,7.041,0.535C7.041,0.535,0.925,4.065,0.925,4.065C0.352,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i45" transform="matrix(1,0,0,1,613.381,661.604)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.677,0.296,-7.614,-0.205,-7.042,-0.535C-7.042,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.677,-0.296,7.614,0.204,7.042,0.534C7.042,0.534,0.925,4.065,0.925,4.065C0.352,4.395,-0.512,4.432,-1.008,4.146Z" /></g><g id="i46" transform="matrix(1,0,0,1,622.912,667.107)"><path fill="#28283d" d="M-1.008,4.145C-1.008,4.145,-7.18,0.582,-7.18,0.582C-7.676,0.295,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.204,7.042,0.535C7.042,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.431,-1.008,4.145Z" /></g><g id="i47" transform="matrix(1,0,0,1,636.211,674.785)"><path fill="#28283d" d="M2.64,6.251C2.64,6.251,-10.828,-1.524,-10.828,-1.524C-11.324,-1.811,-11.261,-2.311,-10.689,-2.642C-10.689,-2.642,-4.574,-6.172,-4.574,-6.172C-4.002,-6.502,-3.135,-6.538,-2.64,-6.252C-2.64,-6.252,10.828,1.523,10.828,1.523C11.324,1.81,11.261,2.31,10.689,2.64C10.689,2.64,4.573,6.171,4.573,6.171C4,6.501,3.135,6.537,2.64,6.251Z" /></g><g id="i48" transform="matrix(1,0,0,1,655.819,664.676)"><path fill="#28283d" d="M1.59,5.645C1.59,5.645,-9.777,-0.917,-9.777,-0.917C-10.273,-1.204,-10.211,-1.704,-9.639,-2.034C-9.639,-2.034,-3.523,-5.565,-3.523,-5.565C-2.951,-5.895,-2.086,-5.931,-1.591,-5.645C-1.591,-5.645,9.778,0.918,9.778,0.918C10.274,1.205,10.21,1.704,9.638,2.035C9.638,2.035,3.523,5.565,3.523,5.565C2.951,5.896,2.085,5.931,1.59,5.645Z" /></g><g id="i49" transform="matrix(1,0,0,1,563.349,622.004)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.582,-7.18,0.582C-7.676,0.296,-7.613,-0.205,-7.041,-0.536C-7.041,-0.536,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i50" transform="matrix(1,0,0,1,553.58,616.363)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.925,4.066,0.925,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i51" transform="matrix(1,0,0,1,543.811,610.723)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.582,-7.18,0.582C-7.676,0.295,-7.614,-0.204,-7.042,-0.535C-7.042,-0.535,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.513,-4.431,1.008,-4.146C1.008,-4.146,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.204,7.041,0.535C7.041,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.431,-1.008,4.146Z" /></g><g id="i52" transform="matrix(1,0,0,1,534.042,605.083)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.614,-0.205,-7.042,-0.535C-7.042,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.204,7.041,0.534C7.041,0.534,0.926,4.065,0.926,4.065C0.353,4.395,-0.512,4.432,-1.008,4.146Z" /></g><g id="i53" transform="matrix(1,0,0,1,572.881,627.507)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.204,7.041,0.534C7.041,0.534,0.926,4.065,0.926,4.065C0.353,4.395,-0.513,4.432,-1.008,4.146Z" /></g><g id="i54" transform="matrix(1,0,0,1,582.413,633.01)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.205,7.041,0.536C7.041,0.536,0.926,4.066,0.926,4.066C0.353,4.397,-0.513,4.432,-1.008,4.146Z" /></g><g id="i55" transform="matrix(1,0,0,1,591.945,638.514)"><path fill="#28283d" d="M-1.009,4.146C-1.009,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.179,-0.582,7.179,-0.582C7.676,-0.295,7.613,0.205,7.041,0.535C7.041,0.535,0.925,4.066,0.925,4.066C0.352,4.396,-0.513,4.432,-1.009,4.146Z" /></g><g id="i56" transform="matrix(1,0,0,1,601.477,644.017)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.204,-7.041,-0.534C-7.041,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i57" transform="matrix(1,0,0,1,611.009,649.52)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.582,-7.181,0.582C-7.676,0.295,-7.613,-0.204,-7.041,-0.535C-7.041,-0.535,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.513,-4.432,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.204,7.041,0.535C7.041,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i58" transform="matrix(1,0,0,1,620.541,655.023)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.205,-7.042,-0.535C-7.042,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.204,7.041,0.534C7.041,0.534,0.926,4.065,0.926,4.065C0.353,4.395,-0.513,4.432,-1.008,4.146Z" /></g><g id="i59" transform="matrix(1,0,0,1,630.073,660.526)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.205,7.041,0.535C7.041,0.535,0.925,4.066,0.925,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i60" transform="matrix(1,0,0,1,639.605,666.03)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.204,-7.041,-0.535C-7.041,-0.535,-0.925,-4.065,-0.925,-4.065C-0.353,-4.396,0.513,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i61" transform="matrix(1,0,0,1,649.137,671.533)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.204,-7.041,-0.534C-7.041,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i62" transform="matrix(1,0,0,1,558.33,608.392)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.535C7.041,0.535,0.925,4.066,0.925,4.066C0.352,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i63" transform="matrix(1,0,0,1,548.845,602.915)"><path fill="#28283d" d="M-1.008,4.145C-1.008,4.145,-7.18,0.582,-7.18,0.582C-7.676,0.295,-7.613,-0.204,-7.041,-0.535C-7.041,-0.535,-0.925,-4.065,-0.925,-4.065C-0.353,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.204,7.042,0.535C7.042,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.512,4.431,-1.008,4.145Z" /></g><g id="i64" transform="matrix(1,0,0,1,539.36,597.439)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.925,-4.065,-0.925,-4.065C-0.353,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i65" transform="matrix(1,0,0,1,529.876,591.964)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.614,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i66" transform="matrix(1,0,0,1,537.582,587.515)"><path fill="#28283d" d="M1.039,2.964C1.039,2.964,-5.133,-0.599,-5.133,-0.599C-5.629,-0.886,-5.567,-1.386,-4.995,-1.717C-4.995,-1.717,-2.973,-2.884,-2.973,-2.884C-2.4,-3.214,-1.535,-3.25,-1.04,-2.964C-1.04,-2.964,5.133,0.6,5.133,0.6C5.629,0.886,5.566,1.386,4.994,1.716C4.994,1.716,2.973,2.884,2.973,2.884C2.4,3.214,1.535,3.25,1.039,2.964Z" /></g><g id="i67" transform="matrix(1,0,0,1,549.959,594.661)"><path fill="#28283d" d="M1.039,2.964C1.039,2.964,-5.133,-0.599,-5.133,-0.599C-5.629,-0.886,-5.566,-1.387,-4.994,-1.717C-4.994,-1.717,-2.973,-2.884,-2.973,-2.884C-2.4,-3.215,-1.534,-3.25,-1.039,-2.964C-1.039,-2.964,5.134,0.6,5.134,0.6C5.629,0.886,5.567,1.386,4.995,1.716C4.995,1.716,2.973,2.883,2.973,2.883C2.4,3.214,1.535,3.25,1.039,2.964Z" /></g><g id="i68" transform="matrix(1,0,0,1,559.404,600.114)"><path fill="#28283d" d="M1.039,2.963C1.039,2.963,-5.133,-0.6,-5.133,-0.6C-5.629,-0.887,-5.566,-1.387,-4.994,-1.717C-4.994,-1.717,-2.973,-2.884,-2.973,-2.884C-2.4,-3.214,-1.534,-3.25,-1.039,-2.964C-1.039,-2.964,5.133,0.6,5.133,0.6C5.629,0.886,5.566,1.386,4.994,1.716C4.994,1.716,2.973,2.883,2.973,2.883C2.4,3.214,1.535,3.249,1.039,2.963Z" /></g><g id="i69" transform="matrix(1,0,0,1,568.85,605.567)"><path fill="#28283d" d="M1.039,2.964C1.039,2.964,-5.134,-0.599,-5.134,-0.599C-5.629,-0.886,-5.566,-1.386,-4.994,-1.716C-4.994,-1.716,-2.973,-2.883,-2.973,-2.883C-2.4,-3.214,-1.535,-3.249,-1.039,-2.963C-1.039,-2.963,5.133,0.601,5.133,0.601C5.629,0.887,5.566,1.387,4.994,1.717C4.994,1.717,2.973,2.884,2.973,2.884C2.4,3.215,1.534,3.25,1.039,2.964Z" /></g><g id="i70" transform="matrix(1,0,0,1,578.294,611.02)"><path fill="#28283d" d="M1.04,2.964C1.04,2.964,-5.133,-0.599,-5.133,-0.599C-5.628,-0.886,-5.567,-1.386,-4.995,-1.716C-4.995,-1.716,-2.972,-2.883,-2.972,-2.883C-2.4,-3.214,-1.534,-3.25,-1.039,-2.964C-1.039,-2.964,5.134,0.601,5.134,0.601C5.629,0.887,5.567,1.387,4.995,1.717C4.995,1.717,2.973,2.884,2.973,2.884C2.401,3.214,1.535,3.25,1.04,2.964Z" /></g><g id="i71" transform="matrix(1,0,0,1,631.025,641.464)"><path fill="#28283d" d="M1.04,2.964C1.04,2.964,-5.133,-0.599,-5.133,-0.599C-5.629,-0.886,-5.566,-1.386,-4.994,-1.716C-4.994,-1.716,-2.973,-2.884,-2.973,-2.884C-2.4,-3.214,-1.534,-3.25,-1.039,-2.964C-1.039,-2.964,5.134,0.6,5.134,0.6C5.629,0.886,5.567,1.386,4.995,1.716C4.995,1.716,2.973,2.884,2.973,2.884C2.4,3.214,1.535,3.25,1.04,2.964Z" /></g><g id="i72" transform="matrix(1,0,0,1,640.47,646.917)"><path fill="#28283d" d="M1.039,2.964C1.039,2.964,-5.133,-0.599,-5.133,-0.599C-5.629,-0.886,-5.566,-1.386,-4.994,-1.716C-4.994,-1.716,-2.973,-2.884,-2.973,-2.884C-2.4,-3.214,-1.535,-3.25,-1.039,-2.964C-1.039,-2.964,5.134,0.6,5.134,0.6C5.629,0.886,5.566,1.386,4.994,1.716C4.994,1.716,2.973,2.884,2.973,2.884C2.4,3.214,1.535,3.25,1.039,2.964Z" /></g><g id="i73" transform="matrix(1,0,0,1,649.915,652.37)"><path fill="#28283d" d="M1.039,2.964C1.039,2.964,-5.133,-0.599,-5.133,-0.599C-5.629,-0.886,-5.566,-1.386,-4.994,-1.716C-4.994,-1.716,-2.973,-2.884,-2.973,-2.884C-2.4,-3.214,-1.535,-3.25,-1.039,-2.964C-1.039,-2.964,5.133,0.6,5.133,0.6C5.629,0.886,5.566,1.386,4.994,1.716C4.994,1.716,2.973,2.884,2.973,2.884C2.4,3.214,1.534,3.25,1.039,2.964Z" /></g><g id="i74" transform="matrix(1,0,0,1,659.36,657.823)"><path fill="#28283d" d="M1.04,2.964C1.04,2.964,-5.133,-0.599,-5.133,-0.599C-5.628,-0.886,-5.567,-1.386,-4.995,-1.717C-4.995,-1.717,-2.972,-2.884,-2.972,-2.884C-2.399,-3.214,-1.534,-3.25,-1.038,-2.964C-1.038,-2.964,5.134,0.6,5.134,0.6C5.629,0.886,5.567,1.386,4.995,1.716C4.995,1.716,2.974,2.884,2.974,2.884C2.401,3.214,1.535,3.25,1.04,2.964Z" /></g><g id="i75" transform="matrix(1,0,0,1,567.861,613.895)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.926,-4.066,-0.926,-4.066C-0.353,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.204,7.042,0.534C7.042,0.534,0.926,4.065,0.926,4.065C0.353,4.395,-0.512,4.432,-1.008,4.146Z" /></g><g id="i76" transform="matrix(1,0,0,1,577.394,619.398)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.581,-7.181,0.581C-7.676,0.295,-7.613,-0.205,-7.041,-0.536C-7.041,-0.536,-0.926,-4.066,-0.926,-4.066C-0.354,-4.397,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.204,7.042,0.534C7.042,0.534,0.926,4.064,0.926,4.064C0.353,4.395,-0.512,4.432,-1.008,4.146Z" /></g><g id="i77" transform="matrix(1,0,0,1,586.926,624.901)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i78" transform="matrix(1,0,0,1,596.458,630.404)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.613,0.205,7.041,0.536C7.041,0.536,0.925,4.066,0.925,4.066C0.353,4.397,-0.513,4.432,-1.008,4.146Z" /></g><g id="i79" transform="matrix(1,0,0,1,605.989,635.908)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.204,-7.041,-0.534C-7.041,-0.534,-0.925,-4.065,-0.925,-4.065C-0.353,-4.395,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.205,7.042,0.535C7.042,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.512,4.432,-1.008,4.146Z" /></g><g id="i80" transform="matrix(1,0,0,1,615.522,641.411)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.18,0.583,-7.18,0.583C-7.676,0.296,-7.613,-0.205,-7.041,-0.535C-7.041,-0.535,-0.926,-4.066,-0.926,-4.066C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.676,-0.296,7.614,0.204,7.042,0.534C7.042,0.534,0.926,4.065,0.926,4.065C0.353,4.395,-0.512,4.432,-1.008,4.146Z" /></g><g id="i81" transform="matrix(1,0,0,1,625.054,646.915)"><path fill="#28283d" d="M-1.008,4.145C-1.008,4.145,-7.181,0.582,-7.181,0.582C-7.676,0.295,-7.613,-0.204,-7.042,-0.535C-7.042,-0.535,-0.926,-4.065,-0.926,-4.065C-0.354,-4.396,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.204,7.041,0.535C7.041,0.535,0.926,4.065,0.926,4.065C0.353,4.396,-0.513,4.432,-1.008,4.145Z" /></g><g id="i82" transform="matrix(1,0,0,1,634.586,652.418)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.676,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.512,-4.431,1.008,-4.145C1.008,-4.145,7.18,-0.582,7.18,-0.582C7.676,-0.295,7.613,0.205,7.041,0.535C7.041,0.535,0.926,4.066,0.926,4.066C0.353,4.396,-0.513,4.432,-1.008,4.146Z" /></g><g id="i83" transform="matrix(1,0,0,1,644.118,657.921)"><path fill="#28283d" d="M-1.008,4.146C-1.008,4.146,-7.181,0.583,-7.181,0.583C-7.677,0.296,-7.614,-0.204,-7.042,-0.534C-7.042,-0.534,-0.926,-4.065,-0.926,-4.065C-0.354,-4.395,0.513,-4.432,1.008,-4.146C1.008,-4.146,7.18,-0.583,7.18,-0.583C7.677,-0.296,7.614,0.205,7.042,0.535C7.042,0.535,0.925,4.066,0.925,4.066C0.352,4.397,-0.512,4.432,-1.008,4.146Z" /></g><g id="i84" transform="matrix(1,0,0,1,507.363,611.108)"><path fill="#28283d" d="M4.995,7.612C4.995,7.612,-13.183,-2.883,-13.183,-2.883C-13.679,-3.169,-13.617,-3.67,-13.045,-4C-13.045,-4,-6.929,-7.531,-6.929,-7.531C-6.357,-7.861,-5.491,-7.898,-4.995,-7.612C-4.995,-7.612,13.183,2.883,13.183,2.883C13.679,3.17,13.617,3.67,13.044,4C13.044,4,6.929,7.531,6.929,7.531C6.356,7.861,5.491,7.898,4.995,7.612Z" /></g><g id="i85" transform="matrix(1,0,0,1,624.466,678.718)"><path fill="#28283d" d="M4.995,7.611C4.995,7.611,-13.184,-2.884,-13.184,-2.884C-13.679,-3.17,-13.617,-3.67,-13.045,-4C-13.045,-4,-6.929,-7.531,-6.929,-7.531C-6.357,-7.861,-5.491,-7.898,-4.995,-7.612C-4.995,-7.612,13.183,2.883,13.183,2.883C13.679,3.17,13.616,3.67,13.044,4C13.044,4,6.929,7.531,6.929,7.531C6.356,7.861,5.49,7.897,4.995,7.611Z" /></g><g id="i86" transform="matrix(1,0,0,1,592.934,671.994)"><path fill="#28283d" d="M-1.593,4.483C-1.593,4.483,-7.765,0.92,-7.765,0.92C-8.261,0.633,-8.198,0.133,-7.626,-0.197C-7.626,-0.197,-0.341,-4.403,-0.341,-4.403C0.231,-4.733,1.097,-4.769,1.593,-4.483C1.593,-4.483,7.765,-0.919,7.765,-0.919C8.261,-0.633,8.198,-0.133,7.626,0.197C7.626,0.197,0.341,4.403,0.341,4.403C-0.232,4.734,-1.097,4.769,-1.593,4.483Z" /></g><g id="i87" transform="matrix(1,0,0,1,521.863,630.961)"><path fill="#28283d" d="M0.257,5.551C0.257,5.551,-9.615,-0.148,-9.615,-0.148C-10.111,-0.434,-10.049,-0.934,-9.476,-1.264C-9.476,-1.264,-2.19,-5.47,-2.19,-5.47C-1.618,-5.802,-0.752,-5.837,-0.256,-5.551C-0.256,-5.551,9.615,0.149,9.615,0.149C10.111,0.435,10.049,0.934,9.476,1.265C9.476,1.265,2.19,5.471,2.19,5.471C1.617,5.801,0.753,5.837,0.257,5.551Z" /></g><g id="i88" transform="matrix(1,0,0,1,581.9,665.623)"><path fill="#28283d" d="M0.256,5.552C0.256,5.552,-9.615,-0.147,-9.615,-0.147C-10.11,-0.433,-10.049,-0.933,-9.476,-1.264C-9.476,-1.264,-2.19,-5.47,-2.19,-5.47C-1.618,-5.801,-0.753,-5.837,-0.257,-5.551C-0.257,-5.551,9.614,0.149,9.614,0.149C10.11,0.435,10.048,0.935,9.476,1.265C9.476,1.265,2.19,5.471,2.19,5.471C1.617,5.802,0.752,5.837,0.256,5.552Z" /></g><g id="i89" transform="matrix(1,0,0,1,535.616,638.901)"><path fill="#28283d" d="M0.257,5.551C0.257,5.551,-9.615,-0.148,-9.615,-0.148C-10.11,-0.434,-10.049,-0.934,-9.476,-1.264C-9.476,-1.264,-2.19,-5.471,-2.19,-5.471C-1.618,-5.802,-0.753,-5.838,-0.258,-5.552C-0.258,-5.552,9.614,0.148,9.614,0.148C10.111,0.434,10.048,0.934,9.476,1.264C9.476,1.264,2.19,5.471,2.19,5.471C1.617,5.801,0.753,5.837,0.257,5.551Z" /></g><g id="i90" transform="matrix(1,0,0,1,552.472,648.633)"><path fill="#28283d" d="M-17.047,-15.244C-17.047,-15.244,25.87,9.534,25.87,9.534C26.404,9.842,26.404,10.34,25.87,10.648C25.87,10.648,18.442,14.937,18.442,14.937C17.909,15.244,17.045,15.244,16.513,14.937C16.513,14.937,-26.405,-9.842,-26.405,-9.842C-26.405,-9.842,-17.047,-15.244,-17.047,-15.244Z" /></g><g id="i91" transform="matrix(1,0,0,1,619.079,689.791)"><path fill="#28283d" d="M-1.098,-3.336C-1.098,-3.336,5.777,0.634,5.777,0.634C6.183,0.868,6.132,1.277,5.664,1.549C5.664,1.549,2.683,3.269,2.683,3.269C2.215,3.54,1.505,3.569,1.098,3.335C1.098,3.335,-5.777,-0.635,-5.777,-0.635C-6.183,-0.869,-6.132,-1.279,-5.663,-1.55C-5.663,-1.55,-2.683,-3.271,-2.683,-3.271C-2.214,-3.541,-1.504,-3.57,-1.098,-3.336Z" /></g><g id="i92" transform="matrix(1,0,0,1,609.469,684.242)"><path fill="#28283d" d="M-1.099,-3.336C-1.099,-3.336,5.777,0.635,5.777,0.635C6.183,0.869,6.131,1.277,5.663,1.548C5.663,1.548,2.682,3.268,2.682,3.268C2.214,3.54,1.504,3.57,1.097,3.336C1.097,3.336,-5.778,-0.635,-5.778,-0.635C-6.184,-0.869,-6.133,-1.278,-5.664,-1.549C-5.664,-1.549,-2.684,-3.271,-2.684,-3.271C-2.214,-3.541,-1.505,-3.57,-1.099,-3.336Z" /></g><g id="i93" transform="matrix(1,0,0,1,599.936,678.738)"><path fill="#28283d" d="M-1.099,-3.336C-1.099,-3.336,5.777,0.634,5.777,0.634C6.183,0.868,6.132,1.278,5.663,1.549C5.663,1.549,2.682,3.269,2.682,3.269C2.214,3.54,1.504,3.57,1.098,3.335C1.098,3.335,-5.778,-0.634,-5.778,-0.634C-6.184,-0.869,-6.133,-1.278,-5.663,-1.549C-5.663,-1.549,-2.683,-3.27,-2.683,-3.27C-2.214,-3.541,-1.505,-3.57,-1.099,-3.336Z" /></g><g id="i94" transform="matrix(1,0,0,1,614.732,681.203)"><path fill="#28283d" d="M-1.099,-3.336C-1.099,-3.336,5.777,0.633,5.777,0.633C6.183,0.868,6.131,1.278,5.663,1.549C5.663,1.549,2.682,3.268,2.682,3.268C2.214,3.54,1.504,3.57,1.098,3.336C1.098,3.336,-5.778,-0.634,-5.778,-0.634C-6.184,-0.868,-6.133,-1.278,-5.663,-1.549C-5.663,-1.549,-2.684,-3.271,-2.684,-3.271C-2.214,-3.541,-1.505,-3.57,-1.099,-3.336Z" /></g><g id="i95" transform="matrix(1,0,0,1,710.181,526.312)"><path fill="#42e8e0" d="M0.698,3.247C0.229,3.247,-0.266,3.108,-0.741,2.835C-2.2,1.993,-3.102,0.086,-2.756,-1.418C-2.588,-2.142,-2.159,-2.687,-1.548,-2.953C-0.873,-3.248,-0.04,-3.162,0.741,-2.712C2.198,-1.869,3.102,0.039,2.754,1.542C2.587,2.265,2.159,2.81,1.547,3.076C1.283,3.19,0.995,3.247,0.698,3.247ZM-0.696,-2.464C-0.906,-2.464,-1.104,-2.426,-1.284,-2.347C-1.698,-2.167,-1.993,-1.784,-2.112,-1.268C-2.398,-0.029,-1.635,1.555,-0.41,2.262C0.182,2.605,0.798,2.68,1.283,2.471C1.699,2.29,1.992,1.908,2.112,1.391C2.398,0.153,1.633,-1.432,0.408,-2.14C0.037,-2.354,-0.344,-2.464,-0.696,-2.464Z" /></g><g id="i96" transform="matrix(1,0,0,1,718.04,530.85)"><path fill="#42e8e0" d="M0.699,3.248C0.229,3.248,-0.265,3.109,-0.741,2.836C-2.199,1.994,-3.102,0.087,-2.755,-1.417C-2.588,-2.141,-2.158,-2.686,-1.548,-2.952C-0.872,-3.247,-0.037,-3.161,0.741,-2.711C2.199,-1.868,3.103,0.04,2.755,1.543C2.588,2.266,2.159,2.811,1.547,3.077C1.284,3.191,0.996,3.248,0.699,3.248ZM-0.695,-2.464C-0.905,-2.464,-1.103,-2.425,-1.283,-2.345C-1.697,-2.166,-1.992,-1.783,-2.111,-1.267C-2.397,-0.028,-1.634,1.556,-0.409,2.263C0.182,2.606,0.8,2.681,1.284,2.472C1.7,2.291,1.993,1.909,2.112,1.392C2.398,0.154,1.634,-1.431,0.409,-2.139C0.037,-2.353,-0.343,-2.464,-0.695,-2.464Z" /></g><g id="i97" transform="matrix(1,0,0,1,725.899,535.45)"><path fill="#42e8e0" d="M2.434,1.404C2.117,2.778,0.769,3.263,-0.575,2.487C-1.919,1.711,-2.75,-0.032,-2.432,-1.406C-2.115,-2.779,-0.768,-3.262,0.576,-2.487C1.919,-1.711,2.751,0.031,2.434,1.404Z" /></g><g id="i98" transform="matrix(1,0,0,1,575.697,447.946)"><path fill="#42e8e0" d="M1.939,2.185C1.939,2.185,-2.264,-0.242,-2.264,-0.242C-2.264,-0.242,-1.938,-2.185,-1.938,-2.185C-1.938,-2.185,2.265,0.242,2.265,0.242C2.265,0.242,1.939,2.185,1.939,2.185Z" /></g><g id="i99" transform="matrix(1,0,0,1,581.807,451.474)"><path fill="#42e8e0" d="M1.94,2.185C1.94,2.185,-2.264,-0.241,-2.264,-0.241C-2.264,-0.241,-1.938,-2.185,-1.938,-2.185C-1.938,-2.185,2.265,0.242,2.265,0.242C2.265,0.242,1.94,2.185,1.94,2.185Z" /></g><g id="i100" transform="matrix(1,0,0,1,567.142,443.007)"><path fill="#42e8e0" d="M4.447,3.633C4.447,3.633,-4.773,-1.689,-4.773,-1.689C-4.773,-1.689,-4.446,-3.633,-4.446,-3.633C-4.446,-3.633,4.773,1.69,4.773,1.69C4.773,1.69,4.447,3.633,4.447,3.633Z" /></g><g id="i101" transform="matrix(1,0,0,1,643.615,497.644)"><path fill="#42e8e0" d="M19.091,16.026C18.407,16.026,17.703,15.829,17.028,15.439C17.028,15.439,-19.806,-5.825,-19.806,-5.825C-22.078,-7.138,-23.35,-10.305,-22.638,-12.885C-22.28,-14.186,-21.485,-15.147,-20.402,-15.593C-19.344,-16.026,-18.148,-15.909,-17.029,-15.262C-17.029,-15.262,19.805,6.003,19.805,6.003C22.079,7.317,23.35,10.483,22.637,13.062C22.279,14.364,21.483,15.325,20.4,15.77C19.981,15.941,19.54,16.026,19.091,16.026ZM-19.093,-15.187C-19.457,-15.187,-19.813,-15.119,-20.151,-14.98C-21.04,-14.616,-21.697,-13.809,-22,-12.709C-22.637,-10.401,-21.504,-7.57,-19.474,-6.398C-19.474,-6.398,17.36,14.867,17.36,14.867C18.297,15.41,19.285,15.515,20.149,15.157C21.04,14.793,21.696,13.986,22,12.886C22.637,10.579,21.505,7.748,19.473,6.575C19.473,6.575,-17.361,-14.689,-17.361,-14.689C-17.932,-15.02,-18.523,-15.187,-19.093,-15.187Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i118"><g id="i107" transform="matrix(1,0,0,1,566.964,482.447)"><path fill="#42e8e0" d="M3.454,2.904C3.454,2.904,-3.732,-1.243,-3.732,-1.243C-3.732,-1.243,-3.452,-2.904,-3.452,-2.904C-3.452,-2.904,3.732,1.244,3.732,1.244C3.732,1.244,3.454,2.904,3.454,2.904Z" /></g><g id="i108" transform="matrix(1,0,0,1,574.892,487.024)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.657,1.867,1.657,1.867Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i119"><g id="i107" transform="matrix(1,0,0,1,570.494,488.756)"><path fill="#42e8e0" d="M1.391,1.714C1.391,1.714,-1.67,-0.053,-1.67,-0.053C-1.67,-0.053,-1.391,-1.714,-1.391,-1.714C-1.391,-1.714,1.67,0.053,1.67,0.053C1.67,0.053,1.391,1.714,1.391,1.714Z" /></g><g id="i108" transform="matrix(1,0,0,1,575.355,491.563)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i120"><g id="i102" transform="matrix(1,0,0,1,575.369,495.842)"><path fill="#42e8e0" d="M6.919,4.906C6.919,4.906,-7.198,-3.245,-7.198,-3.245C-7.198,-3.245,-6.92,-4.906,-6.92,-4.906C-6.92,-4.906,7.198,3.245,7.198,3.245C7.198,3.245,6.919,4.906,6.919,4.906Z" /></g><g id="i103" transform="matrix(1,0,0,1,591.37,505.08)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i104" transform="matrix(1,0,0,1,585.939,501.944)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.657,1.867,1.657,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,598.195,509.021)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.133,-3.538,-1.133C-3.538,-1.133,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.792,3.26,2.792Z" /></g><g id="i106" transform="matrix(1,0,0,1,604.966,512.929)"><path fill="#42e8e0" d="M1.482,1.766C1.482,1.766,-1.76,-0.105,-1.76,-0.105C-1.76,-0.105,-1.482,-1.766,-1.482,-1.766C-1.482,-1.766,1.759,0.105,1.759,0.105C1.759,0.105,1.482,1.766,1.482,1.766Z" /></g><g id="i107" transform="matrix(1,0,0,1,612.259,517.14)"><path fill="#42e8e0" d="M3.8,3.104C3.8,3.104,-4.078,-1.443,-4.078,-1.443C-4.078,-1.443,-3.8,-3.104,-3.8,-3.104C-3.8,-3.104,4.078,1.444,4.078,1.444C4.078,1.444,3.8,3.104,3.8,3.104Z" /></g><g id="i108" transform="matrix(1,0,0,1,621.869,522.689)"><path fill="#42e8e0" d="M3.801,3.104C3.801,3.104,-4.078,-1.443,-4.078,-1.443C-4.078,-1.443,-3.799,-3.104,-3.799,-3.104C-3.799,-3.104,4.078,1.444,4.078,1.444C4.078,1.444,3.801,3.104,3.801,3.104Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i121"><g id="i107" transform="matrix(1,0,0,1,569.187,496.544)"><path fill="#42e8e0" d="M1.392,1.714C1.392,1.714,-1.67,-0.054,-1.67,-0.054C-1.67,-0.054,-1.39,-1.714,-1.39,-1.714C-1.39,-1.714,1.67,0.053,1.67,0.053C1.67,0.053,1.392,1.714,1.392,1.714Z" /></g><g id="i108" transform="matrix(1,0,0,1,574.049,499.351)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.207,-1.935,-0.207C-1.935,-0.207,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.206,1.935,0.206C1.935,0.206,1.658,1.867,1.658,1.867Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i122"><g id="i102" transform="matrix(1,0,0,1,570.884,501.795)"><path fill="#42e8e0" d="M3.742,3.071C3.742,3.071,-4.019,-1.41,-4.019,-1.41C-4.019,-1.41,-3.74,-3.071,-3.74,-3.071C-3.74,-3.071,4.02,1.41,4.02,1.41C4.02,1.41,3.742,3.071,3.742,3.071Z" /></g><g id="i103" transform="matrix(1,0,0,1,578.164,505.998)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i104" transform="matrix(1,0,0,1,583.386,509.012)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.657,1.867,1.657,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,590.211,512.953)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.133,-3.538,-1.133C-3.538,-1.133,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.792,3.26,2.792Z" /></g><g id="i106" transform="matrix(1,0,0,1,596.417,516.536)"><path fill="#42e8e0" d="M1.071,1.529C1.071,1.529,-1.349,0.132,-1.349,0.132C-1.349,0.132,-1.071,-1.529,-1.071,-1.529C-1.071,-1.529,1.349,-0.132,1.349,-0.132C1.349,-0.132,1.071,1.529,1.071,1.529Z" /></g><g id="i107" transform="matrix(1,0,0,1,602.346,519.959)"><path fill="#42e8e0" d="M2.837,2.549C2.837,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.837,-2.549,-2.837,-2.549C-2.837,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.837,2.549,2.837,2.549Z" /></g><g id="i108" transform="matrix(1,0,0,1,603.963,520.892)"><path fill="#42e8e0" d="M2.837,2.549C2.837,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.837,-2.549,-2.837,-2.549C-2.837,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.837,2.549,2.837,2.549Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i123"><g id="i103" transform="matrix(1,0,0,1,592.187,518.364)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.657,1.867,1.657,1.867Z" /></g><g id="i104" transform="matrix(1,0,0,1,597.409,521.38)"><path fill="#42e8e0" d="M1.656,1.867C1.656,1.867,-1.936,-0.206,-1.936,-0.206C-1.936,-0.206,-1.657,-1.867,-1.657,-1.867C-1.657,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.656,1.867,1.656,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,604.233,525.32)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.131,-3.538,-1.131C-3.538,-1.131,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.133,3.538,1.133C3.538,1.133,3.26,2.792,3.26,2.792Z" /></g><g id="i106" transform="matrix(1,0,0,1,567.972,504.384)"><path fill="#42e8e0" d="M1.482,1.766C1.482,1.766,-1.759,-0.105,-1.759,-0.105C-1.759,-0.105,-1.481,-1.766,-1.481,-1.766C-1.481,-1.766,1.76,0.105,1.76,0.105C1.76,0.105,1.482,1.766,1.482,1.766Z" /></g><g id="i107" transform="matrix(1,0,0,1,575.264,508.595)"><path fill="#42e8e0" d="M3.8,3.104C3.8,3.104,-4.078,-1.443,-4.078,-1.443C-4.078,-1.443,-3.8,-3.104,-3.8,-3.104C-3.8,-3.104,4.078,1.444,4.078,1.444C4.078,1.444,3.8,3.104,3.8,3.104Z" /></g><g id="i108" transform="matrix(1,0,0,1,584.876,514.144)"><path fill="#42e8e0" d="M3.8,3.104C3.8,3.104,-4.078,-1.443,-4.078,-1.443C-4.078,-1.443,-3.8,-3.104,-3.8,-3.104C-3.8,-3.104,4.078,1.444,4.078,1.444C4.078,1.444,3.8,3.104,3.8,3.104Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i124"><g id="i104" transform="matrix(1,0,0,1,586.433,519.314)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,593.258,523.254)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.131,-3.538,-1.131C-3.538,-1.131,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.792,3.26,2.792Z" /></g><g id="i106" transform="matrix(1,0,0,1,567.494,508.38)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.207,-1.935,-0.207C-1.935,-0.207,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.206,1.935,0.206C1.935,0.206,1.657,1.867,1.657,1.867Z" /></g><g id="i107" transform="matrix(1,0,0,1,572.716,511.395)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i108" transform="matrix(1,0,0,1,579.541,515.335)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.131,-3.538,-1.131C-3.538,-1.131,-3.259,-2.792,-3.259,-2.792C-3.259,-2.792,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.792,3.26,2.792Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i125"><g id="i105" transform="matrix(1,0,0,1,569.054,513.551)"><path fill="#42e8e0" d="M3.8,3.104C3.8,3.104,-4.078,-1.443,-4.078,-1.443C-4.078,-1.443,-3.8,-3.104,-3.8,-3.104C-3.8,-3.104,4.078,1.444,4.078,1.444C4.078,1.444,3.8,3.104,3.8,3.104Z" /></g><g id="i106" transform="matrix(1,0,0,1,575.936,517.525)"><path fill="#42e8e0" d="M1.071,1.529C1.071,1.529,-1.349,0.132,-1.349,0.132C-1.349,0.132,-1.07,-1.529,-1.07,-1.529C-1.07,-1.529,1.349,-0.132,1.349,-0.132C1.349,-0.132,1.071,1.529,1.071,1.529Z" /></g><g id="i107" transform="matrix(1,0,0,1,580.098,519.927)"><path fill="#42e8e0" d="M1.071,1.529C1.071,1.529,-1.349,0.132,-1.349,0.132C-1.349,0.132,-1.071,-1.529,-1.071,-1.529C-1.071,-1.529,1.349,-0.132,1.349,-0.132C1.349,-0.132,1.071,1.529,1.071,1.529Z" /></g><g id="i108" transform="matrix(1,0,0,1,586.026,523.35)"><path fill="#42e8e0" d="M2.837,2.548C2.837,2.548,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.837,-2.549,-2.837,-2.549C-2.837,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.837,2.548,2.837,2.548Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i126"><g id="i107" transform="matrix(1,0,0,1,566.188,516.168)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i108" transform="matrix(1,0,0,1,573.013,520.108)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.131,-3.538,-1.131C-3.538,-1.131,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.792,3.26,2.792Z" /></g></g><g transform="matrix(1,0,0,1,1,-243)" id="i127"><g id="i106" transform="matrix(1,0,0,1,558.775,516.159)"><path fill="#42e8e0" d="M1.071,1.529C1.071,1.529,-1.348,0.132,-1.348,0.132C-1.348,0.132,-1.07,-1.529,-1.07,-1.529C-1.07,-1.529,1.349,-0.132,1.349,-0.132C1.349,-0.132,1.071,1.529,1.071,1.529Z" /></g><g id="i107" transform="matrix(1,0,0,1,564.703,519.581)"><path fill="#42e8e0" d="M2.838,2.549C2.838,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.838,-2.549,-2.838,-2.549C-2.838,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.838,2.549,2.838,2.549Z" /></g><g id="i108" transform="matrix(1,0,0,1,572.565,524.12)"><path fill="#42e8e0" d="M2.836,2.549C2.836,2.549,-3.116,-0.888,-3.116,-0.888C-3.116,-0.888,-2.838,-2.548,-2.838,-2.548C-2.838,-2.548,3.115,0.888,3.115,0.888C3.115,0.888,2.836,2.549,2.836,2.549Z" /></g></g><g opacity="0" id="i128"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.044543; 0.055679; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(541,297)"><g transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 1.2 1.2; 1 1; 1 1" keyTimes="0; 0.044543; 0.055679; 0.066815; 1" keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1" fill="freeze" /><g transform="translate(-540,-540)"><g id="i105" transform="matrix(1,0,0,1,563.131,528.441)"><path fill="#42e8e0" d="M6.92,4.906C6.92,4.906,-7.197,-3.245,-7.197,-3.245C-7.197,-3.245,-6.919,-4.906,-6.919,-4.906C-6.919,-4.906,7.198,3.245,7.198,3.245C7.198,3.245,6.92,4.906,6.92,4.906Z" /></g><g id="i106" transform="matrix(1,0,0,1,573.822,534.614)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.657,1.867,1.657,1.867Z" /></g><g id="i107" transform="matrix(1,0,0,1,579.443,537.859)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i108" transform="matrix(1,0,0,1,586.267,541.799)"><path fill="#42e8e0" d="M3.26,2.793C3.26,2.793,-3.538,-1.132,-3.538,-1.132C-3.538,-1.132,-3.26,-2.793,-3.26,-2.793C-3.26,-2.793,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.793,3.26,2.793Z" /></g></g></g></g></g><g opacity="0" id="i129"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.123608; 0.134744; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(541,297)"><g transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 1.2 1.2; 1 1; 1 1" keyTimes="0; 0.123608; 0.134744; 0.14588; 1" keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1" fill="freeze" /><g transform="translate(-540,-540)"><g id="i104" transform="matrix(1,0,0,1,583.356,544.389)"><path fill="#42e8e0" d="M1.656,1.867C1.656,1.867,-1.936,-0.207,-1.936,-0.207C-1.936,-0.207,-1.657,-1.867,-1.657,-1.867C-1.657,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.656,1.867,1.656,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,590.18,548.329)"><path fill="#42e8e0" d="M3.26,2.793C3.26,2.793,-3.538,-1.132,-3.538,-1.132C-3.538,-1.132,-3.26,-2.793,-3.26,-2.793C-3.26,-2.793,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.793,3.26,2.793Z" /></g><g id="i106" transform="matrix(1,0,0,1,562.984,532.626)"><path fill="#42e8e0" d="M1.07,1.529C1.07,1.529,-1.349,0.132,-1.349,0.132C-1.349,0.132,-1.071,-1.529,-1.071,-1.529C-1.071,-1.529,1.349,-0.132,1.349,-0.132C1.349,-0.132,1.07,1.529,1.07,1.529Z" /></g><g id="i107" transform="matrix(1,0,0,1,568.911,536.049)"><path fill="#42e8e0" d="M2.838,2.549C2.838,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.836,-2.549,-2.836,-2.549C-2.836,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.838,2.549,2.838,2.549Z" /></g><g id="i108" transform="matrix(1,0,0,1,576.773,540.588)"><path fill="#42e8e0" d="M2.837,2.549C2.837,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.837,-2.549,-2.837,-2.549C-2.837,-2.549,3.116,0.888,3.116,0.888C3.116,0.888,2.837,2.549,2.837,2.549Z" /></g></g></g></g></g><g opacity="0" id="i130"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.213808; 0.224944; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(541,297)"><g transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 1.2 1.2; 1 1; 1 1" keyTimes="0; 0.213808; 0.224944; 0.23608; 1" keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1" fill="freeze" /><g transform="translate(-540,-540)"><g id="i103" transform="matrix(1,0,0,1,571.369,541.739)"><path fill="#42e8e0" d="M3.742,3.07C3.742,3.07,-4.02,-1.409,-4.02,-1.409C-4.02,-1.409,-3.741,-3.07,-3.741,-3.07C-3.741,-3.07,4.019,1.411,4.019,1.411C4.019,1.411,3.742,3.07,3.742,3.07Z" /></g><g id="i104" transform="matrix(1,0,0,1,578.648,545.942)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,583.87,548.957)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.207,-1.935,-0.207C-1.935,-0.207,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.206,1.935,0.206C1.935,0.206,1.658,1.867,1.658,1.867Z" /></g><g id="i106" transform="matrix(1,0,0,1,590.695,552.897)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.133,-3.538,-1.133C-3.538,-1.133,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.133,3.538,1.133C3.538,1.133,3.26,2.792,3.26,2.792Z" /></g><g id="i107" transform="matrix(1,0,0,1,597.688,556.935)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i108" transform="matrix(1,0,0,1,604.513,560.875)"><path fill="#42e8e0" d="M3.26,2.793C3.26,2.793,-3.537,-1.132,-3.537,-1.132C-3.537,-1.132,-3.259,-2.793,-3.259,-2.793C-3.259,-2.793,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.793,3.26,2.793Z" /></g></g></g></g></g><g opacity="0" id="i131"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.427617; 0.438753; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(541,297)"><g transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 1.2 1.2; 1 1; 1 1" keyTimes="0; 0.427617; 0.438753; 0.449889; 1" keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1" fill="freeze" /><g transform="translate(-540,-540)"><g id="i104" transform="matrix(1,0,0,1,580.263,555.417)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.207,-1.935,-0.207C-1.935,-0.207,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.206,1.935,0.206C1.935,0.206,1.658,1.867,1.658,1.867Z" /></g><g id="i105" transform="matrix(1,0,0,1,587.089,559.357)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.133,-3.538,-1.133C-3.538,-1.133,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.133,3.538,1.133C3.538,1.133,3.26,2.792,3.26,2.792Z" /></g><g id="i106" transform="matrix(1,0,0,1,561.501,544.584)"><path fill="#42e8e0" d="M1.656,1.867C1.656,1.867,-1.936,-0.207,-1.936,-0.207C-1.936,-0.207,-1.657,-1.867,-1.657,-1.867C-1.657,-1.867,1.935,0.206,1.935,0.206C1.935,0.206,1.656,1.867,1.656,1.867Z" /></g><g id="i107" transform="matrix(1,0,0,1,566.722,547.599)"><path fill="#42e8e0" d="M1.658,1.867C1.658,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.207,1.935,0.207C1.935,0.207,1.658,1.867,1.658,1.867Z" /></g><g id="i108" transform="matrix(1,0,0,1,573.547,551.539)"><path fill="#42e8e0" d="M3.26,2.793C3.26,2.793,-3.537,-1.132,-3.537,-1.132C-3.537,-1.132,-3.259,-2.793,-3.259,-2.793C-3.259,-2.793,3.538,1.132,3.538,1.132C3.538,1.132,3.26,2.793,3.26,2.793Z" /></g></g></g></g></g><g opacity="0" id="i132"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.328508; 0.339644; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(541,297)"><g transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 1.2 1.2; 1 1; 1 1" keyTimes="0; 0.328508; 0.339644; 0.35078; 1" keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1" fill="freeze" /><g transform="translate(-540,-540)"><g id="i97" transform="matrix(1,0,0,1,568.456,544.329)"><path fill="#42e8e0" d="M1.482,1.766C1.482,1.766,-1.759,-0.105,-1.759,-0.105C-1.759,-0.105,-1.481,-1.766,-1.481,-1.766C-1.481,-1.766,1.76,0.105,1.76,0.105C1.76,0.105,1.482,1.766,1.482,1.766Z" /></g><g id="i98" transform="matrix(1,0,0,1,575.749,548.539)"><path fill="#42e8e0" d="M3.8,3.104C3.8,3.104,-4.078,-1.444,-4.078,-1.444C-4.078,-1.444,-3.8,-3.104,-3.8,-3.104C-3.8,-3.104,4.078,1.445,4.078,1.445C4.078,1.445,3.8,3.104,3.8,3.104Z" /></g><g id="i99" transform="matrix(1,0,0,1,585.36,554.088)"><path fill="#42e8e0" d="M3.8,3.104C3.8,3.104,-4.078,-1.443,-4.078,-1.443C-4.078,-1.443,-3.8,-3.104,-3.8,-3.104C-3.8,-3.104,4.078,1.445,4.078,1.445C4.078,1.445,3.8,3.104,3.8,3.104Z" /></g><g id="i100" transform="matrix(1,0,0,1,608.246,567.301)"><path fill="#42e8e0" d="M1.657,1.867C1.657,1.867,-1.935,-0.206,-1.935,-0.206C-1.935,-0.206,-1.656,-1.867,-1.656,-1.867C-1.656,-1.867,1.935,0.206,1.935,0.206C1.935,0.206,1.657,1.867,1.657,1.867Z" /></g><g id="i101" transform="matrix(1,0,0,1,615.071,571.242)"><path fill="#42e8e0" d="M3.26,2.792C3.26,2.792,-3.538,-1.132,-3.538,-1.132C-3.538,-1.132,-3.26,-2.792,-3.26,-2.792C-3.26,-2.792,3.538,1.133,3.538,1.133C3.538,1.133,3.26,2.792,3.26,2.792Z" /></g><g id="i102" transform="matrix(1,0,0,1,593.802,558.962)"><path fill="#42e8e0" d="M2.837,2.549C2.837,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.837,-2.549,-2.837,-2.549C-2.837,-2.549,3.116,0.888,3.116,0.888C3.116,0.888,2.837,2.549,2.837,2.549Z" /></g><g id="i103" transform="matrix(1,0,0,1,601.663,563.501)"><path fill="#42e8e0" d="M2.837,2.549C2.837,2.549,-3.115,-0.889,-3.115,-0.889C-3.115,-0.889,-2.837,-2.549,-2.837,-2.549C-2.837,-2.549,3.116,0.888,3.116,0.888C3.116,0.888,2.837,2.549,2.837,2.549Z" /></g></g></g></g></g><g opacity="0" id="i133"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.512249; 0.523385; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" /><g transform="translate(541,297)"><g transform="scale(1,1)"><animateTransform repeatCount="indefinite" type="scale" attributeName="transform" dur="14.967s" begin="0s" calcMode="spline" values="1 1; 1 1; 1.2 1.2; 1 1; 1 1" keyTimes="0; 0.512249; 0.523385; 0.534521; 1" keySplines="0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1" fill="freeze" /><g transform="translate(-540,-540)"><g id="i105" transform="matrix(1,0,0,1,563.588,550.06)"><path fill="#42e8e0" d="M1.071,1.529C1.071,1.529,-1.349,0.133,-1.349,0.133C-1.349,0.133,-1.071,-1.529,-1.071,-1.529C-1.071,-1.529,1.349,-0.131,1.349,-0.131C1.349,-0.131,1.071,1.529,1.071,1.529Z" /></g><g id="i106" transform="matrix(1,0,0,1,567.75,552.463)"><path fill="#42e8e0" d="M1.07,1.529C1.07,1.529,-1.349,0.133,-1.349,0.133C-1.349,0.133,-1.071,-1.529,-1.071,-1.529C-1.071,-1.529,1.349,-0.131,1.349,-0.131C1.349,-0.131,1.07,1.529,1.07,1.529Z" /></g><g id="i107" transform="matrix(1,0,0,1,573.678,555.886)"><path fill="#42e8e0" d="M2.838,2.549C2.838,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.836,-2.549,-2.836,-2.549C-2.836,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.838,2.549,2.838,2.549Z" /></g><g id="i108" transform="matrix(1,0,0,1,575.295,556.819)"><path fill="#42e8e0" d="M2.838,2.549C2.838,2.549,-3.115,-0.888,-3.115,-0.888C-3.115,-0.888,-2.836,-2.549,-2.836,-2.549C-2.836,-2.549,3.115,0.888,3.115,0.888C3.115,0.888,2.838,2.549,2.838,2.549Z" /></g></g></g></g></g></svg>';function Et(e){return e==="ceramic-pcb"?{isCyberpunk:!1,isLight:!0,bgStart:"#f3f6fa",bgEnd:"#e8eef6",surface:"#ffffff",surfaceBorder:"#c5d2e0",innerFrameStroke:"#d4dfec",gridDot:"#c9d6e4",traceDim:"#bfd0e0",primary:"#0b8a87",secondary:"#0d6e8c",tertiary:"#2563eb",highlight:"#b45309",muted:"#5c6f82",body:"#334155",heading:"#0f172a",pinFill:"#b8c8d8",pinTip:"#0b8a87",endpointColors:["#0b8a87","#0b8a87","#0b8a87","#0b8a87","#0b8a87","#0b8a87"],moduleColors:["#0b8a87","#0b8a87","#0b8a87","#0b8a87"],heatmap:["#e4ebf2","#b3e3e0","#54c2bd","#0b8a87","#065f5d"],heatmapBorderActive:"#79cfcb",heatmapBorderIdle:"#d1dce8"}:(e||"cyberpunk")==="cyberpunk"?{isCyberpunk:!0,isLight:!1,bgStart:"#080614",bgEnd:"#0b081b",surface:"#0e0a22",surfaceBorder:"#352263",innerFrameStroke:"#281d4a",gridDot:"#261d47",traceDim:"#2b1e54",primary:"#42e8e0",secondary:"#ff2e97",tertiary:"#a855f7",highlight:"#facc15",muted:"#9b8ec4",body:"#d8d2f2",heading:"#f8fafc",pinFill:"#2c1c54",pinTip:"#ff2e97",endpointColors:["#42e8e0","#ff2e97","#facc15","#a855f7","#38bdf8","#4ade80"],moduleColors:["#42e8e0","#ff2e97","#facc15","#a855f7"],heatmap:["#120e24","#39195c","#8b2fc9","#ff2e97","#42e8e0"],heatmapBorderActive:"#4d267a",heatmapBorderIdle:"#1a1433"}:{isCyberpunk:!1,isLight:!1,bgStart:"#070b12",bgEnd:"#090e17",surface:"#0d1522",surfaceBorder:"#1b3a49",innerFrameStroke:"#152e3c",gridDot:"#18303e",traceDim:"#173847",primary:"#42e8e0",secondary:"#42e8e0",tertiary:"#2aa8b0",highlight:"#42e8e0",muted:"#6f8b9c",body:"#b7cbd7",heading:"#f4f5f9",pinFill:"#1e4250",pinTip:"#42e8e0",endpointColors:["#42e8e0","#42e8e0","#42e8e0","#42e8e0","#42e8e0","#42e8e0"],moduleColors:["#42e8e0","#42e8e0","#42e8e0","#42e8e0"],heatmap:["#101b28","#143c4a","#1e7782","#42e8e0","#a8fff9"],heatmapBorderActive:"#1b4754",heatmapBorderIdle:"#132130"}}function _a(e,t,i=!1){let r=ki.trim();return r=r.replace(/^<svg\b[^>]*>/i,`<svg x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" viewBox="0 0 1303 816" preserveAspectRatio="xMidYMid meet" fill="none">`),r=r.replace('<mask id="i5"><rect fill="white" height="100%" width="100%" />','<mask id="i5"><rect fill="black" height="100%" width="100%" />'),r=r.replace(/(<g clip-path="url\(#i2\)" transform="matrix\(1,0,0,1,0,0\)" id="i111">)(<g id="i107" transform="matrix\(1,0,0,1,365\.072,544\.438\)"><path fill="#42e8e0" d="[^"]+" \/><\/g>)/,'$1<g opacity="0"><animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; 0.261692; 0.262806; 1" keySplines="0 0 1 1; 0 0 1 1; 0 0 1 1" calcMode="spline" />$2</g>'),r=r.replace('keyTimes="0; 0.017817; 0.044543; 1"','keyTimes="0; 0.562; 0.605; 1"').replace('keyTimes="0; 0.005568; 0.006682; 1"','keyTimes="0; 0.548; 0.550; 1"').replace('keyTimes="0; 0.006682; 0.012249; 0.017817; 1"','keyTimes="0; 0.550; 0.556; 0.562; 1"').replace('keyTimes="0; 0.017817; 0.020045; 1"','keyTimes="0; 0.561; 0.563; 1"'),i&&(r=r.replace(/#28283d/gi,"#cbd5e1").replace(/#42e8e0/gi,"#0b8a87").replace(/#f4f5f9/gi,"#dde5ee").replace(/#e9ecf3/gi,"#c7d3e2")),e||(r=r.replace(/<animate(?:Transform)?\b[^>]*\/>/gi,"").replace(/<animate(?:Transform)?\b[^>]*>[\s\S]*?<\/animate(?:Transform)?>/gi,"")),r}function we(e,t,i){return[[16,16,i.primary],[e-16,16,i.secondary],[16,t-16,i.highlight],[e-16,t-16,i.primary]].map(([o,l,s])=>`
    <circle cx="${o}" cy="${l}" r="4.2" fill="${i.bgStart}" stroke="${i.surfaceBorder}" stroke-width="1.2" />
    <circle cx="${o}" cy="${l}" r="1.5" fill="${s}" opacity="0.85" />`).join("")}function ne(e,t,i,r,a){return`M ${e+a} ${t} L ${e+i-a} ${t} L ${e+i} ${t+a} L ${e+i} ${t+r-a} L ${e+i-a} ${t+r} L ${e+a} ${t+r} L ${e} ${t+r-a} L ${e} ${t+a} Z`}function Ka(e){let t=Et(e.circuitStyleId),i=860,r=540,a=e.username.trim()||"developer",o=u(e.displayName.trim()||a,24),l=[e.role.trim(),e.location.trim()].filter(Boolean).join(" \xB7 ")||(t.isCyberpunk?"Cyberpunk Developer Node":"Developer Workstation"),s={x:138,y:76,width:584,height:366},f=s.width/1303,g=_a(e.animateReels,s,t.isLight),h="M 27 3 L 216 3 L 250 29 L 610 29 L 644 3 L 833 3 L 857 27 L 857 513 L 833 537 L 644 537 L 610 511 L 250 511 L 216 537 L 27 537 L 3 513 L 3 27 Z",d="M 31 10 L 213 10 L 247 36 L 613 36 L 647 10 L 829 10 L 850 31 L 850 509 L 829 530 L 647 530 L 613 504 L 247 504 L 213 530 L 31 530 L 10 509 L 10 31 Z",$=[{padX:Math.round(s.x+225.474*f),padY:Math.round(s.y+134.686*f),chipX:20,chipY:109,side:"left",neon:t.endpointColors[0],code:"EP-01",triggerKey:.084,dur:"2.6s"},{padX:Math.round(s.x+184.549*f),padY:Math.round(s.y+450.318*f),chipX:20,chipY:248,side:"left",neon:t.endpointColors[1],code:"EP-02",triggerKey:.362,dur:"3.1s"},{padX:Math.round(s.x+231.318*f),padY:Math.round(s.y+640.372*f),chipX:20,chipY:342,side:"left",neon:t.endpointColors[2],code:"EP-03",triggerKey:.251,dur:"2.8s"},{padX:Math.round(s.x+935.787*f),padY:Math.round(s.y+217.766*f),chipX:676,chipY:147,side:"right",neon:t.endpointColors[3],code:"EP-04",triggerKey:.462,dur:"3.3s"},{padX:Math.round(s.x+1152.886*f),padY:Math.round(s.y+541.553*f),chipX:676,chipY:286,side:"right",neon:t.endpointColors[4],code:"EP-05",triggerKey:.145,dur:"2.4s"},{padX:Math.round(s.x+605.286*f),padY:Math.round(s.y+718.289*f),chipX:676,chipY:382,side:"right",neon:t.endpointColors[5],code:"EP-06",triggerKey:.55,dur:"3.0s"}],x=164,p=54,y=e.tracks.slice(0,6),m=y.map((L,I)=>{let T=$[I];if(!T)return"";let B=T.side==="left"?T.chipX+x:T.chipX,N=T.chipY+Math.round(p/2),D=Math.max(10,Math.abs(N-T.padY)),W=T.side==="left"?Math.max(B+6,T.padX-D):Math.min(B-6,T.padX+D),Z=`M ${B} ${N} L ${W} ${N} L ${T.padX} ${T.padY}`,q=`cb-ep-path-${I}`,lt=`${(I*.42).toFixed(2)}s`,st=Math.max(.01,T.triggerKey-.018).toFixed(4),V=T.triggerKey.toFixed(4),ot=T.side==="left"?`0,8 8,0 ${x},0 ${x},${p-8} ${x-8},${p} 0,${p}`:`0,0 ${x-8},0 ${x},8 ${x},${p} 8,${p} 0,${p-8}`,Jt=T.side==="left"?0:x-3.5,fr=L.languageColor||T.neon,dr=t.isCyberpunk?T.neon:t.isLight?t.surfaceBorder:"#1d4454",hr=t.isCyberpunk?"#facc15":t.isLight?t.highlight:"#42e8e0";return`
      <!-- Project Endpoint ${T.code}: ${c(L.name)} -->
      <g>
        <path id="${q}" d="${Z}" fill="none" stroke="${T.neon}" stroke-width="1.5" stroke-opacity="${e.animateReels?"0.24":"0.82"}" stroke-linecap="round" stroke-linejoin="round" />

        ${e.animateReels?`<g opacity="0">
          <animate repeatCount="indefinite" attributeName="opacity" dur="14.967s" begin="0s" fill="freeze" values="0; 0; 1; 1" keyTimes="0; ${st}; ${V}; 1" />
          <path d="${Z}" fill="none" stroke="${T.neon}" stroke-width="1.8" stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round" />
          <path d="${Z}" fill="none" stroke="${t.isLight?t.bgStart:"#ffffff"}" stroke-width="0.65" stroke-opacity="0.45" stroke-dasharray="3 4" />
          <circle r="2.8" fill="${T.neon}">
            <animateMotion dur="${T.dur}" begin="${lt}" repeatCount="indefinite">
              <mpath href="#${q}" xlink:href="#${q}" />
            </animateMotion>
          </circle>
        </g>`:`<path d="${Z}" fill="none" stroke="${t.isLight?t.bgStart:"#ffffff"}" stroke-width="0.6" stroke-opacity="0.35" stroke-dasharray="3 4" />`}

        <!-- Pulsing target reticle directly over exact circuit solder-pad endpoint -->
        <circle class="cb-ring" style="animation-delay: ${lt}" cx="${T.padX}" cy="${T.padY}" r="7.5" fill="none" stroke="${T.neon}" stroke-width="1.2" opacity="0.7" />
        <circle cx="${T.padX}" cy="${T.padY}" r="3.4" fill="${t.bgStart}" stroke="${T.neon}" stroke-width="1.6" />
        <circle cx="${T.padX}" cy="${T.padY}" r="1.5" fill="${t.isLight?T.neon:"#ffffff"}" />

        <!-- Connector solder pin on chip edge -->
        <circle cx="${B}" cy="${N}" r="2.8" fill="${T.neon}" />

        <!-- Symmetrical chamfered project chip -->
        <g transform="translate(${T.chipX}, ${T.chipY})">
          <polygon points="${ot}" fill="${t.surface}" stroke="${dr}" stroke-width="1.35" />
          <rect x="${Jt}" y="9" width="3.5" height="${p-18}" rx="1.2" fill="${T.neon}" />
          <line x1="12" y1="1.5" x2="${x-14}" y2="1.5" stroke="#ffffff" stroke-opacity="0.18" stroke-width="0.8" />

          <text x="11" y="15.5" font-family="${n}" font-size="8.2" font-weight="700" letter-spacing="1.2" fill="${T.neon}">${T.code}</text>
          <text x="${x-10}" y="15.5" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" fill="${hr}">\u2605 ${c(H(L.stars))}</text>

          <text x="11" y="32.5" font-family="${C}" font-size="12" font-weight="800" fill="${t.heading}">${c(u(L.name,18))}</text>

          <circle cx="14.5" cy="44" r="3" fill="${c(fr)}" />
          <text x="22" y="47" font-family="${n}" font-size="8.8" font-weight="600" fill="${t.body}">${c(u(L.language||"Code",14))}</text>
          <text x="${x-10}" y="47" text-anchor="end" font-family="${n}" font-size="7.5" letter-spacing="0.9" fill="${T.neon}" opacity="0.85">LINK</text>
        </g>
      </g>`}).join(""),b=e.animateReels?`<style>
    @keyframes cbStatusPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    @keyframes cbRingPulse {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.95; }
    }
    .cb-led { animation: cbStatusPulse 2.1s ease-in-out infinite; }
    .cb-ring { animation: cbRingPulse 2.6s ease-in-out infinite; }
  </style>`:"",w=t.isCyberpunk?"url(#cb-hero-border)":t.isLight?t.surfaceBorder:"#1f4959",S=t.isCyberpunk?"url(#cb-accent-grad)":t.isLight?t.surfaceBorder:"#1e4a58",v=t.isCyberpunk?"#42e8e0":t.primary,k=t.isCyberpunk?"#ff2e97":t.primary,M=t.isCyberpunk?"#facc15":t.primary,A=t.isCyberpunk?"#42e8e0":t.primary;return`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(o)} Cyber Circuit Card">
  <defs>
    <linearGradient id="cb-hero-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-hero-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="35%" stop-color="#a855f7" />
      <stop offset="70%" stop-color="#ff2e97" />
      <stop offset="100%" stop-color="#42e8e0" />
    </linearGradient>
    <linearGradient id="cb-accent-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ff2e97" />
      <stop offset="100%" stop-color="#42e8e0" />
    </linearGradient>
    <pattern id="cb-hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="0.85" fill="${t.gridDot}" />
    </pattern>
    <clipPath id="cb-hero-clip">
      <path d="${h}" />
    </clipPath>
  </defs>
  ${b}

  <g clip-path="url(#cb-hero-clip)">
    <!-- Crisp haze-free dark chassis backdrop -->
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#cb-hero-bg)" />
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#cb-hero-grid)" />

    <!-- Symmetrical inner bevel mirroring the notched visor silhouette -->
    <path d="${d}" fill="none" stroke="${t.innerFrameStroke}" stroke-width="1.15" />

    <!-- Symmetrical top & bottom center notch highlight bars -->
    <line x1="274" y1="36" x2="586" y2="36" stroke="${t.isCyberpunk?"url(#cb-accent-grad)":t.primary}" stroke-width="2" opacity="0.85" />
    <line x1="274" y1="504" x2="586" y2="504" stroke="${t.isCyberpunk?"url(#cb-accent-grad)":t.primary}" stroke-width="2" opacity="0.85" />

    <!-- Symmetrical top & bottom diagonal ticks flanking center notch -->
    <g transform="translate(274, 46)" opacity="0.9">
      <polygon points="0,9 5,0 9,0 4,9" fill="${t.primary}" />
      <polygon points="9,9 14,0 18,0 13,9" fill="${t.secondary}" />
      <polygon points="18,9 23,0 27,0 22,9" fill="${t.highlight}" />
    </g>
    <g transform="translate(559, 46)" opacity="0.9">
      <polygon points="0,9 5,0 9,0 4,9" fill="${t.highlight}" />
      <polygon points="9,9 14,0 18,0 13,9" fill="${t.secondary}" />
      <polygon points="18,9 23,0 27,0 22,9" fill="${t.primary}" />
    </g>

    <!-- User's exact animated isometric circuit board & laptop SVG -->
    ${g}

    <!-- Dynamic Project Nodes Wired Directly to All 6 Highlighted Circuit Endpoints -->
    ${m}

    <!-- Top-Left Shoulder Header -->
    <g transform="translate(28, 22)">
      <circle class="cb-led" cx="6" cy="8" r="3.6" fill="${t.secondary}" />
      <circle cx="6" cy="8" r="1.4" fill="#ffffff" />
      <text x="18" y="11" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.primary}">${t.isCyberpunk?"CYBERPUNK // PCB":t.isLight?"CERAMIC // PCB":"OBSIDIAN // PCB"}</text>
      <text x="18" y="25" font-family="${n}" font-size="8.4" letter-spacing="0.9" fill="${t.muted}">${y.length} ENDPOINTS \xB7 LIVE</text>
    </g>

    <!-- Top Center Recessed Bridge Status -->
    <text x="${i/2}" y="54" text-anchor="middle" font-family="${n}" font-size="9" font-weight="700" letter-spacing="2.2" fill="${t.highlight}">${t.isCyberpunk?"NETRUN // ACTIVE":t.isLight?"CERAMIC // LOCKED":"SIGNAL // LOCKED"}</text>

    <!-- Top-Right Shoulder Chamfered Handle Badge -->
    <g transform="translate(656, 18)">
      <polygon points="0,7 7,0 174,0 174,23 167,30 0,30" fill="${t.surface}" stroke="${S}" stroke-width="1.3" />
      <circle class="cb-led" cx="15" cy="15" r="3" fill="${t.primary}" />
      <text x="27" y="19" font-family="${n}" font-size="11" font-weight="700" fill="${t.heading}">@${c(u(a,17))}</text>
    </g>

    <!-- Bottom-Left Shoulder Identity -->
    <g transform="translate(28, 466)">
      <text x="0" y="18" font-family="${C}" font-size="20" font-weight="900" letter-spacing="-0.4" fill="${t.heading}">${c(o)}</text>
      <text x="0" y="34" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="0.5" fill="${t.muted}">${c(u(l,30))}</text>
    </g>

    <!-- Bottom-Right Symmetrical Telemetry Deck (cleanly clear of bottom notch y=504) -->
    <g transform="translate(596, 462)">
      <polygon points="8,0 234,0 234,32 226,40 0,40 0,8" fill="${t.surface}" stroke="${S}" stroke-width="1.25" />
      <text x="14" y="15" font-family="${n}" font-size="7.8" font-weight="700" letter-spacing="1.1" fill="${t.muted}">NODES</text>
      <text x="14" y="31" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.primary}">${c(H(e.repoCount))}</text>

      <line x1="80" y1="8" x2="80" y2="32" stroke="${t.traceDim}" stroke-width="1.1" />
      <text x="92" y="15" font-family="${n}" font-size="7.8" font-weight="700" letter-spacing="1.1" fill="${t.isCyberpunk?"#f472b6":t.muted}">STARS</text>
      <text x="92" y="31" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.highlight}">${c(H(e.totalStars))}</text>

      <line x1="158" y1="8" x2="158" y2="32" stroke="${t.traceDim}" stroke-width="1.1" />
      <text x="170" y="15" font-family="${n}" font-size="7.8" font-weight="700" letter-spacing="1.1" fill="${t.muted}">CYCLES</text>
      <text x="170" y="31" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.heading}">${c(H(e.totalContributions))}</text>
    </g>

    <!-- Symmetrical 4-Corner Tactical Brackets following outer chamfer -->
    <path d="M 7 47 L 7 29 L 29 7 L 47 7" fill="none" stroke="${v}" stroke-width="2.6" stroke-linecap="square" />
    <path d="M ${i-47} 7 L ${i-29} 7 L ${i-7} 29 L ${i-7} 47" fill="none" stroke="${k}" stroke-width="2.6" stroke-linecap="square" />
    <path d="M 7 ${r-47} L 7 ${r-29} L 29 ${r-7} L 47 ${r-7}" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="square" />
    <path d="M ${i-47} ${r-7} L ${i-29} ${r-7} L ${i-7} ${r-29} L ${i-7} ${r-47}" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="square" />
  </g>

  <path d="${h}" fill="none" stroke="${w}" stroke-width="1.8" />
</svg>`}function qa(e){let t=Et(e.circuitStyleId),i=860,r=196,a=e.username.trim()||"developer",o=u(e.displayName.trim()||a,34),l=R(e.bio||"Building resilient software systems and open-source tools.",64,2),s=o.split(/\s+/).slice(0,2).map(b=>b[0]?.toUpperCase()||"").join("")||"CC",f=[44,68,92,116,140,164].map((b,w)=>`<rect x="2" y="${b}" width="10" height="6" rx="1.5" fill="${t.pinFill}" /><rect x="2" y="${b+1.5}" width="5" height="3" rx="1" fill="${t.isCyberpunk&&w%2===0?t.primary:t.pinTip}" opacity="0.85" />`).join(""),g=[44,68,92,116,140,164].map((b,w)=>`<rect x="${i-12}" y="${b}" width="10" height="6" rx="1.5" fill="${t.pinFill}" /><rect x="${i-7}" y="${b+1.5}" width="5" height="3" rx="1" fill="${t.isCyberpunk&&w%2===1?t.primary:t.pinTip}" opacity="0.85" />`).join(""),h=716,d=28,$=104,x=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="${h+6}" y="${d+6}" width="${$-12}" height="${$-12}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cb-core-avatar)" />`:`<rect x="${h+6}" y="${d+6}" width="${$-12}" height="${$-12}" rx="8" fill="${t.surface}" />
       <path d="M ${h+18} ${d+34} L ${h+34} ${d+34} M ${h+70} ${d+70} L ${h+86} ${d+70}" stroke="${t.primary}" stroke-width="1.4" opacity="0.55" />
       <text x="${h+$/2}" y="${d+$/2+10}" text-anchor="middle" font-family="${n}" font-size="28" font-weight="800" fill="${t.primary}">${c(s)}</text>`,y=[{label:"REPOSITORIES",value:H(e.repoCount),accent:t.isCyberpunk?t.primary:t.heading,dot:t.primary},{label:"TOTAL STARS",value:H(e.totalStars),accent:t.highlight,dot:t.secondary},{label:"CONTRIBUTIONS",value:H(e.totalContributions),accent:t.heading,dot:t.tertiary},{label:"FOLLOWERS",value:H(e.followers),accent:t.heading,dot:t.primary}].map((b,w)=>{let S=34+w*164,v=`<polygon points="6,0 152,0 152,36 146,42 0,42 0,6" fill="${t.surface}" stroke="${t.surfaceBorder}" stroke-width="${t.isCyberpunk?"1.1":"1.05"}" />`;return`
      <g transform="translate(${S}, 136)">
        ${v}
        <circle cx="11" cy="14" r="2.3" fill="${b.dot}" />
        <text x="20" y="17" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">${b.label}</text>
        <text x="12" y="34" font-family="${n}" font-size="14" font-weight="800" fill="${b.accent}">${c(b.value)}</text>
      </g>`}).join(""),m=`<path d="${ne(12,2,i-24,r-4,16)}" fill="url(#cb-core-bg)" stroke="${t.isCyberpunk?"url(#cb-core-border)":t.surfaceBorder}" stroke-width="${t.isCyberpunk?"1.6":"1.4"}" />`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Processor Core \u2014 ${c(o)}">
  <defs>
    <linearGradient id="cb-core-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-core-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
    <clipPath id="cb-core-avatar">
      <rect x="${h+6}" y="${d+6}" width="${$-12}" height="${$-12}" rx="8" />
    </clipPath>
  </defs>

  ${m}
  ${f}
  ${g}

  <!-- Trace connector lines between header and silicon die -->
  <path d="M 210 34 L 680 34 L 696 50 L 716 50" fill="none" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="696" cy="50" r="2.4" fill="${t.secondary}" opacity="0.85" />
  <path d="M 692 157 L 768 157 L 768 132" fill="none" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="768" cy="157" r="2.4" fill="${t.primary}" opacity="0.85" />

  <!-- Section Tag -->
  <text x="34" y="38" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk?t.secondary:t.primary}">// PROCESSOR CORE</text>

  <!-- Identity Title & Bio -->
  ${t.isCyberpunk?`<text x="32.8" y="72" font-family="${C}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="#ff2e97" opacity="0.65">${c(o)}</text>
         <text x="35.2" y="72" font-family="${C}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="#42e8e0" opacity="0.65">${c(o)}</text>`:""}
  <text x="34" y="72" font-family="${C}" font-size="25" font-weight="800" letter-spacing="-0.4" fill="${t.heading}">${c(o)}</text>
  <text x="34" y="96" font-family="${C}" font-size="13" fill="${t.body}">${c(l[0]||"")}</text>
  ${l[1]?`<text x="34" y="115" font-family="${C}" font-size="13" fill="${t.muted}">${c(l[1])}</text>`:`<text x="34" y="115" font-family="${n}" font-size="10.5" fill="${t.muted}">${c([e.role.trim(),e.location.trim(),`@${a}`].filter(Boolean).join(" \xB7 "))}</text>`}

  <!-- Telemetry Register Strip -->
  ${y}

  <!-- Chamfered Silicon Die Avatar -->
  <rect x="${h}" y="${d}" width="${$}" height="${$}" rx="12" fill="${t.bgStart}" stroke="${t.isCyberpunk?"url(#cb-core-border)":t.primary}" stroke-width="1.5" />
  ${x}
  <rect x="${h+22}" y="${d+$+8}" width="60" height="16" rx="4" fill="${t.surface}" stroke="${t.surfaceBorder}" stroke-width="1" />
  <text x="${h+$/2}" y="${d+$+19}" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1" fill="${t.highlight}">DIE-01</text>
</svg>`}function Xa(e){let t=Et(e.circuitStyleId),i=860,r=338,a=e.tracks.slice(0,4),o=e.animateReels?`<style>
    @keyframes cbBusPulseY {
      0% { transform: translateY(0px); opacity: 0; }
      15% { opacity: 1; }
      85% { opacity: 1; }
      100% { transform: translateY(232px); opacity: 0; }
    }
    .cb-bus-pkt { animation: cbBusPulseY 3.6s linear infinite; }
  </style>`:"",l=a.map((f,g)=>{let h=g%2,d=Math.floor(g/2),$=h===0?30:444,x=d===0?64:196,p=386,y=116,m=R(f.description||"Active repository module.",46,2),b=t.moduleColors[g%4],w=f.languageColor||b,S=`MOD-0${g+1}`,v=h===0?`<line x1="${$+p}" y1="${x+y/2}" x2="430" y2="${x+y/2}" stroke="${b}" stroke-width="1.5" opacity="0.7" /><circle cx="${$+p}" cy="${x+y/2}" r="2.8" fill="${b}" />`:`<line x1="430" y1="${x+y/2}" x2="${$}" y2="${x+y/2}" stroke="${b}" stroke-width="1.5" opacity="0.7" /><circle cx="${$}" cy="${x+y/2}" r="2.8" fill="${b}" />`,k=`<polygon points="10,0 ${p},0 ${p},${y-10} ${p-10},${y} 0,${y} 0,10" fill="${t.surface}" stroke="${t.isCyberpunk?b:t.surfaceBorder}" stroke-width="1.25" stroke-opacity="${t.isCyberpunk?"0.78":"1"}" />`;return`
      ${v}
      <g transform="translate(${$}, ${x})">
        ${k}
        <rect x="16" y="0" width="56" height="2.6" rx="1.2" fill="${b}" />
        <circle cx="12" cy="14" r="1.8" fill="${t.surfaceBorder}" />
        <circle cx="${p-12}" cy="14" r="1.8" fill="${t.surfaceBorder}" />
        <circle cx="12" cy="${y-14}" r="1.8" fill="${t.surfaceBorder}" />
        <circle cx="${p-12}" cy="${y-14}" r="1.8" fill="${t.surfaceBorder}" />

        <text x="22" y="25" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${b}">${S}</text>
        <text x="${p-22}" y="25" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.highlight}">\u2605 ${c(H(f.stars))}</text>

        <text x="22" y="48" font-family="${C}" font-size="15.5" font-weight="800" fill="${t.heading}">${c(u(f.name,28))}</text>

        <text x="22" y="68" font-family="${C}" font-size="11.5" fill="${t.body}">${c(m[0]||"")}</text>
        ${m[1]?`<text x="22" y="84" font-family="${C}" font-size="11.5" fill="${t.muted}">${c(m[1])}</text>`:""}

        <circle cx="26" cy="${y-15}" r="3.6" fill="${c(w)}" />
        <text x="36" y="${y-11.5}" font-family="${n}" font-size="10" font-weight="600" fill="${t.body}">${c(u(f.language||"Code",18))}</text>
        <text x="${p-22}" y="${y-11.5}" text-anchor="end" font-family="${n}" font-size="9" letter-spacing="0.8" fill="${t.muted}">MOUNTED</text>
      </g>`}).join(""),s=`<path d="${ne(2,2,i-4,r-4,16)}" fill="url(#cb-mod-bg)" stroke="${t.isCyberpunk?"url(#cb-mod-border)":t.surfaceBorder}" stroke-width="${t.isCyberpunk?"1.6":"1.4"}" />`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Mounted Modules \u2014 Featured Repositories">
  <defs>
    <linearGradient id="cb-mod-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-mod-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
  </defs>
  ${o}

  ${s}
  ${we(i,r,t)}

  <text x="30" y="38" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk?t.secondary:t.primary}">// MOUNTED MODULES</text>
  <line x1="186" y1="34" x2="720" y2="34" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="720" cy="34" r="2.2" fill="${t.primary}" opacity="0.8" />
  <text x="830" y="38" text-anchor="end" font-family="${n}" font-size="10" letter-spacing="1" fill="${t.muted}">${a.length} ACTIVE CHIPS</text>

  <line x1="430" y1="68" x2="430" y2="306" stroke="${t.traceDim}" stroke-width="2" />
  <circle cx="430" cy="68" r="3" fill="${t.primary}" opacity="0.85" />
  <circle cx="430" cy="306" r="3" fill="${t.secondary}" opacity="0.85" />
  ${e.animateReels?`<circle class="cb-bus-pkt" cx="430" cy="70" r="3.4" fill="${t.highlight}" />`:""}

  ${l}
</svg>`}function Qa(e){let t=Et(e.circuitStyleId),i=e.genres.slice(0,6),r=860,a=30,o=Math.max(194,78+i.length*a+18),l=200,s=556,f=e.animateReels?`<style>
    @keyframes cbTraceGlow {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .cb-via-glow { animation: cbTraceGlow 2.8s ease-in-out infinite; }
  </style>`:"",g=i.map((d,$)=>{let x=78+$*a,p=Math.max(2,Math.min(100,d.percent)),y=Math.max(18,Math.round(p/100*s)),m=l+y,b=($*.35).toFixed(2),w=t.isCyberpunk?t.endpointColors[$%6]:t.primary;return`
      <g>
        <rect x="30" y="${x-9}" width="8" height="8" rx="1.5" fill="${c(d.color||w)}" />
        <text x="48" y="${x-1}" font-family="${C}" font-size="12.5" font-weight="600" fill="${t.heading}">${c(u(d.name,17))}</text>

        <line x1="${l}" y1="${x-5}" x2="${l+s}" y2="${x-5}" stroke="${t.isCyberpunk?"#1b1436":t.isLight?"#dce5ef":"#142636"}" stroke-width="6" stroke-linecap="round" />

        <line x1="${l}" y1="${x-5}" x2="${m}" y2="${x-5}" stroke="url(#cb-trace-grad)" stroke-width="6" stroke-linecap="round" />
        <line x1="${l}" y1="${x-5}" x2="${m}" y2="${x-5}" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.45" />

        <circle cx="${m}" cy="${x-5}" r="5.5" fill="${t.bgStart}" stroke="${w}" stroke-width="1.6" />
        <circle class="cb-via-glow" style="animation-delay: ${b}s" cx="${m}" cy="${x-5}" r="2.4" fill="${c(d.color||w)}" />

        <text x="826" y="${x-1}" text-anchor="end" font-family="${n}" font-size="12" font-weight="800" fill="${t.isCyberpunk?t.highlight:t.primary}">${p}%</text>
      </g>`}).join(""),h=`<path d="${ne(2,2,r-4,o-4,16)}" fill="url(#cb-bus-bg)" stroke="${t.isCyberpunk?"url(#cb-bus-border)":t.surfaceBorder}" stroke-width="${t.isCyberpunk?"1.6":"1.4"}" />`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Signal Bus \u2014 Languages">
  <defs>
    <linearGradient id="cb-bus-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-bus-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
    <linearGradient id="cb-trace-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      ${t.isCyberpunk?`<stop offset="0%" stop-color="#ff2e97" />
             <stop offset="55%" stop-color="#a855f7" />
             <stop offset="100%" stop-color="#42e8e0" />`:t.isLight?`<stop offset="0%" stop-color="#0d6e8c" />
               <stop offset="65%" stop-color="#0b8a87" />
               <stop offset="100%" stop-color="#14b8a6" />`:`<stop offset="0%" stop-color="#196b78" />
               <stop offset="65%" stop-color="#42e8e0" />
               <stop offset="100%" stop-color="#8bf9f3" />`}
    </linearGradient>
  </defs>
  ${f}

  ${h}
  ${we(r,o,t)}

  <text x="30" y="38" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk?t.secondary:t.primary}">// SIGNAL BUS \u2014 LANGUAGES</text>
  <line x1="230" y1="34" x2="720" y2="34" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="720" cy="34" r="2.2" fill="${t.primary}" opacity="0.8" />
  <text x="826" y="38" text-anchor="end" font-family="${n}" font-size="10" letter-spacing="1" fill="${t.muted}">${i.length} CHANNELS</text>

  ${g}
</svg>`}function Ja(e){let t=Et(e.circuitStyleId),i=860,r=248,a=e.weeklyBars.length>=26?e.weeklyBars.slice(-26):e.weeklyBars,o=Array.from({length:26},(y,m)=>a[m]??0),l=Math.max(1,...o),s=e.animateReels?`<style>
    @keyframes cbPeakCell {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .cb-peak { animation: cbPeakCell 2.6s ease-in-out infinite; }
  </style>`:"",f=16,g=5,h=32,d=74,$=[];for(let y=0;y<26;y++){let m=o[y];for(let b=0;b<7;b++){let w=(y*37+b*17+13)%11/10,S=m/l,v=0;if(m>0){let T=S*.78+w*.32;T>.86?v=4:T>.62?v=3:T>.36?v=2:T>.14&&(v=1)}let k=h+y*(f+g),M=d+b*(f+g),A=v>=3,L=A&&e.animateReels?' class="cb-peak"':"",I=A?` style="animation-delay: ${((y*.13+b*.21)%2.4).toFixed(2)}s"`:"";$.push(`<rect${L}${I} x="${k}" y="${M}" width="${f}" height="${f}" rx="3.5" fill="${t.heatmap[v]}" stroke="${v>0?t.heatmapBorderActive:t.heatmapBorderIdle}" stroke-width="0.8" />`)}}let x=`<path d="${ne(2,2,i-4,r-4,16)}" fill="url(#cb-pulse-bg)" stroke="${t.isCyberpunk?"url(#cb-pulse-border)":t.surfaceBorder}" stroke-width="${t.isCyberpunk?"1.6":"1.4"}" />`,p=y=>`<polygon points="7,0 204,0 204,37 197,44 0,44 0,7" fill="${t.surface}" stroke="${t.isCyberpunk?y:t.surfaceBorder}" stroke-width="${t.isCyberpunk?"1.15":"1.1"}" stroke-opacity="${t.isCyberpunk?"0.7":"1"}" />`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Clock Signal \u2014 26 Weeks Activity">
  <defs>
    <linearGradient id="cb-pulse-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="cb-pulse-border" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42e8e0" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff2e97" />
    </linearGradient>
  </defs>
  ${s}

  ${x}
  ${we(i,r,t)}

  <text x="32" y="38" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.isCyberpunk?t.secondary:t.primary}">// CLOCK SIGNAL \u2014 26 WEEKS</text>
  <line x1="252" y1="34" x2="724" y2="34" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="724" cy="34" r="2.2" fill="${t.primary}" opacity="0.8" />
  <text x="826" y="38" text-anchor="end" font-family="${n}" font-size="10" letter-spacing="1" fill="${t.muted}">VIA MATRIX</text>

  ${$.join(`
  `)}

  <line x1="600" y1="68" x2="600" y2="218" stroke="${t.traceDim}" stroke-width="1.2" />
  <circle cx="600" cy="68" r="2.2" fill="${t.primary}" opacity="0.85" />
  <circle cx="600" cy="218" r="2.2" fill="${t.secondary}" opacity="0.85" />

  <g transform="translate(622, 72)">
    ${p(t.primary)}
    <text x="14" y="16" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">CURRENT STREAK</text>
    <text x="14" y="35" font-family="${n}" font-size="15.5" font-weight="800" fill="${t.primary}">${e.currentStreak} ${e.currentStreak===1?"day":"days"}</text>
  </g>

  <g transform="translate(622, 124)">
    ${p(t.secondary)}
    <text x="14" y="16" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">PEAK STREAK</text>
    <text x="14" y="35" font-family="${n}" font-size="15.5" font-weight="800" fill="${t.isCyberpunk?t.highlight:t.heading}">${e.longestStreak} ${e.longestStreak===1?"day":"days"}</text>
  </g>

  <g transform="translate(622, 176)">
    ${p(t.tertiary)}
    <text x="14" y="16" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.muted}">ANNUAL CYCLES</text>
    <text x="14" y="35" font-family="${n}" font-size="15.5" font-weight="800" fill="${t.heading}">${c(e.totalContributions.toLocaleString())}</text>
  </g>
</svg>`}function Ci(e){return{"circuit-hero.svg":Ka(e),"circuit-core.svg":qa(e),"circuit-modules.svg":Xa(e),"circuit-bus.svg":Qa(e),"circuit-pulse.svg":Ja(e)}}var et="'Chicago', 'Geneva', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",E="'JetBrains Mono', 'Monaco', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";function Nt(e){return e.classicOsStyleId==="phosphor-crt"?{isCrt:!0,desktop:"#0d1210",dot:"#1a2722",winBg:"#121a17",winAlt:"#18241f",border:"#5bb894",shadow:"#060a08",ink:"#d7f2e5",inkMuted:"#86b5a1",accent:"#6ee7b7",accentAlt:"#d9a45b",barTrack:"#1b2923",heat:["#16211c","#244538","#38755c","#54ad87","#d9a45b"]}:{isCrt:!1,desktop:"#dcd8ce",dot:"#b8b3a8",winBg:"#faf8f3",winAlt:"#efece4",border:"#18181b",shadow:"#18181b",ink:"#18181b",inkMuted:"#52525b",accent:"#27272a",accentAlt:"#4f46e5",barTrack:"#e4e0d6",heat:["#eae6dc","#c7c2b6","#8d8a82","#4c4b47","#18181b"]}}function Ot(e,t,i,r,a){let o=[7,10,13,16,19].map(f=>`<line x1="${e+28}" y1="${t+f}" x2="${e+i-12}" y2="${t+f}" stroke="${a.border}" stroke-width="1" opacity="0.45" />`).join(""),l=Math.min(i-80,r.length*7.6+24),s=e+i/2;return`<g>
    <rect x="${e}" y="${t}" width="${i}" height="26" fill="${a.winAlt}" />
    ${o}
    <line x1="${e}" y1="${t+26}" x2="${e+i}" y2="${t+26}" stroke="${a.border}" stroke-width="1.5" />
    <!-- Classic Close Box -->
    <rect x="${e+8}" y="${t+6}" width="13" height="13" fill="${a.winBg}" stroke="${a.border}" stroke-width="1.3" />
    <!-- Centered Title Pill Mask -->
    <rect x="${s-l/2}" y="${t+4}" width="${l}" height="18" fill="${a.winAlt}" />
    <text x="${s}" y="${t+17}" text-anchor="middle" font-family="${E}" font-size="11" font-weight="800" fill="${a.ink}">${c(r)}</text>
  </g>`}function to(e,t,i){return`<g transform="translate(${e}, ${t})">
    <path d="M 1,4 L 1,2 L 10,2 L 12,5 L 25,5 L 25,20 L 1,20 Z" fill="${i.winAlt}" stroke="${i.border}" stroke-width="1.4" stroke-linejoin="miter" />
    <line x1="2" y1="8" x2="24" y2="8" stroke="${i.border}" stroke-width="1" opacity="0.5" />
  </g>`}function Si(e,t,i){return`<g transform="translate(${e}, ${t})">
    <polygon points="2,2 28,2 32,6 32,32 2,32" fill="${i.winBg}" stroke="${i.border}" stroke-width="1.5" />
    <rect x="8" y="2" width="16" height="11" fill="${i.winAlt}" stroke="${i.border}" stroke-width="1.2" />
    <rect x="17" y="4" width="4" height="7" fill="${i.border}" />
    <rect x="7" y="18" width="20" height="14" fill="${i.winBg}" stroke="${i.border}" stroke-width="1.2" />
    <line x1="10" y1="23" x2="24" y2="23" stroke="${i.border}" stroke-width="1" />
    <line x1="10" y1="27" x2="21" y2="27" stroke="${i.border}" stroke-width="1" />
  </g>`}function vi(e,t,i,r,a,o){let l=e+i/2,s=t+r/2;return`<g>
    <rect x="${e}" y="${t}" width="${i}" height="${r}" fill="${o.winAlt}" />
    <!-- Classic Happy Mac Smile Geometric Icon -->
    <rect x="${l-22}" y="${s-22}" width="44" height="36" rx="3" fill="${o.winBg}" stroke="${o.border}" stroke-width="1.8" />
    <rect x="${l-16}" y="${s-16}" width="32" height="20" fill="${o.winAlt}" stroke="${o.border}" stroke-width="1.2" />
    <rect x="${l-8}" y="${s-10}" width="3" height="4" fill="${o.border}" />
    <rect x="${l+5}" y="${s-10}" width="3" height="4" fill="${o.border}" />
    <path d="M ${l-6},${s-1} Q ${l},${s+4} ${l+6},${s-1}" fill="none" stroke="${o.border}" stroke-width="1.5" />
    <text x="${l}" y="${s+30}" text-anchor="middle" font-family="${E}" font-size="11" font-weight="800" fill="${o.ink}">${c(a)}</text>
  </g>`}function Mi(e){let t=Nt(e),i=860,r=376,a=e.displayName.trim()||e.username.trim()||"Developer",o=e.username.trim()||"developer",l=e.role.trim()||"Engineer",s=e.location.trim()||"System 7",f=R(e.bio.trim()||"Building crisp interfaces and thoughtful developer tools.",50,2),g=z(e.displayName,e.username),h=e.animateReels?`<style>
    @keyframes osBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .os-cursor { animation: osBlink 1.1s steps(1) infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Classic OS Desktop">
  <defs>
    <pattern id="os-dither" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="${t.desktop}" />
      <rect x="0" y="0" width="1" height="1" fill="${t.dot}" />
      <rect x="2" y="2" width="1" height="1" fill="${t.dot}" />
    </pattern>
    <clipPath id="os-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="os-hero-av"><rect x="44" y="114" width="108" height="108" /></clipPath>
  </defs>
  ${h}

  <g clip-path="url(#os-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#os-dither)" />

    <!-- Top Classic Menu Bar -->
    <rect x="0" y="0" width="${i}" height="28" fill="${t.winBg}" />
    <line x1="0" y1="28" x2="${i}" y2="28" stroke="${t.border}" stroke-width="1.5" />
    <rect x="16" y="7" width="12" height="12" rx="2" fill="${t.border}" />
    <text x="42" y="18.5" font-family="${et}" font-size="12" font-weight="800" fill="${t.ink}">File</text>
    <text x="80" y="18.5" font-family="${et}" font-size="12" font-weight="700" fill="${t.ink}">Edit</text>
    <text x="120" y="18.5" font-family="${et}" font-size="12" font-weight="700" fill="${t.ink}">View</text>
    <text x="166" y="18.5" font-family="${et}" font-size="12" font-weight="700" fill="${t.ink}">Special</text>
    <text x="842" y="18.5" text-anchor="end" font-family="${E}" font-size="11" font-weight="700" fill="${t.ink}">@${c(u(o,16))}  \xB7  SYSTEM 7.5</text>

    <!-- Main Finder Window (Hard 1-bit shadow) -->
    <rect x="30" y="54" width="684" height="296" fill="${t.shadow}" />
    <rect x="26" y="50" width="684" height="296" fill="${t.winBg}" stroke="${t.border}" stroke-width="1.6" />
    ${Ot(26,50,684,`${u(a,24)} \u2014 Startup Disk`,t)}

    <!-- Window Sub-header Bar -->
    <rect x="26" y="76" width="684" height="22" fill="${t.winBg}" />
    <line x1="26" y1="98" x2="710" y2="98" stroke="${t.border}" stroke-width="1" />
    <text x="42" y="91" font-family="${E}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">${e.repoCount} items</text>
    <text x="368" y="91" text-anchor="middle" font-family="${E}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">${e.totalContributions.toLocaleString()} KB in disk</text>
    <text x="694" y="91" text-anchor="end" font-family="${E}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">\u2605 ${e.totalStars.toLocaleString()} stars</text>

    <!-- Portrait inside Window -->
    <g clip-path="url(#os-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="44" y="114" width="108" height="108" preserveAspectRatio="xMidYMid slice" />`:vi(44,114,108,108,g,t)}
    </g>
    <rect x="44" y="114" width="108" height="108" fill="none" stroke="${t.border}" stroke-width="1.5" />

    <!-- Main Window Copy -->
    <text x="172" y="142" font-family="${et}" font-size="28" font-weight="800" fill="${t.ink}">${c(u(a,24))}</text>
    <text x="172" y="164" font-family="${E}" font-size="11" font-weight="700" fill="${t.accentAlt}">${c(u(l,22))} \xB7 ${c(u(s,18))}</text>
    <text x="172" y="190" font-family="${et}" font-size="12.5" fill="${t.ink}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="172" y="208" font-family="${et}" font-size="12.5" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Classic Dialog Stats Row -->
    <line x1="44" y1="240" x2="692" y2="240" stroke="${t.border}" stroke-width="1" stroke-dasharray="2 2" />

    <rect x="44" y="256" width="150" height="68" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="56" y="276" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">FOLDERS</text>
    <text x="56" y="308" font-family="${E}" font-size="22" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <rect x="208" y="256" width="150" height="68" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="220" y="276" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">STARS</text>
    <text x="220" y="308" font-family="${E}" font-size="22" font-weight="800" fill="${t.ink}">${e.totalStars.toLocaleString()}</text>

    <rect x="372" y="256" width="150" height="68" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="384" y="276" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">COMMITS / YR</text>
    <text x="384" y="308" font-family="${E}" font-size="22" font-weight="800" fill="${t.accent}">${e.totalContributions.toLocaleString()}</text>

    <rect x="536" y="256" width="156" height="68" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="548" y="276" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">UPTIME</text>
    <text x="548" y="308" font-family="${E}" font-size="22" font-weight="800" fill="${t.accentAlt}">${e.currentStreak}d</text>
    <rect class="os-cursor" x="674" y="294" width="7" height="14" fill="${t.border}" />

    <!-- Right Desktop Icons -->
    ${Si(766,68,t)}
    <rect x="742" y="106" width="82" height="16" fill="${t.winBg}" stroke="${t.border}" stroke-width="1" />
    <text x="783" y="117.5" text-anchor="middle" font-family="${E}" font-size="9" font-weight="700" fill="${t.ink}">Projects HD</text>

    ${Si(766,154,t)}
    <rect x="744" y="192" width="78" height="16" fill="${t.winBg}" stroke="${t.border}" stroke-width="1" />
    <text x="783" y="203.5" text-anchor="middle" font-family="${E}" font-size="9" font-weight="700" fill="${t.ink}">ReadMe.txt</text>

    <!-- Classic Trash Can Icon bottom right -->
    <g transform="translate(770, 276)">
      <rect x="4" y="6" width="22" height="24" fill="${t.winBg}" stroke="${t.border}" stroke-width="1.4" />
      <rect x="1" y="3" width="28" height="4" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
      <rect x="11" y="0" width="8" height="3" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.2" />
      <line x1="10" y1="10" x2="10" y2="26" stroke="${t.border}" stroke-width="1.1" />
      <line x1="15" y1="10" x2="15" y2="26" stroke="${t.border}" stroke-width="1.1" />
      <line x1="20" y1="10" x2="20" y2="26" stroke="${t.border}" stroke-width="1.1" />
    </g>
    <rect x="760" y="312" width="46" height="15" fill="${t.winBg}" stroke="${t.border}" stroke-width="1" />
    <text x="783" y="323" text-anchor="middle" font-family="${E}" font-size="9" font-weight="700" fill="${t.ink}">Trash</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.6" />
</svg>`}function eo(e){let t=Nt(e),i=860,r=206,a=e.displayName.trim()||e.username.trim()||"Developer",o=e.username.trim()||"developer",l=u(e.bio.trim()||"Shipping clean software since day one.",84),s=z(e.displayName,e.username),g=[{label:"REPOS",value:e.repoCount.toLocaleString()},{label:"STARS",value:e.totalStars.toLocaleString()},{label:"WRITES/YR",value:e.totalContributions.toLocaleString()},{label:"USERS",value:e.followers.toLocaleString()}].map((h,d)=>{let $=168+d*168;return`<g>
        <rect x="${$}" y="132" width="156" height="50" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.2" />
        <text x="${$+12}" y="150" font-family="${E}" font-size="8.5" font-weight="700" fill="${t.inkMuted}">${h.label}</text>
        <text x="${$+12}" y="172" font-family="${E}" font-size="16" font-weight="800" fill="${t.ink}">${h.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="About ${c(a)}">
  <defs>
    <clipPath id="os-about-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="os-about-av"><rect x="28" y="64" width="118" height="118" /></clipPath>
  </defs>
  <g clip-path="url(#os-about-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.winBg}" />
    ${Ot(0,0,i,`About ${a}`,t)}

    <g clip-path="url(#os-about-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`:vi(28,64,118,118,s,t)}
    </g>
    <rect x="28" y="64" width="118" height="118" fill="none" stroke="${t.border}" stroke-width="1.5" />

    <text x="168" y="88" font-family="${et}" font-size="24" font-weight="800" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${E}" font-size="10.5" font-weight="700" fill="${t.inkMuted}">@${c(o)} \xB7 ${c(e.location||"Localhost")}</text>
    <text x="168" y="112" font-family="${et}" font-size="12.5" fill="${t.inkMuted}">${c(l)}</text>
    ${g}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.6" />
</svg>`}function io(e){let t=Nt(e),i=860,r=346,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=54+g*140,$=394,x=124,p=R(l.description||"Mounted repository folder on Projects HD.",46,2);return`<g>
        <rect x="${h+3}" y="${d+3}" width="${$}" height="${x}" fill="${t.shadow}" opacity="0.22" />
        <rect x="${h}" y="${d}" width="${$}" height="${x}" fill="${t.winBg}" stroke="${t.border}" stroke-width="1.4" />
        ${to(h+14,d+12,t)}
        <text x="${h+48}" y="${d+27}" font-family="${E}" font-size="13.5" font-weight="800" fill="${t.ink}">${c(u(l.name,26))}</text>
        <text x="${h+$-14}" y="${d+27}" text-anchor="end" font-family="${E}" font-size="10.5" font-weight="700" fill="${t.accentAlt}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+42}" x2="${h+$-14}" y2="${d+42}" stroke="${t.border}" stroke-width="1" stroke-dasharray="2 2" />

        <text x="${h+14}" y="${d+64}" font-family="${et}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+81}" font-family="${et}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <rect x="${h+14}" y="${d+96}" width="102" height="18" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1" />
        <text x="${h+65}" y="${d+108.5}" text-anchor="middle" font-family="${E}" font-size="9.5" font-weight="700" fill="${t.ink}">${c(u(l.language||"Folder",12))}</text>
        <text x="${h+$-14}" y="${d+109}" text-anchor="end" font-family="${E}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">DIR 0${s+1}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Projects HD Folders">
  <defs><clipPath id="os-folders-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#os-folders-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.winAlt}" />
    ${Ot(0,0,i,"Projects HD \u2014 4 Featured Folders",t)}
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.6" />
</svg>`}function ro(e){let t=Nt(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,56+i.length*a+18),l=i.map((s,f)=>{let g=48+f*a,h=Math.max(16,Math.round(s.percent/100*480));return`<g>
        <rect x="28" y="${g}" width="804" height="34" fill="${t.winBg}" stroke="${t.border}" stroke-width="1.2" />
        <text x="44" y="${g+21}" font-family="${E}" font-size="12" font-weight="800" fill="${t.ink}">${c(u(s.name,16))}</text>
        <rect x="234" y="${g+10}" width="480" height="14" fill="${t.barTrack}" stroke="${t.border}" stroke-width="1.2" />
        <rect x="235" y="${g+11}" width="${h}" height="12" fill="${f===0?t.accent:t.border}" opacity="${f===0?"0.92":"0.72"}" />
        <text x="816" y="${g+21}" text-anchor="end" font-family="${E}" font-size="12" font-weight="800" fill="${t.ink}">${s.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="System Memory Language Allocation">
  <defs><clipPath id="os-mem-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#os-mem-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.winAlt}" />
    ${Ot(0,0,r,"System Memory \u2014 Language Allocation",t)}
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.6" />
</svg>`}function ao(e){let t=Nt(e),i=860,r=248,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=[];for(let f=0;f<26;f++){let g=o[f]||0,h=g/l;for(let d=0;d<7;d++){let $=(f*13+d*29+g*7)%100/100,x=0;if(g>0){let p=h*.72+$*.45;p>.92?x=4:p>.66?x=3:p>.42?x=2:p>.22&&(x=1)}s.push(`<rect x="${28+f*20}" y="${54+d*20}" width="15" height="15" fill="${t.heat[x]}" stroke="${t.border}" stroke-width="0.6" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Disk Activity Log">
  <defs><clipPath id="os-disk-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#os-disk-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.winBg}" />
    ${Ot(0,0,i,"Disk I/O Log \u2014 26 Weeks",t)}

    ${s.join(`
`)}
    <text x="28" y="218" font-family="${E}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">BLOCK ACTIVITY \xB7 26 WEEKS</text>

    <rect x="566" y="54" width="266" height="50" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="580" y="74" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">UPTIME STREAK</text>
    <text x="818" y="88" text-anchor="end" font-family="${E}" font-size="22" font-weight="800" fill="${t.ink}">${e.currentStreak}d</text>

    <rect x="566" y="112" width="266" height="50" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="580" y="132" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">PEAK UPTIME</text>
    <text x="818" y="146" text-anchor="end" font-family="${E}" font-size="22" font-weight="800" fill="${t.ink}">${e.longestStreak}d</text>

    <rect x="566" y="170" width="266" height="50" fill="${t.winAlt}" stroke="${t.border}" stroke-width="1.3" />
    <text x="580" y="190" font-family="${E}" font-size="9" font-weight="700" fill="${t.inkMuted}">WRITES / YEAR</text>
    <text x="818" y="204" text-anchor="end" font-family="${E}" font-size="22" font-weight="800" fill="${t.accentAlt}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.6" />
</svg>`}function Ai(e){return{"classicos-hero.svg":Mi(e),"classicos-about.svg":eo(e),"classicos-folders.svg":io(e),"classicos-memory.svg":ro(e),"classicos-disk.svg":ao(e)}}var Dt="'Barlow Condensed', 'Arial Narrow', 'Impact', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";function Gt(e){return e.f1StyleId==="paddock-white"?{isHeritage:!1,isLight:!0,bg:"#f4f6f8",surface:"#ffffff",surfaceAlt:"#e9edf2",border:"#cfd6df",red:"#d62828",purple:"#7c3aed",green:"#15803d",amber:"#b45309",ink:"#111827",inkMuted:"#4b5563",inkSubtle:"#6b7280",trackBase:"#d1d8e0",barTrack:"#e2e8f0",heat:["#e5e9ef","#a7d7bc","#3a9b68","#d62828","#7c3aed"]}:e.f1StyleId==="heritage-racing"?{isHeritage:!0,isLight:!1,bg:"#0d1d17",surface:"#132820",surfaceAlt:"#1a352b",border:"#294c3f",red:"#c94a3c",purple:"#d4a853",green:"#4cb882",amber:"#e0b765",ink:"#ede6d6",inkMuted:"#aebdb4",inkSubtle:"#738c80",trackBase:"#27463a",barTrack:"#1c372d",heat:["#162c24","#265242","#3a7d60","#c49844","#e0b765"]}:{isHeritage:!1,isLight:!1,bg:"#0d1015",surface:"#141921",surfaceAlt:"#1c222d",border:"#27303f",red:"#d93838",purple:"#9d6de8",green:"#3db87a",amber:"#dca344",ink:"#f0f3f7",inkMuted:"#9aa5b4",inkSubtle:"#657082",trackBase:"#283140",barTrack:"#1d2430",heat:["#161c26","#28453a","#357d59","#d93838","#9d6de8"]}}function oo(e,t,i,r,a,o){let l=[];for(let s=0;s<2;s++)for(let f=0;f<i;f++)l.push(`<rect x="${e+f*r}" y="${t+s*r}" width="${r}" height="${r}" fill="${(s+f)%2===0?a:o}" />`);return`<g opacity="0.85">${l.join("")}</g>`}function Li(e,t,i,r,a,o,l){let s=e+i/2,f=t+r/2;return`<g>
    <rect x="${e}" y="${t}" width="${i}" height="${r}" fill="${l.surfaceAlt}" />
    <line x1="${e}" y1="${t+r}" x2="${e+i}" y2="${t}" stroke="${l.red}" stroke-width="1.4" opacity="0.35" />
    <text x="${s}" y="${f+6}" text-anchor="middle" font-family="${Dt}" font-size="30" font-weight="900" letter-spacing="2" fill="${l.ink}">${c(a)}</text>
    <text x="${s}" y="${f+26}" text-anchor="middle" font-family="${n}" font-size="10" font-weight="700" fill="${l.red}">#${o}</text>
  </g>`}function Ti(e){let t=Gt(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"DRIVER").toUpperCase(),o=(e.username.trim()||"driver").toUpperCase(),l=(e.role.trim()||"RACE ENGINEER").toUpperCase(),s=(e.location.trim()||"SILVERSTONE").toUpperCase(),f=String(Math.max(1,Math.min(99,e.yearsActive||1))).padStart(2,"0"),g=R(e.bio.trim()||"Pushing clean commits on every stint from qualifying to checkered flag.",50,2),h=z(e.displayName,e.username),d="M 596,222 L 748,222 C 786,222 798,198 778,180 L 736,154 C 724,146 730,132 748,128 L 774,122 C 796,116 796,102 770,102 L 638,102 C 612,102 604,118 622,132 L 656,154 C 668,162 658,178 636,178 L 598,178 C 574,178 574,222 596,222 Z",$=Array.from({length:15},(y,m)=>{let b=312+m*27,w=m<5?t.green:m<10?t.red:t.purple,S=m<12;return`<rect x="${b}" y="328" width="20" height="12" rx="2" fill="${S?w:t.barTrack}" opacity="${S?"0.9":"0.55"}" />`}).join(""),x=a.length>15?31:37,p=e.animateReels?`<style>
    @keyframes f1Blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .f1-live { animation: f1Blink 1.8s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} F1 Pit Wall Hero">
  <defs>
    <clipPath id="f1-hero-outer">
      <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" />
    </clipPath>
    <clipPath id="f1-hero-avatar">
      <rect x="28" y="68" width="84" height="84" rx="6" />
    </clipPath>
  </defs>
  ${p}

  <g clip-path="url(#f1-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />

    <!-- Subtle carbon/pit diagonal texture lines -->
    <g stroke="${t.border}" stroke-width="0.6" opacity="0.3">
      <line x1="0" y1="90" x2="${i}" y2="90" />
      <line x1="0" y1="180" x2="${i}" y2="180" />
      <line x1="0" y1="270" x2="${i}" y2="270" />
    </g>

    <!-- Top Timing Tower Header -->
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${t.red}" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${Dt}" font-size="18" font-weight="900" letter-spacing="2" fill="${t.red}">F1</text>
    <text x="50" y="26.5" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${t.ink}">PIT WALL TELEMETRY</text>
    <text x="218" y="26.5" font-family="${n}" font-size="10" font-weight="600" letter-spacing="1" fill="${t.inkSubtle}">// QUALIFYING \xB7 LAP ${Math.min(78,Math.max(1,e.repoCount))}/78</text>

    <circle class="f1-live" cx="680" cy="22" r="3.5" fill="${t.green}" />
    <text x="690" y="26" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.2" fill="${t.green}">TRACK CLEAR</text>
    ${oo(802,14,6,5,t.ink,t.surfaceAlt)}

    <!-- Left Driver Identity Block -->
    <g clip-path="url(#f1-hero-avatar)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="68" width="84" height="84" preserveAspectRatio="xMidYMid slice" />`:Li(28,68,84,84,h,f,t)}
    </g>
    <rect x="28" y="68" width="84" height="84" rx="6" fill="none" stroke="${t.red}" stroke-width="1.5" />

    <!-- Driver Number & Name -->
    <text x="128" y="88" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.2" fill="${t.red}">DRIVER #${f} \xB7 ${c(u(l,15))} \xB7 ${c(u(s,12))}</text>
    <text x="128" y="128" font-family="${Dt}" font-size="${x}" font-weight="900" letter-spacing="1.4" fill="${t.ink}">${c(u(a,19))}</text>
    <text x="128" y="148" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.inkMuted}">@${c(u(o,20))}</text>

    <!-- Team Radio Bio Box -->
    <rect x="28" y="168" width="490" height="58" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="28" y="168" width="4" height="58" rx="1" fill="${t.red}" />
    <text x="44" y="184" font-family="${n}" font-size="8.5" font-weight="800" letter-spacing="1.4" fill="${t.amber}">TEAM RADIO //</text>
    <text x="44" y="201" font-family="${C}" font-size="12" fill="${t.ink}">${c(g[0]||"")}</text>
    ${g[1]?`<text x="44" y="217" font-family="${C}" font-size="12" fill="${t.inkMuted}">${c(g[1])}</text>`:""}

    <!-- Sector Timing Splits Row -->
    <rect x="28" y="240" width="156" height="58" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="28" y="240" width="156" height="3" rx="1" fill="${t.green}" />
    <text x="42" y="260" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.1" fill="${t.inkSubtle}">SECTOR 1 \xB7 STARTS</text>
    <text x="42" y="285" font-family="${n}" font-size="18" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>
    <text x="170" y="284" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="800" fill="${t.green}">PB</text>

    <rect x="195" y="240" width="156" height="58" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="195" y="240" width="156" height="3" rx="1" fill="${t.purple}" />
    <text x="209" y="260" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.1" fill="${t.inkSubtle}">SECTOR 2 \xB7 LAPS</text>
    <text x="209" y="285" font-family="${n}" font-size="18" font-weight="800" fill="${t.purple}">${e.totalContributions.toLocaleString()}</text>
    <text x="337" y="284" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="800" fill="${t.purple}">FL</text>

    <rect x="362" y="240" width="156" height="58" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="362" y="240" width="156" height="3" rx="1" fill="${t.amber}" />
    <text x="376" y="260" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.1" fill="${t.inkSubtle}">SECTOR 3 \xB7 PODIUMS</text>
    <text x="376" y="285" font-family="${n}" font-size="18" font-weight="800" fill="${t.amber}">\u2605 ${e.totalStars.toLocaleString()}</text>

    <!-- Right Circuit Track Map Viewport -->
    <rect x="542" y="64" width="290" height="234" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1.2" />
    <text x="558" y="83" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${t.inkSubtle}">CIRCUIT MAP</text>
    <text x="816" y="83" text-anchor="end" font-family="${n}" font-size="9" font-weight="800" fill="${t.purple}">FASTEST LAP</text>
    <line x1="558" y1="91" x2="816" y2="91" stroke="${t.border}" stroke-width="0.9" />

    <!-- Track Outline & Sector Highlight -->
    <path d="${d}" fill="none" stroke="${t.trackBase}" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round" />
    <path d="${d}" fill="none" stroke="${t.inkMuted}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.65" />
    <!-- Start/Finish line tick -->
    <line x1="654" y1="214" x2="654" y2="230" stroke="${t.red}" stroke-width="2.5" />
    <text x="654" y="245" text-anchor="middle" font-family="${n}" font-size="8" font-weight="700" fill="${t.inkSubtle}">START / FINISH</text>

    <!-- Animated Race Car Telemetry Dot -->
    <circle r="5" fill="${t.red}" stroke="${t.isLight?"#111827":"#ffffff"}" stroke-width="1.5">
      ${e.animateReels?`<animateMotion dur="7.5s" repeatCount="indefinite" path="${d}" />`:`<animateMotion dur="0.01s" fill="freeze" path="${d}" />`}
    </circle>

    <!-- Track Legend Footer inside Viewport -->
    <line x1="558" y1="258" x2="816" y2="258" stroke="${t.border}" stroke-width="1" />
    <text x="558" y="279" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">STREAK: <tspan fill="${t.green}">${e.currentStreak}D</tspan></text>
    <text x="816" y="279" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">FANS: <tspan fill="${t.ink}">${e.followers.toLocaleString()}</tspan></text>

    <!-- Bottom RPM Telemetry Bar -->
    <rect x="28" y="314" width="804" height="40" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="40" y="324" width="44" height="20" rx="3" fill="${t.green}" />
    <text x="62" y="338" text-anchor="middle" font-family="${n}" font-size="10" font-weight="800" fill="${t.isLight?"#ffffff":"#0b120e"}">DRS</text>
    <text x="98" y="338" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.2" fill="${t.ink}">REV // 12,400 RPM</text>
    ${$}
    <text x="818" y="338" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.amber}">GEAR 8</text>
  </g>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function no(e){let t=Gt(e),i=860,r=206,a=(e.displayName.trim()||e.username.trim()||"DRIVER").toUpperCase(),o=(e.username.trim()||"driver").toUpperCase(),l=(e.role.trim()||"DRIVER").toUpperCase(),s=(e.location.trim()||"PADDOCK").toUpperCase(),f=String(Math.max(1,Math.min(99,e.yearsActive||1))).padStart(2,"0"),g=u(e.bio.trim()||"Building high-velocity software systems.",84),h=z(e.displayName,e.username),$=[{label:"STARTS",value:e.repoCount.toLocaleString(),color:t.ink,accent:t.red},{label:"PODIUMS \u2605",value:e.totalStars.toLocaleString(),color:t.amber,accent:t.amber},{label:"SEASON LAPS",value:e.totalContributions.toLocaleString(),color:t.purple,accent:t.purple},{label:"FANS",value:e.followers.toLocaleString(),color:t.green,accent:t.green}].map((x,p)=>{let y=168+p*169,m=130;return`<g>
        <rect x="${y}" y="${m}" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <rect x="${y}" y="${m+8}" width="3.5" height="36" rx="1" fill="${x.accent}" />
        <text x="${y+14}" y="${m+21}" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">${x.label}</text>
        <text x="${y+14}" y="${m+42}" font-family="${n}" font-size="16" font-weight="800" fill="${x.color}">${x.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} F1 Superlicense">
  <defs>
    <clipPath id="f1-driver-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="f1-driver-avatar"><rect x="28" y="64" width="118" height="118" rx="7" /></clipPath>
  </defs>

  <g clip-path="url(#f1-driver-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${t.red}" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">DRIVER SUPERLICENSE</text>
    <text x="206" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.red}">// CAR #${f}</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">@${c(o)} \xB7 ${c(u(s,14))}</text>

    <g clip-path="url(#f1-driver-avatar)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`:Li(28,64,118,118,h,f,t)}
    </g>
    <rect x="28" y="64" width="118" height="118" rx="7" fill="none" stroke="${t.border}" stroke-width="1.5" />
    <rect x="28" y="164" width="54" height="18" rx="2" fill="${t.red}" />
    <text x="55" y="176.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" fill="#ffffff">NO.${f}</text>

    <text x="168" y="88" font-family="${Dt}" font-size="28" font-weight="900" letter-spacing="1.6" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="85" text-anchor="end" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.3" fill="${t.green}">${c(u(l,20))}</text>
    <text x="168" y="112" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(g)}</text>
    ${$}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function lo(e){let t=Gt(e),i=860,r=346,a=e.tracks.slice(0,4),o=["MONZA GP","SUZUKA GP","SPA GP","MONACO GP"],l=[t.purple,t.red,t.green,t.amber],s=a.map((f,g)=>{let h=g%2,d=Math.floor(g/2),$=28+h*410,x=66+d*136,p=394,y=122,m=l[g%4],b=R(f.description||"Grand Prix repository engineering build.",48,2);return`<g>
        <rect x="${$}" y="${x}" width="${p}" height="${y}" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1.1" />
        <rect x="${$}" y="${x}" width="4" height="${y}" rx="2" fill="${m}" />
        <rect x="${$+16}" y="${x+12}" width="28" height="18" rx="3" fill="${m}" />
        <text x="${$+30}" y="${x+24.5}" text-anchor="middle" font-family="${n}" font-size="10" font-weight="800" fill="#ffffff">P${g+1}</text>
        <text x="${$+52}" y="${x+24.5}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">${o[g%4]}</text>
        <text x="${$+p-16}" y="${x+24.5}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.amber}">\u2605 ${f.stars.toLocaleString()}</text>
        <line x1="${$+16}" y1="${x+36}" x2="${$+p-16}" y2="${x+36}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${$+16}" y="${x+58}" font-family="${Dt}" font-size="20" font-weight="800" letter-spacing="1" fill="${t.ink}">${c(u(f.name.toUpperCase(),28))}</text>
        <text x="${$+16}" y="${x+77}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(b[0]||"")}</text>
        ${b[1]?`<text x="${$+16}" y="${x+93}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(b[1])}</text>`:""}

        <circle cx="${$+21}" cy="${x+109}" r="3.5" fill="${c(f.languageColor||m)}" />
        <text x="${$+31}" y="${x+112.5}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.ink}">${c(u(f.language||"CODE",16).toUpperCase())}</text>
        <text x="${$+p-16}" y="${x+112.5}" text-anchor="end" font-family="${n}" font-size="9" font-weight="800" fill="${t.green}">IN POINTS</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="F1 Featured Builds">
  <defs><clipPath id="f1-circuits-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#f1-circuits-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${t.red}" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">FEATURED BUILDS</text>
    <text x="178" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.red}">// GRID P1 \u2014 P4</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">CONSTRUCTOR GARAGE</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function so(e){let t=Gt(e),i=e.genres.slice(0,6),r=860,a=44,o=Math.max(180,74+i.length*a+18),l=[{code:"S",label:"SOFT",color:t.red},{code:"M",label:"MEDIUM",color:t.amber},{code:"H",label:"HARD",color:t.isLight?"#475569":"#cbd5e1"},{code:"I",label:"INTER",color:t.green},{code:"W",label:"WET",color:t.isLight?"#2563eb":"#4d9de0"},{code:"C",label:"TEST",color:t.purple}],s=i.map((f,g)=>{let h=64+g*a,d=l[g%l.length],$=Math.max(14,Math.round(f.percent/100*450));return`<g>
        <rect x="28" y="${h}" width="804" height="36" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <!-- Pirelli-style Tire Compound Ring -->
        <circle cx="52" cy="${h+18}" r="11" fill="${t.bg}" stroke="${d.color}" stroke-width="2.5" />
        <text x="52" y="${h+21.5}" text-anchor="middle" font-family="${n}" font-size="10" font-weight="900" fill="${d.color}">${d.code}</text>

        <text x="74" y="${h+22.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(f.name,14))}</text>
        <text x="206" y="${h+22}" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">${d.label}</text>

        <rect x="268" y="${h+12}" width="450" height="12" rx="3" fill="${t.barTrack}" />
        <rect x="268" y="${h+12}" width="${$}" height="12" rx="3" fill="${d.color}" opacity="0.9" />

        <text x="816" y="${h+22.5}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${f.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="F1 Tire Compounds Language Mix">
  <defs><clipPath id="f1-comp-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#f1-comp-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${t.red}" />
    <line x1="0" y1="44" x2="${r}" y2="44" stroke="${t.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">TIRE COMPOUNDS</text>
    <text x="172" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.amber}">// LANGUAGE ALLOCATION</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">STINT TELEMETRY</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function co(e){let t=Gt(e),i=860,r=252,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=[];for(let g=0;g<26;g++){let h=o[g]||0,d=h/l;for(let $=0;$<7;$++){let x=(g*17+$*23+h*11)%100/100,p=0;if(h>0){let y=d*.72+x*.45;y>.92?p=4:y>.66?p=3:y>.42?p=2:y>.22&&(p=1)}s.push(`<rect x="${28+g*20}" y="${68+$*20}" width="15.5" height="15.5" rx="2.5" fill="${t.heat[p]}" />`)}}let f=t.heat.map((g,h)=>`<rect x="${404+h*17}" y="217" width="12" height="12" rx="2" fill="${g}" />`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="F1 Season Pace">
  <defs><clipPath id="f1-season-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#f1-season-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="8" height="44" fill="${t.red}" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />
    <text x="24" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${t.ink}">SEASON PACE</text>
    <text x="148" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.purple}">// 26-WEEK LAP MATRIX</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.green}">RACE CONSISTENCY</text>

    ${s.join(`
`)}
    <text x="28" y="227" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">26 WEEKS AGO</text>
    <text x="394" y="227" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">PIT</text>
    ${f}
    <text x="494" y="227" font-family="${n}" font-size="9" font-weight="700" fill="${t.purple}">FAST</text>

    <!-- Right Timing Readout Stack -->
    <rect x="566" y="66" width="266" height="50" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="566" y="66" width="4" height="50" rx="1" fill="${t.green}" />
    <text x="582" y="86" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LAP STREAK</text>
    <text x="816" y="99" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.green}">${e.currentStreak}d</text>

    <rect x="566" y="122" width="266" height="50" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="566" y="122" width="4" height="50" rx="1" fill="${t.amber}" />
    <text x="582" y="142" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">BEST STINT</text>
    <text x="816" y="155" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.amber}">${e.longestStreak}d</text>

    <rect x="566" y="178" width="266" height="50" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <rect x="566" y="178" width="4" height="50" rx="1" fill="${t.purple}" />
    <text x="582" y="198" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">SEASON LAPS</text>
    <text x="816" y="211" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.purple}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Pi(e){return{"f1-hero.svg":Ti(e),"f1-driver.svg":no(e),"f1-circuits.svg":lo(e),"f1-compounds.svg":so(e),"f1-season.svg":co(e)}}function fo(e){let t=[];e.language&&t.push(e.language.toLowerCase().replace(/[^a-z0-9+#-]/g,""));let i=`${e.name} ${e.description}`.toLowerCase().split(/[^a-z0-9-]+/).filter(r=>r.length>=3&&r.length<=13).filter(r=>!["the","and","for","with","from","that","your","into","this","are","was","powered","built","using","project","progress","short","description","repository"].includes(r));for(let r of i)if(t.includes(r)||t.push(r),t.length>=3)break;return t.length<2&&t.push("open-source"),t.slice(0,3)}function le(e){return e.galaxyStyleId==="celestial-ivory"?{isLight:!0,bgA:"#f8f6f0",bgB:"#f3f0e6",bgC:"#ece8dc",panelBg:"#ffffff",cardBg:"#ffffff",borderA:"#b9c4db",borderB:"#cfd7e6",borderC:"#b4c2dc",outerBorder:"#c5cfe0",cardBorder:"#d2dae8",divider:"#dce2ee",starFill:"#475569",coreA:"#c7d2fe",coreB:"#6366f1",coreC:"#2563eb",coreRingFill:"#4f46e5",coreRingStroke:"#6366f1",coreInnerFill:"#818cf8",nebulaTop:"#818cf8",nebulaBottom:"#14b8a6",nebulaRight:"#a855f7",nebulaElemRight:"#db2777",accent:"#4f46e5",accentSoft:"#4338ca",accentMuted:"#5b6687",inkPrimary:"#0f172a",inkSecondary:"#1e293b",inkMuted:"#475569",inkSubtle:"#64748b",tagBg:"#eef2ff",tagBorder:"#c7d2fe",tagText:"#3730a3",gaugeTrack:"#e2e8f0",barTrack:"#e2e8f0",pillBg:"#f8fafc",pillBorderA:"#4f46e5",pillBorderB:"#6366f1",pillBorderC:"#0ea5e9",pillCircleBg:"#eef2ff",pillCircleBorder:"#a5b4fc"}:e.galaxyStyleId==="solar-dust"?{isLight:!1,bgA:"#120e0c",bgB:"#18120e",bgC:"#0e0b09",panelBg:"#16110e",cardBg:"#17120f",borderA:"#6b4d37",borderB:"#493527",borderC:"#7a583f",outerBorder:"#573f2e",cardBorder:"#433124",divider:"#37281e",starFill:"#f3dfc1",coreA:"#fff1d6",coreB:"#e0a458",coreC:"#c96f53",coreRingFill:"#e0a458",coreRingStroke:"#f0c482",coreInnerFill:"#fae3be",nebulaTop:"#d98a45",nebulaBottom:"#b85c47",nebulaRight:"#a66b38",nebulaElemRight:"#9e4b3d",accent:"#e0a458",accentSoft:"#f0c482",accentMuted:"#b89a7c",inkPrimary:"#faf5ee",inkSecondary:"#ede3d5",inkMuted:"#baa896",inkSubtle:"#8f7c6b",tagBg:"#231a14",tagBorder:"#4f3a2b",tagText:"#d9c4ad",gaugeTrack:"#31241b",barTrack:"#2d231c",pillBg:"#1c1511",pillBorderA:"#f5d8a8",pillBorderB:"#e0a458",pillBorderC:"#c96f53",pillCircleBg:"#2b2019",pillCircleBorder:"#6b4d37"}:{isLight:!1,bgA:"#070a1b",bgB:"#090d22",bgC:"#050814",panelBg:"#090d1c",cardBg:"#090d1c",borderA:"#43538c",borderB:"#2c3a68",borderC:"#4c5d99",outerBorder:"#354473",cardBorder:"#28355c",divider:"#2c3a66",starFill:"#c7d2fe",coreA:"#e0e7ff",coreB:"#818cf8",coreC:"#3b82f6",coreRingFill:"#818cf8",coreRingStroke:"#a5b4fc",coreInnerFill:"#c7d2fe",nebulaTop:"#6366f1",nebulaBottom:"#14b8a6",nebulaRight:"#a855f7",nebulaElemRight:"#be185d",accent:"#818cf8",accentSoft:"#a5b4fc",accentMuted:"#93a8dc",inkPrimary:"#ffffff",inkSecondary:"#f1f5f9",inkMuted:"#8fa3d4",inkSubtle:"#7080a8",tagBg:"#131a30",tagBorder:"#2d3b63",tagText:"#9fb0dc",gaugeTrack:"#1f2a48",barTrack:"#23293c",pillBg:"#0c1124",pillBorderA:"#c7d2fe",pillBorderB:"#818cf8",pillBorderC:"#38bdf8",pillCircleBg:"#1e2640",pillCircleBorder:"#475580"}}function Ii(e){let t=le(e),i=860,r=408,a=2,o=562,l=204,s=e.genres.slice(0,4),f=[s[0]?.color||"#3b82f6",s[1]?.color||"#facc15",s[2]?.color||"#34d399",s[3]?.color||"#60a5fa"],g=[];for(let w=0;w<84;w++){let S=Y(`${e.username}-gbg-${w}`),v=24+S%(i-48),k=20+(S>>8)%(r-40),M=(.55+(S>>16)%10*.1).toFixed(2),A=(.16+(S>>20)%45/100).toFixed(2),L=e.animateReels&&w%7===0?" g-twinkle":"",I=e.animateReels&&w%7===0?` style="animation-delay:-${(w*.9%5).toFixed(1)}s"`:"";g.push(`<circle class="bg-dot${L}"${I} cx="${v}" cy="${k}" r="${M}" fill="${t.starFill}" opacity="${A}" />`)}let h=[],d=Math.max(3,Math.min(4,s.length||3));for(let w=0;w<d;w++){let S=f[w%f.length],v=w*Math.PI*2/d+.35;for(let k=0;k<46;k++){let M=Y(`${e.username}-arm-${w}-${k}`),A=(k+2)/48,L=v+A*2.55+(M%100-50)/100*(.28+A*.35),I=(26+A*195)*(.9+(M>>7)%22/100),T=I*.64,B=o+Math.cos(L)*I,N=l+Math.sin(L)*T;if(B<330||B>i-22||N<22||N>r-22)continue;let D=(.85+(M>>14)%14*.1).toFixed(2),W=(.25+(1-A*.55)*.55).toFixed(2);h.push(`<circle cx="${B.toFixed(1)}" cy="${N.toFixed(1)}" r="${D}" fill="${S}" opacity="${W}" />`)}}let $=e.tracks.slice(0,8),x=Math.max(1,...$.map(w=>w.stars)),p=[{dx:42,dy:24,labelSide:"right"},{dx:-44,dy:22,labelSide:"left"},{dx:62,dy:-26,labelSide:"right"},{dx:-52,dy:-36,labelSide:"left"},{dx:-16,dy:64,labelSide:"left"},{dx:120,dy:14,labelSide:"right"},{dx:-124,dy:-5,labelSide:"left"},{dx:12,dy:-66,labelSide:"right"}],y=$.map((w,S)=>{let v=p[S%p.length],k=o+v.dx,M=l+v.dy,A=Math.sqrt(Math.max(.18,(w.stars+1)/(x+1))),L=(3.2+A*3.8).toFixed(1),I=(10+A*14).toFixed(1),T=w.languageColor||f[S%f.length],B=S<5,N=u(w.name,15),D=H(w.stars),W=v.labelSide==="right"?k+Number(L)+9:k-Number(L)-9,Z=v.labelSide==="right"?"start":"end",q=e.animateReels?" g-star-glow":"",lt=e.animateReels?` style="animation-delay:-${(S*.7).toFixed(1)}s"`:"";return`<g>
      <circle class="${q}"${lt} cx="${k.toFixed(1)}" cy="${M.toFixed(1)}" r="${I}" fill="${T}" opacity="0.22" />
      <circle cx="${k.toFixed(1)}" cy="${M.toFixed(1)}" r="${(Number(L)*1.65).toFixed(1)}" fill="${T}" opacity="0.45" />
      <circle cx="${k.toFixed(1)}" cy="${M.toFixed(1)}" r="${L}" fill="${T}" />
      <circle cx="${k.toFixed(1)}" cy="${M.toFixed(1)}" r="${(Number(L)*.45).toFixed(1)}" fill="#ffffff" />
      ${B?`<text x="${W.toFixed(1)}" y="${(M+4).toFixed(1)}" text-anchor="${Z}" font-family="${C}" font-size="11.5" font-weight="700" fill="${t.inkSecondary}">${c(N)} <tspan font-family="${n}" font-size="10.5" font-weight="600" fill="${t.accentMuted}">\u2605 ${c(D)}</tspan></text>`:""}
    </g>`}).join(`
    `),m=s.map((w,S)=>`<g transform="translate(34, ${264+S*24})">
      <circle cx="5" cy="-4" r="4.5" fill="${c(w.color)}" />
      <text x="18" y="0" font-family="${C}" font-size="12.5" font-weight="700" fill="${t.inkSecondary}">${c(u(w.name,14))}</text>
      <text x="152" y="0" text-anchor="end" font-family="${n}" font-size="11.5" font-weight="600" fill="${t.inkMuted}">${w.percent}%</text>
    </g>`).join(`
  `),b=e.animateReels?`<style>
    @keyframes galaxyDrift {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes galaxyTwinkle {
      0%, 100% { opacity: 0.16; }
      50% { opacity: 0.85; }
    }
    @keyframes galaxyStarGlow {
      0%, 100% { opacity: 0.16; }
      50% { opacity: 0.36; }
    }
    .g-spiral { transform-origin: ${o}px ${l}px; animation: galaxyDrift 95s linear infinite; }
    .g-twinkle { animation: galaxyTwinkle 3.8s ease-in-out infinite; }
    .g-star-glow { animation: galaxyStarGlow 3.2s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Repo Galaxy">
  <defs>
    <linearGradient id="galaxyHeroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgA}" />
      <stop offset="55%" stop-color="${t.bgB}" />
      <stop offset="100%" stop-color="${t.bgC}" />
    </linearGradient>
    <radialGradient id="galaxyCoreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.coreA}" stop-opacity="0.7" />
      <stop offset="28%" stop-color="${t.coreB}" stop-opacity="0.28" />
      <stop offset="68%" stop-color="${t.coreC}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${t.bgA}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="galaxyBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.borderA}" />
      <stop offset="50%" stop-color="${t.borderB}" />
      <stop offset="100%" stop-color="${t.borderC}" />
    </linearGradient>
    <clipPath id="galaxyHeroClip">
      <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="16" />
    </clipPath>
  </defs>
  ${b}

  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="16" fill="url(#galaxyHeroBg)" stroke="url(#galaxyBorderGrad)" stroke-width="1.4" />

  <g clip-path="url(#galaxyHeroClip)">
    <!-- Deep-space stars -->
    ${g.join(`
    `)}

    <!-- Central galactic bulge glow -->
    <ellipse cx="${o}" cy="${l}" rx="205" ry="132" fill="url(#galaxyCoreGlow)" />

    <!-- Slowly rotating spiral dust arms -->
    <g class="${e.animateReels?"g-spiral":""}">
      ${h.join(`
      `)}
    </g>

    <!-- Elliptical galactic core rings -->
    <ellipse cx="${o}" cy="${l}" rx="42" ry="22" fill="${t.coreRingFill}" fill-opacity="0.14" stroke="${t.coreRingStroke}" stroke-opacity="0.24" stroke-width="1" />
    <ellipse cx="${o}" cy="${l}" rx="22" ry="11" fill="${t.coreInnerFill}" fill-opacity="0.22" />
    <circle cx="${o}" cy="${l}" r="4.2" fill="${t.isLight?t.accent:"#ffffff"}" />

    <!-- Luminous repository stars -->
    ${y}
  </g>

  <!-- Left Info Column -->
  <text x="34" y="56" font-family="${n}" font-size="11.5" font-weight="700" letter-spacing="2.2" fill="${t.accent}">REPO GALAXY</text>
  <text x="34" y="92" font-family="${C}" font-size="27" font-weight="800" fill="${t.inkPrimary}">@${c(u(e.username||"username",18))}</text>
  <text x="34" y="118" font-family="${C}" font-size="13.5" font-weight="600" fill="${t.accentSoft}">${c(H(e.totalStars))} stars \xB7 ${e.repoCount.toLocaleString()} repositories</text>
  <text x="34" y="142" font-family="${C}" font-size="11.5" fill="${t.inkSubtle}">Each star is a repository, sized by its stars.</text>

  <text x="34" y="238" font-family="${n}" font-size="10.5" font-weight="700" letter-spacing="1.6" fill="${t.inkMuted}">ARMS</text>
  ${m}
</svg>`}function ho(e){let t=le(e),i=860,r=2,a=e.tracks.slice(0,4),o=Math.max(1,Math.ceil(a.length/2)),l=160,s=16,f=16,g=22,h=(i-g*2-s)/2,d=68,$=d+o*l+(o-1)*f+28,x=e.genres[0]?.percent||65,p=a.map((y,m)=>{let b=m%2,w=Math.floor(m/2),S=g+b*(h+s),v=d+w*(l+f),[k,M]=tt(y.description||"Active repository",35),A=y.languageColor||"#3b82f6",L=e.genres.find(st=>st.name.toLowerCase()===y.language.toLowerCase()),I=Math.min(98,Math.max(42,L?Math.min(96,L.percent+42):x+(3-m)*7)),T=h-48,B=86,N=23,D=2*Math.PI*N,W=(I/100*D).toFixed(1),Z=fo(y),q=16,lt=Z.map(st=>{let V=Math.max(38,st.length*6.4+16),ot=`<g transform="translate(${q}, 105)">
            <rect x="0" y="0" width="${V.toFixed(0)}" height="18" rx="9" fill="${t.tagBg}" stroke="${t.tagBorder}" stroke-width="1" />
            <text x="${(V/2).toFixed(1)}" y="12" text-anchor="middle" font-family="${n}" font-size="9.5" fill="${t.tagText}">${c(st)}</text>
          </g>`;return q+=V+6,ot}).join("");return`<g transform="translate(${S.toFixed(1)}, ${v})">
      <rect x="0" y="0" width="${h.toFixed(1)}" height="${l}" rx="12" fill="${t.cardBg}" fill-opacity="0.92" stroke="${t.cardBorder}" stroke-width="1.2" />
      <!-- Mini terminal titlebar -->
      <circle cx="16" cy="17" r="2.2" fill="${t.accent}" />
      <text x="25" y="20.5" font-family="${n}" font-size="10.5" fill="${t.accentMuted}">${c(u(y.name,26))}</text>
      <circle cx="${(h-16).toFixed(1)}" cy="17" r="3.2" fill="#22c55e" />
      <line x1="1" y1="31" x2="${(h-1).toFixed(1)}" y2="31" stroke="${t.divider}" stroke-width="1" />

      <!-- Repo heading + cursor -->
      <text x="16" y="56" font-family="${C}" font-size="16" font-weight="800" fill="${t.inkPrimary}">${c(u(y.name,20))} <tspan font-family="${n}" font-size="14" font-weight="700" fill="${t.accent}">_</tspan></text>

      <!-- Description -->
      <text x="16" y="76" font-family="${n}" font-size="10.5" fill="${t.inkMuted}">${c(k)}</text>
      ${M?`<text x="16" y="91" font-family="${n}" font-size="10.5" fill="${t.inkMuted}">${c(M)}</text>`:""}

      <!-- Language topic tags -->
      ${lt}

      <!-- Donut percentage gauge -->
      <g transform="translate(${T.toFixed(1)}, ${B})">
        <circle cx="0" cy="0" r="${N}" fill="none" stroke="${t.gaugeTrack}" stroke-width="5.5" />
        <circle cx="0" cy="0" r="${N}" fill="none" stroke="${c(A)}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${W} ${D.toFixed(1)}" transform="rotate(-90)" />
        <text x="0" y="4" text-anchor="middle" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.inkSecondary}">${I}%</text>
      </g>

      <!-- Bottom metadata -->
      <text x="16" y="144" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkSecondary}">\u2605 ${c(H(y.stars))}</text>
      <circle cx="88" cy="140.5" r="3.5" fill="${c(A)}" />
      <text x="97" y="144" font-family="${n}" font-size="10.5" fill="${t.inkSubtle}">${c(u(y.language,16))}</text>
    </g>`}).join(`
    `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${$}" viewBox="0 0 ${i} ${$}" role="img" aria-label="Brightest Stars \u2014 Projects List">
  <defs>
    <linearGradient id="gpOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgA}" />
      <stop offset="50%" stop-color="${t.bgB}" />
      <stop offset="100%" stop-color="${t.bgC}" />
    </linearGradient>
    <radialGradient id="gpNebulaTop" cx="22%" cy="0%" r="55%">
      <stop offset="0%" stop-color="${t.nebulaTop}" stop-opacity="${t.isLight?"0.14":"0.32"}" />
      <stop offset="100%" stop-color="${t.nebulaTop}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gpNebulaBottom" cx="65%" cy="100%" r="52%">
      <stop offset="0%" stop-color="${t.nebulaBottom}" stop-opacity="${t.isLight?"0.12":"0.24"}" />
      <stop offset="100%" stop-color="${t.nebulaBottom}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gpNebulaRight" cx="100%" cy="45%" r="42%">
      <stop offset="0%" stop-color="${t.nebulaRight}" stop-opacity="${t.isLight?"0.1":"0.2"}" />
      <stop offset="100%" stop-color="${t.nebulaRight}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="gpClip">
      <rect x="${r}" y="${r}" width="${i-r*2}" height="${$-r*2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${r}" y="${r}" width="${i-r*2}" height="${$-r*2}" rx="16" fill="url(#gpOuterBg)" stroke="${t.outerBorder}" stroke-width="1.4" />
  <g clip-path="url(#gpClip)">
    <rect x="0" y="0" width="${i}" height="${$}" fill="url(#gpNebulaTop)" />
    <rect x="0" y="0" width="${i}" height="${$}" fill="url(#gpNebulaBottom)" />
    <rect x="0" y="0" width="${i}" height="${$}" fill="url(#gpNebulaRight)" />
  </g>

  <!-- Header bar -->
  <text x="24" y="37" font-family="${n}" font-size="12" font-weight="700" letter-spacing="1.8" fill="${t.accent}">PROJECTS.LIST</text>
  <text x="160" y="37" font-family="${n}" font-size="11.5" fill="${t.inkMuted}">./projects.sh --all</text>
  <text x="${i-24}" y="37" text-anchor="end" font-family="${n}" font-size="11.5" fill="${t.inkSubtle}">${a.length} ${a.length===1?"project":"projects"}</text>
  <line x1="22" y1="50" x2="${i-22}" y2="50" stroke="${t.divider}" stroke-width="1" />

  ${p}
</svg>`}function go(e){let t=le(e),i=860,r=2,a=e.genres.slice(0,5),o=30,l=20,s=88+a.length*o+14,f=s+l*2,g=308,h=496,d=a.map(($,x)=>{let p=l+86+x*o,y=Math.max(1,Math.min(100,$.percent)),m=Math.max(10,Math.round(y/100*h));return`<g transform="translate(0, ${p})">
      <circle cx="48" cy="-4" r="4.5" fill="${c($.color)}" />
      <text x="64" y="0" font-family="${C}" font-size="13.5" font-weight="700" fill="${t.inkPrimary}">${c(u($.name,16))}</text>
      <text x="284" y="0" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="700" fill="${c($.color)}">${y}%</text>
      <rect x="${g}" y="-9.5" width="${h}" height="9" rx="4.5" fill="${t.barTrack}" />
      <rect x="${g}" y="-9.5" width="${m}" height="9" rx="4.5" fill="${c($.color)}" />
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${f}" viewBox="0 0 ${i} ${f}" role="img" aria-label="Elements \u2014 Language Stack">
  <defs>
    <linearGradient id="geOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgA}" />
      <stop offset="100%" stop-color="${t.bgC}" />
    </linearGradient>
    <radialGradient id="geNebulaTop" cx="18%" cy="0%" r="55%">
      <stop offset="0%" stop-color="${t.nebulaTop}" stop-opacity="${t.isLight?"0.14":"0.32"}" />
      <stop offset="100%" stop-color="${t.nebulaTop}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="geNebulaBottom" cx="62%" cy="100%" r="52%">
      <stop offset="0%" stop-color="${t.nebulaBottom}" stop-opacity="${t.isLight?"0.12":"0.26"}" />
      <stop offset="100%" stop-color="${t.nebulaBottom}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="geNebulaRight" cx="98%" cy="55%" r="42%">
      <stop offset="0%" stop-color="${t.nebulaElemRight}" stop-opacity="${t.isLight?"0.1":"0.22"}" />
      <stop offset="100%" stop-color="${t.nebulaElemRight}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="geClip">
      <rect x="${r}" y="${r}" width="${i-r*2}" height="${f-r*2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${r}" y="${r}" width="${i-r*2}" height="${f-r*2}" rx="16" fill="url(#geOuterBg)" stroke="${t.outerBorder}" stroke-width="1.4" />
  <g clip-path="url(#geClip)">
    <rect x="0" y="0" width="${i}" height="${f}" fill="url(#geNebulaTop)" />
    <rect x="0" y="0" width="${i}" height="${f}" fill="url(#geNebulaBottom)" />
    <rect x="0" y="0" width="${i}" height="${f}" fill="url(#geNebulaRight)" />
  </g>

  <!-- Inner cosmic glass panel -->
  <rect x="22" y="${l}" width="${i-44}" height="${s}" rx="12" fill="${t.panelBg}" fill-opacity="0.88" stroke="${t.divider}" stroke-width="1.2" />

  <text x="42" y="${l+34}" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">Language Stack</text>
  <text x="42" y="${l+54}" font-family="${C}" font-size="12" font-weight="600" fill="${t.inkMuted}">Repository-weighted technologies</text>
  <text x="${i-42}" y="${l+34}" text-anchor="end" font-family="${n}" font-size="12" font-weight="600" fill="${t.accent}">&gt; stack.scan _</text>

  ${d}
</svg>`}function $o(e){let t=le(e),i=860,r=132,a=2,o=`@${u(e.username||"username",20)}`,l=Math.max(196,o.length*9+110),s=(i-l)/2;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Transmission \u2014 ${c(o)}">
  <defs>
    <linearGradient id="gtOuterBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgA}" />
      <stop offset="100%" stop-color="${t.bgC}" />
    </linearGradient>
    <radialGradient id="gtNebulaTop" cx="22%" cy="0%" r="55%">
      <stop offset="0%" stop-color="${t.nebulaTop}" stop-opacity="${t.isLight?"0.14":"0.32"}" />
      <stop offset="100%" stop-color="${t.nebulaTop}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="gtNebulaBottom" cx="62%" cy="100%" r="52%">
      <stop offset="0%" stop-color="${t.nebulaBottom}" stop-opacity="${t.isLight?"0.12":"0.24"}" />
      <stop offset="100%" stop-color="${t.nebulaBottom}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="gtPillBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.pillBorderA}" stop-opacity="0.85" />
      <stop offset="50%" stop-color="${t.pillBorderB}" stop-opacity="0.6" />
      <stop offset="100%" stop-color="${t.pillBorderC}" stop-opacity="0.45" />
    </linearGradient>
    <clipPath id="gtClip">
      <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="16" />
    </clipPath>
  </defs>

  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="16" fill="url(#gtOuterBg)" stroke="${t.outerBorder}" stroke-width="1.4" />
  <g clip-path="url(#gtClip)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#gtNebulaTop)" />
    <rect x="0" y="0" width="${i}" height="${r}" fill="url(#gtNebulaBottom)" />
  </g>

  <rect x="22" y="20" width="${i-44}" height="${r-40}" rx="12" fill="${t.panelBg}" fill-opacity="0.88" stroke="${t.divider}" stroke-width="1.2" />

  <!-- Glowing Transmission Pill -->
  <g transform="translate(${s.toFixed(1)}, 40)">
    <rect x="0" y="0" width="${l}" height="52" rx="26" fill="${t.pillBg}" stroke="url(#gtPillBorder)" stroke-width="1.5" />
    <circle cx="28" cy="26" r="14" fill="${t.pillCircleBg}" stroke="${t.pillCircleBorder}" stroke-width="1" />
    <text x="28" y="30.5" text-anchor="middle" font-family="${C}" font-size="13" font-weight="800" fill="${t.inkPrimary}">G</text>
    <text x="52" y="22" font-family="${n}" font-size="10" font-weight="600" fill="${t.accentMuted}">GitHub</text>
    <text x="52" y="38" font-family="${C}" font-size="14" font-weight="800" fill="${t.inkPrimary}">${c(o)}</text>
  </g>
</svg>`}function Ri(e){return{"galaxy-hero.svg":Ii(e),"galaxy-projects.svg":ho(e),"galaxy-elements.svg":go(e),"galaxy-transmission.svg":$o(e)}}var yt="'Cinzel', 'Palatino Linotype', Georgia, 'Times New Roman', serif";function Ft(e){return e.grimoireStyleId==="parchment-ink"?{isParchment:!0,bg:"#efe7d6",surface:"#e6dcc6",surfaceAlt:"#dcd0b6",border:"#8f7754",gold:"#8c6525",ember:"#9e3832",mana:"#325d7a",ink:"#211a14",inkMuted:"#4e4237",inkSubtle:"#786959",barTrack:"#d4c7ac",heat:["#e2d7c0","#cbb68e","#b58d52","#9e5038","#7d2828"]}:{isParchment:!1,bg:"#111015",surface:"#191720",surfaceAlt:"#221f2b",border:"#473d2c",gold:"#c8a45d",ember:"#b84b47",mana:"#5c8cb8",ink:"#eae3d4",inkMuted:"#a69d8e",inkSubtle:"#70685d",barTrack:"#262230",heat:["#1a1821","#3b2e26","#6e4e2f","#a67b3e","#c95449"]}}function xo(e,t,i){return`<g stroke="${i}" stroke-width="1.2" fill="none" opacity="0.7">
    <path d="M 14,34 L 14,14 L 34,14" />
    <path d="M 20,28 L 20,20 L 28,20" />
    <path d="M ${e-34},14 L ${e-14},14 L ${e-14},34" />
    <path d="M ${e-28},20 L ${e-20},20 L ${e-20},28" />
    <path d="M 14,${t-34} L 14,${t-14} L 34,${t-14}" />
    <path d="M 20,${t-28} L 20,${t-20} L 28,${t-20}" />
    <path d="M ${e-34},${t-14} L ${e-14},${t-14} L ${e-14},${t-34}" />
    <path d="M ${e-28},${t-20} L ${e-20},${t-20} L ${e-20},${t-28}" />
  </g>`}function po(e,t,i,r){let a=e%4;return a===0?`<g transform="translate(${t}, ${i})" stroke="${r}" stroke-width="1.5" fill="none">
      <line x1="9" y1="1" x2="9" y2="17" />
      <line x1="4" y1="12" x2="14" y2="12" />
      <polygon points="9,1 12,5 9,6.5 6,5" fill="${r}" stroke="none" />
    </g>`:a===1?`<g transform="translate(${t}, ${i})" stroke="${r}" stroke-width="1.4" fill="none">
      <polygon points="9,1 15,9 9,17 3,9" />
      <polygon points="9,5 12,9 9,13 6,9" fill="${r}" stroke="none" />
    </g>`:a===2?`<g transform="translate(${t}, ${i})" stroke="${r}" stroke-width="1.4" fill="none">
      <circle cx="9" cy="9" r="6.5" />
      <circle cx="9" cy="9" r="2.2" fill="${r}" stroke="none" />
      <line x1="9" y1="0" x2="9" y2="2.5" />
      <line x1="9" y1="15.5" x2="9" y2="18" />
    </g>`:`<g transform="translate(${t}, ${i})" stroke="${r}" stroke-width="1.4" fill="none">
    <path d="M 2,14 L 3,5 L 7,9 L 9,3 L 11,9 L 15,5 L 16,14 Z" />
  </g>`}function zi(e){let t=Ft(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"WANDERER").toUpperCase(),o=e.username.trim()||"wanderer",l=(e.role.trim()||"ARCANE SMITH").toUpperCase(),s=(e.location.trim()||"THE REALM").toUpperCase(),f=Math.max(1,Math.min(99,Math.floor(e.totalContributions/15)+e.yearsActive)),g=R(e.bio.trim()||"Forging resilient artifacts across ancient libraries and modern realms.",48,2),h=z(e.displayName,e.username),d=Math.min(96,48+e.repoCount*4),$=Math.min(94,40+(e.genres[0]?.percent||45)),x=Math.min(98,25+Math.round(e.totalContributions%200*.36)),p=a.length>14?26:32,y=e.animateReels?`<style>
    @keyframes runeOrbit {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .rune-ring { transform-origin: 686px 182px; animation: runeOrbit 32s linear infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} RPG Grimoire Hero">
  <defs>
    <clipPath id="grim-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="grim-medallion"><circle cx="686" cy="182" r="64" /></clipPath>
  </defs>
  ${y}

  <g clip-path="url(#grim-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="10" y="10" width="${i-20}" height="${r-20}" rx="8" fill="none" stroke="${t.border}" stroke-width="1.2" />
    ${xo(i,r,t.gold)}

    <!-- Top Codex Banner -->
    <text x="42" y="42" font-family="${n}" font-size="10" font-weight="700" letter-spacing="2" fill="${t.gold}">CODEX OF THE BUILDER \xB7 CHAPTER ${String(e.yearsActive||1).padStart(2,"0")}</text>
    <text x="818" y="42" text-anchor="end" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.4" fill="${t.ember}">LVL. ${f} // @${c(u(o.toUpperCase(),16))}</text>
    <line x1="42" y1="54" x2="818" y2="54" stroke="${t.border}" stroke-width="1" />

    <!-- Left Adventurer Title & Lore -->
    <text x="42" y="102" font-family="${yt}" font-size="${p}" font-weight="700" letter-spacing="1.4" fill="${t.ink}">${c(u(a,18))}</text>
    <text x="42" y="126" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.1" fill="${t.gold}">${c(u(l,16))}  \u25C6  ${c(u(s,14))}</text>

    <rect x="42" y="144" width="466" height="58" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="58" y="169" font-family="${C}" font-size="12.5" fill="${t.ink}">${c(g[0]||"")}</text>
    ${g[1]?`<text x="58" y="188" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(g[1])}</text>`:""}

    <!-- Classic RPG HP / MP / XP Status Bars -->
    <text x="42" y="226" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.ember}">VITALITY (HP)</text>
    <text x="508" y="226" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">${e.repoCount} QUESTS</text>
    <rect x="42" y="233" width="466" height="9" rx="2" fill="${t.barTrack}" stroke="${t.border}" stroke-width="0.9" />
    <rect x="43" y="234" width="${Math.round(d/100*464)}" height="7" rx="1.5" fill="${t.ember}" />

    <text x="42" y="262" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.mana}">ARCANA (MP)</text>
    <text x="508" y="262" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">${c(e.genres[0]?.name||"Magic").toUpperCase()}</text>
    <rect x="42" y="269" width="466" height="9" rx="2" fill="${t.barTrack}" stroke="${t.border}" stroke-width="0.9" />
    <rect x="43" y="270" width="${Math.round($/100*464)}" height="7" rx="1.5" fill="${t.mana}" />

    <text x="42" y="298" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.gold}">EXPERIENCE (XP)</text>
    <text x="508" y="298" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}">${e.totalContributions.toLocaleString()} XP</text>
    <rect x="42" y="305" width="466" height="9" rx="2" fill="${t.barTrack}" stroke="${t.border}" stroke-width="0.9" />
    <rect x="43" y="306" width="${Math.round(x/100*464)}" height="7" rx="1.5" fill="${t.gold}" />

    <!-- Footer Seal Row -->
    <text x="42" y="344" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">BONFIRE: <tspan fill="${t.ember}">${e.currentStreak}D</tspan>  \u25C6  RENOWN: <tspan fill="${t.gold}">\u2605 ${e.totalStars.toLocaleString()}</tspan>  \u25C6  PARTY: <tspan fill="${t.ink}">${e.followers.toLocaleString()}</tspan></text>

    <!-- Right Column: Rotating Arcane Rune Circle + Portrait Medallion -->
    <g class="${e.animateReels?"rune-ring":""}">
      <circle cx="686" cy="182" r="100" fill="none" stroke="${t.gold}" stroke-width="1" stroke-dasharray="10 6" opacity="0.55" />
      <circle cx="686" cy="182" r="88" fill="none" stroke="${t.border}" stroke-width="1.2" />
      <!-- Inscribed geometric octagon rune star -->
      <polygon points="686,84 755,113 784,182 755,251 686,280 617,251 588,182 617,113" fill="none" stroke="${t.gold}" stroke-width="0.9" opacity="0.4" />
      <circle cx="686" cy="84" r="3" fill="${t.gold}" />
      <circle cx="784" cy="182" r="3" fill="${t.gold}" />
      <circle cx="686" cy="280" r="3" fill="${t.gold}" />
      <circle cx="588" cy="182" r="3" fill="${t.gold}" />
    </g>

    <circle cx="686" cy="182" r="68" fill="${t.surface}" stroke="${t.gold}" stroke-width="2" />
    <g clip-path="url(#grim-medallion)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="622" y="118" width="128" height="128" preserveAspectRatio="xMidYMid slice" />`:`<rect x="622" y="118" width="128" height="128" fill="${t.surfaceAlt}" />
             <text x="686" y="194" text-anchor="middle" font-family="${yt}" font-size="34" font-weight="700" fill="${t.gold}">${c(h)}</text>`}
    </g>
    <!-- Bottom Crest Ribbon under Medallion -->
    <rect x="620" y="314" width="132" height="24" rx="4" fill="${t.surface}" stroke="${t.gold}" stroke-width="1.2" />
    <text x="686" y="330" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${t.gold}">RANK \xB7 ARCHMAGE</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function yo(e){let t=Ft(e),i=860,r=206,a=(e.displayName.trim()||e.username.trim()||"WANDERER").toUpperCase(),o=u(e.bio.trim()||"Keeper of open-source codices.",84),l=z(e.displayName,e.username),f=[{label:"QUESTS",value:e.repoCount.toLocaleString(),color:t.ink},{label:"RENOWN \u2605",value:e.totalStars.toLocaleString(),color:t.gold},{label:"XP EARNED",value:e.totalContributions.toLocaleString(),color:t.ember},{label:"PARTY",value:e.followers.toLocaleString(),color:t.mana}].map((g,h)=>{let d=168+h*169;return`<g>
        <rect x="${d}" y="130" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="150" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="172" font-family="${n}" font-size="16" font-weight="800" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Character Sheet">
  <defs>
    <clipPath id="grim-sh-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath>
    <clipPath id="grim-sh-av"><circle cx="88" cy="123" r="52" /></clipPath>
  </defs>
  <g clip-path="url(#grim-sh-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.surface}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.gold}">CHARACTER SHEET</text>
    <text x="196" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">// LORE &amp; ATTRIBUTES</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">@${c(e.username||"hero")}</text>

    <circle cx="88" cy="123" r="55" fill="${t.surface}" stroke="${t.gold}" stroke-width="1.8" />
    <g clip-path="url(#grim-sh-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="36" y="71" width="104" height="104" preserveAspectRatio="xMidYMid slice" />`:`<rect x="36" y="71" width="104" height="104" fill="${t.surfaceAlt}" />
             <text x="88" y="131" text-anchor="middle" font-family="${yt}" font-size="28" font-weight="700" fill="${t.gold}">${c(l)}</text>`}
    </g>

    <text x="168" y="88" font-family="${yt}" font-size="26" font-weight="700" letter-spacing="1.4" fill="${t.ink}">${c(u(a,24))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.ember}">${c((e.role||"Adventurer").toUpperCase())}</text>
    <text x="168" y="112" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function mo(e){let t=Ft(e),i=860,r=346,a=e.tracks.slice(0,4),o=["I","II","III","IV"],l=a.map((s,f)=>{let g=f%2,h=Math.floor(f/2),d=28+g*410,$=64+h*136,x=394,p=122,y=R(s.description||"Active guild quest inscribed in the codex.",46,2);return`<g>
        <rect x="${d}" y="${$}" width="${x}" height="${p}" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1.2" />
        ${po(f,d+16,$+12,t.gold)}
        <text x="${d+44}" y="${$+25}" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.5" fill="${t.gold}">QUEST ${o[f]}</text>
        <text x="${d+x-16}" y="${$+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.ember}">\u2605 ${s.stars.toLocaleString()}</text>
        <line x1="${d+16}" y1="${$+36}" x2="${d+x-16}" y2="${$+36}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${d+16}" y="${$+58}" font-family="${yt}" font-size="17" font-weight="700" fill="${t.ink}">${c(u(s.name,28))}</text>
        <text x="${d+16}" y="${$+77}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(y[0]||"")}</text>
        ${y[1]?`<text x="${d+16}" y="${$+93}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(y[1])}</text>`:""}

        <circle cx="${d+21}" cy="${$+109}" r="3.5" fill="${c(s.languageColor||t.gold)}" />
        <text x="${d+31}" y="${$+112.5}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.ink}">${c(u(s.language||"Rune",16))}</text>
        <text x="${d+x-16}" y="${$+112.5}" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" fill="${t.gold}">INSCRIBED</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="RPG Quest Board">
  <defs><clipPath id="grim-q-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#grim-q-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.surface}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.gold}">QUEST BOARD</text>
    <text x="156" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">// CHAPTERS I \u2014 IV</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.ember}">ACTIVE CONTRACTS</text>
    ${l}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function uo(e){let t=Ft(e),i=e.genres.slice(0,6),r=860,a=44,o=Math.max(180,72+i.length*a+18),l=["INT","DEX","ARC","STR","WIS","LCK"],s=i.map((f,g)=>{let h=62+g*a,d=Math.max(14,Math.round(f.percent/100*460)),$=g===0?t.gold:g===1?t.ember:g===2?t.mana:t.gold;return`<g>
        <rect x="28" y="${h}" width="804" height="36" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <rect x="38" y="${h+7}" width="44" height="22" rx="3" fill="${t.surfaceAlt}" stroke="${$}" stroke-width="1" />
        <text x="60" y="${h+21.5}" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="800" fill="${$}">${l[g%l.length]}</text>

        <text x="98" y="${h+22.5}" font-family="${yt}" font-size="14" font-weight="700" fill="${t.ink}">${c(u(f.name,16))}</text>
        <rect x="260" y="${h+12}" width="460" height="12" rx="2" fill="${t.barTrack}" stroke="${t.border}" stroke-width="0.9" />
        <rect x="261" y="${h+13}" width="${d}" height="10" rx="1.5" fill="${$}" opacity="0.9" />
        <text x="814" y="${h+22.5}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${f.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="RPG Attributes Language Mastery">
  <defs><clipPath id="grim-at-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#grim-at-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="42" fill="${t.surface}" />
    <line x1="0" y1="42" x2="${r}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.gold}">ATTRIBUTE TREE</text>
    <text x="184" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">// LANGUAGE MASTERY</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">RUNE AFFINITY</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function bo(e){let t=Ft(e),i=860,r=250,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=[];for(let f=0;f<26;f++){let g=o[f]||0,h=g/l;for(let d=0;d<7;d++){let $=(f*19+d*23+g*13)%100/100,x=0;if(g>0){let p=h*.72+$*.45;p>.92?x=4:p>.66?x=3:p>.42?x=2:p>.22&&(x=1)}s.push(`<rect x="${28+f*20}" y="${66+d*20}" width="15" height="15" rx="2" fill="${t.heat[x]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="RPG Campaign Chronicle">
  <defs><clipPath id="grim-ch-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" /></clipPath></defs>
  <g clip-path="url(#grim-ch-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.surface}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.gold}">CAMPAIGN CHRONICLE</text>
    <text x="218" y="26" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">// 26-WEEK RUNE LOG</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.ember}">BONFIRE LIT</text>

    ${s.join(`
`)}
    <text x="28" y="226" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">26 WEEKS OF EXPEDITIONS</text>

    <rect x="566" y="64" width="266" height="50" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="84" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">BONFIRE STREAK</text>
    <text x="816" y="97" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.ember}">${e.currentStreak}d</text>

    <rect x="566" y="120" width="266" height="50" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="140" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST QUEST</text>
    <text x="816" y="153" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.gold}">${e.longestStreak}d</text>

    <rect x="566" y="176" width="266" height="50" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="196" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">XP EARNED</text>
    <text x="816" y="209" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="12" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function Bi(e){return{"grimoire-hero.svg":zi(e),"grimoire-sheet.svg":yo(e),"grimoire-quests.svg":mo(e),"grimoire-attributes.svg":uo(e),"grimoire-chronicle.svg":bo(e)}}var gt="'Barlow Condensed', 'Impact', 'Arial Narrow', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";function Ht(e){return e.gtaViStyleId==="ocean-drive-day"?{isNight:!1,isLight:!0,bg:"#faf4ec",surface:"#fffdf9",surfaceAlt:"#f2e8dc",border:"#dcd0c0",borderAccent:"#d93d76",pink:"#d93d76",coral:"#d65f3e",gold:"#b87a14",cyan:"#0d8a9c",cash:"#15803d",ink:"#1a1c28",inkMuted:"#4c5268",inkSubtle:"#73798f",skyTop:"#bae4f2",skyMid1:"#dff1f7",skyMid2:"#fce2d8",skyHorizon:"#fbd3be",oceanTop:"#6ec4cf",oceanBottom:"#3e9fae",silhouette:"#1d3544",barTrack:"#e6dccf",heat:["#ede4d8","#f2b8c9","#e6789d","#d93d76","#0d8a9c"]}:e.gtaViStyleId==="leonida-night"?{isNight:!0,isLight:!1,bg:"#0e1018",surface:"#151824",surfaceAlt:"#1d2130",border:"#2a3044",borderAccent:"#5cb3c4",pink:"#c9648e",coral:"#c97b68",gold:"#d4ae6a",cyan:"#5cb3c4",cash:"#68b588",ink:"#ececf2",inkMuted:"#9ea5b8",inkSubtle:"#6d758a",skyTop:"#0a0c15",skyMid1:"#15192b",skyMid2:"#272442",skyHorizon:"#463252",oceanTop:"#111424",oceanBottom:"#0a0c14",silhouette:"#0b0d16",barTrack:"#222738",heat:["#171b29","#2b2e4d","#543c69","#8f5274","#5cb3c4"]}:{isNight:!1,isLight:!1,bg:"#14101c",surface:"#1c1626",surfaceAlt:"#241d31",border:"#342a44",borderAccent:"#c96b90",pink:"#d47096",coral:"#cf8264",gold:"#d9b16e",cyan:"#68b5c2",cash:"#6cb88a",ink:"#f1ecf2",inkMuted:"#b3a7bd",inkSubtle:"#7e738c",skyTop:"#161221",skyMid1:"#35233e",skyMid2:"#7a425b",skyHorizon:"#bf7d62",oceanTop:"#1b1528",oceanBottom:"#110e1a",silhouette:"#130e1c",barTrack:"#292138",heat:["#1f192b","#492e49","#7d465f","#b06d62","#d9ad6e"]}}function ke(e){let t=e.totalContributions+e.totalStars*8+e.repoCount*5+e.longestStreak*4;return t>=450?5:t>=220?4:t>=110?3:t>=45?2:1}function wo(e,t,i,r,a){let o=[];for(let l=0;l<10;l++){let s=l%2===0?i:i*.44,f=Math.PI/5*l-Math.PI/2;o.push(`${(e+s*Math.cos(f)).toFixed(1)},${(t+s*Math.sin(f)).toFixed(1)}`)}return`<polygon points="${o.join(" ")}" fill="${r}"${a?` stroke="${a}" stroke-width="1"`:""} />`}function Ce(e,t,i,r,a,o,l,s){return Array.from({length:5},(f,g)=>{let h=g<i;return`<g${s&&h?` class="gta-star star-${g%2}"`:""}>${wo(e+g*a,t,r,h?o:l)}</g>`}).join("")}function Ei(e,t,i,r,a,o){return`<g transform="translate(${e}, ${t}) scale(${i*(r?-1:1)}, ${i})">
    <!-- Gently curved trunk -->
    <path d="M 0,0 Q 12,-58 34,-118 L 27,-120 Q 5,-60 -8,0 Z" fill="${a}" />
    <!-- Swaying palm crown -->
    <g class="${o}" style="transform-origin: 31px -118px;">
      <path d="M 31,-118 Q 62,-142 94,-126 Q 62,-124 31,-114 Z" fill="${a}" />
      <path d="M 31,-118 Q 70,-116 96,-94 Q 62,-104 30,-113 Z" fill="${a}" />
      <path d="M 31,-118 Q 52,-154 72,-160 Q 50,-140 31,-115 Z" fill="${a}" />
      <path d="M 31,-118 Q 8,-154 -22,-144 Q 6,-136 29,-115 Z" fill="${a}" />
      <path d="M 31,-118 Q -8,-134 -36,-110 Q -2,-116 29,-114 Z" fill="${a}" />
      <path d="M 31,-118 Q 4,-104 -18,-80 Q 10,-96 30,-113 Z" fill="${a}" />
    </g>
  </g>`}function Ni(e,t,i,r,a){return`<g stroke="${a}" stroke-width="1.15" fill="none" opacity="0.42">
    <path d="M ${e},${t+12} L ${e},${t} L ${e+12},${t}" />
    <path d="M ${e+i-12},${t} L ${e+i},${t} L ${e+i},${t+12}" />
    <path d="M ${e},${t+r-12} L ${e},${t+r} L ${e+12},${t+r}" />
    <path d="M ${e+i-12},${t+r} L ${e+i},${t+r} L ${e+i},${t+r-12}" />
  </g>`}function Oi(e,t,i,r,a,o,l){let s=e+i/2,f=t+r/2;return`<g>
    <rect x="${e}" y="${t}" width="${i}" height="${r}" fill="url(#${l})" />
    <!-- Retro sun disc inside fallback -->
    <circle cx="${s}" cy="${f-4}" r="${Math.min(i,r)*.3}" fill="${o.gold}" opacity="0.85" />
    <rect x="${e}" y="${f+14}" width="${i}" height="4" fill="${o.surface}" opacity="0.55" />
    <rect x="${e}" y="${f+24}" width="${i}" height="5" fill="${o.surface}" opacity="0.65" />
    <!-- Silhouette palm hint -->
    <path d="M ${e+i*.14},${t+r} Q ${e+i*.24},${t+r*.65} ${e+i*.34},${t+r*.42}" stroke="${o.silhouette}" stroke-width="5" fill="none" />
    <text x="${s}" y="${f+12}" text-anchor="middle" font-family="${gt}" font-size="${Math.round(Math.min(i,r)*.34)}" font-weight="900" letter-spacing="3" fill="${o.silhouette}" stroke="#ffffff" stroke-width="1.2">${c(a)}</text>
  </g>`}function Di(e){let t=Ht(e),i=860,r=376,a=(e.displayName.trim()||e.username.trim()||"LEONIDA").toUpperCase(),o=(e.username.trim()||"vice").toUpperCase(),l=(e.role.trim()||"DEVELOPER").toUpperCase(),s=(e.location.trim()||"VICE CITY").toUpperCase(),f=R(e.bio.trim()||"Cruising Ocean Drive shipping clean TypeScript builds.",52,2),g=ke(e),h=e.tracks[0]?.name||"vice-city-os",d=e.genres[0]?.name||"TypeScript",$=Math.max(1500,e.totalContributions*250+e.totalStars*1e3),x=z(e.displayName,e.username),p=e.animateReels?`<style>
    @keyframes palmSwayL {
      0%, 100% { transform: rotate(-2.2deg); }
      50% { transform: rotate(2.8deg); }
    }
    @keyframes palmSwayR {
      0%, 100% { transform: rotate(2.4deg); }
      50% { transform: rotate(-2.6deg); }
    }
    @keyframes cruiserStreak {
      0% { transform: translateX(-220px); opacity: 0; }
      15% { opacity: 0.95; }
      85% { opacity: 0.95; }
      100% { transform: translateX(920px); opacity: 0; }
    }
    @keyframes starPulse {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    @keyframes eqBounce {
      0%, 100% { transform: scaleY(0.45); }
      50% { transform: scaleY(1); }
    }
    .palm-l { animation: palmSwayL 6.4s ease-in-out infinite; }
    .palm-r { animation: palmSwayR 7.2s ease-in-out infinite; }
    .cruiser { animation: cruiserStreak 4.8s linear infinite; }
    .star-0 { animation: starPulse 2.2s ease-in-out 0s infinite; }
    .star-1 { animation: starPulse 2.2s ease-in-out 0.6s infinite; }
    .eq-1 { transform-origin: 492px 326px; animation: eqBounce 1.1s ease-in-out 0s infinite; }
    .eq-2 { transform-origin: 499px 326px; animation: eqBounce 0.9s ease-in-out 0.25s infinite; }
    .eq-3 { transform-origin: 506px 326px; animation: eqBounce 1.25s ease-in-out 0.5s infinite; }
  </style>`:"",y=[{x:112,w:34,h:66,accent:t.pink},{x:150,w:28,h:48,accent:t.cyan},{x:184,w:42,h:82,accent:t.gold},{x:232,w:30,h:56,accent:t.pink},{x:270,w:38,h:72,accent:t.cyan},{x:314,w:26,h:44,accent:t.coral},{x:482,w:36,h:78,accent:t.pink},{x:522,w:28,h:52,accent:t.cyan}].map(b=>{let w=252-b.h,S=[];for(let v=w+10;v<244;v+=11)for(let k=b.x+6;k<b.x+b.w-6;k+=8)S.push(`<rect x="${k}" y="${v}" width="3.5" height="5" fill="${b.accent}" opacity="0.3" />`);return`<g>
        <rect x="${b.x}" y="${w}" width="${b.w}" height="${b.h}" fill="${t.silhouette}" />
        <rect x="${b.x}" y="${w}" width="${b.w}" height="1.8" fill="${b.accent}" opacity="0.5" />
        ${S.join("")}
      </g>`}).join(""),m=[{x:382,y:272,w:112,h:3,c:t.gold},{x:396,y:282,w:84,h:2.5,c:t.coral},{x:408,y:292,w:60,h:2.5,c:t.pink},{x:416,y:303,w:44,h:2,c:t.cyan},{x:184,y:276,w:38,h:2,c:t.pink},{x:272,y:286,w:32,h:2,c:t.cyan}].map(b=>`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="1" fill="${b.c}" opacity="0.55" />`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} GTA Vice City Hero">
  <defs>
    <clipPath id="gta-hero-outer">
      <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" />
    </clipPath>
    <clipPath id="gta-sun-clip">
      <rect x="340" y="96" width="200" height="156" />
    </clipPath>
    <clipPath id="gta-portrait-clip">
      <rect x="572" y="84" width="240" height="170" rx="6" />
    </clipPath>
    <linearGradient id="gta-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.skyTop}" />
      <stop offset="38%" stop-color="${t.skyMid1}" />
      <stop offset="74%" stop-color="${t.skyMid2}" />
      <stop offset="100%" stop-color="${t.skyHorizon}" />
    </linearGradient>
    <linearGradient id="gta-sun" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.gold}" />
      <stop offset="55%" stop-color="${t.coral}" />
      <stop offset="100%" stop-color="${t.pink}" />
    </linearGradient>
    <linearGradient id="gta-ocean" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.oceanTop}" />
      <stop offset="100%" stop-color="${t.oceanBottom}" />
    </linearGradient>
    <linearGradient id="gta-vi-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.gold}" />
      <stop offset="50%" stop-color="${t.pink}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
    <linearGradient id="gta-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.pink}" />
      <stop offset="50%" stop-color="${t.coral}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>
  ${p}

  <g clip-path="url(#gta-hero-outer)">
    <!-- Sky & Ocean -->
    <rect x="0" y="0" width="${i}" height="254" fill="url(#gta-sky)" />
    <rect x="0" y="254" width="${i}" height="${r-254}" fill="url(#gta-ocean)" />

    <!-- Stars in upper twilight sky (dark styles only) -->
    ${t.isLight?"":`<circle cx="96" cy="56" r="1.2" fill="#ffffff" opacity="0.65" />
    <circle cx="218" cy="48" r="1" fill="${t.cyan}" opacity="0.7" />
    <circle cx="348" cy="64" r="1.3" fill="#ffffff" opacity="0.6" />
    <circle cx="496" cy="52" r="1.1" fill="${t.gold}" opacity="0.7" />
    <circle cx="628" cy="46" r="1" fill="#ffffff" opacity="0.55" />`}

    <!-- Retro Striped Sunset Sun -->
    <g clip-path="url(#gta-sun-clip)">
      <circle cx="438" cy="198" r="72" fill="url(#gta-sun)" />
      <rect x="355" y="204" width="166" height="4" fill="${t.skyMid2}" />
      <rect x="355" y="216" width="166" height="5.5" fill="${t.skyMid2}" />
      <rect x="355" y="230" width="166" height="7" fill="${t.skyHorizon}" />
      <rect x="355" y="244" width="166" height="8" fill="${t.skyHorizon}" />
    </g>

    <!-- Ocean Drive Art Deco Skyline -->
    ${y}

    <!-- Beachfront Causeway & Ocean Shimmer -->
    <rect x="0" y="252" width="${i}" height="12" fill="${t.silhouette}" />
    <line x1="0" y1="252" x2="${i}" y2="252" stroke="${t.pink}" stroke-width="1.4" opacity="0.8" />
    ${m}

    <!-- Animated Neon Sports Car Light Streak on Ocean Drive -->
    <g class="${e.animateReels?"cruiser":""}">
      <rect x="0" y="256" width="120" height="3" rx="1.5" fill="${t.pink}" />
      <rect x="92" y="256" width="32" height="3" rx="1.5" fill="${t.cyan}" />
    </g>

    <!-- Swaying Coconut Palm Silhouettes -->
    ${Ei(28,376,1.32,!1,t.silhouette,e.animateReels?"palm-l":"")}
    ${Ei(836,376,1.22,!0,t.silhouette,e.animateReels?"palm-r":"")}

    <!-- Top Vice City HUD Strip -->
    <rect x="0" y="0" width="${i}" height="42" fill="${t.isLight?t.surface:t.silhouette}" fill-opacity="${t.isLight?"0.92":"0.78"}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="url(#gta-border-grad)" stroke-width="1.2" opacity="0.75" />
    <rect x="28" y="13" width="4" height="16" fill="${t.pink}" />
    <text x="40" y="25" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">WELCOME TO LEONIDA</text>
    <text x="220" y="25" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.cyan}">// VICE CITY \xB7 GTA</text>

    <!-- 5-Star Wanted Level Top Right -->
    <text x="708" y="25" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.inkMuted}">WANTED</text>
    ${Ce(724,21,g,7.5,22,t.gold,t.isLight?"#dfd4c6":"#3c2c57",e.animateReels)}

    <!-- Left Foreground: Oversized GTA Emblem + Identity -->
    <text x="32" y="152" font-family="${gt}" font-size="112" font-weight="900" letter-spacing="6" fill="url(#gta-vi-grad)" opacity="0.13">GTA</text>

    <!-- Sharp shadow + Crisp Display Name -->
    <text x="36" y="114" font-family="${gt}" font-size="${a.length>15?34:40}" font-weight="900" letter-spacing="1.8" fill="${t.isLight?"#ffffff":t.silhouette}" opacity="${t.isLight?"0.75":"1"}">${c(u(a,20))}</text>
    <text x="34" y="112" font-family="${gt}" font-size="${a.length>15?34:40}" font-weight="900" letter-spacing="1.8" fill="${t.ink}">${c(u(a,20))}</text>

    <text x="34" y="136" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.1" fill="${t.cyan}">@${c(u(o,15))} \xB7 ${c(u(l,15))} \xB7 ${c(u(s,13))}</text>

    <!-- Bio Card Panel -->
    <rect x="34" y="152" width="490" height="58" rx="8" fill="${t.isLight?t.surface:t.silhouette}" fill-opacity="${t.isLight?"0.94":"0.84"}" stroke="${t.border}" stroke-width="1" />
    <rect x="34" y="160" width="3.5" height="42" rx="1.5" fill="${t.pink}" opacity="0.85" />
    <text x="50" y="176" font-family="${C}" font-size="12.5" font-weight="500" fill="${t.ink}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="50" y="195" font-family="${C}" font-size="12.5" font-weight="500" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Vice Radio / Active Heist Bottom HUD -->
    <rect x="34" y="284" width="490" height="64" rx="9" fill="${t.surface}" fill-opacity="0.94" stroke="${t.border}" stroke-width="1.1" />
    <rect x="34" y="284" width="490" height="2" rx="1" fill="url(#gta-border-grad)" opacity="0.65" />
    <text x="50" y="305" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.4" fill="${t.pink}">VICE FM 98.4 // FEATURED HEIST <tspan fill="${t.cyan}">[${c(u(d.toUpperCase(),11))}]</tspan></text>
    <text x="50" y="328" font-family="${gt}" font-size="20" font-weight="800" letter-spacing="1" fill="${t.ink}">${c(u(h.toUpperCase(),24))}</text>

    <!-- Classic GTA Cash Balance -->
    <text x="478" y="305" text-anchor="end" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">BANK</text>
    <text x="478" y="328" text-anchor="end" font-family="${n}" font-size="15" font-weight="800" fill="${t.cash}">$${$.toLocaleString()}</text>

    <!-- Animated Vice Radio EQ Bars -->
    <rect class="${e.animateReels?"eq-1":""}" x="490" y="304" width="4" height="22" rx="1.5" fill="${t.pink}" opacity="0.85" />
    <rect class="${e.animateReels?"eq-2":""}" x="497" y="298" width="4" height="28" rx="1.5" fill="${t.coral}" opacity="0.85" />
    <rect class="${e.animateReels?"eq-3":""}" x="504" y="308" width="4" height="18" rx="1.5" fill="${t.cyan}" opacity="0.85" />

    <!-- Right Foreground: Character Postcard / Mugshot Frame -->
    <rect x="556" y="68" width="272" height="280" rx="10" fill="${t.surface}" fill-opacity="0.95" stroke="${t.border}" stroke-width="1.4" />
    ${Ni(562,74,260,268,t.cyan)}

    <g clip-path="url(#gta-portrait-clip)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="572" y="84" width="240" height="170" preserveAspectRatio="xMidYMid slice" />`:Oi(572,84,240,170,x,t,"gta-sky")}
      <!-- Bottom overlay ribbon inside portrait -->
      <rect x="572" y="228" width="240" height="26" fill="${t.isLight?t.surface:t.silhouette}" fill-opacity="${t.isLight?"0.92":"0.82"}" />
      <text x="584" y="245" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${t.gold}">LEONIDA</text>
      <text x="800" y="245" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${t.cyan}">YR.${String(e.yearsActive||1).padStart(2,"0")}</text>
    </g>
    <rect x="572" y="84" width="240" height="170" rx="6" fill="none" stroke="${t.border}" stroke-width="1.2" />

    <!-- 3 Bottom Character Stat Chips -->
    <rect x="572" y="268" width="74" height="64" rx="6" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="1" />
    <text x="609" y="288" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.inkSubtle}">JOBS</text>
    <text x="609" y="316" text-anchor="middle" font-family="${n}" font-size="16" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <rect x="655" y="268" width="74" height="64" rx="6" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="1" />
    <text x="692" y="288" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.inkSubtle}">RESPECT</text>
    <text x="692" y="316" text-anchor="middle" font-family="${n}" font-size="16" font-weight="800" fill="${t.gold}">${e.totalStars.toLocaleString()}</text>

    <rect x="738" y="268" width="74" height="64" rx="6" fill="${t.surfaceAlt}" stroke="${t.border}" stroke-width="1" />
    <text x="775" y="288" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${t.inkSubtle}">CREW</text>
    <text x="775" y="316" text-anchor="middle" font-family="${n}" font-size="16" font-weight="800" fill="${t.cyan}">${e.followers.toLocaleString()}</text>
  </g>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function ko(e){let t=Ht(e),i=860,r=206,a=(e.displayName.trim()||e.username.trim()||"LEONIDA").toUpperCase(),o=(e.username.trim()||"vice").toUpperCase(),l=(e.role.trim()||"DEVELOPER").toUpperCase(),s=(e.location.trim()||"VICE CITY").toUpperCase(),f=u(e.bio.trim()||"Building high-octane apps from Leonida to the world.",84),g=ke(e),h=z(e.displayName,e.username),$=[{label:"JOBS",value:e.repoCount.toLocaleString(),color:t.ink,accent:t.pink},{label:"RESPECT \u2605",value:e.totalStars.toLocaleString(),color:t.gold,accent:t.gold},{label:"SCORE",value:e.totalContributions.toLocaleString(),color:t.cyan,accent:t.cyan},{label:"CREW",value:e.followers.toLocaleString(),color:t.cash,accent:t.cash}].map((x,p)=>{let y=168+p*169,m=130;return`<g>
        <rect x="${y}" y="${m}" width="157" height="52" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <rect x="${y}" y="${m+8}" width="3.5" height="36" rx="1.5" fill="${x.accent}" />
        <text x="${y+14}" y="${m+21}" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">${x.label}</text>
        <text x="${y+14}" y="${m+42}" font-family="${n}" font-size="16" font-weight="800" fill="${x.color}">${x.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Leonida State ID">
  <defs>
    <clipPath id="gta-dossier-outer">
      <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" />
    </clipPath>
    <clipPath id="gta-dossier-avatar">
      <rect x="28" y="64" width="118" height="118" rx="8" />
    </clipPath>
    <linearGradient id="gta-d-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.skyMid1}" />
      <stop offset="100%" stop-color="${t.skyHorizon}" />
    </linearGradient>
    <linearGradient id="gta-d-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.pink}" />
      <stop offset="50%" stop-color="${t.coral}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>

  <g clip-path="url(#gta-dossier-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="${i}" height="3" fill="url(#gta-d-grad)" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">LEONIDA STATE ID</text>
    <text x="190" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.pink}">// VICE CITY DOSSIER</text>
    ${Ce(732,23,g,6.5,20,t.gold,t.isLight?t.barTrack:"#382452",!1)}

    <!-- Portrait -->
    <g clip-path="url(#gta-dossier-avatar)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`:Oi(28,64,118,118,h,t,"gta-d-sky")}
    </g>
    <rect x="28" y="64" width="118" height="118" rx="8" fill="none" stroke="${t.border}" stroke-width="1.5" />
    <rect x="28" y="164" width="76" height="18" rx="3" fill="${t.pink}" opacity="0.9" />
    <text x="66" y="176.5" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="800" letter-spacing="1.1" fill="#ffffff">VERIFIED</text>

    <!-- Identity & Bio -->
    <text x="168" y="88" font-family="${gt}" font-size="28" font-weight="900" letter-spacing="1.8" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="85" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${t.cyan}">@${c(u(o,14))} \xB7 ${c(u(l,12))} \xB7 ${c(u(s,12))}</text>
    <text x="168" y="112" font-family="${C}" font-size="12.5" font-weight="500" fill="${t.inkMuted}">${c(f)}</text>

    ${$}
  </g>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function Co(e){let t=Ht(e),i=860,r=346,a=e.tracks.slice(0,4),o=["OCEAN BEACH","VICE POINT","STARFISH ISL","LEONIDA KEYS"],l=[t.pink,t.cyan,t.coral,t.gold],s=a.map((f,g)=>{let h=g%2,d=Math.floor(g/2),$=28+h*410,x=66+d*136,p=394,y=122,m=l[g%4],b=o[g%4],w=R(f.description||"High-stakes open-source Vice City build.",48,2);return`<g>
        <rect x="${$}" y="${x}" width="${p}" height="${y}" rx="9" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        <rect x="${$}" y="${x}" width="${p}" height="2" rx="1" fill="${m}" opacity="0.7" />
        ${Ni($+5,x+6,p-10,y-11,m)}

        <text x="${$+18}" y="${x+26}" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.5" fill="${m}">HEIST 0${g+1} // ${b}</text>
        <text x="${$+p-18}" y="${x+26}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.gold}">\u2605 ${f.stars.toLocaleString()}</text>
        <line x1="${$+18}" y1="${x+35}" x2="${$+p-18}" y2="${x+35}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${$+18}" y="${x+57}" font-family="${gt}" font-size="20" font-weight="800" letter-spacing="1" fill="${t.ink}">${c(u(f.name.toUpperCase(),28))}</text>
        <text x="${$+18}" y="${x+77}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(w[0]||"")}</text>
        ${w[1]?`<text x="${$+18}" y="${x+93}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(w[1])}</text>`:""}

        <circle cx="${$+22}" cy="${x+109}" r="3.5" fill="${c(f.languageColor||m)}" />
        <text x="${$+32}" y="${x+112.5}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="0.9" fill="${t.ink}">${c(u(f.language||"CODE",16).toUpperCase())}</text>
        <text x="${$+p-18}" y="${x+112.5}" text-anchor="end" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${t.cash}">PAYOUT READY</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="GTA Active Heists">
  <defs>
    <clipPath id="gta-heists-outer">
      <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" />
    </clipPath>
    <linearGradient id="gta-h-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.pink}" />
      <stop offset="50%" stop-color="${t.coral}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>

  <g clip-path="url(#gta-heists-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="${i}" height="3" fill="url(#gta-h-grad)" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">ACTIVE HEISTS</text>
    <text x="166" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.pink}">// JOB 01 \u2014 04</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.cyan}">LEONIDA DISTRICTS</text>

    ${s}
  </g>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function So(e){let t=Ht(e),i=e.genres.slice(0,6),r=860,a=44,o=Math.max(180,74+i.length*a+18),l=["CODING","HACKING","DRIVING","STEALTH","STAMINA","LUCK"],s=e.animateReels?`<style>
    @keyframes gtaStatGlow {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .gta-tip { animation: gtaStatGlow 2.1s ease-in-out infinite; }
  </style>`:"",f=i.map((g,h)=>{let d=64+h*a,$=l[h%l.length],x=h===0?t.pink:h===1?t.cyan:h===2?t.coral:g.color||t.gold,p=10,y=Math.max(1,Math.min(p,Math.round(g.percent/10))),m=g.percent>=45?"MAX":g.percent>=20?"PRO":"VET",b=Array.from({length:p},(w,S)=>{let v=264+S*46,k=d+11.5,M=S<y;return`<rect class="${S===y-1?"gta-tip":""}" x="${v}" y="${k}" width="41" height="13" rx="2" fill="${M?x:t.barTrack}" opacity="${M?"0.94":"0.7"}" />`}).join("");return`<g>
        <rect x="28" y="${d}" width="804" height="36" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <rect x="36" y="${d+7}" width="72" height="22" rx="4" fill="${t.surfaceAlt}" stroke="${x}" stroke-width="1" />
        <text x="72" y="${d+21.5}" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${x}">${$}</text>

        <text x="122" y="${d+22.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(g.name,14))}</text>

        ${b}

        <text x="768" y="${d+22.5}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${g.percent}%</text>
        <text x="818" y="${d+22.5}" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1" fill="${t.gold}">${m}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="GTA Character Skills">
  <defs>
    <clipPath id="gta-skills-outer">
      <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="14" />
    </clipPath>
    <linearGradient id="gta-s-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.pink}" />
      <stop offset="50%" stop-color="${t.coral}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>
  ${s}

  <g clip-path="url(#gta-skills-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="${r}" height="3" fill="url(#gta-s-grad)" />
    <line x1="0" y1="44" x2="${r}" y2="44" stroke="${t.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">CHARACTER SKILLS</text>
    <text x="196" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.pink}">// LANGUAGE STAT BARS</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.cyan}">10-SEGMENT METERS</text>

    ${f}
  </g>

  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function vo(e){let t=Ht(e),i=860,r=252,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=ke(e),f=[];for(let d=0;d<26;d++){let $=o[d]||0,x=$/l;for(let p=0;p<7;p++){let y=(d*19+p*29+$*11)%100/100,m=0;if($>0){let v=x*.72+y*.45;v>.92?m=4:v>.66?m=3:v>.42?m=2:v>.22&&(m=1)}let b=28+d*20,w=68+p*20,S=m===4&&e.animateReels;f.push(`<rect class="${S?"gta-peak":""}" x="${b}" y="${w}" width="15.5" height="15.5" rx="3" fill="${t.heat[m]}" />`)}}let g=t.heat.map((d,$)=>`<rect x="${404+$*17}" y="217" width="12" height="12" rx="2.5" fill="${d}" />`).join(""),h=e.animateReels?`<style>
    @keyframes gtaPeakPulse {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 1; }
    }
    .gta-peak { animation: gtaPeakPulse 2.3s ease-in-out infinite; }
    .star-0 { animation: gtaPeakPulse 2s ease-in-out 0s infinite; }
    .star-1 { animation: gtaPeakPulse 2s ease-in-out 0.55s infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="GTA Vice Heat Log">
  <defs>
    <clipPath id="gta-wanted-outer">
      <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" />
    </clipPath>
    <linearGradient id="gta-w-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.pink}" />
      <stop offset="50%" stop-color="${t.coral}" />
      <stop offset="100%" stop-color="${t.cyan}" />
    </linearGradient>
  </defs>
  ${h}

  <g clip-path="url(#gta-wanted-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="44" fill="${t.surface}" />
    <rect x="0" y="0" width="${i}" height="3" fill="url(#gta-w-grad)" />
    <line x1="0" y1="44" x2="${i}" y2="44" stroke="${t.border}" stroke-width="1" />

    <text x="28" y="27" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">VICE HEAT LOG</text>
    <text x="172" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.pink}">// 26-WEEK ACTIVITY</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.gold}">LEONIDA PD FEED</text>

    ${f.join(`
`)}

    <text x="28" y="227" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">26 WEEKS AGO</text>
    <text x="394" y="227" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">COOL</text>
    ${g}
    <text x="494" y="227" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1" fill="${t.gold}">5-STAR</text>

    <!-- Right Column: Wanted Level Showcase -->
    <rect x="566" y="66" width="266" height="72" rx="9" fill="${t.surface}" stroke="${t.border}" stroke-width="1.2" />
    <rect x="566" y="66" width="266" height="3" rx="1.5" fill="url(#gta-w-grad)" />
    <text x="582" y="88" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.6" fill="${t.inkSubtle}">WANTED LEVEL</text>
    <text x="816" y="88" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1" fill="${t.pink}">HEAT ${s}/5</text>
    ${Ce(600,114,s,11.5,48,t.gold,t.barTrack,e.animateReels)}

    <!-- 3 Vice Activity Stat Tiles -->
    <rect x="566" y="150" width="84" height="78" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="576" y="168" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">HOT</text>
    <text x="576" y="179" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">STREAK</text>
    <text x="576" y="212" font-family="${n}" font-size="20" font-weight="800" fill="${t.pink}">${e.currentStreak}d</text>

    <rect x="657" y="150" width="84" height="78" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="667" y="168" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">MAX</text>
    <text x="667" y="179" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">STREAK</text>
    <text x="667" y="212" font-family="${n}" font-size="20" font-weight="800" fill="${t.gold}">${e.longestStreak}d</text>

    <rect x="748" y="150" width="84" height="78" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="758" y="168" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">TOTAL</text>
    <text x="758" y="179" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${t.inkSubtle}">JOBS</text>
    <text x="758" y="212" font-family="${n}" font-size="18" font-weight="800" fill="${t.cyan}">${e.totalContributions.toLocaleString()}</text>
  </g>

  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.5" />
</svg>`}function Gi(e){return{"gtavi-hero.svg":Di(e),"gtavi-dossier.svg":ko(e),"gtavi-heists.svg":Co(e),"gtavi-skills.svg":So(e),"gtavi-wanted.svg":vo(e)}}function Mo(e){return e.totalStars>=500||e.totalContributions>=1500?"LEGENDARY":e.totalStars>=100||e.totalContributions>=700?"EPIC":e.totalStars>=20||e.totalContributions>=300?"RARE":e.totalStars>=5||e.repoCount>=15?"UNCOMMON":"COMMON"}function Ut(e){return e.holoStyleId==="pearl-foil"?{isPearl:!0,bgStart:"#f6f4ef",bgEnd:"#eeeae2",outerStroke:"#d6cfe0",ambientGlow:"#a855f7",ambientOpacity:"0.09",cardBg:"#ffffff",cardSurface:"#fbfaf7",cardSurfaceAlt:"#f1edf6",cardBorderSubtle:"#ddd6e8",divider:"#e3ddec",inkPrimary:"#181526",inkSecondary:"#4c4663",inkMuted:"#6a6382",inkSubtle:"#847d9c",labelAccent:"#7c3aed",pwrColor:"#0d9488",starColor:"#0f766e",sparkleColor:"#7c3aed",trackBg:"#e8e3f0",stat1:"#0284c7",stat2:"#be185d",stat3:"#059669",stat4:"#b45309",prismStops:["#38bdf8","#2dd4bf","#f59e0b","#ec4899","#8b5cf6"],border2Stops:["#8b5cf6","#db2777","#0284c7"],border4Stops:["#0284c7","#8b5cf6","#db2777"],border5Stops:["#8b5cf6","#0284c7","#059669"],cardAccents:[{label:"#0284c7",gradA:"#38bdf8",gradB:"#8b5cf6"},{label:"#be185d",gradA:"#ec4899",gradB:"#f59e0b"},{label:"#059669",gradA:"#10b981",gradB:"#0284c7"},{label:"#b45309",gradA:"#f59e0b",gradB:"#8b5cf6"}],levelColors:["#eae5f2","#d8b4fe","#a855f7","#db2777","#0284c7"]}:{isPearl:!1,bgStart:"#0d0b18",bgEnd:"#090811",outerStroke:"#231d36",ambientGlow:"#7c3aed",ambientOpacity:"0.08",cardBg:"#131020",cardSurface:"#100e1c",cardSurfaceAlt:"#171429",cardBorderSubtle:"#2c2547",divider:"#2c2445",inkPrimary:"#ffffff",inkSecondary:"#e8e4f5",inkMuted:"#9a90b8",inkSubtle:"#7d749c",labelAccent:"#c084fc",pwrColor:"#5eead4",starColor:"#5eead4",sparkleColor:"#ffffff",trackBg:"#1b172e",stat1:"#38bdf8",stat2:"#f472b6",stat3:"#34d399",stat4:"#fbbf24",prismStops:["#38bdf8","#34d399","#fbbf24","#f472b6","#a855f7"],border2Stops:["#a855f7","#ec4899","#38bdf8"],border4Stops:["#38bdf8","#a855f7","#ec4899"],border5Stops:["#a855f7","#38bdf8","#34d399"],cardAccents:[{label:"#38bdf8",gradA:"#38bdf8",gradB:"#a855f7"},{label:"#f472b6",gradA:"#ec4899",gradB:"#fbbf24"},{label:"#34d399",gradA:"#34d399",gradB:"#38bdf8"},{label:"#fbbf24",gradA:"#fbbf24",gradB:"#c084fc"}],levelColors:["#1b172c","#4c2c7a","#7c3aed","#d946ef","#22d3ee"]}}function Se(e,t,i,r,a){let o=Y(e||"gem"),l=r/3,s=`hgem-${o}-${Math.round(t)}-${Math.round(i)}`,f=[c(a),"#c084fc","#38bdf8","#1e1b2e"],g=[];for(let h=0;h<3;h++)for(let d=0;d<3;d++){let $=d===2?0:d,x=o>>(h*2+$)*2&3;g.push(`<rect x="${(t+d*l).toFixed(2)}" y="${(i+h*l).toFixed(2)}" width="${(l+.15).toFixed(2)}" height="${(l+.15).toFixed(2)}" fill="${f[x]}" />`)}return`<g>
    <defs><clipPath id="${s}"><rect x="${t}" y="${i}" width="${r}" height="${r}" rx="2.5" /></clipPath></defs>
    <g clip-path="url(#${s})">${g.join("")}</g>
  </g>`}function Fi(e,t,i,r){return`<g transform="translate(${e}, ${t}) scale(${i})">
    <circle cx="0" cy="-12" r="24" fill="#d4a373" />
    <!-- Hair -->
    <path d="M-25 -14 C-26 -38 -12 -44 0 -44 C14 -44 26 -36 25 -14 C21 -24 12 -28 0 -28 C-12 -28 -20 -24 -25 -14 Z" fill="#1e222b" />
    <!-- Shoulders / Sweater -->
    <path d="M-44 48 C-44 20 -24 10 0 10 C24 10 44 20 44 48 Z" fill="#2c3e55" />
    <!-- Glasses -->
    <rect x="-17" y="-16" width="14" height="9" rx="2.5" fill="#ffffff" fill-opacity="0.22" stroke="#181b22" stroke-width="2" />
    <rect x="3" y="-16" width="14" height="9" rx="2.5" fill="#ffffff" fill-opacity="0.22" stroke="#181b22" stroke-width="2" />
    <line x1="-3" y1="-12" x2="3" y2="-12" stroke="#181b22" stroke-width="2" />
    <!-- Eyes -->
    <circle cx="-10" cy="-11.5" r="1.8" fill="#181b22" />
    <circle cx="10" cy="-11.5" r="1.8" fill="#181b22" />
    <!-- Smile -->
    <path d="M-7 -1 Q0 5 7 -1" fill="none" stroke="#181b22" stroke-width="1.8" stroke-linecap="round" />
    <text x="0" y="34" text-anchor="middle" font-family="${n}" font-size="9" font-weight="700" fill="#cbd5e1" opacity="0.75">${c(r)}</text>
  </g>`}function Hi(e){let t=Ut(e),i=860,r=384,a=new Date().getFullYear(),o=Math.max(2008,a-Math.max(1,e.yearsActive)),l=Mo(e),s=e.genres[0]?.name||"Developer",f=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]?.toUpperCase()||"").join("")||"UK",h=e.genres.slice(0,3).map((x,p)=>`
      <g transform="translate(54, ${266+p*24})">
        ${Se(x.name,0,-10,12,x.color)}
        <text x="19" y="0" font-family="${C}" font-size="11.5" font-weight="700" fill="${t.inkSecondary}">${c(u(x.name,16))}</text>
        <text x="242" y="0" text-anchor="end" font-family="${n}" font-size="11" font-weight="700" fill="${t.pwrColor}">${x.percent} PWR</text>
      </g>`).join(""),d=e.animateReels?`
      @keyframes cardToAndFro {
        0%, 100% { transform: translate(-3px, 1px) rotate(-1.5deg); }
        50% { transform: translate(3px, -2px) rotate(1.5deg); }
      }
      @keyframes holoSweep {
        0%, 100% { transform: translateX(-290px); }
        50% { transform: translateX(310px); }
      }
      @keyframes sparklePulse {
        0%, 100% { opacity: 0.45; }
        50% { opacity: 1; }
      }
      .holo-card-sway {
        transform-origin: 0px 0px;
        animation: cardToAndFro 5.2s ease-in-out infinite;
      }
      .holo-sheen {
        animation: holoSweep 5.2s ease-in-out infinite;
      }
      .sparkle {
        animation: sparklePulse 2.4s ease-in-out infinite;
      }
    `:"",$=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="52" y="64" width="246" height="156" preserveAspectRatio="xMidYMid slice" clip-path="url(#holoArtClip)" />`:`<g clip-path="url(#holoArtClip)">
        <rect x="52" y="64" width="246" height="156" fill="url(#holoArtBg)" />
        ${Fi(175,168,1.45,f)}
      </g>`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Holo Collector Card">
  <defs>
    <style>${d}</style>
    <linearGradient id="holoPrism" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.prismStops[0]}" />
      <stop offset="28%" stop-color="${t.prismStops[1]}" />
      <stop offset="56%" stop-color="${t.prismStops[2]}" />
      <stop offset="80%" stop-color="${t.prismStops[3]}" />
      <stop offset="100%" stop-color="${t.prismStops[4]}" />
    </linearGradient>
    <linearGradient id="holoBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <linearGradient id="holoArtBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d8e7f4" />
      <stop offset="50%" stop-color="#e8dff5" />
      <stop offset="100%" stop-color="#d7efe8" />
    </linearGradient>
    <linearGradient id="sheenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="35%" stop-color="#38bdf8" stop-opacity="${t.isPearl?"0.12":"0.16"}" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="${t.isPearl?"0.55":"0.42"}" />
      <stop offset="65%" stop-color="#f472b6" stop-opacity="${t.isPearl?"0.12":"0.18"}" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <clipPath id="holoCardClip">
      <rect x="34" y="22" width="282" height="340" rx="14" />
    </clipPath>
    <clipPath id="holoArtClip">
      <rect x="52" y="64" width="246" height="156" rx="8" />
    </clipPath>
  </defs>

  <!-- Outer Canvas -->
  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="12" fill="url(#holoBg)" stroke="${t.outerStroke}" stroke-width="1.5" />

  <!-- Subtle radial ambient glow behind collector card -->
  <ellipse cx="175" cy="192" rx="160" ry="155" fill="${t.ambientGlow}" opacity="${t.ambientOpacity}" />

  <!-- LEFT: Holographic Foil Collector Trading Card with subtle continuous to-and-fro motion -->
  <g transform="translate(175, 192)">
    <g class="holo-card-sway">
      <g id="trading-card" transform="translate(-175, -192)">
        <g clip-path="url(#holoCardClip)">
          <rect x="34" y="22" width="282" height="340" fill="${t.cardBg}" />
          <!-- Subtle holo top accent tint -->
          <rect x="34" y="22" width="282" height="340" fill="url(#holoPrism)" opacity="${t.isPearl?"0.06":"0.07"}" />

          <!-- Card Header: Name & Star Rating -->
          <text x="52" y="48" font-family="${C}" font-size="16" font-weight="800" fill="${t.inkPrimary}" letter-spacing="-0.2">${c(u(e.displayName,18))}</text>
          <text x="298" y="48" text-anchor="end" font-family="${n}" font-size="11.5" font-weight="700" fill="${t.starColor}">\u2605 ${e.totalStars}</text>

          <!-- Framed Portrait Art Window -->
          ${$}
          <rect x="52" y="64" width="246" height="156" rx="8" fill="none" stroke="url(#holoPrism)" stroke-width="1.4" opacity="0.85" />

          <!-- Subtle Holo Sparkles on Portrait Corners -->
          <text class="sparkle" x="62" y="82" font-size="11" fill="${t.sparkleColor}" opacity="0.8">\u2726</text>
          <text class="sparkle" x="282" y="210" font-size="10" fill="${t.sparkleColor}" opacity="0.7">\u2726</text>

          <!-- Rarity & Repo Edition Line -->
          <text x="54" y="240" font-family="${n}" font-size="8.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="0.9">${l}  \xB7  ${e.repoCount} REPOS  \xB7  SINCE ${o}</text>
          <line x1="52" y1="248" x2="298" y2="248" stroke="${t.divider}" stroke-width="1" />

          <!-- Top 3 Language Powers -->
          ${h}

          <!-- Continuous Diagonal Holographic Foil Shimmer Overlay -->
          ${e.animateReels?`<g class="holo-sheen">
                  <polygon points="10,0 130,0 40,390 -80,390" fill="url(#sheenGrad)" />
                </g>`:""}
        </g>

        <!-- Iridescent Prismatic Outer Foil Border -->
        <rect x="34" y="22" width="282" height="340" rx="14" fill="none" stroke="url(#holoPrism)" stroke-width="2.6" />
      </g>
    </g>
  </g>

  <!-- RIGHT: Collector's Edition Stats Panel -->
  <g transform="translate(382, 56)">
    <text x="0" y="12" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}" letter-spacing="1.8">COLLECTOR&apos;S EDITION  \xB7  ${a}</text>

    <text x="0" y="54" font-family="${C}" font-size="31" font-weight="800" fill="${t.inkPrimary}" letter-spacing="-0.6">@${c(u(e.username,22))}</text>
    <text x="0" y="78" font-family="${C}" font-size="14" font-weight="500" fill="${t.inkMuted}">${c(u(s,28))}</text>

    <!-- Subtle iridescent divider -->
    <line x1="0" y1="100" x2="430" y2="100" stroke="url(#holoPrism)" stroke-opacity="${t.isPearl?"0.45":"0.35"}" stroke-width="1.2" />

    <!-- 2x2 Vibrant Collector Metric Grid -->
    <!-- Row 1 -->
    <g transform="translate(0, 148)">
      <text x="0" y="0" font-family="${C}" font-size="32" font-weight="800" fill="${t.stat1}">${e.totalStars.toLocaleString()}</text>
      <text x="0" y="20" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkSubtle}" letter-spacing="1.2">STARS</text>

      <text x="215" y="0" font-family="${C}" font-size="32" font-weight="800" fill="${t.stat2}">${e.followers.toLocaleString()}</text>
      <text x="215" y="20" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkSubtle}" letter-spacing="1.2">FOLLOWERS</text>
    </g>

    <!-- Row 2 -->
    <g transform="translate(0, 236)">
      <text x="0" y="0" font-family="${C}" font-size="32" font-weight="800" fill="${t.stat3}">${e.totalContributions.toLocaleString()}</text>
      <text x="0" y="20" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkSubtle}" letter-spacing="1.2">CONTRIBUTIONS</text>

      <text x="215" y="0" font-family="${C}" font-size="32" font-weight="800" fill="${t.stat4}">${e.currentStreak}</text>
      <text x="215" y="20" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkSubtle}" letter-spacing="1.2">DAY STREAK</text>
    </g>
  </g>

  <text x="826" y="362" text-anchor="end" font-family="${n}" font-size="9.5" fill="${t.inkSubtle}">holo-card</text>
</svg>`}function Ao(e){let t=Ut(e),i=860,r=160,a=[];e.location.trim()&&a.push(e.location.trim()),e.role.trim()&&a.push(e.role.trim()),a.push(`${e.followers.toLocaleString()} followers`),a.push(`${e.repoCount.toLocaleString()} repositories`),a.push(`\u2605 ${e.totalStars.toLocaleString()} stars`);let o=a.join("  \xB7  "),l=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(f=>f[0]?.toUpperCase()||"").join("")||"UK",s=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="742" y="38" width="84" height="84" preserveAspectRatio="xMidYMid slice" clip-path="url(#holoProfAvatar)" />`:`<g clip-path="url(#holoProfAvatar)">
        <rect x="742" y="38" width="84" height="84" fill="#d9e4f1" />
        ${Fi(784,86,.92,l)}
      </g>`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Collector Profile">
  <defs>
    <linearGradient id="holoBorder2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.border2Stops[0]}" />
      <stop offset="50%" stop-color="${t.border2Stops[1]}" />
      <stop offset="100%" stop-color="${t.border2Stops[2]}" />
    </linearGradient>
    <clipPath id="holoProfAvatar">
      <rect x="742" y="38" width="84" height="84" rx="12" />
    </clipPath>
  </defs>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="10" fill="${t.cardSurface}" stroke="url(#holoBorder2)" stroke-width="1.5" />

  <text x="28" y="34" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.labelAccent}" letter-spacing="1.5">COLLECTOR CARD</text>

  <text x="28" y="68" font-family="${C}" font-size="25" font-weight="800" fill="${t.inkPrimary}" letter-spacing="-0.4">${c(u(e.displayName,34))}</text>
  <text x="28" y="94" font-family="${C}" font-size="13.5" font-weight="400" fill="${t.inkMuted}">${c(u(e.bio,78))}</text>

  <!-- Subtle metadata bar -->
  <rect x="28" y="112" width="680" height="28" rx="6" fill="${t.cardSurfaceAlt}" stroke="${t.cardBorderSubtle}" stroke-width="1" />
  <text x="40" y="130" font-family="${n}" font-size="11" font-weight="500" fill="${t.inkMuted}">${c(u(o,84))}</text>

  <!-- Rounded Square Holographic Framed Avatar -->
  ${s}
  <rect x="742" y="38" width="84" height="84" rx="12" fill="none" stroke="url(#holoBorder2)" stroke-width="2" />
</svg>`}function Lo(e){let t=Ut(e),i=860,r=e.tracks.slice(0,4),a=Math.max(1,Math.ceil(r.length/2)),o=2,l=16,s=(i-o*2-l)/2,f=136,g=a*f+(a-1)*l+o*2,h=t.cardAccents,d=h.map((x,p)=>`
      <linearGradient id="cardGrad${p}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${x.gradA}" stop-opacity="0.9" />
        <stop offset="100%" stop-color="${x.gradB}" stop-opacity="0.9" />
      </linearGradient>`).join(""),$=r.map((x,p)=>{let y=p%2,m=Math.floor(p/2),b=o+y*(s+l),w=o+m*(f+l),S=h[p%h.length],[v,k]=tt(x.description,48);return`
      <g transform="translate(${b}, ${w})">
        <rect x="0" y="0" width="${s}" height="${f}" rx="10" fill="${t.cardSurface}" stroke="url(#cardGrad${p%4})" stroke-width="1.5" />

        <text x="20" y="25" font-family="${n}" font-size="9.5" font-weight="700" fill="${S.label}" letter-spacing="1.4">CARD 0${p+1}</text>
        <text x="${s-20}" y="25" text-anchor="end" font-size="11" fill="${S.label}" opacity="0.65">\u2726</text>

        <text x="20" y="52" font-family="${C}" font-size="15.5" font-weight="800" fill="${t.inkPrimary}">${c(u(x.name,34))}</text>

        <text x="20" y="73" font-family="${C}" font-size="11.5" font-weight="400" fill="${t.inkMuted}">${c(v)}</text>
        ${k?`<text x="20" y="90" font-family="${C}" font-size="11.5" font-weight="400" fill="${t.inkMuted}">${c(k)}</text>`:""}

        <line x1="20" y1="104" x2="${s-20}" y2="104" stroke="${t.divider}" stroke-width="1" />

        <text x="20" y="122" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkSubtle}">\u2605 ${x.stars}</text>
        <g transform="translate(76, 112)">
          ${Se(x.language,0,0,11,x.languageColor)}
          <text x="17" y="10" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkSecondary}">${c(u(x.language,16))}</text>
        </g>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${g}" viewBox="0 0 ${i} ${g}" role="img" aria-label="Collector Repository Cards">
  <defs>
    ${d}
  </defs>
  ${$}
</svg>`}function To(e){let t=Ut(e),i=860,r=e.genres.slice(0,6),a=34,o=52,l=Math.max(130,o+r.length*a+18),s=Math.max(1,...r.map(x=>x.percent)),f=204,g=568,h=[["#38bdf8","#818cf8"],["#fb923c","#f43f5e"],["#60a5fa","#a855f7"],["#a855f7","#ec4899"],["#facc15","#fb923c"],["#34d399","#38bdf8"]],d=h.map(([x,p],y)=>`
      <linearGradient id="pwrBar${y}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${x}" />
        <stop offset="100%" stop-color="${p}" />
      </linearGradient>`).join(""),$=r.map((x,p)=>{let y=o+p*a,m=Math.max(18,Math.round(x.percent/s*(g*.94)));return`
      <g transform="translate(0, ${y})">
        ${Se(x.name,28,2,13,x.color)}
        <text x="50" y="13" font-family="${C}" font-size="13" font-weight="700" fill="${t.inkPrimary}">${c(u(x.name,16))}</text>

        <rect x="${f}" y="3.5" width="${g}" height="10" rx="5" fill="${t.trackBg}" />
        <rect x="${f}" y="3.5" width="${m}" height="10" rx="5" fill="url(#pwrBar${p%h.length})" />

        <text x="830" y="13" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.inkSecondary}">${x.percent}%</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${l}" viewBox="0 0 ${i} ${l}" role="img" aria-label="Powers Language Breakdown">
  <defs>
    <linearGradient id="holoBorder4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.border4Stops[0]}" />
      <stop offset="50%" stop-color="${t.border4Stops[1]}" />
      <stop offset="100%" stop-color="${t.border4Stops[2]}" />
    </linearGradient>
    ${d}
  </defs>

  <rect x="1.5" y="1.5" width="${i-3}" height="${l-3}" rx="10" fill="${t.cardSurface}" stroke="url(#holoBorder4)" stroke-width="1.5" />
  <text x="28" y="32" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.labelAccent}" letter-spacing="1.5">POWERS</text>

  ${$}
</svg>`}function Po(e){let t=Ut(e),i=860,r=210,a=e.weeklyBars.length===52?e.weeklyBars.slice(26):Array(26).fill(1),o=Math.max(1,...a),l=12,s=4,f=28,g=54,h=t.levelColors,d=[];for(let x=0;x<26;x++){let p=a[x]||0,y=p/o;for(let m=0;m<7;m++){let b=Y(`${e.username}-${x}-${m}`),w=0;if(p>0&&b%100/100<Math.min(.92,.22+y*.72)){let I=y*.75+(b>>4)%100/300;I>.8?w=4:I>.56?w=3:I>.34?w=2:w=1}let S=f+x*(l+s),v=g+m*(l+s),k=w>=3,M=e.animateReels&&k?"heat-glow":"",A=k?` style="animation-delay: -${((x*.19+m*.31)%3).toFixed(2)}s"`:"";d.push(`<rect class="${M}"${A} x="${S}" y="${v}" width="${l}" height="${l}" rx="3" fill="${h[w]}" />`)}}let $=e.animateReels?`
      @keyframes heatPulse {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .heat-glow {
        animation: heatPulse 2.8s ease-in-out infinite;
      }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Season 26 Weeks Activity">
  <defs>
    <style>${$}</style>
    <linearGradient id="holoBorder5" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.border5Stops[0]}" />
      <stop offset="50%" stop-color="${t.border5Stops[1]}" />
      <stop offset="100%" stop-color="${t.border5Stops[2]}" />
    </linearGradient>
  </defs>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="10" fill="${t.cardSurface}" stroke="url(#holoBorder5)" stroke-width="1.5" />
  <text x="28" y="32" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.labelAccent}" letter-spacing="1.5">SEASON \xB7 26 WEEKS</text>

  <!-- 26x7 Holographic Contribution Matrix -->
  <g id="holo-heatmap">
    ${d.join("")}
  </g>

  <!-- Vertical divider -->
  <line x1="478" y1="48" x2="478" y2="176" stroke="${t.divider}" stroke-width="1" />

  <!-- Right Stacked Streak & Total Readouts -->
  <g transform="translate(516, 48)">
    <text x="0" y="10" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">CURRENT STREAK</text>
    <text x="0" y="34" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.currentStreak} ${e.currentStreak===1?"day":"days"}</text>

    <text x="0" y="66" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">LONGEST STREAK</text>
    <text x="0" y="90" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.longestStreak} ${e.longestStreak===1?"day":"days"}</text>

    <text x="0" y="122" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">THIS YEAR</text>
    <text x="0" y="146" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.totalContributions.toLocaleString()}</text>
  </g>
</svg>`}function Ui(e){return{"holo-hero.svg":Hi(e),"holo-profile.svg":Ao(e),"holo-cards.svg":Lo(e),"holo-powers.svg":To(e),"holo-season.svg":Po(e)}}function mt(e){let t={TypeScript:"TS",JavaScript:"JS",MATLAB:"ML",Python:"PY",CSS:"CS",HTML:"HT",Java:"JV",Rust:"RS",Go:"GO","C++":"C+",C:"C",Swift:"SW",Kotlin:"KT",Shell:"SH",Vue:"VU",Svelte:"SV"};return t[e]?t[e]:(e||"CD").slice(0,2).toUpperCase()}function Wi(e,t,i,r){let a=i/38;return`<g transform="translate(${e}, ${t}) scale(${a.toFixed(3)})">
    <circle cx="0" cy="0" r="40" fill="#dbe6f2" />
    <circle cx="0" cy="-7" r="15" fill="#d4a373" />
    <path d="M-16 -9 C-16 -24 -7 -28 0 -28 C8 -28 16 -23 16 -9 C13 -16 7 -18 0 -18 C-7 -18 -13 -15 -16 -9 Z" fill="#1e2430" />
    <path d="M-28 38 C-28 16 -15 9 0 9 C15 9 28 16 28 38 Z" fill="#2b425c" />
    <rect x="-11" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <rect x="2" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <line x1="-2" y1="-7.5" x2="2" y2="-7.5" stroke="#181c24" stroke-width="1.4" />
    <text x="0" y="28" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" fill="#e2e8f0" opacity="0.85">${c(r)}</text>
  </g>`}function Wt(e){return e.metroStyleId==="daylight-map"?{isDay:!0,heroBg:"#f6f3eb",heroBorder:"#d6cfc2",cardBg:"#fbfaf6",cardBorder:"#d8d2c6",divider:"#e5dfd3",gridDot:"#cfc8ba",inkPrimary:"#141923",inkSecondary:"#2d3748",inkBody:"#4a5568",inkMuted:"#64748b",inkSubtle:"#7b8798",stationFill:"#fbfaf6",stationCenter:"#141923",hubRingBg:"#fbfaf6",hubRingStroke:"#141923",pillBg:"#141923",pillBorder:"#141923",pillText:"#fbfaf6",trackBg:"#e7e2d6",endCapFill:"#fbfaf6",endCapStroke:"#141923",trainColor:"#141923",trainSpurColor:"#78350f",levelColors:["#eae5da","#bfdbfe","#60a5fa","#2563eb","#1e3a8a"]}:{isDay:!1,heroBg:"#0b0f16",heroBorder:"#1e293b",cardBg:"#0e131b",cardBorder:"#1f2937",divider:"#1e293b",gridDot:"#233044",inkPrimary:"#ffffff",inkSecondary:"#cbd5e1",inkBody:"#94a3b8",inkMuted:"#64748b",inkSubtle:"#475569",stationFill:"#0d1117",stationCenter:"#f8fafc",hubRingBg:"#0b0f16",hubRingStroke:"#f8fafc",pillBg:"#111827",pillBorder:"#334155",pillText:"#f1f5f9",trackBg:"#17202e",endCapFill:"#0e131b",endCapStroke:"#ffffff",trainColor:"#ffffff",trainSpurColor:"#fef08a",levelColors:["#151d29","#1d3b66","#2563eb","#38bdf8","#93c5fd"]}}function Zi(e){let t=Wt(e),i=860,r=388,a=e.tracks.slice(0,8),o=e.genres[0]||{name:"TypeScript",color:"#3b82f6",percent:50},l=e.genres[1]||{name:"MATLAB",color:"#e16737",percent:18},s=e.genres[2]||{name:"Python",color:"#22c55e",percent:16},f=e.genres[3]||{name:"CSS",color:"#a855f7",percent:6},g={tl:o.color||"#3b82f6",tr:l.color||"#e16737",bl:s.color||"#22c55e",br:f.color||"#38bdf8"},h=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(k=>k[0]?.toUpperCase()||"").join("")||"UK",d="M 430 206 L 340 124 L 88 124",$="M 430 206 L 520 124 L 772 124",x="M 430 206 L 340 288 L 88 288",p="M 430 206 L 520 288 L 772 288",y="M 430 206 L 326 322 L 108 322",b=[{x:148,y:124,labelY:109,track:a[0],color:g.tl,anchor:"middle"},{x:276,y:124,labelY:146,track:a[1],color:g.tl,anchor:"middle"},{x:584,y:124,labelY:109,track:a[2],color:g.tr,anchor:"middle"},{x:708,y:124,labelY:146,track:a[5],color:g.tr,anchor:"middle"},{x:270,y:288,labelY:273,track:a[3],color:g.bl,anchor:"middle"},{x:162,y:322,labelY:342,track:a[6],color:"#eab308",anchor:"middle"},{x:590,y:288,labelY:273,track:a[4],color:g.br,anchor:"middle"},{x:708,y:288,labelY:310,track:a[7],color:g.br,anchor:"middle"}].filter(k=>!!k.track).map(k=>{let M=u(k.track.name,22);return`
      <g>
        <circle cx="${k.x}" cy="${k.y}" r="6.5" fill="${t.stationFill}" stroke="${k.color}" stroke-width="3" />
        <circle cx="${k.x}" cy="${k.y}" r="2.2" fill="${t.stationCenter}" />
        <text x="${k.x}" y="${k.labelY}" text-anchor="${k.anchor}" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkSecondary}">${c(M)}</text>
      </g>`}).join(""),w=[];for(let k=40;k<=820;k+=44)for(let M=86;M<=350;M+=44)w.push(`<circle cx="${k}" cy="${M}" r="1" fill="${t.gridDot}" opacity="${t.isDay?"0.75":"0.55"}" />`);let S=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="404" y="180" width="52" height="52" preserveAspectRatio="xMidYMid slice" clip-path="url(#metroHubClip)" />`:`<g clip-path="url(#metroHubClip)">
        ${Wi(430,206,26,h)}
      </g>`,v=e.animateReels?`
      @keyframes trainForward {
        0% { stroke-dashoffset: 420; }
        100% { stroke-dashoffset: 0; }
      }
      @keyframes trainReverse {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: 420; }
      }
      @keyframes hubPulse {
        0%, 100% { opacity: 0.22; transform: scale(1); }
        50% { opacity: 0.55; transform: scale(1.1); }
      }
      .train-1 {
        stroke-dasharray: 14 406;
        animation: trainForward 4.6s linear infinite;
      }
      .train-2 {
        stroke-dasharray: 14 406;
        animation: trainReverse 5.2s linear infinite;
      }
      .train-3 {
        stroke-dasharray: 14 406;
        animation: trainForward 5.8s linear infinite;
      }
      .train-4 {
        stroke-dasharray: 14 406;
        animation: trainReverse 4.9s linear infinite;
      }
      .hub-ring-pulse {
        transform-origin: 0px 0px;
        animation: hubPulse 3s ease-in-out infinite;
      }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Commit Metro Map">
  <defs>
    <style>${v}</style>
    <clipPath id="metroHubClip">
      <circle cx="430" cy="206" r="26" />
    </clipPath>
  </defs>

  <!-- Outer Transit Map Canvas -->
  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="12" fill="${t.heroBg}" stroke="${t.heroBorder}" stroke-width="1.5" />

  <!-- Subtle Transit Map Grid Dots -->
  <g>${w.join("")}</g>

  <!-- Top-Left Title Header -->
  <text x="28" y="34" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}" letter-spacing="1.8">COMMIT METRO</text>
  <text x="28" y="60" font-family="${C}" font-size="21" font-weight="800" fill="${t.inkPrimary}" letter-spacing="-0.3">Every line is a language, every stop a project</text>

  <!-- Base Subway Track Lines -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="${g.tl}" stroke-width="5" opacity="0.9" />
    <path d="${$}" stroke="${g.tr}" stroke-width="5" opacity="0.9" />
    <path d="${x}" stroke="${g.bl}" stroke-width="5" opacity="0.9" />
    <path d="${y}" stroke="#eab308" stroke-width="4" opacity="0.86" />
    <path d="${p}" stroke="${g.br}" stroke-width="5" opacity="0.9" />
  </g>

  <!-- Animated Train Pulses gliding along each subway track -->
  ${e.animateReels?`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path class="train-1" d="${d}" stroke="${t.trainColor}" stroke-width="3.6" opacity="0.9" />
          <path class="train-2" d="${$}" stroke="${t.trainColor}" stroke-width="3.6" opacity="0.9" />
          <path class="train-3" d="${x}" stroke="${t.trainColor}" stroke-width="3.6" opacity="0.9" />
          <path class="train-4" d="${y}" stroke="${t.trainSpurColor}" stroke-width="3" opacity="0.88" />
          <path class="train-1" d="${p}" stroke="${t.trainColor}" stroke-width="3.6" opacity="0.9" />
        </g>`:""}

  <!-- End-of-line Terminal Line Badges -->
  <g font-family="${n}" font-size="9" font-weight="700">
    <!-- Top-Left Line Badge -->
    <rect x="34" y="114" width="44" height="20" rx="4" fill="${g.tl}" />
    <text x="56" y="127" text-anchor="middle" fill="#ffffff">${c(mt(o.name))}</text>

    <!-- Top-Right Line Badge -->
    <rect x="782" y="114" width="44" height="20" rx="4" fill="${g.tr}" />
    <text x="804" y="127" text-anchor="middle" fill="#ffffff">${c(mt(l.name))}</text>

    <!-- Bottom-Left Line Badge -->
    <rect x="34" y="278" width="44" height="20" rx="4" fill="${g.bl}" />
    <text x="56" y="291" text-anchor="middle" fill="#ffffff">${c(mt(s.name))}</text>

    <!-- Bottom-Left Secondary Spur Badge -->
    <rect x="54" y="312" width="44" height="20" rx="4" fill="#eab308" />
    <text x="76" y="325" text-anchor="middle" fill="#0f172a">JS</text>

    <!-- Bottom-Right Line Badge -->
    <rect x="782" y="278" width="44" height="20" rx="4" fill="${g.br}" />
    <text x="804" y="291" text-anchor="middle" fill="#ffffff">${c(mt(f.name))}</text>
  </g>

  <!-- Repo Stations along the tracks -->
  ${b}

  <!-- Central Interchange Hub with Owner Avatar -->
  <g transform="translate(430, 206)">
    <circle class="hub-ring-pulse" cx="0" cy="0" r="35" fill="none" stroke="${t.isDay?"#2563eb":"#38bdf8"}" stroke-width="2" opacity="0.3" />
    <circle cx="0" cy="0" r="30" fill="${t.hubRingBg}" stroke="${t.hubRingStroke}" stroke-width="3" />
  </g>
  ${S}
  <circle cx="430" cy="206" r="26" fill="none" stroke="${t.hubRingBg}" stroke-width="1.5" />

  <!-- Central @username Hub Pill -->
  <rect x="372" y="242" width="116" height="20" rx="10" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1" />
  <text x="430" y="255.5" text-anchor="middle" font-family="${n}" font-size="10" font-weight="700" fill="${t.pillText}">@${c(u(e.username,15))}</text>

  <!-- Subtle bottom-right watermark -->
  <text x="830" y="368" text-anchor="end" font-family="${n}" font-size="9.5" fill="${t.inkSubtle}">commit-metro</text>
</svg>`}function Io(e){let t=Wt(e),i=860,r=162,a=[];e.location.trim()&&a.push(e.location.trim()),e.role.trim()&&a.push(e.role.trim()),a.push(`${e.followers.toLocaleString()} followers`),a.push(`${e.repoCount.toLocaleString()} repositories`),a.push(`\u2605 ${e.totalStars.toLocaleString()} stars`);let o=a.join("  \xB7  "),l=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(f=>f[0]?.toUpperCase()||"").join("")||"UK",s=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="744" y="46" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#metroIntAvatar)" />`:`<g clip-path="url(#metroIntAvatar)">
        ${Wi(784,86,40,l)}
      </g>`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Interchange">
  <defs>
    <clipPath id="metroIntClip">
      <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="8" />
    </clipPath>
    <clipPath id="metroIntAvatar">
      <circle cx="784" cy="86" r="40" />
    </clipPath>
  </defs>

  <g clip-path="url(#metroIntClip)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.cardBg}" />
    <!-- Top Transit Blue Line Stripe -->
    <rect x="0" y="0" width="${i}" height="4.5" fill="#2563eb" />

    <!-- Interchange Header -->
    <circle cx="32" cy="27" r="5" fill="${t.cardBg}" stroke="#2563eb" stroke-width="2.2" />
    <text x="45" y="31" font-family="${C}" font-size="11.5" font-weight="700" fill="${t.inkSecondary}">Interchange</text>

    <!-- Display Name & Bio -->
    <text x="26" y="74" font-family="${C}" font-size="27" font-weight="800" fill="${t.inkPrimary}" letter-spacing="-0.4">${c(u(e.displayName,34))}</text>
    <text x="26" y="100" font-family="${C}" font-size="13.5" font-weight="400" fill="${t.inkBody}">${c(u(e.bio,80))}</text>

    <line x1="26" y1="119" x2="712" y2="119" stroke="${t.divider}" stroke-width="1" />
    <text x="26" y="140" font-family="${n}" font-size="11" font-weight="500" fill="${t.inkMuted}">${c(u(o,88))}</text>

    <!-- Circular Framed Avatar with Transit Ring -->
    ${s}
    <circle cx="784" cy="86" r="40" fill="none" stroke="#2563eb" stroke-width="3" />
    <circle cx="784" cy="86" r="44" fill="none" stroke="${t.divider}" stroke-width="1" />
  </g>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="8" fill="none" stroke="${t.cardBorder}" stroke-width="1.5" />
</svg>`}function Ro(e){let t=Wt(e),i=860,r=e.tracks.slice(0,4),a=Math.max(1,Math.ceil(r.length/2)),o=2,l=16,s=(i-o*2-l)/2,f=140,g=a*f+(a-1)*l+o*2,h=r.map(($,x)=>`<clipPath id="stClip${x}"><rect x="0" y="0" width="${s}" height="${f}" rx="8" /></clipPath>`).join(""),d=r.map(($,x)=>{let p=x%2,y=Math.floor(x/2),m=o+p*(s+l),b=o+y*(f+l),w=$.languageColor||"#3b82f6",S=mt($.language),[v,k]=tt($.description,48);return`
      <g transform="translate(${m}, ${b})">
        <g clip-path="url(#stClip${x})">
          <rect x="0" y="0" width="${s}" height="${f}" fill="${t.cardBg}" />
          <!-- Top Transit Line Color Stripe -->
          <rect x="0" y="0" width="${s}" height="4.5" fill="${c(w)}" />

          <!-- Station Header -->
          <circle cx="24" cy="26" r="4.5" fill="${t.cardBg}" stroke="${c(w)}" stroke-width="2.2" />
          <text x="36" y="30" font-family="${C}" font-size="11" font-weight="700" fill="${t.inkSecondary}">Station 0${x+1}</text>

          <!-- Top-Right Line Badge -->
          <rect x="${s-44}" y="16" width="26" height="18" rx="4" fill="${c(w)}" />
          <text x="${s-31}" y="28.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="700" fill="#ffffff">${c(S)}</text>

          <!-- Repo Title & 2-Line Description -->
          <text x="20" y="56" font-family="${C}" font-size="15.5" font-weight="800" fill="${t.inkPrimary}">${c(u($.name,33))}</text>

          <text x="20" y="77" font-family="${C}" font-size="11.5" font-weight="400" fill="${t.inkBody}">${c(v)}</text>
          ${k?`<text x="20" y="94" font-family="${C}" font-size="11.5" font-weight="400" fill="${t.inkBody}">${c(k)}</text>`:""}

          <line x1="20" y1="108" x2="${s-20}" y2="108" stroke="${t.divider}" stroke-width="1" />

          <text x="20" y="126" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkMuted}">\u2605 ${$.stars}</text>
          <circle cx="72" cy="122" r="4" fill="${t.cardBg}" stroke="${c(w)}" stroke-width="2" />
          <text x="83" y="126" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkSecondary}">${c(u($.language,16))}</text>
        </g>

        <rect x="0" y="0" width="${s}" height="${f}" rx="8" fill="none" stroke="${t.cardBorder}" stroke-width="1.5" />
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${g}" viewBox="0 0 ${i} ${g}" role="img" aria-label="Commit Metro Stations">
  <defs>${h}</defs>
  ${d}
</svg>`}function zo(e){let t=Wt(e),i=860,r=e.genres.slice(0,6),a=34,o=52,l=Math.max(130,o+r.length*a+18),s=Math.max(1,...r.map(d=>d.percent)),f=204,g=568,h=r.map((d,$)=>{let x=o+$*a,p=Math.max(18,Math.round(d.percent/s*(g*.94))),y=mt(d.name);return`
      <g transform="translate(0, ${x})">
        <rect x="26" y="0" width="20" height="16" rx="3.5" fill="${c(d.color)}" />
        <text x="36" y="11" text-anchor="middle" font-family="${n}" font-size="8" font-weight="700" fill="#ffffff">${c(y)}</text>
        <text x="56" y="12.5" font-family="${C}" font-size="13" font-weight="700" fill="${t.inkPrimary}">${c(u(d.name,16))}</text>

        <!-- Subway Line Bar -->
        <rect x="${f}" y="3.5" width="${g}" height="9.5" rx="4.75" fill="${t.trackBg}" />
        <rect x="${f}" y="3.5" width="${p}" height="9.5" rx="4.75" fill="${c(d.color)}" />
        <!-- Station End Cap Dot -->
        <circle cx="${f+p-4}" cy="8.25" r="3" fill="${t.endCapFill}" stroke="${t.endCapStroke}" stroke-width="1.4" />

        <text x="830" y="12.5" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.inkSecondary}">${d.percent}%</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${l}" viewBox="0 0 ${i} ${l}" role="img" aria-label="Commit Metro Lines">
  <defs>
    <clipPath id="metroLinesClip">
      <rect x="1.5" y="1.5" width="${i-3}" height="${l-3}" rx="8" />
    </clipPath>
  </defs>

  <g clip-path="url(#metroLinesClip)">
    <rect x="0" y="0" width="${i}" height="${l}" fill="${t.cardBg}" />
    <rect x="0" y="0" width="${i}" height="4.5" fill="#2563eb" />

    <circle cx="32" cy="27" r="5" fill="${t.cardBg}" stroke="#2563eb" stroke-width="2.2" />
    <text x="45" y="31" font-family="${C}" font-size="12" font-weight="700" fill="${t.inkPrimary}">Lines</text>

    ${h}
  </g>

  <rect x="1.5" y="1.5" width="${i-3}" height="${l-3}" rx="8" fill="none" stroke="${t.cardBorder}" stroke-width="1.5" />
</svg>`}function Bo(e){let t=Wt(e),i=860,r=212,a=e.weeklyBars.length===52?e.weeklyBars.slice(26):Array(26).fill(1),o=Math.max(1,...a),l=12,s=4,f=28,g=56,h=t.levelColors,d=[];for(let x=0;x<26;x++){let p=a[x]||0,y=p/o;for(let m=0;m<7;m++){let b=Y(`${e.username}-metro-${x}-${m}`),w=0;if(p>0&&b%100/100<Math.min(.92,.22+y*.72)){let I=y*.75+(b>>4)%100/300;I>.8?w=4:I>.56?w=3:I>.34?w=2:w=1}let S=f+x*(l+s),v=g+m*(l+s),k=w>=3,M=e.animateReels&&k?"tt-pulse":"",A=k?` style="animation-delay: -${((x*.17+m*.29)%3).toFixed(2)}s"`:"";d.push(`<rect class="${M}"${A} x="${S}" y="${v}" width="${l}" height="${l}" rx="2.5" fill="${h[w]}" />`)}}let $=e.animateReels?`
      @keyframes ttGlow {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .tt-pulse {
        animation: ttGlow 2.6s ease-in-out infinite;
      }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Commit Metro Timetable 26 Weeks">
  <defs>
    <style>${$}</style>
    <clipPath id="metroTtClip">
      <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="8" />
    </clipPath>
  </defs>

  <g clip-path="url(#metroTtClip)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.cardBg}" />
    <rect x="0" y="0" width="${i}" height="4.5" fill="#2563eb" />

    <circle cx="32" cy="27" r="5" fill="${t.cardBg}" stroke="#2563eb" stroke-width="2.2" />
    <text x="45" y="31" font-family="${C}" font-size="12" font-weight="700" fill="${t.inkPrimary}">Timetable \xB7 26 weeks</text>

    <!-- 26x7 Transit Timetable Activity Grid -->
    <g id="metro-grid">
      ${d.join("")}
    </g>

    <line x1="478" y1="50" x2="478" y2="178" stroke="${t.divider}" stroke-width="1" />

    <!-- Right Stacked Service Metrics -->
    <g transform="translate(516, 52)">
      <text x="0" y="10" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">RUNNING NOW</text>
      <text x="0" y="34" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.currentStreak} ${e.currentStreak===1?"day":"days"}</text>

      <text x="0" y="66" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">LONGEST SERVICE</text>
      <text x="0" y="90" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.longestStreak} ${e.longestStreak===1?"day":"days"}</text>

      <text x="0" y="122" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">TRIPS THIS YEAR</text>
      <text x="0" y="146" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.totalContributions.toLocaleString()}</text>
    </g>
  </g>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="8" fill="none" stroke="${t.cardBorder}" stroke-width="1.5" />
</svg>`}function ji(e){return{"metro-hero.svg":Zi(e),"metro-interchange.svg":Io(e),"metro-stations.svg":Ro(e),"metro-lines.svg":zo(e),"metro-timetable.svg":Bo(e)}}function Zt(e){return $t[e.themeId]||$t.classic}var Yi=[["#4a7fb5","#e5a93b","#f3efe6","#243447"],["#6f5ca8","#e5a93b","#4a7fb5","#f3efe6"],["#d66b47","#e5a93b","#f3efe6","#334155"],["#4d9a7b","#e5a93b","#263646","#f3efe6"],["#c94c4c","#f2c14e","#4a7fb5","#1f2937"],["#3b82a6","#67b38b","#e5a93b","#1e293b"],["#805ad5","#4a90c2","#e9c46a","#f4f1ea"],["#2f6f8f","#d97746","#e9b949","#f3efe6"]];function se(e,t,i,r,a=3,o){let l=Y(e||"mixtape"),s=Yi[l%Yi.length],f=o?[o,s[1],s[2],s[3]]:s,g=r/3,h=`tile-${l}-${Math.round(t)}-${Math.round(i)}-${r}`,d=[];for(let $=0;$<3;$++)for(let x=0;x<3;x++){let p=x===2?0:x,y=l>>($*2+p)*3&3,m=c(f[y%f.length]);d.push(`<rect x="${(t+x*g).toFixed(2)}" y="${(i+$*g).toFixed(2)}" width="${(g+.15).toFixed(2)}" height="${(g+.15).toFixed(2)}" fill="${m}" />`)}return`<g>
    <defs><clipPath id="${h}"><rect x="${t}" y="${i}" width="${r}" height="${r}" rx="${a}" /></clipPath></defs>
    <g clip-path="url(#${h})">${d.join("")}</g>
    <rect x="${t}" y="${i}" width="${r}" height="${r}" rx="${a}" fill="none" stroke="#000000" stroke-opacity="0.18" stroke-width="0.7" />
  </g>`}var ve=["#4a7fb5","#5679b8","#7462a6","#9c5f8c","#c9684e","#df8c41","#e5ae3e","#8eb067","#55a080","#4b8ab8"];function Eo(e,t){if(t==="studio-mono"){let r=["#1f2329","#323741","#4b5260","#666e7d","#828a99"];return r[Math.min(r.length-1,Math.floor(e*r.length))]}let i=Math.min(ve.length-1,Math.max(0,Math.floor(e*ve.length)));return ve[i]}function Vi(e){let t=Zt(e),i=e.themeId==="daylight-deck",r=860,a=368,o=e.tracks.slice(0,8),l=Math.min(Math.max(0,e.nowPlayingIndex),Math.max(0,o.length-1)),s=o[l]||{name:e.username,stars:e.totalStars,language:e.genres[0]?.name||"Code",languageColor:t.spectrumColor},f=(e.genres[0]?.name||s.language||"CODE").toUpperCase(),g=[0,60,120,180,240,300].map(k=>`<rect x="-1.8" y="-10.6" width="3.6" height="4.8" rx="0.6" fill="#f3efe6" transform="rotate(${k})" />`).join(""),h=o.map((k,M)=>{let A=62+M*27.5,L=M===l,I=String(M+1).padStart(2,"0"),T=u(k.name,26),B=`\u2605 ${k.stars}`,N=L?`<g transform="translate(-16, -11)">
            <rect class="mini-eq-1" x="0" y="2" width="2.4" height="10" rx="0.6" fill="${t.spectrumAccent}" />
            <rect class="mini-eq-2" x="3.6" y="2" width="2.4" height="10" rx="0.6" fill="${t.spectrumAccent}" />
            <rect class="mini-eq-3" x="7.2" y="2" width="2.4" height="10" rx="0.6" fill="${t.spectrumAccent}" />
          </g>`:"",D=L?i?"#3b6ca1":"#8fa7c2":i?"#8a8377":"#5e6b7a",W=L?i?"#14171c":"#ffffff":i?"#3f454e":"#d5dde6",Z=k.stars>0?i?"#b57b18":"#e5b84b":i?"#8a8377":"#657282";return`
      <g transform="translate(496, ${A})">
        ${N}
        <text x="0" y="1" font-family="${n}" font-size="11" font-weight="600" fill="${D}">${I}</text>
        ${se(k.name,24,-10.5,14,2.5,k.languageColor)}
        <text x="46" y="1" font-family="${C}" font-size="13" font-weight="${L?"700":"600"}" fill="${W}">${c(T)}</text>
        <text x="330" y="1" text-anchor="end" font-family="${n}" font-size="11" fill="${Z}">${B}</text>
      </g>`}).join(""),d=e.weeklyBars.length===52?e.weeklyBars:Array(52).fill(1),$=Math.max(1,...d),x=32,y=796/52,m=Math.max(4,y-4.5),b=330,w=d.map((k,M)=>{let A=k/$,L=k===0?5:Math.max(6,Math.round(A*44)),I=x+M*y,T=A>.65?t.spectrumAccent:t.spectrumColor,B=k===0?"0.42":(.68+A*.32).toFixed(2),N=M%8,D=(M*.09%1.8).toFixed(2),W=e.animateReels?`viz-bar viz-${N}`:"",Z=e.animateReels?` style="animation-delay: -${D}s"`:"";return`<g transform="translate(${I.toFixed(1)}, ${b})"><rect class="${W}"${Z} x="0" y="-${L}" width="${m.toFixed(1)}" height="${L}" rx="1.5" fill="${T}" opacity="${B}" /></g>`}).join(""),S=e.animateReels?`
      @keyframes spinReel {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes tapeFeed {
        from { stroke-dashoffset: 0; }
        to { stroke-dashoffset: -12; }
      }
      @keyframes progressSweep {
        0% { transform: scaleX(0.12); }
        100% { transform: scaleX(1); }
      }
      @keyframes miniEq1 {
        0%, 100% { transform: scaleY(0.35); }
        50% { transform: scaleY(1); }
      }
      @keyframes miniEq2 {
        0%, 100% { transform: scaleY(0.95); }
        50% { transform: scaleY(0.3); }
      }
      @keyframes miniEq3 {
        0%, 100% { transform: scaleY(0.5); }
        50% { transform: scaleY(0.9); }
      }
      @keyframes vizWave0 {
        0%, 100% { transform: scaleY(0.42); }
        35% { transform: scaleY(1.12); }
        70% { transform: scaleY(0.65); }
      }
      @keyframes vizWave1 {
        0%, 100% { transform: scaleY(0.75); }
        45% { transform: scaleY(0.32); }
        80% { transform: scaleY(1.18); }
      }
      @keyframes vizWave2 {
        0%, 100% { transform: scaleY(0.55); }
        30% { transform: scaleY(1.22); }
        65% { transform: scaleY(0.38); }
      }
      @keyframes vizWave3 {
        0%, 100% { transform: scaleY(1.05); }
        50% { transform: scaleY(0.36); }
      }
      @keyframes vizWave4 {
        0%, 100% { transform: scaleY(0.46); }
        40% { transform: scaleY(0.96); }
        75% { transform: scaleY(1.15); }
      }
      @keyframes vizWave5 {
        0%, 100% { transform: scaleY(0.88); }
        35% { transform: scaleY(0.4); }
        70% { transform: scaleY(1.14); }
      }
      @keyframes vizWave6 {
        0%, 100% { transform: scaleY(0.5); }
        50% { transform: scaleY(1.2); }
      }
      @keyframes vizWave7 {
        0%, 100% { transform: scaleY(0.94); }
        40% { transform: scaleY(0.48); }
        80% { transform: scaleY(1.08); }
      }
      .reel-spin {
        transform-origin: 0px 0px;
        animation: spinReel 3.6s linear infinite;
      }
      .tape-feed {
        animation: tapeFeed 1.2s linear infinite;
      }
      .progress-fill {
        transform-origin: 0px 0px;
        animation: progressSweep 16s linear infinite;
      }
      .mini-eq-1 { animation: miniEq1 0.9s ease-in-out infinite; transform-origin: 0px 12px; }
      .mini-eq-2 { animation: miniEq2 0.72s ease-in-out infinite; transform-origin: 0px 12px; }
      .mini-eq-3 { animation: miniEq3 1.05s ease-in-out infinite; transform-origin: 0px 12px; }
      .viz-bar { transform-origin: 0px 0px; }
      .viz-0 { animation: vizWave0 1.45s ease-in-out infinite; }
      .viz-1 { animation: vizWave1 1.72s ease-in-out infinite; }
      .viz-2 { animation: vizWave2 1.28s ease-in-out infinite; }
      .viz-3 { animation: vizWave3 1.9s ease-in-out infinite; }
      .viz-4 { animation: vizWave4 1.56s ease-in-out infinite; }
      .viz-5 { animation: vizWave5 1.38s ease-in-out infinite; }
      .viz-6 { animation: vizWave6 1.64s ease-in-out infinite; }
      .viz-7 { animation: vizWave7 1.82s ease-in-out infinite; }
    `:"",v=`equalizer 52 weeks of contributions \xB7 ${e.totalContributions.toLocaleString()} total`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${a}" viewBox="0 0 ${r} ${a}" role="img" aria-label="${c(e.displayName)} GitHub Mixtape Cassette">
  <defs>
    <style>${S}</style>
    <clipPath id="creamLabelClip">
      <rect x="52" y="42" width="356" height="148" rx="8" />
    </clipPath>
    <clipPath id="cassetteAvatarClip">
      <rect x="350" y="76" width="44" height="44" rx="5" />
    </clipPath>
    <clipPath id="pillWindowClip">
      <rect x="112" y="132" width="236" height="42" rx="21" />
    </clipPath>
  </defs>

  <!-- Outer Dark Studio Canvas -->
  <rect x="0.75" y="0.75" width="${r-1.5}" height="${a-1.5}" rx="10" fill="${t.deckBg}" stroke="${t.deckBorder}" stroke-width="1.5" />

  <!-- LEFT: Molded Cassette Shell enclosing Cream Label + NOW PLAYING console -->
  <g id="cassette-shell">
    <!-- Outer plastic shell -->
    <rect x="34" y="26" width="392" height="236" rx="14" fill="${t.shellColor}" stroke="${i?"#bfb6a6":"#2f3a48"}" stroke-width="1.5" />
    <rect x="40" y="32" width="380" height="224" rx="10" fill="none" stroke="${i?"#d4ccbe":"#10151c"}" stroke-width="1" opacity="0.65" />

    <!-- 4 Subtle Molded Corner Screws -->
    <g fill="${i?"#d1c8b8":"#12171e"}" stroke="${i?"#a69d8e":"#364252"}" stroke-width="1">
      <circle cx="46" cy="38" r="3.5" />
      <circle cx="414" cy="38" r="3.5" />
      <circle cx="46" cy="250" r="3.5" />
      <circle cx="414" cy="250" r="3.5" />
    </g>

    <!-- Cream Archival Paper Label -->
    <g clip-path="url(#creamLabelClip)">
      <rect x="52" y="42" width="356" height="148" fill="${t.labelBg}" />

      <!-- Solid Steel Blue Top Label Strip ("SIDE A \xB7 TYPESCRIPT") -->
      <rect x="52" y="42" width="356" height="25" fill="${t.headerBand}" />
      <!-- Tiny cassette emblem on left of banner -->
      <rect x="64" y="50" width="12" height="9" rx="1.5" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.9" />
      <circle cx="67.5" cy="54.5" r="1.2" fill="#ffffff" />
      <circle cx="72.5" cy="54.5" r="1.2" fill="#ffffff" />
      <text x="84" y="58.5" font-family="${n}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.1">SIDE A \xB7 ${c(u(f,16))}</text>

      <!-- Display Name & Edition Subtitle on Cream Paper -->
      <text x="66" y="96" font-family="${C}" font-size="22" font-weight="800" fill="#15191e" letter-spacing="-0.4">${c(u(e.displayName,20))}</text>
      <text x="66" y="116" font-family="${C}" font-size="11.5" font-weight="500" fill="#6b7280">${c(u(e.tapeEdition,28))}</text>

      <!-- GitHub Owner Avatar on Cassette Label when synced, or Geometric Album Sticker fallback -->
      ${e.avatarDataUri?`<g>
              <image href="${c(e.avatarDataUri)}" x="350" y="76" width="44" height="44" preserveAspectRatio="xMidYMid slice" clip-path="url(#cassetteAvatarClip)" />
              <rect x="350" y="76" width="44" height="44" rx="5" fill="none" stroke="#1b222c" stroke-opacity="0.35" stroke-width="1.2" />
            </g>`:se(`${e.username}-${e.displayName}`,350,76,44,5,t.stripe3)}

      <!-- Horizontal hairline below title area -->
      <line x1="64" y1="125" x2="396" y2="125" stroke="#ded8ca" stroke-width="1" />
    </g>

    <!-- Dark Capsule Tape Window with 2 Equal Spinning White Reels & Visible Brown Outer Rings -->
    <rect x="112" y="132" width="236" height="42" rx="21" fill="#13171d" stroke="#2d3643" stroke-width="1.5" />
    <g clip-path="url(#pillWindowClip)">
      <!-- Equal-sized warm brown magnetic-tape outer rings behind both reels -->
      <circle cx="152" cy="153" r="18.5" fill="#4e301e" stroke="#6d472e" stroke-width="1.2" />
      <circle cx="152" cy="153" r="15" fill="none" stroke="#3a2315" stroke-width="0.9" opacity="0.8" />
      <circle cx="308" cy="153" r="18.5" fill="#4e301e" stroke="#6d472e" stroke-width="1.2" />
      <circle cx="308" cy="153" r="15" fill="none" stroke="#3a2315" stroke-width="0.9" opacity="0.8" />

      <!-- Center horizontal tape viewing window bridge with moving tape feed -->
      <rect x="192" y="142" width="76" height="22" rx="3" fill="#0d1116" stroke="#2c3542" stroke-width="1" />
      <line class="tape-feed" x1="200" y1="153" x2="260" y2="153" stroke="#7d563c" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.75" />

      <!-- Left Equal Spinning Reel -->
      <g transform="translate(152, 153)">
        <g class="reel-spin">
          <circle cx="0" cy="0" r="11" fill="#181d24" stroke="#f3efe6" stroke-width="1.8" />
          ${g}
          <circle cx="0" cy="0" r="4.8" fill="#101419" />
        </g>
      </g>

      <!-- Right Equal Spinning Reel -->
      <g transform="translate(308, 153)">
        <g class="reel-spin">
          <circle cx="0" cy="0" r="11" fill="#181d24" stroke="#f3efe6" stroke-width="1.8" />
          ${g}
          <circle cx="0" cy="0" r="4.8" fill="#101419" />
        </g>
      </g>
    </g>

    <!-- Bottom Recessed NOW PLAYING Console inside Cassette Shell -->
    <rect x="52" y="200" width="356" height="50" rx="7" fill="${i?"#faf7f1":"#12171f"}" stroke="${i?"#cbc2b2":"#26303d"}" stroke-width="1" />
    <g transform="translate(64, 214)">
      <polygon points="0,0 5,3.2 0,6.4" fill="${t.spectrumAccent}" />
      <text x="10" y="6" font-family="${n}" font-size="8.5" font-weight="700" fill="${i?"#6b655c":"#73879c"}" letter-spacing="1.2">NOW PLAYING</text>

      <text x="0" y="23" font-family="${C}" font-size="13.5" font-weight="700" fill="${i?"#181a1f":"#f3f6fa"}">${c(u(s.name,22))}</text>
      <text x="332" y="22" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="500" fill="${i?"#57534e":"#8b98a8"}">\u2605 ${s.stars} \xB7 ${c(u(s.language||"Code",14))}</text>

      <!-- Sleek Progress Bar at bottom of NOW PLAYING panel -->
      <rect x="0" y="29" width="332" height="2.8" rx="1.4" fill="${i?"#dfd8c8":"#232c38"}" />
      <g transform="translate(0, 29)">
        <rect class="progress-fill" x="0" y="0" width="332" height="2.8" rx="1.4" fill="${t.spectrumAccent}" />
      </g>
    </g>
  </g>

  <!-- RIGHT: TRACKLIST Panel -->
  <g id="tracklist-panel">
    <text x="480" y="34" font-family="${n}" font-size="10.5" font-weight="700" fill="${i?"#6b655c":"#707f90"}" letter-spacing="1.6">TRACKLIST</text>
    ${h}
  </g>

  <!-- BOTTOM: 52-Week Steel-Blue Vertical Bar Graph ABOVE Footer Divider -->
  <g id="bottom-equalizer">
    ${w}
    <line x1="32" y1="${b+1}" x2="828" y2="${b+1}" stroke="${i?"#d6cfc1":"#252e3a"}" stroke-width="1" />
    <text x="32" y="349" font-family="${n}" font-size="10" font-weight="500" fill="${i?"#5f6773":"#6f7e90"}" letter-spacing="0.2">${c(v)}</text>
    <text x="828" y="349" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="500" fill="${i?"#7a808a":"#525f6e"}">mixtape</text>
  </g>
</svg>`}function No(e){let t=Zt(e),i=860,r=166,a=[];e.location.trim()&&a.push(e.location.trim()),e.role.trim()&&a.push(e.role.trim()),a.push(`${e.followers.toLocaleString()} followers`),a.push(`${e.repoCount.toLocaleString()} repositories`),a.push(`\u2605 ${e.totalStars.toLocaleString()} stars`);let o=a.join("  \xB7  "),l=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(f=>f[0]?.toUpperCase()||"").join("")||"UK",s=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="734" y="48" width="90" height="90" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarClip)" />`:`<g clip-path="url(#avatarClip)">
        <rect x="734" y="48" width="90" height="90" fill="#e5dfd1" />
        <circle cx="779" cy="82" r="18" fill="#2c3440" />
        <path d="M747 139 C747 114 761 104 779 104 C797 104 811 114 811 139 Z" fill="#2c3440" />
        <rect x="766" y="77" width="11" height="7" rx="2" fill="none" stroke="#f3efe6" stroke-width="1.6" />
        <rect x="781" y="77" width="11" height="7" rx="2" fill="none" stroke="#f3efe6" stroke-width="1.6" />
        <line x1="777" y1="80.5" x2="781" y2="80.5" stroke="#f3efe6" stroke-width="1.5" />
        <text x="779" y="129" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="700" fill="#f3efe6" opacity="0.85">${c(l)}</text>
      </g>`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Liner Notes">
  <defs>
    <clipPath id="cardClip">
      <rect x="0.75" y="0.75" width="${i-1.5}" height="${r-1.5}" rx="5" />
    </clipPath>
    <clipPath id="avatarClip">
      <circle cx="779" cy="93" r="44" />
    </clipPath>
  </defs>

  <g clip-path="url(#cardClip)">
    <!-- Archival Cream Paper -->
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.cardPaper}" />

    <!-- Solid Steel Blue Header Band -->
    <rect x="0" y="0" width="${i}" height="26" fill="${t.headerBand}" />
    <text x="26" y="17" font-family="${n}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">LINER NOTES</text>

    <!-- Display Name & Bio -->
    <text x="28" y="74" font-family="${C}" font-size="27" font-weight="800" fill="${t.cardInk}" letter-spacing="-0.5">${c(u(e.displayName,36))}</text>
    <text x="28" y="101" font-family="${C}" font-size="14" font-weight="400" fill="${t.cardMuted}">${c(u(e.bio,82))}</text>

    <!-- Inline unboxed metadata -->
    <text x="28" y="142" font-family="${n}" font-size="11.5" font-weight="500" fill="${t.cardMuted}">${c(u(o,92))}</text>

    <!-- Circular Framed Avatar -->
    ${s}
    <circle cx="779" cy="93" r="44" fill="none" stroke="${t.cardInk}" stroke-width="1.8" />
  </g>

  <rect x="0.75" y="0.75" width="${i-1.5}" height="${r-1.5}" rx="5" fill="none" stroke="${e.themeId==="daylight-deck"?t.deckBorder:"#242a32"}" stroke-width="1.2" />
</svg>`}function Oo(e){let t=Zt(e),i=860,r=e.tracks.slice(0,6),a=38,o=42,l=Math.max(120,o+r.length*a+16),s=r.map((f,g)=>{let h=o+g*a,d=String(g+1).padStart(2,"0"),$=u(f.name,26),x=u(f.description,52),p=`\u2605 ${f.stars}`;return`
      <g transform="translate(0, ${h})">
        <text x="28" y="24" font-family="${n}" font-size="11" font-weight="600" fill="#8b8478">${d}</text>
        ${se(f.name,56,12.5,15,2.5,f.languageColor)}
        <text x="80" y="24" font-family="${C}" font-size="13.5" font-weight="700" fill="${t.cardInk}">${c($)}</text>
        <text x="322" y="24" font-family="${C}" font-size="12" font-weight="400" fill="${t.cardMuted}">${c(x)}</text>
        <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="11.5" font-weight="600" fill="${f.stars>0?t.cardInk:"#8b8478"}">${p}</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${l}" viewBox="0 0 ${i} ${l}" role="img" aria-label="Side B The Tracks">
  <defs>
    <clipPath id="tracksClip">
      <rect x="0.75" y="0.75" width="${i-1.5}" height="${l-1.5}" rx="5" />
    </clipPath>
  </defs>

  <g clip-path="url(#tracksClip)">
    <rect x="0" y="0" width="${i}" height="${l}" fill="${t.cardPaper}" />
    <rect x="0" y="0" width="${i}" height="26" fill="${t.headerBand}" />
    <text x="26" y="17" font-family="${n}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">SIDE B \xB7 THE TRACKS</text>

    ${s}
  </g>

  <rect x="0.75" y="0.75" width="${i-1.5}" height="${l-1.5}" rx="5" fill="none" stroke="${e.themeId==="daylight-deck"?t.deckBorder:"#242a32"}" stroke-width="1.2" />
</svg>`}function Do(e){let t=e.themeId==="daylight-deck",i=860,r=34,a=e.tracks.slice(0,8).map(s=>s.name).join(" \xB7 ")||e.displayName,o=`${a} \xB7 ${a} \xB7 `,l=e.animateSpine?`
      @keyframes scrollSpine {
        0% { transform: translateX(0px); }
        100% { transform: translateX(-620px); }
      }
      .spine-marquee {
        animation: scrollSpine 26s linear infinite;
      }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Tracklist Spine">
  <defs>
    <style>${l}</style>
    <clipPath id="spineClip">
      <rect x="6" y="0" width="${i-12}" height="${r}" />
    </clipPath>
  </defs>
  <rect x="0.75" y="0.75" width="${i-1.5}" height="${r-1.5}" rx="4" fill="${t?"#ebe6dc":"#0d1117"}" stroke="${t?"#cfc6b6":"none"}" stroke-width="${t?"1.2":"0"}" />
  <g clip-path="url(#spineClip)">
    <text class="${e.animateSpine?"spine-marquee":""}" x="8" y="21" font-family="${n}" font-size="12" font-weight="600" fill="${t?"#1f242b":"#e6edf3"}" letter-spacing="0.2">${c(e.animateSpine?o:u(a,108))}</text>
  </g>
</svg>`}function Go(e){let t=Zt(e),i=860,r=e.genres.slice(0,6),a=32,o=46,l=Math.max(120,o+r.length*a+16),s=Math.max(1,...r.map(x=>x.percent)),f=38,g=10.5,h=3.5,d=212,$=r.map((x,p)=>{let y=o+p*a,m=Math.max(2,Math.round(x.percent/s*(f*.94))),b=Array.from({length:m},(w,S)=>{let v=d+S*(g+h),k=S/Math.max(1,f-1),M=Eo(k,e.themeId);return`<rect x="${v.toFixed(1)}" y="3" width="${g}" height="14" rx="1.5" fill="${M}" />`}).join("");return`
      <g transform="translate(0, ${y})">
        ${se(x.name,28,3,14,2.5,x.color)}
        <text x="52" y="14.5" font-family="${C}" font-size="13" font-weight="700" fill="${t.cardInk}">${c(u(x.name,16))}</text>

        <!-- Retro Segmented Multi-Color VU Blocks -->
        ${b}

        <text x="832" y="14.5" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.cardMuted}">${x.percent}%</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${l}" viewBox="0 0 ${i} ${l}" role="img" aria-label="Genres Language Breakdown">
  <defs>
    <clipPath id="genresClip">
      <rect x="0.75" y="0.75" width="${i-1.5}" height="${l-1.5}" rx="5" />
    </clipPath>
  </defs>

  <g clip-path="url(#genresClip)">
    <rect x="0" y="0" width="${i}" height="${l}" fill="${t.cardPaper}" />
    <rect x="0" y="0" width="${i}" height="26" fill="${t.headerBand}" />
    <text x="26" y="17" font-family="${n}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">GENRES</text>

    ${$}
  </g>

  <rect x="0.75" y="0.75" width="${i-1.5}" height="${l-1.5}" rx="5" fill="none" stroke="${e.themeId==="daylight-deck"?t.deckBorder:"#242a32"}" stroke-width="1.2" />
</svg>`}function Fo(e){let t=Zt(e),i=860,r=212,a=e.weeklyBars.length===52?e.weeklyBars.slice(26):Array(26).fill(1),o=Math.max(1,...a),l=32,s=178,f=12,g=4.2,h=6.5,d=2.5,$=13,x=a.map((y,m)=>{let b=y/o,w=y===0?3+m%3:Math.max(4,Math.min($,Math.round(b*$)+1)),S=l+m*(f+g),v=(1.35+m*7%5*.22).toFixed(2),k=(-(m*.17)%2.4).toFixed(2);return Array.from({length:w},(A,L)=>{let I=s-(L+1)*h-L*d,T=L/Math.max(1,$-1),B=L/Math.max(1,w-1),N=t.eqBarPrimary;e.themeId!=="studio-mono"&&(T>=.72?N="#d66b47":T>=.45?N="#e5a93b":T>=.22?N="#55a080":N="#4a7fb5");let D=`<rect x="${S.toFixed(1)}" y="${I.toFixed(1)}" width="${f}" height="${h}" rx="1.2" fill="#e2dccf" opacity="0.55" />`;if(!e.animateReels||L===0)return`${D}<rect x="${S.toFixed(1)}" y="${I.toFixed(1)}" width="${f}" height="${h}" rx="1.2" fill="${N}" />`;let W=B<.35?"eq-led-1":B<.6?"eq-led-2":B<.82?"eq-led-3":"eq-led-4";return`${D}<rect class="${W}" style="animation-duration:${v}s;animation-delay:${k}s" x="${S.toFixed(1)}" y="${I.toFixed(1)}" width="${f}" height="${h}" rx="1.2" fill="${N}" />`}).join("")}).join(""),p=e.animateReels?`
      @keyframes eqBand1 {
        0%, 100% { opacity: 0.22; }
        18%, 78% { opacity: 1; }
      }
      @keyframes eqBand2 {
        0%, 16%, 84%, 100% { opacity: 0.14; }
        32%, 68% { opacity: 1; }
      }
      @keyframes eqBand3 {
        0%, 28%, 74%, 100% { opacity: 0.1; }
        42%, 60% { opacity: 1; }
      }
      @keyframes eqBand4 {
        0%, 38%, 64%, 100% { opacity: 0.08; }
        48%, 55% { opacity: 1; }
      }
      .eq-led-1 { animation: eqBand1 1.6s ease-in-out infinite; }
      .eq-led-2 { animation: eqBand2 1.6s ease-in-out infinite; }
      .eq-led-3 { animation: eqBand3 1.6s ease-in-out infinite; }
      .eq-led-4 { animation: eqBand4 1.6s ease-in-out infinite; }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Equalizer 26 Weeks Contributions">
  <defs>
    <style>${p}</style>
    <clipPath id="eqClip">
      <rect x="0.75" y="0.75" width="${i-1.5}" height="${r-1.5}" rx="5" />
    </clipPath>
  </defs>

  <g clip-path="url(#eqClip)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.cardPaper}" />
    <rect x="0" y="0" width="${i}" height="26" fill="${t.headerBand}" />
    <text x="26" y="17" font-family="${n}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">EQUALIZER \xB7 26 WEEKS</text>

    <!-- Left 26-column animated segmented graphic equalizer -->
    <g id="eq-chart">
      ${x}
    </g>

    <!-- Right Stacked Streak & Plays Readouts matching Video 2 -->
    <g transform="translate(520, 56)">
      <text x="0" y="10" font-family="${n}" font-size="9.5" font-weight="600" fill="#7d848d" letter-spacing="1">ON REPEAT</text>
      <text x="0" y="34" font-family="${C}" font-size="22" font-weight="800" fill="${t.cardInk}">${e.currentStreak} ${e.currentStreak===1?"day":"days"}</text>

      <text x="0" y="64" font-family="${n}" font-size="9.5" font-weight="600" fill="#7d848d" letter-spacing="1">LONGEST PLAY</text>
      <text x="0" y="88" font-family="${C}" font-size="22" font-weight="800" fill="${t.cardInk}">${e.longestStreak} ${e.longestStreak===1?"day":"days"}</text>

      <text x="0" y="118" font-family="${n}" font-size="9.5" font-weight="600" fill="#7d848d" letter-spacing="1">PLAYS THIS YEAR</text>
      <text x="0" y="142" font-family="${C}" font-size="22" font-weight="800" fill="${t.cardInk}">${e.totalContributions.toLocaleString()}</text>
    </g>
  </g>

  <rect x="0.75" y="0.75" width="${i-1.5}" height="${r-1.5}" rx="5" fill="none" stroke="${e.themeId==="daylight-deck"?t.deckBorder:"#242a32"}" stroke-width="1.2" />
</svg>`}function _i(e){return{"cassette-hero.svg":Vi(e),"liner-notes.svg":No(e),"tracks.svg":Oo(e),"spine.svg":Do(e),"genres.svg":Go(e),"equalizer.svg":Fo(e)}}function Ho(e,t,i,r,a,o,l){let s=Y(e||"pixel"),f=10,g=8,h=(r-f*2)/g,d=(h-.5).toFixed(2),$=m=>{let b=[];for(let w=0;w<g;w++)for(let S=0;S<4;S++){let v=(w*4+S)%28,k=w>=2&&w<=5&&S>=1&&S<=3,M=(s>>v&1)===1||w>=2&&w<=5&&S===3&&(s>>w+3&1)===1;if(m===1&&!k){let D=((w<=1?(w+1)%2:w>=6?6+(w+1)%2:w)*4+(S+1)%4)%28;M=(s>>D&1)===1}if(!M)continue;let L=(s>>(v+(m===1?8:5))%28&1)===1?"1":"0.6",I=t+f+S*h,T=t+f+(g-1-S)*h,B=i+f+w*h;b.push(`<rect x="${I.toFixed(1)}" y="${B.toFixed(1)}" width="${d}" height="${d}" fill="${c(a)}" fill-opacity="${L}" />`),b.push(`<rect x="${T.toFixed(1)}" y="${B.toFixed(1)}" width="${d}" height="${d}" fill="${c(a)}" fill-opacity="${L}" />`)}return b},x=$(0),p=o?$(1):[],y=`-${(l*.27).toFixed(2)}s`;return o?`<g>
    <rect class="px-tile-glow" style="animation-delay:${y}" x="${t}" y="${i}" width="${r}" height="${r}" rx="8" fill="${c(a)}" fill-opacity="0.16" stroke="${c(a)}" stroke-opacity="0.32" stroke-width="1.1" />
    <g class="px-sprite-bob" style="animation-delay:${y}">
      <g class="px-frame-a" style="animation-delay:${y}">
        ${x.join(`
        `)}
      </g>
      <g class="px-frame-b" style="animation-delay:${y}">
        ${p.join(`
        `)}
      </g>
    </g>
  </g>`:`<g>
    <rect x="${t}" y="${i}" width="${r}" height="${r}" rx="8" fill="${c(a)}" fill-opacity="0.16" stroke="${c(a)}" stroke-opacity="0.28" stroke-width="1" />
    ${x.join(`
    `)}
  </g>`}function Uo(e,t,i){let r=i/12;return`<g transform="translate(${e}, ${t})">
    ${[[0,0,12,12,"#f5e2a8"],[2,1,8,2,"#1f232c"],[1,2,10,3,"#1f232c"],[3,3,6,5,"#e8c4a0"],[2,4,1,3,"#1f232c"],[9,4,1,3,"#1f232c"],[3,5,2,1,"#262b36"],[7,5,2,1,"#262b36"],[5,5,2,1,"#b89476"],[5,7,2,1,"#c9937a"],[2,8,8,4,"#1b1f28"],[4,8,4,1,"#3b4252"],[1,10,10,2,"#161a22"]].map(([o,l,s,f,g])=>`<rect x="${(o*r).toFixed(1)}" y="${(l*r).toFixed(1)}" width="${(s*r+.3).toFixed(1)}" height="${(f*r+.3).toFixed(1)}" fill="${g}" />`).join(`
    `)}
  </g>`}function jt(e){return e.pixelStyleId==="sunlit-studio"?{isLight:!0,wallBase:"#f7f2e7",wallStripe:"#efe7d6",winFrame:"#8c6239",winGlass:"#8ed3f4",moonFill:"#facc15",screenTop:"#16241f",screenBot:"#0f1b17",monitorOuter:"#dcd4c4",monitorInner:"#bfb5a2",monitorStandA:"#c9bfa9",monitorStandB:"#b5aa94",crtPrompt:"#e6f5ec",crtLineA:"#4ade80",crtLineB:"#86efac",ledColor:"#16a34a",heroBorder:"#cfc5b2",cardBg:"#faf7f0",cardBorder:"#d6ccba",divider:"#e0d7c7",accent:"#15803d",inkPrimary:"#1c1917",inkBody:"#44403c",inkMuted:"#78716c",avatarFrame:"#292524",avatarInnerBorder:"#e7dfd0",floorBase:"#c99768",floorHighlight:"#d9ac80",floorLine:"#ad7c50",woodMain:"#b57b4c",woodDark:"#8f5d35",woodLeg:"#9e683d",chairMain:"#5b6778",chairDark:"#434d5c",lampPole:"#6e7685",lampBase:"#4c5463",plaqueBorder:"#574a3a",heatPalette:["#e8e1d3","#bbf7d0","#4ade80","#16a34a","#166534"]}:e.pixelStyleId==="amber-crt"?{isLight:!1,wallBase:"#201916",wallStripe:"#29201c",winFrame:"#16110f",winGlass:"#36232c",moonFill:"#fde4b8",screenTop:"#1c140b",screenBot:"#140e07",monitorOuter:"#54463c",monitorInner:"#3b3029",monitorStandA:"#453930",monitorStandB:"#5c4d42",crtPrompt:"#fff0d6",crtLineA:"#f0b354",crtLineB:"#fcd58d",ledColor:"#f0b354",heroBorder:"#3d3027",cardBg:"#161311",cardBorder:"#382f28",divider:"#332a23",accent:"#e5a54b",inkPrimary:"#faf4ec",inkBody:"#d9cfc3",inkMuted:"#9e9082",avatarFrame:"#efe4d4",avatarInnerBorder:"#0d1117",floorBase:"#3a2518",floorHighlight:"#523624",floorLine:"#2c1b11",woodMain:"#6e482c",woodDark:"#4d311d",woodLeg:"#593922",chairMain:"#2e3545",chairDark:"#252b38",lampPole:"#3b4354",lampBase:"#2c3342",plaqueBorder:"#0d1117",heatPalette:["#241e19","#5c3b14","#8c5818","#c47d20","#f0b354"]}:{isLight:!1,wallBase:"#171f33",wallStripe:"#1d263e",winFrame:"#0d1322",winGlass:"#0d1b38",moonFill:"#fef9c3",screenTop:"#0d1724",screenBot:"#09111c",monitorOuter:"#3a4760",monitorInner:"#273145",monitorStandA:"#333e54",monitorStandB:"#46546e",crtPrompt:"#e2e8f0",crtLineA:"#4ade80",crtLineB:"#86efac",ledColor:"#4ade80",heroBorder:"#242e45",cardBg:"#11151d",cardBorder:"#262e3d",divider:"#222b3a",accent:"#4ade80",inkPrimary:"#ffffff",inkBody:"#d0d7de",inkMuted:"#8b949e",avatarFrame:"#e6edf3",avatarInnerBorder:"#0d1117",floorBase:"#3a2518",floorHighlight:"#523624",floorLine:"#2c1b11",woodMain:"#6e482c",woodDark:"#4d311d",woodLeg:"#593922",chairMain:"#2e3545",chairDark:"#252b38",lampPole:"#3b4354",lampBase:"#2c3342",plaqueBorder:"#0d1117",heatPalette:["#1c2330","#14532d","#15803d","#22c55e","#4ade80"]}}function Ki(e){let t=jt(e),i=860,r=412,a=2,o=[];for(let v=0;v<i;v+=28)o.push(`<rect x="${v}" y="0" width="14" height="316" fill="${t.wallStripe}" opacity="0.55" />`);let l=e.genres.slice(0,6),s=674,f=l.map((v,k)=>{let M=Math.max(12,Math.min(24,Math.round(12+v.percent/100*18))),A=32+k*7%14,L=160-A,I=s;return s+=M+4,`<g>
      <rect x="${I}" y="${L}" width="${M}" height="${A}" fill="${c(v.color)}" />
      <rect x="${I+2}" y="${L+5}" width="${Math.max(4,M-4)}" height="3" fill="#ffffff" opacity="0.32" />
      <rect x="${I}" y="${L}" width="3" height="${A}" fill="#000000" opacity="0.18" />
    </g>`}).join(`
    `),g=Array.isArray(e.recentCommits)&&e.recentCommits.length>0?e.recentCommits:e.tracks.slice(0,6).map((v,k)=>{let M=["feat","fix","chore","refactor","docs","perf"];return`${v.name}: ${M[k%M.length]}: ${v.description||"update source"}`}),h=[{text:"$ git log --oneline",isPrompt:!0},...g.slice(0,10).map(v=>({text:u(v,34),isPrompt:!1}))],d=17,$=h.length*d,x=v=>h.map((k,M)=>{let A=v+M*d,L=k.isPrompt?t.crtPrompt:M%2===1?t.crtLineA:t.crtLineB;return`<text x="328" y="${A}" font-family="${n}" font-size="10.2" font-weight="${k.isPrompt?"700":"600"}" fill="${L}">${c(k.text)}</text>`}).join(`
      `),p=Math.max(10,Math.round(h.length*1.75)),y=e.animateReels?`<style>
    @keyframes pixelCommitScroll {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-${$}px); }
    }
    @keyframes pixelStarBlink {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 1; }
    }
    @keyframes pixelSteam {
      0% { transform: translateY(0px); opacity: 0.55; }
      100% { transform: translateY(-9px); opacity: 0; }
    }
    @keyframes pixelTail {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(-10deg); }
    }
    .tv-commit-feed { animation: pixelCommitScroll ${p}s linear infinite; }
    .win-star { animation: pixelStarBlink 3.2s ease-in-out infinite; }
    .mug-steam { animation: pixelSteam 2.4s ease-out infinite; }
    .cat-tail { transform-origin: 693px 318px; animation: pixelTail 3.6s ease-in-out infinite; }
  </style>`:"",m=u((e.displayName||e.username||"DEVELOPER").toUpperCase(),18),b=Math.max(210,m.length*14+34),w=Math.round(426-b/2),S=[];for(let v=114;v<236;v+=4)S.push(`<rect x="320" y="${v}" width="214" height="1" fill="#000000" opacity="0.22" />`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Pixel Studio">
  <defs>
    <clipPath id="pxRoomClip">
      <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="14" />
    </clipPath>
    <clipPath id="pxMonitorScreenClip">
      <rect x="321" y="113" width="212" height="122" />
    </clipPath>
    <linearGradient id="pxLampCone" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#f7d969" stop-opacity="${t.isLight?"0.14":"0.26"}" />
      <stop offset="100%" stop-color="#f7d969" stop-opacity="0.02" />
    </linearGradient>
    <linearGradient id="pxScreenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.screenTop}" />
      <stop offset="100%" stop-color="${t.screenBot}" />
    </linearGradient>
  </defs>
  ${y}

  <g clip-path="url(#pxRoomClip)">
    <!-- Striped Wall -->
    <rect x="0" y="0" width="${i}" height="316" fill="${t.wallBase}" />
    ${o.join(`
    `)}

    <!-- Wooden Plank Floor -->
    <rect x="0" y="316" width="${i}" height="96" fill="${t.floorBase}" />
    <rect x="0" y="316" width="${i}" height="8" fill="${t.floorHighlight}" />
    <rect x="0" y="344" width="${i}" height="3" fill="${t.floorLine}" />
    <rect x="0" y="370" width="${i}" height="3" fill="${t.floorLine}" />
    <rect x="0" y="394" width="${i}" height="3" fill="${t.floorLine}" />

    <!-- Sky Window (Top Left) -->
    <rect x="34" y="42" width="194" height="156" fill="${t.winFrame}" />
    <rect x="42" y="50" width="84" height="66" fill="${t.winGlass}" />
    <rect x="134" y="50" width="86" height="66" fill="${t.winGlass}" />
    <rect x="42" y="124" width="84" height="66" fill="${t.winGlass}" />
    <rect x="134" y="124" width="86" height="66" fill="${t.winGlass}" />
    ${t.isLight?`<!-- Daytime pixel sun & fluffy clouds -->
    <rect x="166" y="64" width="22" height="22" fill="${t.moonFill}" />
    <rect x="170" y="60" width="14" height="4" fill="#fde047" />
    <rect x="170" y="86" width="14" height="4" fill="#fde047" />
    <rect x="52" y="76" width="38" height="12" fill="#ffffff" opacity="0.92" />
    <rect x="60" y="68" width="22" height="8" fill="#ffffff" opacity="0.92" />
    <rect x="148" y="146" width="44" height="12" fill="#ffffff" opacity="0.88" />
    <rect x="158" y="138" width="24" height="8" fill="#ffffff" opacity="0.88" />
    <rect x="60" y="156" width="34" height="10" fill="#ffffff" opacity="0.82" />`:`<!-- Pixel stars & crescent moon -->
    <rect class="win-star" x="64" y="72" width="4" height="4" fill="#ffffff" />
    <rect class="win-star" style="animation-delay:-1.4s" x="80" y="148" width="4" height="4" fill="#e2e8f0" />
    <rect class="win-star" style="animation-delay:-2.1s" x="176" y="156" width="4" height="4" fill="#93c5fd" />
    <rect x="154" y="64" width="4" height="4" fill="#cbd5e1" opacity="0.65" />
    <rect x="166" y="72" width="8" height="22" fill="${t.moonFill}" />
    <rect x="174" y="86" width="14" height="8" fill="${t.moonFill}" />
    <rect x="190" y="102" width="4" height="4" fill="#94a3b8" opacity="0.5" />`}
    <!-- Windowsill -->
    <rect x="24" y="196" width="214" height="12" fill="${t.woodMain}" />
    <rect x="24" y="204" width="214" height="4" fill="${t.woodDark}" />

    <!-- Potted Pixel Plant -->
    <rect x="136" y="288" width="48" height="40" fill="#9c502b" />
    <rect x="130" y="282" width="60" height="10" fill="#b35c32" />
    <rect x="156" y="226" width="8" height="56" fill="#2ea043" />
    <rect x="134" y="238" width="22" height="10" fill="#3fb950" />
    <rect x="128" y="256" width="28" height="10" fill="#2ea043" />
    <rect x="164" y="232" width="26" height="10" fill="#3fb950" />
    <rect x="164" y="252" width="24" height="10" fill="#3fb950" />

    <!-- Framed Nameplate Plaque -->
    <rect x="${w}" y="38" width="${b}" height="44" fill="#f3ebd8" stroke="${t.plaqueBorder}" stroke-width="4" />
    <text x="${w+b/2}" y="68" text-anchor="middle" font-family="${n}" font-size="22" font-weight="800" letter-spacing="2.2" fill="#171b24">${c(m)}</text>

    <!-- Analog Wall Clock (Top Right) -->
    <circle cx="754" cy="60" r="24" fill="#f3ebd8" stroke="${t.plaqueBorder}" stroke-width="4" />
    <rect x="752" y="42" width="3" height="5" fill="#1e2430" opacity="0.35" />
    <rect x="752" y="73" width="3" height="5" fill="#1e2430" opacity="0.35" />
    <rect x="736" y="59" width="5" height="3" fill="#1e2430" opacity="0.35" />
    <rect x="767" y="59" width="5" height="3" fill="#1e2430" opacity="0.35" />
    <line x1="754" y1="60" x2="770" y2="55" stroke="#1e2430" stroke-width="3" stroke-linecap="square" />
    <line x1="754" y1="60" x2="746" y2="69" stroke="#1e2430" stroke-width="3" stroke-linecap="square" />
    <circle cx="754" cy="60" r="2.5" fill="#0d1117" />

    <!-- Desk Lamp Light Cone -->
    <polygon points="266,140 314,140 348,242 234,242" fill="url(#pxLampCone)" />
    <rect x="266" y="124" width="48" height="18" fill="#f7d969" />
    <rect x="266" y="138" width="48" height="4" fill="#d9b44a" />
    <rect x="286" y="142" width="8" height="98" fill="${t.lampPole}" />
    <rect x="268" y="236" width="44" height="6" fill="${t.lampBase}" />

    <!-- Pixel TV / Monitor Housing -->
    <rect x="311" y="103" width="232" height="142" fill="${t.monitorOuter}" />
    <rect x="315" y="107" width="224" height="134" fill="${t.monitorInner}" />
    <rect x="321" y="113" width="212" height="122" fill="url(#pxScreenGlow)" />
    <!-- Subtle power LED -->
    <rect x="536" y="186" width="4" height="10" fill="${t.ledColor}" opacity="0.7" />
    <!-- Monitor Stand -->
    <rect x="406" y="245" width="42" height="12" fill="${t.monitorStandA}" />
    <rect x="386" y="253" width="82" height="6" fill="${t.monitorStandB}" />

    <!-- Continuously Scrolling Commit Log on TV Screen -->
    <g clip-path="url(#pxMonitorScreenClip)">
      <g class="tv-commit-feed">
        ${x(129)}
        ${x(129+$)}
      </g>
      ${S.join(`
      `)}
    </g>

    <!-- Wooden Desk -->
    <rect x="248" y="242" width="358" height="18" fill="${t.woodMain}" />
    <rect x="248" y="256" width="358" height="6" fill="${t.woodDark}" />
    <rect x="264" y="262" width="12" height="58" fill="${t.woodLeg}" />
    <rect x="578" y="262" width="12" height="58" fill="${t.woodLeg}" />

    <!-- White Coffee Mug + Steam -->
    <rect x="528" y="216" width="24" height="26" fill="#e6edf3" />
    <rect x="552" y="222" width="7" height="12" fill="#cbd5e1" />
    <rect class="mug-steam" x="534" y="205" width="4" height="7" fill="${t.isLight?"#94a3b8":"#cbd5e1"}" />
    <rect class="mug-steam" style="animation-delay:-1.1s" x="543" y="202" width="4" height="7" fill="${t.isLight?"#94a3b8":"#cbd5e1"}" />

    <!-- Desk Chair Silhouette -->
    <rect x="472" y="220" width="12" height="50" fill="${t.chairMain}" />
    <rect x="418" y="270" width="66" height="12" fill="${t.chairMain}" />
    <rect x="446" y="282" width="12" height="48" fill="${t.chairDark}" />

    <!-- Upper Language Bookshelf -->
    ${f}
    <rect x="668" y="160" width="172" height="10" fill="${t.woodMain}" />
    <rect x="668" y="167" width="172" height="3" fill="${t.woodDark}" />

    <!-- Lower Trophy Shelf -->
    <g transform="translate(782, 206)">
      ${[0,20,40].map(v=>`<g transform="translate(${v}, 0)">
        <rect x="0" y="0" width="14" height="12" fill="#facc15" />
        <rect x="4" y="12" width="6" height="5" fill="#eab308" />
        <rect x="2" y="17" width="10" height="4" fill="#ca8a04" />
      </g>`).join("")}
    </g>
    <rect x="668" y="227" width="172" height="10" fill="${t.woodMain}" />
    <rect x="668" y="234" width="172" height="3" fill="${t.woodDark}" />

    <!-- Sleeping Orange Pixel Cat -->
    <g>
      <rect class="cat-tail" x="668" y="314" width="26" height="8" fill="#d9873b" />
      <rect x="692" y="302" width="62" height="24" fill="#e89c4c" />
      <rect x="738" y="290" width="22" height="22" fill="#e89c4c" />
      <rect x="738" y="284" width="6" height="6" fill="#e89c4c" />
      <rect x="754" y="284" width="6" height="6" fill="#e89c4c" />
      <rect x="743" y="298" width="4" height="3" fill="#2c1c12" />
      <rect x="753" y="298" width="4" height="3" fill="#2c1c12" />
      <rect x="706" y="318" width="16" height="4" fill="#c77930" />
    </g>
  </g>

  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="14" fill="none" stroke="${t.heroBorder}" stroke-width="1.4" />
</svg>`}function Wo(e){let t=jt(e),i=860,r=166,a=2,[o,l]=tt(e.bio||"Building open-source software.",56),s=[];e.location.trim()&&s.push(e.location.trim()),e.role.trim()&&s.push(e.role.trim()),s.push(`${e.followers.toLocaleString()} followers`),s.push(`${e.repoCount.toLocaleString()} repositories`);let f=s.join(" \xB7 "),g=724,h=36,d=94,$=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="${g}" y="${h}" width="${d}" height="${d}" preserveAspectRatio="xMidYMid slice" image-rendering="pixelated" />`:Uo(g,h,d);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="About ${c(e.displayName)}">
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.3" />

  <text x="30" y="38" font-family="${n}" font-size="12" font-weight="700" letter-spacing="1.8" fill="${t.accent}">&gt; ABOUT</text>
  <text x="30" y="74" font-family="${C}" font-size="25" font-weight="800" fill="${t.inkPrimary}">${c(u(e.displayName,34))}</text>
  <text x="30" y="102" font-family="${C}" font-size="14" fill="${t.inkBody}">${c(o)}</text>
  ${l?`<text x="30" y="121" font-family="${C}" font-size="14" fill="${t.inkBody}">${c(l)}</text>`:""}
  <text x="30" y="146" font-family="${n}" font-size="11" fill="${t.inkMuted}">${c(u(f,84))}</text>

  <!-- Crisp framed square pixel avatar -->
  <rect x="${g-4}" y="${h-4}" width="${d+8}" height="${d+8}" fill="${t.avatarFrame}" />
  <rect x="${g-1}" y="${h-1}" width="${d+2}" height="${d+2}" fill="${t.avatarInnerBorder}" />
  ${$}
</svg>`}function Zo(e){let t=jt(e),i=860,r=84,a=2,o=[{value:H(e.totalContributions),label:"COMMITS"},{value:H(e.pullRequests??0),label:"PULL REQS"},{value:H(e.totalStars),label:"STARS"},{value:`${e.longestStreak}D`,label:"BEST STREAK"}],l=i-a*2,s=l/4,f=[1,2,3].map(h=>{let d=a+h*s;return`<line x1="${d}" y1="18" x2="${d}" y2="${r-18}" stroke="${t.divider}" stroke-width="1" />`}).join(`
  `),g=o.map((h,d)=>{let $=a+d*s+s/2;return`<g>
      <text x="${$}" y="40" text-anchor="middle" font-family="${n}" font-size="28" font-weight="800" letter-spacing="1.2" fill="${t.inkPrimary}">${c(h.value)}</text>
      <text x="${$}" y="62" text-anchor="middle" font-family="${n}" font-size="11" font-weight="600" letter-spacing="1.5" fill="${t.inkMuted}">${h.label}</text>
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Developer Stats">
  <rect x="${a}" y="${a}" width="${l}" height="${r-a*2}" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.3" />
  ${f}
  ${g}
</svg>`}function jo(e){let t=jt(e),i=860,r=2,a=e.tracks.slice(0,4),o=Math.max(1,Math.ceil(a.length/2)),l=44,s=132,f=16,g=(i-r*2-f)/2,h=l+o*s+(o-1)*f+r*2,d=a.map((x,p)=>{let y=p%2,m=Math.floor(p/2),b=r+y*(g+f),w=l+m*(s+f),S=x.languageColor||"#3b82f6",[v,k]=tt(x.description||"Repository project",34),M=dt(x.language);return`<g transform="translate(${b.toFixed(1)}, ${w})">
      <rect x="0" y="0" width="${g.toFixed(1)}" height="${s}" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.3" />

      <!-- Animated symmetric 8x8 pixel-art sprite -->
      ${Ho(x.name,16,20,74,S,e.animateReels,p)}

      <text x="108" y="38" font-family="${C}" font-size="16" font-weight="800" fill="${t.inkPrimary}">${c(u(x.name,22))}</text>
      <text x="108" y="59" font-family="${C}" font-size="12" fill="${t.inkMuted}">${c(v)}</text>
      ${k?`<text x="108" y="76" font-family="${C}" font-size="12" fill="${t.inkMuted}">${c(k)}</text>`:""}

      <!-- Bottom star count & square language icon -->
      <text x="108" y="112" font-family="${n}" font-size="12.5" font-weight="700" fill="${t.accent}">\u2605 ${c(H(x.stars))}</text>

      <g transform="translate(${(g-118).toFixed(1)}, 98)">
        <rect x="0" y="0" width="16" height="16" rx="2.5" fill="${c(S)}" />
        <text x="8" y="11.5" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="800" fill="#0b1018">${c(M)}</text>
        <text x="22" y="12.5" font-family="${n}" font-size="11.5" fill="${t.inkMuted}">${c(u(x.language,12))}</text>
      </g>
    </g>`}).join(`
  `),$=e.animateReels?`<style>
    @keyframes pxFrameA {
      0%, 49.9% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes pxFrameB {
      0%, 49.9% { opacity: 0; }
      50%, 100% { opacity: 1; }
    }
    @keyframes pxSpriteBob {
      0%, 49.9% { transform: translateY(0px); }
      50%, 100% { transform: translateY(-2.5px); }
    }
    @keyframes pxTilePulse {
      0%, 100% { fill-opacity: 0.14; stroke-opacity: 0.28; }
      50% { fill-opacity: 0.24; stroke-opacity: 0.52; }
    }
    .px-frame-a { animation: pxFrameA 1.1s steps(1) infinite; }
    .px-frame-b { animation: pxFrameB 1.1s steps(1) infinite; }
    .px-sprite-bob { animation: pxSpriteBob 1.1s steps(1) infinite; }
    .px-tile-glow { animation: pxTilePulse 2.2s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${h}" viewBox="0 0 ${i} ${h}" role="img" aria-label="Pixel Studio Projects">
  ${$}
  <text x="4" y="24" font-family="${n}" font-size="16" font-weight="800" letter-spacing="2" fill="${t.accent}">&gt; PROJECTS</text>
  <line x1="142" y1="19" x2="${i-4}" y2="19" stroke="${t.divider}" stroke-width="1.5" stroke-dasharray="4 6" />
  ${d}
</svg>`}function Yo(e){let t=jt(e),i=860,r=228,a=2,o=e.weeklyBars.length===52?e.weeklyBars.slice(26):Array(26).fill(1),l=Math.max(1,...o),s=16,f=4,g=30,h=62,d=t.heatPalette,$=[];for(let b=0;b<26;b++){let w=o[b]||0,S=w/l;for(let v=0;v<7;v++){let M=Y(`${e.username}-pixel-${b}-${v}`)%100/100,A=0;if(w>0){let D=S*.75+M*.45;D>.96?A=4:D>.72?A=3:D>.45?A=2:D>.2&&(A=1)}let L=g+b*(s+f),I=h+v*(s+f),T=A===4,B=e.animateReels&&T?"px-cell-glow":"",N=T?` style="animation-delay:-${((b*.35+v*.25)%3).toFixed(2)}s"`:"";$.push(`<rect class="${B}"${N} x="${L}" y="${I}" width="${s}" height="${s}" rx="2" fill="${d[A]}" />`)}}let x=d.map((b,w)=>`<rect x="${732+w*13}" y="29" width="10" height="10" rx="2" fill="${b}" />`).join(""),y=[{label:"CURRENT STREAK",value:`${e.currentStreak} ${e.currentStreak===1?"day":"days"}`,valueColor:t.accent},{label:"BEST STREAK",value:`${e.longestStreak} ${e.longestStreak===1?"day":"days"}`,valueColor:t.inkPrimary},{label:"THIS YEAR",value:e.totalContributions.toLocaleString(),valueColor:t.inkPrimary}].map((b,w)=>{let S=h+w*48;return`<g>
      <rect x="574" y="${S}" width="256" height="40" rx="6" fill="${t.heatPalette[0]}" fill-opacity="0.55" stroke="${t.divider}" stroke-width="1" />
      <text x="588" y="${S+23.5}" font-family="${n}" font-size="10" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.2">${b.label}</text>
      <text x="816" y="${S+25.5}" text-anchor="end" font-family="${C}" font-size="18" font-weight="800" fill="${b.valueColor}">${c(b.value)}</text>
    </g>`}).join(`
  `),m=e.animateReels?`<style>
    @keyframes pxHeatGlow {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .px-cell-glow { animation: pxHeatGlow 2.8s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Pixel Studio Activity">
  ${m}
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.3" />

  <text x="30" y="38" font-family="${n}" font-size="12" font-weight="700" letter-spacing="1.8" fill="${t.accent}">&gt; ACTIVITY</text>
  <text x="724" y="37.5" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1" fill="${t.inkMuted}">LESS</text>
  ${x}
  <text x="830" y="37.5" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1" fill="${t.inkMuted}">MORE</text>

  ${$.join(`
  `)}

  ${y}
</svg>`}function qi(e){return{"pixel-hero.svg":Ki(e),"pixel-about.svg":Wo(e),"pixel-stats.svg":Zo(e),"pixel-projects.svg":jo(e),"pixel-activity.svg":Yo(e)}}function nt(e){return e.signalStyleId==="daylight-telemetry"?{bgStart:"#f4f7fc",bgEnd:"#ebf1fa",cardBg:"#ffffff",border:"#cbd7ea",gridLine:"#dce5f5",divider:"#d4dfef",dividerFaint:"#e2eaf7",accent:"#2563eb",accentLight:"#3b82f6",accentBright:"#1d4ed8",accentRing:"#93b4e8",accentRule:"#6090e0",inkPrimary:"#0f172a",inkSecondary:"#1e293b",inkBody:"#475569",inkMuted:"#64748b",inkSubtle:"#7b8ba3",dotHighlight:"#2563eb",dotBase:"#94a8c9",tintMatrix:"0.48 0.25 0.12 0 0.08  0.22 0.50 0.18 0 0.10  0.14 0.24 0.62 0 0.15  0 0 0 1 0",badgeFill:"#e6effc",badgeStroke:"#b2caf2",nodeFill:"#3b82f6",nodeBg:"#f4f7fc",barTrack:"#e2e8f5",energyLevels:["#e5ecf7","#bfdbfe","#60a5fa","#2563eb","#1e40af"],energyHalo:"#3b82f6"}:e.signalStyleId==="radar-emerald"?{bgStart:"#06110e",bgEnd:"#091b16",cardBg:"#071411",border:"#193d32",gridLine:"#122f26",divider:"#1a3f34",dividerFaint:"#16342b",accent:"#34d399",accentLight:"#5eead4",accentBright:"#6ee7b7",accentRing:"#225949",accentRule:"#296e59",inkPrimary:"#f2faf7",inkSecondary:"#e5f5ef",inkBody:"#8eb5a7",inkMuted:"#689485",inkSubtle:"#547d6f",dotHighlight:"#6ee7b7",dotBase:"#2d7a62",tintMatrix:"0.22 0.28 0.16 0 0.02  0.22 0.48 0.28 0 0.08  0.16 0.34 0.32 0 0.05  0 0 0 1 0",badgeFill:"#12332a",badgeStroke:"#2d7a62",nodeFill:"#246652",nodeBg:"#091c17",barTrack:"#132e26",energyLevels:["#122922","#1a4235","#246651","#2e9e79","#6ee7b7"],energyHalo:"#34d399"}:{bgStart:"#060a16",bgEnd:"#091024",cardBg:"#070b18",border:"#1b2a4a",gridLine:"#14203b",divider:"#1c2c52",dividerFaint:"#182545",accent:"#4c82f7",accentLight:"#60a5fa",accentBright:"#93c5fd",accentRing:"#263f73",accentRule:"#2c4987",inkPrimary:"#ffffff",inkSecondary:"#f1f5f9",inkBody:"#8b9cc2",inkMuted:"#6b7da6",inkSubtle:"#5e729e",dotHighlight:"#93c5fd",dotBase:"#3b5998",tintMatrix:"0.32 0.26 0.14 0 0.03  0.22 0.36 0.24 0 0.05  0.18 0.32 0.56 0 0.12  0 0 0 1 0",badgeFill:"#18284a",badgeStroke:"#3b5ea8",nodeFill:"#3b5ea8",nodeBg:"#0a1329",barTrack:"#17233f",energyLevels:["#16213d","#203361","#2e4e94","#4c82f7","#7aa8ff"],energyHalo:"#60a5fa"}}function Vo(e){return Math.min(365,Math.max(e.currentStreak,e.weeklyBars.reduce((t,i)=>t+Math.min(7,i>0?Math.max(1,Math.round(i/2)):0),0)))}function _o(e,t,i,r){let l=i/30,s=[];for(let f=0;f<30;f++)for(let g=0;g<30;g++){let h=(g-15)/15,d=(f-30/2)/(30/2),$=Math.hypot(h/.42,(d+.16)/.48),x=Math.hypot(h/.88,(d-.88)/.56),p=$<1||x<1,y=Math.hypot(h-.12,d+.22)<.25,m=(e+g*l+l/2).toFixed(1),b=(t+f*l+l/2).toFixed(1);if(p){let w=y?"1.5":"1.1",S=y?r.dotHighlight:r.dotBase,v=y?"0.88":"0.62";s.push(`<circle cx="${m}" cy="${b}" r="${w}" fill="${S}" opacity="${v}" />`)}else{let w=Math.max(.08,.46-Math.hypot(h,d)*.28);s.push(`<circle cx="${m}" cy="${b}" r="1.25" fill="${r.accentRing}" opacity="${w.toFixed(2)}" />`)}}return s.join(`
      `)}function Xi(e){let t=nt(e),i=860,r=436,a=2,o=[];for(let k=32;k<i;k+=32)o.push(`<line x1="${k}" y1="0" x2="${k}" y2="${r}" stroke="${t.gridLine}" stroke-width="0.7" opacity="0.55" />`);for(let k=32;k<r;k+=32)o.push(`<line x1="0" y1="${k}" x2="${i}" y2="${k}" stroke="${t.gridLine}" stroke-width="0.7" opacity="0.55" />`);let l=528,s=62,f=250,g=l+f/2,h=s+f/2,d=e.avatarDataUri?`<g clip-path="url(#sigPortraitClip)">
        <image href="${c(e.avatarDataUri)}" x="${l}" y="${s}" width="${f}" height="${f}" preserveAspectRatio="xMidYMid slice" filter="url(#sigBlueTint)" opacity="0.88" />
        <!-- Halftone dot-matrix grid overlay -->
        <rect x="${l}" y="${s}" width="${f}" height="${f}" fill="url(#sigHalftoneGrid)" />
      </g>`:`<g clip-path="url(#sigPortraitClip)">
        <rect x="${l}" y="${s}" width="${f}" height="${f}" fill="${t.nodeBg}" fill-opacity="0.75" />
        ${_o(l,s,f,t)}
      </g>`,$=e.animateReels?`<style>
    @keyframes sigScanSweep {
      0%, 100% { transform: translateY(0px); opacity: 0.35; }
      50% { transform: translateY(${f-24}px); opacity: 0.9; }
    }
    @keyframes sigRingSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes sigDotBlink {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 1; }
    }
    .sig-scan { animation: sigScanSweep 6.4s ease-in-out infinite; }
    .sig-ring-cw { transform-origin: ${g}px ${h}px; animation: sigRingSpin 48s linear infinite; }
    .sig-ring-ccw { transform-origin: ${g}px ${h}px; animation: sigRingSpin 68s linear infinite reverse; }
    .sig-kpi-dot { animation: sigDotBlink 3s ease-in-out infinite; }
  </style>`:"",p=R(e.bio||"Building thoughtful software, open tools, and durable systems.",58,2).map((k,M)=>`<text x="32" y="${216+M*19}" font-family="${C}" font-size="12" fill="${t.inkBody}">${c(k)}</text>`).join(`
    `),y=e.genres.slice(0,3),m=86,b=y.map(k=>{let M=u(k.name,14),A=Math.max(54,Math.min(118,M.length*6.8+20));if(m+A>492)return"";let L=m;return m+=A+8,`<g transform="translate(${L.toFixed(1)}, 264)">
        <rect x="0" y="0" width="${A.toFixed(1)}" height="22" rx="6" fill="${t.badgeFill}" stroke="${t.badgeStroke}" stroke-width="1" />
        <text x="${(A/2).toFixed(1)}" y="14.5" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.accentBright}">${c(M)}</text>
      </g>`}).filter(Boolean).join(`
    `),w=[{label:"REPOSITORIES",value:e.repoCount.toLocaleString()},{label:"STARS",value:e.totalStars.toLocaleString()},{label:"CONTRIBUTIONS",value:e.totalContributions.toLocaleString()},{label:"FOLLOWERS",value:e.followers.toLocaleString()}],S=(i-64)/4,v=w.map((k,M)=>{let A=32+M*S,L=A+S-22,I=e.animateReels?` style="animation-delay:-${(M*.7).toFixed(1)}s"`:"";return`<g>
      <text x="${A.toFixed(1)}" y="370" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="${t.inkMuted}">${k.label}</text>
      <circle class="sig-kpi-dot"${I} cx="${L.toFixed(1)}" cy="366.5" r="2.8" fill="${t.accent}" />
      <text x="${A.toFixed(1)}" y="402" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${c(k.value)}</text>
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Living Identity">
  <defs>
    <linearGradient id="sigBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}" />
      <stop offset="100%" stop-color="${t.bgEnd}" />
    </linearGradient>
    <clipPath id="sigOuterClip">
      <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" />
    </clipPath>
    <clipPath id="sigPortraitClip">
      <rect x="${l}" y="${s}" width="${f}" height="${f}" rx="12" />
    </clipPath>
    <pattern id="sigHalftoneGrid" width="7" height="7" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="${t.bgStart}" fill-opacity="0.45" />
      <circle cx="3.5" cy="3.5" r="2.3" fill="none" stroke="${t.bgStart}" stroke-width="2.1" />
    </pattern>
    <filter id="sigBlueTint">
      <feColorMatrix type="matrix" values="${t.tintMatrix}" />
    </filter>
    <linearGradient id="sigScanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentLight}" stop-opacity="0" />
      <stop offset="20%" stop-color="${t.accentLight}" stop-opacity="0.85" />
      <stop offset="80%" stop-color="${t.accentLight}" stop-opacity="0.85" />
      <stop offset="100%" stop-color="${t.accentLight}" stop-opacity="0" />
    </linearGradient>
  </defs>
  ${$}

  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="url(#sigBg)" stroke="${t.border}" stroke-width="1.4" />

  <g clip-path="url(#sigOuterClip)">
    ${o.join(`
    `)}

    <!-- Top header labels -->
    <text x="32" y="38" font-family="${n}" font-size="10.5" font-weight="600" letter-spacing="2.2" fill="${t.inkMuted}">SIGNAL / LIVING IDENTITY</text>
    <text x="${i-32}" y="38" text-anchor="end" font-family="${n}" font-size="11" font-weight="600" fill="${t.inkBody}">@${c(u(e.username||"username",20))}</text>

    <!-- Left identity title, role, location, bio & focus chips -->
    <text x="32" y="118" font-family="${C}" font-size="34" font-weight="800" fill="${t.inkPrimary}">${c(u(e.displayName,22))}</text>
    <text x="32" y="148" font-family="${n}" font-size="12.5" font-weight="600" fill="${t.accentBright}">${c(u(e.role||"Developer",38))}</text>
    <circle cx="36" cy="168.5" r="2.8" fill="${t.accent}" />
    <text x="46" y="172" font-family="${n}" font-size="11" fill="${t.inkSubtle}">${c(u(e.location||"Worldwide",38))}</text>
    <line x1="32" y1="192" x2="164" y2="192" stroke="${t.accentRule}" stroke-width="1.3" />
    ${p}
    ${b?`<text x="32" y="279" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${t.inkMuted}">FOCUS</text>
    ${b}`:""}

    <!-- Rotating concentric orbital blueprint rings behind portrait -->
    <circle class="sig-ring-cw" cx="${g}" cy="${h}" r="144" fill="none" stroke="${t.accentRing}" stroke-width="1.1" stroke-dasharray="28 14 8 14" />
    <circle class="sig-ring-ccw" cx="${g}" cy="${h}" r="134" fill="none" stroke="${t.accent}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="60 30" />

    <!-- Dot-matrix / halftone portrait -->
    ${d}

    <!-- Horizontal animated blueprint scanner line -->
    <g class="sig-scan">
      <rect x="${l-10}" y="${s+12}" width="${f+20}" height="2" fill="url(#sigScanGrad)" />
    </g>

    <!-- Bottom divider + 4 KPI columns -->
    <line x1="32" y1="340" x2="${i-32}" y2="340" stroke="${t.dividerFaint}" stroke-width="1" />
    ${v}
  </g>
</svg>`}function Ko(e){let t=nt(e),i=860,r=278,a=2,o=e.genres.slice(0,3);for(;o.length<3;)o.push({name:"Open Source",percent:10,color:t.accentLight});let l=(i-64-48)/3,s=o.map((f,g)=>{let h=32+g*(l+24),d=String(g+1).padStart(2,"0"),$=g===0?"Current focus":"In the build queue";return`<g transform="translate(${h.toFixed(1)}, 114)">
      <text x="0" y="28" font-family="${n}" font-size="28" font-weight="700" fill="${t.accent}">${d}</text>
      <line x1="0" y1="48" x2="${(l-12).toFixed(1)}" y2="48" stroke="${t.divider}" stroke-width="1" />
      <text x="0" y="82" font-family="${n}" font-size="14.5" font-weight="700" fill="${t.inkSecondary}">${c(u(f.name,18))}</text>
      <text x="0" y="106" font-family="${n}" font-size="11" fill="${t.inkMuted}">${$}</text>
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Current Focus \u2014 Ideas taking shape">
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">CURRENT FOCUS</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">Ideas taking shape</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${s}
</svg>`}function qo(e){let t=nt(e),i=860,r=2,a=e.genres.slice(0,8),o=4,l=Math.max(1,Math.ceil(a.length/o)),s=104,f=122,g=f+l*s+22,h=24,d=(i-64-h*(o-1))/o,$=a.map((x,p)=>{let y=p%o,m=Math.floor(p/o),b=32+y*(d+h),w=f+m*s,S=dt(x.name),v=Math.max(1,Math.min(100,x.percent)),k=d-16,M=Math.max(6,Math.round(v/100*k));return`<g transform="translate(${b.toFixed(1)}, ${w})">
      <rect x="0" y="0" width="24" height="24" rx="5" fill="${c(x.color)}" fill-opacity="0.22" stroke="${c(x.color)}" stroke-opacity="0.55" stroke-width="1" />
      <text x="12" y="15.5" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="800" fill="${c(x.color)}">${c(S)}</text>
      <text x="0" y="45" font-family="${n}" font-size="13" font-weight="700" fill="${t.inkSecondary}">${c(u(x.name,14))}</text>
      <text x="0" y="63" font-family="${n}" font-size="10.5" fill="${t.inkMuted}">${v}% of public code</text>
      <rect x="0" y="76" width="${k.toFixed(1)}" height="2.4" rx="1.2" fill="${t.barTrack}" />
      <rect x="0" y="76" width="${M}" height="2.4" rx="1.2" fill="${c(x.color)}" />
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${g}" viewBox="0 0 ${i} ${g}" role="img" aria-label="Technology Spectrum \u2014 The tools behind the work">
  <rect x="${r}" y="${r}" width="${i-r*2}" height="${g-r*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">TECHNOLOGY SPECTRUM</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">The tools behind the work</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${$}
</svg>`}function Xo(e){let t=nt(e),i=860,r=390,a=2,o=e.tracks.slice(0,4),l=[{cx:430,cy:196,r:48,ringR:60},{cx:168,cy:172,r:28,ringR:38},{cx:688,cy:152,r:28,ringR:38},{cx:648,cy:288,r:28,ringR:38}],s=e.animateReels?`<style>
    @keyframes constSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .const-ring { animation: constSpin 40s linear infinite; }
  </style>`:"",f=o.slice(1).map((h,d)=>{let $=l[0],x=l[d+1],p=($.cx+x.cx)/2,y=($.cy+x.cy)/2-(d===2?-18:16);return`<path d="M ${$.cx} ${$.cy} Q ${p} ${y} ${x.cx} ${x.cy}" fill="none" stroke="${t.accentRing}" stroke-width="1.2" stroke-dasharray="3 7" />`}).join(`
  `),g=o.map((h,d)=>{let $=l[d],x=h.languageColor||t.accent,p=dt(h.language),y=$.cy+$.ringR+18,m=y+16;return`<g>
      <circle class="const-ring" style="transform-origin:${$.cx}px ${$.cy}px" cx="${$.cx}" cy="${$.cy}" r="${$.ringR}" fill="none" stroke="${t.accentRing}" stroke-width="1" stroke-dasharray="8 6" />
      <circle cx="${$.cx}" cy="${$.cy}" r="${$.r}" fill="${c(x)}" fill-opacity="0.16" stroke="${c(x)}" stroke-opacity="0.58" stroke-width="1.3" />
      <rect x="${$.cx-12}" y="${$.cy-12}" width="24" height="24" rx="5" fill="${c(x)}" />
      <text x="${$.cx}" y="${$.cy+4}" text-anchor="middle" font-family="${n}" font-size="10" font-weight="800" fill="${t.cardBg}">${c(p)}</text>
      <text x="${$.cx}" y="${y}" text-anchor="middle" font-family="${n}" font-size="13.5" font-weight="700" fill="${t.inkPrimary}">${c(u(h.name,20))}</text>
      <text x="${$.cx}" y="${m}" text-anchor="middle" font-family="${n}" font-size="10" fill="${t.inkMuted}">${c(u(h.language,12))} \xB7 ${h.stars.toLocaleString()} stars</text>
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Project Constellation \u2014 A universe of work">
  ${s}
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">PROJECT CONSTELLATION</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">A universe of work</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${f}
  ${g}
</svg>`}function Qo(e){let t=nt(e),i=860,r=396,a=2,o=e.tracks.slice(0,4),l=228,s=114,f=i-114,g=o.length>1?(f-s)/(o.length-1):0,h=new Date().getFullYear(),d=e.animateReels?`<style>
    @keyframes seqPulseMove {
      0% { transform: translateX(0px); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateX(${f-s}px); opacity: 0; }
    }
    .seq-traveler { animation: seqPulseMove 5.5s linear infinite; }
  </style>`:"",$=o.map((x,p)=>{let y=s+p*g,m=p%2===0,b=x.languageColor||t.accent,w=dt(x.language),S=`${String(p+1).padStart(2,"0")} / ${h}`,v=p===0?22:18,k=m?`<text x="${y.toFixed(1)}" y="142" text-anchor="middle" font-family="${n}" font-size="9.5" fill="${t.inkMuted}">${S}</text>
      <text x="${y.toFixed(1)}" y="162" text-anchor="middle" font-family="${n}" font-size="13.5" font-weight="700" fill="${t.inkPrimary}">${c(u(x.name,16))}</text>
      <text x="${y.toFixed(1)}" y="179" text-anchor="middle" font-family="${C}" font-size="10.5" fill="${t.inkBody}">${c(u(x.description||"Featured repository",26))}</text>
      <text x="${y.toFixed(1)}" y="195" text-anchor="middle" font-family="${n}" font-size="9.5" fill="${t.accent}">${c(u(x.language,11))} \xB7 ${x.stars.toLocaleString()} stars</text>`:`<text x="${y.toFixed(1)}" y="270" text-anchor="middle" font-family="${n}" font-size="13.5" font-weight="700" fill="${t.inkPrimary}">${c(u(x.name,16))}</text>
      <text x="${y.toFixed(1)}" y="287" text-anchor="middle" font-family="${C}" font-size="10.5" fill="${t.inkBody}">${c(u(x.description||"Featured repository",26))}</text>
      <text x="${y.toFixed(1)}" y="303" text-anchor="middle" font-family="${n}" font-size="9.5" fill="${t.accent}">${c(u(x.language,11))} \xB7 ${x.stars.toLocaleString()} stars</text>
      <text x="${y.toFixed(1)}" y="319" text-anchor="middle" font-family="${n}" font-size="9.5" fill="${t.inkMuted}">${S}</text>`;return`<g>
      <circle cx="${y.toFixed(1)}" cy="${l}" r="${v}" fill="${t.nodeBg}" stroke="${c(b)}" stroke-width="1.5" stroke-dasharray="6 4" />
      <rect x="${(y-10).toFixed(1)}" y="${l-10}" width="20" height="20" rx="4" fill="${c(b)}" />
      <text x="${y.toFixed(1)}" y="${l+3.5}" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" fill="${t.cardBg}">${c(w)}</text>
      ${k}
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Project Launch Sequence \u2014 Where the work went next">
  ${d}
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">PROJECT LAUNCH SEQUENCE</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">Where the work went next</text>

  <!-- Sequence rail -->
  <line x1="68" y1="${l}" x2="${i-68}" y2="${l}" stroke="${t.accentRing}" stroke-width="1.5" stroke-dasharray="6 8" />
  ${e.animateReels?`<circle class="seq-traveler" cx="${s}" cy="${l}" r="4" fill="${t.accentLight}" />`:""}

  ${$}

  <line x1="32" y1="348" x2="${i-32}" y2="348" stroke="${t.dividerFaint}" stroke-width="1" stroke-dasharray="2 10" />
  <text x="32" y="372" font-family="${n}" font-size="10.5" fill="${t.inkBody}">${o.length} featured repositories \xB7 follow the line from first signal to latest motion</text>
</svg>`}function Jo(e){let t=nt(e),i=860,r=316,a=2,o=e.tracks.slice(0,4),l=Math.max(1,o.length),s=14,f=(i-64-s*(l-1))/l,g=172,h=l>=4?25:l===3?34:52,d=l>=4?17:l===3?23:32,$=o.map((x,p)=>{let y=32+p*(f+s),m=116,b=x.languageColor||t.accent,w=dt(x.language),S=String(p+1).padStart(2,"0"),k=R(x.description||"Featured open-source repository.",h,3).map((M,A)=>`<text x="14" y="${78+A*16}" font-family="${C}" font-size="10.5" fill="${t.inkBody}">${c(M)}</text>`).join(`
      `);return`<g transform="translate(${y.toFixed(1)}, ${m})">
      <rect x="0" y="0" width="${f.toFixed(1)}" height="${g}" rx="10" fill="${t.nodeBg}" stroke="${t.divider}" stroke-width="1.1" />
      <rect x="14" y="0" width="${(f-28).toFixed(1)}" height="2.4" rx="1.2" fill="${c(b)}" fill-opacity="0.85" />
      <text x="14" y="26" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${t.inkMuted}">${S}</text>
      <rect x="${(f-36).toFixed(1)}" y="11" width="22" height="22" rx="5" fill="${c(b)}" fill-opacity="0.2" stroke="${c(b)}" stroke-opacity="0.55" stroke-width="1" />
      <text x="${(f-25).toFixed(1)}" y="25.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" fill="${c(b)}">${c(w)}</text>
      <text x="14" y="56" font-family="${n}" font-size="13" font-weight="700" fill="${t.inkPrimary}">${c(u(x.name,d))}</text>
      ${k}
      <line x1="14" y1="138" x2="${(f-14).toFixed(1)}" y2="138" stroke="${t.dividerFaint}" stroke-width="1" />
      <circle cx="19" cy="154.5" r="3.2" fill="${c(b)}" />
      <text x="28" y="158" font-family="${n}" font-size="10" fill="${t.inkMuted}">${c(u(x.language,11))}</text>
      <text x="${(f-14).toFixed(1)}" y="158" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.accentBright}">\u2605 ${x.stars.toLocaleString()}</text>
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Shipped Signals \u2014 Built, shipped, shared">
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">SHIPPED SIGNALS</text>
  <text x="${i-32}" y="40" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="${t.accent}">${o.length} FEATURED REPOS</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">Built, shipped, shared</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${$}
</svg>`}function tn(e){let t=nt(e),i=860,r=310,a=2,o=[{value:e.repoCount.toLocaleString(),label:"REPOSITORIES"},{value:e.totalStars.toLocaleString(),label:"STARS"},{value:e.totalContributions.toLocaleString(),label:"CONTRIBUTIONS"},{value:e.followers.toLocaleString(),label:"FOLLOWERS"}],l=(i-64)/4,s=e.animateReels?`<style>
    @keyframes momPulse {
      0%, 100% { fill-opacity: 0.25; stroke-opacity: 0.55; }
      50% { fill-opacity: 0.6; stroke-opacity: 1; }
    }
    .mom-node { animation: momPulse 3s ease-in-out infinite; }
  </style>`:"",f=o.map((g,h)=>{let d=32+h*l,$=e.animateReels?` style="animation-delay:-${(h*.65).toFixed(2)}s"`:"";return`<g transform="translate(${d.toFixed(1)}, 148)">
      <text x="0" y="28" font-family="${n}" font-size="23" font-weight="700" fill="${t.inkPrimary}">${c(g.value)}</text>
      <text x="0" y="52" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${t.inkMuted}">${g.label}</text>
      <circle class="mom-node"${$} cx="10" cy="96" r="8" fill="${t.nodeFill}" fill-opacity="0.35" stroke="${t.accentLight}" stroke-width="1.2" />
      <line x1="28" y1="96" x2="${(l-36).toFixed(1)}" y2="96" stroke="${t.accentRing}" stroke-width="1.2" stroke-dasharray="6 10" />
    </g>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Profile Signal \u2014 Momentum, made visible">
  ${s}
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">PROFILE SIGNAL</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">Momentum, made visible</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />
  ${f}
</svg>`}function en(e){let t=nt(e),i=860,r=342,a=2,o=Vo(e),l=e.weeklyBars.length===52?e.weeklyBars:Array(52).fill(1),s=Math.max(1,...l),f=40,g=128,h=15.1,d=20,$=[];for(let p=0;p<52;p++){let y=l[p]||0,m=y/s;for(let b=0;b<7;b++){let S=Y(`${e.username}-sig-${p}-${b}`)%100/100,v=0;if(y>0){let B=m*.72+S*.45;B>.96?v=4:B>.74?v=3:B>.48?v=2:B>.22&&(v=1)}let k=(f+p*h).toFixed(1),M=(g+b*d).toFixed(1),A=v===4?"5.4":v===3?"3.8":v===2?"2.8":v===1?"2.2":"1.7",L=t.energyLevels[v],I=e.animateReels&&v>=3?" en-star":"",T=e.animateReels&&v>=3?` style="animation-delay:-${((p*.27+b*.4)%4).toFixed(2)}s"`:"";v===4&&$.push(`<circle cx="${k}" cy="${M}" r="9.5" fill="${t.energyHalo}" opacity="0.18" />`),$.push(`<circle class="${I}"${T} cx="${k}" cy="${M}" r="${A}" fill="${L}" />`)}}let x=e.animateReels?`<style>
    @keyframes enTwinkle {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .en-star { animation: enTwinkle 3.2s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Contribution Energy \u2014 Every day leaves a trace">
  ${x}
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">CONTRIBUTION ENERGY</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">Every day leaves a trace</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />

  ${$.join(`
  `)}

  <rect x="86" y="280" width="66" height="2.4" rx="1.2" fill="${t.accent}" />
  <text x="32" y="314" font-family="${n}" font-size="11" fill="${t.inkBody}">${e.totalContributions.toLocaleString()} contributions \xB7 brighter stars mark busier days</text>
  <text x="${i-32}" y="314" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.accentBright}">${e.currentStreak}d current streak \xB7 ${o} active days</text>
</svg>`}function rn(e){let t=nt(e),i=860,r=264,a=2,o=ye(e.website)||`github.com/${e.username||"username"}`,l=716,s=180,f=62,g=59,h=(l+g*Math.cos(-Math.PI/6)).toFixed(1),d=(s+g*Math.sin(-Math.PI/6)).toFixed(1),$=Array.from({length:12},(y,m)=>{let b=m*30*Math.PI/180,w=m%3===0,S=w?f-6:f-3.5,v=(l+S*Math.cos(b)).toFixed(1),k=(s+S*Math.sin(b)).toFixed(1),M=(l+f*Math.cos(b)).toFixed(1),A=(s+f*Math.sin(b)).toFixed(1);return`<line x1="${v}" y1="${k}" x2="${M}" y2="${A}" stroke="${w?t.accentLight:t.accentRing}" stroke-opacity="${w?"0.78":"0.75"}" stroke-width="${w?"1.3":"1"}" />`}).join(`
    `),x=e.email.trim()?{badge:"@",label:"EMAIL",value:u(e.email.trim(),34)}:e.twitter.trim()?{badge:"X",label:"X / TWITTER",value:`@${u(e.twitter.trim().replace(/^@+/,""),30)}`}:e.linkedin.trim()?{badge:"IN",label:"LINKEDIN",value:u(ye(e.linkedin.trim()),34)}:{badge:"TX",label:"BEACON",value:`${u(e.location.trim()||"Worldwide",20)} \xB7 Accepting signals`},p=e.animateReels?`<style>
    @keyframes chOrbitSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes chSweepSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes chCorePulse {
      0% { transform: scale(0.65); opacity: 0.85; }
      75% { transform: scale(2.45); opacity: 0; }
      100% { transform: scale(2.45); opacity: 0; }
    }
    @keyframes chBlipPing {
      0%, 100% { opacity: 0.3; }
      45% { opacity: 1; }
    }
    .ch-orbit { transform-origin: ${l}px ${s}px; animation: chOrbitSpin 34s linear infinite reverse; }
    .ch-sweep { transform-origin: ${l}px ${s}px; animation: chSweepSpin 7.2s linear infinite; }
    .ch-pulse { transform-origin: ${l}px ${s}px; animation: chCorePulse 3.2s ease-out infinite; }
    .ch-blip { animation: chBlipPing 3.6s ease-in-out infinite; }
    .ch-live-dot { animation: chBlipPing 2.4s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Open Channel \u2014 Build the next chapter">
  <defs>
    <radialGradient id="chScopeGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.22" />
      <stop offset="68%" stop-color="${t.badgeFill}" stop-opacity="0.48" />
      <stop offset="100%" stop-color="${t.nodeBg}" stop-opacity="0.92" />
    </radialGradient>
    <linearGradient id="chSweepGrad" x1="${l}" y1="${s-g}" x2="${h}" y2="${d}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0" />
      <stop offset="100%" stop-color="${t.accentLight}" stop-opacity="0.34" />
    </linearGradient>
    <clipPath id="chScopeClip">
      <circle cx="${l}" cy="${s}" r="${f-1}" />
    </clipPath>
  </defs>
  ${p}
  <rect x="${a}" y="${a}" width="${i-a*2}" height="${r-a*2}" rx="18" fill="${t.cardBg}" stroke="${t.border}" stroke-width="1.4" />
  <text x="32" y="40" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="2" fill="${t.inkMuted}">OPEN CHANNEL</text>
  <rect x="${i-148}" y="25" width="116" height="22" rx="11" fill="${t.badgeFill}" fill-opacity="0.7" stroke="${t.badgeStroke}" stroke-width="1" />
  <circle class="ch-live-dot" cx="${i-134}" cy="36" r="3" fill="${t.accent}" />
  <text x="${i-124}" y="39.5" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.accentBright}">SIGNAL LIVE</text>
  <text x="32" y="72" font-family="${n}" font-size="20" font-weight="600" fill="${t.inkSecondary}">Build the next chapter</text>
  <line x1="32" y1="96" x2="${i-32}" y2="96" stroke="${t.divider}" stroke-width="1" stroke-dasharray="4 10" />

  <!-- Subtle channel subtitle -->
  <text x="36" y="122" font-family="${C}" font-size="11.5" fill="${t.inkBody}">Working with people who care about craft, context, and shipping the useful version.</text>

  <!-- GitHub channel row -->
  <g transform="translate(36, 142)">
    <circle cx="11" cy="11" r="10.5" fill="${t.badgeFill}" stroke="${t.accent}" stroke-width="1.1" />
    <text x="11" y="14.5" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="800" fill="${t.accentBright}">GH</text>
    <text x="38" y="15" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${t.inkMuted}">GITHUB</text>
    <text x="148" y="15" font-family="${n}" font-size="12.5" font-weight="700" fill="${t.inkPrimary}">@${c(u(e.username||"username",26))}</text>
  </g>

  <!-- Website channel row -->
  <g transform="translate(36, 180)">
    <rect x="0.5" y="0.5" width="21" height="21" rx="6" fill="${t.badgeFill}" stroke="${t.badgeStroke}" stroke-width="1.1" />
    <path d="M8 14L14 8M9.5 8H14V12.5" fill="none" stroke="${t.accentBright}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
    <text x="38" y="15" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${t.inkMuted}">WEBSITE</text>
    <text x="148" y="15" font-family="${n}" font-size="12.5" font-weight="700" fill="${t.inkPrimary}">${c(u(o,34))}</text>
  </g>

  <!-- Third direct channel / beacon row -->
  <g transform="translate(36, 218)">
    <rect x="0.5" y="0.5" width="21" height="21" rx="6" fill="${t.badgeFill}" stroke="${t.badgeStroke}" stroke-width="1.1" />
    <text x="11" y="14.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" fill="${t.accentBright}">${c(x.badge)}</text>
    <text x="38" y="15" font-family="${n}" font-size="9.5" font-weight="600" letter-spacing="1.4" fill="${t.inkMuted}">${c(x.label)}</text>
    <text x="148" y="15" font-family="${n}" font-size="12.5" font-weight="700" fill="${t.inkPrimary}">${c(x.value)}</text>
  </g>

  <!-- Right live radar scanner & signal transmission beacon -->
  <g>
    <circle cx="${l}" cy="${s}" r="${f}" fill="url(#chScopeGlow)" stroke="${t.accentRule}" stroke-width="1.4" />
    <g clip-path="url(#chScopeClip)">
      <!-- Orthogonal blueprint crosshairs -->
      <line x1="${l-f+6}" y1="${s}" x2="${l+f-6}" y2="${s}" stroke="${t.accentRing}" stroke-opacity="0.55" stroke-width="0.9" stroke-dasharray="3 5" />
      <line x1="${l}" y1="${s-f+6}" x2="${l}" y2="${s+f-6}" stroke="${t.accentRing}" stroke-opacity="0.55" stroke-width="0.9" stroke-dasharray="3 5" />

      <!-- Concentric range rings -->
      <circle cx="${l}" cy="${s}" r="46" fill="none" stroke="${t.accentRing}" stroke-opacity="0.65" stroke-width="0.95" />
      <circle cx="${l}" cy="${s}" r="30" fill="none" stroke="${t.accentRing}" stroke-opacity="0.6" stroke-width="0.9" stroke-dasharray="4 4" />
      <circle cx="${l}" cy="${s}" r="15" fill="none" stroke="${t.accent}" stroke-opacity="0.35" stroke-width="0.9" />

      <!-- Rotating radar sweep cone & scan beam -->
      <g class="ch-sweep">
        <path d="M ${l} ${s} L ${l} ${s-g} A ${g} ${g} 0 0 1 ${h} ${d} Z" fill="url(#chSweepGrad)" />
        <line x1="${l}" y1="${s}" x2="${h}" y2="${d}" stroke="${t.accentBright}" stroke-opacity="0.88" stroke-width="1.35" stroke-linecap="round" />
      </g>

      <!-- Counter-rotating orbital track with satellite nodes -->
      <g class="ch-orbit">
        <circle cx="${l}" cy="${s}" r="46" fill="none" stroke="${t.accent}" stroke-opacity="0.52" stroke-width="1.1" stroke-dasharray="18 12 4 12" />
        <circle cx="${l}" cy="${s-46}" r="5.5" fill="${t.accent}" fill-opacity="0.22" />
        <circle cx="${l}" cy="${s-46}" r="2.5" fill="${t.accentBright}" />
        <circle cx="${l}" cy="${s+46}" r="2.1" fill="${t.accentLight}" />
      </g>

      <!-- Detected signal target blips -->
      <g class="ch-blip">
        <circle cx="${l+25}" cy="${s-25}" r="6" fill="${t.accentLight}" fill-opacity="0.22" />
        <circle cx="${l+25}" cy="${s-25}" r="2.4" fill="${t.accentBright}" />
      </g>
      <g class="ch-blip"${e.animateReels?' style="animation-delay:-1.3s"':""}>
        <circle cx="${l-27}" cy="${s-14}" r="5.2" fill="${t.accent}" fill-opacity="0.2" />
        <circle cx="${l-27}" cy="${s-14}" r="2.1" fill="${t.accentLight}" />
      </g>
      <g class="ch-blip"${e.animateReels?' style="animation-delay:-2.5s"':""}>
        <circle cx="${l+16}" cy="${s+24}" r="5" fill="${t.accent}" fill-opacity="0.18" />
        <circle cx="${l+16}" cy="${s+24}" r="2" fill="${t.accentBright}" />
      </g>

      <!-- Central pulsing transmission core -->
      ${e.animateReels?`<circle class="ch-pulse" cx="${l}" cy="${s}" r="12" fill="none" stroke="${t.accentLight}" stroke-width="1.2" />`:`<circle cx="${l}" cy="${s}" r="20" fill="none" stroke="${t.accentLight}" stroke-opacity="0.35" stroke-width="1.1" />`}
      <circle cx="${l}" cy="${s}" r="9.5" fill="${t.cardBg}" stroke="${t.accentBright}" stroke-width="1.35" />
      <circle cx="${l}" cy="${s}" r="3.6" fill="${t.accentBright}" />
    </g>

    <!-- Perimeter degree tick marks -->
    ${$}
  </g>
</svg>`}function Qi(e){return{"signal-hero.svg":Xi(e),"signal-focus.svg":Ko(e),"signal-spectrum.svg":qo(e),"signal-constellation.svg":Xo(e),"signal-sequence.svg":Qo(e),"signal-projects.svg":Jo(e),"signal-momentum.svg":tn(e),"signal-energy.svg":en(e),"signal-channel.svg":rn(e)}}function Ji(e,t,i,r){let a=i/38;return`<g transform="translate(${e}, ${t}) scale(${a.toFixed(3)})">
    <circle cx="0" cy="0" r="40" fill="#dbe6f2" />
    <circle cx="0" cy="-7" r="15" fill="#d4a373" />
    <path d="M-16 -9 C-16 -24 -7 -28 0 -28 C8 -28 16 -23 16 -9 C13 -16 7 -18 0 -18 C-7 -18 -13 -15 -16 -9 Z" fill="#1e2430" />
    <path d="M-28 38 C-28 16 -15 9 0 9 C15 9 28 16 28 38 Z" fill="#2b425c" />
    <rect x="-11" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <rect x="2" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <line x1="-2" y1="-7.5" x2="2" y2="-7.5" stroke="#181c24" stroke-width="1.4" />
    <text x="0" y="28" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" fill="#e2e8f0" opacity="0.85">${c(r)}</text>
  </g>`}function Yt(e){return e.solarStyleId==="observatory-chart"?{isAtlas:!0,heroBg:"#f4efe2",heroBorder:"#cfc4ad",cardBg:"#faf7ef",cardBorder:"#d6ccb6",divider:"#e3dac8",starFill:"#64748b",orbitRing:"#b5b0a2",sunGlowA:"#d99a38",sunGlowB:"#b87324",sunRing:"#b87324",sunRingInner:"#d99a38",sunRingOuter:"#9a5b18",accent:"#a8641c",inkPrimary:"#162033",inkSecondary:"#2d3b52",inkBody:"#4b5a72",inkMuted:"#637186",inkSubtle:"#7b8799",planetRingStroke:"#475569",planetStroke:"#162033",moonHalo:"#64748b",moonCore:"#1e293b",trackBg:"#e6dfd0",levelColors:["#e8e1d1","#cbd5e1","#64748b","#c6832c","#9a5414"]}:{isAtlas:!1,heroBg:"#070a14",heroBorder:"#1b2438",cardBg:"#0a0f1c",cardBorder:"#1e293b",divider:"#182235",starFill:"#e2e8f0",orbitRing:"#1e293b",sunGlowA:"#fde047",sunGlowB:"#f59e0b",sunRing:"#fbbf24",sunRingInner:"#fde047",sunRingOuter:"#f59e0b",accent:"#fbbf24",inkPrimary:"#ffffff",inkSecondary:"#e2e8f0",inkBody:"#94a3b8",inkMuted:"#64748b",inkSubtle:"#475569",planetRingStroke:"#e2e8f0",planetStroke:"#ffffff",moonHalo:"#94a3b8",moonCore:"#e2e8f0",trackBg:"#141c2f",levelColors:["#131a2c","#1e3358","#3b6ea5","#f59e0b","#fde047"]}}function tr(e){let t=Yt(e),i=860,r=402,a=430,o=202,l=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(m=>m[0]?.toUpperCase()||"").join("")||"UK",s=[];for(let m=0;m<58;m++){let b=Y(`${e.username}-star-${m}`),w=24+b%(i-48),S=26+(b>>8)%(r-56),v=m%7===0?1.5:m%3===0?1.1:.8,k=m%5===0?t.isAtlas?"0.45":"0.75":t.isAtlas?"0.24":"0.35",M=e.animateReels&&m%6===0?" star-twinkle":"",A=e.animateReels&&m%6===0?` style="animation-delay: -${(m*.43%3.5).toFixed(2)}s"`:"";s.push(`<circle class="${M.trim()}"${A} cx="${w}" cy="${S}" r="${v}" fill="${t.starFill}" opacity="${k}" />`)}let f=e.genres.slice(0,4),g=[{r:74,size:10.5,dur:22,delay:-6,ringed:!0},{r:112,size:8.5,dur:30,delay:-2,ringed:!1},{r:146,size:7.5,dur:38,delay:-24,ringed:!1},{r:146,size:6.2,dur:38,delay:-5,ringed:!1}],h=f.map((m,b)=>{let w=g[b],S=`${w.dur}s`,v=`${w.delay}s`,k=`${u(m.name,12)} ${m.percent}%`,M=e.animateReels?`style="animation-duration:${S};animation-delay:${v}"`:`transform="rotate(${b*95+25})"`,A=e.animateReels?`style="animation-duration:${S};animation-delay:${v}"`:`transform="rotate(${-(b*95+25)})"`;return`
      <g transform="translate(${a}, ${o})">
        <g class="${e.animateReels?"orbit-ccw":""}" ${M}>
          <g transform="translate(${w.r}, 0)">
            <g class="${e.animateReels?"counter-ccw":""}" ${A}>
              <!-- Planet glow halo -->
              <circle cx="0" cy="0" r="${(w.size+4.5).toFixed(1)}" fill="${c(m.color)}" opacity="${t.isAtlas?"0.16":"0.22"}" />
              ${w.ringed?`<ellipse cx="0" cy="0" rx="${(w.size+6.5).toFixed(1)}" ry="4.5" fill="none" stroke="${t.planetRingStroke}" stroke-opacity="0.55" stroke-width="1.2" transform="rotate(-18)" />`:""}
              <circle cx="0" cy="0" r="${w.size}" fill="${c(m.color)}" stroke="${t.planetStroke}" stroke-opacity="${t.isAtlas?"0.35":"0.45"}" stroke-width="1" />
              <text x="0" y="${(w.size+13).toFixed(1)}" text-anchor="middle" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkSecondary}">${c(k)}</text>
            </g>
          </g>
        </g>
      </g>`}).join(""),d=e.tracks.slice(0,5),$=[{r:174,dur:46,delay:-32},{r:174,dur:46,delay:-18},{r:174,dur:46,delay:-5},{r:112,dur:30,delay:-17},{r:146,dur:38,delay:-14}],x=d.map((m,b)=>{let w=$[b],S=`${w.dur}s`,v=`${w.delay}s`,k=u(m.name,18),M=e.animateReels?`style="animation-duration:${S};animation-delay:${v}"`:`transform="rotate(${b*72+120})"`,A=e.animateReels?`style="animation-duration:${S};animation-delay:${v}"`:`transform="rotate(${-(b*72+120)})"`;return`
      <g transform="translate(${a}, ${o})">
        <g class="${e.animateReels?"orbit-ccw":""}" ${M}>
          <g transform="translate(${w.r}, 0)">
            <g class="${e.animateReels?"counter-ccw":""}" ${A}>
              <circle cx="0" cy="0" r="6" fill="${t.moonHalo}" opacity="0.16" />
              <circle cx="0" cy="0" r="3.2" fill="${t.moonCore}" stroke="${c(m.languageColor||"#94a3b8")}" stroke-width="1.2" />
              <text x="0" y="13.5" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="500" fill="${t.inkBody}">${c(k)}</text>
            </g>
          </g>
        </g>
      </g>`}).join(""),p=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="${a-28}" y="${o-28}" width="56" height="56" preserveAspectRatio="xMidYMid slice" clip-path="url(#solarSunClip)" />`:`<g clip-path="url(#solarSunClip)">
        ${Ji(a,o,28,l)}
      </g>`,y=e.animateReels?`
      @keyframes orbitCCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(-360deg); }
      }
      @keyframes counterCCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes sunBreathe {
        0%, 100% { opacity: 0.55; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.08); }
      }
      @keyframes starTwinkle {
        0%, 100% { opacity: 0.25; }
        50% { opacity: 0.95; }
      }
      .orbit-ccw {
        transform-origin: 0px 0px;
        animation: orbitCCW 30s linear infinite;
      }
      .counter-ccw {
        transform-origin: 0px 0px;
        animation: counterCCW 30s linear infinite;
      }
      .sun-corona {
        transform-origin: 0px 0px;
        animation: sunBreathe 4.2s ease-in-out infinite;
      }
      .star-twinkle {
        animation: starTwinkle 3.2s ease-in-out infinite;
      }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} Solar System">
  <defs>
    <style>${y}</style>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.sunGlowA}" stop-opacity="${t.isAtlas?"0.45":"0.65"}" />
      <stop offset="45%" stop-color="${t.sunGlowB}" stop-opacity="${t.isAtlas?"0.2":"0.28"}" />
      <stop offset="100%" stop-color="${t.sunGlowB}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="solarCanvasClip">
      <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="12" />
    </clipPath>
    <clipPath id="solarSunClip">
      <circle cx="${a}" cy="${o}" r="28" />
    </clipPath>
  </defs>

  <g clip-path="url(#solarCanvasClip)">
    <!-- Orrery Canvas -->
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.heroBg}" />

    <!-- Starfield -->
    <g>${s.join("")}</g>

    <!-- Header Label -->
    <text x="26" y="30" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkMuted}" letter-spacing="1.6">SOLAR SYSTEM  \xB7  @${c(e.username.toUpperCase())}</text>

    <!-- Concentric Orbital Rings -->
    <g fill="none" stroke="${t.orbitRing}" stroke-width="1">
      <circle cx="${a}" cy="${o}" r="74" stroke-dasharray="3 4" opacity="0.85" />
      <circle cx="${a}" cy="${o}" r="112" stroke-dasharray="3 4" opacity="0.75" />
      <circle cx="${a}" cy="${o}" r="146" stroke-dasharray="3 4" opacity="0.65" />
      <circle cx="${a}" cy="${o}" r="174" stroke-dasharray="2 5" opacity="0.5" />
    </g>

    <!-- Orbiting Moons (Projects) -->
    ${x}

    <!-- Orbiting Planets (Languages) -->
    ${h}

    <!-- Central Glowing Sun = GitHub Owner -->
    <g transform="translate(${a}, ${o})">
      <circle class="${e.animateReels?"sun-corona":""}" cx="0" cy="0" r="56" fill="url(#sunGlow)" />
      <circle cx="0" cy="0" r="32" fill="${t.heroBg}" stroke="${t.sunRing}" stroke-width="2.4" />
    </g>
    ${p}
    <circle cx="${a}" cy="${o}" r="28" fill="none" stroke="${t.sunRingInner}" stroke-opacity="0.65" stroke-width="1.2" />

    <!-- Bottom Legend -->
    <text x="26" y="382" font-family="${n}" font-size="9" fill="${t.inkSubtle}">solar-system</text>
    <text x="834" y="382" text-anchor="end" font-family="${n}" font-size="9" fill="${t.inkMuted}">sun = you  \xB7  planets = languages  \xB7  moons = repos</text>
  </g>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="12" fill="none" stroke="${t.heroBorder}" stroke-width="1.5" />
</svg>`}function an(e){let t=Yt(e),i=860,r=162,a=[];e.location.trim()&&a.push(e.location.trim()),e.role.trim()&&a.push(e.role.trim()),a.push(`${e.followers.toLocaleString()} followers`),a.push(`${e.repoCount.toLocaleString()} repositories`),a.push(`\u2605 ${e.totalStars.toLocaleString()} stars`);let o=a.join("  \xB7  "),l=e.displayName.split(/\s+/).filter(Boolean).slice(0,2).map(f=>f[0]?.toUpperCase()||"").join("")||"UK",s=e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="742" y="41" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#solarProfAvatar)" />`:`<g clip-path="url(#solarProfAvatar)">
        ${Ji(782,81,40,l)}
      </g>`;return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(e.displayName)} The Sun">
  <defs>
    <radialGradient id="sunCardGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.sunRing}" stop-opacity="${t.isAtlas?"0.22":"0.32"}" />
      <stop offset="100%" stop-color="${t.sunRing}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="solarSunCardClip">
      <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="10" />
    </clipPath>
    <clipPath id="solarProfAvatar">
      <circle cx="782" cy="81" r="40" />
    </clipPath>
  </defs>

  <g clip-path="url(#solarSunCardClip)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.cardBg}" />
    <circle cx="782" cy="81" r="76" fill="url(#sunCardGlow)" />

    <text x="28" y="34" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.accent}" letter-spacing="1.6">THE SUN</text>

    <text x="28" y="70" font-family="${C}" font-size="27" font-weight="800" fill="${t.inkPrimary}" letter-spacing="-0.4">${c(u(e.displayName,34))}</text>
    <text x="28" y="96" font-family="${C}" font-size="13.5" font-weight="400" fill="${t.inkBody}">${c(u(e.bio,80))}</text>

    <line x1="28" y1="117" x2="708" y2="117" stroke="${t.divider}" stroke-width="1" />
    <text x="28" y="139" font-family="${n}" font-size="11" font-weight="500" fill="${t.inkMuted}">${c(u(o,88))}</text>

    <!-- Glowing Golden Sun-Ringed Avatar -->
    ${s}
    <circle cx="782" cy="81" r="40" fill="none" stroke="${t.sunRing}" stroke-width="2.5" />
    <circle cx="782" cy="81" r="45" fill="none" stroke="${t.sunRingOuter}" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3" />
  </g>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="10" fill="none" stroke="${t.cardBorder}" stroke-width="1.5" />
</svg>`}function on(e){let t=Yt(e),i=860,r=e.tracks.slice(0,4),a=Math.max(1,Math.ceil(r.length/2)),o=2,l=16,s=(i-o*2-l)/2,f=138,g=a*f+(a-1)*l+o*2,h=r.map((d,$)=>{let x=$%2,p=Math.floor($/2),y=o+x*(s+l),m=o+p*(f+l),[b,w]=tt(d.description,48);return`
      <g transform="translate(${y}, ${m})">
        <rect x="0" y="0" width="${s}" height="${f}" rx="10" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.5" />

        <circle cx="24" cy="24" r="3.5" fill="${c(d.languageColor||t.accent)}" />
        <text x="35" y="27.5" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.accent}" letter-spacing="1.4">MOON 0${$+1}</text>
        <text x="${s-20}" y="27" text-anchor="end" font-size="11" fill="${t.inkMuted}">\u263E</text>

        <text x="20" y="54" font-family="${C}" font-size="15.5" font-weight="800" fill="${t.inkPrimary}">${c(u(d.name,33))}</text>

        <text x="20" y="75" font-family="${C}" font-size="11.5" font-weight="400" fill="${t.inkBody}">${c(b)}</text>
        ${w?`<text x="20" y="92" font-family="${C}" font-size="11.5" font-weight="400" fill="${t.inkBody}">${c(w)}</text>`:""}

        <line x1="20" y1="106" x2="${s-20}" y2="106" stroke="${t.divider}" stroke-width="1" />

        <text x="20" y="124" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkMuted}">\u2605 ${d.stars}</text>
        <circle cx="72" cy="120" r="3.8" fill="${c(d.languageColor||"#38bdf8")}" />
        <text x="82" y="124" font-family="${n}" font-size="10.5" font-weight="600" fill="${t.inkSecondary}">${c(u(d.language,16))}</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${g}" viewBox="0 0 ${i} ${g}" role="img" aria-label="Solar System Moons">
  ${h}
</svg>`}function nn(e){let t=Yt(e),i=860,r=e.genres.slice(0,6),a=34,o=52,l=Math.max(130,o+r.length*a+18),s=Math.max(1,...r.map(d=>d.percent)),f=204,g=568,h=r.map((d,$)=>{let x=o+$*a,p=Math.max(18,Math.round(d.percent/s*(g*.94)));return`
      <g transform="translate(0, ${x})">
        <circle cx="34" cy="8.5" r="7.5" fill="${c(d.color)}" opacity="0.2" />
        <circle cx="34" cy="8.5" r="4.8" fill="${c(d.color)}" />
        <text x="50" y="13" font-family="${C}" font-size="13" font-weight="700" fill="${t.inkPrimary}">${c(u(d.name,16))}</text>

        <rect x="${f}" y="3.5" width="${g}" height="9.5" rx="4.75" fill="${t.trackBg}" />
        <rect x="${f}" y="3.5" width="${p}" height="9.5" rx="4.75" fill="${c(d.color)}" />

        <text x="830" y="13" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.inkSecondary}">${d.percent}%</text>
      </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${l}" viewBox="0 0 ${i} ${l}" role="img" aria-label="Solar System Planets">
  <rect x="1.5" y="1.5" width="${i-3}" height="${l-3}" rx="10" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.5" />
  <text x="28" y="32" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.accent}" letter-spacing="1.6">PLANETS</text>
  ${h}
</svg>`}function ln(e){let t=Yt(e),i=860,r=212,a=e.weeklyBars.length===52?e.weeklyBars.slice(26):Array(26).fill(1),o=Math.max(1,...a),l=12,s=4,f=28,g=56,h=t.levelColors,d=[];for(let x=0;x<26;x++){let p=a[x]||0,y=p/o;for(let m=0;m<7;m++){let b=Y(`${e.username}-solar-${x}-${m}`),w=0;if(p>0&&b%100/100<Math.min(.92,.22+y*.72)){let I=y*.75+(b>>4)%100/300;I>.8?w=4:I>.56?w=3:I>.34?w=2:w=1}let S=f+x*(l+s),v=g+m*(l+s),k=w>=3,M=e.animateReels&&k?"orbit-glow":"",A=k?` style="animation-delay: -${((x*.19+m*.33)%3).toFixed(2)}s"`:"";d.push(`<rect class="${M}"${A} x="${S}" y="${v}" width="${l}" height="${l}" rx="2.5" fill="${h[w]}" />`)}}let $=e.animateReels?`
      @keyframes orbitCellGlow {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .orbit-glow {
        animation: orbitCellGlow 2.8s ease-in-out infinite;
      }
    `:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Orbit Log 26 Weeks">
  <defs>
    <style>${$}</style>
  </defs>

  <rect x="1.5" y="1.5" width="${i-3}" height="${r-3}" rx="10" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1.5" />
  <text x="28" y="32" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.accent}" letter-spacing="1.6">ORBIT LOG  \xB7  26 WEEKS</text>

  <!-- 26x7 Cosmic Contribution Heatmap -->
  <g id="solar-grid">
    ${d.join("")}
  </g>

  <line x1="478" y1="50" x2="478" y2="178" stroke="${t.divider}" stroke-width="1" />

  <!-- Right Stacked Orbital Metrics -->
  <g transform="translate(516, 52)">
    <text x="0" y="10" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">DAYS IN ORBIT</text>
    <text x="0" y="34" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.currentStreak} ${e.currentStreak===1?"day":"days"}</text>

    <text x="0" y="66" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">LONGEST ORBIT</text>
    <text x="0" y="90" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.longestStreak} ${e.longestStreak===1?"day":"days"}</text>

    <text x="0" y="122" font-family="${n}" font-size="9.5" font-weight="600" fill="${t.inkMuted}" letter-spacing="1.1">REVOLUTIONS THIS YEAR</text>
    <text x="0" y="146" font-family="${C}" font-size="22" font-weight="800" fill="${t.inkPrimary}">${e.totalContributions.toLocaleString()}</text>
  </g>
</svg>`}function er(e){return{"solar-hero.svg":tr(e),"solar-sun.svg":an(e),"solar-moons.svg":on(e),"solar-planets.svg":nn(e),"solar-orbit-log.svg":ln(e)}}function Vt(e){return e.ukiyoeStyleId==="sumi-indigo"?{isDark:!0,bg:"#101724",surface:"#162032",surfaceAlt:"#1e2b42",border:"#2c3d59",ink:"#ede8dd",inkMuted:"#a5b0c0",inkSubtle:"#738196",vermilion:"#c9654a",indigo:"#63a692",waveMid:"#243a59",mist:"#94a9c4",barTrack:"#1f2c42",heat:["#1a2538","#2a4557","#3f6a73","#63a692","#c9654a"]}:{isDark:!1,bg:"#f4ede0",surface:"#faf5eb",surfaceAlt:"#ebe2d1",border:"#d3c7b2",ink:"#1d1c1a",inkMuted:"#4e4b44",inkSubtle:"#7e786c",vermilion:"#b93b2f",indigo:"#31526d",waveMid:"#567891",mist:"#e7decb",barTrack:"#e3dac8",heat:["#e7dfd0","#bfd0dc","#7ca0b8","#31526d","#b93b2f"]}}function sn(e,t,i,r){let a=t+13,o=i+13,l=e%4;return l===0?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.vermilion}" stroke-width="1.2" />
      <circle cx="${a}" cy="${o-1}" r="4.2" fill="${r.vermilion}" />
      <path d="M ${a-7},${o+4} Q ${a-3},${o+1} ${a},${o+4} T ${a+7},${o+4}" fill="none" stroke="${r.indigo}" stroke-width="1.6" stroke-linecap="round" />
    </g>`:l===1?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.indigo}" stroke-width="1.2" />
      <path d="M ${a},${o+5} L ${a-7},${o-2} A 9,9 0 0 1 ${a+7},${o-2} Z" fill="${r.indigo}" opacity="0.88" />
      <circle cx="${a}" cy="${o+5}" r="1.4" fill="${r.vermilion}" />
    </g>`:l===2?`<g>
      <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.indigo}" stroke-width="1.2" />
      <polygon points="${a-7},${o+5} ${a-1.5},${o-5} ${a+1.5},${o-5} ${a+7},${o+5}" fill="${r.indigo}" />
      <polygon points="${a-2.6},${o-2.4} ${a-1.5},${o-5} ${a+1.5},${o-5} ${a+2.6},${o-2.4}" fill="${r.bg}" />
    </g>`:`<g>
    <circle cx="${a}" cy="${o}" r="11" fill="${r.surfaceAlt}" stroke="${r.vermilion}" stroke-width="1.2" />
    <rect x="${a-4.5}" y="${o-5}" width="9" height="10" rx="4" fill="${r.vermilion}" opacity="0.9" />
    <line x1="${a-3}" y1="${o-6.5}" x2="${a+3}" y2="${o-6.5}" stroke="${r.ink}" stroke-width="1.3" />
    <line x1="${a-3}" y1="${o+6.5}" x2="${a+3}" y2="${o+6.5}" stroke="${r.ink}" stroke-width="1.3" />
  </g>`}function ir(e){let t=Vt(e),i=860,r=376,a=e.displayName.trim()||e.username.trim()||"Artisan",o=e.username.trim()||"artisan",l=e.role.trim()||"Software Craftsperson",s=(e.location.trim()||"KYOTO").toUpperCase(),f=R(e.bio.trim()||"Shaping quiet, enduring software with woodblock clarity and care.",44,2),g=z(e.displayName,e.username),h=e.animateReels?`<style>
    @keyframes mistDrift {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(18px); }
    }
    .uk-mist { animation: mistDrift 10s ease-in-out infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Zen Ukiyo-e Hero">
  <defs>
    <clipPath id="uk-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="uk-hero-av"><circle cx="78" cy="126" r="34" /></clipPath>
    <clipPath id="uk-scene"><rect x="506" y="42" width="322" height="292" rx="8" /></clipPath>
  </defs>
  ${h}
  <g clip-path="url(#uk-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <!-- Inner double woodblock border -->
    <rect x="12" y="12" width="${i-24}" height="${r-24}" rx="6" fill="none" stroke="${t.border}" stroke-width="1.2" />

    <!-- Right-hand Woodblock Landscape Plate -->
    <g clip-path="url(#uk-scene)">
      <rect x="506" y="42" width="322" height="292" fill="${t.surfaceAlt}" />
      <!-- Setting crimson sun -->
      <circle cx="722" cy="116" r="44" fill="${t.vermilion}" opacity="0.88" />
      <!-- Distant ridge -->
      <path d="M 506,232 Q 586,184 654,218 T 828,204 L 828,334 L 506,334 Z" fill="${t.waveMid}" opacity="0.38" />
      <!-- Mount Fuji silhouette -->
      <path d="M 526,262 Q 618,224 650,156 L 676,156 Q 708,224 800,262 Z" fill="${t.indigo}" />
      <!-- Snow cap -->
      <path d="M 633,189 L 650,156 L 676,156 L 693,189 L 678,182 L 664,191 L 648,181 Z" fill="${t.bg}" opacity="0.92" />
      <!-- Drifting woodblock mist band -->
      <g class="uk-mist" opacity="0.65">
        <rect x="520" y="218" width="132" height="12" rx="6" fill="${t.mist}" />
        <rect x="668" y="202" width="116" height="10" rx="5" fill="${t.mist}" />
      </g>
      <!-- Foreground stylised wave bands -->
      <path d="M 506,274 Q 560,248 616,274 T 726,274 T 828,266 L 828,334 L 506,334 Z" fill="${t.indigo}" opacity="0.88" />
      <path d="M 506,302 Q 574,282 642,302 T 828,298 L 828,334 L 506,334 Z" fill="${t.ink}" opacity="0.28" />
      <!-- Hanko Vermilion Seal Stamp inside print -->
      <rect x="780" y="58" width="32" height="32" rx="3" fill="${t.vermilion}" />
      <rect x="783" y="61" width="26" height="26" rx="1.5" fill="none" stroke="${t.bg}" stroke-width="1" />
      <text x="796" y="79" text-anchor="middle" font-family="${P}" font-size="13" font-weight="700" fill="${t.bg}">${c(g)}</text>
    </g>
    <rect x="506" y="42" width="322" height="292" rx="8" fill="none" stroke="${t.border}" stroke-width="1.2" />

    <!-- Left Typography & Identity -->
    <text x="42" y="54" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="2.2" fill="${t.vermilion}">EDITION MONOGRAPH \xB7 ${c(s)}</text>
    <line x1="42" y1="66" x2="474" y2="66" stroke="${t.border}" stroke-width="1" />

    <g clip-path="url(#uk-hero-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="44" y="92" width="68" height="68" preserveAspectRatio="xMidYMid slice" />`:`<rect x="44" y="92" width="68" height="68" fill="${t.surfaceAlt}" />
             <text x="78" y="135" text-anchor="middle" font-family="${P}" font-size="22" font-weight="700" fill="${t.vermilion}">${c(g)}</text>`}
    </g>
    <circle cx="78" cy="126" r="34" fill="none" stroke="${t.vermilion}" stroke-width="1.4" />

    <text x="128" y="114" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${t.indigo}">${c(u(l.toUpperCase(),30))}</text>
    <text x="128" y="148" font-family="${P}" font-size="${a.length>15?28:34}" font-weight="700" fill="${t.ink}">${c(u(a,20))}</text>
    <text x="128" y="168" font-family="${n}" font-size="11" fill="${t.inkMuted}">@${c(o)}</text>

    <text x="42" y="210" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="42" y="230" font-family="${C}" font-size="13" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Quiet editorial counters separated by vertical ink hairlines -->
    <line x1="42" y1="262" x2="474" y2="262" stroke="${t.border}" stroke-width="1" />
    <text x="42" y="286" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">PLATES</text>
    <text x="42" y="316" font-family="${P}" font-size="24" font-weight="700" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <line x1="154" y1="274" x2="154" y2="324" stroke="${t.border}" stroke-width="1" />
    <text x="172" y="286" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">STARS</text>
    <text x="172" y="316" font-family="${P}" font-size="24" font-weight="700" fill="${t.vermilion}">${e.totalStars.toLocaleString()}</text>

    <line x1="286" y1="274" x2="286" y2="324" stroke="${t.border}" stroke-width="1" />
    <text x="304" y="286" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${t.inkSubtle}">STROKES / YR</text>
    <text x="304" y="316" font-family="${P}" font-size="24" font-weight="700" fill="${t.indigo}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function cn(e){let t=Vt(e),i=860,r=200,a=e.displayName.trim()||e.username.trim()||"Artisan",o=u(e.bio.trim()||"Crafted software monographs balanced between form and utility.",88),l=z(e.displayName,e.username),f=[{label:"PLATES",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.vermilion},{label:"STROKES",value:e.totalContributions.toLocaleString(),color:t.indigo},{label:"PATRONS",value:e.followers.toLocaleString(),color:t.ink}].map((g,h)=>{let d=166+h*169;return`<g>
        <rect x="${d}" y="124" width="157" height="52" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <text x="${d+14}" y="144" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">${g.label}</text>
        <text x="${d+14}" y="166" font-family="${P}" font-size="18" font-weight="700" fill="${g.color}">${g.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Monograph Scroll">
  <defs>
    <clipPath id="uk-sc-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath>
    <clipPath id="uk-sc-av"><circle cx="88" cy="118" r="50" /></clipPath>
  </defs>
  <g clip-path="url(#uk-sc-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.vermilion}">MONOGRAPH SCROLL</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">@${c(e.username||"artisan")} \xB7 ${c(e.location||"Kyoto")}</text>

    <g clip-path="url(#uk-sc-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="38" y="68" width="100" height="100" preserveAspectRatio="xMidYMid slice" />`:`<rect x="38" y="68" width="100" height="100" fill="${t.surfaceAlt}" />
             <text x="88" y="128" text-anchor="middle" font-family="${P}" font-size="28" font-weight="700" fill="${t.vermilion}">${c(l)}</text>`}
    </g>
    <circle cx="88" cy="118" r="50" fill="none" stroke="${t.vermilion}" stroke-width="1.4" />

    <text x="166" y="84" font-family="${P}" font-size="26" font-weight="700" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="80" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.indigo}">${c((e.role||"Craftsperson").toUpperCase())}</text>
    <text x="166" y="106" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(o)}</text>
    ${f}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function fn(e){let t=Vt(e),i=860,r=342,o=e.tracks.slice(0,4).map((l,s)=>{let f=s%2,g=Math.floor(s/2),h=28+f*410,d=60+g*136,$=394,x=122,p=R(l.description||"Selected woodblock software edition.",46,2);return`<g>
        <rect x="${h}" y="${d}" width="${$}" height="${x}" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1.1" />
        ${sn(s,h+14,d+12,t)}
        <text x="${h+48}" y="${d+25}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="${t.vermilion}">PLATE 0${s+1}</text>
        <text x="${h+$-16}" y="${d+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="700" fill="${t.vermilion}">\u2605 ${l.stars.toLocaleString()}</text>
        <line x1="${h+14}" y1="${d+44}" x2="${h+$-16}" y2="${d+44}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${h+14}" y="${d+65}" font-family="${P}" font-size="18" font-weight="700" fill="${t.ink}">${c(u(l.name,28))}</text>
        <text x="${h+14}" y="${d+83}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[0]||"")}</text>
        ${p[1]?`<text x="${h+14}" y="${d+98}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(p[1])}</text>`:""}

        <text x="${h+14}" y="${d+114}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.indigo}">${c(u(l.language||"INK",16).toUpperCase())}</text>
        <text x="${h+$-16}" y="${d+114}" text-anchor="end" font-family="${n}" font-size="9" fill="${t.inkSubtle}">ARCHIVED</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Woodblock Exhibition Plates">
  <defs><clipPath id="uk-pl-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#uk-pl-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.vermilion}">EXHIBITION PLATES \xB7 01 \u2014 04</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">SELECTED WORKS</text>
    ${o}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function dn(e){let t=Vt(e),i=e.genres.slice(0,6),r=860,a=42,o=Math.max(176,66+i.length*a+18),l=[t.vermilion,t.indigo,t.waveMid,"#8a6b48","#5c7a67","#7b5f7a"],s=i.map((f,g)=>{let h=56+g*a,d=Math.max(14,Math.round(f.percent/100*510)),$=l[g%l.length];return`<g>
        <rect x="28" y="${h}" width="804" height="34" rx="6" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <rect x="42" y="${h+11}" width="12" height="12" rx="2" fill="${$}" />
        <text x="66" y="${h+21.5}" font-family="${P}" font-size="13.5" font-weight="700" fill="${t.ink}">${c(u(f.name,16))}</text>
        <rect x="228" y="${h+12}" width="510" height="10" rx="2" fill="${t.barTrack}" />
        <rect x="228" y="${h+12}" width="${d}" height="10" rx="2" fill="${$}" opacity="0.9" />
        <text x="816" y="${h+21.5}" text-anchor="end" font-family="${n}" font-size="12" font-weight="700" fill="${t.ink}">${f.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Mineral Pigment Palette">
  <defs><clipPath id="uk-pg-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#uk-pg-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${r}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.vermilion}">MINERAL PIGMENTS \xB7 LANGUAGES</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">COMPOSITION</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function hn(e){let t=Vt(e),i=860,r=226,a=e.weeklyBars.slice(-26),o=Math.max(1,...a),l=[];for(let s=0;s<26;s++){let g=(a[s]??0)/o;for(let h=0;h<7;h++){let d=(s*5+h*7)%11/11,$=g<=.01?0:Math.min(4,Math.max(1,Math.round(g*3.4+d*.9))),x=32+s*20,p=70+h*18;l.push(`<rect x="${x}" y="${p}" width="14" height="14" rx="2" fill="${t.heat[$]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Four Seasons 26-Week Cadence">
  <defs><clipPath id="uk-se-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" /></clipPath></defs>
  <g clip-path="url(#uk-se-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="38" fill="${t.surface}" />
    <line x1="0" y1="38" x2="${i}" y2="38" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="24" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.8" fill="${t.vermilion}">FOUR SEASONS \xB7 26 WEEKS</text>
    <text x="832" y="24" text-anchor="end" font-family="${n}" font-size="10" fill="${t.inkMuted}">INK CADENCE</text>

    ${l.join("")}

    <rect x="576" y="62" width="256" height="140" rx="7" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="596" y="88" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">CURRENT FLOW</text>
    <text x="812" y="90" text-anchor="end" font-family="${P}" font-size="18" font-weight="700" fill="${t.vermilion}">${e.currentStreak}d</text>
    <line x1="596" y1="104" x2="812" y2="104" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="130" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST FLOW</text>
    <text x="812" y="132" text-anchor="end" font-family="${P}" font-size="18" font-weight="700" fill="${t.indigo}">${e.longestStreak}d</text>
    <line x1="596" y1="146" x2="812" y2="146" stroke="${t.border}" stroke-width="0.9" />

    <text x="596" y="174" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">STROKES / YEAR</text>
    <text x="812" y="176" text-anchor="end" font-family="${P}" font-size="18" font-weight="700" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="10" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function rr(e){return{"ukiyoe-hero.svg":ir(e),"ukiyoe-scroll.svg":cn(e),"ukiyoe-plates.svg":fn(e),"ukiyoe-pigments.svg":dn(e),"ukiyoe-seasons.svg":hn(e)}}var Me="'Barlow Condensed', 'DIN Condensed', 'Arial Narrow', 'Impact', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";function _t(e){let t=xt(e),i=pe(t?.font,at),r=!!i,a=t?.font.scope??"display",o=r&&(a==="all"||a==="full");return{hasFont:r,display:r?`'${at}', ${Me}`:Me,headerTitle:o?`'${at}', ${n}`:n,label:o?`'${at}', ${C}`:C,sans:C,mono:n,styleBlock(l=""){let s=`${i}${l}`.trim();return s?`<style>
${s}
  </style>`:""}}}function Kt(e,t){if(e.valorantStyleId==="rank-edition"){let r=t.id!=="immortal";return{isLight:!1,isRankEdition:!0,bg:t.bg,surface:t.surface,surfaceAlt:t.surfaceAlt,border:t.border,borderStrong:t.borderStrong,gridLine:t.gridLine,watermark:t.watermark,crimson:t.primary,crimsonDim:t.primaryDim,crimsonInk:r?"#0f1419":"#ffffff",radianite:t.secondary,radianiteDim:t.secondaryDim,radianiteInk:"#0f1419",gold:t.gold,ink:t.ink,inkMuted:t.inkMuted,inkSubtle:t.inkSubtle,barTrack:t.barTrack,heat:t.heat,keycapBg:t.ink,keycapInk:t.bg}}return e.valorantStyleId==="radianite-light"?{isLight:!0,isRankEdition:!1,bg:"#ece8e1",surface:"#e3ded5",surfaceAlt:"#dbd5ca",border:"#bfb7aa",borderStrong:"#0f1923",gridLine:"#d6cfc3",watermark:"#dfd9ce",crimson:"#ff4655",crimsonDim:"#e13444",crimsonInk:"#ffffff",radianite:"#0f8b7d",radianiteDim:"#0b685d",radianiteInk:"#ffffff",gold:"#c27b14",ink:"#0f1923",inkMuted:"#3e4a56",inkSubtle:"#68737e",barTrack:"#d1cabd",heat:["#dcd6ca","#f6b8bd","#f47b85","#ff4655","#0f8b7d"],keycapBg:"#0f1923",keycapInk:"#ece8e1"}:{isLight:!1,isRankEdition:!1,bg:"#0f1923",surface:"#152230",surfaceAlt:"#1b2b3b",border:"#25374a",borderStrong:"#364f69",gridLine:"#172534",watermark:"#162433",crimson:"#ff4655",crimsonDim:"#c73240",crimsonInk:"#ffffff",radianite:"#2ee8c2",radianiteDim:"#199d84",radianiteInk:"#0f1923",gold:"#f5c451",ink:"#ece8e1",inkMuted:"#9db0c4",inkSubtle:"#60768c",barTrack:"#1c2c3c",heat:["#162433","#4b2330","#9c2d3c","#ff4655","#2ee8c2"],keycapBg:"#ece8e1",keycapInk:"#0f1923"}}function O(e,t,i,r,a){return[`${e+a},${t}`,`${e+i},${t}`,`${e+i},${t+r-a}`,`${e+i-a},${t+r}`,`${e},${t+r}`,`${e},${t+a}`].join(" ")}function ce(e,t,i,r=4){return`<g stroke="${i}" stroke-width="1" opacity="0.75">
    <line x1="${e-r}" y1="${t}" x2="${e+r}" y2="${t}" />
    <line x1="${e}" y1="${t-r}" x2="${e}" y2="${t+r}" />
  </g>`}function qt(e,t,i,r=1){return`<g transform="translate(${e}, ${t}) scale(${r})" fill="${i}">
    <polygon points="0,2 9,14 4.2,14 0,8.2" />
    <polygon points="18,2 10.6,12 13.8,12 18,6.5" />
    <polygon points="5.5,2 11.4,10.2 14.5,10.2 8.8,2" opacity="0.88" />
  </g>`}function gn(e,t,i,r){let a=e%4;return a===0?`<g transform="translate(${t}, ${i})" fill="${r}">
      <polygon points="9,0 11.4,6.6 18,9 11.4,11.4 9,18 6.6,11.4 0,9 6.6,6.6" />
      <rect x="7.5" y="7.5" width="3" height="3" fill="#0f1923" transform="rotate(45 9 9)" />
    </g>`:a===1?`<g transform="translate(${t}, ${i})" fill="none" stroke="${r}" stroke-width="1.6">
      <polygon points="9,1 16,5 16,13 9,17 2,13 2,5" />
      <polygon points="9,4.5 13,9 9,13.5 5,9" fill="${r}" stroke="none" />
    </g>`:a===2?`<g transform="translate(${t}, ${i})" fill="none" stroke="${r}" stroke-width="1.7">
      <circle cx="9" cy="9" r="6.8" stroke-dasharray="14 4" />
      <circle cx="9" cy="9" r="2.6" fill="${r}" stroke="none" />
      <line x1="9" y1="0" x2="9" y2="3.2" />
      <line x1="9" y1="14.8" x2="9" y2="18" />
    </g>`:`<g transform="translate(${t}, ${i})" fill="none" stroke="${r}" stroke-width="1.6">
    <polygon points="9,1 16,4 15,12.5 9,17 3,12.5 2,4" />
    <line x1="9" y1="4.5" x2="9" y2="13.5" />
    <line x1="5.2" y1="8.8" x2="12.8" y2="8.8" />
  </g>`}var $n=["DUELIST","INITIATOR","CONTROLLER","SENTINEL"];function ar(e,t,i,r,a,o,l=Me){let s=e+i/2,f=t+r/2;return`<g>
    <rect x="${e}" y="${t}" width="${i}" height="${r}" fill="${o.isLight?"#162432":"#0b131c"}" />
    <line x1="${e}" y1="${t+r}" x2="${e+i}" y2="${t}" stroke="${o.crimson}" stroke-width="1.2" opacity="0.28" />
    <line x1="${e+12}" y1="${t+r}" x2="${e+i}" y2="${t+12}" stroke="${o.radianite}" stroke-width="0.9" opacity="0.22" />
    <polygon points="${s},${f-34} ${s+28},${f-14} ${s+22},${f+26} ${s},${f+36} ${s-22},${f+26} ${s-28},${f-14}" fill="none" stroke="${o.crimson}" stroke-width="1.8" />
    <polygon points="${s},${f-26} ${s+20},${f-10} ${s+15},${f+19} ${s},${f+27} ${s-15},${f+19} ${s-20},${f-10}" fill="${o.crimson}" fill-opacity="0.14" stroke="${o.radianite}" stroke-width="1" opacity="0.7" />
    <text x="${s}" y="${f+9}" text-anchor="middle" font-family="${l}" font-size="28" font-weight="900" letter-spacing="2" fill="#ece8e1">${c(a)}</text>
  </g>`}function xn(e,t,i,r=1){let a=e.primary,o=e.secondary,l=e.primaryDim,s="";switch(e.id){case"iron":s=`
        <polygon points="24,4 42,14 42,36 24,46 6,36 6,14" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,11 35,18 35,32 24,39 13,32 13,18" fill="${l}" opacity="0.9" />
        <line x1="17" y1="21" x2="31" y2="21" stroke="${o}" stroke-width="2.2" />
        <line x1="17" y1="26" x2="31" y2="26" stroke="${o}" stroke-width="2.2" />
        <line x1="17" y1="31" x2="31" y2="31" stroke="${o}" stroke-width="2.2" />`;break;case"bronze":s=`
        <polygon points="24,3 44,18 37,43 24,48 11,43 4,18" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,10 37,20 32,38 24,42 16,38 11,20" fill="${a}" opacity="0.88" />
        <polyline points="15,24 24,17 33,24" fill="none" stroke="${o}" stroke-width="2.2" />
        <polyline points="16,31 24,24 32,31" fill="none" stroke="${o}" stroke-width="2.2" />`;break;case"silver":s=`
        <polygon points="24,2 44,14 40,38 24,49 8,38 4,14" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,9 38,18 35,35 24,43 13,35 10,18" fill="${a}" opacity="0.85" />
        <polygon points="24,14 31,25 24,36 17,25" fill="${o}" />`;break;case"gold":s=`
        <polygon points="24,2 45,16 39,40 24,49 9,40 3,16" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,8 39,19 34,37 24,43 14,37 9,19" fill="${a}" opacity="0.9" />
        <polygon points="15,21 20,16 24,21 28,16 33,21 31,32 17,32" fill="${o}" />`;break;case"platinum":s=`
        <polygon points="24,2 46,24 24,49 2,24" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,9 39,24 24,42 9,24" fill="${a}" opacity="0.88" />
        <polygon points="24,15 32,24 24,35 16,24" fill="${o}" />
        <line x1="24" y1="2" x2="24" y2="49" stroke="${o}" stroke-width="1" opacity="0.65" />`;break;case"diamond":s=`
        <polygon points="24,2 46,20 38,44 24,50 10,44 2,20" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,8 39,22 24,43 9,22" fill="${a}" opacity="0.9" />
        <polygon points="24,14 32,23 24,35 16,23" fill="${o}" />
        <line x1="9" y1="22" x2="39" y2="22" stroke="${o}" stroke-width="1.2" opacity="0.7" />`;break;case"ascendant":s=`
        <polygon points="24,2 46,16 42,40 24,50 6,40 2,16" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,8 39,22 34,39 24,44 14,39 9,22" fill="${a}" opacity="0.88" />
        <polygon points="24,13 28,22 36,24 28,27 24,37 20,27 12,24 20,22" fill="${o}" />`;break;case"immortal":s=`
        <polygon points="10,4 19,14 24,5 29,14 38,4 44,24 36,43 24,50 12,43 4,24" fill="${a}" fill-opacity="0.18" stroke="${a}" stroke-width="1.8" />
        <polygon points="24,12 37,24 31,39 24,44 17,39 11,24" fill="${a}" opacity="0.92" />
        <polygon points="24,18 30,26 24,36 18,26" fill="${o}" />`;break;case"radiant":s=`
        <polygon points="24,1 31,11 44,9 39,21 47,30 35,36 34,47 24,42 14,47 13,36 1,30 9,21 4,9 17,11" fill="${a}" fill-opacity="0.18" stroke="${a}" stroke-width="1.6" />
        <polygon points="24,8 37,22 32,39 24,44 16,39 11,22" fill="${a}" opacity="0.92" />
        <polygon points="24,14 28,22 35,25 28,28 24,36 20,28 13,25 20,22" fill="${o}" />`;break}return`<g transform="translate(${t}, ${i}) scale(${r})">${s}</g>`}function Xt(e,t,i){let r=[];for(let a=40;a<e;a+=40)r.push(`<line x1="${a}" y1="0" x2="${a}" y2="${t}" stroke="${i}" stroke-width="0.75" />`);for(let a=40;a<t;a+=40)r.push(`<line x1="0" y1="${a}" x2="${e}" y2="${a}" stroke="${i}" stroke-width="0.75" />`);return`<g opacity="0.65">${r.join("")}</g>`}function or(e){let t=rt(e),i=Kt(e,t),r=_t(e),a=860,o=376,l=(e.displayName.trim()||e.username.trim()||"AGENT").toUpperCase(),s=(e.username.trim()||"agent").toUpperCase(),f=(e.role.trim()||"DUELIST").toUpperCase(),g=(e.location.trim()||"EARTH-01").toUpperCase(),h=R(e.bio.trim()||"Tactical software engineer deploying high-precision builds.",54,2),d=z(e.displayName,e.username),$=(e.genres.length>0?e.genres.slice(0,4):[{name:"TypeScript",percent:50,color:i.crimson},{name:"Python",percent:25,color:i.radianite},{name:"Rust",percent:15,color:i.gold},{name:"Shell",percent:10,color:"#94a3b8"}]).slice(0,4),x=["C","Q","E","X"],p=$.map((v,k)=>{let M=28+k*124,A=224,L=114,I=66,T=Math.max(1,Math.min(4,Math.ceil(v.percent/100*4+.35))),B=k===3?i.crimson:k===0?i.radianite:v.color||i.crimson,N=[0,1,2,3].map(D=>{let W=M+14+D*14,Z=A+53,q=D<T;return`<polygon points="${W},${Z-3.5} ${W+3.5},${Z} ${W},${Z+3.5} ${W-3.5},${Z}" fill="${q?B:i.barTrack}" />`}).join("");return`<g>
        <polygon points="${O(M,A,L,I,8)}" fill="${i.surface}" stroke="${k===3?i.crimson:i.border}" stroke-width="${k===3?"1.3":"1"}" />
        <rect x="${M+10}" y="${A+9}" width="18" height="17" fill="${k===3?i.crimson:i.keycapBg}" />
        <text x="${M+19}" y="${A+21}" text-anchor="middle" font-family="${n}" font-size="10" font-weight="800" fill="${k===3?i.crimsonInk:i.keycapInk}">${x[k]}</text>
        <text x="${M+L-10}" y="${A+21}" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${i.inkMuted}">${v.percent}%</text>
        <text x="${M+10}" y="${A+41}" font-family="${r.label}" font-size="11.5" font-weight="700" fill="${i.ink}">${c(u(v.name.toUpperCase(),12))}</text>
        ${N}
      </g>`}).join(`
`),y=Array.from({length:16},(v,k)=>{let M=240+k*29,A=327,L=k<13,I=k>=10?i.crimson:i.radianite;return`<polygon class="${e.animateReels&&L?`ult-seg seg-${k%4}`:""}" points="${M+4},${A} ${M+25},${A} ${M+21},${A+16} ${M},${A+16}" fill="${L?I:i.barTrack}" opacity="${L?"0.92":"0.55"}" />`}).join(""),m=e.animateReels?`
    @keyframes valReticleSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes valSpikePulse {
      0%, 100% { opacity: 0.45; transform: scale(0.95); }
      50% { opacity: 1; transform: scale(1.06); }
    }
    @keyframes valBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    @keyframes valUltWave {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .val-reticle { transform-origin: 760px 190px; animation: valReticleSpin 18s linear infinite; }
    .val-spike { transform-origin: 760px 190px; animation: valSpikePulse 2.4s ease-in-out infinite; }
    .val-dot { animation: valBlink 1.8s ease-in-out infinite; }
    .seg-0 { animation: valUltWave 2.4s ease-in-out 0s infinite; }
    .seg-1 { animation: valUltWave 2.4s ease-in-out 0.35s infinite; }
    .seg-2 { animation: valUltWave 2.4s ease-in-out 0.7s infinite; }
    .seg-3 { animation: valUltWave 2.4s ease-in-out 1.05s infinite; }`:"",b=r.styleBlock(m),w=String(Math.max(1,Math.min(99,e.yearsActive||1))).padStart(2,"0"),S="val-hero-portrait-clip";return`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${o}" viewBox="0 0 ${a} ${o}" role="img" aria-label="${c(e.displayName)} Valorant Agent Select">
  <defs>
    <clipPath id="val-hero-outer">
      <polygon points="${O(2,2,a-4,o-4,16)}" />
    </clipPath>
    <clipPath id="${S}">
      <polygon points="${O(560,82,118,134,10)}" />
    </clipPath>
  </defs>
  ${b}

  <!-- Outer chamfered tactical hull -->
  <g clip-path="url(#val-hero-outer)">
    <rect x="0" y="0" width="${a}" height="${o}" fill="${i.bg}" />
    ${Xt(a,o,i.gridLine)}

    <!-- Oversized editorial watermark -->
    <text x="530" y="310" font-family="${r.display}" font-size="112" font-weight="900" letter-spacing="8" fill="${i.watermark}" opacity="0.8">${i.isRankEdition?t.label.toUpperCase():"PROTOCOL"}</text>

    <!-- Diagonal Valorant accent slash -->
    <polygon points="780,0 860,0 860,120 740,0" fill="${i.crimson}" opacity="${i.isLight?"0.92":"0.88"}" />
    <polygon points="752,0 766,0 860,94 860,108" fill="${i.radianite}" opacity="0.85" />
    <polygon points="0,330 22,376 0,376" fill="${i.crimson}" />

    <!-- Top Tactical Header Bar -->
    <rect x="0" y="0" width="${a}" height="46" fill="${i.surface}" fill-opacity="0.92" />
    <line x1="0" y1="46" x2="${a}" y2="46" stroke="${i.border}" stroke-width="1" />
    ${qt(28,15,i.crimson,1.05)}
    <text x="56" y="27" font-family="${r.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="1.8" fill="${i.ink}">VALORANT PROTOCOL</text>
    <text x="218" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${i.isLight?t.primaryDim:t.primary}">// ${t.title}<tspan font-weight="600" fill="${i.inkSubtle}">  \xB7  AGENT_${w}</tspan></text>

    <!-- Live status right (clear of @username) -->
    <circle class="val-dot" cx="614" cy="23" r="3.5" fill="${i.radianite}" />
    <text x="624" y="27" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${i.radianite}">MATCH READY</text>
    <text x="832" y="27" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1" fill="${i.inkMuted}">@${c(u(s,12))}</text>

    <!-- Corner calibration crosshairs -->
    ${ce(18,62,i.crimson,4)}
    ${ce(528,62,i.inkSubtle,4)}
    ${ce(842,62,i.radianite,4)}
    ${ce(18,304,i.inkSubtle,4)}

    <!-- Left Column: Agent Callsign & Briefing -->
    <rect x="28" y="74" width="5" height="56" fill="${i.crimson}" />
    <text x="44" y="88" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${i.crimson}">AGENT // ${c(u(f,16))} \xB7 ${c(u(g,14))}</text>
    <text x="44" y="128" font-family="${r.display}" font-size="${l.length>15?32:38}" font-weight="900" letter-spacing="1.8" fill="${i.ink}">${c(u(l,19))}</text>

    <!-- Briefing lines -->
    <text x="28" y="156" font-family="${C}" font-size="12.5" font-weight="500" fill="${i.inkMuted}">${c(h[0]||"")}</text>
    ${h[1]?`<text x="28" y="174" font-family="${C}" font-size="12.5" font-weight="500" fill="${i.inkMuted}">${c(h[1])}</text>`:""}

    <!-- Divider rule with ruler ticks -->
    <line x1="28" y1="194" x2="516" y2="194" stroke="${i.border}" stroke-width="1" />
    <rect x="28" y="192.5" width="38" height="3" fill="${i.crimson}" />
    <text x="28" y="213" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="1.8" fill="${i.inkSubtle}">TACTICAL KIT // EQUIPPED LANGUAGES</text>

    <!-- 4 Ability Keycap Slots -->
    ${p}

    <!-- Right Column: Agent Select Viewport -->
    <polygon points="${O(544,64,288,172,12)}" fill="${i.surface}" stroke="${i.borderStrong}" stroke-width="1.2" />
    <line x1="544" y1="64" x2="610" y2="64" stroke="${i.crimson}" stroke-width="2.5" />

    <!-- Embedded Portrait / Emblem -->
    <g clip-path="url(#${S})">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="560" y="82" width="118" height="134" preserveAspectRatio="xMidYMid slice" />`:ar(560,82,118,134,d,i,r.display)}
    </g>
    <polygon points="${O(560,82,118,134,10)}" fill="none" stroke="${i.crimson}" stroke-width="1.6" />
    <!-- Portrait corner ticks -->
    <rect x="560" y="200" width="54" height="16" fill="${i.crimson}" />
    <text x="587" y="211.5" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1" fill="${i.crimsonInk}">NO.${w}</text>

    <!-- Right-side Telemetry & Rotating Spike Reticle -->
    <text x="694" y="92" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.5" fill="${i.inkSubtle}">CONTRACTS</text>
    <text x="816" y="92" text-anchor="end" font-family="${n}" font-size="13" font-weight="800" fill="${i.ink}">${e.repoCount.toLocaleString()}</text>
    <line x1="694" y1="101" x2="816" y2="101" stroke="${i.border}" stroke-width="1" />

    <text x="694" y="119" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.5" fill="${i.inkSubtle}">COMBAT OPS</text>
    <text x="816" y="119" text-anchor="end" font-family="${n}" font-size="13" font-weight="800" fill="${i.radianite}">${e.totalContributions.toLocaleString()}</text>
    <line x1="694" y1="128" x2="816" y2="128" stroke="${i.border}" stroke-width="1" />

    <!-- Animated Spike Reticle Widget -->
    <g class="val-reticle">
      <circle cx="760" cy="190" r="30" fill="none" stroke="${i.borderStrong}" stroke-width="1" stroke-dasharray="10 5" />
      <circle cx="760" cy="190" r="22" fill="none" stroke="${i.radianite}" stroke-width="1.2" stroke-dasharray="6 8" opacity="0.8" />
    </g>
    <g class="val-spike">
      <polygon points="760,174 773,197 747,197" fill="none" stroke="${i.crimson}" stroke-width="1.8" />
      <polygon points="760,181 767,194 753,194" fill="${i.crimson}" opacity="0.85" />
      <circle cx="760" cy="190" r="2.5" fill="${i.radianite}" />
    </g>
    <text x="694" y="148" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${i.crimson}">SPIKE RADAR</text>

    <!-- Match Combat Strip (3 mini KPI chips under viewport) -->
    <polygon points="${O(544,246,90,44,6)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <text x="554" y="261" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">STREAK</text>
    <text x="554" y="281" font-family="${n}" font-size="14" font-weight="800" fill="${i.crimson}">${e.currentStreak}D</text>

    <polygon points="${O(643,246,90,44,6)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <text x="653" y="261" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">MVPS \u2605</text>
    <text x="653" y="281" font-family="${n}" font-size="14" font-weight="800" fill="${i.gold}">${e.totalStars.toLocaleString()}</text>

    <polygon points="${O(742,246,90,44,6)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <text x="752" y="261" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">ALLIES</text>
    <text x="752" y="281" font-family="${n}" font-size="14" font-weight="800" fill="${i.ink}">${e.followers.toLocaleString()}</text>

    <!-- Bottom Ultimate Charge Bar -->
    <polygon points="${O(28,316,804,38,8)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <rect x="38" y="325" width="22" height="20" fill="${i.crimson}" />
    <text x="49" y="339" text-anchor="middle" font-family="${n}" font-size="11" font-weight="800" fill="${i.crimsonInk}">X</text>
    <text x="70" y="339" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="${i.ink}">ULTIMATE // READY</text>

    ${y}

    <text x="818" y="339" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="1" fill="${i.radianite}">${e.totalContributions.toLocaleString()} PTS</text>
  </g>

  <!-- Crisp Outer Border -->
  <polygon points="${O(2,2,a-4,o-4,16)}" fill="none" stroke="${i.borderStrong}" stroke-width="1.5" />
</svg>`}function pn(e){let t=rt(e),i=Kt(e,t),r=_t(e),a=860,o=206,l=(e.displayName.trim()||e.username.trim()||"AGENT").toUpperCase(),s=e.username.trim()||"agent",f=(e.role.trim()||"DUELIST").toUpperCase(),g=(e.location.trim()||"EARTH-01").toUpperCase(),h=u(e.bio.trim()||"Tactical developer crafting resilient TypeScript systems.",84),d=z(e.displayName,e.username),x=[{label:"CONTRACTS",value:e.repoCount.toLocaleString(),color:i.ink},{label:"MVPS \u2605",value:e.totalStars.toLocaleString(),color:i.gold},{label:"COMBAT OPS",value:e.totalContributions.toLocaleString(),color:i.radianite},{label:"ALLIES",value:e.followers.toLocaleString(),color:i.crimson}].map((p,y)=>{let m=168+y*169,b=130;return`<g>
        <polygon points="${O(m,b,157,52,7)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
        <rect x="${m}" y="${b+10}" width="3" height="32" fill="${y===0?i.crimson:p.color}" />
        <text x="${m+14}" y="${b+21}" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${i.inkSubtle}">${p.label}</text>
        <text x="${m+14}" y="${b+42}" font-family="${n}" font-size="16" font-weight="800" fill="${p.color}">${p.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${o}" viewBox="0 0 ${a} ${o}" role="img" aria-label="${c(e.displayName)} Valorant Agent Dossier">
  <defs>
    <clipPath id="val-agent-outer">
      <polygon points="${O(2,2,a-4,o-4,14)}" />
    </clipPath>
    <clipPath id="val-agent-avatar">
      <polygon points="${O(28,64,118,118,10)}" />
    </clipPath>
  </defs>
  ${r.styleBlock()}

  <g clip-path="url(#val-agent-outer)">
    <rect x="0" y="0" width="${a}" height="${o}" fill="${i.bg}" />
    ${Xt(a,o,i.gridLine)}

    <!-- Top header strip -->
    <rect x="0" y="0" width="${a}" height="44" fill="${i.surface}" />
    <line x1="0" y1="44" x2="${a}" y2="44" stroke="${i.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${i.crimson}" />
    ${qt(22,14,i.crimson,.95)}
    <text x="48" y="26.5" font-family="${r.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${i.ink}">// AGENT DOSSIER</text>
    <text x="196" y="26.5" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${i.isLight?t.primaryDim:t.primary}">RANK // ${t.title}</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${i.radianite}">@${c(s.toUpperCase())} \xB7 ${c(u(g,14))}</text>

    <!-- Portrait Frame -->
    <g clip-path="url(#val-agent-avatar)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="28" y="64" width="118" height="118" preserveAspectRatio="xMidYMid slice" />`:ar(28,64,118,118,d,i,r.display)}
    </g>
    <polygon points="${O(28,64,118,118,10)}" fill="none" stroke="${i.crimson}" stroke-width="1.6" />
    <rect x="28" y="166" width="62" height="16" fill="${i.radianite}" />
    <text x="59" y="177" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="800" letter-spacing="1" fill="${i.radianiteInk}">ACTIVE</text>

    <!-- Identity & Bio -->
    <text x="168" y="88" font-family="${r.display}" font-size="28" font-weight="900" letter-spacing="1.8" fill="${i.ink}">${c(u(l,26))}</text>
    <polygon points="${O(666,65,166,26,6)}" fill="${i.crimson}" />
    <text x="749" y="82" text-anchor="middle" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.5" fill="${i.crimsonInk}">${c(u(f,16))}</text>

    <text x="168" y="113" font-family="${C}" font-size="12.5" font-weight="500" fill="${i.inkMuted}">${c(h)}</text>

    <!-- 4 Combat KPI Tiles -->
    ${x}
  </g>

  <polygon points="${O(2,2,a-4,o-4,14)}" fill="none" stroke="${i.borderStrong}" stroke-width="1.5" />
</svg>`}function yn(e){let t=Kt(e,rt(e)),i=_t(e),r=860,a=346,l=e.tracks.slice(0,4).map((s,f)=>{let g=f%2,h=Math.floor(f/2),d=28+g*410,$=66+h*136,x=394,p=122,y=`OP-0${f+1}`,m=$n[f%4],b=f%2===0?t.crimson:t.radianite,w=R(s.description||"Tactical open-source repository deployment.",48,2);return`<g>
        <polygon points="${O(d,$,x,p,10)}" fill="${t.surface}" stroke="${t.border}" stroke-width="1.15" />
        <rect x="${d}" y="${$+10}" width="4" height="${p-20}" fill="${b}" />
        <!-- Header row -->
        <text x="${d+18}" y="${$+25}" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.6" fill="${b}">${y} // ${m}</text>
        ${gn(f,d+x-92,$+12,b)}
        <text x="${d+x-16}" y="${$+25}" text-anchor="end" font-family="${n}" font-size="10.5" font-weight="800" fill="${t.gold}">\u2605 ${s.stars.toLocaleString()}</text>
        <line x1="${d+18}" y1="${$+34}" x2="${d+x-16}" y2="${$+34}" stroke="${t.border}" stroke-width="0.9" />

        <!-- Repo title & description -->
        <text x="${d+18}" y="${$+56}" font-family="${i.display}" font-size="19" font-weight="800" letter-spacing="1" fill="${t.ink}">${c(u(s.name.toUpperCase(),28))}</text>
        <text x="${d+18}" y="${$+76}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(w[0]||"")}</text>
        ${w[1]?`<text x="${d+18}" y="${$+92}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(w[1])}</text>`:""}

        <!-- Footer telemetry -->
        <circle cx="${d+22}" cy="${$+109}" r="3.5" fill="${c(s.languageColor||b)}" />
        <text x="${d+32}" y="${$+112.5}" font-family="${n}" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${t.ink}">${c(u(s.language||"CODE",16).toUpperCase())}</text>
        <text x="${d+x-16}" y="${$+112.5}" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${t.radianite}">DEPLOYED</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${a}" viewBox="0 0 ${r} ${a}" role="img" aria-label="Valorant Active Contracts">
  <defs>
    <clipPath id="val-missions-outer">
      <polygon points="${O(2,2,r-4,a-4,14)}" />
    </clipPath>
  </defs>
  ${i.styleBlock()}

  <g clip-path="url(#val-missions-outer)">
    <rect x="0" y="0" width="${r}" height="${a}" fill="${t.bg}" />
    ${Xt(r,a,t.gridLine)}

    <rect x="0" y="0" width="${r}" height="44" fill="${t.surface}" />
    <line x1="0" y1="44" x2="${r}" y2="44" stroke="${t.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${t.crimson}" />
    ${qt(22,14,t.crimson,.95)}
    <text x="48" y="26.5" font-family="${i.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">// ACTIVE CONTRACTS</text>
    <text x="228" y="26.5" font-family="${n}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${t.inkSubtle}">OP-01 \u2014 04</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${t.inkMuted}">DEPLOYED REPOSITORIES</text>

    ${l}
  </g>

  <polygon points="${O(2,2,r-4,a-4,14)}" fill="none" stroke="${t.borderStrong}" stroke-width="1.5" />
</svg>`}function mn(e){let t=Kt(e,rt(e)),i=_t(e),r=e.genres.slice(0,6),a=860,o=44,l=Math.max(180,74+r.length*o+18),s=["RIFLE","CARBINE","SNIPER","SIDEARM","SMG","MELEE"],f=e.animateReels?`
    @keyframes valLoadPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .val-bar-tip { animation: valLoadPulse 2.2s ease-in-out infinite; }`:"",g=i.styleBlock(f),h=r.map((d,$)=>{let x=64+$*o,p=s[$%s.length],y=$===0?t.crimson:$===1?t.radianite:d.color||t.crimson,m=24,b=Math.max(1,Math.min(m,Math.round(d.percent/100*m))),w=Math.max(500,Math.round(d.percent*58/50)*50),S=Array.from({length:m},(v,k)=>{let M=258+k*18.5,A=x+11,L=k<b,I=k===b-1;return`<polygon class="${I?"val-bar-tip":""}" points="${M+3},${A} ${M+15.5},${A} ${M+12.5},${A+14} ${M},${A+14}" fill="${L?y:t.barTrack}" opacity="${L?I?"1":"0.88":"0.65"}" />`}).join("");return`<g>
        <polygon points="${O(28,x,804,36,7)}" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
        <polygon points="${O(36,x+7,74,22,4)}" fill="${$===0?t.crimson:t.surfaceAlt}" stroke="${$===0?t.crimson:t.borderStrong}" stroke-width="1" />
        <text x="73" y="${x+21.5}" text-anchor="middle" font-family="${n}" font-size="9" font-weight="800" letter-spacing="1.2" fill="${$===0?t.crimsonInk:t.inkMuted}">${p}</text>

        <circle cx="126" cy="${x+18}" r="3.8" fill="${y}" />
        <text x="138" y="${x+22.5}" font-family="${i.label}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(d.name,14))}</text>

        ${S}

        <text x="752" y="${x+22.5}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${d.percent}%</text>
        <text x="820" y="${x+22.5}" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.radianite}">\xA4 ${w.toLocaleString()}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${l}" viewBox="0 0 ${a} ${l}" role="img" aria-label="Valorant Weapon Loadout Languages">
  <defs>
    <clipPath id="val-loadout-outer">
      <polygon points="${O(2,2,a-4,l-4,14)}" />
    </clipPath>
  </defs>
  ${g}

  <g clip-path="url(#val-loadout-outer)">
    <rect x="0" y="0" width="${a}" height="${l}" fill="${t.bg}" />
    ${Xt(a,l,t.gridLine)}

    <rect x="0" y="0" width="${a}" height="44" fill="${t.surface}" />
    <line x1="0" y1="44" x2="${a}" y2="44" stroke="${t.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${t.crimson}" />
    ${qt(22,14,t.crimson,.95)}
    <text x="48" y="26.5" font-family="${i.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">// WEAPON LOADOUT</text>
    <text x="220" y="26.5" font-family="${n}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${t.inkSubtle}">BUY PHASE ARSENAL</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${n}" font-size="10" font-weight="800" letter-spacing="1.4" fill="${t.radianite}">CREDITS // \xA4 9,000</text>

    ${h}
  </g>

  <polygon points="${O(2,2,a-4,l-4,14)}" fill="none" stroke="${t.borderStrong}" stroke-width="1.5" />
</svg>`}function un(e){let t=rt(e),i=Kt(e,t),r=_t(e),a=860,o=252,s=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),f=Math.max(1,...s),g=[];for(let x=0;x<26;x++){let p=s[x]||0,y=p/f;for(let m=0;m<7;m++){let b=(x*17+m*31+p*13)%100/100,w=0;if(p>0){let M=y*.72+b*.45;M>.92?w=4:M>.66?w=3:M>.42?w=2:M>.22&&(w=1)}let S=28+x*20,v=68+m*20,k=w===4&&e.animateReels;g.push(`<polygon class="${k?"val-peak":""}" points="${O(S,v,15.5,15.5,3)}" fill="${i.heat[w]}" />`)}}let h=i.heat.map((x,p)=>{let y=408+p*17;return`<polygon points="${O(y,217,12,12,2.5)}" fill="${x}" />`}).join(""),d=e.animateReels?`
    @keyframes valPeakPulse {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 1; }
    }
    .val-peak { animation: valPeakPulse 2.4s ease-in-out infinite; }`:"",$=r.styleBlock(d);return`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${o}" viewBox="0 0 ${a} ${o}" role="img" aria-label="Valorant Career Act Log">
  <defs>
    <clipPath id="val-career-outer">
      <polygon points="${O(2,2,a-4,o-4,14)}" />
    </clipPath>
  </defs>
  ${$}

  <g clip-path="url(#val-career-outer)">
    <rect x="0" y="0" width="${a}" height="${o}" fill="${i.bg}" />
    ${Xt(a,o,i.gridLine)}

    <rect x="0" y="0" width="${a}" height="44" fill="${i.surface}" />
    <line x1="0" y1="44" x2="${a}" y2="44" stroke="${i.border}" stroke-width="1" />
    <rect x="0" y="0" width="6" height="44" fill="${i.crimson}" />
    ${qt(22,14,i.crimson,.95)}
    <text x="48" y="26.5" font-family="${r.headerTitle}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${i.ink}">// CAREER ACT LOG</text>
    <text x="218" y="26.5" font-family="${n}" font-size="10" font-weight="600" letter-spacing="1.4" fill="${i.inkSubtle}">26-WEEK MATCH MATRIX</text>
    <text x="832" y="26.5" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.4" fill="${i.crimson}">COMPETITIVE</text>

    <!-- 26x7 Tactical Heatmap -->
    ${g.join(`
`)}

    <!-- Legend -->
    <text x="28" y="227" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.2" fill="${i.inkSubtle}">26 WEEKS AGO</text>
    <text x="398" y="227" text-anchor="end" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">IDLE</text>
    ${h}
    <text x="498" y="227" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1" fill="${i.radianite}">ACE</text>

    <!-- Right Column: Act Rank Emblem Card -->
    <polygon points="${O(566,66,266,72,10)}" fill="${i.surface}" stroke="${i.borderStrong}" stroke-width="1.2" />
    <rect x="566" y="76" width="4" height="52" fill="${t.primary}" />

    <!-- Custom Geometric Act Rank Crest -->
    ${xn(t,584,76,1)}

    <text x="646" y="92" font-family="${n}" font-size="9" font-weight="700" letter-spacing="1.6" fill="${i.inkSubtle}">CURRENT ACT RANK</text>
    <text x="646" y="116" font-family="${r.display}" font-size="22" font-weight="900" letter-spacing="1.4" fill="${i.isLight?t.primaryDim:t.primary}">${t.title}</text>
    <text x="818" y="115" text-anchor="end" font-family="${n}" font-size="9.5" font-weight="800" fill="${i.inkMuted}">${t.tier}</text>

    <!-- 3 Career Stat Boxes -->
    <polygon points="${O(566,150,84,78,7)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <text x="576" y="168" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">WIN</text>
    <text x="576" y="179" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">STREAK</text>
    <text x="576" y="212" font-family="${n}" font-size="20" font-weight="800" fill="${i.crimson}">${e.currentStreak}d</text>

    <polygon points="${O(657,150,84,78,7)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <text x="667" y="168" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">BEST</text>
    <text x="667" y="179" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">STREAK</text>
    <text x="667" y="212" font-family="${n}" font-size="20" font-weight="800" fill="${i.gold}">${e.longestStreak}d</text>

    <polygon points="${O(748,150,84,78,7)}" fill="${i.surface}" stroke="${i.border}" stroke-width="1" />
    <text x="758" y="168" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">ACT</text>
    <text x="758" y="179" font-family="${n}" font-size="8" font-weight="700" letter-spacing="1" fill="${i.inkSubtle}">MATCHES</text>
    <text x="758" y="212" font-family="${n}" font-size="18" font-weight="800" fill="${i.radianite}">${e.totalContributions.toLocaleString()}</text>
  </g>

  <polygon points="${O(2,2,a-4,o-4,14)}" fill="none" stroke="${i.borderStrong}" stroke-width="1.5" />
</svg>`}function nr(e){return{"valorant-hero.svg":or(e),"valorant-agent.svg":pn(e),"valorant-missions.svg":yn(e),"valorant-loadout.svg":mn(e),"valorant-career.svg":un(e)}}function Qt(e){return e.vinylStyleId==="studio-ivory"?{isMidnight:!1,isLight:!0,bg:"#f5f0e7",plinth:"#ebe3d5",surface:"#faf7f2",border:"#d3c8b6",accent:"#b5632f",accentSoft:"#8c4b22",vinyl:"#1b1816",groove:"#352f2b",metal:"#6e655c",ink:"#1c1917",inkMuted:"#575049",inkSubtle:"#7a7168",barTrack:"#dfd6c7",heat:["#e5ddd0","#dbb998","#c98e5b","#b5632f","#7d3f19"]}:e.vinylStyleId==="midnight-pressing"?{isMidnight:!0,isLight:!1,bg:"#0e1116",plinth:"#141922",surface:"#1a202b",border:"#2b3444",accent:"#6da8c9",accentSoft:"#a7c6d9",vinyl:"#0a0c10",groove:"#222834",metal:"#c6ced9",ink:"#edf0f5",inkMuted:"#9ea8b8",inkSubtle:"#687385",barTrack:"#222a38",heat:["#161b24","#26394d","#3a5f7a","#5487ab","#8dc4e3"]}:{isMidnight:!1,isLight:!1,bg:"#19130f",plinth:"#241b15",surface:"#2d221b",border:"#45352a",accent:"#c9854b",accentSoft:"#dfb384",vinyl:"#0f0d0c",groove:"#29231f",metal:"#d4b48f",ink:"#f0e8dc",inkMuted:"#baa998",inkSubtle:"#857464",barTrack:"#362920",heat:["#241c17","#4a3222","#7a4f30","#a86c3e","#d9a066"]}}function lr(e){let t=Qt(e),i=860,r=376,a=e.displayName.trim()||e.username.trim()||"Artist",o=e.username.trim()||"artist",l=e.role.trim()||"Producer",s=e.location.trim()||"Studio A",f=R(e.bio.trim()||"Pressing clean releases in stereo \u2014 built for the long play.",44,2),g=e.tracks[0]?.name||"Side A \u2014 Demo",h=z(e.displayName,e.username),d=[118,108,98,88,78,68,58].map(p=>`<circle cx="192" cy="178" r="${p}" fill="none" stroke="${t.groove}" stroke-width="1" />`).join(""),$=a.length>15?28:34,x=e.animateReels?`<style>
    @keyframes vinylSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .lp-spin { transform-origin: 192px 178px; animation: vinylSpin 14s linear infinite; }
  </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Vinyl Turntable Hero">
  <defs>
    <clipPath id="vinyl-hero-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" /></clipPath>
    <clipPath id="vinyl-center-label"><circle cx="192" cy="178" r="42" /></clipPath>
  </defs>
  ${x}

  <g clip-path="url(#vinyl-hero-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <!-- Recessed Turntable Plinth -->
    <rect x="16" y="16" width="388" height="344" rx="10" fill="${t.plinth}" stroke="${t.border}" stroke-width="1.2" />

    <!-- Platter Metallic Rim (generous clearance above bottom pitch controls) -->
    <circle cx="192" cy="178" r="134" fill="${t.surface}" stroke="${t.border}" stroke-width="2" />
    <circle cx="192" cy="178" r="128" fill="${t.vinyl}" />

    <!-- Spinning Vinyl Record & Label -->
    <g class="${e.animateReels?"lp-spin":""}">
      ${d}
      <!-- Subtle specular record highlight arc -->
      <path d="M 100,118 A 112,112 0 0 1 158,72" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.06" />
      <path d="M 226,284 A 112,112 0 0 0 284,238" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.06" />

      <!-- Center Record Label -->
      <circle cx="192" cy="178" r="44" fill="${t.accent}" />
      <g clip-path="url(#vinyl-center-label)">
        ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="150" y="136" width="84" height="84" preserveAspectRatio="xMidYMid slice" />`:`<rect x="150" y="136" width="84" height="84" fill="${t.accent}" />
               <circle cx="192" cy="178" r="34" fill="none" stroke="${t.bg}" stroke-width="1" opacity="0.4" />
               <text x="192" y="165" text-anchor="middle" font-family="${n}" font-size="7.5" font-weight="800" fill="${t.bg}">33\u2153 RPM</text>
               <text x="192" y="199" text-anchor="middle" font-family="${P}" font-size="17" font-weight="700" fill="${t.bg}">${c(h)}</text>`}
      </g>
      <circle cx="192" cy="178" r="42" fill="none" stroke="${t.bg}" stroke-width="1.4" />
    </g>
    <!-- Center Spindle Pin -->
    <circle cx="192" cy="178" r="5.5" fill="${t.metal}" stroke="${t.bg}" stroke-width="1.5" />

    <!-- Analog Tonearm Assembly (top-right of plinth resting on record) -->
    <circle cx="364" cy="64" r="20" fill="${t.surface}" stroke="${t.border}" stroke-width="1.5" />
    <circle cx="364" cy="64" r="8" fill="${t.metal}" />
    <path d="M 364,64 L 354,166 Q 350,200 318,228 L 302,240" fill="none" stroke="${t.metal}" stroke-width="5" stroke-linecap="round" />
    <rect x="290" y="232" width="22" height="10" rx="2" transform="rotate(-40 301 237)" fill="${t.accent}" stroke="${t.bg}" stroke-width="1" />

    <!-- Bottom Plinth Pitch & RPM Controls -->
    <rect x="32" y="330" width="44" height="16" rx="3" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="54" y="341" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="800" fill="${t.accent}">33\u2153</text>
    <rect x="82" y="330" width="38" height="16" rx="3" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="101" y="341" text-anchor="middle" font-family="${n}" font-size="8.5" font-weight="700" fill="${t.inkSubtle}">45</text>
    <circle cx="376" cy="338" r="5" fill="${t.accent}" />

    <!-- Right Column: Gatefold Record Sleeve Notes -->
    <text x="428" y="46" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="2" fill="${t.accent}">HI-FI STEREO PRESSING  //  SIDE A</text>
    <line x1="428" y1="58" x2="832" y2="58" stroke="${t.border}" stroke-width="1" />

    <text x="428" y="102" font-family="${P}" font-size="${$}" font-weight="700" fill="${t.ink}">${c(u(a,20))}</text>
    <text x="428" y="126" font-family="${n}" font-size="10" font-weight="700" letter-spacing="0.6" fill="${t.inkMuted}">@${c(u(o,14))} \xB7 ${c(u(l,14))} \xB7 ${c(u(s,12))}</text>

    <!-- Bio Card -->
    <rect x="428" y="144" width="404" height="62" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <rect x="428" y="152" width="3.5" height="46" rx="1.5" fill="${t.accent}" />
    <text x="444" y="170" font-family="${C}" font-size="12.5" fill="${t.ink}">${c(f[0]||"")}</text>
    ${f[1]?`<text x="444" y="189" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(f[1])}</text>`:""}

    <!-- Now Spinning Track Strip -->
    <rect x="428" y="220" width="404" height="54" rx="8" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <text x="444" y="239" font-family="${n}" font-size="8.5" font-weight="800" letter-spacing="1.6" fill="${t.accent}">NOW SPINNING // TRACK 01</text>
    <text x="444" y="261" font-family="${P}" font-size="16.5" font-weight="700" fill="${t.ink}">${c(u(g,26))}</text>
    <text x="816" y="260" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkSubtle}">LP-${String(e.yearsActive||1).padStart(2,"0")}</text>

    <!-- 3 Bottom Sleeve Metrics -->
    <rect x="428" y="288" width="126" height="64" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <text x="442" y="309" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">PRESSINGS</text>
    <text x="442" y="337" font-family="${n}" font-size="19" font-weight="800" fill="${t.ink}">${e.repoCount.toLocaleString()}</text>

    <rect x="567" y="288" width="126" height="64" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <text x="581" y="309" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">SPINS / YR</text>
    <text x="581" y="337" font-family="${n}" font-size="19" font-weight="800" fill="${t.accent}">${e.totalContributions.toLocaleString()}</text>

    <rect x="706" y="288" width="126" height="64" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <text x="720" y="309" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.inkSubtle}">GOLD STARS</text>
    <text x="720" y="337" font-family="${n}" font-size="19" font-weight="800" fill="${t.accentSoft}">\u2605 ${e.totalStars.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function bn(e){let t=Qt(e),i=860,r=206,a=e.displayName.trim()||e.username.trim()||"Artist",o=e.username.trim()||"artist",l=u(e.bio.trim()||"Analog craftsmanship for modern codebases.",84),s=z(e.displayName,e.username),g=[{label:"PRESSINGS",value:e.repoCount.toLocaleString(),color:t.ink},{label:"STARS \u2605",value:e.totalStars.toLocaleString(),color:t.accentSoft},{label:"SPINS / YR",value:e.totalContributions.toLocaleString(),color:t.accent},{label:"LISTENERS",value:e.followers.toLocaleString(),color:t.ink}].map((h,d)=>{let $=168+d*169;return`<g>
        <rect x="${$}" y="130" width="157" height="52" rx="7" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
        <text x="${$+14}" y="150" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">${h.label}</text>
        <text x="${$+14}" y="172" font-family="${n}" font-size="16" font-weight="800" fill="${h.color}">${h.value}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="${c(a)} Vinyl Gatefold Sleeve">
  <defs>
    <clipPath id="vinyl-sl-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" /></clipPath>
    <clipPath id="vinyl-sl-av"><circle cx="88" cy="123" r="54" /></clipPath>
  </defs>
  <g clip-path="url(#vinyl-sl-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.plinth}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">GATEFOLD SLEEVE</text>
    <text x="192" y="26" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.accent}">// LINER NOTES</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">@${c(o)} \xB7 ${c(e.location||"Studio")}</text>

    <circle cx="88" cy="123" r="57" fill="${t.vinyl}" stroke="${t.accent}" stroke-width="1.6" />
    <g clip-path="url(#vinyl-sl-av)">
      ${e.avatarDataUri?`<image href="${c(e.avatarDataUri)}" x="34" y="69" width="108" height="108" preserveAspectRatio="xMidYMid slice" />`:`<rect x="34" y="69" width="108" height="108" fill="${t.surface}" />
             <text x="88" y="131" text-anchor="middle" font-family="${P}" font-size="28" font-weight="700" fill="${t.accent}">${c(s)}</text>`}
    </g>
    <circle cx="88" cy="123" r="5" fill="${t.bg}" stroke="${t.metal}" stroke-width="1.2" />

    <text x="168" y="88" font-family="${P}" font-size="28" font-weight="700" fill="${t.ink}">${c(u(a,26))}</text>
    <text x="832" y="84" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.accent}">${c(u(e.role||"Developer",22)).toUpperCase()}</text>
    <text x="168" y="112" font-family="${C}" font-size="12.5" fill="${t.inkMuted}">${c(l)}</text>
    ${g}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function wn(e){let t=Qt(e),i=860,r=346,a=e.tracks.slice(0,4),o=[{base:"#9e162b",mid:"#cc243d",rim:"#f25c72",groove:"#5e0a17",labelBg:"#fbf6ec",labelAccent:"#c41e38"},{base:"#117556",mid:"#1b9e75",rim:"#52d9ad",groove:"#094532",labelBg:"#fbf6ec",labelAccent:"#168562"},{base:"#5a2e94",mid:"#7945bf",rim:"#b084f5",groove:"#35185c",labelBg:"#fbf6ec",labelAccent:"#6b38b0"},{base:"#b89614",mid:"#dec02a",rim:"#f7e372",groove:"#735c09",labelBg:"#1c1a17",labelAccent:"#ebd03f"}],l=a.map((f,g)=>{let h=o[g%o.length];return`<radialGradient id="vinyl-wax-${g}" cx="42%" cy="38%" r="62%">
        <stop offset="0%" stop-color="${h.rim}" />
        <stop offset="52%" stop-color="${h.mid}" />
        <stop offset="100%" stop-color="${h.base}" />
      </radialGradient>`}).join(`
    `),s=a.map((f,g)=>{let h=g%2,d=Math.floor(g/2),$=28+h*410,x=64+d*136,p=394,y=122,m=$+p-34,b=x+y/2,w=o[g%o.length],S=R(f.description||"Limited pressing open-source record.",42,2);return`<g>
        <!-- Peeking Collector Colored Vinyl Disc (distinct from theme palette) -->
        <circle cx="${m}" cy="${b}" r="43" fill="url(#vinyl-wax-${g})" stroke="${w.rim}" stroke-width="1.3" />
        <circle cx="${m}" cy="${b}" r="38" fill="none" stroke="${w.groove}" stroke-width="0.9" opacity="0.7" />
        <circle cx="${m}" cy="${b}" r="33.5" fill="none" stroke="${w.groove}" stroke-width="0.85" opacity="0.65" />
        <circle cx="${m}" cy="${b}" r="29" fill="none" stroke="${w.groove}" stroke-width="0.85" opacity="0.65" />
        <circle cx="${m}" cy="${b}" r="24.5" fill="none" stroke="${w.groove}" stroke-width="0.85" opacity="0.6" />
        <circle cx="${m}" cy="${b}" r="20" fill="none" stroke="${w.groove}" stroke-width="0.8" opacity="0.55" />
        <!-- Glossy Studio Light Sheen on Wax -->
        <path d="M ${m+10},${b-33} A 34,34 0 0 1 ${m+33},${b-10}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.24" />
        <path d="M ${m+14},${b+31} A 34,34 0 0 0 ${m+33},${b+11}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.14" />
        <!-- Vintage Center Record Label & Spindle -->
        <circle cx="${m}" cy="${b}" r="15.5" fill="${w.labelBg}" stroke="${w.groove}" stroke-width="0.8" />
        <circle cx="${m}" cy="${b}" r="12" fill="none" stroke="${w.labelAccent}" stroke-width="1.4" opacity="0.85" />
        <circle cx="${m}" cy="${b}" r="5.5" fill="none" stroke="${w.labelAccent}" stroke-width="0.7" opacity="0.55" />
        <circle cx="${m}" cy="${b}" r="3.2" fill="${t.bg}" stroke="${w.groove}" stroke-width="0.7" />

        <!-- Subtle Sleeve Edge Shadow over Vinyl -->
        <rect x="${$+p-40}" y="${b-41}" width="5" height="82" fill="#000000" opacity="${t.isLight?"0.18":"0.34"}" />

        <!-- Album Jacket Sleeve -->
        <rect x="${$}" y="${x}" width="${p-40}" height="${y}" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1.2" />
        <text x="${$+16}" y="${x+24}" font-family="${n}" font-size="9.5" font-weight="800" letter-spacing="1.4" fill="${t.accent}">LP-0${g+1} // SIDE ${g<2?"A":"B"}</text>
        <text x="${$+p-56}" y="${x+24}" text-anchor="end" font-family="${n}" font-size="10" font-weight="800" fill="${t.accentSoft}">\u2605 ${f.stars.toLocaleString()}</text>
        <line x1="${$+16}" y1="${x+34}" x2="${$+p-56}" y2="${x+34}" stroke="${t.border}" stroke-width="0.9" />

        <text x="${$+16}" y="${x+56}" font-family="${P}" font-size="17" font-weight="700" fill="${t.ink}">${c(u(f.name,26))}</text>
        <text x="${$+16}" y="${x+76}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(S[0]||"")}</text>
        ${S[1]?`<text x="${$+16}" y="${x+92}" font-family="${C}" font-size="11.5" fill="${t.inkMuted}">${c(S[1])}</text>`:""}

        <circle cx="${$+21}" cy="${x+108}" r="3.5" fill="${c(f.languageColor||t.accent)}" />
        <text x="${$+31}" y="${x+111.5}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.ink}">${c(u(f.language||"Vinyl",16))}</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Vinyl Featured Pressings">
  <defs>
    <clipPath id="vinyl-pr-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" /></clipPath>
    ${l}
  </defs>
  <g clip-path="url(#vinyl-pr-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.plinth}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">FEATURED PRESSINGS</text>
    <text x="218" y="26" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.accent}">// LP-01 \u2014 04</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">180G VINYL ARCHIVE</text>
    ${s}
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function kn(e){let t=Qt(e),i=e.genres.slice(0,6),r=860,a=44,o=Math.max(180,72+i.length*a+18),l=i.map((s,f)=>{let g=62+f*a,h=470,d=Math.max(14,Math.round(s.percent/100*h)),$=248+d;return`<g>
        <rect x="28" y="${g}" width="804" height="36" rx="7" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
        <text x="44" y="${g+22}" font-family="${n}" font-size="9.5" font-weight="700" fill="${t.inkSubtle}">CH 0${f+1}</text>
        <text x="98" y="${g+22.5}" font-family="${C}" font-size="13" font-weight="700" fill="${t.ink}">${c(u(s.name,14))}</text>

        <!-- Analog Mixer Fader Track -->
        <rect x="248" y="${g+15}" width="${h}" height="6" rx="3" fill="${t.barTrack}" />
        <rect x="248" y="${g+15}" width="${d}" height="6" rx="3" fill="${f===0?t.accent:t.accentSoft}" opacity="0.88" />
        <!-- Tactile Fader Cap -->
        <rect x="${$-6}" y="${g+9}" width="12" height="18" rx="2.5" fill="${t.metal}" stroke="${t.bg}" stroke-width="1.2" />
        <line x1="${$}" y1="${g+12}" x2="${$}" y2="${g+24}" stroke="${t.bg}" stroke-width="1.2" />

        <text x="814" y="${g+22.5}" text-anchor="end" font-family="${n}" font-size="12.5" font-weight="800" fill="${t.ink}">${s.percent}%</text>
      </g>`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${o}" viewBox="0 0 ${r} ${o}" role="img" aria-label="Vinyl Groove Language Mix">
  <defs><clipPath id="vinyl-gr-outer"><rect x="2" y="2" width="${r-4}" height="${o-4}" rx="14" /></clipPath></defs>
  <g clip-path="url(#vinyl-gr-outer)">
    <rect x="0" y="0" width="${r}" height="${o}" fill="${t.bg}" />
    <rect x="0" y="0" width="${r}" height="42" fill="${t.plinth}" />
    <line x1="0" y1="42" x2="${r}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">GROOVE MIX</text>
    <text x="148" y="26" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.accent}">// ANALOG FADERS</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">FREQUENCY BALANCE</text>
    ${l}
  </g>
  <rect x="2" y="2" width="${r-4}" height="${o-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function Cn(e){let t=Qt(e),i=860,r=250,o=(e.weeklyBars.length===52?e.weeklyBars:new Array(52).fill(1)).slice(26),l=Math.max(1,...o),s=[];for(let f=0;f<26;f++){let g=o[f]||0,h=g/l;for(let d=0;d<7;d++){let $=(f*17+d*31+g*9)%100/100,x=0;if(g>0){let p=h*.72+$*.45;p>.92?x=4:p>.66?x=3:p>.42?x=2:p>.22&&(x=1)}s.push(`<circle cx="${36+f*20}" cy="${74+d*20}" r="${x===0?4.5:6.2}" fill="${t.heat[x]}" />`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${r}" viewBox="0 0 ${i} ${r}" role="img" aria-label="Vinyl Spin Log">
  <defs><clipPath id="vinyl-sp-outer"><rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" /></clipPath></defs>
  <g clip-path="url(#vinyl-sp-outer)">
    <rect x="0" y="0" width="${i}" height="${r}" fill="${t.bg}" />
    <rect x="0" y="0" width="${i}" height="42" fill="${t.plinth}" />
    <line x1="0" y1="42" x2="${i}" y2="42" stroke="${t.border}" stroke-width="1" />
    <text x="28" y="26" font-family="${n}" font-size="10.5" font-weight="800" letter-spacing="2" fill="${t.ink}">SPIN LOG</text>
    <text x="128" y="26" font-family="${n}" font-size="10" font-weight="700" letter-spacing="1.3" fill="${t.accent}">// 26-WEEK ACOUSTIC MATRIX</text>
    <text x="832" y="26" text-anchor="end" font-family="${n}" font-size="10" font-weight="700" fill="${t.inkMuted}">33\u2153 RPM</text>

    ${s.join(`
`)}
    <text x="28" y="226" font-family="${n}" font-size="9" font-weight="700" fill="${t.inkSubtle}">26 WEEKS OF SESSIONS</text>

    <rect x="566" y="64" width="266" height="50" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="84" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">SPIN STREAK</text>
    <text x="816" y="97" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.accent}">${e.currentStreak}d</text>

    <rect x="566" y="120" width="266" height="50" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="140" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">LONGEST SIDE</text>
    <text x="816" y="153" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.accentSoft}">${e.longestStreak}d</text>

    <rect x="566" y="176" width="266" height="50" rx="8" fill="${t.plinth}" stroke="${t.border}" stroke-width="1" />
    <text x="582" y="196" font-family="${n}" font-size="8.5" font-weight="700" letter-spacing="1.3" fill="${t.inkSubtle}">YEARLY SPINS</text>
    <text x="816" y="209" text-anchor="end" font-family="${n}" font-size="22" font-weight="800" fill="${t.ink}">${e.totalContributions.toLocaleString()}</text>
  </g>
  <rect x="2" y="2" width="${i-4}" height="${r-4}" rx="14" fill="none" stroke="${t.border}" stroke-width="1.4" />
</svg>`}function sr(e){return{"vinyl-hero.svg":lr(e),"vinyl-sleeve.svg":bn(e),"vinyl-pressings.svg":wn(e),"vinyl-grooves.svg":kn(e),"vinyl-spins.svg":Cn(e)}}function Sn(e){switch(e.templateId){case"aviation":return{...fi(e)};case"cinema":return{...wi(e)};case"botanical":return{...hi(e)};case"cad":return{...pi(e)};case"ukiyoe":return{...rr(e)};case"chrono":return{...mi(e)};case"apollo":return{...si(e)};case"broadsheet":return{...$i(e)};case"grimoire":return{...Bi(e)};case"vinyl":return{...sr(e)};case"classicos":return{...Ai(e)};case"f1":return{...Pi(e)};case"gtavi":return{...Gi(e)};case"valorant":return{...nr(e)};case"anime":return{...oi(e)};case"circuit":return{...Ci(e)};case"signal":return{...Qi(e)};case"pixel":return{...qi(e)};case"galaxy":return{...Ri(e)};case"solar":return{...er(e)};case"metro":return{...ji(e)};case"holo":return{...Ui(e)};default:return{..._i(e)}}}function cr(e){let t=oe(e),i=Sn(t);return Object.fromEntries(Object.entries(i).map(([r,a])=>[r,Je(a,t)]))}function vn(e){let t=e.workflow;if(!t.rotateThemes||!Array.isArray(t.rotationPool)||t.rotationPool.length<2)return e;let i=t.rotationPool.indexOf(e.templateId),r=i>=0?t.rotationPool[(i+1)%t.rotationPool.length]:t.rotationPool[0];return{...e,templateId:r}}function Mn(e,t){let i="error"in t.body&&typeof t.body.error=="string"?t.body.error:`GitHub sync failed with HTTP ${t.status}.`;if(t.status===429){let r=typeof t.retryAfterSeconds=="number"&&t.retryAfterSeconds>0?` Retry after ~${Math.max(1,Math.ceil(t.retryAfterSeconds/60))} min.`:"";return`GitHub API rate limit reached for @${e} (HTTP 429).${r} ${i} Add a GH_STATS_TOKEN repository secret to raise API limits. Existing README.md and SVGs were left unchanged.`}return t.status===403?`GitHub denied access for @${e} (HTTP 403): ${i} Check GH_STATS_TOKEN / GITHUB_TOKEN permissions. Existing README.md and SVGs were left unchanged.`:t.status===404?`GitHub user "@${e}" was not found (HTTP 404). Verify "username" in studio-config.json. Existing README.md and SVGs were left unchanged.`:t.status===504?`GitHub API request timed out while syncing @${e} (HTTP 504): ${i} Existing README.md and SVGs were left unchanged.`:`GitHub sync failed for @${e} (HTTP ${t.status}): ${i} Existing README.md and SVGs were left unchanged.`}async function An(e){let t=(e.username||process.env.GITHUB_REPOSITORY_OWNER||"").trim();if(!fe.test(t))throw new Error(`Invalid GitHub username "${t}" in studio-config.json.`);let i=(process.env.GH_STATS_TOKEN||"").trim(),r=(process.env.GITHUB_TOKEN||"").trim(),a=i||r,o=e.workflow;o.useGraphQL&&!i&&console.warn("Notice: GH_STATS_TOKEN is not set. Using default GITHUB_TOKEN (public stats only); add a GH_STATS_TOKEN secret with read:user scope to include private contributions.");let l=await Ne(t,a,{bypassCache:!0,useGraphQL:o.useGraphQL,includePinnedRepos:o.usePinnedRepos,fetchAvatar:o.syncAvatar||!e.avatarDataUri,userAgent:"gitdeck-action"});if(l.status!==200||"error"in l.body)throw new Error(Mn(t,l));let s=l.body,f=l.meta?.repoStars??{},g=!!l.meta?.usedGraphQLPullRequests,h={...e,username:s.username,avatarDataUri:s.avatarDataUri||e.avatarDataUri};return o.syncStats&&(h.followers=s.followers,h.repoCount=s.repoCount,h.totalStars=s.totalStars,h.yearsActive=s.yearsActive,h.pullRequests=g?s.pullRequests:Math.max(e.pullRequests||0,s.pullRequests),s.contributionsAvailable&&s.contributions.available?(h.totalContributions=s.contributions.totalContributions,h.currentStreak=s.contributions.currentStreak,h.longestStreak=s.contributions.longestStreak,h.weeklyBars=s.contributions.weeklyBars):console.warn(`Warning: Exact contribution calendar stats were unavailable for @${s.username} (source: ${s.contributionsSource}). Keeping previously saved contribution stats.`)),o.syncTracks&&s.tracks.length>0?(h.tracks=s.tracks,h.nowPlayingIndex=Math.min(h.nowPlayingIndex,Math.max(0,s.tracks.length-1))):o.syncStats&&(h.tracks=e.tracks.map(d=>{let $=f[d.name.toLowerCase()];return typeof $=="number"?{...d,stars:$}:d})),o.syncLanguages&&s.genres.length>0&&(h.genres=s.genres),o.syncCommits&&s.recentCommits.length>0&&(h.recentCommits=s.recentCommits),h}async function Ln(){let e=process.cwd(),t=it.join(e,"studio-config.json");if(!_.existsSync(t))throw new Error(`Missing studio-config.json at ${t}`);let i=JSON.parse(_.readFileSync(t,"utf8")),r=ie(i),o=process.env.SKIP_GITHUB_FETCH==="true"?r:await An(r),l=vn(o);l.workflow.showLastUpdated&&(l={...l,lastUpdatedAt:new Date().toISOString()});let s=F[l.templateId],f=it.join(e,s.folder);_.mkdirSync(f,{recursive:!0});let g=($,x)=>{_.mkdirSync($,{recursive:!0});let p=0,y=cr(x);for(let[w,S]of Object.entries(y)){if(!ft(x,w)){let v=it.join($,w);_.existsSync(v)&&_.unlinkSync(v);continue}_.writeFileSync(it.join($,w),S,"utf8"),p+=1}let m=ue(x),b=new Set;for(let w of bt(x)){let S=m[w.filename];S&&(_.writeFileSync(it.join($,w.filename),S,"utf8"),p+=1,b.add(w.filename))}for(let w of Object.keys(m))if(!b.has(w)){let S=it.join($,w);_.existsSync(S)&&_.unlinkSync(S)}return p},h=0;if(l.adaptiveColorScheme){let{darkConfig:$,lightConfig:x}=Ge(l);h+=g(it.join(f,"dark"),$),h+=g(it.join(f,"light"),x);for(let p of _.readdirSync(f,{withFileTypes:!0}))p.isFile()&&p.name.endsWith(".svg")&&_.unlinkSync(it.join(f,p.name))}else{h+=g(f,l);for(let $ of["dark","light"]){let x=it.join(f,$);_.existsSync(x)&&_.rmSync(x,{recursive:!0,force:!0})}}let d=ri(l);_.writeFileSync(it.join(e,"README.md"),d,"utf8"),_.writeFileSync(t,`${JSON.stringify(l,null,2)}
`,"utf8"),console.log(`Updated README.md and ${h} SVG files in ./${s.folder}/ for @${l.username} (theme: ${s.label}${l.adaptiveColorScheme?", adaptive dark/light":""})`)}Ln().catch(e=>{let t=e instanceof Error?e.message:String(e);console.error(`Failed to update profile README: ${t}`),process.exit(1)});
