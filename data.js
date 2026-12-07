// 레퍼런스 원본 데이터. 수정 후 `node tools/build.js` 실행 → specs/*.md, specs.js 갱신
// ① 내 mp4/완성 영상: file, title, cat(분류), tone(다크|밝은), tags, summary, use, palette, timeline, motion
const VIDEOS = [
{id:'explain',file:'videos/explain.mp4',title:'클라우드 동기화 3단계',cat:'소개·설명',sub:'설명',music:'120BPM · 밝은 팝 · C장조',tone:'밝은',tags:['설명','밝은','아이콘','카드'],
 summary:'복잡한 기능을 3장의 카드로 풀어 설명하는 설명(Explainer) 영상. 카드가 차례로 활성화되며 하단 진행바가 채워진다.',
 use:'기능 소개, 온보딩, 튜토리얼 도입, 서비스 사용법 안내',
 palette:['#f6f1e7 배경(크림)','#1d1b16 글자·잉크','#ff6a3d 강조(주황)','#2f6bff 보조(파랑)','#ffffff 카드'],
 timeline:['0.2–1.0s 제목 두 줄이 마스크 아래에서 위로 리빌(검정→주황)','1.2 / 1.7 / 2.2s 카드 3장(업로드·동기화·공유)이 아래에서 오버슈트로 등장','3.0–7.5s 카드가 1.5초씩 차례로 활성(16px 상승 + 주황 테두리) — 아이콘은 계속 루프(화살표 상승, 회전 호, 노드 전송 점)','3.0–7.5s 하단 진행바가 0→100% 채워짐','7.0s 우상단 CTA 버튼 "무료로 시작하기" 등장'],
 motion:['등장: easeOutBack(1.70158) 0.7s, 카드 간 stagger 0.5s','텍스트: 마스크 리빌(아래→위, easeOutCubic 0.8s)','아이콘 루프 1.1s, 그림자는 blur 40 / offsetY 16','배경: 96px 간격 점 패턴(투명도 .07)']},
{id:'product',file:'videos/product.mp4',title:'ORBIT S1 스피커',cat:'홍보',sub:'제품',music:'120BPM · 시네마틱 패드 · A단조',tone:'다크',tags:['제품','다크','콜아웃','글로우'],
 summary:'어두운 배경에서 제품이 올라오고 음파 링이 퍼지며, 스펙 콜아웃이 좌우로 번갈아 붙는 제품 소개 영상.',
 use:'신제품 티저, 스펙 소개, 하드웨어·가전·디바이스 홍보',
 palette:['#0b0c10 배경','#5ef2c8 민트(강조·글로우)','#15161b 제품 본체','#ffffff 글자'],
 timeline:['0–1.5s 민트 라디얼 글로우가 커지며 배경이 밝아짐','0.2–1.4s 제품 본체가 240px 아래에서 올라오며 페이드인','0.6s 태그 "새로운 소리의 기준"(자간 넓게) → 2.8s 사라짐','1.2s~ 음파 링 4겹이 0.25s 간격으로 퍼짐, 그릴 도트가 박자에 맞춰 맥동','3.0 / 4.0 / 5.0s 콜아웃(선이 그어지고 → 텍스트) 좌·우·좌 교차','6.2–7.1s 본체가 왼쪽으로 이동, 6.6s 제품명 마스크 리빌, 7.2s 가격 버튼'],
 motion:['선 그리기 0.6s easeOutCubic 후 텍스트 페이드','본체 이동 easeInOutCubic 0.9s','링 확장: 반지름 210→670, 투명도 .55→0','민트 shadowBlur 30~70으로 네온 느낌']},
{id:'game',file:'videos/game.mp4',title:'NEON RUNNER 게임 트레일러',cat:'홍보',sub:'게임',music:'120BPM · 신스웨이브 · F#단조',tone:'다크',tags:['게임','다크','네온','패럴랙스'],
 summary:'레트로 네온 도시를 달리는 러너 게임 티저. 점프 타이밍에 장애물·코인·콤보 팝업이 맞물리고 매 비트마다 화면이 흔들린다.',
 use:'게임 트레일러·스토어 소개, 이벤트 티저, 레트로/사이버펑크 무드',
 palette:['#0d0626 배경','#3a0f63 하늘 중간','#ff3d9a 핑크(네온)','#27e6ff 시안(플레이어)','#ffe34d 노랑(코인·태양)'],
 timeline:['0–1.4s 타이틀 "NEON RUNNER"(RGB 분리) → 페이드아웃','1.6 / 2.7 / 3.9 / 5.0 / 6.0s 점프(0.7s, 높이 230px, 90° 회전) — 장애물 통과 시 COMBO x1~x5 팝업','코인이 아치로 배치, 플레이어 x(480) 지나면 수집(COINS 증가)','매 0.5s 비트마다 카메라 흔들림(감쇠 3차)','SCORE는 초당 1530씩 증가, HUD(점수·코인·라이프·LV)','6.8s 엔딩 타이틀 + PLAY NOW 버튼 펄스'],
 motion:['3겹 패럴랙스 건물(속도 60/150), 그리드 바닥 원근','점프: 포물선 4u(1−u), 잔상 3개','엔딩 오버레이 .82 알파로 딤 처리','shadowBlur 20~40로 네온 발광']},
{id:'ad',file:'videos/ad.mp4',title:'FIZZ 레몬 소다 광고',cat:'홍보',sub:'광고',music:'120BPM · 통통 튀는 팝 · G장조',tone:'밝은',tags:['광고','밝은','키네틱','타이포'],
 summary:'컬러 와이프 컷으로 전환하는 키네틱 타이포 광고. "한 모금에 / 터지는 / 상큼!" 후 제품·프로모션·로고 락업으로 마무리.',
 use:'식음료·소비재 숏폼 광고, 프로모션(1+1 등), SNS 릴스',
 palette:['#ffe94d 노랑','#ff4f81 핑크','#1fb36b 초록','#111111 잉크','#fff6c2 연노랑'],
 timeline:['0–1.2s 노랑: "한 모금에" 슬램 + 기포','1.2s 핑크 와이프: "터지는" + 원형 파편 폭발','2.4s 초록: "상큼!" + 레몬 슬라이스 4개 회전','3.6s 연노랑: 캔이 올라오며 "레몬 소다"/"0 칼로리" 리빌','5.2s 검정: "1+1" 스탬프 슬램(회전 −8°) + "지금 편의점에서"','6.4s 노랑: FIZZ 로고 락업 + 입점 배지'],
 motion:['컷 전환: 좌→우 와이프 0.35s easeInOutCubic (컷 간격 1.2s ≈ 비트)','텍스트 슬램: easeOutBack 0.45s','기포: 의사난수 시드로 위로 상승 루프','큰 글자 크기 260~520px, 굵기 900']},
{id:'brand',file:'videos/brand.mp4',title:'moa coffee 브랜드 아이덴티티',cat:'홍보',sub:'브랜드',music:'120BPM · 따뜻한 어쿠스틱 · D장조',tone:'밝은',tags:['브랜드','밝은','로고','팔레트'],
 summary:'로고 마크 조립 → 컬러 팔레트 → 타이포 스페시멘 → 패턴 → 최종 락업 순서로 보여주는 브랜드 아이덴티티 영상.',
 use:'브랜드 소개, 리브랜딩 발표, 가이드라인 요약 영상',
 palette:['#f3ece0 배경','#3b2a20 에스프레소 브라운','#c8843a 카라멜','#d9694a 테라코타','#7a8f6a 세이지','#fff8ec 크림'],
 timeline:['0–2.8s 3개 원이 흩어진 곳에서 겹쳐 로고 마크 형성(multiply) → "moa" 리빌 → 서브 타이틀','2.8s 브라운 와이프: 팔레트 원 5개가 순차 팝 + 이름 리빌','4.6s 크림: 거대한 "Aa" + 한글 타이포 3줄','6.2s 테라코타: 로고 패턴 8×4가 대각 stagger로 팝','7.2s 브라운: 최종 락업(크림 마크 + moa)'],
 motion:['마크: 3원 120° 배치, globalCompositeOperation=multiply','와이프 0.4s easeInOutCubic','팝: easeOutBack 0.4~0.6s, stagger 0.05~0.18s','자간 넓은 소문자 서브타이틀']},
{id:'service',file:'videos/service.mp4',title:'LINKO 실시간 배달 추적',cat:'소개·설명',sub:'서비스',music:'120BPM · 테크 하우스 · E단조',tone:'다크',tags:['서비스','다크','지도','UI'],
 summary:'지도 위에 경로가 그려지고 배달원이 이동하며, 우측 카드에서 남은 시간·진행 단계·거리가 갱신되는 서비스 소개 영상.',
 use:'앱/서비스 핵심 기능 시연, 물류·배달·모빌리티 소개',
 palette:['#0f1722 배경','#142030 지도','#3ddc97 민트(경로)','#ff5a6e 목적지 핀','#182638 패널'],
 timeline:['0.1–0.9s 타이틀 LINKO · 실시간 배달 추적','0.6s 목적지 핀이 떨어지며 바운스, 0.8s 우측 패널 슬라이드 인','1.0–6.5s 경로가 그려지며 배달원 점이 이동(easeInOutCubic), 펄스 링','우측: 남은 시간 12→1분, 단계 체크(접수→조리→배달→도착), 거리 0→3.2km','6.9s "도착 완료 ✓" 배너 팝'],
 motion:['경로 진행도 p로 모든 수치 동기화(단일 시계)','민트 shadowBlur 24로 경로 발광','패널 슬라이드 0.7s easeOutCubic']},
{id:'app',file:'videos/app.mp4',title:'Pocket 가계부 앱 소개',cat:'소개·설명',sub:'앱',music:'120BPM · 밝은 팝 · A장조',tone:'밝은',tags:['앱','밝은','목업','UI'],
 summary:'폰 목업 안에서 금액 카운트업·도넛 차트·리스트·지출 추가 시트가 연속 시연되고 좌우 기능 라벨이 붙는 앱 소개 영상.',
 use:'앱 출시 소개, 스토어 프리뷰, 기능 하이라이트',
 palette:['#e9efff→#f7f1ff 배경 그라디언트','#4a6cff 메인','#ff8a4a / #2fc39a / #a06bff 카테고리','#16182a 잉크'],
 timeline:['0–0.9s 폰이 아래에서 올라옴','1.0–2.4s 지출 금액 카운트업(1,284,500원) + 도넛 차트 채움','2.2–3.2s 내역 4행이 오른쪽에서 stagger 슬라이드','2.6 / 3.6 / 4.6s 좌·우·좌 기능 라벨(자동 분류·월간 리포트·예산 알림)','5.55s + 버튼 탭 리플 → 5.8s 지출 추가 시트 상승, 6.2s 금액 타이핑, 7.0s 저장, 토스트','7.2–7.9s 폰이 오른쪽으로 이동, "Pocket 가계부" 타이틀 리빌'],
 motion:['카운트업 easeOutCubic','도넛: arc 각도 진행, 세그먼트 사이 0.03rad 간격','탭 리플: 반지름 38→128, 투명도 .5→0','폰 그림자 blur 70 / offsetY 30']},
{id:'news',file:'videos/news.mp4',title:'Pocket 3.0 업데이트 새소식',cat:'소개·설명',sub:'새소식',music:'120BPM · 긴박한 펄스 · C단조',tone:'다크',tags:['새소식','다크','방송','타이포'],
 summary:'뉴스 방송 스타일(태그·헤드라인·속보 하단 자막·티커)로 업데이트 소식을 전하는 영상. 버전 숫자가 1.0→3.0으로 올라간다.',
 use:'업데이트·릴리즈 노트, 공지, 이벤트·보도자료형 안내',
 palette:['#0a0f1f 배경','#ff3b4e 속보 레드','#2e6bff 포인트 블루','#8fb0ff 서브 텍스트','#ffffff 자막 바'],
 timeline:['0.2s "NEW UPDATE" 태그 슬라이드','0.5–1.6s 헤드라인 "Pocket 3.0" 리빌 + 버전 숫자 1.0→3.0 카운트(외곽선 거대 글자)','1.5s 하단 속보 자막 바가 왼쪽에서 진입','2.8 / 3.4 / 4.0s 기능 체크리스트 3줄 순차 슬라이드','5.2s 다운로드 100만 칩 카운트업','내내 하단 티커 스크롤 + LIVE 점 깜빡임, 배경 사선 스트라이프 이동'],
 motion:['티커: 160px/s 무한 스크롤(텍스트 3회 반복 이음)','카운터 easeOutCubic','LIVE 점 0.5s 간격 점멸','사선 스트라이프 투명도 .06']},
{id:'deck_open',file:'videos/deck_open.mp4',title:'오프닝 타이틀',cat:'발표',sub:'오프닝',tone:'다크',tags:['발표','다크'],music:'120BPM · 시네마틱 패드 · D단조',
 summary:'동심 링이 그려지며 발표 제목이 마스크 리빌되는 첫 장 영상. 날짜·발표자 칩과 하단 진행선으로 마무리.',
 use:'발표·보고·킥오프 첫 장, 행사 오프닝, 웨비나 시작 화면',
 palette:['#0b1020 배경','#6c8cff 블루','#ffd166 골드','#ffffff 제목'],
 timeline:['0.1–1.4s 우측 동심 링 5겹이 회전하며 그려짐 + 라디얼 글로우','0.2s 골드 라인, 0.4s 영문 타이틀(자간 넓게)','0.6 / 0.85s 제목 두 줄 마스크 리빌(흰색 → 블루)','2.2s 날짜·발표자 칩 팝','0–8s 하단 진행선이 천천히 채워짐'],
 motion:['링: 반지름 130→510, 각 링 회전 방향 교차','리빌 easeOutCubic 0.8s','칩 easeOutBack 0.6s']},
{id:'deck_agenda',file:'videos/deck_agenda.mp4',title:'아젠다(목차)',cat:'발표',sub:'아젠다',tone:'밝은',tags:['발표','밝은'],music:'120BPM · 밝은 코퍼레이트 · C장조',
 summary:'안건 4개가 차례로 들어오고, 3초부터 1초마다 활성 행이 파란 하이라이트로 바뀌는 목차 영상.',
 use:'발표 목차, 회의 안건 소개, 강의 커리큘럼',
 palette:['#f5f6fa 배경','#151a2d 잉크','#3d5afe 강조'],
 timeline:['0.1 / 0.3s 제목 "오늘의 안건" 리빌','0.8s부터 0.25s 간격으로 4행 우측에서 슬라이드 인','3.0 / 4.0 / 5.0 / 6.0s 행이 차례로 활성(파란 배경, 글자 흰색)'],
 motion:['행 슬라이드 200px → 0, easeOutCubic 0.6s','활성 전환 0.35s']},
{id:'deck_chapter',file:'videos/deck_chapter.mp4',title:'챕터 구분',cat:'발표',sub:'챕터',tone:'컬러',tags:['발표','컬러'],music:'120BPM · 시네마틱 · G단조',
 summary:'어두운 화면을 코랄 패널이 우→좌로 덮으며 챕터 번호와 제목이 나오는 섹션 구분 영상.',
 use:'발표 섹션 사이 전환, 챕터 타이틀, 강의 단원 구분',
 palette:['#1b1b2b 다크','#ff5d3a 코랄','#fff3e6 크림'],
 timeline:['0s 다크 배경 + 외곽선 "02"','0.5–1.3s 코랄 패널이 오른쪽에서 덮음(easeInOutCubic)','1.4s 제목 "시장 분석" 리빌, 1.9s 영문 서브','2.2s 밑줄 그어짐, 2.6s 하단 진행 점·"02 / 05"'],
 motion:['패널 와이프 0.8s','거대 숫자 640px 외곽선 → 반투명 채움']},
{id:'deck_kpi',file:'videos/deck_kpi.mp4',title:'KPI 숫자 강조',cat:'발표',sub:'성과 지표',tone:'다크',tags:['발표','다크','데이터'],music:'120BPM · 테크 하우스 · A단조',
 summary:'핵심 지표 4개 카드. 숫자가 카운트업되고 증감 칩과 스파크라인이 이어서 그려진다.',
 use:'성과 보고, 결산, 대시보드형 요약 장표',
 palette:['#0e1117 배경','#151b26 카드','#2de2c6 틸','#9aa7bd 라벨'],
 timeline:['0.1s 제목 리빌','0.9s부터 0.25s 간격으로 카드 4장 오버슈트 등장','1.2–2.8s 숫자 카운트업(128 / 12,480 / 68 / 72)','2.4–3.8s 스파크라인 그리기, 2.6s 증감 칩 팝'],
 motion:['카운트 easeOutCubic 1.6s','카드 easeOutBack 0.7s, stagger 0.25s']},
{id:'deck_chart',file:'videos/deck_chart.mp4',title:'성장 차트',cat:'발표',sub:'차트',tone:'밝은',tags:['발표','밝은','데이터'],music:'120BPM · 밝은 팝 · D장조',
 summary:'6분기 막대가 차례로 자라고 추세선이 그려진 뒤 마지막 막대에 "+42%" 말풍선이 붙는 성장 차트.',
 use:'매출·성과 추이, 성장 강조, 분기 보고',
 palette:['#fbfbfd 배경','#3d5afe 막대','#ff7a45 강조(마지막 막대·말풍선)','#171b2e 잉크'],
 timeline:['0.1s 제목, 0.6s 그리드','1.0s부터 0.2s 간격으로 막대 6개 성장 + 값 라벨','2.4–4.2s 검정 추세선이 막대 위를 따라 그려짐','5.0s "+42%" 말풍선 팝'],
 motion:['막대 easeOutBack 0.8s','말풍선 그림자 blur 30']},
{id:'deck_roadmap',file:'videos/deck_roadmap.mp4',title:'로드맵 타임라인',cat:'발표',sub:'로드맵',tone:'다크',tags:['발표','다크','데이터'],music:'120BPM · 테크 · G장조',
 summary:'가로 타임라인이 채워지며 5개 마일스톤 노드가 점등되고 카드가 위·아래 번갈아 붙는다.',
 use:'연간·분기 계획, 제품 로드맵, 프로젝트 일정',
 palette:['#140d2b 배경','#34e0a1 진행선','#a78bfa 분기 라벨','#ffffff 제목'],
 timeline:['0.1s 제목','1.0–6.0s 진행선이 좌→우로 채워짐(easeInOut)','1.0 / 2.25 / 3.5 / 4.75 / 6.0s 노드 점등 + 카드 등장(위·아래 교차)'],
 motion:['카드 등장 시 위/아래 60px 이동','진행선 shadowBlur 18 발광']},
{id:'deck_compare',file:'videos/deck_compare.mp4',title:'전후 비교',cat:'발표',sub:'비교',tone:'밝은',tags:['발표','밝은','데이터'],music:'120BPM · 통통 튀는 팝 · F장조',
 summary:'기존 72시간 vs 새 방식 4시간. 오른쪽 숫자가 내려가고 "-94%" 배지가 중앙에 팝.',
 use:'개선 효과 비교, Before/After, 도입 효과 강조',
 palette:['#f1f3f9 배경','#3d5afe AFTER 패널','#ff7a45 배지','#b9bfd1 BEFORE 숫자'],
 timeline:['0.5s 왼쪽 패널, 1.2s 오른쪽 패널 슬라이드 인','1.3 / 2.0s 각 3개 항목 순차 등장','3.0–5.2s 오른쪽 숫자 72→4 감소','5.4s "-94%" 배지 팝'],
 motion:['숫자 easeInOutCubic 2.2s','배지 easeOutBack 0.6s']},
{id:'deck_quote',file:'videos/deck_quote.mp4',title:'인용구',cat:'발표',sub:'인용',tone:'다크',tags:['발표','다크'],music:'120BPM · 앰비언트 · G단조',
 summary:'큰 따옴표 아래 문장이 줄별로 리빌되고 인물 정보가 뒤따르는 인용구 장표. 배경에 작은 입자가 떠오른다.',
 use:'핵심 메시지, 명언·후기 인용, 챕터 마무리',
 palette:['#17120f 배경','#f4e9d8 크림','#ff8a5b 코랄'],
 timeline:['0.1s 따옴표','0.8 / 1.3s 문장 두 줄 리빌(크림 → 코랄)','2.6s 구분선','3.2–3.5s 인물·직함 페이드'],
 motion:['입자 26개 상승 루프(속도 20–60px/s)','리빌 easeOutCubic 0.8s']},
{id:'deck_team',file:'videos/deck_team.mp4',title:'팀 소개',cat:'발표',sub:'팀',tone:'밝은',tags:['발표','밝은'],music:'120BPM · 따뜻한 어쿠스틱 · C장조',
 summary:'팀원 4명 프로필 카드가 오버슈트로 등장하고 3.2초부터 1초씩 돌아가며 강조된다.',
 use:'팀·강사·연사 소개, 프로젝트 구성원, 회사 소개',
 palette:['#f6f2ec 배경','#1d2033 잉크','#ff7a45 / #3d5afe / #12b886 / #a855f7 팀원 컬러'],
 timeline:['0.1s 제목','0.9s부터 0.25s 간격으로 카드 4장 등장','3.2–7.2s 1초씩 카드가 위로 18px 올라가며 컬러 테두리 강조'],
 motion:['카드 easeOutBack 0.7s','아바타 이니셜 원형, 역할 칩 배경은 팀원 컬러 13%']},
{id:'deck_thanks',file:'videos/deck_thanks.mp4',title:'감사 / Q&A',cat:'발표',sub:'엔딩',tone:'다크',tags:['발표','다크'],music:'120BPM · 밝은 팝 · G장조',
 summary:'컨페티가 터지며 "감사합니다"가 리빌되고 Q&A 말풍선과 연락처가 나오는 마지막 장 영상.',
 use:'발표 마무리, 감사 인사, 질의응답 안내',
 palette:['#1b1040→#0e2a5c 배경 그라디언트','#ffd166 말풍선','#ffffff 제목','#9fb4ff 서브'],
 timeline:['0.2s 컨페티 110개가 아래에서 터져 올라가 중력으로 떨어짐','0.5s "감사합니다" 리빌, 1.4s THANK YOU','2.2s Q&A 말풍선 팝(살짝 흔들림)','3.2s 연락처(예시 주소)'],
 motion:['컨페티: 초기 속도 700–1700, 중력 1300, 회전 랜덤','말풍선 easeOutBack 0.7s']},
{id:'logo_reveal',file:'videos/logo_reveal.mp4',title:'HEXA labs 로고 리빌',cat:'홍보',sub:'로고',tone:'다크',tags:['로고','다크','조립','글로우'],music:'120BPM · 시네마틱 패드 · E단조',
 summary:'흩어진 삼각형 6조각이 날아와 육각형 로고로 조립되고, 버스트·라인 드로잉·빛 스윕을 거쳐 워드마크가 한 글자씩 올라오는 로고 인트로.',
 use:'유튜브·영상 인트로, 브랜드 오프닝, 행사 타이틀, 동아리·팀 로고 소개',
 palette:['#07080d 배경','#7cf5ff 시안(강조·글로우)','#9b7bff 보라(그라디언트 끝)','#ffffff 워드마크'],
 timeline:['0.2–1.9s 삼각형 6조각이 화면 밖 무작위 위치에서 회전하며 날아와 육각형으로 조립(0.12s 간격)','1.35s 조립 순간 링 + 입자 28개 버스트','1.9–2.7s 안쪽 육각형 라인 드로잉, 2.4s "H" 팝','2.8s~ 워드마크 9글자가 0.07s 간격으로 마스크 아래에서 상승','3.9s 밑줄 확장, 4.2s 태그라인 리빌','5.2–6.1s 로고 위로 사선 빛 스윕','6.6–8s 전체가 4% 천천히 확대(홀드)'],
 motion:['조각 비행 easeOutCubic 1.1s, 회전 최대 ±3.5rad','버스트: 반지름 +420, 투명도 1→0, 0.7s','라인 드로잉 setLineDash로 길이 0→100%','워드마크 stagger 0.07s, 굵기 대비(900 / 300)']},
{id:'kinetic_type',file:'videos/kinetic_type.mp4',title:'숏폼 훅 키네틱 타이포',cat:'홍보',sub:'타이포',tone:'컬러',tags:['타이포','컬러','비트 컷','숏폼'],music:'120BPM · 통통 튀는 팝 · A장조',
 summary:'0.5초 박자마다 단어 하나가 배경색과 함께 바뀌며 꽂히는 키네틱 타이포. 원형 마스크로 넘어가 "상식 3가지" 제목과 칩 3개로 마무리.',
 use:'숏폼·릴스 첫 3초 훅, 광고 카피 강조, 수업 시작 주의 집중, 이벤트 예고',
 palette:['#ffe14d 노랑','#111111 검정','#ff5a5f 코랄','#3d5afe 블루','#ffffff 글자'],
 timeline:['0.2–3.7s 단어 7개(이거·모르면·손해!·진짜로.·딱·3가지만·기억하세요)가 0.5초 박자마다 교체 — 배경·글자색 반전','각 단어: 2.4배→1배 슬램 + 0.12s 화면 흔들림 + 퍼지는 링','3.7–4.15s 원형 마스크가 중앙에서 펼쳐지며 검정 장면으로 전환','3.9 / 4.15s "반드시 알아야 할" / "상식 3가지" 리빌, 4.6s 코랄 하이라이트 바가 뒤에서 채워짐','5.4s~ 칩 3개(돈·건강·안전) 0.25s 간격 팝','6.8s~ "끝까지 보세요 ↓" 깜빡임'],
 motion:['슬램 easeOutBack 0.35s, 기울기 ±0.06rad 교차','배경 사선 스트라이프 240px/s 흐름(투명도 .08)','원형 마스크 easeInOutCubic 0.45s','하이라이트 바 easeInOutCubic 0.5s']},
{id:'info_timeline',file:'videos/info_timeline.mp4',title:'정보 혁명 타임라인',cat:'소개·설명',sub:'인포그래픽',tone:'밝은',tags:['인포그래픽','밝은','타임라인','역사'],music:'120BPM · 밝은 코퍼레이트 · F장조',
 summary:'종이 질감 위 가로 타임라인을 카메라가 한 칸씩 이동하며 1450년 인쇄기부터 2022년 생성형 AI까지 6개 사건을 짚는다. 오른쪽 위 연도가 함께 올라간다.',
 use:'역사·발전 과정 설명, 상식 콘텐츠, 회사 연혁, 수업 단원 도입',
 palette:['#f4efe4 배경(종이)','#22201b 글자','#e8553d 강조(주황빨강)','#ffffff 활성 카드'],
 timeline:['0.1 / 0.35s 제목·부제 리빌, 0.5s 큰 연도 숫자 페이드인','0.6–1.5s 축 선이 그려지고 노드 카드들이 오버슈트로 등장','1.3–6.2s 카메라가 1.05초마다 한 칸(560px)씩 이동 — 이동 0.7s, 멈춤 0.35s','이동하는 동안 연도 숫자가 다음 사건 연도까지 카운트','중앙에 온 노드만 확대(1.08배)·주황 테두리, 나머지는 흐리게','하단 진행바 1.3–6.9s 채움'],
 motion:['카메라 이동 easeInOutCubic 0.7s (구간별 정지)','카드 위·아래 교차 배치, 연결선 3px','활성 판정: 화면 중앙 ±150px','배경 종이 노이즈(점 300개, 투명도 .035)']},
{id:'ba_slider',file:'videos/ba_slider.mp4',title:'작업대 정리 비포·애프터',cat:'소개·설명',sub:'비포·애프터',tone:'밝은',tags:['비교','밝은','슬라이더','정리'],music:'120BPM · 밝은 팝 · D장조',
 summary:'한 화면을 세로 핸들로 나눠 왼쪽은 어질러진 작업대, 오른쪽은 타공판에 정리된 공구를 보여준다. 핸들이 좌우로 쓸고 지나간 뒤 "찾는 시간 300초→30초" 칩이 뜬다.',
 use:'개선 전후 비교, 정리정돈·5S 교육, 리모델링·보정 전후, 서비스 도입 효과',
 palette:['#d9d2c5 BEFORE 배경(바랜 베이지)','#eef3f8 AFTER 배경(타공판)','#1b2233 글자·핸들 버튼','#2f6bff AFTER 라벨','#ffd166 숫자 강조'],
 timeline:['0.1s 상단 제목 바, 0.4s BEFORE / AFTER 라벨','0.9–2.0s 핸들이 오른쪽 끝으로 → 어질러진 쪽이 거의 다 보임','2.4–3.9s 핸들이 왼쪽 끝으로 → 정리된 쪽이 다 보임','4.4–5.3s 핸들이 가운데로 복귀','5.6s 하단 칩 팝, 6.0–7.0s 숫자 300→30 감소'],
 motion:['핸들 이동 easeInOutCubic, 두 장면을 clip으로 겹쳐 그림','BEFORE는 채도 45%·무작위 회전, AFTER는 4×3 격자 + 라벨','칩 easeOutBack 0.6s','핸들: 흰 선 8px + 지름 104px 버튼, 그림자 blur 20']},
{id:'countdown',file:'videos/countdown.mp4',title:'TOP 5 랭킹 카운트다운',cat:'콘텐츠·교육',sub:'랭킹',tone:'다크',tags:['랭킹','다크','와이프','숫자'],music:'120BPM · 신스웨이브 · C단조',
 summary:'5위부터 1위까지 1.25초마다 색이 다른 장면이 가로 와이프로 넘어오며 큰 숫자가 꽂힌다. 1위에서는 금빛 방사선이 돌고 컨페티가 쏟아진다.',
 use:'TOP N 랭킹 숏폼, 상식·퀴즈 콘텐츠, 시상·발표, 학급 투표 결과',
 palette:['#0a0a0f 바탕','순위별 배경 #1f2a6b · #5b1f6b · #6b2a1f · #1f5b4a · #2a2208','순위별 강조 #7aa2ff · #e08cff · #ff9a7a · #5ef2c8 · #ffd166','#ffffff 글자'],
 timeline:['0–0.5s 상단 "TOP 5" 라벨 칩, 우측 진행 점 5개','0.3 / 1.55 / 2.8 / 4.05 / 5.3s 순위 장면 와이프 인(0.3s)','각 장면: 숫자 2.6배→1배 슬램 + 흔들림, 뒤에 외곽선 숫자 3겹이 천천히 흐름','+0.35s 정보 카드 오른쪽에서 슬라이드, +0.6s 설명 줄 리빌','5.3s~ 1위: 방사선 16줄 회전 + 컨페티 70개 낙하'],
 motion:['와이프 easeInOutCubic 0.3s (layers 도구)','숫자 easeOutCubic 0.35s, 흔들림 ±15px 0.15s','외곽선 숫자 투명도 .12, 40px/s 이동','컨페티: 낙하 260–560px/s, 좌우 흔들림 sin']},
{id:'lathe_process',file:'videos/lathe_process.mp4',title:'CNC 선반 외경 가공 과정',cat:'콘텐츠·교육',sub:'공정 설명',tone:'다크',tags:['교육','다크','공정','블루프린트'],music:'120BPM · 테크 · D단조',
 summary:'블루프린트 배경에서 Ø40 봉재를 척에 물리고, 주축 회전·공구 접근·외경 절삭(G01)·복귀까지 5단계를 보여준다. 오른쪽 단계 패널에 NC 코드가 타자기처럼 찍히고 마지막에 치수선이 그려진다.',
 use:'기계·공정 수업 자료, 장비 작동 원리 설명, 작업 순서 안내, 제조 공정 소개',
 palette:['#0e2a47 배경(블루프린트)','#4fd2ff 시안(진행·회전)','#ffb03b 주황(공구·NC 코드·칩)','#dfe8f1 소재(금속 그라디언트)','#ffffff 치수선'],
 timeline:['0.4–1.3s 봉재가 오른쪽에서 척으로 들어옴, 1.2–1.7s 조(jaw)가 물림','1.8–2.5s 주축 회전 시작, S0→1200rpm 카운트, 표면 줄무늬가 회전','2.6–3.2s 공구 급속 접근(G00), 3.3–3.65s X30까지 절입','3.7–6.0s Z-60까지 이송 절삭 — 공구 뒤로 지름이 Ø40→Ø30으로 바뀌고 칩이 튐','6.0–6.6s 공구 복귀, 6.4s~ 주축 감속','6.5–7.2s Ø40·Ø30·60 치수선 표시, 하단 진행바 0→100%'],
 motion:['단계 패널: 현재 단계 시안 테두리, 끝난 단계 ✓','NC 코드 타자기 0.6s + 커서 깜빡임','공구 경로 점선(12/10) 미리 표시','소재 회전: 6줄 하이라이트를 cos로 투영, 축척 1mm=6px']},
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
{title:'카드 오버슈트 등장',tags:['UI'],code:`<div class=r><i></i><i></i><i></i></div>
<style>.r{display:flex;gap:16px}.r i{width:70px;height:96px;border-radius:14px;background:var(--fg);box-shadow:0 10px 24px #0004;animation:p 2.4s cubic-bezier(.34,1.56,.64,1) infinite}
.r i:nth-child(2){background:var(--ac);animation-delay:.2s}.r i:nth-child(3){animation-delay:.4s}
@keyframes p{0%{transform:translateY(90px);opacity:0}30%,80%{transform:none;opacity:1}100%{opacity:0;transform:translateY(-20px)}}</style>`},
{title:'활성 카드 순환 강조',tags:['UI'],code:`<div class=r><i></i><i></i><i></i></div>
<style>.r{display:flex;gap:16px}.r i{width:80px;height:100px;border-radius:14px;background:var(--fg);opacity:.85;outline:3px solid transparent;animation:a 3s ease-in-out infinite}
.r i:nth-child(2){animation-delay:1s}.r i:nth-child(3){animation-delay:2s}
@keyframes a{0%,30%{transform:translateY(-14px);outline-color:var(--ac);opacity:1}36%,100%{transform:none;outline-color:transparent}}</style>`},
{title:'진행바 채움',tags:['UI'],code:`<div class=b><i></i></div>
<style>.b{width:340px;height:12px;border-radius:6px;background:color-mix(in srgb,var(--fg) 15%,transparent);overflow:hidden}
.b i{display:block;height:100%;background:var(--ac);border-radius:6px;animation:f 3.5s cubic-bezier(.6,0,.3,1) infinite}
@keyframes f{0%{width:0}70%,100%{width:100%}}</style>`},
{title:'경로 그리기 + 이동 점',tags:['UI','지도'],code:`<svg width=260 height=140 viewBox="0 0 260 140" fill=none stroke-linecap=round stroke-linejoin=round>
<path d="M20 120 H90 V70 H170 V30 H240" stroke="var(--fg)" opacity=.18 stroke-width=8 /><path class=p d="M20 120 H90 V70 H170 V30 H240" stroke="var(--ac)" stroke-width=8 pathLength=1 />
<circle r=9 fill="var(--bg)" stroke="var(--ac)" stroke-width=5 style="offset-path:path('M20 120 H90 V70 H170 V30 H240');animation:m 3s ease-in-out infinite" /></svg>
<style>.p{stroke-dasharray:1;animation:d 3s ease-in-out infinite}@keyframes d{0%{stroke-dashoffset:1}80%,100%{stroke-dashoffset:0}}@keyframes m{0%{offset-distance:0%}80%,100%{offset-distance:100%}}</style>`},
{title:'패럴랙스 도시 스크롤',tags:['배경'],code:`<div class=c><i></i><i></i><i></i></div>
<style>.c{position:fixed;inset:0;overflow:hidden}.c i{position:absolute;left:0;right:0;bottom:0;background-repeat:repeat-x}
.c i:nth-child(1){height:60%;background-image:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 25%,var(--bg)) 0 60px,transparent 60px 100px);animation:s 14s linear infinite;background-size:100px 100%}
.c i:nth-child(2){height:40%;background-image:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 55%,var(--bg)) 0 90px,transparent 90px 150px);animation:s 8s linear infinite;background-size:150px 100%}
.c i:nth-child(3){height:18%;background:var(--ac);animation:none}
@keyframes s{to{background-position-x:-300px}}</style>`},
{title:'포물선 점프 + 회전',tags:['캐릭터'],code:`<div class=j></div><div class=g></div>
<style>.j{position:absolute;bottom:34%;width:56px;height:56px;border-radius:10px;background:var(--ac);animation:j 1.4s infinite}
.g{position:absolute;bottom:34%;left:0;right:0;height:3px;background:var(--fg);opacity:.4;transform:translateY(3px)}
@keyframes j{0%{transform:translateY(0) rotate(0);animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{transform:translateY(-120px) rotate(45deg);animation-timing-function:cubic-bezier(.6,0,.8,.3)}90%,100%{transform:translateY(0) rotate(90deg)}}</style>`},
{title:'콤보 팝업 텍스트',tags:['텍스트','게임'],code:`<div class=cb>COMBO x3</div>
<style>.cb{font:900 58px system-ui;color:var(--ac);-webkit-text-stroke:3px var(--fg);paint-order:stroke fill;animation:u 1.6s ease-out infinite}
@keyframes u{0%{transform:translateY(40px) scale(.5);opacity:0}20%{transform:translateY(0) scale(1.15);opacity:1}35%{transform:scale(1)}80%{transform:translateY(-50px);opacity:1}100%{transform:translateY(-80px);opacity:0}}</style>`},
{title:'키네틱 슬램 타이포',tags:['텍스트'],code:`<h1 class=s>SLAM!</h1>
<style>.s{margin:0;font:900 110px system-ui;color:var(--fg);animation:s 1.8s cubic-bezier(.2,1.5,.4,1) infinite}
@keyframes s{0%{transform:scale(3) rotate(-12deg);opacity:0}25%{transform:scale(1) rotate(-4deg);opacity:1;color:var(--ac)}70%{transform:scale(1) rotate(-4deg);color:var(--ac)}100%{transform:scale(1) rotate(-4deg);opacity:0}}</style>`},
{title:'기포 상승',tags:['배경'],code:`<div class=bb></div>
<script>const b=document.querySelector('.bb');for(let i=0;i<16;i++){const d=document.createElement('i');const s=10+Math.random()*28;d.style.cssText='left:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+(3+Math.random()*4)+'s;animation-delay:-'+Math.random()*6+'s';b.append(d)}<\/script>
<style>.bb{position:fixed;inset:0;overflow:hidden}.bb i{position:absolute;bottom:-40px;border:3px solid var(--ac);border-radius:50%;animation:r linear infinite}
@keyframes r{to{transform:translateY(-110vh) translateX(20px)}}</style>`},
{title:'겹침 마크 조립',tags:['로고'],code:`<div class=m><i></i><i></i><i></i></div>
<style>.m{position:relative;width:200px;height:200px}.m i{position:absolute;left:50px;top:50px;width:100px;height:100px;border-radius:50%;mix-blend-mode:multiply;animation:a 3s cubic-bezier(.2,.8,.2,1) infinite}
.m i:nth-child(1){background:#c8843a;--x:0px;--y:-34px;--sx:-160px;--sy:-120px}.m i:nth-child(2){background:#d9694a;--x:34px;--y:26px;--sx:170px;--sy:60px}.m i:nth-child(3){background:#7a8f6a;--x:-34px;--y:26px;--sx:-120px;--sy:130px}
@keyframes a{0%{transform:translate(var(--sx),var(--sy)) scale(.4);opacity:0}45%,85%{transform:translate(var(--x),var(--y));opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.4);opacity:0}}</style>`},
{title:'팔레트 스와치 팝',tags:['로고'],code:`<div class=p><i></i><i></i><i></i><i></i><i></i></div>
<style>.p{display:flex;gap:14px}.p i{width:54px;height:54px;border-radius:50%;animation:p 2.6s cubic-bezier(.34,1.56,.64,1) infinite}
.p i:nth-child(1){background:#c8843a}.p i:nth-child(2){background:#d9694a;animation-delay:.12s}.p i:nth-child(3){background:#7a8f6a;animation-delay:.24s}.p i:nth-child(4){background:var(--fg);animation-delay:.36s}.p i:nth-child(5){background:var(--ac);animation-delay:.48s}
@keyframes p{0%{transform:scale(0)}25%,80%{transform:scale(1)}100%{transform:scale(0)}}</style>`},
{title:'탭 리플',tags:['UI'],code:`<div class=t><b>+</b><i></i></div>
<style>.t{position:relative;width:76px;height:76px}.t b{position:absolute;inset:0;border-radius:50%;background:var(--ac);color:#fff;font:700 44px/76px system-ui;text-align:center;animation:p 1.8s infinite}
.t i{position:absolute;inset:0;border-radius:50%;border:5px solid var(--ac);animation:r 1.8s ease-out infinite}
@keyframes p{0%,20%{transform:scale(1)}28%{transform:scale(.88)}40%,100%{transform:scale(1)}}@keyframes r{0%,25%{transform:scale(1);opacity:0}30%{opacity:.6}100%{transform:scale(3);opacity:0}}</style>`},
{title:'하단 시트 슬라이드업',tags:['UI'],code:`<div class=ph><div class=sh><b>지출 추가</b><u>12,000원</u><s>저장</s></div></div>
<style>.ph{position:relative;width:150px;height:260px;border-radius:26px;border:6px solid var(--fg);overflow:hidden;background:var(--bg)}
.sh{position:absolute;left:0;right:0;bottom:0;height:62%;border-radius:20px 20px 0 0;background:var(--ac);color:#fff;padding:14px;display:grid;gap:8px;font:700 14px system-ui;animation:u 3s cubic-bezier(.2,.8,.2,1) infinite}
.sh u{text-decoration:none;font-size:24px}.sh s{text-decoration:none;background:#fff;color:var(--ac);border-radius:99px;padding:6px;text-align:center}
@keyframes u{0%{transform:translateY(100%)}30%,80%{transform:none}100%{transform:translateY(100%)}}</style>`},
{title:'뉴스 티커 스크롤',tags:['텍스트'],code:`<div class=tk><b>LIVE</b><div><p>● 새 버전 3.0 출시 ● 자동 분류 정확도 2배 ● 다크 모드 지원 ● 가족 공유 가계부 ● 새 버전 3.0 출시 ● 자동 분류 정확도 2배 ● 다크 모드 지원 ● 가족 공유 가계부 </p></div></div>
<style>.tk{position:fixed;left:0;right:0;bottom:30%;display:flex;align-items:center;background:var(--fg);color:var(--bg);height:54px;font:700 22px system-ui}
.tk b{background:#ff3b4e;color:#fff;padding:0 18px;height:100%;display:grid;place-items:center;animation:k 1s steps(1) infinite;z-index:1}.tk div{overflow:hidden;flex:1}
.tk p{margin:0;white-space:nowrap;display:inline-block;animation:s 12s linear infinite}@keyframes s{to{transform:translateX(-50%)}}@keyframes k{50%{background:#a82332}}</style>`},
{title:'속보 하단 자막 바',tags:['텍스트'],code:`<div class=lt><b>속보</b><span>가계부 앱 3.0 대규모 개편… 자동 분류·가족 공유 추가</span></div>
<style>.lt{position:fixed;left:0;right:0;bottom:28%;display:flex;height:64px;font:800 24px/64px system-ui;animation:s 3.2s cubic-bezier(.2,.8,.2,1) infinite}
.lt b{background:#ff3b4e;color:#fff;padding:0 28px}.lt span{flex:1;background:#fff;color:#111;padding:0 20px}
@keyframes s{0%{transform:translateX(-100%)}25%,80%{transform:none}100%{transform:translateX(-100%)}}</style>`},
{title:'사선 스트라이프 배경',tags:['배경'],code:`<div class=st></div>
<style>.st{position:fixed;inset:0;background:repeating-linear-gradient(120deg,transparent 0 60px,color-mix(in srgb,var(--fg) 10%,transparent) 60px 110px);background-size:220px 220px;animation:m 3s linear infinite}
@keyframes m{to{background-position:220px 0}}</style>`},
{title:'진행 라인 + 노드 점등',tags:['차트'],code:`<div class=tl><i class=ln></i><b></b><b></b><b></b><b></b></div>
<style>.tl{position:relative;width:320px;height:40px;display:flex;justify-content:space-between;align-items:center}
.ln{position:absolute;left:0;right:0;top:18px;height:6px;border-radius:3px;background:linear-gradient(var(--ac),var(--ac)) 0/0 100% no-repeat,color-mix(in srgb,var(--fg) 15%,transparent);animation:g 4s ease-in-out infinite}
.tl b{position:relative;width:26px;height:26px;border-radius:50%;background:var(--bg);border:4px solid color-mix(in srgb,var(--fg) 25%,transparent);animation:n 4s infinite}
.tl b:nth-of-type(2){animation-delay:1.1s}.tl b:nth-of-type(3){animation-delay:2.2s}.tl b:nth-of-type(4){animation-delay:3.3s}.tl b:nth-of-type(1){animation-delay:0s}
@keyframes g{0%{background-size:0 100%}85%,100%{background-size:100% 100%}}@keyframes n{0%,5%{background:var(--bg);border-color:color-mix(in srgb,var(--fg) 25%,transparent)}10%,100%{background:var(--ac);border-color:var(--fg)}}</style>`},
{title:'컨페티 폭죽',tags:['배경'],code:`<div class=cf></div>
<script>const c=document.querySelector('.cf'),C=['#ffd166','#ff6b9d','#6c8cff','#2de2c6','#fff'];for(let i=0;i<60;i++){const d=document.createElement('i');d.style.cssText='--x:'+((Math.random()-.5)*340)+'px;--y:'+(-(120+Math.random()*160))+'px;--r:'+(Math.random()*720)+'deg;background:'+C[i%5]+';animation-delay:'+Math.random()*.15+'s';c.append(d)}<\/script>
<style>.cf{position:fixed;left:50%;bottom:20%}.cf i{position:absolute;width:10px;height:6px;animation:b 2.4s cubic-bezier(.1,.7,.3,1) infinite}
@keyframes b{0%{transform:translate(0,0) rotate(0);opacity:1}45%{transform:translate(var(--x),var(--y)) rotate(var(--r))}100%{transform:translate(calc(var(--x)*1.2),160px) rotate(calc(var(--r)*1.5));opacity:0}}</style>`},
{title:'스파크라인 + 증감 칩',tags:['차트'],code:`<svg width=240 height=110 viewBox="0 0 240 110" fill=none><polyline class=l points="0,90 40,72 80,80 120,50 160,58 200,24 240,30" stroke="var(--ac)" stroke-width=5 stroke-linejoin=round stroke-linecap=round pathLength=1 />
<g class=c><rect x=160 y=70 width=76 height=30 rx=15 fill="var(--ac)" opacity=.2 /><text x=198 y=91 text-anchor=middle font-size=17 font-weight=800 fill="var(--ac)" font-family=system-ui>▲ 24%</text></g></svg>
<style>.l{stroke-dasharray:1;animation:d 3s ease-in-out infinite}.c{transform-origin:198px 85px;animation:p 3s infinite}
@keyframes d{0%{stroke-dashoffset:1}60%,100%{stroke-dashoffset:0}}@keyframes p{0%,55%{transform:scale(0)}68%{transform:scale(1.15)}75%,100%{transform:scale(1)}}</style>`},
{title:'숫자 감소 + 배지 팝 (전후 비교)',tags:['차트','숫자'],code:`<div class=cp><span class=n></span><em>-94%</em></div>
<style>@property --v{syntax:'<integer>';initial-value:72;inherits:false}
.cp{position:relative;font:900 110px system-ui;color:var(--fg)}.n{counter-reset:v var(--v);animation:d 3.2s cubic-bezier(.6,0,.3,1) infinite}.n::before{content:counter(v)}.n::after{content:'시간';font-size:34px;color:var(--ac);margin-left:8px}
.cp em{position:absolute;right:-70px;top:-10px;font:900 24px system-ui;font-style:normal;background:var(--ac);color:#fff;border-radius:99px;padding:6px 14px;animation:p 3.2s infinite}
@keyframes d{0%,10%{--v:72}70%,100%{--v:4}}@keyframes p{0%,65%{transform:scale(0)}78%{transform:scale(1.2)}85%,100%{transform:scale(1)}}</style>`},
{title:'거대 외곽선 숫자',tags:['텍스트'],code:`<div class=bn>02</div>
<style>.bn{font:900 240px system-ui;color:transparent;-webkit-text-stroke:4px var(--ac);animation:f 3.2s ease-in-out infinite}
@keyframes f{0%{color:transparent;transform:translateX(60px);opacity:0}30%{opacity:1;transform:none}60%,85%{color:color-mix(in srgb,var(--ac) 35%,transparent)}100%{opacity:0}}</style>`},
{title:'인용부호 + 떠다니는 입자',tags:['배경','텍스트'],code:`<div class=q>“</div><div class=pt></div>
<script>const p=document.querySelector('.pt');for(let i=0;i<22;i++){const d=document.createElement('i');d.style.cssText='left:'+Math.random()*100+'%;width:'+(3+Math.random()*5)+'px;height:'+(3+Math.random()*5)+'px;animation-duration:'+(4+Math.random()*6)+'s;animation-delay:-'+Math.random()*8+'s';p.append(d)}<\/script>
<style>.q{position:fixed;left:40px;top:-20px;font:900 200px/1 Georgia,serif;color:var(--ac);opacity:.35;animation:s 3s ease-out infinite alternate}.pt{position:fixed;inset:0;overflow:hidden}.pt i{position:absolute;bottom:-10px;border-radius:50%;background:var(--ac);opacity:.5;animation:u linear infinite}
@keyframes u{to{transform:translateY(-110vh)}}@keyframes s{from{transform:scale(.6);opacity:0}}</style>`},
{title:'대시보드 KPI 카드',tags:['차트','데이터','대시보드','숫자'],code:`<svg class=kp viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif">
<rect x=60 y=26 width=280 height=172 rx=18 fill="var(--fg)" fill-opacity=.06 stroke="var(--fg)" stroke-opacity=.14 />
<text x=88 y=64 font-size=15 fill="var(--fg)" opacity=.7>이번 달 매출</text>
<text id=kv x=88 y=110 font-size=40 font-weight=800 fill="var(--fg)">0</text>
<text x=88 y=132 font-size=12 fill="var(--fg)" opacity=.55>단위 만원 · 지난달 대비</text>
<g class=ch><rect x=238 y=46 width=80 height=26 rx=13 fill="#0aac23" fill-opacity=.18 /><text x=278 y=64 text-anchor=middle font-size=14 font-weight=700 fill="color-mix(in oklab,#0aac23,var(--fg) 30%)">▲ 12.4%</text></g>
<polyline class=sp points="88,182 116,174 144,178 172,162 200,168 228,152 256,156 284,142 312,148" fill=none stroke="var(--ac)" stroke-width=2 stroke-linejoin=round stroke-linecap=round pathLength=1><title>최근 9개월 매출 추이</title></polyline>
<circle class=dt cx=312 cy=148 r=4 fill="var(--ac)" /></svg>
<script>const T=4800,el=document.getElementById('kv');function f(t){const k=Math.min((t%T)/T/.4,1),e=1-Math.pow(1-k,3);el.textContent=Math.round(4820*e).toLocaleString('ko-KR');requestAnimationFrame(f)}requestAnimationFrame(f)<\/script>
<style>.kp{width:min(78vw,139vh)}.sp{stroke-dasharray:1;animation:s 4.8s infinite}.ch{transform-origin:278px 59px;animation:c 4.8s infinite}.dt{transform-origin:312px 148px;animation:c 4.8s infinite}
@keyframes s{0%,10%{stroke-dashoffset:1}55%,100%{stroke-dashoffset:0}}@keyframes c{0%,40%{transform:scale(0)}50%{transform:scale(1.15)}56%,100%{transform:scale(1)}}</style>`},
{title:'스파크라인 지표 목록',tags:['차트','데이터','대시보드'],code:`<svg class=sl viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif"><g id=rw></g></svg>
<script>const R=[['방문자','12.8만',[30,34,31,38,36,42,40,47,52]],['전환율','3.2%',[40,38,41,36,37,33,35,31,30]],['평균 체류','4분 12초',[20,24,22,26,30,28,33,32,36]]],g=document.getElementById('rw');
R.forEach(([n,v,d],i)=>{const y=34+i*62,mx=Math.max(...d),mn=Math.min(...d),P=d.map((p,j)=>[130+j*19,y+34-(p-mn)/(mx-mn)*30]),L=P[P.length-1],dl='animation-delay:'+i*.3+'s';
g.insertAdjacentHTML('beforeend',(i?'<line x1=30 x2=370 y1='+(y-12)+' y2='+(y-12)+' stroke="var(--fg)" stroke-opacity=.12 />':'')+'<text x=30 y='+(y+24)+' font-size=15 fill="var(--fg)" opacity=.7>'+n+'</text><polyline class=l style="'+dl+'" points="'+P.join(' ')+'" fill=none stroke="var(--ac)" stroke-width=2 stroke-linejoin=round stroke-linecap=round pathLength=1><title>'+n+' 9주 추이 · 현재 '+v+'</title></polyline><circle class=d style="'+dl+';transform-origin:'+L[0]+'px '+L[1]+'px" cx='+L[0]+' cy='+L[1]+' r=4 fill="var(--ac)" /><text x=370 y='+(y+24)+' text-anchor=end font-size=17 font-weight=800 fill="var(--fg)">'+v+'</text>')})<\/script>
<style>.sl{width:min(78vw,139vh)}.l{stroke-dasharray:1;animation:s 4s infinite}.d{animation:c 4s infinite}
@keyframes s{0%{stroke-dashoffset:1}45%,100%{stroke-dashoffset:0}}@keyframes c{0%,42%{transform:scale(0)}52%{transform:scale(1.3)}58%,100%{transform:scale(1)}}</style>`},
{title:'도넛 차트 (구간·범례)',tags:['차트','데이터','대시보드'],code:`<svg class=dn viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif">
<g transform="rotate(-90 130 112)" fill=none stroke-width=24 id=sg></g>
<text x=130 y=114 text-anchor=middle font-size=28 font-weight=800 fill="var(--fg)">1,240</text>
<text x=130 y=136 text-anchor=middle font-size=12 fill="var(--fg)" opacity=.6>이번 주 유입</text><g id=lg></g></svg>
<script>const D=[['검색',45,'#338ced'],['SNS',30,'#e76624'],['직접 방문',25,'#00a888']];let s=0;
D.forEach(([n,p,c],i)=>{document.getElementById('sg').insertAdjacentHTML('beforeend','<circle cx=130 cy=112 r=70 pathLength=100 stroke="'+c+'" stroke-dashoffset='+(-s)+' style="--l:'+(p-1.2)+';animation-delay:'+i*.4+'s"><title>'+n+' '+p+'%</title></circle>');
document.getElementById('lg').insertAdjacentHTML('beforeend','<g class=r style="animation-delay:'+(i*.4+.3)+'s"><rect x=240 y='+(70+i*32)+' width=12 height=12 rx=3 fill="'+c+'" /><text x=260 y='+(81+i*32)+' font-size=14 fill="var(--fg)">'+n+'</text><text x=370 y='+(81+i*32)+' text-anchor=end font-size=14 font-weight=700 fill="var(--fg)">'+p+'%</text></g>');s+=p})<\/script>
<style>.dn{width:min(78vw,139vh)}#sg circle{stroke-dasharray:0 100;animation:a 4.5s cubic-bezier(.3,.7,.3,1) infinite}.r{opacity:0;animation:o 4.5s infinite}
@keyframes a{0%{stroke-dasharray:0 100}25%,85%{stroke-dasharray:var(--l) 100}100%{stroke-dasharray:0 100}}@keyframes o{0%{opacity:0;transform:translateX(10px)}15%,85%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'누적 막대 차트',tags:['차트','데이터','대시보드'],code:`<svg class=sb viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif"><g id=lg></g><g id=br></g>
<line x1=56 x2=360 y1=186 y2=186 stroke="var(--fg)" stroke-opacity=.35 /></svg>
<script>const S=[['검색','#338ced'],['SNS','#e76624'],['직접','#00a888']],D=[[30,20,15],[34,24,14],[38,26,18],[42,30,17],[48,34,20]],K=1.3;
S.forEach(([n,c],i)=>document.getElementById('lg').insertAdjacentHTML('beforeend','<rect x='+(70+i*80)+' y=18 width=12 height=12 rx=3 fill="'+c+'" /><text x='+(88+i*80)+' y=29 font-size=13 fill="var(--fg)">'+n+'</text>'));
D.forEach((r,i)=>{const x=78+i*56;let y=186,h='';r.forEach((v,j)=>{const hh=v*K;y-=hh;const t2=y+2,b2=y+hh,sh=j==2?'M'+x+' '+b2+'V'+(t2+4)+'Q'+x+' '+t2+' '+(x+4)+' '+t2+'H'+(x+32)+'Q'+(x+36)+' '+t2+' '+(x+36)+' '+(t2+4)+'V'+b2+'Z':'M'+x+' '+b2+'V'+t2+'H'+(x+36)+'V'+b2+'Z';h+='<path d="'+sh+'" fill="'+S[j][1]+'"><title>'+(i+1)+'월 '+S[j][0]+' '+v+'</title></path>'});
const t=r[0]+r[1]+r[2];document.getElementById('br').insertAdjacentHTML('beforeend','<g class=b style="animation-delay:'+i*.18+'s">'+h+'</g><text x='+(x+18)+' y=204 text-anchor=middle font-size=12 fill="var(--fg)" opacity=.65>'+(i+1)+'월</text>'+(i==4?'<text class=t x='+(x+18)+' y='+(y-6)+' text-anchor=middle font-size=14 font-weight=800 fill="var(--fg)">'+t+'</text>':''))})<\/script>
<style>.sb{width:min(78vw,139vh)}.b{transform-box:fill-box;transform-origin:bottom;animation:g 4.2s cubic-bezier(.2,.8,.2,1) infinite}.t{animation:o 4.2s infinite}
@keyframes g{0%{transform:scaleY(0)}28%,85%{transform:none}100%{transform:scaleY(0)}}@keyframes o{0%,30%{opacity:0}40%,85%{opacity:1}100%{opacity:0}}</style>`},
{title:'히트맵 (요일×시간)',tags:['차트','데이터','대시보드'],code:`<svg class=hm viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif"><g id=cl></g>
<defs><linearGradient id=gr><stop offset=0 stop-color="color-mix(in oklab,var(--ac) 12%,var(--bg))" /><stop offset=1 stop-color="var(--ac)" /></linearGradient></defs>
<text x=262 y=212 text-anchor=end font-size=11 fill="var(--fg)" opacity=.6>적음</text><rect x=268 y=203 width=60 height=10 rx=2 fill="url(#gr)" /><text x=334 y=212 font-size=11 fill="var(--fg)" opacity=.6>많음</text></svg>
<script>const W='월화수목금토일',g=document.getElementById('cl');let h='';
for(let r=0;r<7;r++){h+='<text x=52 y='+(29+r*22)+' text-anchor=end font-size=12 fill="var(--fg)" opacity=.65>'+W[r]+'</text>';
for(let c=0;c<12;c++){const v=Math.max(0,Math.min(1,.55+.35*Math.sin((c-2)*.55)*(r>4?.4:1)-(r>4?.3:0)+.12*Math.cos(r*1.7+c)));
h+='<rect x='+(60+c*26)+' y='+(16+r*22)+' width=24 height=20 rx=3 fill="color-mix(in oklab,var(--ac) '+Math.round(12+v*88)+'%,var(--bg))" style="animation-delay:'+(r+c)*.05+'s"><title>'+W[r]+'요일 '+(c+9)+'시 · '+Math.round(v*120)+'건</title></rect>'}}
[9,12,15,18].forEach(t=>h+='<text x='+(72+(t-9)*26)+' y=181 text-anchor=middle font-size=11 fill="var(--fg)" opacity=.6>'+t+'시</text>');g.innerHTML=h<\/script>
<style>.hm{width:min(78vw,139vh)}#cl rect{transform-box:fill-box;transform-origin:center;animation:p 4.5s infinite}
@keyframes p{0%{opacity:0;transform:scale(.4)}18%,85%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'워터폴 차트',tags:['차트','데이터','대시보드'],code:`<svg class=wf viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif"><g id=wb></g>
<line x1=36 x2=370 y1=186 y2=186 stroke="var(--fg)" stroke-opacity=.35 /></svg>
<script>const D=[['시작',120,1],['신규',40],['업셀',25],['이탈',-30],['할인',-10],['최종',145,1]],K=.72,Y=v=>186-v*K,UP='#0aac23',DN='#dc3c3d';let a=0,h='';
D.forEach(([n,v,t],i)=>{const x=46+i*54,lo=t?0:Math.min(a,a+v),hi=t?v:Math.max(a,a+v),c=t?'color-mix(in oklab,var(--fg) 45%,var(--bg))':(v>0?UP:DN),o=t||v>0?'bottom':'top',lb=t?v:(v>0?'▲ +'+v:'▼ '+v),d='animation-delay:'+i*.35+'s';
if(i)h+='<line x1='+(x-18)+' x2='+x+' y1='+Y(t?v:a)+' y2='+Y(t?v:a)+' stroke="var(--fg)" stroke-opacity=.4 stroke-dasharray="3 3" class=o style="'+d+'" />';
h+='<rect class=b x='+x+' y='+Y(hi)+' width=36 height='+(hi-lo)*K+' rx=3 fill="'+c+'" style="'+d+';transform-origin:'+o+'"><title>'+n+' '+lb+'</title></rect><text class=o x='+(x+18)+' y='+(Y(hi)-6)+' text-anchor=middle font-size=12 font-weight=700 fill="var(--fg)" style="'+d+'">'+lb+'</text><text x='+(x+18)+' y=203 text-anchor=middle font-size=12 fill="var(--fg)" opacity=.65>'+n+'</text>';a=t?v:a+v});
document.getElementById('wb').innerHTML=h<\/script>
<style>.wf{width:min(78vw,139vh)}.b{transform-box:fill-box;animation:g 4.8s cubic-bezier(.2,.8,.2,1) infinite}.o{animation:o 4.8s infinite}
@keyframes g{0%{transform:scaleY(0)}12%,85%{transform:none}100%{transform:scaleY(0)}}@keyframes o{0%,8%{opacity:0}16%,85%{opacity:1}100%{opacity:0}}</style>`},
{title:'퍼널 차트 (전환율)',tags:['차트','데이터','대시보드'],code:`<svg class=fn viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif"><g id=fb></g></svg>
<script>const D=[['방문',10000],['장바구니',4200],['결제 시작',2100],['구매 완료',1260]],C=275,W=210;let h='';
D.forEach(([n,v],i)=>{const y=18+i*50,w=Math.max(W*v/D[0][1],6),d='animation-delay:'+i*.3+'s';
h+='<text x=28 y='+(y+13)+' font-size=13 fill="var(--fg)" opacity=.7>'+n+'</text><text x=28 y='+(y+30)+' font-size=15 font-weight=800 fill="var(--fg)">'+v.toLocaleString('ko-KR')+'</text><rect class=b x='+(C-w/2)+' y='+(y+2)+' width='+w+' height=30 rx=4 fill="var(--ac)" style="'+d+'"><title>'+n+' '+v.toLocaleString('ko-KR')+'명</title></rect>';
if(i)h+='<text class=o x='+C+' y='+(y-5)+' text-anchor=middle font-size=11 fill="var(--fg)" opacity=.75 style="'+d+'">↓ '+Math.round(v/D[i-1][1]*100)+'% 전환</text>'});
document.getElementById('fb').innerHTML=h<\/script>
<style>.fn{width:min(78vw,139vh)}.b{transform-box:fill-box;transform-origin:center;animation:g 4.2s cubic-bezier(.2,.8,.2,1) infinite}.o{animation:o 4.2s infinite}
@keyframes g{0%{transform:scaleX(0)}20%,85%{transform:none}100%{transform:scaleX(0)}}@keyframes o{0%,15%{opacity:0}28%,85%{opacity:.75}100%{opacity:0}}</style>`},
{title:'게이지 차트',tags:['차트','데이터','대시보드','숫자'],code:`<svg class=gg viewBox="0 0 400 225" font-family="system-ui,'Malgun Gothic',sans-serif">
<path d="M90 180 A110 110 0 0 1 310 180" fill=none stroke="var(--fg)" stroke-opacity=.12 stroke-width=22 stroke-linecap=round />
<path class=ar d="M90 180 A110 110 0 0 1 310 180" fill=none stroke="var(--ac)" stroke-width=22 stroke-linecap=round pathLength=100><title>고객 만족도 72 / 100</title></path>
<line class=nd x1=200 y1=180 x2=154 y2=180 stroke="var(--fg)" stroke-width=4 stroke-linecap=round /><circle cx=200 cy=180 r=8 fill="var(--fg)" />
<line x1=273 y1=80 x2=255 y2=104 stroke="var(--fg)" stroke-width=3 stroke-linecap=round opacity=.7><title>목표 70</title></line><text id=gv x=200 y=134 text-anchor=middle font-size=34 font-weight=800 fill="var(--fg)">0</text>
<text x=200 y=212 text-anchor=middle font-size=13 fill="var(--fg)" opacity=.65>고객 만족도 (목표 70)</text>
<text x=90 y=212 text-anchor=middle font-size=12 fill="var(--fg)" opacity=.5>0</text><text x=310 y=212 text-anchor=middle font-size=12 fill="var(--fg)" opacity=.5>100</text></svg>
<script>const T=4400,el=document.getElementById('gv');function f(t){const p=(t%T)/T,k=p<.85?Math.min(p/.3,1):1-(p-.85)/.15,e=1-Math.pow(1-k,3);el.textContent=Math.round(72*e);requestAnimationFrame(f)}requestAnimationFrame(f)<\/script>
<style>.gg{width:min(78vw,139vh)}.ar{stroke-dasharray:0 100;animation:a 4.4s infinite}.nd{transform-origin:200px 180px;animation:n 4.4s infinite}
@keyframes a{0%{stroke-dasharray:0 100;animation-timing-function:cubic-bezier(.2,.8,.2,1)}30%,85%{stroke-dasharray:72 100}100%{stroke-dasharray:0 100}}
@keyframes n{0%{transform:rotate(0);animation-timing-function:cubic-bezier(.3,1.5,.5,1)}30%,85%{transform:rotate(129.6deg)}100%{transform:rotate(0)}}</style>`},
{title:'오버레이 드로어',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><div class=s></div><nav class=m><b>홈</b><b>프로젝트</b><b>팀</b><b>설정</b></nav></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}
.s{position:absolute;inset:0;background:#000;animation:s 4s infinite}.m{box-shadow:0 0 6vmin rgba(0,0,0,.4);animation:o 4s cubic-bezier(.3,.9,.3,1) infinite}
@keyframes o{0%,10%,90%,100%{transform:translateX(-105%)}30%,70%{transform:none}}@keyframes s{0%,10%,90%,100%{opacity:0}30%,70%{opacity:.5}}</style>`},
{title:'푸시 드로어',tags:['메뉴'],code:`<div class=w><div class=t><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><nav class=m><b>홈</b><b>프로젝트</b><b>팀</b><b>설정</b></nav></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}
.t{position:absolute;inset:0;animation:p 4s cubic-bezier(.3,.9,.3,1) infinite}.m{left:-38%}
@keyframes p{0%,10%,90%,100%{transform:none}30%,70%{transform:translateX(38%)}}</style>`},
{title:'리빌 메뉴',tags:['메뉴'],code:`<div class=w><nav class=m><b>홈</b><b>프로젝트</b><b>팀</b><b>설정</b></nav><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}
.m{width:100%}.m b{width:30%;animation:f 4s infinite}.m b:nth-child(2){animation-delay:.08s}.m b:nth-child(3){animation-delay:.16s}.m b:nth-child(4){animation-delay:.24s}
.c{box-shadow:0 2vmin 8vmin rgba(0,0,0,.45);transform-origin:left center;animation:r 4s cubic-bezier(.3,.9,.3,1) infinite}
@keyframes r{0%,10%,90%,100%{transform:none;border-radius:0}30%,70%{transform:translateX(45%) scale(.8);border-radius:3vmin}}
@keyframes f{0%,15%,85%,100%{opacity:0;transform:translateX(-4vmin)}32%,70%{opacity:1;transform:none}}</style>`},
{title:'아이콘 레일',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><nav class=r><span class=k></span><b>⌂</b><b>◎</b><b>▤</b><b>⚙</b></nav></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}.r{position:absolute;left:0;top:0;bottom:0;width:12vmin;background:var(--ac);color:#fff;padding-top:4vmin;display:grid;align-content:start;gap:3vmin}.r b{display:flex;align-items:center;gap:2vmin;height:7vmin;padding-left:3.2vmin;white-space:nowrap;overflow:hidden;position:relative;z-index:1}.k{position:absolute;left:1.5vmin;right:1.5vmin;top:4vmin;height:7vmin;border-radius:1.6vmin;background:rgba(255,255,255,.25)}
.c{left:12vmin}.r b{padding-left:0;justify-content:center}.k{animation:k 6s cubic-bezier(.5,0,.2,1) infinite}
@keyframes k{0%,20%{transform:none}25%,45%{transform:translateY(10vmin)}50%,70%{transform:translateY(20vmin)}75%,95%{transform:translateY(30vmin)}100%{transform:none}}</style>`},
{title:'확장 레일',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><nav class=r><span class=k></span><b>⌂<span>홈</span></b><b>◎<span>탐색</span></b><b>▤<span>문서</span></b><b>⚙<span>설정</span></b></nav></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}.r{position:absolute;left:0;top:0;bottom:0;width:12vmin;background:var(--ac);color:#fff;padding-top:4vmin;display:grid;align-content:start;gap:3vmin}.r b{display:flex;align-items:center;gap:2vmin;height:7vmin;padding-left:3.2vmin;white-space:nowrap;overflow:hidden;position:relative;z-index:1}.k{position:absolute;left:1.5vmin;right:1.5vmin;top:4vmin;height:7vmin;border-radius:1.6vmin;background:rgba(255,255,255,.25)}
.r{animation:e 4s cubic-bezier(.3,.9,.3,1) infinite}.r b span{animation:l 4s infinite}.c{animation:c 4s cubic-bezier(.3,.9,.3,1) infinite}
@keyframes e{0%,10%,90%,100%{width:12vmin}30%,70%{width:36vmin}}@keyframes c{0%,10%,90%,100%{left:12vmin}30%,70%{left:36vmin}}
@keyframes l{0%,18%,82%,100%{opacity:0}32%,68%{opacity:1}}</style>`},
{title:'아코디언 사이드바',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><nav class=m><b>홈</b><b class=h>프로젝트<u>›</u></b><div class=sub><b>디자인</b><b>개발</b><b>배포</b></div><b class=h>팀<u>›</u></b><div class=sub><b>멤버</b><b>권한</b></div><b>설정</b></nav></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}
.c{left:38%}.m{gap:.6vmin}.h{display:flex;justify-content:space-between}.h u{text-decoration:none;animation:v 6s infinite}
.sub{overflow:hidden;display:grid;padding-left:3vmin;font-weight:500;opacity:.85;animation:a 6s cubic-bezier(.3,.9,.3,1) infinite}.sub b{padding:1vmin 2vmin;background:none!important}
.h:nth-of-type(4) u,.sub:nth-of-type(2){animation-delay:3s}.sub:nth-of-type(2){max-height:0}
@keyframes a{0%,5%,50%,100%{max-height:0}20%,40%{max-height:20vmin}}@keyframes v{0%,5%,50%,100%{transform:none}20%,40%{transform:rotate(90deg)}}</style>`},
{title:'2단 사이드바',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><nav class=r><span class=k></span><b>⌂</b><b>◎</b><b>▤</b><b>⚙</b></nav><div class=p><div class=pg><section><h4>프로젝트</h4><i></i><i></i><i></i></section><section><h4>메시지</h4><i></i><i></i></section><section><h4>문서</h4><i></i><i></i><i></i><i></i></section><section><h4>설정</h4><i></i><i></i></section></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}.r{position:absolute;left:0;top:0;bottom:0;width:12vmin;background:var(--ac);color:#fff;padding-top:4vmin;display:grid;align-content:start;gap:3vmin}.r b{display:flex;align-items:center;gap:2vmin;height:7vmin;padding-left:3.2vmin;white-space:nowrap;overflow:hidden;position:relative;z-index:1}.k{position:absolute;left:1.5vmin;right:1.5vmin;top:4vmin;height:7vmin;border-radius:1.6vmin;background:rgba(255,255,255,.25)}
.r{background:color-mix(in srgb,var(--ac) 70%,#000)}.r b{padding-left:0;justify-content:center}.c{left:42vmin}
.p{position:absolute;left:12vmin;top:0;bottom:0;width:30vmin;overflow:hidden;background:color-mix(in srgb,var(--ac) 18%,var(--bg))}
.pg{height:400%;animation:g 8s cubic-bezier(.5,0,.2,1) infinite}.pg section{height:25%;padding:4vmin 3vmin;box-sizing:border-box;display:grid;gap:2vmin;align-content:start}
.pg h4{margin:0 0 1vmin}.pg i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.pg i:nth-child(odd){width:70%}
.k{animation:k 8s cubic-bezier(.5,0,.2,1) infinite}
@keyframes k{0%,20%{transform:none}25%,45%{transform:translateY(10vmin)}50%,70%{transform:translateY(20vmin)}75%,95%{transform:translateY(30vmin)}100%{transform:none}}
@keyframes g{0%,20%{transform:none}25%,45%{transform:translateY(-25%)}50%,70%{transform:translateY(-50%)}75%,95%{transform:translateY(-75%)}100%{transform:none}}</style>`},
{title:'플로팅 사이드바',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><nav class=m><b>홈</b><b>프로젝트</b><b>팀</b><b>설정</b></nav></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start;background:var(--bg)}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.m{position:absolute;top:0;bottom:0;left:0;width:38%;padding:5vmin 3vmin;display:grid;gap:1.4vmin;align-content:start;background:var(--ac);color:#fff}.m b{padding:1.4vmin 2vmin;border-radius:1.2vmin;white-space:nowrap}.m b:first-child{background:rgba(255,255,255,.22)}
.c{background:color-mix(in srgb,var(--fg) 5%,var(--bg))}
.m{top:3vmin;bottom:3vmin;left:3vmin;width:32%;border-radius:3vmin;box-shadow:0 3vmin 8vmin rgba(0,0,0,.4);animation:o 4s infinite}
@keyframes o{0%,10%{transform:translateX(-120%) scale(.9);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}35%,72%{transform:none;opacity:1;animation-timing-function:ease-in}90%,100%{transform:translateX(-120%) scale(.9);opacity:0}}</style>`},
{title:'페이드 업',tags:['스크롤'],code:`<div class=sv><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.k{animation:f linear both;animation-timeline:view();animation-range:entry 0% entry 100%}
@keyframes f{from{opacity:0;transform:translateY(8vmin)}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'패럴랙스',tags:['스크롤'],code:`<div class=sv><section><b class=l1></b><b class=l2></b><h2>PARALLAX</h2></section><section><b class=l1></b><b class=l2></b><h2>DEPTH</h2></section><section><b class=l1></b><b class=l2></b><h2>LAYERS</h2></section></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
section{position:relative;height:74vh;overflow:hidden;display:grid;place-items:center;border-bottom:1px solid color-mix(in srgb,var(--fg) 12%,transparent)}
section>*{animation:p linear both;animation-timeline:view()}h2{margin:0;font:900 9vmin system-ui;--d:-14vmin}
.l1{position:absolute;width:60vmin;height:60vmin;border-radius:50%;background:color-mix(in srgb,var(--ac) 25%,transparent);left:-10vmin;--d:16vmin}
.l2{position:absolute;width:26vmin;height:26vmin;border-radius:4vmin;background:var(--ac);right:12vmin;top:10vmin;--d:-30vmin;rotate:20deg}
@keyframes p{from{transform:translateY(calc(var(--d) * -1))}to{transform:translateY(var(--d))}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1800)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'스티키 헤더',tags:['스크롤'],code:`<div class=sv><header>LOGO<span>메뉴 · 소개 · 문의</span></header><div class=hero>HERO</div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
header{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:0 5vmin;height:16vmin;font-size:5vmin;animation:h linear both;animation-timeline:scroll();animation-range:0 30vmin}
header span{font-size:2.6vmin;opacity:.7}.hero{height:34vmin;margin:0 4vmin;border-radius:2vmin;display:grid;place-items:center;font:900 9vmin system-ui;background:color-mix(in srgb,var(--ac) 25%,transparent)}
@keyframes h{to{height:9vmin;font-size:3.4vmin;background:var(--ac);color:#fff;box-shadow:0 1vmin 4vmin rgba(0,0,0,.35)}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'가로 스크롤',tags:['스크롤'],code:`<div class=sv><div class=gap>↓ 아래로 스크롤</div><section class=hs><div class=st><div class=tr><b>01</b><b>02</b><b>03</b><b>04</b><b>05</b></div></div></section><div class=gap>끝</div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.gap{height:40vh;display:grid;place-items:center;opacity:.6}.hs{height:300%;view-timeline-name:--h}
.st{position:sticky;top:0;height:74vh;overflow:hidden;display:flex;align-items:center}
.tr{display:flex;gap:4vmin;padding:0 5vmin;animation:x linear both;animation-timeline:--h;animation-range:contain 0% contain 100%}
.tr b{flex:none;width:44vmin;height:50vh;border-radius:3vmin;display:grid;place-items:center;font:900 10vmin system-ui;background:var(--ac);color:#fff}.tr b:nth-child(2n){background:color-mix(in srgb,var(--fg) 85%,transparent);color:var(--bg)}
@keyframes x{to{transform:translateX(calc(-100% + 84vw))}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/2200)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'스케일 인',tags:['스크롤'],code:`<div class=sv><div class=k><i></i><i></i><i></i></div><figure></figure><div class=k><i></i><i></i><i></i></div><figure></figure><div class=k><i></i><i></i><i></i></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
figure{margin:4vmin auto;width:76vw;height:56vh;border-radius:6vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 30%,var(--fg)));animation:s linear both;animation-timeline:view();animation-range:entry 0% cover 45%}
@keyframes s{from{transform:scale(.55);border-radius:20vmin;opacity:.3}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'텍스트 리빌',tags:['스크롤'],code:`<div class=sv><div class=gap></div><p class=tx>스크롤을 내리면 한 단어씩 또렷해집니다. 읽는 속도에 맞춰 문장이 살아나서 핵심 메시지에 시선이 머뭅니다. 긴 소개 문단이나 브랜드 선언에 잘 어울립니다.</p><div class=gap></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.gap{height:50vh}.tx{margin:0 6vmin;font:900 7vmin/1.35 system-ui,sans-serif}
.tx span{opacity:.12;animation:t linear both;animation-timeline:view();animation-range:cover 25% cover 45%}
@keyframes t{to{opacity:1;color:var(--fg)}}</style>
<script>const p=document.querySelector('.tx');p.innerHTML=p.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ')<\/script><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/2000)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'스태거',tags:['스크롤'],code:`<div class=sv><div class=g><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:3vmin;padding:4vmin}
.g b{height:24vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 10%,transparent);border-top:1.2vmin solid var(--ac);animation:s linear both;animation-timeline:view();animation-range:entry 0% entry 80%}
.g b:nth-child(3n+2){animation-range:entry 15% entry 95%}.g b:nth-child(3n){animation-range:entry 30% entry 100%}
@keyframes s{from{opacity:0;transform:translateY(10vmin) scale(.85)}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'진행 바',tags:['스크롤'],code:`<div class=sv><div class=bar></div><article><h2>읽기 진행률</h2><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></article></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.bar{position:sticky;top:0;z-index:2;height:1.6vmin;background:var(--ac);transform-origin:left;animation:b linear both;animation-timeline:scroll()}
article{padding-top:2vmin}h2{margin:4vmin 4vmin 0;font-size:6vmin}
@keyframes b{from{transform:scaleX(0)}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'무한 스크롤',tags:['스크롤'],code:`<div class=sv><div class=fd></div><div class=ld><i></i></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.fd .k{animation:f .5s ease-out both}.ld{display:grid;place-items:center;height:14vmin}
.ld i{width:6vmin;height:6vmin;border-radius:50%;border:.8vmin solid color-mix(in srgb,var(--fg) 20%,transparent);border-top-color:var(--ac);animation:r .7s linear infinite}
@keyframes f{from{opacity:0;transform:translateY(6vmin)}}@keyframes r{to{transform:rotate(1turn)}}</style>
<script>const s=document.querySelector('.sv'),f=document.querySelector('.fd');let busy=0;
const more=()=>{for(let i=0;i<4;i++)f.insertAdjacentHTML('beforeend','<div class=k><i></i><i></i><i></i></div>');busy=0};more();
setInterval(()=>{s.scrollTop+=3;if(!busy&&s.scrollTop+s.clientHeight>s.scrollHeight-10){busy=1;setTimeout(more,700)}
if(f.children.length>40){f.innerHTML='';s.scrollTop=0;more()}},16)<\/script>`},
{title:'히어로 섹션',tags:['레이아웃'],code:`<div class=w><nav><b>LOGO</b><span></span><span></span><span></span></nav><div class=h><div><h1>Build faster<br>with motion</h1><p>한 줄 소개 문장이 들어가는 자리</p><a>시작하기</a></div><div class=im></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
nav{display:flex;gap:3vmin;align-items:center;padding:3vmin 5vmin}nav b{margin-right:auto;color:var(--ac)}nav span{width:8vmin;height:1.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}
.h{display:grid;grid-template-columns:1.2fr 1fr;gap:4vmin;align-items:center;padding:2vmin 6vmin;height:calc(100% - 12vmin);box-sizing:border-box}
h1{margin:0;font:900 7.5vmin/1.05 system-ui}p{opacity:.6;margin:2vmin 0 3vmin}a{display:inline-block;padding:1.8vmin 4vmin;border-radius:99px;background:var(--ac);color:#fff}
.im{height:80%;border-radius:4vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}
h1,p,a,.im{animation:in 5s cubic-bezier(.2,.8,.2,1) infinite both}p{animation-delay:.15s}a{animation-delay:.3s}.im{animation-name:im;animation-delay:.1s}
@keyframes in{0%{opacity:0;transform:translateY(5vmin)}15%,85%{opacity:1;transform:none}100%{opacity:0}}
@keyframes im{0%{opacity:0;transform:scale(.8)}15%,85%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'반응형 레이아웃',tags:['레이아웃'],code:`<div class=w><header><b>LOGO</b><nav><span></span><span></span><span></span></nav><em>☰</em></header><div class=g><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{container-type:inline-size;animation:rw 7s ease-in-out infinite}
@keyframes rw{0%,15%{width:84vw}35%,50%{width:52vw}70%,85%{width:28vw}100%{width:84vw}}
header{display:flex;align-items:center;justify-content:space-between;padding:2.5vmin 3vmin}nav{display:flex;gap:2vmin}nav span{width:7vmin;height:1.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 20%,transparent)}em{display:none;font-style:normal}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(20vmin,1fr));gap:2vmin;padding:0 3vmin}.g i{height:14vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 10%,transparent);border-top:1vmin solid var(--ac)}
@container (max-width:45vmin){nav{display:none}em{display:block}}</style>`},
{title:'카드 레이아웃',tags:['레이아웃'],code:`<div class=w><div class=g><article><div class=im></div><i></i><i></i><b>보기</b></article><article><div class=im></div><i></i><i></i><b>보기</b></article><article><div class=im></div><i></i><i></i><b>보기</b></article><article><div class=im></div><i></i><i></i><b>보기</b></article></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:3vmin;padding:5vmin;height:100%;box-sizing:border-box;align-content:center}
article{border-radius:2vmin;overflow:hidden;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:1.6vmin;padding-bottom:2.5vmin;animation:c 6s ease infinite}
.im{height:20vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}article i{height:2.4vmin;margin:0 2.5vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}article i+i{width:60%}
article b{margin:0 2.5vmin;justify-self:start;padding:1vmin 2.4vmin;border-radius:99px;background:var(--ac);color:#fff;font-size:2.4vmin}
article:nth-child(2){animation-delay:1.5s}article:nth-child(3){animation-delay:3s}article:nth-child(4){animation-delay:4.5s}
@keyframes c{0%,8%{transform:none;box-shadow:none}14%,22%{transform:translateY(-2.5vmin);box-shadow:0 3vmin 6vmin rgba(0,0,0,.4)}28%,100%{transform:none}}</style>`},
{title:'벤토 그리드',tags:['레이아웃'],code:`<div class=w><div class=g><b>메인 기능</b><b>속도</b><b>보안</b><b>통계</b><b>AI 도우미</b><b>팀</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.g{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);grid-auto-flow:dense;gap:2vmin;padding:3vmin;height:100%;box-sizing:border-box}
.g b{border-radius:2.4vmin;background:color-mix(in srgb,var(--fg) 9%,transparent);padding:2.5vmin;animation:p 5s cubic-bezier(.3,1.4,.5,1) infinite both}
.g b:nth-child(1){grid-area:span 2/span 2;background:var(--ac);color:#fff;font-size:5vmin}.g b:nth-child(2){grid-column:span 2}.g b:nth-child(3){grid-row:span 2}.g b:nth-child(5){grid-column:span 2}
.g b:nth-child(2){animation-delay:.08s}.g b:nth-child(3){animation-delay:.16s}.g b:nth-child(4){animation-delay:.24s}.g b:nth-child(5){animation-delay:.32s}.g b:nth-child(6){animation-delay:.4s}
@keyframes p{0%{transform:scale(.6);opacity:0}12%,85%{transform:none;opacity:1}100%{opacity:0;transform:scale(.95)}}</style>`},
{title:'분할 레이아웃',tags:['레이아웃'],code:`<div class=w><div class=l><h2>Split<br>Screen</h2><p>왼쪽은 메시지, 오른쪽은 행동</p></div><div class=r><i></i><i></i><i></i><b>가입하기</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:flex}.l{flex:1;background:var(--ac);color:#fff;padding:6vmin;display:grid;align-content:center;animation:s 6s cubic-bezier(.6,0,.2,1) infinite}
.l h2{margin:0;font:900 8vmin/1 system-ui}.l p{opacity:.8}.r{flex:1;padding:6vmin;display:grid;gap:2.5vmin;align-content:center}
.r i{height:6vmin;border-radius:1.4vmin;border:2px solid color-mix(in srgb,var(--fg) 20%,transparent)}.r b{padding:2vmin;border-radius:1.4vmin;background:var(--fg);color:var(--bg);text-align:center}
@keyframes s{0%,15%,90%,100%{flex-grow:1}35%,70%{flex-grow:.55}}</style>`},
{title:'탭',tags:['UI 컴포넌트'],code:`<div class=w><div class=tb><b>개요</b><b>기능</b><b>가격</b><u></u></div><div class=pn><div class=tr><section><i></i><i></i><i></i></section><section><div class=bx></div><i></i></section><section><i></i><i></i><i></i><i></i></section></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.tb{position:relative;display:flex;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent);margin:4vmin 5vmin 0}.tb b{flex:1;text-align:center;padding:2.4vmin 0}
.tb u{position:absolute;left:0;bottom:-1px;width:33.333%;height:.8vmin;border-radius:1vmin;background:var(--ac);animation:tu 6s cubic-bezier(.6,0,.2,1) infinite}
.pn{overflow:hidden;margin:4vmin 5vmin}.tr{display:flex;width:300%;animation:tp 6s cubic-bezier(.6,0,.2,1) infinite}.tr section{flex:1;display:grid;gap:2vmin;align-content:start}
.tr i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.tr i:nth-child(2n){width:70%}.bx{height:18vmin;border-radius:2vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}
@keyframes tu{0%,28%{transform:none}33%,61%{transform:translateX(100%)}66%,95%{transform:translateX(200%)}100%{transform:none}}
@keyframes tp{0%,28%{transform:none}33%,61%{transform:translateX(-33.333%)}66%,95%{transform:translateX(-66.666%)}100%{transform:none}}</style>`},
{title:'모달 / 다이얼로그',tags:['UI 컴포넌트'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><div class=s></div><div class=d><h3>삭제할까요?</h3><p>이 작업은 되돌릴 수 없습니다.</p><div><b>취소</b><b>삭제</b></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.s{position:absolute;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(.6vmin);animation:sf 4s infinite}
.d{position:absolute;left:50%;top:50%;width:52vmin;margin:-16vmin 0 0 -26vmin;padding:4vmin;box-sizing:border-box;border-radius:3vmin;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 3vmin 8vmin rgba(0,0,0,.5);animation:dp 4s cubic-bezier(.3,1.3,.5,1) infinite}
.d h3{margin:0;font-size:4.4vmin}.d p{opacity:.65;margin:1.4vmin 0 3.4vmin}.d div{display:flex;justify-content:flex-end;gap:1.6vmin}.d b{padding:1.4vmin 3vmin;border-radius:1.2vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}.d b+b{background:#ff4d4f;color:#fff}
@keyframes sf{0%,12%,88%,100%{opacity:0}28%,75%{opacity:1}}
@keyframes dp{0%,15%{opacity:0;transform:scale(.85) translateY(3vmin)}30%,75%{opacity:1;transform:none}85%,100%{opacity:0;transform:scale(.95)}}</style>`},
{title:'드롭다운',tags:['UI 컴포넌트'],code:`<div class=w><div class=dd><b class=bt>정렬: 최신순 <u>▾</u></b><ul><li>최신순</li><li>인기순</li><li>가격 낮은순</li><li>가격 높은순</li></ul></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:start center;padding-top:8vmin}.dd{width:46vmin}
.bt{display:flex;justify-content:space-between;padding:2.4vmin 3vmin;border-radius:1.6vmin;border:2px solid var(--ac)}.bt u{text-decoration:none;animation:ar 4s infinite}
ul{list-style:none;margin:1vmin 0 0;padding:1vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 8%,var(--bg));box-shadow:0 2vmin 5vmin rgba(0,0,0,.35);transform-origin:top;animation:op 4s cubic-bezier(.2,.9,.3,1) infinite}
li{padding:1.8vmin 2vmin;border-radius:1vmin}li:nth-child(3){animation:hl 4s infinite}
@keyframes op{0%,10%,85%,100%{opacity:0;transform:scaleY(.6) translateY(-2vmin)}22%,75%{opacity:1;transform:none}}
@keyframes hl{0%,40%{background:none}50%,80%{background:var(--ac);color:#fff}}
@keyframes ar{0%,10%,85%,100%{transform:none}22%,75%{transform:rotate(180deg)}}</style>`},
{title:'툴팁',tags:['UI 컴포넌트'],code:`<div class=w><div class=row><b data-t="복사">⧉</b><b data-t="공유">↗</b><b data-t="삭제">✕</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.row{display:flex;gap:8vmin}
b{position:relative;display:grid;place-items:center;width:12vmin;height:12vmin;border-radius:3vmin;background:color-mix(in srgb,var(--fg) 10%,transparent);font-size:5vmin;animation:bh 4.5s infinite both}
b::after{content:attr(data-t);position:absolute;bottom:calc(100% + 2.4vmin);left:50%;margin-left:-7vmin;width:14vmin;text-align:center;padding:1.2vmin 0;border-radius:1.2vmin;background:var(--fg);color:var(--bg);font-size:2.6vmin;animation:tt 4.5s cubic-bezier(.3,1.4,.5,1) infinite both}
b::before{content:'';position:absolute;bottom:calc(100% + 1vmin);left:50%;margin-left:-1.4vmin;border:1.4vmin solid transparent;border-bottom:0;border-top-color:var(--fg);animation:tt 4.5s infinite both}
b:nth-child(2),b:nth-child(2)::after,b:nth-child(2)::before{animation-delay:1.5s}b:nth-child(3),b:nth-child(3)::after,b:nth-child(3)::before{animation-delay:3s}
@keyframes tt{0%,5%,30%,100%{opacity:0;transform:translateY(1.5vmin) scale(.9)}10%,25%{opacity:1;transform:none}}
@keyframes bh{0%,5%,30%,100%{background:color-mix(in srgb,var(--fg) 10%,transparent)}10%,25%{background:color-mix(in srgb,var(--ac) 40%,transparent)}}</style>`},
{title:'토스트 / 스낵바',tags:['UI 컴포넌트'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><div class=ts><p><b>✓</b>저장되었습니다<i></i></p><p><b>!</b>연결이 불안정합니다<i></i></p><p><b>↺</b>삭제됨 · <u>실행 취소</u><i></i></p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.ts{position:absolute;right:3vmin;bottom:3vmin;display:flex;flex-direction:column;gap:1.6vmin;align-items:flex-end}
.ts p{position:relative;overflow:hidden;margin:0;display:flex;gap:2vmin;align-items:center;padding:2vmin 3vmin;border-radius:1.6vmin;background:var(--fg);color:var(--bg);box-shadow:0 2vmin 5vmin rgba(0,0,0,.4);animation:t 6s cubic-bezier(.2,.9,.3,1) infinite both}
.ts b{display:grid;place-items:center;width:4.4vmin;height:4.4vmin;border-radius:50%;background:var(--ac);color:#fff;font-size:2.4vmin}.ts u{color:var(--ac)}
.ts i{position:absolute;left:0;bottom:0;height:.6vmin;width:100%;background:var(--ac);transform-origin:left;animation:pg 6s linear infinite both}
.ts p:nth-child(2),.ts p:nth-child(2) i{animation-delay:.6s}.ts p:nth-child(3),.ts p:nth-child(3) i{animation-delay:1.2s}
@keyframes t{0%{opacity:0;transform:translateX(110%)}8%,60%{opacity:1;transform:none}70%,100%{opacity:0;transform:translateX(110%)}}
@keyframes pg{0%,8%{transform:none}60%,100%{transform:scaleX(0)}}</style>`},
{title:'캐러셀',tags:['UI 컴포넌트'],code:`<div class=w><div class=tr><b>1</b><b>2</b><b>3</b><b>4</b></div><nav><i></i><i></i><i></i><i></i></nav><em class=pv>‹</em><em class=nx>›</em></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.tr{display:flex;height:100%;animation:c 8s cubic-bezier(.7,0,.2,1) infinite}.tr b{flex:0 0 100%;display:grid;place-items:center;font:900 16vmin system-ui;color:#fff;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 40%,#000))}
.tr b:nth-child(2n){background:linear-gradient(135deg,color-mix(in srgb,var(--fg) 60%,var(--ac)),color-mix(in srgb,var(--fg) 25%,#000))}
@keyframes c{0%,20%{transform:none}25%,45%{transform:translateX(-100%)}50%,70%{transform:translateX(-200%)}75%,95%{transform:translateX(-300%)}100%{transform:none}}
nav{position:absolute;bottom:3vmin;left:50%;transform:translateX(-50%);display:flex;gap:1.4vmin}nav i{width:1.6vmin;height:1.6vmin;border-radius:99px;background:rgba(255,255,255,.5);animation:dt 8s infinite both}
nav i:nth-child(2){animation-delay:2s}nav i:nth-child(3){animation-delay:4s}nav i:nth-child(4){animation-delay:6s}
@keyframes dt{0%,22%{width:5vmin;background:#fff}25%,100%{width:1.6vmin;background:rgba(255,255,255,.5)}}
em{position:absolute;top:50%;margin-top:-3.5vmin;width:7vmin;height:7vmin;display:grid;place-items:center;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;font-style:normal;font-size:5vmin}.pv{left:2vmin}.nx{right:2vmin}</style>`},
{title:'스켈레톤 로딩',tags:['UI 컴포넌트'],code:`<div class=w><div class=cd><div class="lay sk"><div class=av></div><div class=tx><i></i><i></i></div><div class=im></div><i class=l></i><i class=l></i><i class="l s"></i></div><div class="lay rl"><div class=av></div><div class=tx><i></i><i></i></div><div class=im></div><i class=l></i><i class=l></i><i class="l s"></i></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.cd{position:relative;width:60vmin}
.lay{display:grid;grid-template-columns:9vmin 1fr;gap:2.4vmin;padding:4vmin;border-radius:3vmin;background:color-mix(in srgb,var(--fg) 6%,transparent)}
.av{width:9vmin;height:9vmin;border-radius:50%}.tx{display:grid;gap:1.4vmin;align-content:center}.tx i{height:2.4vmin;border-radius:1vmin}.tx i+i{width:50%}
.im,.l{grid-column:1/-1}.im{height:20vmin;border-radius:2vmin}.l{height:2.2vmin;border-radius:1vmin}.s{width:60%}
.sk>:not(.tx),.sk .tx i{background:linear-gradient(90deg,color-mix(in srgb,var(--fg) 10%,transparent) 30%,color-mix(in srgb,var(--fg) 24%,transparent) 50%,color-mix(in srgb,var(--fg) 10%,transparent) 70%);background-size:300% 100%;animation:sh 1.3s linear infinite}
.rl{position:absolute;inset:0;animation:rv 5s infinite}.rl .av{background:var(--ac)}.rl .im{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}.rl i{background:color-mix(in srgb,var(--fg) 45%,transparent)}.rl .tx i:first-child{background:var(--fg)}
.sk{animation:hd 5s infinite}
@keyframes sh{from{background-position:100% 0}to{background-position:0 0}}
@keyframes rv{0%,55%{opacity:0}65%,95%{opacity:1}100%{opacity:0}}@keyframes hd{0%,55%{opacity:1}65%,95%{opacity:0}100%{opacity:1}}</style>`},
{title:'호버 효과',tags:['인터랙션'],code:`<div class=w><div class=row><a class=a1>Lift</a><a class=a2>Underline</a><a class=a3>Fill</a></div><i class=cur></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.row{display:flex;gap:6vmin}
a{position:relative;padding:3vmin 5vmin;border-radius:2vmin;font-size:3.4vmin;transition:.35s cubic-bezier(.2,.8,.2,1);overflow:hidden;z-index:0;cursor:pointer}
.a1{background:color-mix(in srgb,var(--fg) 10%,transparent)}.a1:is(:hover,.h){transform:translateY(-1.6vmin);box-shadow:0 2.4vmin 5vmin rgba(0,0,0,.4);background:var(--ac);color:#fff}
.a2::after{content:'';position:absolute;left:5vmin;right:5vmin;bottom:2vmin;height:.6vmin;background:var(--ac);transform:scaleX(0);transform-origin:left;transition:.35s}.a2:is(:hover,.h)::after{transform:none}
.a3{border:2px solid var(--ac)}.a3::before{content:'';position:absolute;inset:0;background:var(--ac);transform:translateX(-101%);transition:.4s cubic-bezier(.7,0,.2,1);z-index:-1}.a3:is(:hover,.h)::before{transform:none}.a3:is(:hover,.h){color:#fff}
.cur{position:absolute;left:0;top:0;width:3.4vmin;height:3.4vmin;pointer-events:none;transition:transform .6s cubic-bezier(.5,0,.2,1);background:var(--fg);clip-path:polygon(0 0,0 85%,25% 65%,45% 100%,58% 94%,40% 60%,75% 60%)}</style>
<script>const a=[...document.querySelectorAll('.row a')],c=document.querySelector('.cur'),w=document.querySelector('.w');let k=0;
setInterval(()=>{a.forEach(x=>x.classList.remove('h'));const x=a[k++%3],r=x.getBoundingClientRect(),b=w.getBoundingClientRect();c.style.transform='translate('+(r.left-b.left+r.width/2)+'px,'+(r.top-b.top+r.height/2)+'px)';setTimeout(()=>x.classList.add('h'),550)},1600)<\/script>`},
{title:'스무스 트랜지션',tags:['모션 기초'],code:`<div class=w><div class=col><small>transition 없음</small><div class=bx></div></div><div class=col><small>transition: all .5s ease</small><div class="bx sm"></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;grid-template-columns:1fr 1fr;gap:4vmin;padding:6vmin}
.col{position:relative;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 6%,transparent);padding:3vmin}small{opacity:.6;font:600 2.6vmin ui-monospace,monospace}
.bx{position:absolute;left:4vmin;bottom:4vmin;width:10vmin;height:10vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 50%,transparent)}
.on .bx{left:calc(100% - 20vmin);width:16vmin;height:16vmin;border-radius:50%;background:var(--ac)}.sm{transition:all .5s ease}</style>
<script>setInterval(()=>document.querySelector('.w').classList.toggle('on'),1500)<\/script>`},
{title:'글래스모피즘',tags:['UI 컴포넌트'],code:`<div class=w><i class=b1></i><i class=b2></i><i class=b3></i><div class=g><b>Glass</b><p>backdrop-filter: blur</p><div class=ln></div><div class=ln style="width:60%"></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}
.w>i{position:absolute;border-radius:50%}.b1{width:34vmin;height:34vmin;background:var(--ac);left:18%;top:10%;animation:m1 7s ease-in-out infinite alternate}
.b2{width:26vmin;height:26vmin;background:#ff6b9d;right:20%;bottom:8%;animation:m2 6s ease-in-out infinite alternate}.b3{width:18vmin;height:18vmin;background:#2de2c6;right:34%;top:12%;animation:m1 5s ease-in-out infinite alternate-reverse}
@keyframes m1{to{transform:translate(14vmin,10vmin)}}@keyframes m2{to{transform:translate(-16vmin,-8vmin)}}
.g{position:relative;width:56vmin;padding:5vmin;box-sizing:border-box;border-radius:4vmin;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(3vmin) saturate(1.4);box-shadow:0 3vmin 8vmin rgba(0,0,0,.25);display:grid;gap:2vmin}
.g b{font-size:6vmin}.g p{margin:0;opacity:.75}.ln{height:2.4vmin;border-radius:1vmin;background:rgba(255,255,255,.4)}</style>`},
{title:'스크롤 스냅',tags:['스크롤'],code:`<div class=sv><section>01</section><section>02</section><section>03</section><section>04</section></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.sv{scroll-snap-type:y mandatory;scroll-behavior:smooth}
section{height:100%;scroll-snap-align:start;display:grid;place-items:center;font:900 14vmin system-ui;background:var(--ac);color:#fff}section:nth-child(2n){background:color-mix(in srgb,var(--fg) 12%,var(--bg));color:var(--fg)}</style>
<script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop+s.clientHeight>=s.scrollHeight-2?s.scrollTo({top:0}):s.scrollBy({top:s.clientHeight*.55})},1600)<\/script>`},
{title:'마이크로 인터랙션',tags:['인터랙션'],code:`<div class=w><button class=lk>♥</button><span class=sw><i></i></span><span class=ck><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:flex;align-items:center;justify-content:center;gap:12vmin}
.lk{position:relative;border:0;background:none;font-size:12vmin;line-height:1;color:color-mix(in srgb,var(--fg) 30%,transparent);cursor:pointer;transition:color .2s}
.lk.on{color:#ff4d6d;animation:pop .45s cubic-bezier(.3,1.8,.5,1)}.lk::after{content:'';position:absolute;inset:-2vmin;border-radius:50%;border:.8vmin solid #ff4d6d;opacity:0}.lk.on::after{animation:ring .5s ease-out}
@keyframes pop{0%{transform:scale(.6)}100%{transform:none}}@keyframes ring{from{transform:scale(.3);opacity:1}to{transform:scale(1.3);opacity:0}}
.sw{position:relative;width:16vmin;height:9vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 20%,transparent);transition:background .3s;cursor:pointer}.sw i{position:absolute;left:1vmin;top:1vmin;width:7vmin;height:7vmin;border-radius:50%;background:#fff;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.sw.on{background:var(--ac)}.sw.on i{transform:translateX(7vmin)}
.ck{width:10vmin;height:10vmin;border-radius:2.4vmin;border:.6vmin solid color-mix(in srgb,var(--fg) 30%,transparent);display:grid;place-items:center;transition:.25s;cursor:pointer}
.ck svg{width:7vmin;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .35s .1s}.ck.on{background:var(--ac);border-color:var(--ac)}.ck.on svg{stroke-dashoffset:0}</style>
<script>const e=[...document.querySelectorAll('.lk,.sw,.ck')];let k=0;e.forEach(x=>x.onclick=()=>x.classList.toggle('on'));setInterval(()=>e[k++%3].classList.toggle('on'),800)<\/script>`},
{title:'이징',tags:['모션 기초'],code:`<div class=w><p><span>linear</span><b><i style="--e:linear"></i></b></p><p><span>ease-in</span><b><i style="--e:cubic-bezier(.5,0,1,1)"></i></b></p><p><span>ease-out</span><b><i style="--e:cubic-bezier(0,0,.5,1)"></i></b></p><p><span>ease-in-out</span><b><i style="--e:cubic-bezier(.65,0,.35,1)"></i></b></p><p><span>back (overshoot)</span><b><i style="--e:cubic-bezier(.34,1.56,.64,1)"></i></b></p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;align-content:center;gap:2.2vmin;padding:0 6vmin}p{margin:0;display:grid;grid-template-columns:26vmin 1fr;align-items:center}span{font:600 2.6vmin ui-monospace,monospace;opacity:.7}
p b{position:relative;height:7vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 7%,transparent)}p i{position:absolute;left:1vmin;top:1vmin;width:5vmin;height:5vmin;border-radius:50%;background:var(--ac)}
p i{animation:mv 2.4s var(--e) infinite alternate}@keyframes mv{0%,10%{left:1vmin}90%,100%{left:calc(100% - 6vmin)}}</style>`},
{title:'스프링',tags:['모션 기초'],code:`<div class=w><p><span>ease-out</span><b><i style="--e:cubic-bezier(0,0,.5,1)"></i></b></p><p><span>spring</span><b><i style="--e:linear(0,0.225,0.54,0.86,1.125,1.297,1.368,1.35,1.27,1.159,1.047,0.955,0.895,0.871,0.878,0.906,0.945,0.984,1.016,1.037,1.045,1.043,1.033,1.019,1.005,0.994,0.987,0.984,0.985,0.989,0.993,0.998,1.002,1.005,1.006,1.005,1.004,1.002,1.001,0.999,0.998)"></i></b></p><div class=cd></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;align-content:center;gap:2.2vmin;padding:0 6vmin}p{margin:0;display:grid;grid-template-columns:26vmin 1fr;align-items:center}span{font:600 2.6vmin ui-monospace,monospace;opacity:.7}
p b{position:relative;height:7vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 7%,transparent)}p i{position:absolute;left:1vmin;top:1vmin;width:5vmin;height:5vmin;border-radius:50%;background:var(--ac)}
p i{animation:mv 3s var(--e) infinite}@keyframes mv{0%,15%{left:1vmin}70%,100%{left:calc(100% - 6vmin)}}
.cd{justify-self:center;width:22vmin;height:22vmin;margin-top:6vmin;border-radius:4vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));animation:pp 3s linear(0,0.225,0.54,0.86,1.125,1.297,1.368,1.35,1.27,1.159,1.047,0.955,0.895,0.871,0.878,0.906,0.945,0.984,1.016,1.037,1.045,1.043,1.033,1.019,1.005,0.994,0.987,0.984,0.985,0.989,0.993,0.998,1.002,1.005,1.006,1.005,1.004,1.002,1.001,0.999,0.998) infinite}
@keyframes pp{0%,15%{transform:scale(.3) rotate(-30deg)}70%,100%{transform:none}}</style>`},
{title:'두레이션 / 딜레이',tags:['모션 기초'],code:`<div class=w><h4>duration (길이)</h4><p><span>0.3s</span><b><i style="--d:.3s"></i></b></p><p><span>0.6s</span><b><i style="--d:.6s"></i></b></p><p><span>1.2s</span><b><i style="--d:1.2s"></i></b></p><h4>delay (기다림)</h4><p><span>0s</span><b><i style="--d:.6s;--l:0s"></i></b></p><p><span>0.2s</span><b><i style="--d:.6s;--l:.2s"></i></b></p><p><span>0.4s</span><b><i style="--d:.6s;--l:.4s"></i></b></p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;align-content:center;gap:2.2vmin;padding:0 6vmin}p{margin:0;display:grid;grid-template-columns:26vmin 1fr;align-items:center}span{font:600 2.6vmin ui-monospace,monospace;opacity:.7}
p b{position:relative;height:7vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 7%,transparent)}p i{position:absolute;left:1vmin;top:1vmin;width:5vmin;height:5vmin;border-radius:50%;background:var(--ac)}
.w{gap:1.4vmin}h4{margin:1.4vmin 0 0;color:var(--ac)}p b{height:6vmin}p i{top:.5vmin;transition:left var(--d) cubic-bezier(.65,0,.35,1) var(--l,0s)}.go p i{left:calc(100% - 6vmin)}</style>
<script>setInterval(()=>document.querySelector('.w').classList.toggle('go'),1800)<\/script>`},
{title:'텍스트 스크램블',tags:['텍스트'],code:`<h1 class=sc></h1>
<style>.sc{margin:0;font:900 11vmin ui-monospace,monospace;color:var(--fg);letter-spacing:.05em}.sc span{color:var(--ac)}</style>
<script>const el=document.querySelector('.sc'),W=['MOTION','DESIGN','SCRAMBLE','REFERENCE'],C='!-_/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';let w=0;
function run(to){const from=el.textContent,q=[];for(let i=0;i<Math.max(from.length,to.length);i++)q.push({f:from[i]||'',t:to[i]||'',s:Math.random()*20|0,e:20+(Math.random()*20|0)});let fr=0;
const tick=()=>{let out='',done=0;q.forEach(o=>{if(fr>=o.e){done++;out+=o.t}else if(fr>=o.s)out+='<span>'+C[Math.random()*C.length|0]+'</span>';else out+=o.f});el.innerHTML=out;if(done<q.length){fr++;requestAnimationFrame(tick)}};tick()}
run(W[0]);setInterval(()=>run(W[++w%W.length]),2200)<\/script>`},
{title:'공유 요소 전환',tags:['전환·배경'],code:`<div class=w><div class=g><b class=hero>A</b><b></b><b></b><b></b><b></b><b></b></div><div class=info><i></i><i></i><i style="width:60%"></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4vmin;padding:4vmin;height:100%;box-sizing:border-box}.g b{border-radius:2vmin;background:color-mix(in srgb,var(--fg) 10%,transparent)}
.g .hero{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));view-transition-name:hero;display:grid;place-items:center;color:#fff;font:900 6vmin system-ui}
.open .hero{position:absolute;left:0;top:0;width:100%;height:58%;border-radius:0;font-size:12vmin;z-index:1}.open .g b:not(.hero){opacity:0}
.info{position:absolute;left:4vmin;right:4vmin;bottom:4vmin;display:grid;gap:2vmin;opacity:0;transition:.3s}.open .info{opacity:1;transition-delay:.3s}.info i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}
::view-transition-group(hero){animation-duration:.6s;animation-timing-function:cubic-bezier(.6,0,.2,1)}</style>
<script>const w=document.querySelector('.w');setInterval(()=>{const f=()=>w.classList.toggle('open');document.startViewTransition?document.startViewTransition(f):f()},2000)<\/script>`},
{title:'핀 / 스크롤리텔링',tags:['스크롤'],code:`<div class=sv><div class=wrap><div class=pin><b class=v1>1</b><b class=v2>2</b><b class=v3>3</b></div><div class=steps><p class=s1>① 화면 한쪽은 고정(pin)</p><p class=s2>② 글이 지나가면 그림이 바뀜</p><p class=s3>③ 스크롤이 곧 이야기 진행</p></div></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.sv{timeline-scope:--s1,--s2,--s3}.wrap{display:grid;grid-template-columns:1fr 1fr;gap:4vmin;padding:0 4vmin}
.pin{position:sticky;top:0;align-self:start;height:74vh;display:grid;place-items:center}
.pin b{grid-area:1/1;width:30vmin;height:30vmin;border-radius:4vmin;display:grid;place-items:center;font:900 14vmin system-ui;color:#fff;background:var(--ac);animation:v linear both;animation-range:cover 30% cover 70%}
.v1{animation-timeline:--s1}.pin .v2{animation-timeline:--s2;background:#ff6b9d}.pin .v3{animation-timeline:--s3;background:#2de2c6}
@keyframes v{0%{opacity:0;transform:scale(.7) rotate(-10deg)}20%,80%{opacity:1;transform:none}100%{opacity:0;transform:scale(.7) rotate(10deg)}}
.steps p{height:74vh;margin:0;display:flex;align-items:center;font-size:4vmin}.s1{view-timeline-name:--s1}.s2{view-timeline-name:--s2}.s3{view-timeline-name:--s3}</style>
<script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/2400)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'마그네틱 버튼',tags:['인터랙션'],code:`<div class=w><button class=mg><span>Hover me</span></button><i class=cur></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}
.mg{border:0;padding:4vmin 7vmin;border-radius:99px;background:var(--ac);color:#fff;font:800 3.6vmin system-ui;transition:transform .25s cubic-bezier(.2,.8,.2,1)}.mg span{display:block;transition:transform .25s}
.cur{position:absolute;left:0;top:0;width:3vmin;height:3vmin;margin:-1.5vmin;border-radius:50%;border:2px solid var(--fg);pointer-events:none}</style>
<script>const w=document.querySelector('.w'),b=document.querySelector('.mg'),t=b.querySelector('span'),c=document.querySelector('.cur');let real=0;
function move(x,y){const r=b.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height/2,on=Math.hypot(dx,dy)<r.width*.9,o=w.getBoundingClientRect();
b.style.transform=on?'translate('+dx*.35+'px,'+dy*.35+'px)':'';t.style.transform=on?'translate('+dx*.15+'px,'+dy*.15+'px)':'';c.style.transform='translate('+(x-o.left)+'px,'+(y-o.top)+'px)'}
w.onmousemove=e=>{real=Date.now();move(e.clientX,e.clientY)};
setInterval(()=>{if(Date.now()-real<2000)return;const s=Date.now()/1000,o=w.getBoundingClientRect(),R=Math.min(o.width,o.height)*(.2+.15*Math.sin(s*.7));move(o.left+o.width/2+Math.cos(s*1.6)*R*1.5,o.top+o.height/2+Math.sin(s*1.6)*R)},16)<\/script>`},
{title:'커스텀 커서',tags:['인터랙션'],code:`<div class=w><a>Link</a><a>Hover</a><a>Grow</a><i class=dot></i><i class=ring></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{cursor:none;display:flex;align-items:center;justify-content:center;gap:10vmin;font-size:5vmin}a{opacity:.85}
.dot,.ring{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none}.dot{width:1.6vmin;height:1.6vmin;margin:-.8vmin;background:var(--ac)}
.ring{width:8vmin;height:8vmin;margin:-4vmin;border:2px solid var(--ac);box-sizing:border-box;transition:width .25s,height .25s,margin .25s,background .25s}.ring.big{width:16vmin;height:16vmin;margin:-8vmin;background:color-mix(in srgb,var(--ac) 20%,transparent)}</style>
<script>const w=document.querySelector('.w'),d=document.querySelector('.dot'),r=document.querySelector('.ring'),A=[...w.querySelectorAll('a')];let x=0,y=0,rx=0,ry=0,real=0;
w.onmousemove=e=>{const b=w.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top;real=Date.now()};
(function f(){const b=w.getBoundingClientRect();if(Date.now()-real>2000){const s=Date.now()/900;x=b.width/2+Math.sin(s)*b.width*.36;y=b.height/2+Math.sin(s*2)*b.height*.12}
rx+=(x-rx)*.12;ry+=(y-ry)*.12;d.style.transform='translate('+x+'px,'+y+'px)';r.style.transform='translate('+rx+'px,'+ry+'px)';
r.classList.toggle('big',A.some(a=>{const q=a.getBoundingClientRect();return x+b.left>q.left-10&&x+b.left<q.right+10&&y+b.top>q.top-10&&y+b.top<q.bottom+10}));requestAnimationFrame(f)})()<\/script>`},
{title:'3D 틸트',tags:['인터랙션'],code:`<div class=w><div class=cd><b>3D TILT</b><small>perspective + rotateX / rotateY</small><i class=gl></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;perspective:120vmin}
.cd{position:relative;width:54vmin;height:34vmin;border-radius:3vmin;padding:4vmin;box-sizing:border-box;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,#000));color:#fff;display:grid;align-content:end;transition:transform .1s;box-shadow:0 4vmin 8vmin rgba(0,0,0,.4);overflow:hidden}
.cd b{font-size:6vmin}.gl{position:absolute;inset:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.45),transparent 50%);pointer-events:none}</style>
<script>const w=document.querySelector('.w'),c=document.querySelector('.cd');let real=0;
function tilt(px,py){c.style.transform='rotateY('+(px-.5)*30+'deg) rotateX('+(.5-py)*30+'deg)';c.style.setProperty('--x',px*100+'%');c.style.setProperty('--y',py*100+'%')}
const cl=v=>Math.min(1,Math.max(0,v));w.onmousemove=e=>{const r=c.getBoundingClientRect();real=Date.now();tilt(cl((e.clientX-r.left)/r.width),cl((e.clientY-r.top)/r.height))};
setInterval(()=>{if(Date.now()-real<2000)return;const s=Date.now()/1000;tilt(.5+Math.cos(s*1.3)*.45,.5+Math.sin(s*1.7)*.45)},16)<\/script>`},
{title:'하단 탭바',tags:['하단메뉴'],code:`<div class=ph><div class=c><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div><nav class=bb><span class=k></span><b>⌂<small>홈</small></b><b>⌕<small>검색</small></b><b>♡<small>찜</small></b><b>☺<small>내 정보</small></b></nav></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}.bb{position:absolute;left:0;right:0;bottom:0;height:12vmin;display:grid;grid-template-columns:repeat(4,1fr);background:color-mix(in srgb,var(--fg) 7%,var(--bg));border-top:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}
.bb b{position:relative;z-index:1;display:grid;place-items:center;align-content:center;gap:.4vmin;font-size:4vmin}.bb small{font-size:2vmin;opacity:.7}
.k{position:absolute;top:1.4vmin;bottom:1.4vmin;left:0;width:25%;display:flex;justify-content:center;animation:k 8s cubic-bezier(.5,0,.2,1) infinite}.k::before{content:'';width:80%;border-radius:99px;background:color-mix(in srgb,var(--ac) 40%,transparent)}
@keyframes k{0%,20%{transform:none}25%,45%{transform:translateX(100%)}50%,70%{transform:translateX(200%)}75%,95%{transform:translateX(300%)}100%{transform:none}}</style>`},
{title:'플로팅 액션 버튼',tags:['하단메뉴'],code:`<div class=ph><div class=c><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div><i class=s></i><div class=dl><p><span>사진</span><b>▣</b></p><p><span>메모</span><b>✎</b></p><p><span>일정</span><b>◷</b></p></div><b class=fab>+</b></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}
.s{position:absolute;inset:0;background:rgba(0,0,0,.5);animation:sf 4s infinite}
.fab{position:absolute;right:4vmin;bottom:4vmin;width:12vmin;height:12vmin;border-radius:50%;background:var(--ac);color:#fff;display:grid;place-items:center;font-size:7vmin;box-shadow:0 1.6vmin 4vmin rgba(0,0,0,.45);animation:r 4s cubic-bezier(.3,1.4,.5,1) infinite}
.dl{position:absolute;right:5.5vmin;bottom:19vmin;display:grid;gap:2vmin;justify-items:end}
.dl p{margin:0;display:flex;align-items:center;gap:2vmin;animation:a 4s cubic-bezier(.3,1.4,.5,1) infinite both}.dl p:nth-child(2){animation-delay:.06s}.dl p:nth-child(1){animation-delay:.12s}
.dl span{padding:.8vmin 2vmin;border-radius:1vmin;background:var(--fg);color:var(--bg);font-size:2.2vmin}.dl b{width:9vmin;height:9vmin;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--fg) 18%,var(--bg));font-size:3.6vmin}
@keyframes r{0%,15%,85%,100%{transform:none}30%,70%{transform:rotate(135deg)}}@keyframes sf{0%,15%,85%,100%{opacity:0}30%,70%{opacity:1}}
@keyframes a{0%,18%,82%,100%{opacity:0;transform:translateY(4vmin) scale(.6)}32%,70%{opacity:1;transform:none}}</style>`},
{title:'스크롤 시 숨는 하단바',tags:['하단메뉴'],code:`<div class=ph><div class=sc><div class=c style="position:static"><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div><div class=c style="position:static"><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div><div class=c style="position:static"><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div></div><nav class=bb><b>⌂<small>홈</small></b><b>⌕<small>검색</small></b><b>♡<small>찜</small></b><b>☺<small>내 정보</small></b></nav></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}.bb{position:absolute;left:0;right:0;bottom:0;height:12vmin;display:grid;grid-template-columns:repeat(4,1fr);background:color-mix(in srgb,var(--fg) 7%,var(--bg));border-top:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}
.bb b{position:relative;z-index:1;display:grid;place-items:center;align-content:center;gap:.4vmin;font-size:4vmin}.bb small{font-size:2vmin;opacity:.7}
.sc{position:absolute;inset:0;overflow:auto;scrollbar-width:none}.sc::-webkit-scrollbar{display:none}
.bb{transition:transform .35s cubic-bezier(.2,.8,.2,1)}.hide .bb{transform:translateY(110%)}</style>
<script>const s=document.querySelector('.sc'),p=document.querySelector('.ph');let last=0;
setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight);const y=s.scrollTop;if(Math.abs(y-last)>1)p.classList.toggle('hide',y>last);last=y},16)<\/script>`},
{title:'팝오버',tags:['팝업·알림'],code:`<div class=w><div class=an><b class=bt>공유 ▾</b><div class=po><p>링크 복사</p><p>카카오톡</p><p>이메일</p></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:start center;padding-top:12vmin}.an{position:relative}.bt{display:inline-block;padding:2vmin 4vmin;border-radius:1.6vmin;background:var(--ac);color:#fff}
.po{position:absolute;top:calc(100% + 2.4vmin);left:50%;width:36vmin;margin-left:-18vmin;padding:1.4vmin;box-sizing:border-box;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);transform-origin:50% -2vmin;animation:p 4s cubic-bezier(.3,1.4,.5,1) infinite}
.po::before{content:'';position:absolute;top:-1.5vmin;left:50%;margin-left:-1.4vmin;width:2.8vmin;height:2.8vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);border-width:1px 0 0 1px;transform:rotate(45deg)}
.po p{margin:0;padding:1.6vmin 2vmin;border-radius:1vmin}.po p:first-child{background:color-mix(in srgb,var(--ac) 25%,transparent)}
@keyframes p{0%,12%,85%,100%{opacity:0;transform:scale(.8)}25%,72%{opacity:1;transform:none}}</style>`},
{title:'알림 배지',tags:['팝업·알림'],code:`<div class=w><div class=bl>🔔<b class=bd>1</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.bl{position:relative;font-size:16vmin;line-height:1;transform-origin:50% 10%}
.bd{position:absolute;top:-1vmin;right:-3vmin;min-width:7vmin;height:7vmin;padding:0 1.4vmin;box-sizing:border-box;border-radius:99px;background:#ff3b30;color:#fff;font:800 3.6vmin/6vmin system-ui;text-align:center;border:.5vmin solid var(--bg)}
.go{animation:sh .6s}.go .bd{animation:pop .5s cubic-bezier(.3,1.8,.5,1)}
@keyframes pop{from{transform:scale(0)}}@keyframes sh{20%{transform:rotate(14deg)}40%{transform:rotate(-12deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-4deg)}}</style>
<script>const b=document.querySelector('.bl'),d=document.querySelector('.bd');let n=1;
setInterval(()=>{n=n>=11?1:n+1;d.textContent=n>9?'9+':n;b.classList.remove('go');void b.offsetWidth;b.classList.add('go')},1400)<\/script>`},
{title:'상단 배너 알림',tags:['팝업·알림'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><div class=bn><b>i</b><span>새 버전이 나왔습니다</span><u>✕</u></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.bn{position:absolute;left:3vmin;right:3vmin;top:3vmin;display:flex;align-items:center;gap:2vmin;padding:2.4vmin 3vmin;border-radius:1.6vmin;background:var(--k,#2f7bff);color:#fff;box-shadow:0 2vmin 5vmin rgba(0,0,0,.35);animation:b 3s cubic-bezier(.2,.9,.3,1) infinite}
.bn b{width:4.4vmin;height:4.4vmin;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center}.bn span{flex:1}.bn u{text-decoration:none;opacity:.8}
@keyframes b{0%{transform:translateY(-150%)}15%,80%{transform:none}95%,100%{transform:translateY(-150%)}}</style>
<script>const T=[['#2f7bff','i','새 버전이 나왔습니다'],['#22a565','✓','저장이 완료되었습니다'],['#f5a623','!','저장 공간이 부족합니다'],['#ff4d4f','✕','결제에 실패했습니다']],bn=document.querySelector('.bn');let k=1;
bn.addEventListener('animationiteration',()=>{const t=T[k++%4];bn.style.setProperty('--k',t[0]);bn.children[0].textContent=t[1];bn.children[1].textContent=t[2]})<\/script>`},
{title:'알림 센터 패널',tags:['팝업·알림'],code:`<div class=w><header><b>LOGO</b><span class=bell>🔔<i></i></span></header><div class=np><h4>알림</h4><p><i></i>새 댓글이 달렸습니다<small>방금</small></p><p><i></i>주문이 발송되었습니다<small>5분 전</small></p><p>새 팔로워 3명<small>1시간 전</small></p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
header{display:flex;justify-content:space-between;align-items:center;padding:3vmin 4vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}header b{color:var(--ac)}
.bell{position:relative;font-size:4.4vmin}.bell i{position:absolute;top:0;right:0;width:1.8vmin;height:1.8vmin;border-radius:50%;background:#ff3b30}
.np{position:absolute;right:3vmin;top:12vmin;width:52vmin;padding:2.4vmin;box-sizing:border-box;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);transform-origin:top right;animation:o 5s cubic-bezier(.3,1.2,.5,1) infinite}
.np h4{margin:0 0 1.4vmin}.np p{position:relative;margin:0;padding:1.6vmin 1.6vmin 1.6vmin 4vmin;border-radius:1.2vmin;display:grid;gap:.4vmin;font-size:2.6vmin;animation:it 5s infinite both}
.np p:nth-of-type(1){background:color-mix(in srgb,var(--ac) 14%,transparent)}.np p:nth-of-type(2){animation-delay:.08s}.np p:nth-of-type(3){animation-delay:.16s}
.np p i{position:absolute;left:1.4vmin;top:2.3vmin;width:1.4vmin;height:1.4vmin;border-radius:50%;background:var(--ac)}.np small{opacity:.55;font-weight:500}
@keyframes o{0%,10%,88%,100%{opacity:0;transform:scale(.85) translateY(-2vmin)}22%,78%{opacity:1;transform:none}}
@keyframes it{0%,14%,88%,100%{opacity:0;transform:translateX(3vmin)}28%,78%{opacity:1;transform:none}}</style>`},
{title:'라이트박스',tags:['팝업·알림'],code:`<div class=w><div class=g><b></b><b class=t></b><b></b><b></b><b></b><b></b></div><div class=ov><div class="big t"></div><p>사진 2 / 6 · 바닷가 노을</p><em>✕</em></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4vmin;padding:4vmin;height:100%;box-sizing:border-box}.g b{border-radius:1.6vmin;background:linear-gradient(135deg,color-mix(in srgb,var(--fg) 25%,transparent),color-mix(in srgb,var(--fg) 8%,transparent))}
.t{background:linear-gradient(160deg,#ffb36b,#ff6b9d 55%,#6c5cff)!important}
.ov{position:absolute;inset:0;background:rgba(0,0,0,.88);display:grid;place-items:center;align-content:center;gap:2vmin;animation:f 5s infinite}
.big{width:60vmin;height:40vmin;border-radius:1.4vmin;animation:z 5s cubic-bezier(.2,.9,.3,1) infinite}.ov p{margin:0;color:#fff;opacity:.8;font-size:2.6vmin}.ov em{position:absolute;top:3vmin;right:4vmin;color:#fff;font-style:normal}
@keyframes f{0%,12%,85%,100%{opacity:0}25%,75%{opacity:1}}
@keyframes z{0%,12%{transform:translateY(-14vmin) scale(.35)}28%,75%{transform:none}88%,100%{transform:translateY(-14vmin) scale(.35)}}</style>`},
{title:'스포트라이트 커서',tags:['마우스'],code:`<div class=w><div class=tx><h2>숨은 글자 찾기</h2><p>커서가 손전등처럼 비추는 곳만 보입니다</p></div><i class=dk></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;text-align:center}.tx h2{margin:0;font:900 9vmin system-ui;color:var(--ac)}
.dk{position:absolute;inset:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),transparent 10vmin,rgba(0,0,0,.94) 18vmin);pointer-events:none}</style>
<script>const w=document.querySelector('.w');let px=0,py=0,real=0;w.onmousemove=e=>{const b=w.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;real=Date.now()};
function auto(f){if(Date.now()-real<2000)return;const b=w.getBoundingClientRect(),s=Date.now()/1000;[px,py]=f?f(b,s):[b.width/2+Math.sin(s*.9)*b.width*.35,b.height/2+Math.sin(s*1.7)*b.height*.3]}const dk=document.querySelector('.dk');(function f(){auto((b,s)=>[b.width/2+Math.sin(s*.9)*b.width*.3,b.height/2+Math.sin(s*1.7)*b.height*.12]);dk.style.setProperty('--x',px+'px');dk.style.setProperty('--y',py+'px');requestAnimationFrame(f)})()<\/script>`},
{title:'마우스 트레일',tags:['마우스'],code:`<div class=w><p>마우스를 따라오는 꼬리</p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.w p{opacity:.4}.w i{position:absolute;left:0;top:0;border-radius:50%;background:var(--ac);pointer-events:none}</style>
<script>const w=document.querySelector('.w');let px=0,py=0,real=0;w.onmousemove=e=>{const b=w.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;real=Date.now()};
function auto(f){if(Date.now()-real<2000)return;const b=w.getBoundingClientRect(),s=Date.now()/1000;[px,py]=f?f(b,s):[b.width/2+Math.sin(s*.9)*b.width*.35,b.height/2+Math.sin(s*1.7)*b.height*.3]}const D=[...Array(14)].map((_,i)=>{const d=document.createElement('i'),s=3.2-i*.18;d.style.cssText='width:'+s+'vmin;height:'+s+'vmin;margin:-'+s/2+'vmin;opacity:'+(1-i/15);w.append(d);return{d,x:0,y:0}});
(function f(){auto();let x=px,y=py;D.forEach(o=>{o.x+=(x-o.x)*.35;o.y+=(y-o.y)*.35;o.d.style.transform='translate('+o.x+'px,'+o.y+'px)';x=o.x;y=o.y});requestAnimationFrame(f)})()<\/script>`},
{title:'마우스 패럴랙스',tags:['마우스'],code:`<div class=w><b class=l1 data-k=-.04></b><b class=l2 data-k=.06></b><h2 data-k=.1>DEPTH</h2><b class=l3 data-k=.2></b></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.w>*{position:absolute;transition:transform .25s ease-out}
.l1{width:50vmin;height:50vmin;border-radius:50%;background:color-mix(in srgb,var(--ac) 25%,transparent)}.l2{width:20vmin;height:20vmin;border-radius:3vmin;background:var(--ac);left:18%;top:18%;rotate:15deg}
.l3{width:9vmin;height:9vmin;border-radius:50%;background:#ff6b9d;right:22%;bottom:18%}h2{margin:0;font:900 10vmin system-ui}</style>
<script>const w=document.querySelector('.w');let px=0,py=0,real=0;w.onmousemove=e=>{const b=w.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;real=Date.now()};
function auto(f){if(Date.now()-real<2000)return;const b=w.getBoundingClientRect(),s=Date.now()/1000;[px,py]=f?f(b,s):[b.width/2+Math.sin(s*.9)*b.width*.35,b.height/2+Math.sin(s*1.7)*b.height*.3]}const L=[...w.querySelectorAll('[data-k]')];
setInterval(()=>{auto();const b=w.getBoundingClientRect(),dx=px-b.width/2,dy=py-b.height/2;L.forEach(e=>e.style.transform='translate('+dx*e.dataset.k+'px,'+dy*e.dataset.k+'px)')},16)<\/script>`},
{title:'호버 이미지 리빌',tags:['마우스'],code:`<div class=w><ul><li>Branding</li><li>Web Design</li><li>Motion</li><li>Photography</li></ul><i class=im></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
ul{list-style:none;margin:0;padding:5vmin 8vmin}li{font:900 7vmin system-ui;padding:1.6vmin 0;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent);transition:color .2s,padding .3s}li.on{color:var(--ac);padding-left:3vmin}
.im{position:absolute;left:0;top:0;width:26vmin;height:18vmin;margin:-9vmin 0 0 -13vmin;border-radius:2vmin;pointer-events:none;opacity:0;scale:.7;transition:opacity .25s,scale .25s,background .3s}.im.on{opacity:1;scale:1}</style>
<script>const w=document.querySelector('.w');let px=0,py=0,real=0;w.onmousemove=e=>{const b=w.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;real=Date.now()};
function auto(f){if(Date.now()-real<2000)return;const b=w.getBoundingClientRect(),s=Date.now()/1000;[px,py]=f?f(b,s):[b.width/2+Math.sin(s*.9)*b.width*.35,b.height/2+Math.sin(s*1.7)*b.height*.3]}const im=document.querySelector('.im'),li=[...w.querySelectorAll('li')],G=['#ff8a5b,#ff3d77','#5b8cff,#2de2c6','#a95bff,#ff5bd1','#ffd15b,#ff8a3d'];let ix=0,iy=0;
(function f(){auto((b,s)=>[b.width*(.6+.15*Math.sin(s*1.3)),b.height*(.45+.4*Math.sin(s*.8))]);ix+=(px-ix)*.15;iy+=(py-iy)*.15;
const o=w.getBoundingClientRect(),k=li.findIndex(l=>{const r=l.getBoundingClientRect();return py+o.top>=r.top&&py+o.top<=r.bottom});
li.forEach((l,i)=>l.classList.toggle('on',i===k));im.classList.toggle('on',k>=0);if(k>=0)im.style.background='linear-gradient(135deg,'+G[k]+')';
im.style.transform='translate('+ix+'px,'+iy+'px) rotate('+(px-ix)*.05+'deg)';requestAnimationFrame(f)})()<\/script>`},
{title:'드래그 앤 드롭',tags:['마우스'],code:`<div class=w><div class=bd><div class=col><h4>할 일</h4><p></p><p class=gh></p><p></p></div><div class=col><h4>진행 중</h4><p></p><p class=sp></p></div><div class=col><h4>완료</h4><p></p></div><b class=dg>로그인 화면</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.bd{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;grid-template-columns:repeat(3,30vmin);gap:4vmin;align-items:start}
.col{padding:2vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 6%,transparent)}.col h4{margin:0 0 2vmin;height:5vmin;line-height:5vmin;font-size:3vmin}
.col p{margin:0 0 2vmin;height:9vmin;border-radius:1.4vmin;background:color-mix(in srgb,var(--fg) 12%,transparent);box-sizing:border-box;border:2px dashed transparent}
.gh{background:none!important;animation:gh 5s infinite}.sp{background:none!important;animation:sp 5s infinite}
.dg{position:absolute;left:2vmin;top:20vmin;width:26vmin;height:9vmin;line-height:9vmin;padding:0 2.4vmin;box-sizing:border-box;border-radius:1.4vmin;background:var(--ac);color:#fff;font-size:2.6vmin;animation:dg 5s cubic-bezier(.5,0,.2,1) infinite}
.dg::after{content:'';position:absolute;right:3vmin;bottom:1.4vmin;width:3.2vmin;height:3.2vmin;background:var(--fg);clip-path:polygon(0 0,0 85%,25% 65%,45% 100%,58% 94%,40% 60%,75% 60%)}
@keyframes dg{0%,10%{transform:none;box-shadow:none;opacity:1}18%{transform:scale(1.06) rotate(3deg);box-shadow:0 3vmin 6vmin rgba(0,0,0,.45)}45%{transform:translateX(34vmin) scale(1.06) rotate(3deg);box-shadow:0 3vmin 6vmin rgba(0,0,0,.45)}55%,90%{transform:translateX(34vmin);box-shadow:none;opacity:1}95%{transform:translateX(34vmin);opacity:0}96%{transform:none;opacity:0}100%{transform:none;opacity:1}}
@keyframes gh{0%,12%{height:9vmin;margin-bottom:2vmin;border-color:transparent}18%,50%{height:9vmin;margin-bottom:2vmin;border-color:color-mix(in srgb,var(--fg) 35%,transparent)}62%,95%{height:0;margin-bottom:0;border-color:transparent}100%{height:9vmin;margin-bottom:2vmin;border-color:transparent}}
@keyframes sp{0%,25%{height:0;margin-bottom:0;border-color:transparent}40%,95%{height:9vmin;margin-bottom:2vmin;border-color:color-mix(in srgb,var(--fg) 35%,transparent)}100%{height:0;margin-bottom:0;border-color:transparent}}</style>`},
{title:'플로팅 라벨',tags:['입력·폼'],code:`<div class=w><label class=f><input placeholder=" "><span>이메일</span></label></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.f{position:relative;width:56vmin}.f input{width:100%;padding:4.6vmin 3vmin 1.6vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);background:none;color:var(--fg);font:600 3.2vmin system-ui;outline:none;box-sizing:border-box;transition:border-color .25s}
.f span{position:absolute;left:3vmin;top:3.4vmin;opacity:.6;transition:.25s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.f input:focus,.f.on input{border-color:var(--ac)}
.f input:focus+span,.f.on span,.f input:not(:placeholder-shown)+span{top:1vmin;font-size:2.2vmin;opacity:1;color:var(--ac)}</style>
<script>const f=document.querySelector('.f'),i=f.querySelector('input'),T='hello@mail.com';let n=0;
setInterval(()=>{n=(n+1)%40;f.classList.toggle('on',n>=4&&n<34);i.value=n>=8&&n<30?T.slice(0,n-7):(n>=30&&n<34?T:'')},120)<\/script>`},
{title:'입력 오류 흔들림',tags:['입력·폼'],code:`<div class=w><div class=f><input value="1234" readonly><p>비밀번호는 8자 이상이어야 합니다</p><b>로그인</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.f{width:56vmin;display:grid;gap:1.4vmin}.f input{padding:2.6vmin 3vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);background:none;color:var(--fg);font:600 3.2vmin system-ui;outline:none;box-sizing:border-box;transition:border-color .2s}
.f p{margin:0;color:#ff4d4f;font-size:2.4vmin;opacity:0;transform:translateY(-1vmin);transition:.25s}
.f b{margin-top:1.4vmin;padding:2.2vmin;text-align:center;border-radius:1.6vmin;background:var(--ac);color:#fff}
.err input{border-color:#ff4d4f;animation:sh .4s}.err p{opacity:1;transform:none}
@keyframes sh{20%,60%{transform:translateX(-1.6vmin)}40%,80%{transform:translateX(1.6vmin)}}</style>
<script>const f=document.querySelector('.f');setInterval(()=>f.classList.toggle('err'),1600)<\/script>`},
{title:'인증번호 입력',tags:['입력·폼'],code:`<div class=w><div><p class=t>인증번호 6자리</p><div class=o><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.t{margin:0 0 2vmin;opacity:.7}.o{display:flex;gap:1.6vmin}.o i{width:9vmin;height:11vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);display:grid;place-items:center;font:800 5vmin system-ui;font-style:normal;transition:.2s}
.o i.cur{border-color:var(--ac);box-shadow:0 0 0 .8vmin color-mix(in srgb,var(--ac) 25%,transparent)}.o i.f{animation:pop .25s}.ok .o i{border-color:#22a565;color:#22a565}
@keyframes pop{from{transform:scale(.8)}}</style>
<script>const I=[...document.querySelectorAll('.o i')],o=document.querySelector('.o').parentNode,D='482915';let n=0;
setInterval(()=>{n=n>9?0:n+1;const v=Math.min(n,6);I.forEach((e,k)=>{e.textContent=k<v?D[k]:'';e.classList.toggle('cur',k===v);e.classList.toggle('f',k===v-1)});o.classList.toggle('ok',v===6)},450)<\/script>`},
{title:'범위 슬라이더',tags:['입력·폼'],code:`<div class=w><div class=rs><b class=bb>50</b><i class=fl></i><i class=th></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.rs{position:relative;width:60vmin;height:1.6vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 15%,transparent);--v:50}.fl{position:absolute;left:0;top:0;bottom:0;width:calc(var(--v)*1%);border-radius:99px;background:var(--ac)}
.th{position:absolute;top:50%;left:calc(var(--v)*1%);width:5vmin;height:5vmin;margin:-2.5vmin;border-radius:50%;background:#fff;box-shadow:0 0 0 .8vmin var(--ac)}
.bb{position:absolute;bottom:4.5vmin;left:calc(var(--v)*1%);transform:translateX(-50%);padding:.8vmin 1.8vmin;border-radius:1vmin;background:var(--ac);color:#fff;font-size:2.6vmin}</style>
<script>const r=document.querySelector('.rs'),b=r.querySelector('.bb');setInterval(()=>{const v=Math.round(50+45*Math.sin(Date.now()/900));r.style.setProperty('--v',v);b.textContent=v},16)<\/script>`},
{title:'파일 끌어다 올리기',tags:['입력·폼'],code:`<div class=w><div class=dz><b>⬆</b><p>파일을 여기로 끌어다 놓으세요</p><i class=pg></i></div><i class=fi>📄</i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.dz{position:relative;width:60vmin;height:36vmin;border-radius:3vmin;border:.6vmin dashed color-mix(in srgb,var(--fg) 30%,transparent);display:grid;place-items:center;align-content:center;gap:1vmin;animation:z 5s infinite}
.dz b{font-size:7vmin;color:var(--ac)}.dz p{margin:0;opacity:.7;font-size:2.6vmin}
.pg{position:absolute;left:4vmin;right:4vmin;bottom:4vmin;height:1.4vmin;border-radius:99px;background:var(--ac);transform-origin:left;animation:pg 5s infinite}
.fi{position:absolute;font-size:8vmin;font-style:normal;animation:fi 5s cubic-bezier(.5,0,.2,1) infinite}
@keyframes fi{0%{transform:translate(30vmin,-28vmin) rotate(12deg);opacity:0}10%{opacity:1}35%{transform:none;opacity:1}42%,100%{transform:scale(.4);opacity:0}}
@keyframes z{0%,20%,95%,100%{border-color:color-mix(in srgb,var(--fg) 30%,transparent);background:none}25%,40%{border-color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent)}}
@keyframes pg{0%,42%{transform:scaleX(0);opacity:1}75%,90%{transform:none;opacity:1}100%{transform:none;opacity:0}}</style>`},
{title:'단계별 폼',tags:['입력·폼'],code:`<div class=w><div class=st><b>1</b><i class=l1></i><b class=b2>2</b><i class=l2></i><b class=b3>3</b></div><div class=pn><div class=tr><section><h4>기본 정보</h4><u></u><u></u></section><section><h4>연락처</h4><u></u><u></u></section><section><h4>확인</h4><p>✓ 가입 완료</p></section></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.st{display:flex;align-items:center;margin:5vmin 8vmin}.st b{flex:none;width:7vmin;height:7vmin;border-radius:50%;display:grid;place-items:center;background:var(--ac);color:#fff}
.st .b2{animation:b2 6s infinite}.st .b3{animation:b3 6s infinite}.st i{position:relative;flex:1;height:.8vmin;background:color-mix(in srgb,var(--fg) 15%,transparent)}.st i::after{content:'';position:absolute;inset:0;background:var(--ac);transform-origin:left}
.l1::after{animation:l1 6s infinite}.l2::after{animation:l2 6s infinite}
@keyframes b2{0%,30%,100%{background:color-mix(in srgb,var(--fg) 15%,transparent);color:var(--fg)}33%,97%{background:var(--ac);color:#fff}}@keyframes b3{0%,63%,100%{background:color-mix(in srgb,var(--fg) 15%,transparent);color:var(--fg)}66%,97%{background:var(--ac);color:#fff}}
@keyframes l1{0%,25%,100%{transform:scaleX(0)}33%,97%{transform:none}}@keyframes l2{0%,58%,100%{transform:scaleX(0)}66%,97%{transform:none}}
.pn{overflow:hidden;margin:0 8vmin}.tr{display:flex;width:300%;animation:tp 6s cubic-bezier(.6,0,.2,1) infinite}.tr section{flex:1;display:grid;gap:2vmin;align-content:start}.tr h4{margin:0}
.tr u{display:block;height:6vmin;border-radius:1.4vmin;border:2px solid color-mix(in srgb,var(--fg) 20%,transparent)}.tr p{margin:0;color:#22a565;font-size:5vmin}
@keyframes tp{0%,28%{transform:none}33%,61%{transform:translateX(-33.333%)}66%,95%{transform:translateX(-66.666%)}100%{transform:none}}</style>`},
{title:'검색창 확장',tags:['입력·폼'],code:`<div class=w><div class=sb><b>⌕</b><span>검색어를 입력하세요</span></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:start end;padding:5vmin}.sb{display:flex;align-items:center;gap:1vmin;height:9vmin;width:9vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 10%,transparent);overflow:hidden;animation:e 4s cubic-bezier(.5,0,.2,1) infinite}
.sb b{flex:none;width:9vmin;text-align:center;font-size:4.4vmin}.sb span{white-space:nowrap;font-weight:500;animation:t 4s infinite}
@keyframes e{0%,15%,85%,100%{width:9vmin;box-shadow:none}35%,70%{width:60vmin;box-shadow:0 0 0 .6vmin var(--ac)}}
@keyframes t{0%,30%,80%,100%{opacity:0}40%,70%{opacity:.5}}</style>`},
{title:'별점 평가',tags:['입력·폼'],code:`<div class=w><div><div class=sr><i>★</i><i>★</i><i>★</i><i>★</i><i>★</i></div><p class=lb>별점을 남겨 주세요</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.sr{display:flex;gap:1.6vmin;font-size:10vmin}.sr i{font-style:normal;color:color-mix(in srgb,var(--fg) 20%,transparent);transition:color .2s}.sr i.on{color:#ffc53d;animation:pop .35s cubic-bezier(.3,1.8,.5,1)}
.lb{text-align:center;opacity:.75;margin:1vmin 0 0}@keyframes pop{from{transform:scale(.5)}}</style>
<script>const S=[...document.querySelectorAll('.sr i')],lb=document.querySelector('.lb'),L=['별점을 남겨 주세요','별로예요','그저 그래요','괜찮아요','좋아요'];let n=0;
setInterval(()=>{n=n>=7?0:n+1;const v=Math.min(n,4);S.forEach((s,k)=>s.classList.toggle('on',k<v));lb.textContent=L[v]},500)<\/script>`},
{title:'비밀번호 강도 표시',tags:['입력·폼'],code:`<div class=w><div class=f><div class=in><span class=v></span><u>👁</u></div><div class=bars><i></i><i></i><i></i><i></i></div><p class=lb></p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.f{width:58vmin}.in{display:flex;justify-content:space-between;align-items:center;height:9vmin;padding:0 3vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);font:700 3.4vmin ui-monospace,monospace}.in u{text-decoration:none;opacity:.4}.in u.on{opacity:1}
.bars{display:flex;gap:1.2vmin;margin-top:2vmin}.bars i{flex:1;height:1.2vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 15%,transparent);transition:background .3s}.lb{margin:1.4vmin 0 0;font-size:2.6vmin;min-height:3vmin}</style>
<script>const P='Ab3$xyz9!',C=['#ff4d4f','#fa8c16','#fadb14','#22a565'],N=['약함','보통','좋음','강함'],v=document.querySelector('.v'),u=document.querySelector('u'),B=[...document.querySelectorAll('.bars i')],lb=document.querySelector('.lb');let n=0;
setInterval(()=>{n=n>14?0:n+1;const k=Math.min(n,P.length),s=k?Math.min(4,Math.ceil(k/2.3)):0,show=n>10&&n<14;u.classList.toggle('on',show);v.textContent=show?P.slice(0,k):'•'.repeat(k);
B.forEach((b,i)=>b.style.background=i<s?C[s-1]:'');lb.textContent=s?'강도: '+N[s-1]:'';lb.style.color=s?C[s-1]:''},300)<\/script>`},
{title:'날짜 선택',tags:['입력·폼'],code:`<div class=w><div class=dp><div class=in>📅 <span class=v>날짜 선택</span></div><div class=cal><h5>2026년 12월</h5><div class=wk><i>일</i><i>월</i><i>화</i><i>수</i><i>목</i><i>금</i><i>토</i></div><div class=g></div></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:start center;padding-top:4vmin}.dp{width:50vmin}.in{padding:2vmin 3vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent)}
.cal{margin-top:1vmin;padding:2vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);transform-origin:top;animation:op 5s cubic-bezier(.2,.9,.3,1) infinite}.cal h5{margin:0 0 1vmin;font-size:2.6vmin;text-align:center}
.wk,.g{display:grid;grid-template-columns:repeat(7,1fr);gap:.4vmin;font-size:2.2vmin;text-align:center}.wk{opacity:.5;margin-bottom:.6vmin}.cal i{font-style:normal;padding:.8vmin 0;border-radius:1vmin}.g i.on{background:var(--ac);color:#fff}
@keyframes op{0%,8%,80%,100%{opacity:0;transform:scaleY(.7)}18%,72%{opacity:1;transform:none}}</style>
<script>const g=document.querySelector('.g'),v=document.querySelector('.v');for(let i=0;i<35;i++){const d=document.createElement('i'),n=i-1;d.textContent=n>0&&n<=31?n:'';g.append(d)}
const D=[...g.children];let t=0;setInterval(()=>{t=(t+1)%50;const day=t>=10&&t<=36?Math.min(24,3+Math.floor((t-10)*.8)):-1;D.forEach(e=>e.classList.toggle('on',+e.textContent===day));v.textContent=t>=36&&t<48?'2026.12.24 (목)':'날짜 선택'},100)<\/script>`},
{title:'로딩 버튼',tags:['버튼'],code:`<div class=w><button class=lb><span>결제하기</span></button></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.lb{position:relative;width:44vmin;height:11vmin;border:0;border-radius:99px;background:var(--ac);color:#fff;font:800 3.4vmin system-ui;transition:width .4s cubic-bezier(.5,0,.2,1),background .3s}
.lb span{transition:opacity .2s}.lb::after{content:'';position:absolute;left:50%;top:50%;width:5vmin;height:5vmin;margin:-2.5vmin;border-radius:50%;border:.7vmin solid rgba(255,255,255,.35);border-top-color:#fff;box-sizing:border-box;opacity:0;animation:r .7s linear infinite}
.ld,.ok{width:11vmin}.ld span,.ok span{opacity:0}.ld::after{opacity:1}.ok{background:#22a565}.ok::before{content:'✓';position:absolute;inset:0;display:grid;place-items:center;font-size:5vmin}
@keyframes r{to{transform:rotate(1turn)}}</style>
<script>const b=document.querySelector('.lb'),S=['','','ld','ld','ld','ok','ok'];let k=0;setInterval(()=>{b.className='lb '+S[k++%S.length]},600)<\/script>`},
{title:'버튼 눌림 효과',tags:['버튼'],code:`<div class=w><button class=b1>Scale</button><button class=b2>Push</button></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:flex;align-items:center;justify-content:center;gap:10vmin}button{border:0;font:800 3.4vmin system-ui;cursor:pointer;padding:3vmin 6vmin;border-radius:2vmin}
.b1{background:var(--ac);color:#fff;transition:transform .12s}.b1:active,.b1.p{transform:scale(.9)}
.b2{background:#ffc53d;color:#222;box-shadow:0 1.6vmin 0 #b8860b;transition:transform .1s,box-shadow .1s}.b2:active,.b2.p{transform:translateY(1.4vmin);box-shadow:0 .2vmin 0 #b8860b}</style>
<script>const B=document.querySelectorAll('button');let k=0;setInterval(()=>{const b=B[k++%2];b.classList.add('p');setTimeout(()=>b.classList.remove('p'),220)},700)<\/script>`},
{title:'세그먼트 토글',tags:['버튼'],code:`<div class=w><div class=sg><u></u><b>일</b><b>주</b><b>월</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.sg{position:relative;display:grid;grid-template-columns:repeat(3,16vmin);padding:1vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 10%,transparent)}.sg b{position:relative;z-index:1;text-align:center;padding:2vmin 0}
.sg u{position:absolute;top:1vmin;bottom:1vmin;left:1vmin;width:16vmin;border-radius:99px;background:var(--ac);box-shadow:0 .6vmin 2vmin rgba(0,0,0,.35);animation:m 6s cubic-bezier(.5,0,.2,1) infinite}
@keyframes m{0%,28%{transform:none}33%,61%{transform:translateX(16vmin)}66%,95%{transform:translateX(32vmin)}100%{transform:none}}</style>`},
{title:'테두리 빛 도는 버튼',tags:['버튼'],code:`<div class=w><span class=wr><i class=gl></i><button class=gb>Get started →</button></span></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
@property --a{syntax:'<angle>';initial-value:0deg;inherits:true}
.wr{position:relative;display:inline-block;--a:0deg;animation:s 2.4s linear infinite}
.gl{position:absolute;inset:-.4vmin;border-radius:99px;background:conic-gradient(from var(--a),transparent 0 55%,var(--ac) 78%,#ff6b9d 90%,transparent);filter:blur(2.4vmin);opacity:.8}
.gb{position:relative;padding:3.4vmin 7vmin;border:.6vmin solid transparent;border-radius:99px;font:800 3.4vmin system-ui;color:var(--fg);background:linear-gradient(var(--bg),var(--bg)) padding-box,conic-gradient(from var(--a),color-mix(in srgb,var(--fg) 15%,transparent) 0 55%,var(--ac) 78%,#ff6b9d 90%,color-mix(in srgb,var(--fg) 15%,transparent)) border-box}
@keyframes s{to{--a:360deg}}</style>`},
{title:'쉬머 버튼',tags:['버튼'],code:`<div class=w><button class=sh>업그레이드 ✦</button></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.sh{position:relative;overflow:hidden;padding:3.4vmin 7vmin;border:0;border-radius:2vmin;background:var(--ac);color:#fff;font:800 3.4vmin system-ui}
.sh::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:s 2.2s ease-in-out infinite}
@keyframes s{0%,30%{left:-60%}70%,100%{left:130%}}</style>`},
{title:'필터 칩',tags:['버튼'],code:`<div class=w><div><div class=cp><b class=on>전체</b><b>디자인</b><b>개발</b><b>마케팅</b><b>기획</b><b>운영</b></div><p class=ct>결과 128개</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.cp{display:flex;flex-wrap:wrap;gap:1.6vmin;max-width:70vmin;justify-content:center}.cp b{padding:1.6vmin 3vmin;border-radius:99px;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);font-size:2.8vmin;transition:.25s}
.cp b.on{background:var(--ac);border-color:var(--ac);color:#fff}.cp b.on::before{content:'✓ '}.ct{text-align:center;opacity:.6;margin-top:3vmin}</style>
<script>const C=[...document.querySelectorAll('.cp b')],ct=document.querySelector('.ct'),Q=[1,2,4,2,1,0];let k=0;
setInterval(()=>{const i=Q[k++%Q.length];if(i===0)C.forEach((c,j)=>c.classList.toggle('on',j===0));else{C[0].classList.remove('on');C[i].classList.toggle('on')}
const n=C.filter(c=>c.classList.contains('on')).length;ct.textContent='결과 '+(C[0].classList.contains('on')?128:n*23)+'개'},900)<\/script>`},
{title:'메가 메뉴',tags:['메뉴'],code:`<div class=w><nav class=tn><b>LOGO</b><span class=hv>제품 ▾</span><span>가격</span><span>회사</span></nav><div class=mm><div><h5>플랫폼</h5><i></i><i></i><i></i></div><div><h5>솔루션</h5><i></i><i></i><i></i></div><div><h5>자료</h5><i></i><i></i></div><div class=ft></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.tn{display:flex;gap:5vmin;align-items:center;padding:3vmin 5vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}.tn b{color:var(--ac);margin-right:3vmin}.hv{animation:hc 5s infinite}
.mm{position:absolute;left:3vmin;right:3vmin;top:11vmin;display:grid;grid-template-columns:1fr 1fr 1fr 1.3fr;gap:3vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);transform-origin:top;animation:op 5s cubic-bezier(.2,.9,.3,1) infinite}
.mm h5{margin:0 0 2vmin;font-size:2.6vmin;opacity:.6}.mm i{display:block;height:2.4vmin;margin-bottom:1.8vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.mm i:nth-of-type(2n){width:70%}.ft{border-radius:1.6vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));min-height:20vmin}
@keyframes op{0%,10%,85%,100%{opacity:0;transform:translateY(-2vmin) scaleY(.95)}22%,75%{opacity:1;transform:none}}@keyframes hc{0%,10%,85%,100%{color:inherit}22%,75%{color:var(--ac)}}</style>`},
{title:'커맨드 팔레트',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><i class=s></i><div class=cm><div class=q>⌕ <span class=t></span><kbd>⌘K</kbd></div><p>📄 새 문서 만들기</p><p>⚙ 설정 열기</p><p>🌙 다크 모드 전환</p><p>⚙ 설정 초기화</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.s{position:absolute;inset:0;background:rgba(0,0,0,.55);animation:sf 5s infinite}
.cm{position:absolute;left:50%;top:9vmin;width:62vmin;margin-left:-31vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);overflow:hidden;animation:dp 5s cubic-bezier(.3,1.3,.5,1) infinite}
.q{display:flex;gap:2vmin;align-items:center;padding:2.6vmin 3vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}.q .t{flex:1}.q .t::after{content:'';display:inline-block;width:.4vmin;height:3.4vmin;background:var(--ac);vertical-align:middle;animation:bl .8s steps(1) infinite}
kbd{font:600 2vmin ui-monospace,monospace;padding:.4vmin 1vmin;border-radius:.8vmin;border:1px solid color-mix(in srgb,var(--fg) 25%,transparent);opacity:.7}
.cm p{margin:.8vmin;padding:1.8vmin 2.4vmin;border-radius:1.2vmin;font-size:2.8vmin}.cm p.on{background:color-mix(in srgb,var(--ac) 25%,transparent)}
@keyframes sf{0%,10%,88%,100%{opacity:0}20%,80%{opacity:1}}@keyframes dp{0%,10%,88%,100%{opacity:0;transform:scale(.95) translateY(-2vmin)}22%,80%{opacity:1;transform:none}}@keyframes bl{50%{opacity:0}}</style>
<script>const t=document.querySelector('.t'),P=[...document.querySelectorAll('.cm p')],Q='설정';let n=0;
setInterval(()=>{n=(n+1)%25;const k=Math.max(0,Math.min(2,Math.floor((n-5)/2)));t.firstChild?t.firstChild.data=Q.slice(0,k):t.append(Q.slice(0,k));
P.forEach(p=>p.style.display=!k||p.textContent.includes(Q.slice(0,k))?'':'none');const v=P.filter(p=>!p.style.display);P.forEach(p=>p.classList.toggle('on',p===v[0]))},200)<\/script>`},
{title:'우클릭 메뉴',tags:['메뉴'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><div class=cx><p>복사</p><p>붙여넣기</p><hr><p>이름 바꾸기</p><p class=dl>삭제</p></div><i class=cur></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.cx{position:absolute;left:46%;top:38%;width:30vmin;padding:1vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);transform-origin:top left;animation:op 4s cubic-bezier(.2,.9,.3,1) infinite}
.cx p{margin:0;padding:1.4vmin 2vmin;border-radius:1vmin;font-size:2.6vmin}.cx p:nth-child(2){animation:hl 4s infinite}.dl{color:#ff4d4f}.cx hr{border:0;border-top:1px solid color-mix(in srgb,var(--fg) 15%,transparent);margin:.8vmin 0}
.cur{position:absolute;left:46%;top:38%;width:3.4vmin;height:3.4vmin;background:var(--fg);clip-path:polygon(0 0,0 85%,25% 65%,45% 100%,58% 94%,40% 60%,75% 60%);animation:cu 4s cubic-bezier(.5,0,.2,1) infinite}
@keyframes cu{0%{transform:translate(-20vmin,10vmin)}20%,40%{transform:none}55%,85%{transform:translate(8vmin,7vmin)}100%{transform:translate(-20vmin,10vmin)}}
@keyframes op{0%,22%,85%,100%{opacity:0;transform:scale(.85)}30%,78%{opacity:1;transform:none}}@keyframes hl{0%,50%,85%,100%{background:none}55%,80%{background:color-mix(in srgb,var(--ac) 30%,transparent)}}</style>`},
{title:'브레드크럼',tags:['메뉴'],code:`<div class=w><div><nav class=bc></nav><h2 class=tt></h2></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.bc{display:flex;align-items:center;gap:1.4vmin;font-size:3vmin}.bc a{opacity:.6;animation:in .35s ease-out}.bc a:last-child{opacity:1;color:var(--ac)}.bc span{opacity:.4}.tt{margin:3vmin 0 0;font:900 7vmin system-ui}
@keyframes in{from{opacity:0;transform:translateX(-2vmin)}}</style>
<script>const P=['홈','전자기기','노트북','울트라북'],bc=document.querySelector('.bc'),tt=document.querySelector('.tt');let n=1,d=1;
const f=()=>{bc.innerHTML=P.slice(0,n).map(p=>'<a>'+p+'</a>').join('<span>›</span>');tt.textContent=P[n-1]};f();setInterval(()=>{n+=d;if(n>=4||n<=1)d=-d;f()},900)<\/script>`},
{title:'페이지네이션',tags:['메뉴'],code:`<div class=w><div class=pg></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.pg{display:flex;gap:1.2vmin}.pg b{min-width:7vmin;height:7vmin;padding:0 1vmin;box-sizing:border-box;display:grid;place-items:center;border-radius:1.4vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);font-size:2.8vmin;transition:.25s}
.pg b.on{background:var(--ac);color:#fff;transform:translateY(-.6vmin);box-shadow:0 1vmin 3vmin color-mix(in srgb,var(--ac) 40%,transparent)}.pg b.e{background:none}</style>
<script>const pg=document.querySelector('.pg');let p=1,d=1;
const R=()=>{const a=[1];if(p>3)a.push('…');for(let i=Math.max(2,p-1);i<=Math.min(9,p+1);i++)a.push(i);if(p<8)a.push('…');a.push(10);
pg.innerHTML='<b>‹</b>'+a.map(x=>'<b class="'+(x===p?'on':x==='…'?'e':'')+'">'+x+'</b>').join('')+'<b>›</b>'};R();setInterval(()=>{p+=d;if(p>=10||p<=1)d=-d;R()},700)<\/script>`},
{title:'밑줄 탭',tags:['메뉴'],code:`<div class=w><div class=tb><b>전체</b><b>인기 게시물</b><b>Q&amp;A</b><b>공지사항</b><u></u></div><div class=ls><i></i><i></i><i style="width:70%"></i><i></i><i style="width:50%"></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.ls{display:grid;gap:2.2vmin;margin-top:4vmin}.ls i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}
.w{padding:5vmin}.tb{position:relative;display:flex;gap:5vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}.tb b{padding:2vmin 0;opacity:.5;transition:opacity .3s}.tb b.on{opacity:1}
.tb u{position:absolute;bottom:-1px;left:0;height:.7vmin;border-radius:1vmin;background:var(--ac);transition:transform .4s cubic-bezier(.5,0,.2,1),width .4s cubic-bezier(.5,0,.2,1)}</style>
<script>const B=[...document.querySelectorAll('.tb b')],u=document.querySelector('.tb u');let k=0;
const go=()=>{const b=B[k++%B.length];B.forEach(x=>x.classList.toggle('on',x===b));u.style.width=b.offsetWidth+'px';u.style.transform='translateX('+b.offsetLeft+'px)'};go();setInterval(go,1200)<\/script>`},
{title:'알약 탭',tags:['메뉴'],code:`<div class=w><div class=tb><u></u><b>추천</b><b>새로 나온</b><b>할인</b><b>베스트 셀러</b></div><div class=ls><i></i><i></i><i style="width:70%"></i><i></i><i style="width:50%"></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.ls{display:grid;gap:2.2vmin;margin-top:4vmin}.ls i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}
.w{padding:5vmin}.tb{position:relative;display:inline-flex;padding:1vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 8%,transparent)}.tb b{position:relative;z-index:1;padding:1.8vmin 3.4vmin;transition:color .3s}.tb b.on{color:#fff}
.tb u{position:absolute;top:1vmin;bottom:1vmin;left:0;border-radius:99px;background:var(--ac);transition:transform .4s cubic-bezier(.5,0,.2,1),width .4s cubic-bezier(.5,0,.2,1)}</style>
<script>const B=[...document.querySelectorAll('.tb b')],u=document.querySelector('.tb u');let k=0;
const go=()=>{const b=B[k++%B.length];B.forEach(x=>x.classList.toggle('on',x===b));u.style.width=b.offsetWidth+'px';u.style.transform='translateX('+b.offsetLeft+'px)'};go();setInterval(go,1200)<\/script>`},
{title:'스크롤 탭',tags:['메뉴'],code:`<div class=w><div class=tb><div class=sc><b>전체</b><b>추천</b><b>인기</b><b>신상품</b><b>세일</b><b>패션</b><b>뷰티</b><b>가전</b><b>식품</b><b>스포츠</b><b>도서</b><b>여행</b></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.tb{width:60vmin;-webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.sc{position:relative;display:flex;gap:1.4vmin;overflow-x:auto;scrollbar-width:none;scroll-behavior:smooth;padding:1vmin 6vmin}.sc::-webkit-scrollbar{display:none}
.sc b{flex:none;padding:1.6vmin 3vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 8%,transparent);font-size:2.8vmin;transition:.3s}.sc b.on{background:var(--ac);color:#fff}</style>
<script>const s=document.querySelector('.sc'),B=[...s.children];let k=0;setInterval(()=>{k=(k+1)%B.length;B.forEach(b=>b.classList.toggle('on',b===B[k]));s.scrollTo({left:B[k].offsetLeft-s.clientWidth/2+B[k].offsetWidth/2})},900)<\/script>`},
{title:'고정 탭',tags:['메뉴'],code:`<div class=sv><div class=hd>상품 상세</div><nav class=tb><b>정보</b><b>리뷰</b><b>문의</b></nav><section><h4>정보</h4><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></section><section><h4>리뷰</h4><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></section><section><h4>문의</h4><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></section></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.hd{height:24vmin;display:grid;place-items:center;font:900 6vmin system-ui;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));color:#fff}
.tb{position:sticky;top:0;z-index:2;display:flex;background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}.tb b{flex:1;text-align:center;padding:2.4vmin 0;opacity:.55;border-bottom:.7vmin solid transparent;transition:.25s}.tb b.on{opacity:1;color:var(--ac);border-color:var(--ac)}
section h4{margin:4vmin 4vmin 0}</style>
<script>const s=document.querySelector('.sv'),B=[...s.querySelectorAll('.tb b')],S=[...s.querySelectorAll('section')],h=s.querySelector('.tb');
setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1800)+1)/2*(s.scrollHeight-s.clientHeight);const y=s.scrollTop+h.offsetHeight+10;let k=0;S.forEach((x,i)=>{if(x.offsetTop<=y)k=i});B.forEach((b,i)=>b.classList.toggle('on',i===k))},16)<\/script>`},
{title:'배지 탭',tags:['메뉴'],code:`<div class=w><div class=tb><b>받은함<em>3</em></b><b>멘션<em class=z>0</em></b><b>보관함<em class=z>0</em></b><u></u></div><div class=ls><i></i><i></i><i style="width:70%"></i><i></i><i style="width:50%"></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.ls{display:grid;gap:2.2vmin;margin-top:4vmin}.ls i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}
.w{padding:5vmin}.tb{position:relative;display:flex;gap:5vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}.tb b{display:flex;align-items:center;gap:1.4vmin;padding:2vmin 0;opacity:.5;transition:opacity .3s}.tb b.on{opacity:1}
.tb em{font-style:normal;min-width:3.8vmin;height:3.8vmin;padding:0 1vmin;box-sizing:border-box;border-radius:99px;background:#ff3b30;color:#fff;font-size:2vmin;display:grid;place-items:center}.tb em.z{display:none}.tb em.pop{animation:pop .4s cubic-bezier(.3,1.8,.5,1)}
.tb u{position:absolute;bottom:-1px;left:0;height:.7vmin;border-radius:1vmin;background:var(--ac);transition:transform .4s cubic-bezier(.5,0,.2,1),width .4s cubic-bezier(.5,0,.2,1)}@keyframes pop{from{transform:scale(0)}}</style>
<script>const B=[...document.querySelectorAll('.tb b')],E=B.map(b=>b.querySelector('em')),u=document.querySelector('.tb u');
const go=i=>{const b=B[i];B.forEach(x=>x.classList.toggle('on',x===b));u.style.width=b.offsetWidth+'px';u.style.transform='translateX('+b.offsetLeft+'px)'};
const set=(i,n)=>{E[i].textContent=n;E[i].classList.toggle('z',!n)},bump=i=>{set(i,+E[i].textContent+1);E[i].classList.remove('pop');void E[i].offsetWidth;E[i].classList.add('pop')};
const Q=[()=>go(0),()=>bump(1),()=>bump(1),()=>{go(1);set(1,0)},()=>bump(2),()=>{go(2);set(2,0)},()=>bump(1),()=>go(0)];let k=0;Q[0]();setInterval(()=>Q[++k%Q.length](),1000)<\/script>`},
{title:'세로 탭',tags:['메뉴'],code:`<div class=w><nav class=vt><u></u><b>계정</b><b>알림</b><b>보안</b><b>결제</b></nav><div class=pn><div class=tr><section><h4>계정</h4><i></i><i></i><i></i></section><section><h4>알림</h4><i></i><i></i></section><section><h4>보안</h4><i></i><i></i><i></i><i></i></section><section><h4>결제</h4><i></i><i></i></section></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.vt{position:absolute;left:0;top:0;bottom:0;width:30vmin;padding:4vmin 0;box-sizing:border-box;border-right:1px solid color-mix(in srgb,var(--fg) 15%,transparent);display:grid;align-content:start}.vt b{position:relative;z-index:1;padding:0 4vmin;height:8vmin;line-height:8vmin}
.vt u{position:absolute;left:0;right:0;top:4vmin;height:8vmin;background:color-mix(in srgb,var(--ac) 18%,transparent);border-left:.8vmin solid var(--ac);animation:k 8s cubic-bezier(.5,0,.2,1) infinite}
.pn{position:absolute;left:30vmin;right:0;top:0;bottom:0;overflow:hidden}.tr{height:400%;animation:g 8s cubic-bezier(.5,0,.2,1) infinite}
.tr section{height:25%;padding:4vmin;box-sizing:border-box;display:grid;gap:2vmin;align-content:start}.tr h4{margin:0 0 1vmin}.tr i{height:5vmin;border-radius:1.2vmin;border:2px solid color-mix(in srgb,var(--fg) 18%,transparent)}
@keyframes k{0%,20%{transform:none}25%,45%{transform:translateY(8vmin)}50%,70%{transform:translateY(16vmin)}75%,95%{transform:translateY(24vmin)}100%{transform:none}}
@keyframes g{0%,20%{transform:none}25%,45%{transform:translateY(-25%)}50%,70%{transform:translateY(-50%)}75%,95%{transform:translateY(-75%)}100%{transform:none}}</style>`},
{title:'세그먼트 하단탭 바',tags:['하단메뉴'],code:`<div class=ph><div class=c><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div><nav class=sb><b class=on>⌂<span>홈</span></b><b>⌕<span>검색</span></b><b>♡<span>찜</span></b><b>☺<span>MY</span></b></nav></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}
.sb{position:absolute;left:3vmin;right:3vmin;bottom:3vmin;display:flex;justify-content:space-between;padding:1.2vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 10%,var(--bg));box-shadow:0 1.6vmin 4vmin rgba(0,0,0,.4)}
.sb b{display:flex;align-items:center;gap:1vmin;height:7vmin;padding:0 2vmin;border-radius:99px;font-size:3.6vmin;transition:.35s cubic-bezier(.3,1.2,.5,1)}.sb span{max-width:0;overflow:hidden;white-space:nowrap;font-size:2.4vmin;transition:max-width .35s}
.sb b.on{background:var(--ac);color:#fff}.sb b.on span{max-width:12vmin}</style>
<script>const B=[...document.querySelectorAll('.sb b')];let k=0;setInterval(()=>{k=(k+1)%4;B.forEach((b,i)=>b.classList.toggle('on',i===k))},1200)<\/script>`},
{title:'하단 고정 구매 바',tags:['하단메뉴'],code:`<div class=ph><div class=sc><div class=im></div><div class="c st"><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div></div><div class=cta><div><small>판매가</small><b>39,000원</b></div><a>구매하기</a></div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}
.sc{position:absolute;inset:0;overflow:auto;scrollbar-width:none}.sc::-webkit-scrollbar{display:none}.st{position:static!important;padding-bottom:18vmin}.im{height:34vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}
.cta{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:2vmin;padding:2.4vmin 3vmin;background:var(--bg);border-top:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 -1vmin 3vmin rgba(0,0,0,.3);animation:up 6s cubic-bezier(.2,.9,.3,1) infinite}
.cta small{display:block;opacity:.6;font-size:2vmin}.cta a{padding:2vmin 4vmin;border-radius:1.4vmin;background:var(--ac);color:#fff;animation:pu 1.6s infinite}
@keyframes up{0%,8%{transform:translateY(100%)}18%,100%{transform:none}}@keyframes pu{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ac) 60%,transparent)}70%,100%{box-shadow:0 0 0 2vmin transparent}}</style>
<script>const s=document.querySelector('.sc');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1500)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'밀어서 삭제',tags:['하단메뉴'],code:`<div class=ph><div class=ls><div class=row><div class=act>삭제</div><div class=fr>📩 회의 일정 안내</div></div><div class=row><div class=act>삭제</div><div class=fr>📩 주문하신 상품이 발송되었습니다</div></div><div class=row><div class=act>삭제</div><div class=fr>📩 이번 주 뉴스레터</div></div><div class=row><div class=act>삭제</div><div class=fr>📩 비밀번호 변경 알림</div></div></div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.ls{padding:3vmin 0}.row{position:relative;height:10vmin;overflow:hidden;border-bottom:1px solid color-mix(in srgb,var(--fg) 12%,transparent)}.act{position:absolute;right:0;top:0;bottom:0;width:16vmin;display:grid;place-items:center;background:#ff3b30;color:#fff;font-size:2.6vmin}
.fr{position:absolute;inset:0;display:flex;align-items:center;padding:0 3vmin;background:var(--bg);font-size:2.4vmin;white-space:nowrap}
.row:nth-child(2){animation:col 5s infinite}.row:nth-child(2) .fr{animation:sw 5s cubic-bezier(.3,.9,.3,1) infinite}
@keyframes sw{0%,15%{transform:none}35%,55%{transform:translateX(-16vmin)}70%,100%{transform:translateX(-110%)}}@keyframes col{0%,70%{height:10vmin}82%,99%{height:0}100%{height:10vmin}}</style>`},
{title:'당겨서 새로고침',tags:['하단메뉴'],code:`<div class=ph><div class=rf><i></i></div><div class=ct><div class=c><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div></div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}
.rf{position:absolute;top:3vmin;left:50%;width:7vmin;height:7vmin;margin-left:-3.5vmin;border-radius:50%;background:color-mix(in srgb,var(--fg) 10%,var(--bg));display:grid;place-items:center;animation:rf 4s infinite}
.rf i{width:4vmin;height:4vmin;border-radius:50%;border:.6vmin solid color-mix(in srgb,var(--ac) 30%,transparent);border-top-color:var(--ac);box-sizing:border-box;animation:ri 4s linear infinite}
.ct{position:absolute;inset:0;background:var(--bg);animation:pl 4s cubic-bezier(.3,.9,.3,1) infinite}
@keyframes pl{0%,10%{transform:none}30%{transform:translateY(16vmin)}38%,70%{transform:translateY(12vmin)}85%,100%{transform:none}}
@keyframes rf{0%,10%{opacity:0;transform:scale(.5)}30%,70%{opacity:1;transform:none}85%,100%{opacity:0;transform:scale(.5)}}
@keyframes ri{0%{transform:none}30%{transform:rotate(270deg)}70%,100%{transform:rotate(1000deg)}}</style>`},
{title:'메이슨리 그리드',tags:['화면 구성'],code:`<div class=w><div class=ms><i style="height:18vmin;animation-delay:0.00s"></i><i style="height:26vmin;animation-delay:0.06s"></i><i style="height:14vmin;animation-delay:0.12s"></i><i style="height:22vmin;animation-delay:0.18s"></i><i style="height:30vmin;animation-delay:0.24s"></i><i style="height:16vmin;animation-delay:0.30s"></i><i style="height:24vmin;animation-delay:0.36s"></i><i style="height:12vmin;animation-delay:0.42s"></i><i style="height:20vmin;animation-delay:0.48s"></i><i style="height:28vmin;animation-delay:0.54s"></i><i style="height:15vmin;animation-delay:0.60s"></i><i style="height:22vmin;animation-delay:0.66s"></i><i style="height:18vmin;animation-delay:0.72s"></i><i style="height:26vmin;animation-delay:0.78s"></i><i style="height:14vmin;animation-delay:0.84s"></i><i style="height:20vmin;animation-delay:0.90s"></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.ms{columns:4;column-gap:2vmin;padding:3vmin}.ms i{display:block;break-inside:avoid;margin-bottom:2vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 14%,transparent);animation:in 6s infinite both}
.ms i:nth-child(3n+1){background:color-mix(in srgb,var(--ac) 70%,transparent)}.ms i:nth-child(4n){background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}
@keyframes in{0%{opacity:0;transform:translateY(4vmin)}10%,90%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'가격표',tags:['화면 구성'],code:`<div class=w><div class=tg><u></u><b>월간</b><b>연간 -20%</b></div><div class=pr><div class=pc><h5>Basic</h5><p class=pz data-m=9900></p><i></i><i></i><a>선택</a></div><div class="pc hot"><h5>Pro</h5><p class=pz data-m=19900></p><i></i><i></i><i></i><a>선택</a></div><div class=pc><h5>Team</h5><p class=pz data-m=49900></p><i></i><i></i><a>선택</a></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;align-content:center;gap:4vmin}.tg{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:.8vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 10%,transparent);font-size:2.6vmin}.tg b{position:relative;z-index:1;padding:1.4vmin 3vmin;text-align:center;transition:color .3s}
.tg u{position:absolute;top:.8vmin;bottom:.8vmin;left:.8vmin;width:calc(50% - .8vmin);border-radius:99px;background:var(--ac);transition:transform .35s cubic-bezier(.5,0,.2,1)}.y .tg u{transform:translateX(100%)}
.pr{display:grid;grid-template-columns:repeat(3,25vmin);gap:3vmin;align-items:center}.pc{padding:3vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 7%,transparent);display:grid;gap:1.6vmin}.pc h5{margin:0;font-size:2.8vmin}
.pc.hot{background:var(--ac);color:#fff;transform:scale(1.08);box-shadow:0 3vmin 6vmin color-mix(in srgb,var(--ac) 40%,transparent)}.pc.hot::before{content:'추천';justify-self:start;font-size:2vmin;padding:.4vmin 1.4vmin;border-radius:99px;background:#fff;color:var(--ac)}
.pz{margin:0;font:900 4.4vmin system-ui}.pz small{font-size:2vmin;opacity:.7}.pz.fl{animation:fl .4s}@keyframes fl{from{opacity:0;transform:translateY(-2vmin)}}
.pc i{height:2vmin;border-radius:1vmin;background:currentColor;opacity:.2}.pc a{text-align:center;padding:1.4vmin;border-radius:1.2vmin;background:color-mix(in srgb,var(--fg) 15%,transparent);font-size:2.6vmin}.pc.hot a{background:#fff;color:var(--ac)}</style>
<script>const w=document.querySelector('.w'),Z=[...document.querySelectorAll('.pz')];let y=0;
const f=()=>{w.classList.toggle('y',y);Z.forEach(z=>{const m=+z.dataset.m,v=y?Math.round(m*.8/100)*100:m;z.innerHTML=v.toLocaleString()+'<small>원/월</small>';z.classList.remove('fl');void z.offsetWidth;z.classList.add('fl')})};f();setInterval(()=>{y=!y;f()},2000)<\/script>`},
{title:'기능 소개 3단',tags:['화면 구성'],code:`<div class=w><h3>왜 우리 서비스인가요?</h3><div class=fs><div><b>⚡</b><h5>빠른 속도</h5><i></i><i></i></div><div><b>🔒</b><h5>안전한 보관</h5><i></i><i></i></div><div><b>🤝</b><h5>쉬운 협업</h5><i></i><i></i></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{padding:6vmin;display:grid;align-content:center;gap:4vmin;text-align:center}h3{margin:0;font-size:5vmin}
.fs{display:grid;grid-template-columns:repeat(3,1fr);gap:3vmin}.fs div{padding:3vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 6%,transparent);display:grid;gap:1.4vmin;justify-items:center;animation:in 6s infinite both}
.fs b{width:10vmin;height:10vmin;border-radius:3vmin;display:grid;place-items:center;background:color-mix(in srgb,var(--ac) 25%,transparent);font-size:5vmin;animation:pop 6s cubic-bezier(.3,1.8,.5,1) infinite both}.fs h5{margin:0;font-size:3vmin}
.fs i{width:80%;height:2vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.fs i+i{width:55%}
.fs div:nth-child(2),.fs div:nth-child(2) b{animation-delay:.15s}.fs div:nth-child(3),.fs div:nth-child(3) b{animation-delay:.3s}
@keyframes in{0%{opacity:0;transform:translateY(5vmin)}12%,88%{opacity:1;transform:none}100%{opacity:0}}@keyframes pop{0%,8%{transform:scale(0)}18%,88%{transform:none}100%{transform:scale(0)}}</style>`},
{title:'지그재그 배치',tags:['화면 구성'],code:`<div class=sv><div class=row><div class=im></div><div class=tx><h4>01 핵심 기능</h4><i></i><i></i><i></i></div></div><div class=row><div class=im></div><div class=tx><h4>02 핵심 기능</h4><i></i><i></i><i></i></div></div><div class=row><div class=im></div><div class=tx><h4>03 핵심 기능</h4><i></i><i></i><i></i></div></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.row{display:grid;grid-template-columns:1fr 1fr;gap:5vmin;align-items:center;padding:5vmin 6vmin}.row:nth-child(even) .im{order:2}
.im{height:30vmin;border-radius:3vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));animation:l linear both;animation-timeline:view();animation-range:entry 0% cover 40%}.row:nth-child(even) .im{animation-name:r}
.tx{display:grid;gap:2vmin}.tx h4{margin:0;font-size:4vmin}.tx i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.tx i:last-child{width:60%}
@keyframes l{from{opacity:0;transform:translateX(-10vmin)}}@keyframes r{from{opacity:0;transform:translateX(10vmin)}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1800)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'푸터',tags:['화면 구성'],code:`<div class=sv><main><i></i><i></i><i></i><i></i><i></i><i></i></main><footer><div class=cols><div><b>LOGO</b><i></i></div><div><b>제품</b><i></i><i></i><i></i></div><div><b>회사</b><i></i><i></i></div><div><b>지원</b><i></i><i></i><i></i></div></div><p>© 2026 Company · 이용약관 · 개인정보처리방침</p></footer></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
main{position:relative;z-index:1;background:var(--bg);padding:5vmin;display:grid;gap:3vmin;border-radius:0 0 4vmin 4vmin;box-shadow:0 2vmin 5vmin rgba(0,0,0,.4)}main i{height:14vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent)}main i:first-child{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}
footer{position:sticky;bottom:0;padding:5vmin;background:color-mix(in srgb,var(--ac) 22%,var(--bg))}.cols{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:3vmin}.cols b{display:block;margin-bottom:1.6vmin}.cols div:first-child b{color:var(--ac)}
.cols i{display:block;height:2vmin;width:70%;margin-bottom:1.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 20%,transparent)}footer p{margin:4vmin 0 0;font-size:2.2vmin;opacity:.6}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1800)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'쿠키 동의 바',tags:['팝업·알림'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><div class=ck><span>🍪 더 나은 경험을 위해 쿠키를 사용합니다.</span><b>거절</b><b class=ok>모두 동의</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.ck{position:absolute;left:3vmin;right:3vmin;bottom:3vmin;display:flex;align-items:center;gap:2vmin;padding:2.4vmin 3vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);font-size:2.6vmin;animation:u 5s cubic-bezier(.2,.9,.3,1) infinite}.ck span{flex:1}
.ck b{padding:1.4vmin 2.6vmin;border-radius:1.2vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}.ck .ok{background:var(--ac);color:#fff;animation:pr 5s infinite}
@keyframes u{0%,10%{transform:translateY(150%)}22%,70%{transform:none}82%,100%{transform:translateY(150%)}}@keyframes pr{0%,62%,70%,100%{transform:none}66%{transform:scale(.88)}}</style>`},
{title:'온보딩 투어',tags:['팝업·알림'],code:`<div class=w><header><b>LOGO</b><span class=t1>⌕ 검색</span><span class=t2>＋ 새 글</span><span class=t3>☺</span></header><div class="c sh"><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><i class=hl></i><div class=tip><b class=st></b><p></p><a>다음</a></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
header{display:flex;gap:3vmin;align-items:center;padding:3vmin 4vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}header b{margin-right:auto;color:var(--ac)}header span{padding:1.2vmin 2.4vmin;border-radius:1.2vmin;background:color-mix(in srgb,var(--fg) 10%,transparent);font-size:2.6vmin}.sh{top:12vmin}
.hl{position:absolute;left:0;top:0;border-radius:1.6vmin;box-shadow:0 0 0 200vmax rgba(0,0,0,.6);transition:all .5s cubic-bezier(.5,0,.2,1);pointer-events:none}
.tip{position:absolute;left:0;top:0;width:40vmin;padding:2.4vmin;box-sizing:border-box;border-radius:1.6vmin;background:var(--fg);color:var(--bg);font-size:2.4vmin;transition:all .5s cubic-bezier(.5,0,.2,1);display:grid;gap:1vmin}.tip p{margin:0}.tip .st{opacity:.6;font-size:2vmin}
.tip a{justify-self:end;padding:.8vmin 2vmin;border-radius:1vmin;background:var(--ac);color:#fff}</style>
<script>const w=document.querySelector('.w'),hl=w.querySelector('.hl'),tip=w.querySelector('.tip'),T=[['.t1','검색은 여기서 할 수 있어요'],['.t2','새 글은 이 버튼으로 시작해요'],['.t3','내 정보와 설정은 여기에 있어요']];let k=0;
const go=()=>{const[s,m]=T[k%3],e=w.querySelector(s),o=w.getBoundingClientRect(),r=e.getBoundingClientRect(),x=r.left-o.left-6,y=r.top-o.top-6;
Object.assign(hl.style,{left:x+'px',top:y+'px',width:r.width+12+'px',height:r.height+12+'px'});tip.style.left=Math.max(10,Math.min(x,o.width-tip.offsetWidth-10))+'px';tip.style.top=y+r.height+24+'px';
tip.querySelector('.st').textContent=(k%3+1)+' / 3';tip.querySelector('p').textContent=m;k++};setTimeout(go,100);setInterval(go,1800)<\/script>`},
{title:'사이드 패널',tags:['팝업·알림'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><i class=s></i><aside><div class=hd><b>주문 상세</b><u>✕</u></div><div class=im></div><i></i><i></i><i style="width:60%"></i><a>확인</a></aside></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.s{position:absolute;inset:0;background:rgba(0,0,0,.45);animation:s 4.5s infinite}
aside{position:absolute;top:0;right:0;bottom:0;width:44%;padding:4vmin;box-sizing:border-box;display:grid;gap:2vmin;align-content:start;background:var(--bg);border-left:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:-2vmin 0 6vmin rgba(0,0,0,.4);animation:o 4.5s cubic-bezier(.3,.9,.3,1) infinite}
aside .hd{display:flex;justify-content:space-between}aside u{text-decoration:none;opacity:.6}aside .im{height:20vmin;border-radius:2vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}aside>i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 15%,transparent)}
aside a{margin-top:2vmin;padding:2vmin;text-align:center;border-radius:1.4vmin;background:var(--ac);color:#fff}
@keyframes o{0%,10%,90%,100%{transform:translateX(105%)}28%,72%{transform:none}}@keyframes s{0%,10%,90%,100%{opacity:0}28%,72%{opacity:1}}</style>`},
{title:'그라디언트 흐르는 글자',tags:['텍스트 효과'],code:`<h1 class=gt>Gradient Text</h1>
<style>.gt{margin:0;font:900 12vmin system-ui;background:linear-gradient(90deg,var(--ac),#ff6b9d,#ffd166,#2de2c6,var(--ac));background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:g 3s linear infinite}
@keyframes g{to{background-position:200% center}}</style>`},
{title:'형광펜 밑줄',tags:['텍스트 효과'],code:`<p class=hl>바이브 코딩은 <mark>이름을 알면</mark> 훨씬 <mark>쉬워집니다</mark>.</p>
<style>.hl{max-width:74vmin;margin:0;font:800 6vmin/1.5 system-ui;color:var(--fg)}
mark{color:inherit;background:linear-gradient(transparent 55%,color-mix(in srgb,var(--ac) 55%,transparent) 55%) no-repeat 0 0/0% 100%;animation:m 4s cubic-bezier(.6,0,.2,1) infinite both}mark+mark{animation-delay:.5s}
@keyframes m{0%,10%{background-size:0% 100%}40%,85%{background-size:100% 100%}100%{background-size:0% 100%}}</style>`},
{title:'단어 바꿔 끼우기',tags:['텍스트 효과'],code:`<h1 class=rw>우리는 <span class=bx><b>디자인</b><b>개발</b><b>마케팅</b><b>디자인</b></span>을 돕습니다</h1>
<style>.rw{margin:0;font:900 7vmin/1.2 system-ui;color:var(--fg)}.bx{display:inline-block;vertical-align:bottom;height:1.2em;overflow:hidden;color:var(--ac)}
.bx b{display:block;height:1.2em;animation:r 6s cubic-bezier(.7,0,.2,1) infinite}
@keyframes r{0%,25%{transform:none}33%,58%{transform:translateY(-100%)}66%,91%{transform:translateY(-200%)}100%{transform:translateY(-300%)}}</style>`},
{title:'블러 인 텍스트',tags:['텍스트 효과'],code:`<h1 class=bi><span style="animation-delay:0.00s">흐릿하게</span> <span style="animation-delay:0.15s">시작해</span> <span style="animation-delay:0.30s">또렷하게</span> <span style="animation-delay:0.45s">나타나는</span> <span style="animation-delay:0.60s">문장</span></h1>
<style>.bi{margin:0;max-width:72vmin;font:900 7vmin/1.3 system-ui;color:var(--fg)}.bi span{display:inline-block;animation:b 4s cubic-bezier(.2,.8,.2,1) infinite both}
@keyframes b{0%{opacity:0;filter:blur(2vmin);transform:translateY(2vmin)}20%,85%{opacity:1;filter:none;transform:none}100%{opacity:0;filter:blur(1vmin)}}</style>`},
{title:'숫자 굴러가기',tags:['텍스트 효과'],code:`<div class=w><div><div class=od></div><p>누적 방문자</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.od{display:flex;font:900 12vmin/1 system-ui;font-variant-numeric:tabular-nums}.od .d{height:1em;overflow:hidden}.od .d span{display:block;transition:transform 1s cubic-bezier(.3,1.2,.5,1)}.od .d i{display:block;height:1em;font-style:normal}.od .cm{opacity:.5}
p{text-align:center;opacity:.6;margin:2vmin 0 0}</style>
<script>const od=document.querySelector('.od'),D='<div class=d><span>'+[...'0123456789'].map(x=>'<i>'+x+'</i>').join('')+'</span></div>';let v=128450;
const draw=n=>{const s=n.toLocaleString('en-US');if(od.children.length!==s.length)od.innerHTML=[...s].map(c=>c===','?'<b class=cm>,</b>':D).join('');
[...s].forEach((c,i)=>{if(c!==',')od.children[i].firstChild.style.transform='translateY(-'+c*10+'%)'})};draw(v);setInterval(()=>{v+=Math.floor(Math.random()*900+100);if(v>999999)v=128450;draw(v)},1600)<\/script>`},
{title:'오로라',tags:['배경 효과'],code:`<div class=w><i class=a1></i><i class=a2></i><i class=a3></i><h2>Aurora</h2></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.w{background:#05060f}.w i{position:absolute;width:70vmin;height:40vmin;border-radius:50%;filter:blur(8vmin);opacity:.75;mix-blend-mode:screen}
.a1{background:#2de2c6;left:-10%;top:5%;animation:m1 9s ease-in-out infinite alternate}.a2{background:var(--ac);right:-10%;top:20%;animation:m2 11s ease-in-out infinite alternate}.a3{background:#ff6b9d;left:25%;bottom:-15%;animation:m1 13s ease-in-out infinite alternate-reverse}
@keyframes m1{to{transform:translate(25vmin,10vmin) rotate(25deg) scale(1.2)}}@keyframes m2{to{transform:translate(-20vmin,15vmin) rotate(-20deg) scale(.9)}}
h2{position:relative;margin:0;font:900 11vmin system-ui;color:#fff}</style>`},
{title:'노이즈·그레인',tags:['배경 효과'],code:`<div class=w><h2>GRAIN</h2><i class=n></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.w{background:radial-gradient(circle at 30% 30%,var(--ac),#120d2a 70%)}h2{margin:0;font:900 12vmin system-ui;color:#fff}
.n{position:absolute;inset:-50%;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");mix-blend-mode:overlay;opacity:.55;pointer-events:none;animation:g .5s steps(4) infinite}
@keyframes g{0%{transform:none}25%{transform:translate(-5%,3%)}50%{transform:translate(4%,-4%)}75%{transform:translate(-3%,-5%)}100%{transform:none}}</style>`},
{title:'빛나는 격자',tags:['배경 효과'],code:`<div class=w><i class=g></i><h2>Grid</h2></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
@property --x{syntax:'<percentage>';initial-value:20%;inherits:false}@property --y{syntax:'<percentage>';initial-value:30%;inherits:false}
.g{position:absolute;inset:0;background-image:linear-gradient(color-mix(in srgb,var(--fg) 12%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--fg) 12%,transparent) 1px,transparent 1px);background-size:6vmin 6vmin}
.g::after{content:'';position:absolute;inset:0;background-image:linear-gradient(var(--ac) 1px,transparent 1px),linear-gradient(90deg,var(--ac) 1px,transparent 1px);background-size:6vmin 6vmin;
-webkit-mask:radial-gradient(circle at var(--x) var(--y),#000,transparent 22vmin);mask:radial-gradient(circle at var(--x) var(--y),#000,transparent 22vmin);animation:mv 6s ease-in-out infinite}
@keyframes mv{0%,100%{--x:20%;--y:30%}33%{--x:75%;--y:40%}66%{--x:45%;--y:75%}}h2{position:relative;margin:0;font:900 10vmin system-ui}</style>`},
{title:'별빛 우주',tags:['배경 효과'],code:`<canvas class=sf></canvas>
<style>.sf{width:84vw;height:74vh;border-radius:2.4vmin;background:#03030a;display:block}</style>
<script>const c=document.querySelector('.sf'),x=c.getContext('2d'),S=[...Array(260)].map(()=>({x:Math.random()-.5,y:Math.random()-.5,z:Math.random()}));
const fit=()=>{c.width=c.clientWidth;c.height=c.clientHeight};fit();addEventListener('resize',fit);
(function f(){const w=c.width,h=c.height;x.fillStyle='rgba(3,3,10,.35)';x.fillRect(0,0,w,h);x.fillStyle='#fff';
S.forEach(s=>{s.z-=.006;if(s.z<=.02){s.x=Math.random()-.5;s.y=Math.random()-.5;s.z=1}const px=w/2+s.x/s.z*w*.5,py=h/2+s.y/s.z*h*.5,r=(1-s.z)*3;x.fillRect(px,py,r,r)});requestAnimationFrame(f)})()<\/script>`},
{title:'물결 웨이브',tags:['배경 효과'],code:`<div class=w><h2>Waves</h2><div class=wv><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60 C150 110 350 10 600 60 C850 110 1050 10 1200 60 V120 H0Z"/></svg><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60 C150 110 350 10 600 60 C850 110 1050 10 1200 60 V120 H0Z"/></svg><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60 C150 110 350 10 600 60 C850 110 1050 10 1200 60 V120 H0Z"/></svg></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;align-content:start;padding-top:14vmin}h2{margin:0;font:900 10vmin system-ui}
.wv{position:absolute;left:0;right:0;bottom:0;height:40%}.wv svg{position:absolute;left:0;bottom:0;width:200%;height:100%;animation:s 8s linear infinite}.wv path{fill:var(--ac)}
.wv svg:nth-child(1){opacity:.3;animation-duration:12s}.wv svg:nth-child(2){opacity:.5;height:80%;animation-duration:9s;animation-direction:reverse}.wv svg:nth-child(3){height:60%;animation-duration:6s}
@keyframes s{from{transform:none}to{transform:translateX(-50%)}}</style>`},
{title:'맨 위로 버튼',tags:['스크롤'],code:`<div class=w><div class=sc><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></div><b class=tt>↑</b></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
.sc{position:absolute;inset:0;overflow:auto;scrollbar-width:none}.sc::-webkit-scrollbar{display:none}
.tt{position:absolute;right:3vmin;bottom:3vmin;width:9vmin;height:9vmin;border-radius:50%;display:grid;place-items:center;background:var(--ac);color:#fff;font-size:4.4vmin;opacity:0;transform:translateY(3vmin) scale(.8);transition:.3s;box-shadow:0 1.6vmin 4vmin rgba(0,0,0,.4);cursor:pointer}
.tt.on{opacity:1;transform:none}.tt.p{transform:scale(.85)}</style>
<script>const s=document.querySelector('.sc'),t=document.querySelector('.tt');let up=0;t.onclick=()=>{up=1;s.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>up=0,1200)};
setInterval(()=>{t.classList.toggle('on',s.scrollTop>s.clientHeight*.4);if(up)return;s.scrollTop+=3;if(s.scrollTop+s.clientHeight>=s.scrollHeight-2){up=1;t.classList.add('p');setTimeout(()=>{t.classList.remove('p');t.onclick()},300)}},16)<\/script>`},
{title:'스크롤스파이 목차',tags:['스크롤'],code:`<div class=w><nav class=toc><u></u><a>소개</a><a>설치</a><a>사용법</a><a>FAQ</a></nav><div class=sc><section><h4>소개</h4><i></i><i></i><i></i><i></i></section><section><h4>설치</h4><i></i><i></i><i></i><i></i></section><section><h4>사용법</h4><i></i><i></i><i></i><i></i></section><section><h4>FAQ</h4><i></i><i></i><i></i><i></i></section></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.toc{position:absolute;left:0;top:0;bottom:0;width:26vmin;padding:4vmin 3vmin;box-sizing:border-box;border-right:1px solid color-mix(in srgb,var(--fg) 15%,transparent);display:grid;align-content:start}
.toc a{position:relative;z-index:1;height:7vmin;line-height:7vmin;padding-left:3vmin;opacity:.55;transition:.25s}.toc a.on{opacity:1;color:var(--ac)}
.toc u{position:absolute;left:3vmin;top:4vmin;width:.7vmin;height:7vmin;border-radius:1vmin;background:var(--ac);transition:transform .35s cubic-bezier(.5,0,.2,1)}
.sc{position:absolute;left:26vmin;right:0;top:0;bottom:0;overflow:auto;scrollbar-width:none;padding:0 4vmin}.sc::-webkit-scrollbar{display:none}
.sc section{min-height:50vh;padding:4vmin 0;display:grid;gap:2vmin;align-content:start}.sc h4{margin:0}.sc i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}.sc i:nth-child(odd){width:75%}</style>
<script>const s=document.querySelector('.sc'),A=[...document.querySelectorAll('.toc a')],S=[...s.querySelectorAll('section')],u=document.querySelector('.toc u');
setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/2200)+1)/2*(s.scrollHeight-s.clientHeight);let k=0;S.forEach((x,i)=>{if(x.offsetTop<=s.scrollTop+s.clientHeight*.3)k=i});
A.forEach((a,i)=>a.classList.toggle('on',i===k));u.style.transform='translateY('+k*7+'vmin)'},16)<\/script>`},
{title:'스크롤로 영상 넘기기',tags:['스크롤'],code:`<div class=sv><div class=gap>↓ 스크롤</div><section class=sc><div class=st><div class=ph3><i></i></div><p class=cap>스크롤 = 재생 막대</p></div></section><div class=gap>끝</div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}
.gap{height:40vh;display:grid;place-items:center;opacity:.6}.sc{height:300%;view-timeline-name:--s}.st{position:sticky;top:0;height:74vh;display:grid;place-items:center;perspective:100vmin}
.ph3{width:24vmin;height:44vmin;border-radius:4vmin;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));box-shadow:0 4vmin 8vmin rgba(0,0,0,.45);animation:r linear both;animation-timeline:--s;animation-range:contain 0% contain 100%}
.ph3 i{display:block;margin:3vmin auto;width:8vmin;height:1.4vmin;border-radius:99px;background:rgba(0,0,0,.3)}
.cap{position:absolute;bottom:5vmin;margin:0;font-size:3.4vmin;animation:c linear both;animation-timeline:--s;animation-range:contain 0% contain 100%}
@keyframes r{0%{transform:rotateY(-60deg) rotateX(20deg) scale(.7)}50%{transform:none}100%{transform:rotateY(180deg) rotateX(-10deg) scale(.9)}}@keyframes c{0%,20%{opacity:0}40%,70%{opacity:1}90%,100%{opacity:0}}</style><script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/2400)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'원형 진행률',tags:['로딩'],code:`<div class=w><div class=cp><svg viewBox="0 0 100 100"><circle cx=50 cy=50 r=42 class=bg /><circle cx=50 cy=50 r=42 class=fg pathLength=100 /></svg><b>0%</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.cp{position:relative;width:34vmin;height:34vmin}.cp svg{width:100%;height:100%;transform:rotate(-90deg)}.cp circle{fill:none;stroke-width:8;stroke-linecap:round}.cp .bg{stroke:color-mix(in srgb,var(--fg) 12%,transparent)}
.cp .fg{stroke:var(--ac);stroke-dasharray:100;stroke-dashoffset:100}.cp b{position:absolute;inset:0;display:grid;place-items:center;font:900 7vmin system-ui}</style>
<script>const fg=document.querySelector('.fg'),b=document.querySelector('.cp b');let p=0;setInterval(()=>{p=p>=130?0:p+1;const v=Math.min(p,100);fg.style.strokeDashoffset=100-v;b.textContent=v+'%'},25)<\/script>`},
{title:'점 세 개 로딩',tags:['로딩'],code:`<div class=w><div class=ch><p class=me>오늘 회의 몇 시야?</p><div class=rp><p class=ty><i></i><i></i><i></i></p><p class=yo>3시에 2층 회의실!</p></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ch{width:56vmin;display:grid;gap:2vmin}.ch p{margin:0;padding:2vmin 3vmin;border-radius:3vmin;font-size:2.8vmin}.me{justify-self:end;background:var(--ac);color:#fff;border-bottom-right-radius:.8vmin}
.rp{display:grid;justify-items:start}.rp>p{grid-area:1/1;background:color-mix(in srgb,var(--fg) 12%,transparent);border-bottom-left-radius:.8vmin;transform-origin:left bottom}
.ty{display:flex;gap:1vmin;align-items:center;height:3.4vmin;animation:ty 4s infinite}.ty i{width:1.6vmin;height:1.6vmin;border-radius:50%;background:var(--fg);opacity:.6;animation:b 1s infinite}.ty i:nth-child(2){animation-delay:.15s}.ty i:nth-child(3){animation-delay:.3s}
.yo{animation:yo 4s infinite}@keyframes b{0%,60%,100%{transform:none}30%{transform:translateY(-1.4vmin)}}
@keyframes ty{0%,10%{opacity:0;transform:scale(.8)}18%,58%{opacity:1;transform:none}63%,100%{opacity:0}}@keyframes yo{0%,62%{opacity:0;transform:translateY(2vmin)}70%,95%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'상단 얇은 로딩 바',tags:['로딩'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><i class=lb></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.lb{position:absolute;left:0;top:0;height:.8vmin;width:100%;background:var(--ac);box-shadow:0 0 2vmin var(--ac);transform-origin:left;animation:l 3.5s infinite}.c{animation:pc 3.5s infinite}
@keyframes l{0%{transform:scaleX(0);opacity:1}30%{transform:scaleX(.6)}70%{transform:scaleX(.85)}80%{transform:none;opacity:1}92%,100%{transform:none;opacity:0}}@keyframes pc{0%,75%{opacity:.35}88%,100%{opacity:1}}</style>`},
{title:'레이더 차트',tags:['차트·숫자'],code:`<div class=w><svg class=rd viewBox="-62 -62 124 124"></svg></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.rd{width:62vmin;height:62vmin}.rd .g{fill:none;stroke:color-mix(in srgb,var(--fg) 15%,transparent)}.rd line{stroke:color-mix(in srgb,var(--fg) 15%,transparent)}.rd text{fill:var(--fg);font:700 6px system-ui;text-anchor:middle;dominant-baseline:middle;opacity:.75}
.rd .dt{fill:color-mix(in srgb,var(--ac) 35%,transparent);stroke:var(--ac);stroke-width:1.2;stroke-linejoin:round}</style>
<script>const sv=document.querySelector('.rd'),N=5,R=44,L=['디자인','개발','기획','소통','속도'],pt=(i,r)=>[Math.cos(-Math.PI/2+i*2*Math.PI/N)*r,Math.sin(-Math.PI/2+i*2*Math.PI/N)*r],ring=f=>[...Array(N)].map((_,i)=>pt(i,R*f(i)).map(v=>v.toFixed(2)).join(',')).join(' ');
sv.innerHTML=[.25,.5,.75,1].map(k=>'<polygon class=g points="'+ring(()=>k)+'"/>').join('')+[...Array(N)].map((_,i)=>'<line x1=0 y1=0 x2='+pt(i,R)[0]+' y2='+pt(i,R)[1]+' />').join('')+L.map((l,i)=>'<text x='+pt(i,R+10)[0]+' y='+pt(i,R+10)[1]+'>'+l+'</text>').join('')+'<polygon class=dt />';
const dt=sv.querySelector('.dt'),D=[[.9,.6,.8,.5,.7],[.5,.95,.55,.85,.45],[.7,.75,.95,.6,.9]];let from=[0,0,0,0,0],to=D[0],t0=Date.now(),k=0;
(function f(){const p=Math.min(1,(Date.now()-t0)/800),e=1-Math.pow(1-p,3),cur=from.map((v,i)=>v+(to[i]-v)*e);dt.setAttribute('points',ring(i=>cur[i]));
if(Date.now()-t0>2200){from=to;to=D[++k%3];t0=Date.now()}requestAnimationFrame(f)})()<\/script>`},
{title:'영역 차트',tags:['차트·숫자'],code:`<div class=w><svg class=ar viewBox="0 0 300 150"><defs><linearGradient id=ag x1=0 y1=0 x2=0 y2=1><stop offset=0 style="stop-color:var(--ac);stop-opacity:.55"/><stop offset=1 style="stop-color:var(--ac);stop-opacity:0"/></linearGradient></defs>
<g class=gr><line x1=0 x2=300 y1=30 y2=30 /><line x1=0 x2=300 y1=70 y2=70 /><line x1=0 x2=300 y1=110 y2=110 /></g>
<g class=rv><path d="M0 120 C40 100 60 110 90 80 S150 40 180 60 S240 20 300 30 V150 H0Z" fill="url(#ag)"/><path d="M0 120 C40 100 60 110 90 80 S150 40 180 60 S240 20 300 30" fill=none style="stroke:var(--ac)" stroke-width=3 stroke-linecap=round /></g></svg></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ar{width:74vmin;overflow:visible}.gr line{stroke:color-mix(in srgb,var(--fg) 12%,transparent)}.rv{animation:r 4s cubic-bezier(.6,0,.2,1) infinite}
@keyframes r{0%{clip-path:inset(0 100% 0 0)}60%,90%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}</style>`},
{title:'실시간 갱신 차트',tags:['차트·숫자'],code:`<div class=w><div class=lv><b>● LIVE</b><span class=v>0</span></div><div class=bars></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;align-content:center;padding:0 6vmin;gap:3vmin}.lv{display:flex;justify-content:space-between;align-items:center}.lv b{color:#ff3b30;animation:bl 1s steps(1) infinite}.lv .v{font:900 6vmin system-ui}
.bars{display:flex;align-items:flex-end;gap:1vmin;height:36vmin;overflow:hidden}.bars i{flex:0 0 3vmin;border-radius:.8vmin .8vmin 0 0;background:var(--ac);transform-origin:bottom}.bars i:last-child{animation:in .4s;background:#ffd166}
@keyframes in{from{transform:scaleY(0)}}@keyframes bl{50%{opacity:.3}}</style>
<script>const B=document.querySelector('.bars'),v=document.querySelector('.v');let x=50;
const add=()=>{x=Math.max(10,Math.min(95,x+(Math.random()-.5)*30));const i=document.createElement('i');i.style.height=x+'%';B.append(i);while(B.children.length>22)B.firstChild.remove();v.textContent=Math.round(x*12).toLocaleString()};
for(let k=0;k<22;k++)add();setInterval(add,600)<\/script>`},
{title:'크로스페이드',tags:['전환'],code:`<div class=w><b class=s1>A</b><b class=s2>B</b><b class=s3>C</b></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w b{position:absolute;inset:0;display:grid;place-items:center;font:900 20vmin system-ui;color:#fff;animation:f 6s infinite both}
.s1{background:linear-gradient(135deg,var(--ac),#2de2c6)}.s2{background:linear-gradient(135deg,#ff6b9d,#ffd166);animation-delay:2s!important}.s3{background:linear-gradient(135deg,#2f7bff,#a95bff);animation-delay:4s!important}
@keyframes f{0%{opacity:0}10%,33%{opacity:1}43%,100%{opacity:0}}</style>`},
{title:'밀어내는 페이지 전환',tags:['전환'],code:`<div class=ph><div class=p1><h4>설정</h4><div class=r>알림<span>›</span></div><div class=r>개인정보<span>›</span></div><div class=r>화면<span>›</span></div><div class=r>소리<span>›</span></div></div><div class=p2><h4>‹ 알림</h4><div class=r>푸시 알림<span>›</span></div><div class=r>이메일<span>›</span></div><div class=r>소리<span>›</span></div><div class=r>진동<span>›</span></div></div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.p1,.p2{position:absolute;inset:0;padding:4vmin;background:var(--bg)}.p1 h4,.p2 h4{margin:0 0 3vmin;font-size:4vmin}.p2 h4{color:var(--ac)}
.r{display:flex;justify-content:space-between;align-items:center;height:8vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 12%,transparent)}.r span{opacity:.4}
.p1{animation:a 5s cubic-bezier(.3,.9,.3,1) infinite}.p2{box-shadow:-2vmin 0 4vmin rgba(0,0,0,.35);animation:b 5s cubic-bezier(.3,.9,.3,1) infinite}
@keyframes a{0%,15%,85%,100%{transform:none;filter:none}35%,65%{transform:translateX(-30%);filter:brightness(.5)}}@keyframes b{0%,15%,85%,100%{transform:translateX(105%)}35%,65%{transform:none}}</style>`},
{title:'카드 뒤집기',tags:['전환'],code:`<div class=w><div class=sc><div class=cd><div class=fr>앞면<small>Front</small></div><div class=bk>뒷면<small>Back</small></div></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.sc{perspective:120vmin}.cd{position:relative;width:46vmin;height:30vmin;transform-style:preserve-3d;animation:f 4s cubic-bezier(.6,0,.2,1) infinite}
.cd>div{position:absolute;inset:0;border-radius:3vmin;display:grid;place-items:center;align-content:center;font:900 6vmin system-ui;backface-visibility:hidden;-webkit-backface-visibility:hidden}.cd small{font-size:2.6vmin;opacity:.7}
.fr{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));color:#fff}.bk{background:var(--fg);color:var(--bg);transform:rotateY(180deg)}
@keyframes f{0%,30%{transform:none}50%,80%{transform:rotateY(180deg)}100%{transform:rotateY(360deg)}}</style>`},
{title:'햄버거→X 아이콘 모핑',tags:['전환'],code:`<div class=w><button class=hb><i></i><i></i><i></i></button><button class="hb ar"><i></i><i></i><i></i></button></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:flex;align-items:center;justify-content:center;gap:12vmin}.hb{position:relative;width:14vmin;height:14vmin;border:0;border-radius:3vmin;background:color-mix(in srgb,var(--fg) 10%,transparent);cursor:pointer;transition:transform .4s cubic-bezier(.6,0,.2,1)}
.hb i{position:absolute;left:3.5vmin;right:3.5vmin;height:1vmin;border-radius:1vmin;background:var(--fg);transition:transform .4s cubic-bezier(.6,0,.2,1),opacity .2s,top .4s}
.hb i:nth-child(1){top:4vmin}.hb i:nth-child(2){top:6.5vmin}.hb i:nth-child(3){top:9vmin}
.hb.on:not(.ar) i:nth-child(1){top:6.5vmin;transform:rotate(45deg)}.hb.on:not(.ar) i:nth-child(2){opacity:0}.hb.on:not(.ar) i:nth-child(3){top:6.5vmin;transform:rotate(-45deg)}
.ar.on{transform:rotate(180deg)}.ar.on i:nth-child(1){transform:translate(2.2vmin,1.1vmin) rotate(40deg) scaleX(.55)}.ar.on i:nth-child(3){transform:translate(2.2vmin,-1.1vmin) rotate(-40deg) scaleX(.55)}</style>
<script>const B=document.querySelectorAll('.hb');B.forEach(b=>b.onclick=()=>b.classList.toggle('on'));setInterval(()=>B.forEach(b=>b.classList.toggle('on')),1200)<\/script>`},
{title:'끌어서 넘기기',tags:['마우스'],code:`<div class=w><div class=tr><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b><b>6</b><b>7</b><b>8</b></div><p class=hint>← 끌어서 넘기기 →</p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;align-content:center;cursor:grab;touch-action:pan-y;user-select:none}.tr{display:flex;gap:3vmin;padding:0 5vmin;will-change:transform}
.tr b{flex:none;width:30vmin;height:40vmin;border-radius:3vmin;display:grid;place-items:center;font:900 8vmin system-ui;color:#fff;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}.tr b:nth-child(2n){background:linear-gradient(135deg,#ff6b9d,#ffd166)}
.hint{text-align:center;opacity:.5;font-size:2.6vmin}</style>
<script>const w=document.querySelector('.w'),tr=document.querySelector('.tr');let x=0,v=0,drag=0,lx=0,last=0,dir=-1;const max=()=>Math.max(0,tr.scrollWidth-w.clientWidth);
w.onpointerdown=e=>{drag=1;lx=e.clientX;v=0;last=Date.now();w.setPointerCapture(e.pointerId)};w.onpointermove=e=>{if(!drag)return;const d=e.clientX-lx;lx=e.clientX;x+=d;v=d;last=Date.now()};w.onpointerup=()=>drag=0;
setInterval(()=>{if(!drag&&Date.now()-last>3000){v=dir*45;dir=-dir;last=Date.now()}},300);
(function f(){if(!drag){x+=v;v*=.95;const m=-max();if(x>0){x*=.85;v*=.5}if(x<m){x=m+(x-m)*.85;v*=.5}}tr.style.transform='translateX('+x+'px)';requestAnimationFrame(f)})()<\/script>`},
{title:'돋보기 확대',tags:['마우스'],code:`<div class=w><div class=im><div class=art></div></div><div class=ln><div class=art></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.im{position:relative;width:60vmin;height:40vmin;border-radius:2vmin;overflow:hidden}
.art{position:absolute;left:0;top:0;width:60vmin;height:40vmin;background:radial-gradient(circle at 30% 40%,#ffd166 0 6vmin,transparent 6.2vmin),radial-gradient(circle at 70% 60%,#ff6b9d 0 9vmin,transparent 9.2vmin),repeating-linear-gradient(45deg,var(--ac) 0 1.2vmin,color-mix(in srgb,var(--ac) 55%,#000) 1.2vmin 2.4vmin)}
.ln{position:absolute;left:0;top:0;width:20vmin;height:20vmin;margin:-10vmin;border-radius:50%;overflow:hidden;border:.6vmin solid #fff;box-shadow:0 2vmin 5vmin rgba(0,0,0,.5);pointer-events:none}.ln .art{transform-origin:0 0}</style>
<script>const w=document.querySelector('.w');let px=0,py=0,real=0;w.addEventListener('mousemove',e=>{const b=w.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;real=Date.now()});
function auto(f){if(Date.now()-real<2000)return;const b=w.getBoundingClientRect(),s=Date.now()/1000;[px,py]=f(b,s)}const im=document.querySelector('.im'),ln=document.querySelector('.ln'),la=ln.firstChild,Z=2.2;
(function f(){auto((b,s)=>[b.width/2+Math.cos(s*.9)*b.width*.25,b.height/2+Math.sin(s*1.4)*b.height*.22]);const ib=im.getBoundingClientRect(),o=w.getBoundingClientRect(),ix=px-(ib.left-o.left),iy=py-(ib.top-o.top);
ln.style.transform='translate('+px+'px,'+py+'px)';la.style.transform='translate('+(ln.clientWidth/2-ix*Z)+'px,'+(ln.clientHeight/2-iy*Z)+'px) scale('+Z+')';requestAnimationFrame(f)})()<\/script>`},
{title:'예비 동작',tags:['움직임 원리'],code:`<div class=w><p><span>그냥 출발</span><b><i style="animation-name:mv"></i></b></p><p><span>예비 동작</span><b><i style="animation-name:an"></i></b></p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;align-content:center;gap:2.2vmin;padding:0 6vmin}p{margin:0;display:grid;grid-template-columns:26vmin 1fr;align-items:center}span{font:600 2.6vmin ui-monospace,monospace;opacity:.7}
p b{position:relative;height:7vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 7%,transparent)}p i{position:absolute;left:4vmin;top:1vmin;width:5vmin;height:5vmin;border-radius:50%;background:var(--ac)}
p i{animation:2.4s infinite}@keyframes mv{0%,15%{left:4vmin;animation-timing-function:cubic-bezier(.5,0,.2,1)}60%,100%{left:calc(100% - 6vmin)}}
@keyframes an{0%,5%{left:4vmin;transform:none}22%{left:1vmin;transform:scale(1.2,.8);animation-timing-function:cubic-bezier(.3,0,.2,1)}30%{left:6vmin;transform:scale(1.25,.85)}60%,100%{left:calc(100% - 6vmin);transform:none}}</style>`},
{title:'팔로스루',tags:['움직임 원리'],code:`<div class=w><div class=tk><div class=bd><i class=tl></i></div></div><p>몸은 멈춰도 꼬리는 늦게 따라와 흔들립니다</p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;align-content:center;gap:5vmin}.w p{margin:0;opacity:.6;font-size:2.6vmin}.tk{position:relative;width:70vmin;height:24vmin;border-bottom:2px solid color-mix(in srgb,var(--fg) 15%,transparent)}
.bd{position:absolute;bottom:0;left:0;width:12vmin;height:12vmin;border-radius:2.4vmin;background:var(--ac);animation:m 3s cubic-bezier(.6,0,.2,1) infinite}
.tl{position:absolute;left:5.5vmin;bottom:100%;width:1vmin;height:10vmin;border-radius:1vmin;background:var(--fg);transform-origin:bottom;animation:t 3s infinite}.tl::after{content:'';position:absolute;top:-1.6vmin;left:-1.2vmin;width:3.4vmin;height:3.4vmin;border-radius:50%;background:#ffd166}
@keyframes m{0%,10%{left:0}45%,60%{left:58vmin}95%,100%{left:0}}
@keyframes t{0%,10%{transform:none}20%,40%{transform:rotate(-25deg)}48%{transform:rotate(28deg)}54%{transform:rotate(-14deg)}60%{transform:rotate(7deg)}66%{transform:none}72%,88%{transform:rotate(25deg)}95%{transform:rotate(-20deg)}100%{transform:none}}</style>`},
{title:'호 움직임',tags:['움직임 원리'],code:`<div class=w><div class=st><div class=x><i class=b1></i></div><div class=x><i class=b2></i></div></div><p><span class=k1></span>직선(기계적) <span class=k2></span>호(자연스러움)</p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;align-content:center;gap:4vmin}.st{position:relative;width:70vmin;height:40vmin;border-bottom:2px solid color-mix(in srgb,var(--fg) 15%,transparent)}
.x{position:absolute;left:0;bottom:0;width:6vmin;height:6vmin;animation:x 2.4s cubic-bezier(.45,0,.55,1) infinite alternate}.x i{display:block;width:6vmin;height:6vmin;border-radius:50%}
.b1{background:color-mix(in srgb,var(--fg) 40%,transparent)}.b2{background:var(--ac);animation:y 2.4s infinite alternate}
@keyframes x{0%,5%{left:0}95%,100%{left:64vmin}}@keyframes y{0%,5%{transform:none;animation-timing-function:cubic-bezier(.2,.6,.4,1)}50%{transform:translateY(-30vmin);animation-timing-function:cubic-bezier(.6,0,.8,.4)}95%,100%{transform:none}}
.w p{margin:0;font-size:2.6vmin;display:flex;gap:1.4vmin;align-items:center}.w p span{width:2.4vmin;height:2.4vmin;border-radius:50%}.k1{background:color-mix(in srgb,var(--fg) 40%,transparent)}.k2{margin-left:3vmin;background:var(--ac)}</style>`},
{title:'아이콘 애니메이션',tags:['로고·도형'],code:`<div class=w><div class=ic><b><span class=i1>🔔</span></b><b><span class=i2>♥</span></b><b><span class=i3>⚙</span></b><b><span class=i4>⬇</span></b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ic{display:flex;gap:6vmin}.ic b{width:14vmin;height:14vmin;border-radius:4vmin;display:grid;place-items:center;font-size:7vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);overflow:hidden}.ic span{display:inline-block}
.i1{animation:r 1.6s infinite;transform-origin:50% 15%}.i2{color:#ff4d6d;animation:h 1.2s infinite}.i3{color:var(--ac);animation:s 3s linear infinite}.i4{color:var(--ac);animation:d 1.4s cubic-bezier(.5,0,.5,1) infinite}
@keyframes r{0%,50%,100%{transform:none}10%{transform:rotate(18deg)}20%{transform:rotate(-16deg)}30%{transform:rotate(10deg)}40%{transform:rotate(-6deg)}}
@keyframes h{0%,40%,100%{transform:none}10%{transform:scale(1.25)}20%{transform:scale(.95)}30%{transform:scale(1.15)}}@keyframes s{to{transform:rotate(1turn)}}
@keyframes d{0%{transform:translateY(-6vmin);opacity:0}30%{opacity:1}60%{transform:translateY(1vmin)}75%,90%{transform:none;opacity:1}100%{opacity:0}}</style>`},
{title:'모양 바뀌는 아이콘',tags:['로고·도형'],code:`<div class=w><button class=pb><span class=ic><i class=a></i><i class=b></i></span></button><button class=px>+</button></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:flex;align-items:center;justify-content:center;gap:12vmin}.w button{width:20vmin;height:20vmin;border:0;border-radius:50%;background:color-mix(in srgb,var(--fg) 10%,transparent);cursor:pointer;display:grid;place-items:center}
.ic{position:relative;width:10vmin;height:10vmin}.ic i{position:absolute;inset:0;background:var(--ac);transition:clip-path .45s cubic-bezier(.6,0,.2,1)}
.a{clip-path:polygon(22% 10%,52% 27%,52% 73%,22% 90%)}.b{clip-path:polygon(52% 27%,85% 50%,85% 50%,52% 73%)}
.on .a{clip-path:polygon(18% 10%,40% 10%,40% 90%,18% 90%)}.on .b{clip-path:polygon(60% 10%,82% 10%,82% 90%,60% 90%)}
.px{font:300 12vmin/1 system-ui;color:var(--ac);transition:transform .45s cubic-bezier(.6,0,.2,1)}.on .px{transform:rotate(135deg)}</style>
<script>const w=document.querySelector('.w');w.onclick=()=>w.classList.toggle('on');setInterval(()=>w.classList.toggle('on'),1200)<\/script>`},
{title:'토글 스위치',tags:['입력·폼'],code:`<div class=w><div class=ts><p><span>푸시 알림</span><i class=sw></i></p><p><span>다크 모드</span><i class=sw></i></p><p><span>자동 저장</span><i class=sw></i></p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ts{width:56vmin;display:grid;gap:1vmin}.ts p{margin:0;display:flex;justify-content:space-between;align-items:center;padding:2.4vmin 0;border-bottom:1px solid color-mix(in srgb,var(--fg) 12%,transparent)}
.sw{position:relative;width:12vmin;height:6.6vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 22%,transparent);transition:background .3s}
.sw::after{content:'';position:absolute;left:.6vmin;top:.6vmin;width:5.4vmin;height:5.4vmin;border-radius:50%;background:#fff;box-shadow:0 .4vmin 1vmin rgba(0,0,0,.3);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.on .sw{background:var(--ac)}.on .sw::after{transform:translateX(5.4vmin)}</style>
<script>const P=[...document.querySelectorAll('.ts p')],Q=[0,1,2,1,0,2];let k=0;P[0].onclick=null;setInterval(()=>P[Q[k++%Q.length]].classList.toggle('on'),800)<\/script>`},
{title:'체크박스 체크 애니메이션',tags:['입력·폼'],code:`<div class=w><div class=cl><p><i><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></i><span>장보기</span></p><p><i><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></i><span>운동 30분</span></p><p><i><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></i><span>보고서 제출</span></p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.cl{display:grid;gap:3vmin}.cl p{margin:0;display:flex;gap:3vmin;align-items:center;font-size:3.6vmin}.cl span{transition:opacity .3s;background:linear-gradient(currentColor,currentColor) no-repeat 0 55%/0% .4vmin;transition:background-size .35s .15s,opacity .3s}
.cl i{width:6vmin;height:6vmin;border-radius:1.4vmin;border:.5vmin solid color-mix(in srgb,var(--fg) 30%,transparent);box-sizing:border-box;display:grid;place-items:center;transition:.25s}
.cl svg{width:4.4vmin;fill:none;stroke:#fff;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .3s .1s}
.on i{background:var(--ac);border-color:var(--ac);animation:pop .3s}.on svg{stroke-dashoffset:0}.on span{opacity:.45;background-size:100% .4vmin}@keyframes pop{50%{transform:scale(.8)}}</style>
<script>const P=[...document.querySelectorAll('.cl p')],Q=[0,1,2,2,1,0];let k=0;setInterval(()=>P[Q[k++%Q.length]].classList.toggle('on'),700)<\/script>`},
{title:'수량 조절 버튼',tags:['입력·폼'],code:`<div class=w><div><div class=st><b class=m>−</b><span class=nb><span class=n>1</span></span><b class=p>+</b></div><p class=tot>합계 12,000원</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.st{display:flex;align-items:center;gap:1vmin;padding:1vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 9%,transparent)}.st b{width:9vmin;height:9vmin;border-radius:50%;display:grid;place-items:center;font-size:5vmin;background:var(--bg);transition:transform .12s,opacity .2s}
.st b.pr{transform:scale(.85)}.st b.off{opacity:.3}.nb{width:12vmin;height:6vmin;overflow:hidden;text-align:center;font:900 5vmin/6vmin system-ui}.n{display:block}
.n.up{animation:up .25s}.n.dn{animation:dn .25s}@keyframes up{from{transform:translateY(80%);opacity:0}}@keyframes dn{from{transform:translateY(-80%);opacity:0}}.tot{text-align:center;opacity:.7;margin:3vmin 0 0}</style>
<script>const n=document.querySelector('.n'),m=document.querySelector('.m'),p=document.querySelector('.p'),t=document.querySelector('.tot'),Q=[1,1,1,-1,-1,-1];let v=1,k=0;
setInterval(()=>{const d=Q[k++%Q.length],b=d>0?p:m;b.classList.add('pr');setTimeout(()=>b.classList.remove('pr'),120);v=Math.max(1,v+d);n.textContent=v;n.className='n';void n.offsetWidth;n.className='n '+(d>0?'up':'dn');
m.classList.toggle('off',v===1);t.textContent='합계 '+(v*12000).toLocaleString()+'원'},700)<\/script>`},
{title:'자동완성 검색',tags:['입력·폼'],code:`<div class=w><div class=ac><div class=in>⌕ <span class=v></span></div><div class=ls></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:start center;padding-top:8vmin}.ac{width:58vmin}.in{display:flex;gap:2vmin;padding:2.4vmin 3vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);box-sizing:border-box;border-color:var(--ac)}.v::after{content:'';display:inline-block;width:.4vmin;height:3.4vmin;background:var(--ac);vertical-align:middle;animation:bl .8s steps(1) infinite}
.ls{margin-top:1vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);overflow:hidden;transform-origin:top;transition:.2s}.ls:empty{opacity:0;transform:scaleY(.8)}
.ls p{margin:0;padding:2vmin 3vmin;font-weight:400;font-size:2.8vmin}.ls p b{color:var(--ac)}.ls p.on{background:color-mix(in srgb,var(--ac) 22%,transparent)}@keyframes bl{50%{opacity:0}}</style>
<script>const v=document.querySelector('.v'),ls=document.querySelector('.ls'),D=['서울역','서울대입구','서울숲','서울시청','서면'];let t=0;
setInterval(()=>{t=(t+1)%32;const q=t<4?'':t<7?'서':t<22?'서울':'',pick=t>=22&&t<28;v.textContent=pick?'서울숲':q;
const k=t>=12?Math.min(2,Math.floor((t-12)/3)):-1;ls.innerHTML=q?D.filter(d=>d.startsWith(q)).map((d,i)=>'<p class="'+(i===k?'on':'')+'"><b>'+q+'</b>'+d.slice(q.length)+'</p>').join(''):''},220)<\/script>`},
{title:'태그 입력',tags:['입력·폼'],code:`<div class=w><div class=ti></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ti{width:62vmin;min-height:10vmin;padding:1.6vmin;display:flex;flex-wrap:wrap;gap:1.2vmin;align-items:center;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);box-sizing:border-box;border-color:var(--ac)}
.ti b{padding:1vmin 1.4vmin 1vmin 2.4vmin;border-radius:99px;background:color-mix(in srgb,var(--ac) 25%,transparent);font-size:2.6vmin}.ti b u{text-decoration:none;opacity:.6;margin-left:1vmin}.ti b.n{animation:pop .35s cubic-bezier(.3,1.8,.5,1)}
.t{font-weight:500;padding-left:1vmin}.t::after{content:'';display:inline-block;width:.4vmin;height:3.2vmin;background:var(--ac);vertical-align:middle;animation:bl .8s steps(1) infinite}@keyframes bl{50%{opacity:0}}@keyframes pop{from{transform:scale(0)}}</style>
<script>const ti=document.querySelector('.ti'),S=[[[],''],[[],'디자'],[[],'디자인'],[['디자인'],''],[['디자인'],'개'],[['디자인'],'개발'],[['디자인','개발'],''],[['디자인','개발'],'UX'],[['디자인','개발','UX'],''],[['디자인','개발','UX'],''],[['개발','UX'],''],[['UX'],''],[[],'']];let k=0,prev=0;
setInterval(()=>{const[g,t]=S[k++%S.length];ti.innerHTML=g.map((x,i)=>'<b class="'+(g.length>prev&&i===g.length-1?'n':'')+'">'+x+'<u>×</u></b>').join('')+'<span class=t>'+t+'</span>';prev=g.length},600)<\/script>`},
{title:'색상 선택',tags:['입력·폼'],code:`<div class=w><div class=cp><div class=pv><b class=hx></b></div><div class=sw></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.cp{display:grid;gap:4vmin;justify-items:center}.pv{width:50vmin;height:22vmin;border-radius:3vmin;display:grid;place-items:end start;padding:2vmin;box-sizing:border-box;transition:background .45s}.hx{padding:.8vmin 1.6vmin;border-radius:1vmin;background:rgba(0,0,0,.35);color:#fff;font:700 2.6vmin ui-monospace,monospace}
.sw{display:flex;gap:2.4vmin}.sw i{width:6vmin;height:6vmin;border-radius:50%;transition:box-shadow .25s,transform .25s}.sw i.on{transform:scale(1.1);box-shadow:0 0 0 .7vmin var(--bg),0 0 0 1.3vmin currentColor}</style>
<script>const C=['#7C5CFF','#FF6B9D','#FFB020','#22C55E','#2F7BFF','#14B8A6'],sw=document.querySelector('.sw'),pv=document.querySelector('.pv'),hx=document.querySelector('.hx');
C.forEach(c=>{const i=document.createElement('i');i.style.background=c;i.style.color=c;sw.append(i)});const I=[...sw.children];let k=0;
const go=()=>{const j=k++%C.length;I.forEach((i,n)=>i.classList.toggle('on',n===j));pv.style.background=C[j];hx.textContent=C[j]};go();setInterval(go,1000)<\/script>`},
{title:'검색 되는 선택 상자',tags:['입력·폼'],code:`<div class=w><div class=cb><div class=fd><span class=v>국가 선택</span><em>▾</em></div><div class=dd><div class=q>⌕ <span class=t></span></div><div class=ls></div></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:start center;padding-top:6vmin}.cb{width:54vmin}.fd{display:flex;justify-content:space-between;padding:2.4vmin 3vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);box-sizing:border-box}.fd em{font-style:normal;transition:transform .3s}.op .fd{border-color:var(--ac)}.op .fd em{transform:rotate(180deg)}
.dd{margin-top:1vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);overflow:hidden;opacity:0;transform:translateY(-2vmin);transition:.25s;pointer-events:none}.op .dd{opacity:1;transform:none}
.q{padding:1.8vmin 2.6vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent);font-weight:500;opacity:.8}.ls p{margin:0;padding:1.6vmin 2.6vmin;font-weight:500;font-size:2.6vmin}.ls p.on{background:color-mix(in srgb,var(--ac) 25%,transparent)}</style>
<script>const cb=document.querySelector('.cb'),v=cb.querySelector('.v'),t=cb.querySelector('.t'),ls=cb.querySelector('.ls'),D=['🇰🇷 대한민국','🇹🇼 대만','🇯🇵 일본','🇺🇸 미국','🇩🇪 독일'];let s=0;
setInterval(()=>{s=(s+1)%26;const q=s<8?'':'대',open=s>=3&&s<18;cb.classList.toggle('op',open);t.textContent=s>=8?q:'';
ls.innerHTML=D.filter(d=>d.includes(q)).map((d,i)=>'<p class="'+(s>=12&&i===0?'on':'')+'">'+d+'</p>').join('');v.textContent=s>=18?'🇰🇷 대한민국':'국가 선택'},220)<\/script>`},
{title:'글자 수 세기',tags:['입력·폼'],code:`<div class=w><div class=ta><p class=tx></p><div class=ft><i class=rg></i><b class=ct></b></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ta{width:62vmin;padding:2.6vmin 3vmin;border-radius:1.6vmin;border:2px solid color-mix(in srgb,var(--fg) 25%,transparent);box-sizing:border-box;transition:border-color .3s}.tx{margin:0;min-height:16vmin;font:500 3vmin/1.5 system-ui}.tx s{text-decoration:none;background:rgba(255,77,79,.3)}
.ft{display:flex;justify-content:flex-end;align-items:center;gap:1.4vmin}.ct{font:700 2.6vmin ui-monospace,monospace;transition:color .3s}
.rg{width:4vmin;height:4vmin;border-radius:50%;background:conic-gradient(var(--c,var(--ac)) calc(var(--p,0)*1%),color-mix(in srgb,var(--fg) 15%,transparent) 0);-webkit-mask:radial-gradient(circle,transparent 52%,#000 54%);mask:radial-gradient(circle,transparent 52%,#000 54%)}
.warn{--c:#fa8c16}.warn .ct{color:#fa8c16}.over{--c:#ff4d4f;border-color:#ff4d4f}.over .ct{color:#ff4d4f}.over .ft{animation:sh .3s}@keyframes sh{25%,75%{transform:translateX(-1vmin)}50%{transform:translateX(1vmin)}}</style>
<script>const ta=document.querySelector('.ta'),tx=ta.querySelector('.tx'),ct=ta.querySelector('.ct'),rg=ta.querySelector('.rg'),T='친절하고 빠른 배송 감사합니다. 포장도 꼼꼼해서 아주 만족스러워요!',MX=40;let n=0;
setInterval(()=>{n=n>=T.length+8?0:n+1;const k=Math.min(n,T.length);tx.innerHTML=T.slice(0,Math.min(k,MX))+(k>MX?'<s>'+T.slice(MX,k)+'</s>':'');ct.textContent=k+'/'+MX;rg.style.setProperty('--p',Math.min(100,k/MX*100));
ta.classList.toggle('warn',k>=MX*.8&&k<=MX);ta.classList.toggle('over',k>MX)},110)<\/script>`},
{title:'좋아요 하트 버튼',tags:['버튼'],code:`<div class=w><div class=lk><span class=bt><i class=h>♥</i><u style="--r:0deg"></u><u style="--r:45deg"></u><u style="--r:90deg"></u><u style="--r:135deg"></u><u style="--r:180deg"></u><u style="--r:225deg"></u><u style="--r:270deg"></u><u style="--r:315deg"></u><em class=rg></em></span><b class=c>128</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.lk{display:flex;align-items:center;gap:3vmin}.bt{position:relative;width:16vmin;height:16vmin;display:grid;place-items:center}.h{font-style:normal;font-size:12vmin;line-height:1;color:color-mix(in srgb,var(--fg) 35%,transparent);transition:color .2s}
.bt u{position:absolute;left:50%;top:50%;width:1.8vmin;height:1.8vmin;margin:-.9vmin;border-radius:50%;background:#ff3b5c;opacity:0}.bt u:nth-of-type(2n){background:#ffb020}
.rg{position:absolute;inset:0;border-radius:50%;border:.6vmin solid #ff3b5c;opacity:0}.c{font:900 5vmin system-ui;font-variant-numeric:tabular-nums}
.on .h{color:#ff3b5c;animation:pop .45s cubic-bezier(.3,1.8,.5,1)}.on u{animation:bu .6s ease-out}.on .rg{animation:rg .45s ease-out}
@keyframes pop{0%{transform:scale(.3)}}@keyframes bu{0%{transform:rotate(var(--r)) translateY(-3vmin) scale(1);opacity:1}100%{transform:rotate(var(--r)) translateY(-11vmin) scale(0);opacity:1}}@keyframes rg{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.3);opacity:0}}</style>
<script>const l=document.querySelector('.lk'),c=l.querySelector('.c');let on=0;const f=()=>{on=!on;l.classList.toggle('on',on);c.textContent=on?129:128};l.onclick=f;setInterval(f,1400)<\/script>`},
{title:'복사 버튼',tags:['버튼'],code:`<div class=w><div class=cd><code>npm install motion</code><button class=cp><span class=a>⧉</span><span class=b>✓</span><em>복사됨!</em></button></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.cd{display:flex;align-items:center;gap:3vmin;padding:2.4vmin 2.4vmin 2.4vmin 4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);font:600 3.2vmin ui-monospace,monospace}
.cp{position:relative;width:9vmin;height:9vmin;border:0;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 12%,transparent);color:var(--fg);font-size:4vmin;cursor:pointer;transition:background .25s}.cp span{position:absolute;inset:0;display:grid;place-items:center;transition:.25s}
.cp .b{opacity:0;transform:scale(.4);color:#22c55e}.ok{background:rgba(34,197,94,.18)}.ok .a{opacity:0;transform:scale(.4)}.ok .b{opacity:1;transform:none}
.cp em{position:absolute;bottom:calc(100% + 1.6vmin);left:50%;transform:translate(-50%,1vmin);padding:1vmin 1.8vmin;border-radius:1vmin;background:var(--fg);color:var(--bg);font:700 2.2vmin system-ui;font-style:normal;white-space:nowrap;opacity:0;transition:.25s}.ok em{opacity:1;transform:translate(-50%,0)}</style>
<script>const b=document.querySelector('.cp');const f=()=>{b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1400)};b.onclick=f;setInterval(f,2400)<\/script>`},
{title:'다크모드 전환 버튼',tags:['버튼'],code:`<div class="w th"><header><b>LOGO</b><button class=tg><span class=su>☀</span><span class=mo>☾</span></button></header><div class=bd><i></i><i></i><i style="width:60%"></i><div class=cs><u></u><u></u><u></u></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.th{background:#f5f5f7;color:#16161d;transition:background .5s,color .5s}.th.dk{background:#101016;color:#eeeef3}header{display:flex;justify-content:space-between;align-items:center;padding:3vmin 5vmin;border-bottom:1px solid rgba(128,128,128,.25)}header b{color:var(--ac)}
.tg{position:relative;width:9vmin;height:9vmin;border:0;border-radius:50%;background:rgba(128,128,128,.15);color:inherit;font-size:4.6vmin;cursor:pointer;overflow:hidden}.tg span{position:absolute;inset:0;display:grid;place-items:center;transition:transform .5s cubic-bezier(.5,0,.2,1),opacity .5s}
.su{color:#f59e0b}.mo{color:#a5b4fc;transform:rotate(90deg) translateY(6vmin);opacity:0}.dk .su{transform:rotate(-90deg) translateY(6vmin);opacity:0}.dk .mo{transform:none;opacity:1}
.bd{padding:5vmin;display:grid;gap:2.4vmin}.bd>i{height:3vmin;border-radius:1vmin;background:currentColor;opacity:.15}.bd>i:first-child{width:45%;height:5vmin;background:var(--ac);opacity:1}
.cs{display:grid;grid-template-columns:repeat(3,1fr);gap:3vmin;margin-top:2vmin}.cs u{height:16vmin;border-radius:2vmin;background:currentColor;opacity:.08}</style>
<script>const w=document.querySelector('.th'),f=()=>w.classList.toggle('dk');w.querySelector('.tg').onclick=f;setInterval(f,1800)<\/script>`},
{title:'FAQ 아코디언',tags:['메뉴'],code:`<div class=w><div class=fq><div class=q><p>배송은 얼마나 걸리나요?<em>+</em></p><div class=a><div><span>주문 후 보통 2~3일 안에 도착합니다.</span></div></div></div><div class=q><p>교환·환불이 되나요?<em>+</em></p><div class=a><div><span>받은 날부터 7일 안에 신청할 수 있어요.</span></div></div></div><div class=q><p>회원 가입이 꼭 필요한가요?<em>+</em></p><div class=a><div><span>비회원 주문도 가능합니다.</span></div></div></div><div class=q><p>결제 수단은 무엇이 있나요?<em>+</em></p><div class=a><div><span>카드, 계좌이체, 간편결제를 지원해요.</span></div></div></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.fq{width:70vmin}.q{border-bottom:1px solid color-mix(in srgb,var(--fg) 15%,transparent)}.q p{margin:0;display:flex;justify-content:space-between;padding:2.6vmin 1vmin;transition:color .3s}.q em{font-style:normal;font-size:4.4vmin;line-height:1;transition:transform .35s}
.a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.4,0,.2,1)}.a>div{overflow:hidden}.a span{display:block;padding:0 1vmin 2.6vmin;font-weight:400;opacity:.7;font-size:2.8vmin}
.q.on p{color:var(--ac)}.q.on em{transform:rotate(135deg)}.q.on .a{grid-template-rows:1fr}</style>
<script>const Q=[...document.querySelectorAll('.q')];let k=0;Q.forEach(q=>q.onclick=()=>Q.forEach(x=>x.classList.toggle('on',x===q&&!q.classList.contains('on'))));setInterval(()=>{const q=Q[k++%Q.length];Q.forEach(x=>x.classList.toggle('on',x===q))},1500)<\/script>`},
{title:'로그인 화면',tags:['화면 구성'],code:`<div class=w><div class=br><b>LOGO</b><p>다시 오신 걸<br>환영해요</p></div><div class=fm><h4>로그인</h4><i class=f>이메일</i><i class=f>비밀번호</i><a class=bt>로그인</a><span class=or>또는</span><div class=so><u>G</u><u>K</u><u>N</u></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;grid-template-columns:1fr 1fr}.br{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));color:#fff;padding:5vmin;display:grid;align-content:space-between}.br p{margin:0;font:900 5.4vmin/1.3 system-ui}
.fm{padding:5vmin 6vmin;display:grid;gap:2vmin;align-content:center}.fm>*{animation:up 6s infinite both}.fm>*:nth-child(1){animation-delay:0.00s}.fm>*:nth-child(2){animation-delay:0.10s}.fm>*:nth-child(3){animation-delay:0.20s}.fm>*:nth-child(4){animation-delay:0.30s}.fm>*:nth-child(5){animation-delay:0.40s}.fm>*:nth-child(6){animation-delay:0.50s}.fm>*:nth-child(7){animation-delay:0.60s}.fm h4{margin:0 0 1vmin;font-size:4.4vmin}
.f{font-style:normal;font-weight:400;font-size:2.6vmin;opacity:.6;padding:2vmin 2.4vmin;border-radius:1.4vmin;border:2px solid color-mix(in srgb,var(--fg) 22%,transparent)}.bt{text-align:center;padding:2.2vmin;border-radius:1.4vmin;background:var(--ac);color:#fff}
.or{text-align:center;font-size:2.2vmin;opacity:.5}.so{display:flex;justify-content:center;gap:2vmin}.so u{text-decoration:none;width:7vmin;height:7vmin;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--fg) 10%,transparent)}@keyframes up{0%{opacity:0;transform:translateY(3vmin)}12%,88%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'대시보드 배치',tags:['화면 구성'],code:`<div class=w><nav><b>◆</b><i class=on></i><i></i><i></i><i></i></nav><main><header><u></u><em></em></header><div class=kp><div><small>매출</small><b>₩4.2M</b></div><div><small>주문</small><b>1,284</b></div><div><small>방문</small><b>32K</b></div></div><div class=ch><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:80%"></i><i style="height:60%"></i><i style="height:90%"></i><i style="height:75%"></i></div><div class=tb><p></p><p></p><p></p></div></main></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;grid-template-columns:10vmin 1fr}nav{background:color-mix(in srgb,var(--fg) 6%,transparent);display:grid;align-content:start;justify-items:center;gap:3vmin;padding:3vmin 0}nav b{color:var(--ac)}nav i{width:4.4vmin;height:4.4vmin;border-radius:1.2vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}nav i.on{background:var(--ac)}
main{padding:3vmin;display:grid;grid-template-rows:auto auto 1fr auto;gap:2.4vmin}main>*{animation:up 6s infinite both}main>*:nth-child(1){animation-delay:0.00s}main>*:nth-child(2){animation-delay:0.15s}main>*:nth-child(3){animation-delay:0.30s}main>*:nth-child(4){animation-delay:0.45s}
header{display:flex;justify-content:space-between}header u{width:40%;height:5vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 9%,transparent)}header em{width:5vmin;height:5vmin;border-radius:50%;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:2vmin}.kp div{padding:2vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 7%,transparent)}.kp small{display:block;opacity:.6;font-size:2vmin}.kp b{font-size:3.6vmin}
.ch{display:flex;align-items:flex-end;gap:2vmin;padding:2vmin;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 5%,transparent)}.ch i{flex:1;border-radius:.8vmin .8vmin 0 0;background:var(--ac);transform-origin:bottom;animation:gr 6s cubic-bezier(.3,1.2,.5,1) infinite both}.ch i:nth-child(1){animation-delay:0.00s}.ch i:nth-child(2){animation-delay:0.06s}.ch i:nth-child(3){animation-delay:0.12s}.ch i:nth-child(4){animation-delay:0.18s}.ch i:nth-child(5){animation-delay:0.24s}.ch i:nth-child(6){animation-delay:0.30s}.ch i:nth-child(7){animation-delay:0.36s}
.tb{display:grid;gap:1vmin}.tb p{margin:0;height:3vmin;border-radius:.8vmin;background:color-mix(in srgb,var(--fg) 8%,transparent)}@keyframes up{0%{opacity:0;transform:translateY(3vmin)}12%,88%{opacity:1;transform:none}100%{opacity:0}}@keyframes gr{0%,10%{transform:scaleY(0)}25%,88%{transform:none}100%{transform:scaleY(0)}}</style>`},
{title:'빈 화면 안내',tags:['화면 구성'],code:`<div class=w><div class=es><div class=il><b>📦</b><i class=sh></i></div><h4>아직 저장한 항목이 없어요</h4><p>마음에 드는 상품에 ♡를 눌러 보세요</p><a>둘러보기</a></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.es{display:grid;justify-items:center;gap:1.6vmin;text-align:center}.il{display:grid;justify-items:center}.il b{font-size:14vmin;animation:fl 2.4s ease-in-out infinite}.sh{width:12vmin;height:2vmin;border-radius:50%;background:color-mix(in srgb,var(--fg) 20%,transparent);animation:sd 2.4s ease-in-out infinite}
.es h4{margin:1vmin 0 0;font-size:3.8vmin}.es p{margin:0;opacity:.6;font-weight:400;font-size:2.6vmin}.es a{margin-top:2vmin;padding:2vmin 5vmin;border-radius:99px;background:var(--ac);color:#fff;animation:pu 2.4s infinite}
@keyframes fl{50%{transform:translateY(-3vmin) rotate(-4deg)}}@keyframes sd{50%{transform:scale(.7);opacity:.5}}@keyframes pu{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ac) 55%,transparent)}60%,100%{box-shadow:0 0 0 2.4vmin transparent}}</style>`},
{title:'404 페이지',tags:['화면 구성'],code:`<div class=w><div class=e4><div class=nn><b>4</b><b class=z>0</b><b>4</b></div><i class=uf>🛸</i><p>페이지를 찾을 수 없어요</p><a>← 홈으로</a></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.e4{position:relative;display:grid;justify-items:center;gap:2vmin}.nn{display:flex;gap:1vmin;font:900 22vmin/1 system-ui}.nn b{animation:bo 3s ease-in-out infinite}.nn b:nth-child(2){animation-delay:.2s}.nn b:nth-child(3){animation-delay:.4s}
.z{color:transparent;-webkit-text-stroke:.8vmin var(--ac)}.uf{position:absolute;top:-6vmin;font-size:7vmin;font-style:normal;animation:uf 5s ease-in-out infinite}
.e4 p{margin:0;opacity:.7}.e4 a{padding:1.8vmin 4vmin;border-radius:99px;border:2px solid var(--ac);color:var(--ac)}
@keyframes bo{50%{transform:translateY(-2.4vmin) rotate(-3deg)}}@keyframes uf{0%{transform:translateX(-40vmin) rotate(-10deg)}50%{transform:translateX(30vmin) translateY(-3vmin) rotate(10deg)}100%{transform:translateX(-40vmin) rotate(-10deg)}}</style>`},
{title:'타임라인',tags:['화면 구성'],code:`<div class=w><div class=tl><i class=ln></i><div class=it><em></em><b>2023</b><span>회사 설립</span></div><div class=it><em></em><b>2024</b><span>첫 서비스 출시</span></div><div class=it><em></em><b>2025</b><span>사용자 100만 명</span></div><div class=it><em></em><b>2026</b><span>해외 진출</span></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.tl{position:relative;display:grid;gap:3.4vmin;padding-left:6vmin}.ln{position:absolute;left:1.4vmin;top:1vmin;bottom:1vmin;width:.6vmin;border-radius:1vmin;background:var(--ac);transform-origin:top;animation:ln 6s infinite}
.it{position:relative;display:grid;grid-template-columns:12vmin auto;align-items:center;animation:sl 6s infinite both}.it em{position:absolute;left:-6vmin;width:3.4vmin;height:3.4vmin;border-radius:50%;background:var(--bg);border:.7vmin solid var(--ac);box-sizing:border-box}
.it b{color:var(--ac)}.it span{padding:1.4vmin 2.4vmin;border-radius:1.4vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);font-weight:500}.it:nth-child(2){animation-delay:0.00s}.it:nth-child(3){animation-delay:0.35s}.it:nth-child(4){animation-delay:0.70s}.it:nth-child(5){animation-delay:1.05s}.it:nth-child(6){animation-delay:1.40s}
@keyframes ln{0%{transform:scaleY(0)}35%,88%{transform:none;opacity:1}100%{opacity:0}}@keyframes sl{0%,3%{opacity:0;transform:translateX(4vmin)}12%,88%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'고객 후기 슬라이드',tags:['화면 구성'],code:`<div class=w><div class=ts><p class=st>★★★★★</p><blockquote class=q></blockquote><div class=who><i class=av></i><span><b class=nm></b><small class=jb></small></span></div><div class=dt><u></u><u></u><u></u></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ts{width:66vmin;display:grid;gap:2.4vmin;justify-items:center;text-align:center}.st{margin:0;color:#ffb020;letter-spacing:.6vmin}.q{margin:0;font:600 3.6vmin/1.5 system-ui;min-height:11vmin}.q::before{content:'“';color:var(--ac)}.q::after{content:'”';color:var(--ac)}
.who{display:flex;gap:2vmin;align-items:center;text-align:left}.av{width:8vmin;height:8vmin;border-radius:50%;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)))}.who small{display:block;opacity:.6;font-weight:400;font-size:2.2vmin}
.ch .q,.ch .who{animation:sw .5s cubic-bezier(.2,.8,.2,1)}@keyframes sw{from{opacity:0;transform:translateX(5vmin)}}
.dt{display:flex;gap:1.4vmin}.dt u{width:1.6vmin;height:1.6vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 22%,transparent);transition:.3s}.dt u.on{width:5vmin;background:var(--ac)}</style>
<script>const D=[['일정 관리가 정말 쉬워졌어요. 팀 전체가 만족합니다.','김하늘','디자이너'],['도입 한 달 만에 업무 시간이 절반으로 줄었어요.','이도윤','팀장'],['깔끔한 화면 덕분에 처음 써도 헷갈리지 않아요.','박서연','대학생']],ts=document.querySelector('.ts'),U=[...ts.querySelectorAll('.dt u')];let k=0;
const go=()=>{const[q,n,j]=D[k%3];ts.querySelector('.q').textContent=q;ts.querySelector('.nm').textContent=n;ts.querySelector('.jb').textContent=j;U.forEach((u,i)=>u.classList.toggle('on',i===k%3));ts.classList.remove('ch');void ts.offsetWidth;ts.classList.add('ch');k++};go();setInterval(go,2600)<\/script>`},
{title:'삭제 확인 창',tags:['팝업·알림'],code:`<div class=w><div class=c><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div><i class=s></i><div class=dg><b class=ic>!</b><h4>정말 삭제할까요?</h4><p>삭제한 파일은 되돌릴 수 없어요.</p><div class=bs><a>취소</a><a class=del>삭제</a></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.c{position:absolute;inset:0;padding:5vmin;display:grid;gap:2.4vmin;align-content:start}.c i{height:3vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:40%;height:5vmin;background:var(--ac)}
.c i:nth-child(3){animation:rm 5s infinite}.s{position:absolute;inset:0;background:rgba(0,0,0,.55);animation:sf 5s infinite}
.dg{position:absolute;left:50%;top:50%;width:52vmin;margin:-22vmin 0 0 -26vmin;padding:4vmin;box-sizing:border-box;border-radius:2.4vmin;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);display:grid;gap:1.4vmin;justify-items:center;text-align:center;animation:dp 5s cubic-bezier(.3,1.4,.5,1) infinite}
.ic{width:8vmin;height:8vmin;border-radius:50%;display:grid;place-items:center;background:rgba(255,77,79,.18);color:#ff4d4f;font-size:4.4vmin}.dg h4{margin:0;font-size:3.6vmin}.dg p{margin:0;opacity:.65;font-weight:400;font-size:2.6vmin}
.bs{display:grid;grid-template-columns:1fr 1fr;gap:1.6vmin;width:100%;margin-top:1.6vmin}.bs a{padding:1.8vmin;border-radius:1.4vmin;background:color-mix(in srgb,var(--fg) 12%,transparent)}.del{background:#ff4d4f!important;color:#fff;animation:pr 5s infinite}
@keyframes sf{0%,8%,62%,100%{opacity:0}18%,55%{opacity:1}}@keyframes dp{0%,8%,62%,100%{opacity:0;transform:scale(.85)}18%,55%{opacity:1;transform:none}}@keyframes pr{0%,44%,52%,100%{transform:none}48%{transform:scale(.9)}}
@keyframes rm{0%,58%{opacity:1;transform:none;background:color-mix(in srgb,var(--fg) 14%,transparent)}62%{background:rgba(255,77,79,.6)}75%,92%{opacity:0;transform:translateX(-6vmin)}100%{opacity:1}}</style>`},
{title:'완료 체크 애니메이션',tags:['팝업·알림'],code:`<div class=w><div class=ok><svg viewBox="0 0 100 100"><circle cx=50 cy=50 r=44 pathLength=100 class=cr /><path d="M30 52l14 14 27-30" pathLength=100 class=ck /></svg><h4>결제가 완료되었어요</h4><p>주문번호 20261207-0042</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ok{display:grid;justify-items:center;gap:1.6vmin;text-align:center}.ok svg{width:26vmin;height:26vmin;animation:bo 3.6s infinite}.ok svg *{fill:none;stroke:#22c55e;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100}
.cr{stroke-dashoffset:100;animation:cr 3.6s infinite;transform:rotate(-90deg);transform-origin:center}.ck{stroke-dashoffset:100;animation:ck 3.6s infinite}.ok h4{margin:0;font-size:4vmin;animation:tx 3.6s infinite both}.ok p{margin:0;opacity:.6;font-weight:400;font-size:2.4vmin;animation:tx 3.6s .1s infinite both}
@keyframes cr{0%{stroke-dashoffset:100}25%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}@keyframes ck{0%,25%{stroke-dashoffset:100}40%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}
@keyframes bo{0%,38%,52%,100%{transform:none}45%{transform:scale(1.12)}}@keyframes tx{0%,40%{opacity:0;transform:translateY(2vmin)}52%,90%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'실행 취소 토스트',tags:['팝업·알림'],code:`<div class=w><div class=ls><p>📩 회의 일정 안내</p><p>📩 주문 발송 알림</p><p>📩 이번 주 뉴스레터</p><p>📩 비밀번호 변경 안내</p></div><div class=to><span>메일 1개를 삭제했어요</span><a>실행 취소</a><i class=tm></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.ls{padding:3vmin 5vmin}.ls p{margin:0;height:9vmin;display:flex;align-items:center;border-bottom:1px solid color-mix(in srgb,var(--fg) 12%,transparent);font-weight:500;overflow:hidden;transition:height .35s,opacity .35s,background .3s}.ls p.gone{height:0;opacity:0;border-width:0}.ls p.back{background:color-mix(in srgb,var(--ac) 20%,transparent)}
.to{position:absolute;left:50%;bottom:4vmin;display:flex;gap:4vmin;align-items:center;padding:2.4vmin 3vmin;border-radius:1.6vmin;background:var(--fg);color:var(--bg);font-size:2.6vmin;overflow:hidden;transform:translate(-50%,200%);transition:transform .4s cubic-bezier(.3,1.3,.5,1)}
.to a{color:var(--ac);font-weight:900}.to.pr a{opacity:.6}.tm{position:absolute;left:0;bottom:0;height:.6vmin;width:100%;background:var(--ac);transform-origin:left}.to.on{transform:translate(-50%,0)}.to.on .tm{animation:tm 3s linear forwards}@keyframes tm{to{transform:scaleX(0)}}</style>
<script>const p=document.querySelectorAll('.ls p')[1],to=document.querySelector('.to');let s=0;
setInterval(()=>{s=(s+1)%10;if(s===1){p.classList.add('gone');to.classList.add('on')}if(s===4)to.classList.add('pr');if(s===5){to.classList.remove('on','pr');p.classList.remove('gone');p.classList.add('back')}if(s===7)p.classList.remove('back')},500)<\/script>`},
{title:'네온 글자',tags:['텍스트 효과'],code:`<div class=w><h1 class=ne>OPEN<span>24시</span></h1></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.w{background:#0a0810}.ne{margin:0;display:grid;justify-items:center;font:900 16vmin/1 system-ui;color:#fff0fa;text-shadow:0 0 .6vmin #fff,0 0 2vmin #ff3fa4,0 0 5vmin #ff3fa4,0 0 10vmin #ff3fa4;animation:fk 4s infinite}
.ne span{font-size:6vmin;color:#e8fbff;text-shadow:0 0 .6vmin #fff,0 0 2vmin #2de2e6,0 0 5vmin #2de2e6;animation:fk 3s .7s infinite}
@keyframes fk{0%,18%,22%,25%,53%,57%,100%{opacity:1}20%,24%,55%{opacity:.35;text-shadow:none}}</style>`},
{title:'원을 따라 도는 글자',tags:['텍스트 효과'],code:`<div class=w><div class=rt><svg viewBox="0 0 100 100"><defs><path id=cp d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0"/></defs><text><textPath href="#cp">바이브 코딩 · 모션 레퍼런스 · 용어 사전 · </textPath></text></svg><b>↓</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.rt{position:relative;width:40vmin;height:40vmin;display:grid;place-items:center}.rt svg{position:absolute;inset:0;animation:r 12s linear infinite}.rt text{fill:var(--fg);font:800 12px system-ui}
.rt b{width:14vmin;height:14vmin;border-radius:50%;display:grid;place-items:center;background:var(--ac);color:#fff;font-size:6vmin;animation:b 1.6s ease-in-out infinite}@keyframes r{to{transform:rotate(1turn)}}@keyframes b{50%{transform:translateY(1.2vmin)}}</style>`},
{title:'입체(3D) 글자',tags:['텍스트 효과'],code:`<div class=w><h1 class=x3>POP!</h1></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.w{perspective:80vmin}.x3{margin:0;font:900 20vmin/1 system-ui;color:#fff;text-shadow:0.18vmin 0.18vmin 0 color-mix(in srgb,var(--ac) 70%,#000),0.36vmin 0.36vmin 0 color-mix(in srgb,var(--ac) 67%,#000),0.54vmin 0.54vmin 0 color-mix(in srgb,var(--ac) 64%,#000),0.72vmin 0.72vmin 0 color-mix(in srgb,var(--ac) 61%,#000),0.90vmin 0.90vmin 0 color-mix(in srgb,var(--ac) 58%,#000),1.08vmin 1.08vmin 0 color-mix(in srgb,var(--ac) 55%,#000),1.26vmin 1.26vmin 0 color-mix(in srgb,var(--ac) 52%,#000),1.44vmin 1.44vmin 0 color-mix(in srgb,var(--ac) 49%,#000),1.62vmin 1.62vmin 0 color-mix(in srgb,var(--ac) 46%,#000),1.80vmin 1.80vmin 0 color-mix(in srgb,var(--ac) 43%,#000),1.98vmin 1.98vmin 0 color-mix(in srgb,var(--ac) 40%,#000),2.16vmin 2.16vmin 0 color-mix(in srgb,var(--ac) 37%,#000),2.6vmin 3.4vmin 3vmin rgba(0,0,0,.45);animation:t 3s ease-in-out infinite}
@keyframes t{0%,100%{transform:rotateX(14deg) rotateY(-16deg) rotate(-3deg)}50%{transform:rotateX(6deg) rotateY(14deg) rotate(2deg)}}</style>`},
{title:'액체 방울 (메타볼)',tags:['배경 효과'],code:`<div class=w><div class=gw><i class=m0></i><i class=m1></i><i class=m2></i><i class=m3></i><i class=m4></i></div><i class=ov></i></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.gw{position:absolute;inset:0;background:#000;filter:contrast(28)}.gw i{position:absolute;left:50%;top:50%;width:18vmin;height:18vmin;margin:-9vmin;border-radius:50%;background:#fff;filter:blur(2.6vmin)}
.m0{width:24vmin!important;height:24vmin!important;margin:-12vmin!important}.m1{animation:a1 5s ease-in-out infinite}.m2{animation:a2 6s ease-in-out infinite}.m3{animation:a3 4.4s ease-in-out infinite}.m4{width:12vmin!important;height:12vmin!important;margin:-6vmin!important;animation:a4 7s ease-in-out infinite}
.ov{position:absolute;inset:0;background:linear-gradient(135deg,var(--ac),#ff6b9d 60%,#ffd166);mix-blend-mode:multiply}
@keyframes a1{50%{transform:translate(28vmin,-8vmin)}}@keyframes a2{50%{transform:translate(-30vmin,10vmin)}}@keyframes a3{50%{transform:translate(4vmin,22vmin)}}@keyframes a4{0%,100%{transform:translate(-20vmin,-18vmin)}50%{transform:translate(22vmin,18vmin)}}</style>`},
{title:'클릭 물결 배경',tags:['배경 효과'],code:`<div class=w><h2>Tap anywhere</h2></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.w{background:radial-gradient(circle at 50% 120%,color-mix(in srgb,var(--ac) 35%,transparent),var(--bg) 70%);cursor:pointer}.w h2{margin:0;font:900 7vmin system-ui;opacity:.8;pointer-events:none}
.rp{position:absolute;width:4vmin;height:4vmin;margin:-2vmin;border-radius:50%;border:.5vmin solid var(--ac);pointer-events:none;animation:rp 1.6s cubic-bezier(.2,.6,.3,1) forwards}.rp:nth-of-type(3n+2){border-color:#9ad6ff}
@keyframes rp{from{transform:scale(0);opacity:1}to{transform:scale(9);opacity:0;border-width:.1vmin}}</style>
<script>const w=document.querySelector('.w');const drop=(x,y)=>{for(let i=0;i<3;i++){const r=document.createElement('i');r.className='rp';r.style.left=x+'px';r.style.top=y+'px';r.style.animationDelay=i*.18+'s';w.append(r);setTimeout(()=>r.remove(),2200)}};
w.onpointerdown=e=>{const b=w.getBoundingClientRect();drop(e.clientX-b.left,e.clientY-b.top)};setInterval(()=>drop(Math.random()*w.clientWidth,Math.random()*w.clientHeight),900)<\/script>`},
{title:'스크롤 안내 아이콘',tags:['스크롤'],code:`<div class=w><h2>Welcome</h2><div class=si><span class=ms><i></i></span><span class=cv><b></b><b></b><b></b></span><small>SCROLL</small></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));color:#fff}.w h2{margin:0;font:900 11vmin system-ui}.si{position:absolute;bottom:4vmin;left:50%;transform:translateX(-50%);display:grid;justify-items:center;gap:1.4vmin}
.ms{width:6vmin;height:9.6vmin;border:.5vmin solid #fff;border-radius:99px;display:flex;justify-content:center;box-sizing:border-box}.ms i{width:1vmin;height:2vmin;margin-top:1.4vmin;border-radius:1vmin;background:#fff;animation:wh 1.6s infinite}
.cv{display:grid}.cv b{width:3vmin;height:3vmin;margin-top:-1.4vmin;border-right:.5vmin solid #fff;border-bottom:.5vmin solid #fff;transform:rotate(45deg);animation:ch 1.6s infinite}.cv b:nth-child(2){animation-delay:.2s}.cv b:nth-child(3){animation-delay:.4s}
small{font-size:1.8vmin;letter-spacing:.6vmin;opacity:.8}@keyframes wh{0%{transform:none;opacity:1}70%{transform:translateY(3.4vmin);opacity:0}100%{opacity:0}}@keyframes ch{0%,100%{opacity:.15}40%{opacity:1}}</style>`},
{title:'스크롤하면 작아지는 헤더',tags:['스크롤'],code:`<div class=sv><header><b>LOGO</b><nav><span>소개</span><span>제품</span><span>문의</span></nav></header><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div><div class=k><i></i><i></i><i></i></div></div>
<style>.sv{position:relative;width:84vw;height:74vh;overflow:auto;scrollbar-width:none;border-radius:2.4vmin;border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);background:var(--bg);font:800 3vmin system-ui,sans-serif;color:var(--fg)}.sv::-webkit-scrollbar{display:none}.k{margin:4vmin;padding:4vmin;border-radius:2vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);display:grid;gap:2vmin}.k i{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 16%,transparent)}.k i:first-child{width:45%;height:4vmin;background:var(--ac)}.k i:last-child{width:70%}
header{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;height:18vmin;padding:0 5vmin;background:var(--bg);transition:height .35s,box-shadow .35s,background .35s}
header b{font-size:6vmin;color:var(--ac);transition:font-size .35s}header nav{display:flex;gap:4vmin;font-size:2.8vmin}
.sm header{height:9vmin;box-shadow:0 1.4vmin 3vmin rgba(0,0,0,.35);background:color-mix(in srgb,var(--fg) 7%,var(--bg))}.sm header b{font-size:3.6vmin}</style>
<script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1600)+1)/2*(s.scrollHeight-s.clientHeight);s.classList.toggle('sm',s.scrollTop>30)},16)<\/script>`},
{title:'흐린 사진이 선명해지는 로딩',tags:['로딩'],code:`<div class=w><div class=gl><div class=im style="animation-delay:0.00s"><i style="animation-delay:0.00s"></i></div><div class=im style="animation-delay:0.25s"><i style="animation-delay:0.25s"></i></div><div class=im style="animation-delay:0.50s"><i style="animation-delay:0.50s"></i></div><div class=im style="animation-delay:0.75s"><i style="animation-delay:0.75s"></i></div><div class=im style="animation-delay:1.00s"><i style="animation-delay:1.00s"></i></div><div class=im style="animation-delay:1.25s"><i style="animation-delay:1.25s"></i></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.gl{display:grid;grid-template-columns:repeat(3,22vmin);gap:2vmin}.im{height:16vmin;border-radius:1.6vmin;overflow:hidden}
.im i{display:block;height:100%;background:radial-gradient(circle at 30% 35%,#ffd166 0 3vmin,transparent 3.2vmin),radial-gradient(circle at 70% 80%,#ff6b9d 0 6vmin,transparent 6.2vmin),linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));animation:bu 5s infinite both}
.im:nth-child(2n) i{filter:hue-rotate(60deg)}.im:nth-child(3n) i{filter:hue-rotate(-50deg)}
@keyframes bu{0%,20%{filter:blur(2.6vmin) saturate(.5);transform:scale(1.15)}40%,90%{filter:none;transform:none}100%{filter:blur(2.6vmin) saturate(.5);transform:scale(1.15)}}</style>`},
{title:'앱 시작 화면 (스플래시)',tags:['로딩'],code:`<div class=ph><div class=c><i></i><i></i><i></i><i></i><i style="width:70%"></i><i></i></div><div class=sp><b class=lg>◆</b></div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}.c{position:absolute;inset:0;padding:4vmin;display:grid;gap:2vmin;align-content:start}.c i{height:2.4vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}.c i:first-child{width:50%;height:4vmin;background:var(--ac)}.c i:nth-child(3n){height:14vmin}
.c{animation:ap 4s infinite}.sp{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));animation:sp 4s infinite}.lg{font-size:14vmin;color:#fff;animation:lg 4s infinite}
@keyframes lg{0%{transform:scale(0)}15%{transform:scale(1.2)}22%,50%{transform:none}68%,100%{transform:scale(12);opacity:0}}@keyframes sp{0%,52%{opacity:1}68%,100%{opacity:0}}
@keyframes ap{0%,55%{transform:scale(.92);opacity:0}72%,100%{transform:none;opacity:1}}</style>`},
{title:'단계 문구가 바뀌는 로딩',tags:['로딩'],code:`<div class=w><div class=sl><i class=sp></i><div class=tx><span></span></div><div class=pg><u></u></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.sl{display:grid;justify-items:center;gap:3vmin;width:56vmin}.sp{width:10vmin;height:10vmin;border-radius:50%;border:1vmin solid color-mix(in srgb,var(--ac) 25%,transparent);border-top-color:var(--ac);box-sizing:border-box;animation:r .8s linear infinite}
.dn .sp{animation:none;border-color:#22c55e;display:grid;place-items:center}.dn .sp::after{content:'✓';color:#22c55e;font-size:5vmin;font-style:normal}
.tx{height:5vmin;overflow:hidden;font-size:3.4vmin}.tx span{display:block;line-height:5vmin;animation:in .4s cubic-bezier(.2,.8,.2,1)}.pg{width:100%;height:1.2vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 12%,transparent);overflow:hidden}.pg u{display:block;height:100%;background:var(--ac);transition:width .8s}
@keyframes r{to{transform:rotate(1turn)}}@keyframes in{from{transform:translateY(100%);opacity:0}}</style>
<script>const sl=document.querySelector('.sl'),tx=sl.querySelector('.tx'),u=sl.querySelector('u'),M=['파일 올리는 중…','내용 분석 중…','요약 만드는 중…','거의 다 됐어요…','완료!'];let k=0;
setInterval(()=>{const i=k++%6;if(i===5)return;tx.innerHTML='<span>'+M[i]+'</span>';u.style.width=(i+1)*20+'%';sl.classList.toggle('dn',i===4)},1000)<\/script>`},
{title:'카드 확대 전환',tags:['전환'],code:`<div class=w><div class=gd><i></i><i></i><i></i><i></i><i></i><i></i></div><div class=ex><div class=hd>Today</div><div class=bd><b></b><b></b><b style="width:60%"></b></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.gd{position:absolute;inset:4vmin;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:3vmin;animation:dm 5s infinite}.gd i{border-radius:2vmin;background:color-mix(in srgb,var(--fg) 9%,transparent)}
.ex{position:absolute;overflow:hidden;border-radius:2vmin;background:var(--bg);box-shadow:0 3vmin 8vmin rgba(0,0,0,.5);animation:ex 5s cubic-bezier(.5,0,.15,1) infinite}
.hd{height:26vmin;display:grid;place-items:end start;padding:3vmin;box-sizing:border-box;background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));color:#fff;font:900 5vmin system-ui;animation:hd 5s cubic-bezier(.5,0,.15,1) infinite}
.bd{padding:3vmin;display:grid;gap:2vmin;animation:bd 5s infinite}.bd b{height:2.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 14%,transparent)}
@keyframes ex{0%,15%,90%,100%{left:calc(33.3% + 2vmin);top:4vmin;width:calc(33.3% - 4vmin);height:calc(50% - 5.5vmin);border-radius:2vmin}35%,70%{left:0;top:0;width:100%;height:100%;border-radius:0}}
@keyframes hd{0%,15%,90%,100%{height:100%}35%,70%{height:26vmin}}@keyframes bd{0%,30%,78%,100%{opacity:0}42%,68%{opacity:1}}@keyframes dm{0%,15%,90%,100%{opacity:1}35%,70%{opacity:.3}}</style>`},
{title:'큐브 페이지 전환',tags:['전환'],code:`<div class=w><div class=sc><div class=cb><div class=f1>1</div><div class=f2>2</div><div class=f3>3</div><div class=f4>4</div></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.sc{width:44vmin;height:56vmin;perspective:120vmin}.cb{position:relative;width:100%;height:100%;transform-style:preserve-3d;animation:cb 8s cubic-bezier(.6,0,.2,1) infinite}
.cb div{position:absolute;inset:0;border-radius:2vmin;display:grid;place-items:center;font:900 14vmin system-ui;color:#fff;backface-visibility:hidden}
.f1{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--fg)));transform:translateZ(22vmin)}.f2{background:linear-gradient(135deg,#ff6b9d,#ffd166);transform:rotateY(90deg) translateZ(22vmin)}.f3{background:linear-gradient(135deg,#2de2c6,#2f7bff);transform:rotateY(180deg) translateZ(22vmin)}.f4{background:linear-gradient(135deg,#a95bff,#ff6b9d);transform:rotateY(270deg) translateZ(22vmin)}
@keyframes cb{0%,18%{transform:translateZ(-22vmin)}25%,43%{transform:translateZ(-22vmin) rotateY(-90deg)}50%,68%{transform:translateZ(-22vmin) rotateY(-180deg)}75%,93%{transform:translateZ(-22vmin) rotateY(-270deg)}100%{transform:translateZ(-22vmin) rotateY(-360deg)}}</style>`},
{title:'과장',tags:['움직임 원리'],code:`<div class=w><div class=st><div class=col><i class=b1></i><span>보통</span></div><div class=col><i class=b2></i><span>과장</span></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.st{display:flex;gap:16vmin}.col{display:grid;justify-items:center;align-content:end;height:56vmin;border-bottom:2px solid color-mix(in srgb,var(--fg) 18%,transparent);width:24vmin;position:relative}.col span{position:absolute;bottom:-5vmin;font-size:2.6vmin;opacity:.7}
.col i{width:10vmin;height:10vmin;border-radius:50%;transform-origin:bottom}.b1{background:color-mix(in srgb,var(--fg) 45%,transparent);animation:h1 1.4s infinite}.b2{background:var(--ac);animation:h2 1.4s infinite}
@keyframes h1{0%,100%{transform:none;animation-timing-function:ease-out}50%{transform:translateY(-14vmin);animation-timing-function:ease-in}}
@keyframes h2{0%,100%{transform:scale(1.5,.55)}10%{transform:scale(.7,1.45);animation-timing-function:ease-out}50%{transform:translateY(-40vmin) scale(.85,1.15);animation-timing-function:ease-in}90%{transform:scale(.75,1.35)}}</style>`},
{title:'2차 동작',tags:['움직임 원리'],code:`<div class=w><div class=tk><div class=ch><div class=bd><i class=e1></i><i class=e2></i></div><i class=hd></i></div></div><p>주 동작: 걷기 · 2차 동작: 손 흔들기, 눈 깜빡임</p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center;align-content:center;gap:5vmin}.w p{margin:0;opacity:.6;font-size:2.6vmin}.tk{position:relative;width:70vmin;height:22vmin;border-bottom:2px solid color-mix(in srgb,var(--fg) 15%,transparent)}
.ch{position:absolute;bottom:0;left:0;animation:wk 6s ease-in-out infinite}.bd{position:relative;width:14vmin;height:16vmin;border-radius:7vmin 7vmin 3vmin 3vmin;background:var(--ac);animation:bob .5s ease-in-out infinite alternate}
.bd i{position:absolute;top:4.4vmin;width:2vmin;height:2.6vmin;border-radius:1vmin;background:#fff;animation:bl 3s infinite}.e1{left:3.6vmin}.e2{left:8.2vmin}
.hd{position:absolute;right:-3vmin;top:3vmin;width:5vmin;height:2.2vmin;border-radius:2vmin;background:var(--ac);transform-origin:left center;animation:wv .45s ease-in-out infinite alternate}
@keyframes wk{0%,100%{left:0}50%{left:52vmin}}@keyframes bob{to{transform:translateY(-1.4vmin)}}@keyframes bl{0%,44%,50%,100%{transform:none}47%{transform:scaleY(.1)}}@keyframes wv{from{transform:rotate(-60deg)}to{transform:rotate(-20deg)}}</style>`},
{title:'타이밍',tags:['움직임 원리'],code:`<div class=w><p><span>0.4초 가벼움</span><b><i style="width:3.4vmin;height:3.4vmin;top:1.8vmin;animation:tm .4s"></i></b></p><p><span>1초 보통</span><b><i style="animation:tm 1s"></i></b></p><p><span>2초 무거움</span><b><i style="width:6vmin;height:6vmin;top:.5vmin;background:color-mix(in srgb,var(--ac) 60%,#000);animation:tm 2s"></i></b></p></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;align-content:center;gap:2.2vmin;padding:0 6vmin}p{margin:0;display:grid;grid-template-columns:26vmin 1fr;align-items:center}span{font:600 2.6vmin ui-monospace,monospace;opacity:.7}
p b{position:relative;height:7vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 7%,transparent)}p i{position:absolute;left:4vmin;top:1vmin;width:5vmin;height:5vmin;border-radius:50%;background:var(--ac)}
p i{animation-timing-function:cubic-bezier(.6,0,.4,1)!important;animation-iteration-count:infinite!important;animation-direction:alternate!important}@keyframes tm{from{left:4vmin}to{left:calc(100% - 8vmin)}}</style>`},
{title:'전후 비교 슬라이더',tags:['미디어'],code:`<div class=w><div class=ba><div class=af><em>AFTER</em></div><div class=bf><em>BEFORE</em></div><i class=hd><b>⇆</b></i></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ba{position:relative;width:66vmin;height:44vmin;border-radius:2vmin;overflow:hidden;--x:50%}.ba>div{position:absolute;inset:0;background:radial-gradient(circle at 30% 35%,#ffd166 0 5vmin,transparent 5.2vmin),radial-gradient(circle at 72% 70%,#ff6b9d 0 9vmin,transparent 9.2vmin),linear-gradient(160deg,#2f7bff,var(--ac) 60%,#1b1340)}.bf{filter:grayscale(1) blur(.4vmin) brightness(.8);clip-path:inset(0 calc(100% - var(--x)) 0 0)}
.ba em{position:absolute;top:2vmin;padding:.6vmin 1.4vmin;border-radius:.8vmin;background:rgba(0,0,0,.45);color:#fff;font:800 2vmin system-ui;font-style:normal}.af em{right:2vmin}.bf em{left:2vmin}
.hd{position:absolute;top:0;bottom:0;left:var(--x);width:.6vmin;margin-left:-.3vmin;background:#fff}.hd b{position:absolute;top:50%;left:50%;width:8vmin;height:8vmin;margin:-4vmin;border-radius:50%;background:#fff;color:#222;display:grid;place-items:center;font-size:3.6vmin;box-shadow:0 1vmin 3vmin rgba(0,0,0,.4)}</style>
<script>const b=document.querySelector('.ba');setInterval(()=>b.style.setProperty('--x',(50+38*Math.sin(Date.now()/1100))+'%'),16)<\/script>`},
{title:'영상 재생 컨트롤',tags:['미디어'],code:`<div class=w><div class=vp><div class=sc><i></i><i></i></div><b class=big>▶</b><div class=bar><div class=pg><u class=bf></u><u class=pl></u><em class=th></em></div><div class=rw><span class=pp>❚❚</span><span class=tm>0:00 / 1:30</span><span class=sp></span><span>🔊</span><span>⛶</span></div></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.vp{position:relative;width:72vmin;height:42vmin;border-radius:2vmin;overflow:hidden;background:#000;color:#fff}.sc{position:absolute;inset:0;background:radial-gradient(circle at 30% 35%,#ffd166 0 5vmin,transparent 5.2vmin),radial-gradient(circle at 72% 70%,#ff6b9d 0 9vmin,transparent 9.2vmin),linear-gradient(160deg,#2f7bff,var(--ac) 60%,#1b1340);animation:pn 9s ease-in-out infinite alternate}.sc i{position:absolute;bottom:0;width:30%;height:40%;background:rgba(0,0,0,.35);border-radius:3vmin 3vmin 0 0;left:10%}.sc i+i{left:55%;height:60%}
.big{position:absolute;left:50%;top:50%;width:12vmin;height:12vmin;margin:-6vmin;border-radius:50%;background:rgba(0,0,0,.5);display:grid;place-items:center;font-size:5vmin;opacity:0;transform:scale(1.4);transition:.35s}.paused .big{opacity:1;transform:none}
.bar{position:absolute;left:0;right:0;bottom:0;padding:5vmin 2.4vmin 1.6vmin;background:linear-gradient(transparent,rgba(0,0,0,.75));transition:opacity .4s,transform .4s}.idle .bar{opacity:0;transform:translateY(2vmin)}
.pg{position:relative;height:1vmin;border-radius:1vmin;background:rgba(255,255,255,.25)}.pg u{position:absolute;left:0;top:0;bottom:0;border-radius:1vmin}.bf{background:rgba(255,255,255,.4)}.pl{background:#ff3b30}.th{position:absolute;top:50%;width:2.4vmin;height:2.4vmin;margin:-1.2vmin;border-radius:50%;background:#ff3b30}
.rw{display:flex;gap:3vmin;align-items:center;margin-top:1.6vmin;font-size:2.6vmin}.tm{font:600 2.2vmin ui-monospace,monospace}.sp{flex:1}@keyframes pn{to{transform:scale(1.15) translateX(-3vmin)}}</style>
<script>const v=document.querySelector('.vp'),pl=v.querySelector('.pl'),bf=v.querySelector('.bf'),th=v.querySelector('.th'),tm=v.querySelector('.tm'),pp=v.querySelector('.pp');let t=0,s=0,f=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
setInterval(()=>{s=(s+1)%60;const paused=s>=40&&s<48;v.classList.toggle('paused',paused);v.classList.toggle('idle',s>=12&&s<36);pp.textContent=paused?'▶':'❚❚';if(!paused)t=(t+.5)%90;
const p=t/90*100;pl.style.width=p+'%';th.style.left=p+'%';bf.style.width=Math.min(100,p+18)+'%';tm.textContent=f(Math.floor(t))+' / 1:30'},100)<\/script>`},
{title:'음악 파형',tags:['미디어'],code:`<div class=w><div class=ap><b class=pb>❚❚</b><div class=wf><i style="height:18%"></i><i style="height:54%"></i><i style="height:75%"></i><i style="height:74%"></i><i style="height:56%"></i><i style="height:31%"></i><i style="height:21%"></i><i style="height:23%"></i><i style="height:25%"></i><i style="height:39%"></i><i style="height:43%"></i><i style="height:29%"></i><i style="height:36%"></i><i style="height:67%"></i><i style="height:86%"></i><i style="height:83%"></i><i style="height:58%"></i><i style="height:23%"></i><i style="height:44%"></i><i style="height:58%"></i><i style="height:52%"></i><i style="height:36%"></i><i style="height:21%"></i><i style="height:19%"></i><i style="height:31%"></i><i style="height:51%"></i><i style="height:65%"></i><i style="height:61%"></i><i style="height:38%"></i><i style="height:34%"></i><i style="height:68%"></i><i style="height:84%"></i><i style="height:78%"></i><i style="height:54%"></i><i style="height:25%"></i><i style="height:31%"></i><i style="height:35%"></i><i style="height:24%"></i><i style="height:26%"></i><i style="height:30%"></i><i style="height:18%"></i><i style="height:43%"></i><i style="height:70%"></i><i style="height:82%"></i><i style="height:73%"></i><i style="height:44%"></i><i style="height:29%"></i><i style="height:60%"></i></div><span class=tm>0:00</span></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ap{display:flex;align-items:center;gap:3vmin;width:76vmin;padding:2.4vmin 3vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 8%,transparent)}.pb{flex:none;width:9vmin;height:9vmin;border-radius:50%;display:grid;place-items:center;background:var(--ac);color:#fff;font-size:3vmin}
.wf{flex:1;height:10vmin;display:flex;align-items:center;gap:.4vmin}.wf i{flex:1;border-radius:1vmin;background:color-mix(in srgb,var(--fg) 25%,transparent);transition:background .15s}.wf i.on{background:var(--ac)}.wf i.cur{animation:jm .3s infinite alternate}.tm{font:600 2.4vmin ui-monospace,monospace;opacity:.7}
@keyframes jm{to{transform:scaleY(1.25)}}</style>
<script>const I=[...document.querySelectorAll('.wf i')],tm=document.querySelector('.tm');let k=0;setInterval(()=>{k=(k+1)%(I.length+8);I.forEach((e,i)=>{e.classList.toggle('on',i<k);e.classList.toggle('cur',i===k-1)});const s=Math.floor(Math.min(k,I.length)/2);tm.textContent='0:'+String(s).padStart(2,'0')},120)<\/script>`},
{title:'스토리 진행 막대',tags:['미디어'],code:`<div class=ph><div class=sl></div><div class=bars><i><u></u></i><i><u></u></i><i><u></u></i><i><u></u></i></div><div class=hd><em></em>my_story · 2시간</div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.sl{position:absolute;inset:0;transition:background .4s;display:grid;place-items:center;font:900 16vmin system-ui;color:rgba(255,255,255,.85)}.bars{position:absolute;left:2vmin;right:2vmin;top:2vmin;display:flex;gap:1vmin}.bars i{flex:1;height:.8vmin;border-radius:1vmin;background:rgba(255,255,255,.35);overflow:hidden}
.bars u{display:block;height:100%;background:#fff;transform-origin:left;transform:scaleX(0)}.bars i.dn u{transform:none}.bars i.cur u{animation:f 2.2s linear forwards}@keyframes f{to{transform:none}}
.hd{position:absolute;left:2.4vmin;top:5vmin;display:flex;gap:1.4vmin;align-items:center;color:#fff;font-size:2.2vmin}.hd em{width:5vmin;height:5vmin;border-radius:50%;background:#fff}.sl.in{animation:in .4s}@keyframes in{from{opacity:.4;transform:scale(1.05)}}</style>
<script>const B=[...document.querySelectorAll('.bars i')],sl=document.querySelector('.sl'),C=['linear-gradient(160deg,#7c5cff,#ff6b9d)','linear-gradient(160deg,#ffb020,#ff5a5f)','linear-gradient(160deg,#2de2c6,#2f7bff)','linear-gradient(160deg,#a95bff,#1b1340)'];let k=0;
const go=()=>{const j=k++%4;B.forEach((b,i)=>{b.className=i<j?'dn':i===j?'cur':''});void B[j].offsetWidth;sl.style.background=C[j];sl.textContent=j+1;sl.classList.remove('in');void sl.offsetWidth;sl.classList.add('in')};go();setInterval(go,2200)<\/script>`},
{title:'사진 썸네일 갤러리',tags:['미디어'],code:`<div class=w><div class=gv><div class=mn></div><div class=th></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.gv{display:grid;gap:2vmin;width:62vmin}.mn{height:40vmin;border-radius:2vmin;transition:background .45s}.mn.in{animation:in .45s}@keyframes in{from{opacity:.3;transform:scale(.97)}}
.th{display:grid;grid-template-columns:repeat(5,1fr);gap:1.6vmin}.th i{height:9vmin;border-radius:1.2vmin;opacity:.5;transition:.25s;outline:.5vmin solid transparent;outline-offset:.4vmin}.th i.on{opacity:1;outline-color:var(--ac)}</style>
<script>const C=['linear-gradient(135deg,#7c5cff,#2de2c6)','linear-gradient(135deg,#ff6b9d,#ffd166)','linear-gradient(135deg,#2f7bff,#a95bff)','linear-gradient(135deg,#22c55e,#14b8a6)','linear-gradient(135deg,#ff5a5f,#ffb020)'],mn=document.querySelector('.mn'),th=document.querySelector('.th');
C.forEach(c=>{const i=document.createElement('i');i.style.background=c;th.append(i)});const I=[...th.children];let k=0;
const go=()=>{const j=k++%5;I.forEach((x,n)=>x.classList.toggle('on',n===j));mn.style.background=C[j];mn.classList.remove('in');void mn.offsetWidth;mn.classList.add('in')};I.forEach((x,n)=>x.onclick=()=>{k=n;go()});go();setInterval(go,1500)<\/script>`},
{title:'넘기는 카드 (스와이프)',tags:['터치·제스처'],code:`<div class=w><div class=st><div class=cd style="background:linear-gradient(160deg,#7c5cff,#2de2c6)"><em class=ok>LIKE</em><em class=no>NOPE</em><b>카드 1</b></div><div class=cd style="background:linear-gradient(160deg,#ff6b9d,#ffd166)"><em class=ok>LIKE</em><em class=no>NOPE</em><b>카드 2</b></div><div class=cd style="background:linear-gradient(160deg,#2f7bff,#a95bff)"><em class=ok>LIKE</em><em class=no>NOPE</em><b>카드 3</b></div><div class=cd style="background:linear-gradient(160deg,#22c55e,#14b8a6)"><em class=ok>LIKE</em><em class=no>NOPE</em><b>카드 4</b></div><div class=cd style="background:linear-gradient(160deg,#ff5a5f,#ffb020)"><em class=ok>LIKE</em><em class=no>NOPE</em><b>카드 5</b></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.st{position:relative;width:36vmin;height:50vmin}.cd{position:absolute;inset:0;border-radius:3vmin;box-shadow:0 2vmin 5vmin rgba(0,0,0,.35);transition:transform .55s cubic-bezier(.3,.7,.3,1),opacity .55s;display:grid;place-items:end start;padding:3vmin;box-sizing:border-box;color:#fff}
.cd em{position:absolute;top:4vmin;padding:.6vmin 1.6vmin;border:.6vmin solid;border-radius:1vmin;font:900 4vmin system-ui;font-style:normal;opacity:0;transition:opacity .2s}.ok{left:3vmin;color:#4ade80;transform:rotate(-15deg)}.no{right:3vmin;color:#ff4d4f;transform:rotate(15deg)}.r .ok,.l .no{opacity:1}</style>
<script>let C=[...document.querySelectorAll('.cd')],d=1;const lay=()=>C.forEach((c,i)=>{c.style.zIndex=9-i;c.style.opacity=i<3?1:0;c.style.transform='translateY('+i*2.6+'vmin) scale('+(1-i*.06)+')'});lay();
setInterval(()=>{const t=C[0];t.classList.add(d>0?'r':'l');t.style.transform='translate('+d*70+'vmin,-4vmin) rotate('+d*28+'deg)';t.style.opacity=0;d=-d;
setTimeout(()=>{t.classList.remove('r','l');t.style.transition='none';C.push(C.shift());lay();void t.offsetWidth;t.style.transition=''},560)},1600)<\/script>`},
{title:'두 손가락 확대 (핀치 줌)',tags:['터치·제스처'],code:`<div class=ph><div class=im></div><i class=f1></i><i class=f2></i><b class=z>1.0×</b></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.ph{display:grid;place-items:center}.im{width:100%;height:60%;background:radial-gradient(circle at 30% 35%,#ffd166 0 5vmin,transparent 5.2vmin),radial-gradient(circle at 72% 70%,#ff6b9d 0 9vmin,transparent 9.2vmin),linear-gradient(160deg,#2f7bff,var(--ac) 60%,#1b1340);animation:z 4s ease-in-out infinite}
.f1,.f2{position:absolute;left:50%;top:50%;width:7vmin;height:7vmin;margin:-3.5vmin;border-radius:50%;background:rgba(255,255,255,.35);border:.5vmin solid #fff;box-sizing:border-box;animation:f1 4s ease-in-out infinite}.f2{animation-name:f2}.z{position:absolute;top:3vmin;right:3vmin;padding:.6vmin 1.4vmin;border-radius:1vmin;background:rgba(0,0,0,.5);color:#fff;font-size:2.2vmin}
@keyframes z{0%,10%,90%,100%{transform:none}40%,60%{transform:scale(2.2)}}@keyframes f1{0%,5%{transform:translate(-4vmin,4vmin);opacity:0}10%{opacity:1}40%,55%{transform:translate(-13vmin,13vmin);opacity:1}62%{opacity:1}90%{transform:translate(-4vmin,4vmin);opacity:1}100%{opacity:0}}
@keyframes f2{0%,5%{transform:translate(4vmin,-4vmin);opacity:0}10%{opacity:1}40%,55%{transform:translate(13vmin,-13vmin);opacity:1}90%{transform:translate(4vmin,-4vmin);opacity:1}100%{opacity:0}}</style>
<script>const z=document.querySelector('.z'),im=document.querySelector('.im');setInterval(()=>{const m=new DOMMatrix(getComputedStyle(im).transform);z.textContent=m.a.toFixed(1)+'×'},100)<\/script>`},
{title:'길게 누르기',tags:['터치·제스처'],code:`<div class=w><div class=lp><div class=it>💬 메시지를 길게 눌러 보세요</div><svg viewBox="0 0 40 40"><circle cx=20 cy=20 r=17 pathLength=100 /></svg><i class=fg></i><div class=mn><span>❤️</span><span>😂</span><span>😮</span><span>👍</span><span>↩︎ 답장</span></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.lp{position:relative;display:grid;place-items:center}.it{padding:3vmin 4vmin;border-radius:3vmin;background:color-mix(in srgb,var(--fg) 12%,transparent);font-weight:500;animation:it 4s infinite}
.lp svg{position:absolute;width:12vmin;height:12vmin;left:50%;top:50%;margin:-6vmin;transform:rotate(-90deg);animation:sv 4s infinite}.lp circle{fill:none;stroke:var(--ac);stroke-width:4;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;animation:rg 4s linear infinite}
.fg{position:absolute;left:50%;top:50%;width:7vmin;height:7vmin;margin:-3.5vmin;border-radius:50%;background:rgba(255,255,255,.35);border:.5vmin solid #fff;box-sizing:border-box;background:color-mix(in srgb,var(--ac) 35%,transparent);animation:fg 4s infinite}
.mn{position:absolute;bottom:calc(100% + 2vmin);display:flex;gap:1.6vmin;padding:1.6vmin 2.4vmin;border-radius:99px;background:color-mix(in srgb,var(--fg) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 2.4vmin 6vmin rgba(0,0,0,.4);white-space:nowrap;font-size:3.4vmin;transform-origin:bottom;animation:mn 4s cubic-bezier(.3,1.5,.5,1) infinite}.mn span:last-child{font-size:2.4vmin;align-self:center}
@keyframes fg{0%,8%{opacity:0;transform:scale(1.4)}14%,60%{opacity:1;transform:none}68%,100%{opacity:0}}@keyframes sv{0%,14%,60%,100%{opacity:0}16%,58%{opacity:1}}
@keyframes rg{0%,16%{stroke-dashoffset:100}50%,100%{stroke-dashoffset:0}}@keyframes it{0%,14%{transform:none}50%{transform:scale(.95)}52%{transform:scale(.95) rotate(-2deg)}54%{transform:scale(.95) rotate(2deg)}56%,90%{transform:scale(1.03)}100%{transform:none}}
@keyframes mn{0%,52%{opacity:0;transform:scale(.4)}60%,90%{opacity:1;transform:none}100%{opacity:0}}</style>`},
{title:'두 번 탭해서 좋아요',tags:['터치·제스처'],code:`<div class=ph><div class=im></div><i class=t1></i><i class=t2></i><b class=bh>♥</b><div class=ac><span class=h>♥</span><span>💬</span><span>➤</span></div></div>
<style>.ph{position:relative;width:42vmin;height:76vmin;border-radius:5vmin;border:1vmin solid color-mix(in srgb,var(--fg) 25%,transparent);overflow:hidden;background:var(--bg);font:700 2.6vmin system-ui,sans-serif;color:var(--fg)}
.im{position:absolute;left:0;right:0;top:8vmin;height:52vmin;background:radial-gradient(circle at 30% 35%,#ffd166 0 5vmin,transparent 5.2vmin),radial-gradient(circle at 72% 70%,#ff6b9d 0 9vmin,transparent 9.2vmin),linear-gradient(160deg,#2f7bff,var(--ac) 60%,#1b1340)}.t1,.t2{position:absolute;left:55%;top:36vmin;width:7vmin;height:7vmin;margin:-3.5vmin;border-radius:50%;background:rgba(255,255,255,.35);border:.5vmin solid #fff;box-sizing:border-box;opacity:0;animation:tp 4s infinite}.t2{animation-delay:.25s}
.bh{position:absolute;left:50%;top:34vmin;margin:-8vmin 0 0 -8vmin;width:16vmin;text-align:center;font-size:16vmin;line-height:16vmin;color:#fff;text-shadow:0 1vmin 4vmin rgba(0,0,0,.4);opacity:0;animation:bh 4s infinite}
.ac{position:absolute;left:3vmin;top:63vmin;display:flex;gap:3vmin;font-size:4.4vmin}.h{color:color-mix(in srgb,var(--fg) 50%,transparent);animation:hh 4s infinite}
@keyframes tp{0%,10%{opacity:0;transform:scale(1.5)}12%{opacity:1;transform:none}16%{opacity:0;transform:scale(1.3)}100%{opacity:0}}
@keyframes bh{0%,20%{opacity:0;transform:scale(0)}28%{opacity:1;transform:scale(1.2)}34%{transform:scale(.95)}40%,55%{opacity:1;transform:none}70%,100%{opacity:0;transform:translateY(-10vmin) scale(.6)}}
@keyframes hh{0%,22%{color:color-mix(in srgb,var(--fg) 50%,transparent);transform:none}28%{color:#ff3b5c;transform:scale(1.4)}34%,92%{color:#ff3b5c;transform:none}100%{color:color-mix(in srgb,var(--fg) 50%,transparent)}}</style>`},
{title:'표 정렬',tags:['목록·표'],code:`<div class=w><div class=tb><div class=hd><span class=hn>이름</span><span class=hs>점수</span></div><div class=bd></div></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.tb{width:60vmin}.hd{display:grid;grid-template-columns:1fr 18vmin;padding:2vmin 3vmin;border-bottom:2px solid color-mix(in srgb,var(--fg) 20%,transparent);font-size:2.6vmin}.hd span{opacity:.6;transition:.25s}.hd span.on{opacity:1;color:var(--ac)}.hd span.on::after{content:var(--a);margin-left:1vmin}
.bd{position:relative;height:40vmin}.rw{position:absolute;left:0;right:0;height:8vmin;display:grid;grid-template-columns:1fr 18vmin;align-items:center;padding:0 3vmin;border-bottom:1px solid color-mix(in srgb,var(--fg) 10%,transparent);font-weight:500;transition:transform .55s cubic-bezier(.5,0,.2,1)}
.rw b{font-variant-numeric:tabular-nums}.rw i{display:inline-block;height:1.4vmin;margin-left:1.6vmin;border-radius:1vmin;background:color-mix(in srgb,var(--ac) 60%,transparent);vertical-align:middle}</style>
<script>const D=[['김하늘',82],['이도윤',95],['박서연',67],['최지우',88],['정민준',74]],bd=document.querySelector('.bd'),hn=document.querySelector('.hn'),hs=document.querySelector('.hs');
const R=D.map(([n,s])=>{const r=document.createElement('div');r.className='rw';r.innerHTML='<span>'+n+'</span><b>'+s+'<i style="width:'+(s-55)/3+'vmin"></i></b>';bd.append(r);return r});
const S=[[(a,b)=>b[1]-a[1],hs,'"▼"'],[(a,b)=>a[1]-b[1],hs,'"▲"'],[(a,b)=>a[0].localeCompare(b[0]),hn,'"▲"']];let k=0;
const go=()=>{const[f,h,a]=S[k++%3];const o=D.map((d,i)=>i).sort((x,y)=>f(D[x],D[y]));o.forEach((di,pos)=>R[di].style.transform='translateY('+pos*8+'vmin)');[hn,hs].forEach(x=>x.classList.toggle('on',x===h));h.style.setProperty('--a',a)};go();setInterval(go,1800)<\/script>`},
{title:'끌어서 순서 바꾸기',tags:['목록·표'],code:`<div class=w><div class=ls></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ls{position:relative;width:56vmin;height:46vmin}.it{position:absolute;left:0;right:0;height:9vmin;display:flex;gap:2.4vmin;align-items:center;padding:0 3vmin;box-sizing:border-box;border-radius:1.6vmin;background:color-mix(in srgb,var(--fg) 8%,transparent);font-weight:500;transition:transform .35s cubic-bezier(.3,.9,.3,1),box-shadow .25s,background .25s}
.it u{text-decoration:none;opacity:.4;letter-spacing:-.4vmin}.it.up{z-index:2;background:color-mix(in srgb,var(--ac) 30%,var(--bg));box-shadow:0 2.4vmin 5vmin rgba(0,0,0,.45)}</style>
<script>const ls=document.querySelector('.ls'),I=['① 기획서 쓰기','② 디자인 시안','③ 회의 준비','④ 메일 답장'].map(t=>{const e=document.createElement('div');e.className='it';e.innerHTML='<u>⋮⋮</u>'+t;ls.append(e);return e});
let o=[0,1,2,3],s=0;const lay=()=>o.forEach((di,p)=>{const e=I[di];e.style.transform='translateY('+p*11.5+'vmin)'+(e.classList.contains('up')?' scale(1.04)':'')});lay();
setInterval(()=>{s=(s+1)%12;const e=I[0];if(s===1)e.classList.add('up');if(s>=2&&s<=4){const p=o.indexOf(0);if(p<3)[o[p],o[p+1]]=[o[p+1],o[p]]}if(s===5)e.classList.remove('up');if(s===7)e.classList.add('up');if(s>=8&&s<=10){const p=o.indexOf(0);if(p>0)[o[p],o[p-1]]=[o[p-1],o[p]]}if(s===11)e.classList.remove('up');lay()},450)<\/script>`},
{title:'폴더 트리',tags:['목록·표'],code:`<div class=w><div class=tr>
<div class=n data-k=a><p><em>▸</em>📁 src</p><div class=kd><div>
 <div class=n data-k=b><p><em>▸</em>📁 components</p><div class=kd><div><p class=f data-k=c>📄 Button.js</p><p class=f>📄 Card.js</p><p class=f>📄 Modal.js</p></div></div></div>
 <p class=f>📄 index.js</p><p class=f>📄 app.css</p></div></div></div>
<div class=n><p><em>▸</em>📁 public</p></div><p class=f>📄 package.json</p></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}
.w{display:grid;place-items:center}.tr{width:56vmin;font-weight:500;font-size:2.8vmin}.tr p{margin:0;padding:1.3vmin 1.6vmin;border-radius:1vmin;transition:background .25s}.tr p.sel{background:color-mix(in srgb,var(--ac) 28%,transparent);color:var(--fg)}
.tr em{display:inline-block;width:3vmin;font-style:normal;opacity:.6;transition:transform .3s}.n.on>p>em{transform:rotate(90deg)}.kd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.4,0,.2,1)}.kd>div{overflow:hidden;padding-left:4vmin;border-left:1px solid color-mix(in srgb,var(--fg) 15%,transparent);margin-left:2.6vmin}.n.on>.kd{grid-template-rows:1fr}.f{padding-left:4.6vmin!important}</style>
<script>const q=k=>document.querySelector('[data-k='+k+']'),Q=[()=>q('a').classList.add('on'),()=>q('b').classList.add('on'),()=>q('c').classList.add('sel'),()=>0,()=>q('c').classList.remove('sel'),()=>q('b').classList.remove('on'),()=>q('a').classList.remove('on'),()=>0];let k=0;
document.querySelectorAll('.n>p').forEach(p=>p.onclick=()=>p.parentNode.classList.toggle('on'));setInterval(()=>Q[k++%Q.length](),800)<\/script>`},
{title:'겹친 프로필 사진 묶음',tags:['목록·표'],code:`<div class=w><div class=ag><b style="background:#7c5cff" data-n="김하늘">김</b><b style="background:#ff6b9d" data-n="이도윤">이</b><b style="background:#ffb020" data-n="박서연">박</b><b style="background:#22c55e" data-n="최지우">최</b><b style="background:#2f7bff" data-n="정민준">정</b><b class=more>+5</b></div></div>
<style>.w{position:relative;width:84vw;height:74vh;border-radius:2.4vmin;overflow:hidden;background:var(--bg);border:1px solid color-mix(in srgb,var(--fg) 18%,transparent);font:700 3vmin system-ui,sans-serif;color:var(--fg);box-sizing:border-box}.w{display:grid;place-items:center}
.ag{display:flex;padding-left:3vmin}.ag b{position:relative;width:11vmin;height:11vmin;margin-left:-3.4vmin;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:4vmin;border:.7vmin solid var(--bg);transition:margin .4s cubic-bezier(.3,1.3,.5,1),transform .25s}
.ag .more{background:color-mix(in srgb,var(--fg) 20%,transparent);color:var(--fg);font-size:3vmin}.op b{margin-left:1.2vmin}.ag b.hi{transform:translateY(-1.6vmin)}
.ag b.hi::after{content:attr(data-n);position:absolute;bottom:calc(100% + 1.4vmin);left:50%;transform:translateX(-50%);padding:.8vmin 1.6vmin;border-radius:1vmin;background:var(--fg);color:var(--bg);font-size:2.2vmin;white-space:nowrap}</style>
<script>const g=document.querySelector('.ag'),B=[...g.querySelectorAll('b[data-n]')];let s=0;setInterval(()=>{s=(s+1)%10;g.classList.toggle('op',s>=2&&s<9);B.forEach((b,i)=>b.classList.toggle('hi',s>=3&&s<8&&i===s-3))},500)<\/script>`},
];
DEMOS.forEach((d,i)=>d.id='d'+String(i+1).padStart(2,'0'));

// 부분 모션 분류(18개) · 쓰인 완성 레퍼런스(video id). 새 모션을 넣으면 여기 한 줄씩만 추가
const CAT = {
 '화면 구성': 'd74 d75 d76 d77 d78 d84 d27 d28 d144 d145 d146 d147 d148 d194 d195 d196 d197 d198 d199',
 '버튼': 'd38 d86 d90 d97 d123 d124 d125 d126 d127 d128 d190 d191 d192',
 '입력·폼': 'd113 d114 d115 d116 d117 d118 d119 d120 d121 d122 d182 d183 d184 d185 d186 d187 d188 d189',
 '메뉴': 'd57 d58 d59 d60 d61 d62 d63 d64 d79 d81 d129 d130 d131 d132 d133 d134 d135 d136 d137 d138 d139 d193',
 '하단메뉴': 'd39 d100 d101 d102 d140 d141 d142 d143',
 '팝업·알림': 'd80 d82 d83 d103 d104 d105 d106 d107 d149 d150 d151 d200 d201 d202',
 '텍스트 효과': 'd02 d06 d09 d10 d16 d33 d34 d40 d41 d47 d94 d152 d153 d154 d155 d156 d203 d204 d205',
 '배경 효과': 'd12 d14 d25 d26 d35 d42 d44 d48 d88 d157 d158 d159 d160 d161 d206 d207',
 '스크롤': 'd24 d31 d65 d66 d67 d68 d69 d70 d71 d72 d73 d89 d96 d162 d163 d164 d208 d209',
 '로딩': 'd01 d04 d29 d85 d165 d166 d167 d210 d211 d212',
 '차트·숫자': 'd13 d21 d22 d23 d43 d45 d46 d49 d50 d51 d52 d53 d54 d55 d56 d168 d169 d170',
 '미디어': 'd218 d219 d220 d221 d222',
 '목록·표': 'd227 d228 d229 d230',
 '전환': 'd19 d20 d95 d171 d172 d173 d174 d213 d214',
 '마우스': 'd98 d99 d108 d109 d110 d111 d112 d175 d176',
 '터치·제스처': 'd223 d224 d225 d226',
 '움직임 원리': 'd87 d91 d92 d93 d15 d08 d32 d30 d177 d178 d179 d215 d216 d217',
 '로고·도형': 'd03 d05 d07 d11 d17 d18 d36 d37 d180 d181'
};
const USED = {
 d02:['logo_reveal','kinetic_type','info_timeline','ba_slider','explain','product','brand','news','deck_open','deck_agenda','deck_chapter','deck_kpi','deck_chart','deck_roadmap','deck_quote','deck_thanks'],
 d05:['service'],d06:['news'],d07:['product','service'],d08:['brand','ba_slider'],d10:['game'],d12:['ad','logo_reveal'],d13:['app','news','deck_kpi','deck_compare','info_timeline'],
 d17:['brand','logo_reveal'],d18:['brand','logo_reveal'],d19:['ad','brand','deck_chapter','countdown'],d21:['deck_chart'],d22:['app'],d23:['deck_chart','deck_kpi'],
 d27:['explain','deck_kpi','deck_team'],d28:['explain','deck_team','deck_agenda','lathe_process'],d29:['explain','deck_open','lathe_process','info_timeline'],d30:['service','lathe_process'],d31:['game'],d32:['game'],d33:['game'],
 d34:['ad','deck_open','kinetic_type','countdown'],d35:['ad'],d36:['brand'],d37:['brand'],d38:['app'],d39:['app'],d40:['news'],d41:['news'],d42:['news','kinetic_type'],d43:['deck_roadmap','info_timeline'],
 d44:['deck_thanks','countdown'],d45:['deck_kpi'],d46:['deck_compare'],d47:['deck_chapter','countdown'],d48:['deck_quote'],
 d20:['kinetic_type'],
 d09:['lathe_process']
};
const EN = {"d01":"Orbit loader",
 "d02":"Text mask reveal",
 "d03":"Morphing blob",
 "d04":"Equalizer bars",
 "d05":"Line drawing (SVG stroke)",
 "d06":"Infinite marquee",
 "d07":"Pulse ring",
 "d08":"Stagger grid",
 "d09":"Typewriter effect",
 "d10":"Glitch text",
 "d11":"3D rotating cube",
 "d12":"Particle burst",
 "d13":"Count-up number",
 "d14":"Gradient mesh",
 "d15":"Bounce & squash (squash and stretch)",
 "d16":"Wave text (split text)",
 "d17":"Logo reveal",
 "d18":"Logo assembly",
 "d19":"Wipe transition",
 "d20":"Circle mask transition (circular reveal)",
 "d21":"Bar chart grow",
 "d22":"Donut chart",
 "d23":"Line chart draw",
 "d24":"Scroll-triggered reveal",
 "d25":"Flow field (canvas)",
 "d26":"Particle network (canvas)",
 "d27":"Card overshoot entrance",
 "d28":"Active card highlight cycle",
 "d29":"Progress bar fill",
 "d30":"Path draw + motion path",
 "d31":"Parallax city scroll",
 "d32":"Parabolic jump + spin",
 "d33":"Combo popup text",
 "d34":"Kinetic slam typography",
 "d35":"Rising bubbles",
 "d36":"Overlapping mark assembly",
 "d37":"Palette swatch pop",
 "d38":"Tap ripple",
 "d39":"Bottom sheet slide-up",
 "d40":"News ticker",
 "d41":"Lower third (breaking news bar)",
 "d42":"Diagonal stripe background",
 "d43":"Progress line + node highlight (stepper)",
 "d44":"Confetti burst",
 "d45":"Sparkline + delta chip",
 "d46":"Before/after number + badge pop",
 "d47":"Giant outline number",
 "d48":"Quote mark + floating particles",
 "d49":"KPI cards",
 "d50":"Sparkline metric list",
 "d51":"Donut chart with legend",
 "d52":"Stacked bar chart",
 "d53":"Heatmap",
 "d54":"Waterfall chart",
 "d55":"Funnel chart",
 "d56":"Gauge chart",
 "d57":"Overlay drawer (off-canvas)",
 "d58":"Push drawer",
 "d59":"Reveal menu",
 "d60":"Navigation rail (icon rail)",
 "d61":"Expandable rail",
 "d62":"Accordion sidebar",
 "d63":"Dual sidebar (two-level nav)",
 "d64":"Floating sidebar",
 "d65":"Fade up (scroll reveal)",
 "d66":"Parallax scroll",
 "d67":"Sticky header (shrinking header)",
 "d68":"Horizontal scroll",
 "d69":"Scale in on scroll",
 "d70":"Scroll text reveal",
 "d71":"Stagger animation",
 "d72":"Scroll progress bar",
 "d73":"Infinite scroll",
 "d74":"Hero section",
 "d75":"Responsive layout",
 "d76":"Card layout",
 "d77":"Bento grid",
 "d78":"Split layout (split screen)",
 "d79":"Tabs",
 "d80":"Modal dialog",
 "d81":"Dropdown menu",
 "d82":"Tooltip",
 "d83":"Toast / Snackbar",
 "d84":"Carousel (slider)",
 "d85":"Skeleton loading (shimmer)",
 "d86":"Hover effects",
 "d87":"Smooth transition (CSS transition)",
 "d88":"Glassmorphism (frosted glass)",
 "d89":"Scroll snap",
 "d90":"Micro-interaction",
 "d91":"Easing (timing function)",
 "d92":"Spring animation",
 "d93":"Duration & delay",
 "d94":"Text scramble (decode effect)",
 "d95":"Shared element transition (View Transitions)",
 "d96":"Pinned scrollytelling (sticky scroll)",
 "d97":"Magnetic button",
 "d98":"Custom cursor (cursor follower)",
 "d99":"3D tilt (hover tilt card)",
 "d100":"Bottom navigation bar (tab bar)",
 "d101":"Floating action button (FAB, speed dial)",
 "d102":"Hide-on-scroll bottom bar",
 "d103":"Popover",
 "d104":"Notification badge",
 "d105":"Alert banner",
 "d106":"Notification panel",
 "d107":"Lightbox",
 "d108":"Cursor spotlight (flashlight effect)",
 "d109":"Cursor trail",
 "d110":"Mouse parallax",
 "d111":"Hover image reveal",
 "d112":"Drag and drop (kanban)",
 "d113":"Floating label input",
 "d114":"Input error shake (validation)",
 "d115":"OTP input (verification code)",
 "d116":"Range slider",
 "d117":"File drop zone (drag & drop upload)",
 "d118":"Multi-step form (stepper)",
 "d119":"Expanding search bar",
 "d120":"Star rating",
 "d121":"Password strength meter",
 "d122":"Date picker",
 "d123":"Loading button (stateful button)",
 "d124":"Button press (pressed state)",
 "d125":"Segmented control",
 "d126":"Animated gradient border button (glow)",
 "d127":"Shimmer button",
 "d128":"Filter chips",
 "d129":"Mega menu",
 "d130":"Command palette (⌘K)",
 "d131":"Context menu (right-click menu)",
 "d132":"Breadcrumb navigation",
 "d133":"Pagination",
 "d134":"Underline tabs",
 "d135":"Pill tabs",
 "d136":"Scrollable tabs",
 "d137":"Sticky tabs (scrollspy)",
 "d138":"Badge tabs (tabs with counters)",
 "d139":"Vertical tabs",
 "d140":"Segmented bottom tab bar (expanding pill nav)",
 "d141":"Sticky bottom CTA bar",
 "d142":"Swipe to delete (swipe actions)",
 "d143":"Pull to refresh",
 "d144":"Masonry grid (Pinterest layout)",
 "d145":"Pricing table",
 "d146":"Feature section (3-column)",
 "d147":"Zigzag layout (alternating rows)",
 "d148":"Footer (reveal footer)",
 "d149":"Cookie consent banner",
 "d150":"Product tour (onboarding coachmarks)",
 "d151":"Side panel (slide-over sheet)",
 "d152":"Animated gradient text",
 "d153":"Highlighter / marker underline",
 "d154":"Rotating words (word swap)",
 "d155":"Blur-in text",
 "d156":"Odometer (rolling numbers)",
 "d157":"Aurora background",
 "d158":"Film grain / noise texture",
 "d159":"Glowing grid background",
 "d160":"Starfield (warp stars)",
 "d161":"Animated wave background (SVG waves)",
 "d162":"Back to top button",
 "d163":"Scrollspy table of contents",
 "d164":"Scroll-scrubbed animation (scroll scrubbing)",
 "d165":"Circular progress (progress ring)",
 "d166":"Typing indicator (three dots)",
 "d167":"Top loading bar (page progress)",
 "d168":"Radar chart (spider chart)",
 "d169":"Area chart",
 "d170":"Real-time updating chart (live chart)",
 "d171":"Crossfade",
 "d172":"Push page transition (iOS slide)",
 "d173":"Card flip (3D flip)",
 "d174":"Hamburger to close icon morph",
 "d175":"Drag to scroll with momentum (inertia)",
 "d176":"Magnifier zoom lens",
 "d177":"Anticipation",
 "d178":"Follow-through & overlapping action",
 "d179":"Arc motion (arcs)",
 "d180":"Animated icons (Lottie-style)",
 "d181":"Morphing icon (play ↔ pause)",
 "d182":"Toggle switch",
 "d183":"Animated checkbox",
 "d184":"Quantity stepper (+/−)",
 "d185":"Autocomplete (typeahead)",
 "d186":"Tag input (chips input)",
 "d187":"Color picker (swatches)",
 "d188":"Searchable select (combobox)",
 "d189":"Character counter",
 "d190":"Like button (heart burst)",
 "d191":"Copy to clipboard button",
 "d192":"Dark mode toggle (theme switch)",
 "d193":"FAQ accordion",
 "d194":"Login screen (sign-in page)",
 "d195":"Dashboard layout (admin layout)",
 "d196":"Empty state",
 "d197":"404 error page (not found)",
 "d198":"Timeline",
 "d199":"Testimonial slider",
 "d200":"Confirmation dialog (destructive action)",
 "d201":"Success checkmark animation",
 "d202":"Undo toast (snackbar with undo)",
 "d203":"Neon text (glow sign)",
 "d204":"Circular text (rotating text ring)",
 "d205":"3D extruded text",
 "d206":"Metaballs (gooey blobs)",
 "d207":"Click ripple background (water ripple)",
 "d208":"Scroll down indicator",
 "d209":"Shrinking header on scroll",
 "d210":"Blur-up image loading (progressive image)",
 "d211":"Splash screen (app launch)",
 "d212":"Loading with status messages",
 "d213":"Expand card transition (container transform)",
 "d214":"3D cube page transition",
 "d215":"Exaggeration",
 "d216":"Secondary action",
 "d217":"Timing",
 "d218":"Before/after comparison slider",
 "d219":"Video player controls",
 "d220":"Audio waveform player",
 "d221":"Stories progress bar (Instagram-style)",
 "d222":"Thumbnail gallery (image viewer)",
 "d223":"Swipe cards (Tinder-style)",
 "d224":"Pinch to zoom",
 "d225":"Long press",
 "d226":"Double tap to like",
 "d227":"Sortable table",
 "d228":"Drag to reorder list (sortable list)",
 "d229":"Tree view (folder tree)",
 "d230":"Avatar group (avatar stack)"};
// 한 줄 설명 — 검색과 카드·스펙에 쓰임. 이름을 몰라도 떠올릴 말(옆에서 나오는 메뉴 등)을 넣을 것
const DESC = {"d01":"세 개의 원 테두리가 서로 다른 속도로 도는 로딩 표시. 기다리는 동안 보여주는 빙글빙글 스피너.",
 "d02":"글자가 보이지 않는 선 아래에서 쑥 올라오며 나타나는 제목 등장 효과. 영상 오프닝·섹션 제목.",
 "d03":"물방울처럼 말랑하게 모양이 계속 바뀌는 그라디언트 덩어리. 배경 장식·로고 주변 포인트.",
 "d04":"막대 여러 개가 음악에 맞춰 오르내리는 듯한 이퀄라이저. 재생 중·음성 인식 중·로딩 표시.",
 "d05":"체크 표시와 원이 펜으로 그리듯 선으로 그려지는 효과. 완료·성공 표시, 아이콘 등장.",
 "d06":"큰 외곽선 글자가 옆으로 끝없이 흘러가는 띠. 랜딩 페이지 장식, 흐르는 글자, 브랜드 문구.",
 "d07":"점에서 동그란 물결이 계속 퍼져 나가는 효과. 현재 위치·실시간·녹화 중 표시.",
 "d08":"격자 칸들이 대각선 순서로 차례차례 커졌다 작아지는 파도 효과. 시차(스태거)의 기본 예시.",
 "d09":"글자가 한 자씩 타이핑되고 커서가 깜빡이는 효과. 히어로 문구, 챗봇·코드 느낌.",
 "d10":"글자가 고장 난 화면처럼 어긋나고 색이 갈라지는 효과. 게임·사이버·테크 분위기 제목.",
 "d11":"6면 큐브가 공중에서 계속 회전하는 3D 효과. 기능 여러 개를 한 물체로 보여줄 때.",
 "d12":"가운데서 작은 점들이 사방으로 터져 나가는 효과. 클릭 축하·좋아요·폭발 연출.",
 "d13":"숫자가 0부터 목표값까지 빠르게 올라가는 효과. 실적·통계·방문자 수 강조.",
 "d14":"여러 색 그라디언트가 천천히 흐르며 섞이는 배경. 히어로·로그인 화면 배경.",
 "d15":"공이 떨어져 바닥에서 납작해졌다 튀어 오르는 효과. 찌그러짐과 늘어남(스쿼시 앤 스트레치) 원리.",
 "d16":"글자를 한 자씩 나눠 파도처럼 위아래로 출렁이게 하는 효과. 스플릿 텍스트의 대표 예시.",
 "d17":"로고가 가려졌다가 마스크가 걷히며 드러나는 효과. 영상 시작·끝 로고 인트로.",
 "d18":"조각 도형들이 날아와 합쳐지며 로고가 완성되는 효과. 브랜드 인트로.",
 "d19":"색 면이 화면을 쓸고 지나가며 장면이 바뀌는 와이프 전환. 슬라이드·영상 장면 전환.",
 "d20":"원이 점점 커지며 다음 화면을 드러내는 원형 마스크 전환. 테마 전환·페이지 이동.",
 "d21":"막대그래프의 막대가 아래에서 차례로 자라나는 효과. 매출·성적 비교 차트 등장.",
 "d22":"도넛 모양 원형 차트가 빙 둘러 채워지는 효과. 비율·달성률 표시.",
 "d23":"꺾은선 그래프 선이 왼쪽부터 그려지는 효과. 추세·변화 보여주기.",
 "d24":"스크롤해서 카드가 화면에 들어오면 아래에서 떠오르며 나타나는 효과. 스크롤 리빌.",
 "d25":"수많은 선이 바람결처럼 흘러가는 캔버스 배경. 몽환적·데이터 아트 분위기.",
 "d26":"떠다니는 점들이 가까워지면 선으로 이어지는 그물망 배경. 네트워크·AI·연결 이미지.",
 "d27":"카드가 튀어나와 살짝 지나쳤다가 제자리에 안착하는 등장 효과(오버슈트). 카드 목록 등장.",
 "d28":"카드 여러 장 중 하나씩 돌아가며 강조되는 효과. 단계 설명·기능 소개 순환.",
 "d29":"진행 막대가 왼쪽부터 차오르는 효과. 업로드·다운로드·진행률 표시.",
 "d30":"경로가 그려지고 점이 그 길을 따라 움직이는 효과. 모션 패스, 배송·이동 경로.",
 "d31":"건물 층들이 서로 다른 속도로 흘러가며 깊이감을 주는 도시 배경. 패럴랙스 원리.",
 "d32":"물체가 포물선을 그리며 점프하고 공중에서 회전하는 효과. 캐릭터·게임 동작.",
 "d33":"콤보 숫자가 커졌다 튕기며 튀어나오는 게임식 팝업 글자. 점수·연속 성공 표시.",
 "d34":"큰 글자가 쾅 하고 내려꽂히며 흔들리는 키네틱 타이포. 광고·임팩트 있는 문구.",
 "d35":"거품 방울들이 아래에서 위로 떠오르는 배경. 음료·수중·청량한 분위기.",
 "d36":"겹쳐진 도형들이 맞물리며 하나의 마크가 되는 로고 조립.",
 "d37":"색 견본 칩들이 차례로 톡톡 튀어나오는 효과. 브랜드 컬러 팔레트 소개.",
 "d38":"누른 자리에서 물결이 퍼지는 버튼 터치 효과(리플). 머티리얼 디자인 버튼 반응.",
 "d39":"화면 아래에서 패널이 쓱 올라오는 하단 시트. 모바일 옵션 선택·입력 창.",
 "d40":"뉴스 속보 자막이 옆으로 계속 흘러가는 띠(티커). 공지·실시간 소식.",
 "d41":"방송 화면 아래에 이름·속보 자막 바가 미끄러져 들어오는 효과(로워 서드).",
 "d42":"사선 줄무늬가 계속 흘러가는 배경. 공사 중·진행 중·경고 느낌.",
 "d43":"가로 선이 그려지면서 단계 점이 하나씩 켜지는 효과. 진행 단계(스테퍼)·로드맵·타임라인.",
 "d44":"색종이 조각이 터져 흩날리며 떨어지는 축하 효과(컨페티). 결제 완료·목표 달성.",
 "d45":"작은 꺾은선(스파크라인)이 그려지고 증감률 칩이 톡 튀어나오는 효과. 지표 요약.",
 "d46":"큰 숫자가 줄어들고 감소율 배지가 튀어나오는 전후 비교. 시간·비용 절감 강조.",
 "d47":"화면을 꽉 채우는 거대한 외곽선 숫자가 들어오는 효과. 챕터 번호·순위.",
 "d48":"큰 따옴표와 떠다니는 입자로 인용문 분위기를 만드는 배경. 후기·명언 슬라이드.",
 "d49":"대시보드 핵심 지표 카드들이 숫자가 올라가며 등장하는 효과. KPI 요약.",
 "d50":"지표 이름 옆에 작은 추세선이 붙은 목록. 대시보드 사이드 지표.",
 "d51":"구간별 색과 범례가 있는 도넛 차트. 구성비·점유율.",
 "d52":"한 막대 안에 여러 항목이 쌓인 누적 막대 차트. 항목별 구성 비교.",
 "d53":"요일×시간 칸의 색 농도로 많고 적음을 보여주는 히트맵. 이용 시간대 분석.",
 "d54":"증가·감소 막대가 계단처럼 이어지는 워터폴 차트. 손익·변동 요인 분석.",
 "d55":"단계별로 좁아지는 깔때기 차트(퍼널). 방문→가입→결제 전환율.",
 "d56":"바늘이 움직이는 반원 계기판 차트(게이지). 목표 달성률·속도.",
 "d57":"햄버거 버튼을 누르면 옆에서 메뉴가 튀어나와 화면 위를 덮고 뒤는 어두워지는 메뉴. 가장 흔한 모바일 메뉴.",
 "d58":"옆에서 메뉴가 나오면서 본문을 옆으로 밀어내는 메뉴. 본문이 가려지지 않음.",
 "d59":"본문 화면이 작아지며 옆으로 비켜나 뒤에 있던 메뉴가 드러나는 메뉴. 앱 같은 고급스러운 느낌.",
 "d60":"왼쪽에 아이콘만 세로로 있는 좁은 메뉴 막대. 선택 표시가 아이콘 사이를 움직임.",
 "d61":"아이콘만 있던 좁은 사이드 메뉴가 넓어지며 글자 이름까지 보이는 메뉴. 접었다 펴는 사이드바.",
 "d62":"사이드 메뉴 항목을 누르면 아래로 하위 메뉴가 펼쳐지고 접히는 메뉴. 접이식 아코디언.",
 "d63":"아이콘 막대 옆에 하위 메뉴 패널이 붙어 있어 아이콘을 바꾸면 패널 내용이 바뀌는 메뉴. 슬랙·디스코드식.",
 "d64":"화면 가장자리에서 떨어져 둥둥 떠 있는 둥근 카드형 사이드 메뉴. 튕기듯 들어옴.",
 "d65":"스크롤하면 카드가 아래에서 서서히 나타나며 떠오르는 효과. 랜딩 페이지 기본 등장 효과.",
 "d66":"스크롤할 때 배경·도형·글자가 서로 다른 속도로 움직여 입체감을 주는 효과.",
 "d67":"맨 위에 붙어 따라오는 헤더가 스크롤하면 작아지고 색이 채워지는 효과. 고정 헤더.",
 "d68":"세로로 스크롤하는데 카드 줄이 가로로 지나가는 효과. 포트폴리오·제품 나열.",
 "d69":"스크롤하면 작고 둥근 이미지가 화면 가득 커지는 효과. 대표 이미지 강조.",
 "d70":"스크롤하면 흐린 문단이 한 단어씩 또렷해지는 효과. 브랜드 선언·긴 소개 문구.",
 "d71":"여러 카드가 동시에가 아니라 열마다 시차를 두고 차례로 나타나는 효과. 스태거 애니메이션.",
 "d72":"페이지 맨 위 막대가 읽은 만큼 채워지는 효과. 블로그·긴 글 읽기 진행률.",
 "d73":"목록 끝에 닿으면 로딩 표시 후 항목이 계속 더 붙는 효과. SNS 피드, 더보기 버튼 없는 목록.",
 "d74":"사이트 첫 화면 맨 위의 큰 제목·한 줄 소개·시작 버튼·대표 이미지 영역. 랜딩 페이지 첫인상.",
 "d75":"화면 폭이 줄면 카드 칸 수가 줄고 메뉴가 햄버거로 바뀌는 레이아웃. PC·태블릿·모바일 대응.",
 "d76":"이미지·제목·설명·버튼이 담긴 카드를 격자로 나란히 놓는 배치. 상품·글 목록.",
 "d77":"크기가 다른 네모 칸들을 도시락처럼 꽉 맞춰 배치하는 격자. 기능 소개·애플식 랜딩.",
 "d78":"화면을 좌우 둘로 나눠 한쪽은 메시지, 한쪽은 입력·이미지를 두는 배치. 로그인·가입 화면.",
 "d79":"개요·기능·가격 같은 탭을 누르면 밑줄이 옮겨 가고 내용이 바뀌는 탭 메뉴.",
 "d80":"뒤 화면이 어두워지고 가운데에 확인·취소 창이 뜨는 팝업. 삭제 확인·경고·입력 창.",
 "d81":"버튼을 누르면 아래로 선택 목록이 펼쳐지는 메뉴. 정렬·필터·선택 상자.",
 "d82":"아이콘에 마우스를 올리면 위에 작은 말풍선 설명이 뜨는 효과. 아이콘 이름 안내.",
 "d83":"화면 구석에 \"저장되었습니다\" 같은 알림이 잠깐 떴다 사라지는 효과. 실행 취소 버튼 포함 가능.",
 "d84":"여러 장의 배너·이미지를 옆으로 넘겨 보여주는 슬라이더. 점 표시와 좌우 화살표.",
 "d85":"내용이 오기 전 회색 뼈대 모양이 반짝이며 자리를 잡는 로딩 화면. 로딩 스피너 대신 씀.",
 "d86":"버튼에 마우스를 올리면 떠오르기·밑줄 생기기·색 채워지기 같은 반응. 호버 효과 3종.",
 "d87":"상태가 바뀔 때 뚝 끊기지 않고 부드럽게 변하게 하는 CSS transition. 없음과 있음 비교.",
 "d88":"반투명 젖빛 유리 카드 뒤로 색이 비쳐 보이는 스타일. 글래스모피즘, 블러 배경 카드.",
 "d89":"스크롤을 놓으면 섹션이 화면에 딱딱 맞춰 멈추는 효과. 한 화면씩 넘기는 페이지.",
 "d90":"좋아요 하트가 톡 튀고, 스위치가 미끄러지고, 체크가 그려지는 작은 반응들. 마이크로 인터랙션.",
 "d91":"같은 시간 동안 움직여도 가속·감속 방식에 따라 느낌이 다른 것을 비교. linear·ease-in·ease-out 등.",
 "d92":"목표 지점을 살짝 지나쳤다 출렁이며 멈추는 용수철 같은 움직임. 스프링 애니메이션.",
 "d93":"움직이는 데 걸리는 시간(두레이션)과 시작 전 기다리는 시간(딜레이)을 비교.",
 "d94":"글자가 무작위 문자로 뒤섞이다가 원래 단어로 맞춰지는 해독 효과. 해커·테크 느낌 제목.",
 "d95":"작은 썸네일이 그대로 커지며 상세 화면의 큰 이미지가 되는 전환. 목록에서 상세로 이동.",
 "d96":"한쪽 그림은 화면에 고정되고, 글이 스크롤되며 지나갈 때마다 그림이 바뀌는 이야기식 구성.",
 "d97":"마우스가 가까이 가면 버튼이 자석처럼 끌려오는 효과. 포트폴리오·에이전시 사이트.",
 "d98":"기본 화살표 대신 점과 따라오는 원으로 된 마우스 커서. 링크 위에서 원이 커짐.",
 "d99":"마우스 위치에 따라 카드가 입체적으로 기울고 빛이 반사되는 효과. 카드·상품 이미지.",
 "d100":"모바일 화면 아래에 홈·검색·찜·내 정보 아이콘이 있는 고정 메뉴. 선택 표시가 옮겨 다님.",
 "d101":"오른쪽 아래 둥근 + 버튼을 누르면 작은 버튼들이 위로 펼쳐지는 메뉴. 빠른 작성·추가.",
 "d102":"아래로 스크롤하면 하단 메뉴가 숨고 위로 올리면 다시 나타나는 효과. 화면을 넓게 쓰기.",
 "d103":"버튼 옆에 화살표 달린 작은 창이 떠서 선택지·정보를 보여주는 효과. 드롭다운보다 자유로운 내용.",
 "d104":"알림 종에 빨간 숫자 동그라미가 튀어나오고 종이 흔들리는 효과. 안 읽은 알림 개수.",
 "d105":"화면 위에서 정보·성공·경고·오류 색 띠 알림이 내려오는 효과. 공지·시스템 메시지.",
 "d106":"종 아이콘을 누르면 알림 목록 창이 펼쳐지는 효과. 안 읽은 알림은 점으로 표시.",
 "d107":"사진을 누르면 화면이 어두워지고 사진이 크게 확대되어 보이는 창. 갤러리 크게 보기.",
 "d108":"어두운 화면에서 커서 주변만 손전등처럼 밝게 보이는 효과. 숨은 글자·탐색 연출.",
 "d109":"마우스를 움직이면 작은 점들이 꼬리처럼 따라오는 효과. 장난스러운 포트폴리오.",
 "d110":"마우스 방향에 따라 앞뒤 도형이 서로 다른 만큼 움직여 입체감을 주는 효과.",
 "d111":"목록 글자 위에 마우스를 올리면 해당 이미지가 커서를 따라 떠오르는 효과. 프로젝트 목록.",
 "d112":"카드를 집어 들어 다른 칸으로 끌어다 놓는 효과. 칸반 보드·할 일 목록 정리.",
 "d113":"입력칸 안에 있던 안내 글자가 입력을 시작하면 위로 작게 올라가는 입력창. 로그인·회원가입 폼.",
 "d114":"잘못 입력하면 입력칸이 빨갛게 변하며 좌우로 흔들리고 아래에 오류 문구가 나오는 효과. 비밀번호·필수 항목 검사.",
 "d115":"숫자 한 칸씩 나뉜 인증번호 입력칸. 한 자리 넣을 때마다 다음 칸으로 넘어가고 다 채우면 초록색 완료.",
 "d116":"막대 위 동그란 손잡이를 좌우로 끌어 값을 고르는 입력. 위에 현재 값 말풍선. 음량·가격 범위·밝기.",
 "d117":"점선 상자에 파일을 끌어다 놓으면 상자가 강조되고 업로드 진행 막대가 차는 효과. 첨부·업로드 화면.",
 "d118":"긴 입력을 1·2·3 단계로 나눠 한 화면씩 넘기고 위의 단계 표시가 채워지는 폼. 회원가입·주문서.",
 "d119":"돋보기 아이콘만 있다가 누르면 옆으로 길게 늘어나며 검색 입력창이 되는 효과. 헤더 공간 절약.",
 "d120":"별을 차례로 눌러 점수를 매기는 입력. 누를 때마다 별이 톡 튀고 아래에 \"좋아요\" 같은 문구가 바뀜. 리뷰·후기.",
 "d121":"비밀번호를 입력할수록 아래 막대가 빨강→주황→초록으로 차오르며 \"약함·강함\"을 알려 주는 효과. 눈 아이콘으로 보기.",
 "d122":"입력칸을 누르면 달력이 펼쳐지고 날짜를 골라 넣는 입력. 예약·일정·생년월일.",
 "d123":"버튼을 누르면 동그랗게 줄어들며 빙글빙글 로딩, 끝나면 초록 체크로 바뀌는 버튼. 결제·저장 버튼.",
 "d124":"버튼을 누르는 순간 살짝 작아지거나 아래로 꾹 들어가는 반응. 누른 느낌을 주는 기본 효과.",
 "d125":"일·주·월처럼 붙어 있는 선택지 중 하나를 고르면 배경 상자가 미끄러져 옮겨 가는 버튼 묶음. 보기 전환.",
 "d126":"버튼 테두리를 따라 빛줄기가 빙글빙글 돌고 은은하게 번지는 효과. 시작하기·핵심 행동 버튼.",
 "d127":"버튼 위로 빛줄기가 주기적으로 스윽 지나가는 효과. 업그레이드·결제 버튼에 눈길 끌기.",
 "d128":"전체·디자인·개발처럼 둥근 칩을 눌러 여러 개를 골라 목록을 거르는 버튼 묶음. 고르면 체크와 색이 생김.",
 "d129":"상단 메뉴에 마우스를 올리면 넓은 판이 내려와 여러 묶음의 링크와 소개 카드를 한꺼번에 보여 주는 메뉴. 쇼핑몰·기업 사이트.",
 "d130":"단축키(⌘K)를 누르면 화면 가운데 검색창이 떠서 글자를 치면 실행할 기능이 걸러지는 메뉴. 노션·VS Code·리니어식.",
 "d131":"마우스 오른쪽 버튼을 누른 자리에 복사·붙여넣기·삭제 같은 작은 메뉴가 뜨는 효과. 파일·편집 앱.",
 "d132":"홈 › 전자기기 › 노트북처럼 지금 위치까지의 경로를 이어 보여 주는 길 안내 메뉴. 쇼핑몰 분류·문서 폴더.",
 "d133":"‹ 1 2 3 … 10 › 처럼 여러 쪽으로 나뉜 목록에서 쪽 번호를 골라 이동하는 메뉴. 게시판·검색 결과.",
 "d134":"탭 이름 아래 밑줄이 고른 탭으로 미끄러져 가며 글자 길이에 맞게 늘었다 줄어드는 탭. 가장 기본적인 탭 메뉴.",
 "d135":"고른 탭 뒤에 알약 모양 둥근 배경이 미끄러져 따라가는 탭. 글자 길이에 맞춰 배경 크기가 바뀜.",
 "d136":"탭이 많아 한 줄에 다 안 들어갈 때 옆으로 밀어 넘기는 탭. 고른 탭이 가운데로 오도록 저절로 움직임. 쇼핑 카테고리.",
 "d137":"스크롤해도 탭 줄이 화면 위에 붙어 있고, 지금 보고 있는 구역의 탭이 저절로 켜지는 탭. 상품 상세(정보·리뷰·문의).",
 "d138":"탭 이름 옆에 빨간 숫자 배지가 붙어 새 소식 개수를 알려 주는 탭. 탭을 열면 숫자가 사라짐. 메일함·알림함.",
 "d139":"탭 목록이 왼쪽에 세로로 놓이고 고른 탭의 내용이 오른쪽에 바뀌어 나오는 탭. 설정 화면·마이페이지.",
 "d140":"화면 아래 떠 있는 둥근 막대 안에서 고른 탭만 알약처럼 넓어지며 이름이 나오는 하단 탭. 요즘 앱의 하단 메뉴.",
 "d141":"상품 화면을 스크롤해도 아래에 가격과 \"구매하기\" 버튼이 늘 붙어 있는 막대. 쇼핑·예약 앱.",
 "d142":"목록 한 줄을 왼쪽으로 밀면 뒤에 빨간 삭제 버튼이 드러나고, 끝까지 밀면 줄이 사라지는 효과. 메일·알림 목록.",
 "d143":"목록 맨 위에서 아래로 끌어당기면 동그란 로딩이 나타나 돌고 놓으면 새 내용으로 바뀌는 효과. 모바일 피드.",
 "d144":"높이가 제각각인 카드를 빈틈없이 벽돌처럼 쌓는 배치. 핀터레스트식 사진·작품 모음.",
 "d145":"요금제 카드 3장을 나란히 놓고 가운데 추천 요금제를 크게 강조하는 배치. 월간·연간 전환 시 가격이 바뀜.",
 "d146":"\"왜 우리 서비스인가요?\" 제목 아래 아이콘·제목·설명이 담긴 카드 3개를 나란히 두는 소개 구역. 랜딩 페이지 필수 구성.",
 "d147":"그림과 글을 한 줄은 왼쪽·오른쪽, 다음 줄은 반대로 번갈아 놓는 배치. 스크롤하면 좌우에서 들어옴. 기능 설명 페이지.",
 "d148":"페이지 맨 아래 회사 정보·링크 묶음·저작권이 들어가는 영역. 본문이 위로 걷히며 뒤에 있던 푸터가 드러나는 방식.",
 "d149":"사이트에 처음 들어오면 아래에서 \"쿠키를 사용합니다 · 동의\" 막대가 올라오고 동의를 누르면 내려가는 알림.",
 "d150":"처음 온 사용자에게 화면의 버튼을 하나씩 밝게 비추며 \"여기서 새 글을 쓰세요\" 같은 말풍선으로 안내하는 효과.",
 "d151":"목록에서 하나를 누르면 화면 오른쪽에서 상세 정보 패널이 미끄러져 들어오고 뒤는 어두워지는 창. 주문 상세·편집 창.",
 "d152":"글자 안에 여러 색 그라디언트가 옆으로 계속 흘러가는 효과. 히어로 제목·브랜드 문구.",
 "d153":"문장 속 중요한 낱말에 형광펜을 긋듯 색 띠가 왼쪽부터 칠해지는 강조 효과. 핵심 문구 강조.",
 "d154":"\"우리는 ○○을 돕습니다\"의 ○○ 자리 낱말만 위로 굴러가며 계속 바뀌는 효과. 히어로 문구.",
 "d155":"흐릿하게 번진 낱말들이 차례로 초점이 맞듯 또렷해지며 나타나는 효과. 감성적인 제목·영상 자막.",
 "d156":"숫자 각 자리가 슬롯머신처럼 위아래로 굴러가며 새 값으로 바뀌는 효과. 누적 방문자·실시간 카운터.",
 "d157":"커다란 색 덩어리들이 흐릿하게 번지며 천천히 움직여 오로라처럼 일렁이는 배경. 히어로·브랜드 페이지.",
 "d158":"화면 위에 필름 사진 같은 자글자글한 입자가 덮여 계속 미세하게 떨리는 질감. 그라디언트 배경을 고급스럽게.",
 "d159":"모눈종이 같은 격자 무늬 위를 빛이 천천히 돌아다니며 그 부분 선만 밝게 빛나는 배경. 테크·개발 도구 사이트.",
 "d160":"별들이 화면 가운데서 바깥쪽으로 쏟아지듯 날아와 우주를 빠르게 나아가는 느낌의 배경. 게임·우주·인트로.",
 "d161":"화면 아래쪽에 겹겹의 물결이 서로 다른 속도로 출렁이며 흐르는 배경. 히어로 하단·바다·음료.",
 "d162":"아래로 어느 정도 내려가면 구석에 ↑ 버튼이 나타나고, 누르면 부드럽게 맨 위로 올라가는 버튼. 긴 페이지 필수.",
 "d163":"옆의 목차가 지금 읽고 있는 구역을 따라 저절로 강조되는 효과. 문서·블로그·설명서.",
 "d164":"스크롤을 재생 막대처럼 써서 내리는 만큼 제품이 돌아가고 장면이 진행되는 효과. 애플 제품 페이지식.",
 "d165":"동그란 고리가 빙 둘러 차오르며 가운데 퍼센트 숫자가 올라가는 진행 표시. 업로드·달성률·타이머.",
 "d166":"채팅에서 상대가 입력 중일 때 말풍선 속 점 세 개가 통통 튀다가 답장이 나타나는 효과. 챗봇·메신저.",
 "d167":"페이지를 옮길 때 화면 맨 위에 얇은 빛나는 막대가 빠르게 차오르다 사라지는 로딩. 유튜브·깃허브식.",
 "d168":"여러 능력치를 거미줄 모양 다각형으로 보여 주는 차트. 값이 바뀌면 모양이 부드럽게 변함. 역량·스탯 비교.",
 "d169":"꺾은선 아래를 반투명 색으로 채운 차트가 왼쪽부터 펼쳐지는 효과. 방문자·매출 추이.",
 "d170":"새 값이 들어올 때마다 막대가 오른쪽에 붙고 옛 값은 왼쪽으로 밀려나는 실시간 차트. 주식·서버 모니터링.",
 "d171":"앞 장면이 서서히 사라지는 동안 다음 장면이 겹쳐지며 서서히 나타나는 가장 기본적인 전환. 슬라이드쇼·배경 이미지.",
 "d172":"다음 화면이 오른쪽에서 들어오면서 지금 화면은 왼쪽으로 조금 밀려나며 어두워지는 전환. 아이폰 앱 화면 이동.",
 "d173":"카드가 입체적으로 빙글 뒤집히며 뒷면 내용이 나오는 효과. 단어 카드·퀴즈·명함·앞뒤 비교.",
 "d174":"세 줄 메뉴 아이콘(햄버거)을 누르면 줄들이 돌아가며 X(닫기)나 화살표로 바뀌는 효과. 메뉴 열기·닫기 버튼.",
 "d175":"카드 줄을 마우스로 잡고 휙 던지면 관성으로 미끄러지다 서서히 멈추고, 끝에서는 고무줄처럼 튕기는 효과. 카드 슬라이더.",
 "d176":"사진 위에 마우스를 올리면 동그란 돋보기가 따라다니며 그 부분을 크게 보여 주는 효과. 쇼핑몰 상품 사진.",
 "d177":"움직이기 직전에 반대쪽으로 살짝 웅크렸다가 튀어 나가는 동작. 그냥 출발할 때보다 힘 있고 살아 있는 느낌. 애니메이션 12원칙.",
 "d178":"몸이 멈춰도 머리카락·꼬리처럼 붙어 있는 부분은 조금 늦게 따라와 흔들리다 멈추는 동작. 자연스러운 캐릭터 움직임의 핵심.",
 "d179":"물체가 곧은 선이 아니라 둥근 호를 그리며 움직여야 자연스러워 보인다는 원리. 직선(회색)과 호(보라) 비교.",
 "d180":"종이 흔들리고, 하트가 두근거리고, 톱니가 돌고, 화살표가 떨어지는 작은 움직이는 아이콘들. 로티(Lottie) 아이콘 느낌.",
 "d181":"재생 ▶ 아이콘이 눌리면 모양이 부드럽게 변해 일시정지 ❚❚ 가 되고, + 는 돌아서 × 가 되는 효과. 플레이어·추가 버튼.",
 "d182":"켜기·끄기를 고르는 동그란 손잡이 스위치. 누르면 손잡이가 옆으로 미끄러지며 색이 켜짐. 설정 화면 필수.",
 "d183":"네모 칸을 누르면 색이 차고 체크 표시가 쓱 그려지며, 할 일 글자에 줄이 그어지는 효과. 할 일 목록·약관 동의.",
 "d184":"− 숫자 + 모양으로 눌러서 개수를 하나씩 늘리고 줄이는 입력. 숫자가 위아래로 굴러 바뀌고 합계도 따라 바뀜. 장바구니.",
 "d185":"검색창에 글자를 치면 아래에 맞는 추천어 목록이 뜨고, 친 부분은 굵게 표시되는 입력. 화살표로 골라 넣음. 지도·쇼핑 검색.",
 "d186":"낱말을 치고 엔터를 누르면 둥근 태그 칩으로 바뀌어 쌓이고, ×로 지울 수 있는 입력칸. 관심사·키워드·받는 사람.",
 "d187":"여러 색 동그라미 중 하나를 누르면 테두리 고리가 옮겨 가고 미리보기 색과 색상 코드가 바뀌는 입력. 테마·상품 옵션.",
 "d188":"▾ 선택 상자를 누르면 목록 맨 위에 검색칸이 생겨, 글자를 쳐서 긴 목록을 걸러 고르는 입력. 국가·지역·학교 선택.",
 "d189":"글을 쓰는 동안 오른쪽 아래 \"23/40\"처럼 글자 수가 세지고, 한도에 가까우면 주황, 넘으면 빨갛게 변하는 입력칸. 후기·자기소개.",
 "d190":"하트를 누르면 빨갛게 채워지며 톡 튀고 주변으로 작은 점들이 터지는 버튼. 숫자도 하나 오름. SNS·찜하기.",
 "d191":"코드나 링크 옆 복사 버튼을 누르면 아이콘이 초록 체크로 바뀌고 \"복사됨!\" 말풍선이 잠깐 뜨는 버튼. 개발 문서·공유 링크.",
 "d192":"해·달 버튼을 누르면 해가 돌아 달로 바뀌고 화면 전체가 밝은 색↔어두운 색으로 부드럽게 바뀌는 버튼. 테마 설정.",
 "d193":"질문을 누르면 그 아래 답이 부드럽게 펼쳐지고 다른 질문은 접히는 목록. + 표시가 돌아 ×가 됨. 자주 묻는 질문·고객센터.",
 "d194":"한쪽은 브랜드 그림, 다른 쪽은 아이디·비밀번호 칸과 로그인 버튼, 소셜 로그인 버튼이 차례로 나타나는 화면. 모든 서비스의 첫 화면.",
 "d195":"왼쪽 메뉴, 위 검색줄, 숫자 카드 줄, 큰 차트, 표가 한 화면에 짜인 관리 화면 배치. 관리자·통계 화면.",
 "d196":"아직 내용이 없을 때 빈 화면 대신 귀여운 그림·\"아직 저장한 항목이 없어요\" 문구·바로가기 버튼을 보여 주는 화면. 장바구니·검색 결과 없음.",
 "d197":"없는 주소로 들어왔을 때 크게 404를 보여 주고 숫자가 둥실 떠다니며 \"홈으로\" 버튼을 주는 오류 화면. 재미있는 그림을 곁들이기도 함.",
 "d198":"세로 선을 따라 날짜별 사건이 점과 카드로 차례로 나타나는 배치. 연혁·주문 배송 단계·이력.",
 "d199":"별점·후기 글·이름과 사진이 담긴 카드가 몇 초마다 바뀌며 아래 점으로 순서를 보여 주는 구역. 랜딩 페이지 신뢰 쌓기.",
 "d200":"지우기 같은 되돌릴 수 없는 일 앞에서 \"정말 삭제할까요?\"를 묻는 작은 창. 빨간 삭제 버튼과 취소 버튼을 나란히 둠.",
 "d201":"결제·제출이 끝나면 동그라미가 그려지고 그 안에 체크 표시가 쓱 그어진 뒤 톡 튀며 \"완료\" 문구가 나오는 효과.",
 "d202":"지우면 바로 사라지는 대신 아래에 \"삭제했어요 · 실행 취소\" 알림이 몇 초 떠 있고, 누르면 원래대로 돌아오는 효과. 메일·할 일 앱.",
 "d203":"글자 둘레가 형광등처럼 번쩍 빛나고 가끔 지지직 깜빡이는 효과. 밤거리 간판·게임·이벤트.",
 "d204":"글자가 동그라미 둘레를 따라 놓여 천천히 빙글빙글 도는 효과. 가운데에 아이콘·버튼. \"스크롤 해 보세요\" 배지·도장 로고.",
 "d205":"글자 뒤에 그림자를 여러 겹 쌓아 두께가 있는 입체 글자처럼 보이게 하고 살짝 기울여 흔드는 효과. 게임 타이틀·포스터.",
 "d206":"동그란 방울들이 서로 가까워지면 물방울처럼 끈적하게 붙었다가 떨어지는 효과. 로딩·배경·버튼 장식.",
 "d207":"화면을 누른 자리에서 물에 돌을 던진 듯 동그란 물결이 여러 겹 퍼져 나가는 배경. 인트로·인터랙티브 페이지.",
 "d208":"첫 화면 아래쪽에 마우스 모양 안에서 점이 내려가거나 ∨ 화살표가 차례로 깜빡이며 \"아래로 내려 보세요\"를 알려 주는 표시. 히어로 하단.",
 "d209":"처음엔 크고 넉넉하던 상단 헤더가 스크롤을 내리면 얇게 줄어들고 로고도 작아지며 그림자가 생기는 효과. 쇼핑몰·블로그.",
 "d210":"사진이 다 받아지기 전엔 뿌옇게 흐린 작은 그림을 먼저 보여 주다가, 다 받아지면 또렷하게 바뀌는 로딩. 사진 많은 피드·블로그.",
 "d211":"앱을 켜면 가운데 로고가 톡 튀어 나왔다가 크게 커지며 사라지고 첫 화면이 드러나는 시작 화면. 모바일 앱 실행.",
 "d212":"기다리는 동안 \"업로드 중… → 분석 중… → 거의 다 됐어요\"처럼 지금 하는 일을 문구로 바꿔 알려 주는 로딩. AI 생성·파일 변환.",
 "d213":"목록의 카드 하나를 누르면 그 카드가 그대로 커지며 화면 전체를 채우고 상세 내용이 나타나는 전환. 앱스토어 카드·갤러리.",
 "d214":"화면이 정육면체의 한 면처럼 돌아가며 옆면의 다음 화면이 나타나는 입체 전환. 스토리·온보딩·프레젠테이션.",
 "d215":"실제보다 더 높이 뛰고, 더 납작하게 찌그러지고, 더 길게 늘어나게 해서 움직임을 또렷하고 재미있게 만드는 원리. 보통(왼쪽)과 과장(오른쪽) 비교.",
 "d216":"걷기 같은 주된 동작에 손 흔들기·눈 깜빡임 같은 작은 동작을 함께 붙여 캐릭터가 더 살아 있어 보이게 하는 원리.",
 "d217":"같은 거리를 움직여도 걸리는 시간에 따라 가볍고 빠른 것, 무겁고 느린 것처럼 느낌이 달라지는 원리. 시간(속도)이 성격을 만듦.",
 "d218":"한 사진 위에 전·후 두 장을 겹쳐 놓고 가운데 손잡이를 좌우로 밀어 차이를 비교하는 장치. 보정·리모델링·성능 비교.",
 "d219":"영상 아래에 재생/정지·진행 막대·시간·음량·전체 화면 버튼이 모인 막대. 가만히 있으면 숨고 마우스를 움직이면 다시 나타남. 유튜브·강의 영상.",
 "d220":"음성·음악의 크기를 세로 막대로 늘어놓은 파형이 재생될수록 왼쪽부터 색이 칠해지는 플레이어. 음성 메시지·팟캐스트.",
 "d221":"화면 맨 위에 짧은 막대들이 나란히 있고 지금 보는 장의 막대가 차오르면 다음 장으로 넘어가는 형식. 인스타그램 스토리·온보딩.",
 "d222":"큰 사진 아래에 작은 사진(썸네일) 줄이 있어, 작은 것을 고르면 테두리가 옮겨 가고 큰 사진이 바뀌는 보기. 쇼핑몰 상품 사진.",
 "d223":"카드 더미의 맨 위 카드를 오른쪽으로 휙 넘기면 좋아요, 왼쪽이면 싫어요. 넘어간 카드는 기울며 날아가고 다음 카드가 올라옴. 데이팅·추천 앱.",
 "d224":"두 손가락을 화면에 대고 벌리면 사진이 커지고 오므리면 작아지는 동작. 지도·사진 보기.",
 "d225":"항목을 손가락으로 꾹 누르고 있으면 둘레에 고리가 차오르고, 다 차면 살짝 떨리며 숨은 메뉴가 뜨는 동작. 메시지 반응·앱 아이콘 편집.",
 "d226":"사진을 손가락으로 톡톡 두 번 두드리면 가운데 큰 하트가 튀어 올랐다 사라지고 아래 하트 아이콘이 빨갛게 바뀌는 동작. 인스타그램식.",
 "d227":"표 머리글(이름·점수)을 누르면 그 기준으로 줄들이 위아래로 미끄러지며 다시 정렬되고 ▲▼ 표시가 바뀌는 표. 성적표·관리 목록.",
 "d228":"목록의 한 줄을 손잡이(⋮⋮)로 집어 올려 위아래로 끌면 다른 줄들이 비켜 주며 순서가 바뀌는 목록. 할 일 우선순위·재생목록.",
 "d229":"폴더 앞의 ▸를 누르면 돌아가며 안의 파일들이 아래로 펼쳐지고, 다시 누르면 접히는 계층 목록. 파일 탐색기·조직도·카테고리.",
 "d230":"여러 사람의 동그란 프로필 사진을 살짝 겹쳐 한 줄로 보여 주고 \"+5\"로 나머지 수를 표시하는 묶음. 마우스를 올리면 펼쳐지며 이름이 보임. 참여자·공동 작업자."};
// 해시태그(띄어쓰기로 구분) — 움직임(날아오는·따라가는) · 방향(위로·옆으로) · 쓰임(로딩·마우스)
const HASH = {"d01":"빙글빙글 회전하는 반복되는 로딩",
 "d02":"아래에서 위로 나타나는 글자 제목",
 "d03":"말랑한 모양이바뀌는 반복되는 배경",
 "d04":"위아래로 출렁이는 반복되는 로딩 음악",
 "d05":"그려지는 선 체크 완료",
 "d06":"옆으로 흐르는 반복되는 글자 띠",
 "d07":"퍼지는 가운데서 물결 반복되는 위치",
 "d08":"차례로 커지는 작아지는 반복되는 격자",
 "d09":"한글자씩 나타나는 깜빡이는 글자 타이핑",
 "d10":"흔들리는 깨지는 글자 반짝이는",
 "d11":"회전하는 3D 입체 반복되는",
 "d12":"사방으로 터지는 가운데서 날아가는 클릭 축하",
 "d13":"올라가는 숫자 채워지는 통계",
 "d14":"흐르는 섞이는 색 배경 반복되는",
 "d15":"튀는 떨어지는 납작해지는 아래로",
 "d16":"위아래로 출렁이는 한글자씩 글자 반복되는",
 "d17":"나타나는 걷히는 로고 인트로",
 "d18":"날아오는 합쳐지는 로고 인트로",
 "d19":"옆으로 쓸고가는 화면전환 바뀌는",
 "d20":"커지는 가운데서 동그랗게 화면전환",
 "d21":"아래에서 위로 자라는 차례로 차트 막대",
 "d22":"빙둘러 채워지는 차트 비율",
 "d23":"옆으로 그려지는 선 차트",
 "d24":"스크롤 아래에서 위로 나타나는 카드",
 "d25":"흐르는 선 배경 반복되는",
 "d26":"떠다니는 이어지는 점 배경 반복되는",
 "d27":"튀어나오는 튕기는 카드 나타나는",
 "d28":"차례로 강조되는 돌아가는 카드 반복되는",
 "d29":"옆으로 채워지는 막대 로딩 진행",
 "d30":"그려지는 따라가는 경로 이동",
 "d31":"옆으로 흐르는 겹치는 배경 깊이",
 "d32":"점프하는 회전하는 위로 포물선",
 "d33":"튀어나오는 커지는 글자 숫자 게임",
 "d34":"내려꽂히는 위에서 아래로 흔들리는 글자",
 "d35":"아래에서 위로 떠오르는 반복되는 배경 방울",
 "d36":"겹치는 합쳐지는 로고 도형",
 "d37":"차례로 튀어나오는 색 칩",
 "d38":"퍼지는 물결 클릭 버튼 터치",
 "d39":"아래에서 위로 올라오는 모바일 패널",
 "d40":"옆으로 흐르는 반복되는 글자 자막",
 "d41":"옆에서 미끄러지는 아래쪽 자막 띠",
 "d42":"흐르는 사선 반복되는 배경 줄무늬",
 "d43":"옆으로 그려지는 차례로 켜지는 단계",
 "d44":"터지는 흩날리는 떨어지는 축하 색종이",
 "d45":"그려지는 튀어나오는 차트 숫자",
 "d46":"줄어드는 튀어나오는 숫자 비교",
 "d47":"옆에서 들어오는 커다란 숫자 외곽선",
 "d48":"떠다니는 위로 배경 따옴표",
 "d49":"올라가는 숫자 카드 대시보드",
 "d50":"그려지는 선 목록 대시보드",
 "d51":"빙둘러 채워지는 차트 비율",
 "d52":"쌓이는 위로 차트 막대",
 "d53":"색이바뀌는 칸 차트 격자",
 "d54":"계단처럼 이어지는 차트 막대",
 "d55":"좁아지는 아래로 차트 단계",
 "d56":"바늘이 움직이는 반원 차트 채워지는",
 "d57":"옆에서 나오는 덮는 어두워지는 메뉴 햄버거 모바일",
 "d58":"옆에서 나오는 밀어내는 메뉴 햄버거",
 "d59":"비켜나는 작아지는 드러나는 메뉴",
 "d60":"위아래로 움직이는 아이콘 메뉴 세로",
 "d61":"넓어지는 펼쳐지는 옆으로 메뉴 사이드바",
 "d62":"아래로 펼쳐지는 접히는 메뉴 사이드바",
 "d63":"바뀌는 위아래로 메뉴 사이드바 아이콘",
 "d64":"떠있는 튕기는 옆에서 나오는 메뉴",
 "d65":"스크롤 아래에서 위로 나타나는 카드",
 "d66":"스크롤 겹치는 다른속도 깊이 배경",
 "d67":"스크롤 위에 붙는 작아지는 헤더",
 "d68":"스크롤 옆으로 지나가는 카드",
 "d69":"스크롤 커지는 이미지",
 "d70":"스크롤 한단어씩 또렷해지는 글자",
 "d71":"스크롤 차례로 나타나는 아래에서 위로 카드",
 "d72":"스크롤 옆으로 채워지는 막대 진행",
 "d73":"스크롤 계속 붙는 아래로 로딩 목록",
 "d74":"아래에서 위로 나타나는 첫화면 제목 버튼",
 "d75":"줄어드는 늘어나는 칸이바뀌는 모바일 화면구성",
 "d76":"떠오르는 차례로 카드 목록 화면구성",
 "d77":"튀어나오는 차례로 칸 격자 화면구성",
 "d78":"좌우 나뉘는 늘어나는 화면구성 로그인",
 "d79":"옆으로 움직이는 밑줄 바뀌는 탭 메뉴",
 "d80":"가운데 튀어나오는 어두워지는 팝업 확인창",
 "d81":"아래로 펼쳐지는 목록 메뉴 선택",
 "d82":"위로 떠오르는 말풍선 마우스 설명",
 "d83":"옆에서 들어오는 사라지는 구석 알림",
 "d84":"옆으로 넘어가는 반복되는 이미지 배너",
 "d85":"반짝이는 옆으로 회색 로딩",
 "d86":"떠오르는 채워지는 밑줄 마우스 버튼",
 "d87":"부드럽게 바뀌는 커지는 움직이는 비교",
 "d88":"흐릿한 비쳐보이는 떠다니는 유리 배경",
 "d89":"스크롤 딱맞춰 멈추는 위로 한화면씩",
 "d90":"튀는 미끄러지는 그려지는 클릭 버튼",
 "d91":"옆으로 가속 감속 비교 원리",
 "d92":"튕기는 출렁이는 옆으로 커지는 원리",
 "d93":"옆으로 늦게 빨리 비교 원리",
 "d94":"뒤섞이는 바뀌는 글자 반복되는",
 "d95":"커지는 이어지는 사진 화면전환 상세",
 "d96":"스크롤 고정되는 바뀌는 이야기",
 "d97":"끌려오는 따라가는 마우스 버튼",
 "d98":"따라가는 커지는 마우스 커서",
 "d99":"기울어지는 입체 마우스 빛 카드",
 "d100":"옆으로 움직이는 아래쪽 모바일 메뉴 아이콘 탭",
 "d101":"위로 펼쳐지는 회전하는 아래쪽 모바일 버튼",
 "d102":"스크롤 아래로 숨는 다시나타나는 모바일 메뉴",
 "d103":"튀어나오는 아래로 말풍선 팝업 버튼",
 "d104":"튀어나오는 흔들리는 숫자 알림",
 "d105":"위에서 아래로 내려오는 색이바뀌는 알림 띠",
 "d106":"아래로 펼쳐지는 옆에서 들어오는 알림 목록",
 "d107":"커지는 어두워지는 사진 팝업 갤러리",
 "d108":"따라가는 비추는 어두운 마우스",
 "d109":"따라가는 꼬리 점 마우스",
 "d110":"움직이는 다른속도 깊이 마우스 입체",
 "d111":"따라가는 떠오르는 사진 마우스 목록",
 "d112":"집어드는 옆으로 끌어다놓는 마우스 카드",
 "d113":"위로 작아지는 글자 입력창 폼",
 "d114":"흔들리는 빨간 오류 입력창 폼",
 "d115":"한칸씩 채워지는 숫자 입력창 폼 인증",
 "d116":"옆으로 움직이는 손잡이 숫자 입력 폼",
 "d117":"날아오는 파일 점선 채워지는 업로드 폼",
 "d118":"옆으로 넘어가는 차례로 채워지는 단계 폼",
 "d119":"옆으로 늘어나는 펼쳐지는 검색 입력창 폼",
 "d120":"차례로 채워지는 튀는 별 평가 폼",
 "d121":"채워지는 색이바뀌는 막대 비밀번호 폼",
 "d122":"아래로 펼쳐지는 달력 날짜 입력 폼",
 "d123":"줄어드는 회전하는 체크 버튼 로딩",
 "d124":"작아지는 눌리는 아래로 클릭 버튼",
 "d125":"옆으로 미끄러지는 선택 버튼 탭",
 "d126":"회전하는 빛 테두리 반복되는 버튼",
 "d127":"옆으로 지나가는 반짝이는 반복되는 버튼",
 "d128":"둥근 칩 여러개 선택 체크 탭 필터",
 "d129":"아래로 펼쳐지는 넓은 마우스 메뉴 상단",
 "d130":"가운데 떠오르는 검색 단축키 메뉴 팝업",
 "d131":"튀어나오는 마우스 클릭 작은 메뉴",
 "d132":"옆으로 이어지는 경로 위치 메뉴",
 "d133":"옆으로 움직이는 번호 메뉴 목록",
 "d134":"옆으로 미끄러지는 밑줄 탭 메뉴",
 "d135":"옆으로 미끄러지는 둥근 배경 탭 메뉴",
 "d136":"옆으로 밀리는 넘기는 탭 메뉴 모바일",
 "d137":"스크롤 위에 붙는 고정 탭 메뉴",
 "d138":"숫자 배지 튀어나오는 탭 알림 메뉴",
 "d139":"위아래로 움직이는 세로 탭 메뉴 설정",
 "d140":"넓어지는 둥근 알약 아래쪽 탭 모바일 메뉴",
 "d141":"아래쪽 붙는 고정 버튼 스크롤 모바일",
 "d142":"옆으로 밀리는 사라지는 목록 모바일 삭제",
 "d143":"아래로 당기는 회전하는 로딩 모바일",
 "d144":"차례로 떠오르는 벽돌 카드 격자 화면구성 사진",
 "d145":"바뀌는 숫자 가운데 강조 카드 화면구성 요금",
 "d146":"차례로 나타나는 튀어나오는 아이콘 카드 화면구성",
 "d147":"좌우 번갈아 옆에서 들어오는 스크롤 화면구성",
 "d148":"스크롤 아래쪽 드러나는 맨아래 화면구성",
 "d149":"아래에서 올라오는 사라지는 알림 띠 동의",
 "d150":"옮겨가는 비추는 말풍선 안내 팝업",
 "d151":"옆에서 들어오는 어두워지는 패널 팝업",
 "d152":"옆으로 흐르는 색 글자 반복되는",
 "d153":"옆으로 칠해지는 밑줄 강조 글자",
 "d154":"위로 굴러가는 바뀌는 글자 반복되는",
 "d155":"흐릿하다 또렷해지는 차례로 나타나는 글자",
 "d156":"위아래로 굴러가는 숫자 바뀌는",
 "d157":"흐릿한 일렁이는 색 배경 반복되는",
 "d158":"자글자글 떨리는 질감 배경 반복되는",
 "d159":"떠다니는 빛 격자 배경 반복되는",
 "d160":"가운데서 날아오는 사방으로 별 배경 반복되는",
 "d161":"옆으로 흐르는 출렁이는 물결 배경 반복되는",
 "d162":"스크롤 나타나는 위로 올라가는 버튼",
 "d163":"스크롤 따라가는 강조되는 목차 위아래로",
 "d164":"스크롤 회전하는 입체 고정되는 제품",
 "d165":"빙둘러 채워지는 숫자 원 로딩",
 "d166":"위아래로 튀는 점 말풍선 로딩 채팅",
 "d167":"옆으로 채워지는 얇은 막대 위쪽 로딩",
 "d168":"변하는 다각형 차트 비교",
 "d169":"옆으로 펼쳐지는 채워진 선 차트",
 "d170":"옆으로 밀리는 계속 붙는 막대 차트 실시간",
 "d171":"서서히 겹치는 사라지는 나타나는 화면전환",
 "d172":"옆에서 들어오는 밀어내는 화면전환 모바일",
 "d173":"회전하는 뒤집히는 입체 카드 3D",
 "d174":"회전하는 모양이바뀌는 아이콘 메뉴 버튼",
 "d175":"끌어서 던지는 미끄러지는 관성 마우스 옆으로",
 "d176":"따라가는 커지는 동그란 마우스 사진 확대",
 "d177":"웅크렸다 튀어나가는 옆으로 비교 원리",
 "d178":"늦게 따라오는 흔들리는 꼬리 원리",
 "d179":"포물선 둥글게 위로 비교 원리",
 "d180":"흔들리는 두근거리는 회전하는 아이콘 반복되는",
 "d181":"모양이바뀌는 회전하는 아이콘 버튼",
 "d182":"옆으로 미끄러지는 켜고끄는 스위치 폼 설정",
 "d183":"그려지는 체크 줄긋는 폼 할일",
 "d184":"위아래로 바뀌는 숫자 더하기빼기 폼 장바구니",
 "d185":"아래로 펼쳐지는 추천 목록 검색 폼",
 "d186":"튀어나오는 칩 쌓이는 태그 폼",
 "d187":"바뀌는 색 고리 동그라미 고르기 폼",
 "d188":"아래로 펼쳐지는 걸러지는 목록 선택 폼",
 "d189":"숫자 세는 색이바뀌는 글자 입력 폼",
 "d190":"튀는 터지는 하트 좋아요 버튼",
 "d191":"바뀌는 체크 말풍선 복사 버튼",
 "d192":"회전하는 해달 밝기 바뀌는 테마 버튼",
 "d193":"아래로 펼쳐지는 접히는 질문 목록 메뉴",
 "d194":"차례로 나타나는 입력칸 버튼 화면구성 로그인",
 "d195":"차례로 나타나는 카드 차트 화면구성 관리자",
 "d196":"둥실 떠있는 그림 안내 버튼 화면구성",
 "d197":"둥실 떠다니는 숫자 오류 화면구성",
 "d198":"아래로 그려지는 선 차례로 나타나는 점 화면구성",
 "d199":"바뀌는 후기 카드 점 화면구성",
 "d200":"가운데 떠오르는 확인 창 경고 팝업",
 "d201":"그려지는 원 체크 튀는 완료 팝업",
 "d202":"아래에서 올라오는 되돌리기 알림 띠 팝업",
 "d203":"빛나는 깜빡이는 형광 글자",
 "d204":"회전하는 동그란 둘레 글자 배지",
 "d205":"입체 두께 기울어지는 흔들리는 글자 3D",
 "d206":"붙었다 떨어지는 끈적한 방울 배경 반복되는",
 "d207":"퍼지는 동그란 물결 클릭 마우스 배경",
 "d208":"아래로 내려가는 깜빡이는 화살표 스크롤 안내",
 "d209":"작아지는 위에 붙는 헤더 스크롤",
 "d210":"흐릿하다 또렷해지는 사진 로딩",
 "d211":"튀어나오는 커지는 로고 시작 로딩 모바일",
 "d212":"위로 바뀌는 문구 회전하는 단계 로딩",
 "d213":"커지는 펼쳐지는 카드 화면전환",
 "d214":"회전하는 입체 큐브 옆으로 화면전환 3D",
 "d215":"튀는 찌그러지는 늘어나는 비교 원리",
 "d216":"함께 움직이는 흔드는 깜빡이는 원리 캐릭터",
 "d217":"빠르고 느린 옆으로 비교 원리 속도",
 "d218":"옆으로 미는 손잡이 비교 사진 미디어",
 "d219":"나타나고 사라지는 진행 막대 재생 미디어 영상",
 "d220":"옆으로 칠해지는 막대 파형 재생 미디어 소리",
 "d221":"옆으로 채워지는 막대 자동으로 넘어가는 미디어 모바일",
 "d222":"바뀌는 큰 사진 작은 사진 고르기 미디어",
 "d223":"옆으로 날아가는 기울어지는 카드 넘기기 제스처",
 "d224":"벌리면 커지는 오므리면 작아지는 손가락 제스처 확대",
 "d225":"꾹 누르는 차오르는 고리 메뉴 제스처",
 "d226":"두번 두드리는 튀어오르는 하트 좋아요 제스처",
 "d227":"위아래로 자리바꾸는 정렬 표 목록",
 "d228":"집어올리는 위아래로 비켜주는 순서 목록 끌어서",
 "d229":"아래로 펼쳐지는 접히는 계층 폴더 목록",
 "d230":"겹친 펼쳐지는 동그란 프로필 사람 목록"};
DEMOS.forEach(d=>{d.en=EN[d.id];d.desc=DESC[d.id];d.hash=(HASH[d.id]||'').split(' ').filter(Boolean);d.cat=Object.keys(CAT).find(k=>CAT[k].split(' ').includes(d.id));d.used=USED[d.id]||[]});
VIDEOS.forEach(v=>{v.uses=DEMOS.filter(d=>d.used.includes(v.id)).map(d=>d.id)});
