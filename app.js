const $=id=>document.getElementById(id),q=$('q'),grade=$('grade'),goal=$('goal'),fav=$('fav'),clearBtn=$('clear')
const colors=['#fff','#e0efff','#ffe6e4','#fff1c9','#e3f6e6','#eee8ff','#d7f6f6','#ffead6'],cats=[...new Set(['すべて','算数','国語','自立活動','知育','音楽','家庭科','道具','理科','社会','英語','体育','図工','まとめ',...data.flatMap(r=>r[8]||[r[0]])])]
const icons=['<path fill="white" d="M2 2h14v14H2zm18 0h14v14H20zM2 20h14v14H2zm18 0h14v14H20z"/>','<rect x="2" y="1" width="32" height="34" rx="7" fill="#468df0"/><path d="M8 10h20M9 20h3m10 0h4M9 28h3m10 0h4" stroke="white" stroke-width="5" stroke-linecap="round"/>','<rect x="2" y="1" width="32" height="34" rx="7" fill="#f16d67"/><text x="18" y="27" fill="white" font-size="24" text-anchor="middle">あ</text>','<path fill="#ffab24" d="M18 33C-16 10 9 -6 18 9C28 -6 51 10 18 33"/>','<circle cx="10" cy="10" r="8" fill="#48b999"/><path fill="#5ba6ec" d="M19 17L27 1 36 17Z"/><path fill="#ffac34" d="M3 20h31v14H3Z"/>','<path fill="#9470dc" d="M10 7L33 2V27a7 6 0 1 1-4-6V10l-15 3v17a7 6 0 1 1-4-6Z"/>','<path fill="#1aaea8" d="M0 17L18 1 36 17H32V34H21V23H15V34H4V17Z"/>','<path fill="#f49746" d="M2 34L5 23 26 2Q34 1 34 10L13 31Z"/><path stroke="white" stroke-width="3" d="M20 8l8 8M5 23l8 8"/>']
const badges={数える:'1 2 3',計算:'＋ −',読む:'あ ア',書く:'✎',測る:'cm',時間:'◷',遊ぶ:'★',集中:'◎',図形:'△ □',覚える:'？',生活:'⌂',伝える:'…',演奏:'♫',運動:'⚽',観察:'◉',聞く:'♪',気持ち:'♡',タイピング:'ABC',授業準備:'✓'}
const subjectMarks={理科:'⚗',社会:'地',英語:'A',体育:'⚽',図工:'✎',まとめ:'▤'}
function art(k,t,p,c){
let a='',box=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>',label=(v,x,y,size,c='#25405e')=>'<text text-anchor="middle" font-weight="bold" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+v+'</text>'
if(k=='10flashcard')a=['#448fe9','#ff796d','#ffb638'].map((c,i)=>'<g transform="translate('+(13+i*58)+' '+[44,21,39][i]+') rotate('+[-11,3,12][i]+' 28 33)">'+box(0,5,56,66,['#306db9','#d65248','#e59326'][i])+box(0,0,56,66,c)+label(i+1,28,50,46,'white')+'</g>').join('')
else if(['hiragananazori','nazorigaki-1nen','nameprint','masu-note-maker'].includes(k))a='<g transform="rotate(-8 100 65)">'+box(42,17,105,102,'#ea8179')+box(42,12,105,102,'white')+'<path d="M94 15v96M45 63h99" stroke="#f5babb" stroke-dasharray="5 4" stroke-width="2"/>'+label(k=='nazorigaki-1nen'?'山':k=='masu-note-maker'?'田':'あ',94,91,72,'#e95d58')+'</g><g transform="rotate(34 155 70)">'+box(142,11,23,90,'#ffbb35',4)+box(142,10,23,16,'#f36c61',4)+'<path fill="#f7cf91" d="M142 101h23l-12 25Z"/><path fill="#454052" d="M148 116h10l-5 10Z"/></g>'
else if(['timetimer','tadanotokei','body-clock-10sec'].includes(k))a=box(41,12,118,112,'#efac43',22)+box(41,7,118,112,'#ffca54',22)+'<circle cx="100" cy="63" r="48" fill="white"/><path fill="#ff6759" d="M100 63V22A41 41 0 1 1 62 79Z"/>'+Array.from({length:12},(_,i)=>'<path d="M100 20v6" stroke="#334a5a" stroke-width="3" transform="rotate('+i*30+' 100 63)"/>').join('')+'<circle cx="100" cy="63" r="7" fill="#304254"/>'
else if(k=='fusen')a='<g transform="rotate(-12 75 60)">'+box(26,26,88,80,'#fe918f',3)+box(26,26,88,15,'#fa7776',3)+'</g><g transform="rotate(10 130 70)">'+box(89,19,86,91,'#ffde64',3)+box(89,19,86,16,'#ffc743',3)+'<path d="M109 54h44m-44 14h32m-32 14h39" stroke="#b67f29" stroke-width="5" stroke-linecap="round"/><path d="M175 88l-22 22V88Z" fill="#efab3c"/></g>'
else {let v={'calendar-yomikata':'📅',hakarifc:'⚖️',bundokif:'📐','nagasa-wo-hakarou':'📏',etohe:'え・へ',yakusuhyou:'12 ÷ 3',baisu:'3, 6, 9','hi-kantan':'2 : 3',nagaimijikai:'📏',iroita2:'🔺 🔷','kakezan-card':'3 × 4',shiharai_rensyu:'👛','-':'🎙️',ondokei2:'🌡️','10made_tappu':'1 2 3',meiro:'🏁','15puzzle':'🧩','melodica-player':'🎹','sentaku-hyouji-flashcard':'👕',kotobasagasi:'ことば',kikutsutoikutsu:'🍒','migi-hidari-p':'🐤'}[k]||(/漢字/.test(t)?'漢 字':/時計|タイマー/.test(t)?'◷':/お金|割引|両替/.test(t)?'￥':/カタカナ/.test(t)?'ア イ':/ひらがな/.test(t)?'あ い':/かけ算|九九/.test(t)?'3 × 4':/わり算/.test(t)?'6 ÷ 2':/分数/.test(t)?'½':/電卓/.test(t)?'＋ −':subjectMarks[c]||badges[p]||'★')
a=box(25,25,150,89,'#20395219',14)+box(25,20,150,89,'white',14)+label(v,100,v.length>2?77:87,v.length>2?Math.min(36,200/v.length):62)}
return '<svg aria-hidden="true" viewBox="0 0 200 130">'+a+'</svg>'}
let cat='すべて',only=false,saved=new Set()
try{saved=new Set(JSON.parse(localStorage.tkkStars||'[]'))}catch{}
const grades=g=>g=='全'?'全年齢':g=='教師'?'先生向け':[...g].map(x=>x=='幼'?'幼児':'小'+x).join('・')
for(let x of '幼123456')grade.add(new Option(grades(x)+(x=='幼'?'':'年生'),x))
grade.add(new Option('先生向け','教師'))
for(let x of new Set(data.map(r=>r[2])))goal.add(new Option(x,x))
cats.forEach((c,i)=>{let b=document.createElement('button');b.innerHTML='<svg aria-hidden="true" viewBox="0 0 36 36">'+(icons[i]||'<rect x="1" y="1" width="34" height="34" rx="9" fill="'+['#008876','#997047','#7266bb','#3383bf','#d5617b','#506779'][i-8]+'"/><text x="18" y="26" font-size="23" text-anchor="middle" fill="white">'+subjectMarks[c]+'</text>')+'</svg>'+c;b.onclick=()=>{cat=c;render()};$('tabs').append(b)})
const norm=x=>x.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt()-96)).trim()
function render(){
let grid=$('grid');grid.replaceChildren()
Array.from($('tabs').children).forEach((b,i)=>b.setAttribute('aria-pressed',cats[i]==cat))
fav.setAttribute('aria-pressed',only)
clearBtn.hidden=!(only||q.value||grade.value||goal.value||cat!='すべて')
for(let row of data){
let [c,g,p,t,d,n,k,url,subjects=[c],tag,alias]=row,color=colors[cats.indexOf(c)]||['#d6f3e9','#ffecd9','#ebe6ff','#def1ff','#ffe6ed','#e3ebef'][cats.indexOf(c)-8]||'#e0efff'
if(only&&!saved.has(k)||cat!='すべて'&&!subjects.includes(cat)||grade.value&&(grade.value=='教師'?g!='教師':g!='全'&&!g.includes(grade.value))||goal.value&&goal.value!=p)continue
if(!norm(q.value).replace(/^no\.?\s*/,'no.').split(/\s+/).every(w=>/^no\.\d+$/.test(w)?n==w.slice(3):norm([...subjects,tag,alias,c,p,t,d,n?'No.'+n:''].join(' ')).includes(w)))continue
let el=document.createElement('article'),on=saved.has(k)
el.innerHTML='<div class="art" style="background:'+color+'">'+art(k,t,p,c)+'</div><button class="star" aria-label="'+t+'のお気に入り" aria-pressed="'+on+'">'+(on?'★':'☆')+'</button><div class="info"><div class="meta"><b style="background:'+color+'">'+(cat=='すべて'?c:cat)+'</b>'+grades(g)+(n?'<i>No.'+n+'</i>':'')+'</div><h3>'+t+'</h3><p>'+d+'</p><a target="_blank" rel="noopener" aria-label="'+t+'をつかう">つかう</a></div>'
const primary=el.querySelector('a')
if(k==url){
primary.textContent=subjects.includes('まとめ')?'まとめを見る':'紹介記事を開く'
primary.setAttribute('aria-label',t+'の'+primary.textContent)
}else if(url){
const article=document.createElement('a')
article.className='detail';article.href=url;article.target='_blank';article.rel='noopener';article.textContent='使い方';article.setAttribute('aria-label',t+'の使い方')
el.querySelector('.info').append(article)
}
primary.href=k.startsWith('https://')?k:'https://tkk-fk.github.io/'+k+'/'
el.querySelector('button').onclick=()=>{on?saved.delete(k):saved.add(k);try{localStorage.tkkStars=JSON.stringify([...saved])}catch{}render()}
grid.append(el)}
let count=grid.children.length
$('title').innerHTML=(only?'お気に入り':cat=='すべて'?'教材一覧':cat)+'<small>'+count+'件</small>'
if(!count)grid.innerHTML='<div class="empty">'+(only&&!saved.size?'教材の ☆ を押すと、ここに表示されます。':'教材が見つかりません。条件を変えてみてください。')+'</div>'
}
q.oninput=grade.onchange=goal.onchange=render
fav.onclick=()=>{only=!only;render()}
clearBtn.onclick=()=>{only=false;cat='すべて';q.value=grade.value=goal.value='';render()}
render()
