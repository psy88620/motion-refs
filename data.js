// 레퍼런스 원본 데이터. 수정 후 `node tools/build.js` 실행 → specs/*.md, specs.js 갱신
// ① 내 mp4/완성 영상: file, title, cat(분류), tone(다크|밝은), tags, summary, use, palette, timeline, motion
const VIDEOS = [
{id:'explain',file:'videos/explain.mp4',title:'클라우드 동기화 3단계',cat:'설명',tone:'밝은',tags:['설명','밝은','아이콘','카드'],
 summary:'복잡한 기능을 3장의 카드로 풀어 설명하는 설명(Explainer) 영상. 카드가 차례로 활성화되며 하단 진행바가 채워진다.',
 use:'기능 소개, 온보딩, 튜토리얼 도입, 서비스 사용법 안내',
 palette:['#f6f1e7 배경(크림)','#1d1b16 글자·잉크','#ff6a3d 강조(주황)','#2f6bff 보조(파랑)','#ffffff 카드'],
 timeline:['0.2–1.0s 제목 두 줄이 마스크 아래에서 위로 리빌(검정→주황)','1.2 / 1.7 / 2.2s 카드 3장(업로드·동기화·공유)이 아래에서 오버슈트로 등장','3.0–7.5s 카드가 1.5초씩 차례로 활성(16px 상승 + 주황 테두리) — 아이콘은 계속 루프(화살표 상승, 회전 호, 노드 전송 점)','3.0–7.5s 하단 진행바가 0→100% 채워짐','7.0s 우상단 CTA 버튼 "무료로 시작하기" 등장'],
 motion:['등장: easeOutBack(1.70158) 0.7s, 카드 간 stagger 0.5s','텍스트: 마스크 리빌(아래→위, easeOutCubic 0.8s)','아이콘 루프 1.1s, 그림자는 blur 40 / offsetY 16','배경: 96px 간격 점 패턴(투명도 .07)']},
{id:'product',file:'videos/product.mp4',title:'ORBIT S1 스피커',cat:'제품',tone:'다크',tags:['제품','다크','콜아웃','글로우'],
 summary:'어두운 배경에서 제품이 올라오고 음파 링이 퍼지며, 스펙 콜아웃이 좌우로 번갈아 붙는 제품 소개 영상.',
 use:'신제품 티저, 스펙 소개, 하드웨어·가전·디바이스 홍보',
 palette:['#0b0c10 배경','#5ef2c8 민트(강조·글로우)','#15161b 제품 본체','#ffffff 글자'],
 timeline:['0–1.5s 민트 라디얼 글로우가 커지며 배경이 밝아짐','0.2–1.4s 제품 본체가 240px 아래에서 올라오며 페이드인','0.6s 태그 "새로운 소리의 기준"(자간 넓게) → 2.8s 사라짐','1.2s~ 음파 링 4겹이 0.25s 간격으로 퍼짐, 그릴 도트가 박자에 맞춰 맥동','3.0 / 4.0 / 5.0s 콜아웃(선이 그어지고 → 텍스트) 좌·우·좌 교차','6.2–7.1s 본체가 왼쪽으로 이동, 6.6s 제품명 마스크 리빌, 7.2s 가격 버튼'],
 motion:['선 그리기 0.6s easeOutCubic 후 텍스트 페이드','본체 이동 easeInOutCubic 0.9s','링 확장: 반지름 210→670, 투명도 .55→0','민트 shadowBlur 30~70으로 네온 느낌']},
{id:'game',file:'videos/game.mp4',title:'NEON RUNNER 게임 트레일러',cat:'게임',tone:'다크',tags:['게임','다크','네온','패럴랙스'],
 summary:'레트로 네온 도시를 달리는 러너 게임 티저. 점프 타이밍에 장애물·코인·콤보 팝업이 맞물리고 매 비트마다 화면이 흔들린다.',
 use:'게임 트레일러·스토어 소개, 이벤트 티저, 레트로/사이버펑크 무드',
 palette:['#0d0626 배경','#3a0f63 하늘 중간','#ff3d9a 핑크(네온)','#27e6ff 시안(플레이어)','#ffe34d 노랑(코인·태양)'],
 timeline:['0–1.4s 타이틀 "NEON RUNNER"(RGB 분리) → 페이드아웃','1.6 / 2.7 / 3.9 / 5.0 / 6.0s 점프(0.7s, 높이 230px, 90° 회전) — 장애물 통과 시 COMBO x1~x5 팝업','코인이 아치로 배치, 플레이어 x(480) 지나면 수집(COINS 증가)','매 0.5s 비트마다 카메라 흔들림(감쇠 3차)','SCORE는 초당 1530씩 증가, HUD(점수·코인·라이프·LV)','6.8s 엔딩 타이틀 + PLAY NOW 버튼 펄스'],
 motion:['3겹 패럴랙스 건물(속도 60/150), 그리드 바닥 원근','점프: 포물선 4u(1−u), 잔상 3개','엔딩 오버레이 .82 알파로 딤 처리','shadowBlur 20~40로 네온 발광']},
{id:'ad',file:'videos/ad.mp4',title:'FIZZ 레몬 소다 광고',cat:'광고',tone:'밝은',tags:['광고','밝은','키네틱','타이포'],
 summary:'컬러 와이프 컷으로 전환하는 키네틱 타이포 광고. "한 모금에 / 터지는 / 상큼!" 후 제품·프로모션·로고 락업으로 마무리.',
 use:'식음료·소비재 숏폼 광고, 프로모션(1+1 등), SNS 릴스',
 palette:['#ffe94d 노랑','#ff4f81 핑크','#1fb36b 초록','#111111 잉크','#fff6c2 연노랑'],
 timeline:['0–1.2s 노랑: "한 모금에" 슬램 + 기포','1.2s 핑크 와이프: "터지는" + 원형 파편 폭발','2.4s 초록: "상큼!" + 레몬 슬라이스 4개 회전','3.6s 연노랑: 캔이 올라오며 "레몬 소다"/"0 칼로리" 리빌','5.2s 검정: "1+1" 스탬프 슬램(회전 −8°) + "지금 편의점에서"','6.4s 노랑: FIZZ 로고 락업 + 입점 배지'],
 motion:['컷 전환: 좌→우 와이프 0.35s easeInOutCubic (컷 간격 1.2s ≈ 비트)','텍스트 슬램: easeOutBack 0.45s','기포: 의사난수 시드로 위로 상승 루프','큰 글자 크기 260~520px, 굵기 900']},
{id:'brand',file:'videos/brand.mp4',title:'moa coffee 브랜드 아이덴티티',cat:'브랜드',tone:'밝은',tags:['브랜드','밝은','로고','팔레트'],
 summary:'로고 마크 조립 → 컬러 팔레트 → 타이포 스페시멘 → 패턴 → 최종 락업 순서로 보여주는 브랜드 아이덴티티 영상.',
 use:'브랜드 소개, 리브랜딩 발표, 가이드라인 요약 영상',
 palette:['#f3ece0 배경','#3b2a20 에스프레소 브라운','#c8843a 카라멜','#d9694a 테라코타','#7a8f6a 세이지','#fff8ec 크림'],
 timeline:['0–2.8s 3개 원이 흩어진 곳에서 겹쳐 로고 마크 형성(multiply) → "moa" 리빌 → 서브 타이틀','2.8s 브라운 와이프: 팔레트 원 5개가 순차 팝 + 이름 리빌','4.6s 크림: 거대한 "Aa" + 한글 타이포 3줄','6.2s 테라코타: 로고 패턴 8×4가 대각 stagger로 팝','7.2s 브라운: 최종 락업(크림 마크 + moa)'],
 motion:['마크: 3원 120° 배치, globalCompositeOperation=multiply','와이프 0.4s easeInOutCubic','팝: easeOutBack 0.4~0.6s, stagger 0.05~0.18s','자간 넓은 소문자 서브타이틀']},
{id:'service',file:'videos/service.mp4',title:'LINKO 실시간 배달 추적',cat:'서비스',tone:'다크',tags:['서비스','다크','지도','UI'],
 summary:'지도 위에 경로가 그려지고 배달원이 이동하며, 우측 카드에서 남은 시간·진행 단계·거리가 갱신되는 서비스 소개 영상.',
 use:'앱/서비스 핵심 기능 시연, 물류·배달·모빌리티 소개',
 palette:['#0f1722 배경','#142030 지도','#3ddc97 민트(경로)','#ff5a6e 목적지 핀','#182638 패널'],
 timeline:['0.1–0.9s 타이틀 LINKO · 실시간 배달 추적','0.6s 목적지 핀이 떨어지며 바운스, 0.8s 우측 패널 슬라이드 인','1.0–6.5s 경로가 그려지며 배달원 점이 이동(easeInOutCubic), 펄스 링','우측: 남은 시간 12→1분, 단계 체크(접수→조리→배달→도착), 거리 0→3.2km','6.9s "도착 완료 ✓" 배너 팝'],
 motion:['경로 진행도 p로 모든 수치 동기화(단일 시계)','민트 shadowBlur 24로 경로 발광','패널 슬라이드 0.7s easeOutCubic']},
{id:'app',file:'videos/app.mp4',title:'Pocket 가계부 앱 소개',cat:'앱',tone:'밝은',tags:['앱','밝은','목업','UI'],
 summary:'폰 목업 안에서 금액 카운트업·도넛 차트·리스트·지출 추가 시트가 연속 시연되고 좌우 기능 라벨이 붙는 앱 소개 영상.',
 use:'앱 출시 소개, 스토어 프리뷰, 기능 하이라이트',
 palette:['#e9efff→#f7f1ff 배경 그라디언트','#4a6cff 메인','#ff8a4a / #2fc39a / #a06bff 카테고리','#16182a 잉크'],
 timeline:['0–0.9s 폰이 아래에서 올라옴','1.0–2.4s 지출 금액 카운트업(1,284,500원) + 도넛 차트 채움','2.2–3.2s 내역 4행이 오른쪽에서 stagger 슬라이드','2.6 / 3.6 / 4.6s 좌·우·좌 기능 라벨(자동 분류·월간 리포트·예산 알림)','5.55s + 버튼 탭 리플 → 5.8s 지출 추가 시트 상승, 6.2s 금액 타이핑, 7.0s 저장, 토스트','7.2–7.9s 폰이 오른쪽으로 이동, "Pocket 가계부" 타이틀 리빌'],
 motion:['카운트업 easeOutCubic','도넛: arc 각도 진행, 세그먼트 사이 0.03rad 간격','탭 리플: 반지름 38→128, 투명도 .5→0','폰 그림자 blur 70 / offsetY 30']},
{id:'news',file:'videos/news.mp4',title:'Pocket 3.0 업데이트 새소식',cat:'새소식',tone:'다크',tags:['새소식','다크','방송','타이포'],
 summary:'뉴스 방송 스타일(태그·헤드라인·속보 하단 자막·티커)로 업데이트 소식을 전하는 영상. 버전 숫자가 1.0→3.0으로 올라간다.',
 use:'업데이트·릴리즈 노트, 공지, 이벤트·보도자료형 안내',
 palette:['#0a0f1f 배경','#ff3b4e 속보 레드','#2e6bff 포인트 블루','#8fb0ff 서브 텍스트','#ffffff 자막 바'],
 timeline:['0.2s "NEW UPDATE" 태그 슬라이드','0.5–1.6s 헤드라인 "Pocket 3.0" 리빌 + 버전 숫자 1.0→3.0 카운트(외곽선 거대 글자)','1.5s 하단 속보 자막 바가 왼쪽에서 진입','2.8 / 3.4 / 4.0s 기능 체크리스트 3줄 순차 슬라이드','5.2s 다운로드 100만 칩 카운트업','내내 하단 티커 스크롤 + LIVE 점 깜빡임, 배경 사선 스트라이프 이동'],
 motion:['티커: 160px/s 무한 스크롤(텍스트 3회 반복 이음)','카운터 easeOutCubic','LIVE 점 0.5s 간격 점멸','사선 스트라이프 투명도 .06']}
];

// ② 코드 모션 샘플(코드 그대로 복사해서 사용)
const DEMOS = [
{title:'궤도 로더',tags:['로딩'],code:`<div class=o><i></i><i></i><i></i></div>
<style>.o{position:relative;width:90px;height:90px}
.o i{position:absolute;inset:0;border-radius:50%;border:3px solid transparent;border-top-color:var(--ac);animation:s 1.2s linear infinite}
.o i:nth-child(2){inset:14px;border-top-color:var(--fg);animation-duration:.9s;animation-direction:reverse}
.o i:nth-child(3){inset:28px;animation-duration:.6s}
@keyframes s{to{transform:rotate(360deg)}}</style>`},
{title:'텍스트 마스크 리빌',tags:['타이포'],code:`<div class=t><span>MOTION</span></div><div class=t><span style="animation-delay:.2s">GRAPHICS</span></div>
<style>.t{overflow:hidden;font:900 44px/1.1 system-ui;color:var(--fg)}
.t span{display:block;animation:u 1.6s cubic-bezier(.2,.8,.2,1) infinite alternate}
.t:nth-child(2) span{color:var(--ac)}
@keyframes u{from{transform:translateY(110%)}to{transform:none}}</style>`},
{title:'모핑 블롭',tags:['쉐이프'],code:`<div class=b></div>
<style>.b{width:130px;height:130px;background:linear-gradient(135deg,var(--ac),var(--fg));animation:m 6s ease-in-out infinite}
@keyframes m{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:rotate(90deg) scale(1.1)}}</style>`},
{title:'이퀄라이저 바',tags:['리듬'],code:`<div class=e><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<style>.e{display:flex;gap:7px;align-items:center;height:100px}
.e i{width:10px;height:100%;background:var(--ac);border-radius:5px;animation:q .9s ease-in-out infinite alternate}
.e i:nth-child(2n){background:var(--fg)}
.e i:nth-child(2){animation-delay:.1s}.e i:nth-child(3){animation-delay:.25s}.e i:nth-child(4){animation-delay:.4s}.e i:nth-child(5){animation-delay:.15s}.e i:nth-child(6){animation-delay:.3s}.e i:nth-child(7){animation-delay:.05s}
@keyframes q{from{transform:scaleY(.15)}to{transform:scaleY(1)}}</style>`},
{title:'라인 드로잉',tags:['SVG','라인'],code:`<svg width=160 height=160 viewBox="0 0 100 100" fill=none stroke-width=4 stroke-linecap=round>
<circle cx=50 cy=50 r=40 stroke="var(--fg)"/><path d="M28 52l16 16 30-34" stroke="var(--ac)"/></svg>
<style>circle,path{stroke-dasharray:260;animation:d 2.4s ease-in-out infinite}
@keyframes d{0%{stroke-dashoffset:260}50%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-260}}</style>`},
{title:'무한 마퀴',tags:['타이포','루프'],code:`<div class=mq><p>MOTION ✦ DESIGN ✦ MOTION ✦ DESIGN ✦ MOTION ✦ DESIGN ✦ MOTION ✦ DESIGN ✦ </p></div>
<style>.mq{width:100%;overflow:hidden;white-space:nowrap}
.mq p{display:inline-block;margin:0;font:900 54px system-ui;color:transparent;-webkit-text-stroke:2px var(--fg);animation:x 8s linear infinite}
@keyframes x{to{transform:translateX(-50%)}}</style>`},
{title:'펄스 링',tags:['쉐이프','루프'],code:`<div class=p><i></i><i></i><i></i><b></b></div>
<style>.p{position:relative;width:60px;height:60px;display:grid;place-items:center}
.p b{width:26px;height:26px;border-radius:50%;background:var(--ac)}
.p i{position:absolute;inset:0;border-radius:50%;border:2px solid var(--ac);animation:r 2.4s ease-out infinite}
.p i:nth-child(2){animation-delay:.8s}.p i:nth-child(3){animation-delay:1.6s}
@keyframes r{from{transform:scale(.4);opacity:1}to{transform:scale(3.2);opacity:0}}</style>`},
{title:'스태거 그리드',tags:['쉐이프','리듬'],code:`<div class=g></div>
<script>for(let i=0;i<25;i++){const d=document.createElement('i');d.style.animationDelay=((i%5)+Math.floor(i/5))*.1+'s';document.querySelector('.g').append(d)}<\/script>
<style>.g{display:grid;grid-template-columns:repeat(5,22px);gap:8px}
.g i{height:22px;border-radius:6px;background:var(--ac);animation:k 1.4s ease-in-out infinite}
@keyframes k{0%,100%{transform:scale(.3);background:var(--fg)}50%{transform:scale(1) rotate(90deg);background:var(--ac)}}</style>`},
{title:'타자기',tags:['타이포'],code:`<h1 class=ty>Motion Reference</h1>
<style>.ty{margin:0;font:700 30px ui-monospace,monospace;color:var(--fg);white-space:nowrap;overflow:hidden;width:0;border-right:3px solid var(--ac);animation:w 3s steps(16) infinite alternate,c .6s step-end infinite}
@keyframes w{to{width:16ch}}@keyframes c{50%{border-color:transparent}}</style>`},
{title:'글리치 텍스트',tags:['타이포','이펙트'],code:`<h1 class=gl data-t="GLITCH">GLITCH</h1>
<style>.gl{position:relative;margin:0;font:900 64px system-ui;color:var(--fg)}
.gl::before,.gl::after{content:attr(data-t);position:absolute;inset:0;animation:g 1.8s infinite steps(1)}
.gl::before{color:var(--ac);transform:translate(-3px,0);clip-path:inset(0 0 60% 0)}
.gl::after{color:#09f;transform:translate(3px,0);clip-path:inset(60% 0 0 0);animation-delay:.3s}
@keyframes g{0%,100%{clip-path:inset(0 0 80% 0)}20%{clip-path:inset(40% 0 30% 0)}40%{clip-path:inset(70% 0 5% 0)}60%{clip-path:inset(10% 0 60% 0)}80%{clip-path:inset(50% 0 20% 0)}}</style>`},
{title:'3D 회전 큐브',tags:['3D','쉐이프'],code:`<div class=sc><div class=cu><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div></div>
<style>.sc{perspective:500px}.cu{width:90px;height:90px;position:relative;transform-style:preserve-3d;animation:r 8s linear infinite}
.cu i{position:absolute;inset:0;display:grid;place-items:center;font:700 28px system-ui;color:var(--bg);background:var(--ac);border:2px solid var(--bg);opacity:.9}
.cu i:nth-child(2n){background:var(--fg)}
.cu i:nth-child(1){transform:translateZ(45px)}.cu i:nth-child(2){transform:rotateY(180deg) translateZ(45px)}
.cu i:nth-child(3){transform:rotateY(90deg) translateZ(45px)}.cu i:nth-child(4){transform:rotateY(-90deg) translateZ(45px)}
.cu i:nth-child(5){transform:rotateX(90deg) translateZ(45px)}.cu i:nth-child(6){transform:rotateX(-90deg) translateZ(45px)}
@keyframes r{to{transform:rotateX(360deg) rotateY(360deg)}}</style>`},
{title:'파티클 버스트',tags:['이펙트','루프'],code:`<div class=bs></div>
<script>const b=document.querySelector('.bs');for(let i=0;i<20;i++){const d=document.createElement('i');d.style.setProperty('--a',i*18+'deg');d.style.setProperty('--d',60+Math.random()*30+'px');d.style.animationDelay=Math.random()*.2+'s';b.append(d)}<\/script>
<style>.bs{position:relative;width:0;height:0}
.bs i{position:absolute;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--ac);animation:p 1.6s ease-out infinite}
.bs i:nth-child(3n){background:var(--fg)}
@keyframes p{0%{transform:rotate(var(--a)) translateX(0);opacity:1}100%{transform:rotate(var(--a)) translateX(var(--d)) scale(.2);opacity:0}}</style>`},
{title:'카운트업 숫자',tags:['타이포','데이터'],code:`<div class=n></div>
<style>@property --v{syntax:'<integer>';initial-value:0;inherits:false}
.n{font:900 80px system-ui;color:var(--fg);counter-reset:v var(--v);animation:u 3s ease-out infinite alternate}
.n::before{content:counter(v)}.n::after{content:'%';color:var(--ac)}
@keyframes u{to{--v:100}}</style>`},
{title:'그라디언트 메쉬',tags:['배경'],code:`<div class=ms><i></i><i></i><i></i></div>
<style>.ms{position:fixed;inset:0;overflow:hidden;filter:blur(40px)}
.ms i{position:absolute;width:55vmin;height:55vmin;border-radius:50%;background:var(--ac);animation:f 9s ease-in-out infinite alternate}
.ms i:nth-child(2){background:var(--fg);opacity:.6;right:0;bottom:0;animation-duration:12s}
.ms i:nth-child(3){background:#2bd;left:30%;top:40%;animation-duration:7s;opacity:.7}
@keyframes f{to{transform:translate(40vmin,20vmin) scale(1.3)}}</style>`},
{title:'바운스 & 스쿼시',tags:['캐릭터','루프'],code:`<div class=bl></div><div class=sh></div>
<style>.bl{width:60px;height:60px;border-radius:50%;background:var(--ac);animation:b .9s cubic-bezier(.3,0,.7,1) infinite alternate;transform-origin:bottom}
.sh{position:absolute;bottom:22%;width:60px;height:8px;border-radius:50%;background:var(--fg);opacity:.25;animation:s .9s cubic-bezier(.3,0,.7,1) infinite alternate}
@keyframes b{0%{transform:translateY(-70px) scale(.92,1.1)}85%{transform:translateY(0) scale(1,1)}100%{transform:translateY(0) scale(1.3,.7)}}
@keyframes s{0%{transform:scale(.5);opacity:.1}100%{transform:scale(1.2);opacity:.3}}</style>`},
{title:'웨이브 텍스트',tags:['타이포','루프'],code:`<h1 class=wv></h1>
<script>const w=document.querySelector('.wv');[...'WAVE MOTION'].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c==' '?'\u00a0':c;s.style.animationDelay=i*.08+'s';w.append(s)})<\/script>
<style>.wv{margin:0;font:900 40px system-ui;color:var(--fg);display:flex}
.wv span{animation:v 1.2s ease-in-out infinite}.wv span:nth-child(odd){color:var(--ac)}
@keyframes v{50%{transform:translateY(-18px)}}</style>`},
{title:'로고 리빌',tags:['로고'],code:`<div class=lg><i></i><span>BRAND</span></div>
<style>.lg{display:flex;align-items:center;gap:14px}
.lg i{width:46px;height:46px;border-radius:50%;background:var(--ac);animation:o 3.6s cubic-bezier(.2,.8,.2,1) infinite}
.lg span{font:900 38px system-ui;color:var(--fg);animation:t 3.6s cubic-bezier(.2,.8,.2,1) infinite}
@keyframes o{0%{transform:scale(0) rotate(-180deg)}25%,85%{transform:none}100%{transform:scale(0)}}
@keyframes t{0%,15%{clip-path:inset(0 100% 0 0);transform:translateX(-20px)}40%,85%{clip-path:inset(0);transform:none}100%{clip-path:inset(0 0 0 100%)}}</style>`},
{title:'로고 조립',tags:['로고','쉐이프'],code:`<div class=as><i></i><i></i><i></i><i></i></div>
<style>.as{display:grid;grid-template-columns:repeat(2,48px);gap:6px}
.as i{height:48px;background:var(--ac);border-radius:10px;animation:a 3s cubic-bezier(.2,.9,.3,1.2) infinite}
.as i:nth-child(1){--x:-90px;--y:-70px}.as i:nth-child(2){--x:90px;--y:-70px;background:var(--fg)}
.as i:nth-child(3){--x:-90px;--y:70px;background:var(--fg)}.as i:nth-child(4){--x:90px;--y:70px}
@keyframes a{0%{transform:translate(var(--x),var(--y)) rotate(120deg) scale(.3);opacity:0}35%,80%{transform:none;opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}</style>`},
{title:'와이프 전환',tags:['전환'],code:`<div class=wp><i></i><i></i><i></i><b>NEXT</b></div>
<style>.wp{position:fixed;inset:0;display:flex;overflow:hidden}
.wp b{position:absolute;inset:0;display:grid;place-items:center;font:900 54px system-ui;color:var(--fg);z-index:0}
.wp i{flex:1;background:var(--ac);z-index:1;animation:w 2.8s cubic-bezier(.7,0,.3,1) infinite}
.wp i:nth-child(2){background:var(--fg);animation-delay:.12s}.wp i:nth-child(3){animation-delay:.24s}
@keyframes w{0%{transform:translateY(-101%)}30%,55%{transform:none}85%,100%{transform:translateY(101%)}}</style>`},
{title:'원형 마스크 전환',tags:['전환'],code:`<div class=cm><b>A</b><b class=t>B</b></div>
<style>.cm{position:fixed;inset:0}.cm b{position:absolute;inset:0;display:grid;place-items:center;font:900 90px system-ui;background:var(--bg);color:var(--fg)}
.cm .t{background:var(--ac);color:var(--bg);animation:c 3s cubic-bezier(.7,0,.3,1) infinite alternate}
@keyframes c{from{clip-path:circle(0% at 50% 50%)}to{clip-path:circle(75% at 50% 50%)}}</style>`},
{title:'바 차트 성장',tags:['차트','데이터'],code:`<div class=bc><i style="--h:60%"></i><i style="--h:85%"></i><i style="--h:45%"></i><i style="--h:100%"></i><i style="--h:70%"></i></div>
<style>.bc{display:flex;gap:12px;align-items:flex-end;height:120px;padding-bottom:4px;border-bottom:2px solid var(--fg)}
.bc i{width:24px;height:var(--h);background:var(--ac);border-radius:6px 6px 0 0;transform-origin:bottom;animation:g 3s cubic-bezier(.2,.8,.2,1) infinite}
.bc i:nth-child(2n){background:var(--fg)}
.bc i:nth-child(2){animation-delay:.1s}.bc i:nth-child(3){animation-delay:.2s}.bc i:nth-child(4){animation-delay:.3s}.bc i:nth-child(5){animation-delay:.4s}
@keyframes g{0%{transform:scaleY(0)}30%,85%{transform:none}100%{transform:scaleY(0)}}</style>`},
{title:'도넛 차트',tags:['차트','데이터'],code:`<svg width=150 height=150 viewBox="0 0 100 100" fill=none stroke-width=14 transform="rotate(-90)">
<circle cx=50 cy=50 r=38 stroke="var(--fg)" opacity=.2 /><circle class=d cx=50 cy=50 r=38 stroke="var(--ac)" stroke-linecap=round pathLength=100 /></svg>
<style>.d{stroke-dasharray:0 100;animation:d 3s cubic-bezier(.3,.7,.3,1) infinite alternate}
@keyframes d{to{stroke-dasharray:72 100}}</style>`},
{title:'라인 차트',tags:['차트','데이터','SVG'],code:`<svg width=240 height=120 viewBox="0 0 240 120" fill=none>
<path class=ar d="M0 100 L40 70 L80 85 L120 40 L160 55 L200 15 L240 25 V120 H0Z" fill="var(--ac)" stroke=none />
<path class=ln d="M0 100 L40 70 L80 85 L120 40 L160 55 L200 15 L240 25" stroke="var(--ac)" stroke-width=3 stroke-linejoin=round pathLength=1 /></svg>
<style>.ln{stroke-dasharray:1;animation:l 3.4s ease-in-out infinite}.ar{opacity:0;animation:f 3.4s ease-in-out infinite}
@keyframes l{0%{stroke-dashoffset:1}50%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes f{0%,30%{opacity:0}60%,85%{opacity:.25}100%{opacity:0}}</style>`},
{title:'스크롤 연동 리빌',tags:['스크롤'],code:`<div class=sv><p>01</p><p>02</p><p>03</p><p>04</p><p>05</p><p>06</p><p>07</p></div>
<style>.sv{width:70%;height:80vh;overflow:auto;scrollbar-width:none}
.sv p{margin:0 0 18px;height:84px;display:grid;place-items:center;font:900 34px system-ui;background:var(--ac);color:var(--bg);border-radius:12px;animation:r linear both;animation-timeline:view();animation-range:entry 0% cover 40%}
.sv p:nth-child(2n){background:var(--fg)}
@keyframes r{from{opacity:0;transform:translateY(60px) scale(.8)}to{opacity:1;transform:none}}</style>
<script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1200)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'플로우필드 (캔버스)',tags:['캔버스','배경'],code:`<canvas></canvas>
<script>const c=document.querySelector('canvas'),x=c.getContext('2d'),R=getComputedStyle(document.documentElement),ac=R.getPropertyValue('--ac'),bg=R.getPropertyValue('--bg');
let w=c.width=innerWidth,h=c.height=innerHeight,t=0;const P=Array.from({length:200},()=>({x:Math.random()*w,y:Math.random()*h}));
x.fillStyle=bg;x.fillRect(0,0,w,h);
(function f(){x.globalAlpha=.06;x.fillStyle=bg;x.fillRect(0,0,w,h);x.globalAlpha=1;x.fillStyle=ac;t+=.004;
P.forEach(p=>{const a=Math.sin(p.x*.01+t)*Math.cos(p.y*.01-t)*6.28;p.x+=Math.cos(a)*1.5;p.y+=Math.sin(a)*1.5;
if(p.x<0||p.x>w||p.y<0||p.y>h){p.x=Math.random()*w;p.y=Math.random()*h}x.fillRect(p.x,p.y,2,2)});requestAnimationFrame(f)})()<\/script>
<style>canvas{position:fixed;inset:0}</style>`},
{title:'네트워크 파티클 (캔버스)',tags:['캔버스','배경'],code:`<canvas></canvas>
<script>const c=document.querySelector('canvas'),x=c.getContext('2d'),R=getComputedStyle(document.documentElement),ac=R.getPropertyValue('--ac').trim(),fg=R.getPropertyValue('--fg').trim();
let w=c.width=innerWidth,h=c.height=innerHeight;const N=Array.from({length:45},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()-.5,vy:Math.random()-.5}));
(function f(){x.clearRect(0,0,w,h);N.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
x.fillStyle=ac;x.beginPath();x.arc(p.x,p.y,2.5,0,6.28);x.fill();
for(let j=i+1;j<N.length;j++){const q=N[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<90){x.globalAlpha=1-d/90;x.strokeStyle=fg;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();x.globalAlpha=1}}});
requestAnimationFrame(f)})()<\/script>
<style>canvas{position:fixed;inset:0}</style>`},
];
DEMOS.forEach((d,i)=>d.id='d'+String(i+1).padStart(2,'0'));
