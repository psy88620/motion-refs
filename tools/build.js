// data.js + tools/scenes.html → specs/*.md, specs.js (AI가 읽는 레퍼런스 문서)
// 사용: node tools/build.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const PUBLIC = 'https://psy88620.github.io/motion-refs/';
const { VIDEOS, DEMOS, CAT } = vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + ';({VIDEOS,DEMOS,CAT})');
const { STYLES, STYLE_CATS } = vm.runInNewContext(fs.readFileSync(path.join(root, 'styles.js'), 'utf8') + ';({STYLES,STYLE_CATS})');
const { LAYOUTS, LAYOUT_CATS } = vm.runInNewContext(fs.readFileSync(path.join(root, 'layouts.js'), 'utf8') + ';({LAYOUTS,LAYOUT_CATS})');
const { TONES, TONE_CATS } = vm.runInNewContext(fs.readFileSync(path.join(root, 'tones.js'), 'utf8') + ';({TONES,TONE_CATS})');

// 장면 코드 추출: 마커 `/* ───── N.` 단위로 쪼개 S.<id>= 로 매칭
const html = fs.readFileSync(path.join(__dirname, 'scenes.html'), 'utf8');
const body = html.slice(html.indexOf('<script>') + 8, html.indexOf('window.DUR='));
const parts = body.split(/\/\* ───── /);
const helpers = parts[0].trim();
const code = {};
parts.slice(1).forEach(p => { const m = p.match(/S\.(\w+)=/); if (m) code[m[1]] = '/* ───── ' + p.trim(); });

const link = id => { const d = DEMOS.find(x => x.id === id), v = VIDEOS.find(x => x.id === id); const o = d || v; return `[${o.title}](${PUBLIC}specs/${id}.md)` };
const list = a => a.map(x => `- ${x}`).join('\n');
const ASK = `## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.`;

function videoDoc(v, full) {
  const head = `# 모션 레퍼런스: ${v.title}
- 분류: ${v.cat} › ${v.sub} · 톤: ${v.tone} · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: ${v.music} (오리지널 합성, 샘플 없음)
- 영상(mp4): ${PUBLIC}${v.file}
- 전체 스펙+코드: ${PUBLIC}specs/${v.id}.md
- 갤러리: ${PUBLIC}

## 요약
${v.summary}

## 이럴 때 쓰기
${v.use}

## 컬러
${list(v.palette)}

## 타임라인
${list(v.timeline)}

## 모션 규칙
${list(v.motion)}

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
${v.uses.length ? list(v.uses.map(link)) : '- (없음)'}

${ASK}
`;
  if (!full) return head;
  return head + `
## 구현 코드 (Canvas 2D, 순수 함수 \`S.${v.id}(t)\` — t초의 한 프레임을 그림)
렌더: \`tools/render.py\`가 \`renderFrame(name,t)\`를 30fps로 호출 → ffmpeg로 mp4. 전체 소스: https://github.com/psy88620/motion-refs/blob/main/tools/scenes.html

### 공통 도구
\`\`\`js
${helpers}
\`\`\`

### 장면 코드
\`\`\`js
${code[v.id] || '(코드 없음)'}
\`\`\`
`;
}

function demoDoc(d) {
  return `# 모션 레퍼런스: ${d.title} (${d.en}) — 코드 샘플
- 영어 이름(AI에게 이렇게 말하면 통함): ${d.en}
- 설명: ${d.desc}
- 해시태그: ${d.hash.map(t => '#' + t).join(' ')}
- 분류: 부분 모션 › ${d.cat} · 태그: ${d.tags.join(', ')}
- 이 문서: ${PUBLIC}specs/${d.id}.md
- 갤러리: ${PUBLIC}

## 쓰인 완성 레퍼런스
${d.used.length ? list(d.used.map(link)) : '- (단독 샘플)'}

## 코드 (HTML+CSS/JS 한 덩어리, 그대로 붙여 쓰기)
색은 CSS 변수 \`--bg\`(배경) \`--fg\`(글자) \`--ac\`(강조)로 되어 있으니 내 팔레트로 바꿔 쓰세요. 변수는 부모에 \`:root{--bg:#0d0d12;--fg:#f2f2f5;--ac:#7c5cff}\` 처럼 지정.

\`\`\`html
${d.code}
\`\`\`

${ASK}
`;
}

function styleDoc(s, full) {
  const head = `# 디자인 스타일: ${s.title} (${s.en})
- 영어 이름(AI에게 이렇게 말하면 통함): ${s.en}
- 설명: ${s.desc}
- 해시태그: ${s.hash.map(t => '#' + t).join(' ')}
- 분류: 디자인 스타일 › ${s.cat}
- 이 문서: ${PUBLIC}specs/${s.id}.md
- 갤러리: ${PUBLIC}

## AI에게 이렇게 말하세요
> ${s.prompt}

## 핵심 규칙
${list(s.rules)}

## 컬러
${list(s.palette)}
`;
  if (!full) return head;
  return head + `
## 견본 코드 (같은 카드를 이 스타일로 그린 것, HTML+CSS 한 덩어리)
\`\`\`html
${s.code}
\`\`\`

> 이 견본의 **색·모서리·그림자·글꼴 규칙**을 내 화면 전체에 적용해줘. 글자와 내용은 내 것으로.
`;
}

function toneDoc(t, full) {
  const head = `# ${t.type === 'c' ? '색 팔레트' : '글꼴 조합'}: ${t.title} (${t.en})
- 설명: ${t.desc}
- 해시태그: ${t.hash.map(h => '#' + h).join(' ')}
- 분류: 색·글꼴 › ${t.cat}
- 이 문서: ${PUBLIC}specs/${t.id}.md
- 갤러리: ${PUBLIC}

## AI에게 이렇게 말하세요
> ${t.prompt}

${t.type === 'c' ? `## 색 역할
${list(t.colors.map(c => `${c.role}: ${c.hex}`))}
- 주색은 버튼·링크·강조 숫자, 강조색은 배지·알림 같은 작은 곳에만` : `## 글꼴
- 제목: ${t.head}${t.weight !== 400 ? ' (굵기 ' + t.weight + ')' : ''}
- 본문: ${t.body}
- 불러오기:
\`\`\`html
${t.load.map(u => `<link rel="stylesheet" href="${u}">`).join('\n')}
\`\`\``}
`;
  if (!full) return head;
  return head + `
## 견본 코드
\`\`\`html
${t.code}
\`\`\`
`;
}

function layoutDoc(l, full) {
  const head = `# 레이아웃: ${l.title} (${l.en})
- 영어 이름(AI에게 이렇게 말하면 통함): ${l.en}
- 설명: ${l.desc}
- 해시태그: ${l.hash.map(t => '#' + t).join(' ')}
- 분류: 레이아웃 › ${l.cat}
- 이 문서: ${PUBLIC}specs/${l.id}.md
- 갤러리: ${PUBLIC}

## AI에게 이렇게 말하세요
> ${l.prompt}

## 구역 순서
${l.sections.map((s, i) => `${i + 1}. ${s}`).join('\n')}
`;
  if (!full) return head;
  return head + `
## 견본 코드 (회색 상자로 그린 뼈대, HTML+CSS)
\`\`\`html
${l.code}
\`\`\`
`;
}

fs.mkdirSync(path.join(root, 'specs'), { recursive: true });
const SPEC = {};
VIDEOS.forEach(v => SPEC[v.id] = { brief: videoDoc(v, false), full: videoDoc(v, true) });
DEMOS.forEach(d => { const t = demoDoc(d); SPEC[d.id] = { brief: t, full: t }; });
STYLES.forEach(s => SPEC[s.id] = { brief: styleDoc(s, false), full: styleDoc(s, true) });
LAYOUTS.forEach(l => SPEC[l.id] = { brief: layoutDoc(l, false), full: layoutDoc(l, true) });
TONES.forEach(t => SPEC[t.id] = { brief: toneDoc(t, false), full: toneDoc(t, true) });
Object.entries(SPEC).forEach(([id, s]) => fs.writeFileSync(path.join(root, 'specs', id + '.md'), s.full));

const group = (arr, key) => [...new Set(arr.map(x => x[key]))];
const idx = `# 모션/디자인 레퍼런스 모음 — 카탈로그
AI에게 이 문서의 링크를 주고 "목록에서 ○○ 레퍼런스를 참고해서 만들어줘"라고 하면 됩니다. 항목 링크는 영상 주소·컬러·타임라인·모션 규칙·구현 코드가 담긴 문서입니다.
갤러리(사람용): ${PUBLIC}

# 1. 완성 레퍼런스 ${VIDEOS.length}편 (1920×1080 · 30fps · 8초 · 배경음 포함)
${group(VIDEOS, 'cat').map(c => `## ${c}\n` + VIDEOS.filter(v => v.cat === c).map(v => `- [${v.sub}] ${v.title} (${v.tone}) — ${v.summary}\n  - 스펙: ${PUBLIC}specs/${v.id}.md\n  - 영상: ${PUBLIC}${v.file}`).join('\n')).join('\n\n')}

# 2. 부분 모션 ${DEMOS.length}종 (복사해서 바로 사용, 완성 레퍼런스에 쓰인 모션 포함)
${Object.keys(CAT).map(c => `## ${c}\n` + DEMOS.filter(d => d.cat === c).map(d => `- ${d.title} (${d.en}): ${d.desc}${d.used.length ? ' (쓰임: ' + d.used.join(', ') + ')' : ''} — ${PUBLIC}specs/${d.id}.md`).join('\n')).join('\n\n')}

# 3. 레이아웃 ${LAYOUTS.length}종 (페이지 뼈대 · 구역 순서)
${LAYOUT_CATS.map(c => `## ${c}\n` + LAYOUTS.filter(l => l.cat === c).map(l => `- ${l.title} (${l.en}): ${l.desc} — ${PUBLIC}specs/${l.id}.md`).join('\n')).join('\n\n')}

# 4. 디자인 스타일 ${STYLES.length}종 (같은 카드를 스타일마다 그린 견본 + AI 지시문)
${STYLE_CATS.map(c => `## ${c}\n` + STYLES.filter(s => s.cat === c).map(s => `- ${s.title} (${s.en}): ${s.desc} — ${PUBLIC}specs/${s.id}.md`).join('\n')).join('\n\n')}

# 5. 색·글꼴 조합 ${TONES.length}종 (색 팔레트 · 글꼴 짝)
${TONE_CATS.map(c => `## ${c}\n` + TONES.filter(t => t.cat === c).map(t => `- ${t.title} (${t.en}): ${t.desc} — ${PUBLIC}specs/${t.id}.md`).join('\n')).join('\n\n')}
`;
fs.writeFileSync(path.join(root, 'specs', 'index.md'), idx);
fs.writeFileSync(path.join(root, 'specs.js'), '// 자동 생성: node tools/build.js\nconst SPEC=' + JSON.stringify(SPEC) + ';\nconst PUBLIC=' + JSON.stringify(PUBLIC) + ';\n');
// 캐시 무효화: index.html의 data.js / specs.js 주소에 빌드 버전 붙이기
const ip = path.join(root, 'index.html'), ver = Date.now().toString(36);
fs.writeFileSync(ip, fs.readFileSync(ip, 'utf8').replace(/src="(data|specs|styles|layouts|tones)\.js(\?v=\w+)?"/g, `src="$1.js?v=${ver}"`));
console.log('specs:', Object.keys(SPEC).length, '+ index.md', 'ver', ver);
