/* =========================================================
   Park Sunyu Portfolio Archive — Exact Figma PC Crop Sync
   ========================================================= */

// Exact Figma PC Main (65:2) crop matrices: { sx, sy, tx, ty, w, h, order }
const FIGMA_PC_CROPS = [
  {
    match: "5_박선유_자화상_최종",
    title: "정보 자화상",
    year: "2025",
    field: "인포그래픽 · 일러스트레이션",
    tools: "Adobe Illustrator, Clip Studio Paint",
    desc: "차분하게 쌓아가는 나의 인생 여정, 성향(INTJ), 작업 도구와 역량을 한눈에 정리한 인물 정보디자인 자화상.",
    crop: { sx: 0.237326, sy: 0.178626, tx: 0.381155, ty: 0.130123, w: 338, h: 360 },
    order: 0,
    featured: true,
  },
  {
    match: "아이소매트릭 최종.png",
    title: "Project_EDEN_L1",
    year: "2025",
    field: "3D 모션그래픽 · 공간 디자인",
    tools: "Blender, Adobe Photoshop, Adobe Premiere Pro",
    desc: "폐허가 된 실험실에서 눈을 뜬 안드로이드의 서사를 바탕으로 구축한 3D 모션그래픽 및 아이소매트릭 공간 연출.",
    detailVideo: "학교 작업 모음/Project_EDEN_L1.mp4",
    crop: { sx: 0.317201, sy: 0.318818, tx: 0.34176, ty: 0.340394, w: 338, h: 191 },
    order: 1,
  },
  {
    match: "Parksunyu_Micro_Cosmos",
    title: "Micro Cosmos",
    year: "2025",
    field: "인터랙티브 그래픽 · 영상",
    tools: "TouchDesigner, Adobe Premiere Pro",
    desc: "손의 움직임에 반응해 별자리처럼 연결되는 미세한 우주 네트워크를 구현한 인터랙티브 디지털 그래픽 작업.",
    crop: { sx: 0.414553, sy: 0.416667, tx: 0.532723, ty: 0.031667, w: 338, h: 191 },
    order: 2,
    featured: true,
  },
  {
    match: "1팀_박선유_간결한",
    title: "로고 애니메이션",
    year: "2024",
    field: "모션 그래픽",
    tools: "Adobe After Effects",
    desc: "간결하고 1회적인 움직임으로 형태가 완성되는 미니멀 모션 그래픽 스터디.",
    crop: { sx: 0.414216, sy: 0.416667, tx: 0.132892, ty: 0.131667, w: 338, h: 340 },
    order: 3,
  },
  {
    match: "2024820052박선유-컬러디자인2",
    title: "컬러 그리드 - 우리는 가끔 통해",
    year: "2024",
    field: "그래픽 디자인 · 색채 조형",
    tools: "Adobe Illustrator",
    desc: "선명한 레드·청록·블랙의 대비와 픽셀 그리드 리듬을 통해 서로 다른 감각이 맞닿는 순간을 시각화한 색채 디자인.",
    crop: { sx: 0.377358, sy: 0.284024, tx: 0.111321, ty: 0.197988, w: 338, h: 360 },
    order: 4,
  },
  {
    match: "포스터-시작할때 필요한건 작은 호기심 정도야",
    title: "게슈탈트 포스터",
    year: "2024",
    field: "그래픽 디자인 · 타이포그래피 · 일러스트레이션",
    tools: "Adobe Illustrator, Adobe Photoshop",
    desc: "시작할 때 필요한 건 거창한 확신이 아니라 작은 호기심이라는 메시지를 역동적인 타이포그래피와 인물의 도약으로 표현한 포스터.",
    crop: { sx: 0.237542, sy: 0.238948, tx: 0.112827, ty: 0.672861, w: 338, h: 255 },
    order: 5,
    featured: true,
  },
  {
    match: "레터폼 이미지 확대",
    title: "레터폼",
    year: "2024",
    field: "그래픽 디자인 · 타이포그래피 · 사진",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "이름 이니셜 'S'의 유려한 곡선과 무용수의 역동적인 움직임을 결합해 시각적 리듬감을 표현한 타이포그래피 레터폼 작업.",
    crop: { sx: 0.4, sy: 0.310533, tx: 0.316242, ty: 0.193671, w: 338, h: 360 },
    order: 6,
  },
  {
    match: "바이올린",
    title: "레터폼2",
    year: "2024",
    field: "타이포그래피 · 사진 합성",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "바이올린의 따뜻한 나뭇결과 현의 흐름 위에 이니셜 S의 필기체 곡선을 겹쳐 음악적 선율을 시각화한 레터폼.",
    crop: { sx: 0.357143, sy: 0.253593, tx: 0.125771, ty: 0.480093, w: 338, h: 360 },
    order: 7,
  },
  {
    match: "2024820052 박선유 1.jpg",
    title: "과제 시리즈 01",
    year: "2024",
    field: "사진 · 시각미디어디자인 과제",
    tools: "Camera, Adobe Photoshop",
    desc: "시각미디어디자인 사진·조형 과제 시리즈 01.",
    crop: { sx: 0.416667, sy: 0.343688, tx: 0.351667, ty: 0.128156, w: 338, h: 360 },
    order: 8,
  },
  {
    match: "Parksunyu_Anxiety",
    title: "Anxiety 그래픽",
    year: "2024",
    field: "그래픽 디자인 · 제너레이티브 조형",
    tools: "Adobe Illustrator, Processing",
    desc: "수없이 교차하고 엉키는 선들의 밀도와 긴장감으로 불안(Anxiety)이라는 감정의 결을 시각화한 그래픽.",
    crop: { sx: 0.363636, sy: 0.273696, tx: 0.148182, ty: 0.283152, w: 338, h: 360 },
    order: 9,
  },
  {
    match: "사진 결합",
    title: "레터폼 3",
    year: "2024",
    field: "타이포그래피 · 사진 결합",
    tools: "Adobe Photoshop",
    desc: "부드럽게 흐르는 실크 질감의 주름과 이니셜 시그니처를 결합해 우아한 빛의 결을 담아낸 작업.",
    crop: { sx: 0.392157, sy: 0.294764, tx: 0.163922, ty: 0.532618, w: 338, h: 360 },
    order: 10,
  },
  {
    match: "이름 디자인",
    title: "이름 디자인",
    year: "2024",
    field: "타이포그래피 · 레터링",
    tools: "Adobe Illustrator",
    desc: "이름 '선유'의 획을 푸른 붓선과 유려한 곡선으로 풀어낸 타이포그래피 레터링.",
    crop: { sx: 0.312846, sy: 0.314494, tx: 0.206261, ty: 0.326317, w: 338, h: 266 },
    order: 11,
  },
  {
    match: "1714964571685",
    title: "HAPPY 24",
    year: "2024",
    field: "그래픽 디자인 · 패키지",
    tools: "Adobe Illustrator, Adobe Photoshop",
    desc: "감정에 어울리는 문구를 정하고 이를 토대로 시각화한 HAPPY 24 프로젝트.",
    crop: { sx: 0.494472, sy: 0.22872, tx: 0.14501, ty: 0.674534, w: 338, h: 360 },
    order: 12,
  },
  {
    match: "1714964571527",
    title: "HAPPY 24",
    year: "2024",
    field: "그래픽 디자인 · 패키지",
    tools: "Adobe Illustrator, Adobe Photoshop",
    desc: "일식과 빛의 대비를 시각화한 HAPPY 24 그래픽 포스터.",
    crop: { sx: 0.4, sy: 0.174675, tx: 0.300173, ty: 0.131904, w: 338, h: 360 },
    order: 13,
  },
  {
    match: "1714964571874",
    title: "HAPPY 24 - 2 목업",
    year: "2024",
    field: "그래픽 디자인 · 패키지 목업",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "HAPPY 24 그래픽을 실제 캔 패키지에 적용한 목업 작업.",
    crop: { sx: 0.382064, sy: 0.384615, tx: 0.309282, ty: 0.0, w: 338, h: 227 },
    order: 14,
  },
  {
    match: "1714964571955",
    title: "HAPPY 24 - 3 목업",
    year: "2024",
    field: "그래픽 디자인 · 패키지 목업",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "HAPPY 24 일식 그래픽을 적용한 캔 목업 작업.",
    crop: { sx: 0.389556, sy: 0.392157, tx: 0.305069, ty: 0.000334, w: 338, h: 227 },
    order: 15,
  },
  {
    match: "2024820052 박선유 2.png",
    title: "과제 시리즈 02",
    year: "2024",
    field: "사진 · 시각미디어디자인 과제",
    tools: "Camera, Adobe Photoshop",
    desc: "자연 풍경의 색채와 반영을 담은 과제 시리즈 02.",
    crop: { sx: 0.392157, sy: 0.319825, tx: 0.108209, ty: 0.457128, w: 338, h: 360 },
    order: 16,
  },
  {
    match: "1714964571754",
    title: "HAPPY 24 - 1 목업",
    year: "2024",
    field: "그래픽 디자인 · 패키지 목업",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "FALLING STAR / RISING STAR 타이포그래피 캔 목업.",
    crop: { sx: 0.397347, sy: 0.4, tx: 0.301504, ty: 0.000425, w: 338, h: 227 },
    order: 17,
  },
  {
    match: "2024820052 박선유 3.png",
    title: "사진",
    year: "2024",
    field: "사진 · 시각미디어디자인 과제",
    tools: "Camera, Adobe Photoshop",
    desc: "빛이 투과하는 나뭇잎의 결을 포착한 사진 과제.",
    crop: { sx: 0.4, sy: 0.318309, tx: 0.44, ty: 0.200845, w: 338, h: 360 },
    order: 18,
  },
  {
    match: "1714964571812",
    title: "HAPPY 24",
    year: "2024",
    field: "그래픽 디자인 · 포스터",
    tools: "Adobe Illustrator, Adobe Photoshop",
    desc: "COLD PASSION 불꽃 그래픽을 중심으로 구성한 HAPPY 24 시리즈.",
    crop: { sx: 0.384615, sy: 0.196047, tx: 0.467692, ty: 0.201977, w: 338, h: 360 },
    order: 19,
  },
  {
    match: "2024820052 박선유 6.png",
    title: "과제 시리즈 06",
    year: "2024",
    field: "사진 · 건축 기록",
    tools: "Camera, Adobe Photoshop",
    desc: "아치형 벽돌 건축물의 리듬과 조명을 담은 사진 작업.",
    crop: { sx: 0.4, sy: 0.351784, tx: 0.499887, ty: 0.404597, w: 338, h: 360 },
    order: 20,
  },
  {
    match: "1758519442240",
    title: "정보디자인",
    year: "2025",
    field: "인포그래픽 · 정보디자인",
    tools: "Adobe Illustrator",
    desc: "식품 속 숨은 당 성분을 직관적인 아이콘과 도표로 시각화한 정보디자인 포스터.",
    crop: { sx: 0.153878, sy: 0.115896, tx: 0.795127, ty: 0.033527, w: 338, h: 360 },
    order: 21,
  },
  {
    match: "2024820052 박선유 7.png",
    title: "과제 시리즈 07",
    year: "2024",
    field: "사진 · 풍경 기록",
    tools: "Camera, Adobe Photoshop",
    desc: "붉은 노을빛이 번지는 도심 실루엣을 포착한 사진 작업.",
    crop: { sx: 0.377358, sy: 0.30144, tx: 0.151321, ty: 0.42928, w: 338, h: 360 },
    order: 22,
  },
  {
    match: "1714964571636",
    title: "HAPPY 24",
    year: "2024",
    field: "그래픽 디자인 · 패키지 세트",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "HAPPY 24 캔 패키지 3종 전체 라인업 목업.",
    crop: { sx: 0.510419, sy: 0.51222, tx: 0.244268, ty: 0.00089, w: 338, h: 204 },
    order: 23,
  },
  {
    match: "2024820052 박선유 10.jpg",
    title: "과제 시리즈 10",
    year: "2024",
    field: "사진 · 도시 풍경",
    tools: "Camera, Adobe Photoshop",
    desc: "빛과 그림자의 경계를 포착한 도심 사진 작업.",
    crop: { sx: 0.327211, sy: 0.250429, tx: 0.336037, ty: 0.307864, w: 338, h: 360 },
    order: 24,
  },
  {
    match: "2024820052 박선유 5.png",
    title: "과제 시리즈 05",
    year: "2024",
    field: "사진 · 질감 대비",
    tools: "Camera, Adobe Photoshop",
    desc: "붉은 벽돌과 차가운 콘크리트의 질감 대비를 담은 사진 작업.",
    crop: { sx: 0.367529, sy: 0.37037, tx: 0.316307, ty: 0.244984, w: 338, h: 254 },
    order: 25,
  },
  {
    match: "2024820052 박선유 12.png",
    title: "과제 시리즈 12",
    year: "2024",
    field: "사진 · 야경",
    tools: "Camera, Adobe Photoshop",
    desc: "보랏빛 네온과 야간 건축물의 대비를 담은 사진 작업.",
    crop: { sx: 0.416667, sy: 0.310017, tx: 0.351667, ty: 0.144992, w: 338, h: 360 },
    order: 26,
  },
  {
    match: "2024820052 박선유 4.png",
    title: "과제 시리즈 04",
    year: "2024",
    field: "사진 · 일상 기록",
    tools: "Camera, Adobe Photoshop",
    desc: "투명 백보드와 농구 림의 조형미를 담은 사진 작업.",
    crop: { sx: 0.4, sy: 0.286052, tx: 0.44, ty: 0.216974, w: 338, h: 360 },
    order: 27,
  },
  {
    match: "2024820052 박선유 11.png",
    title: "과제 시리즈 11",
    year: "2024",
    field: "사진 · 도시 풍경",
    tools: "Camera, Adobe Photoshop",
    desc: "푸른빛과 보랏빛이 교차하는 도심 고층 빌딩 기록.",
    crop: { sx: 0.38985, sy: 0.392157, tx: 0.465075, ty: 0.363922, w: 338, h: 255 },
    order: 28,
  },
  {
    match: "2024820052 박선유 9.png",
    title: "과제 시리즈 09",
    year: "2024",
    field: "사진 · 노을 실루엣",
    tools: "Camera, Adobe Photoshop",
    desc: "빌딩 사이로 번지는 저녁 노을의 실루엣.",
    crop: { sx: 0.562638, sy: 0.566578, tx: 0.218647, ty: 0.215769, w: 338, h: 159 },
    order: 29,
  },
  {
    match: "2024820052 박선유 8.png",
    title: "과제 시리즈 08",
    year: "2024",
    field: "사진 · 황혼 풍경",
    tools: "Camera, Adobe Photoshop",
    desc: "보랏빛 하늘 아래 도시의 경계를 담은 사진 작업.",
    crop: { sx: 0.398171, sy: 0.4, tx: 0.548485, ty: 0.299011, w: 338, h: 325 },
    order: 30,
  },
  {
    match: "1팀_박선유_평면적인_활기찬_2.gif",
    title: "미디어디자인 - 평면적인 모션",
    year: "2024",
    field: "모션 그래픽",
    tools: "Adobe After Effects",
    desc: "평면적이고 활기찬 리듬을 중심으로 구성한 2D 모션 그래픽.",
    zoom: 1.8,
    origin: "50% 50%",
    order: 31,
  },
  {
    match: "20240325_111048.jpg",
    title: "안녕하세요 프로젝트",
    year: "2024",
    field: "타이포그래피 · 입체 조형 사진",
    tools: "Camera, Adobe Illustrator",
    desc: "타이포그래피 패턴을 입체 큐브에 적용해 빛과 그림자의 구조를 담은 작업.",
    zoom: 2.2,
    origin: "55% 45%",
    order: 32,
  },
  {
    match: "Parksunyu_MoreThanMeetsTheEye.png",
    title: "보이는 것이 전부가 아니다",
    year: "2024",
    field: "그래픽 디자인 · 포스터",
    tools: "Adobe Photoshop, Adobe Illustrator",
    desc: "표면 너머에 숨겨진 이면의 시선을 시각적으로 탐구한 디지털 그래픽 포스터.",
    zoom: 2.3,
    origin: "45% 40%",
    order: 33,
  },
  {
    match: "레터폼-시그니처.png",
    title: "레터폼 시그니처",
    year: "2024",
    field: "타이포그래피 · 로고타입",
    tools: "Adobe Illustrator",
    desc: "이름 이니셜 곡선을 정교하게 다듬어 완성한 시그니처 레터폼.",
    zoom: 1.7,
    origin: "50% 50%",
    order: 34,
  },
  {
    match: "북커버 리디자인.png",
    title: "북커버 리디자인",
    year: "2025",
    field: "편집 디자인 · 북커버",
    tools: "Adobe Illustrator, Adobe Photoshop",
    desc: "작품의 분위기와 핵심 이미지를 현대적인 타이포그래피와 색감으로 재해석한 북커버 리디자인.",
    zoom: 2.2,
    origin: "48% 42%",
    order: 35,
  },
  {
    match: "이름 이니셜형태연구 포스터.png",
    title: "이름 이니셜 형태연구 포스터",
    year: "2024",
    field: "타이포그래피 · 포스터",
    tools: "Adobe Illustrator",
    desc: "이름 이니셜의 조형적 구조와 비례를 다양한 변주로 탐구한 형태연구 포스터.",
    zoom: 2.2,
    origin: "50% 45%",
    order: 36,
  },
  {
    match: "마왕의 애인으로 살아남는 법",
    title: "마왕의 애인으로 살아남는 법",
    year: "2025",
    field: "개인 일러스트레이션",
    tools: "Clip Studio Paint",
    desc: "강렬한 색채 대비와 인물의 시선 연출에 집중한 판타지 서사 일러스트.",
    featured: true,
    zoom: 2.35,
    origin: "34% 30%",
    order: 100,
  },
  {
    match: "훈민정음2-최종",
    title: "한글 수호자 정음(正音)",
    year: "2025",
    field: "개인 일러스트레이션 · 캐릭터 디자인",
    tools: "Clip Studio Paint",
    desc: "한글을 수호하는 어린 선녀 캐릭터 '정음'. 밝으면서도 신비로운 빛의 결을 담아낸 애착 일러스트.",
    zoom: 2.35,
    origin: "50% 38%",
    order: 101,
  },
  {
    match: "테네브레re2",
    title: "신과 손을 맞잡은 자들: 테네브레",
    year: "2025",
    field: "개인 일러스트레이션 · 세계관",
    tools: "Clip Studio Paint",
    desc: "신과 계약한 마법사 시리즈 중 '테네브레'. 고풍스럽고 우아한 분위기를 살리기 위해 여러 번 엎고 다시 그려 완성한 작업.",
    zoom: 2.4,
    origin: "48% 34%",
    order: 102,
  },
  {
    match: "20240806_213520",
    title: "밤하늘 풍경 영상",
    year: "2024",
    field: "사진 · 영상 기록",
    tools: "Camera, Adobe Premiere Pro",
    desc: "어두운 밤하늘 위로 천천히 흐르는 별빛의 궤적을 담은 풍경 영상 기록.",
    featured: true,
    zoom: 1.5,
    origin: "55% 42%",
    order: 200,
  },
];

const FALLBACK_CROPS = [
  { zoom: 2.3, origin: "62% 36%", ar: "338 / 340" },
  { zoom: 2.4, origin: "34% 58%", ar: "338 / 270" },
  { zoom: 2.2, origin: "54% 30%", ar: "338 / 360" },
  { zoom: 2.45, origin: "38% 44%", ar: "338 / 245" },
  { zoom: 2.35, origin: "66% 54%", ar: "338 / 310" },
];

const state = {
  works: [],
  category: "All",
  view: "work", // "work" | "detail" | "about"
  activeWorkId: null,
};

function buildChronologicalMixedWorks(list) {
  // Group by year descending, then interleave categories (Assignment, Personal, Photo) within each year
  const byYear = new Map();
  for (const work of list) {
    const y = work.sortYear || 0;
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y).push(work);
  }

  const years = Array.from(byYear.keys()).sort((a, b) => b - a);
  const result = [];
  const catOrder = ["Assignment", "Personal", "Photo"];

  for (const y of years) {
    const yearItems = byYear.get(y);
    const buckets = catOrder
      .map((cat) =>
        yearItems
          .filter((w) => w.category === cat)
          .sort((a, b) => {
            if (b.sortTime !== a.sortTime) return b.sortTime - a.sortTime;
            return a.order - b.order;
          })
      )
      .filter((b) => b.length > 0);

    let added = true;
    while (added) {
      added = false;
      for (const bucket of buckets) {
        if (bucket.length > 0) {
          result.push(bucket.shift());
          added = true;
        }
      }
    }
  }
  return result;
}

const els = {
  logoBtn: document.getElementById("logoBtn"),
  pcFilters: document.getElementById("pcFilters"),
  headerRight: document.getElementById("headerRight"),
  closeViewBtn: document.getElementById("closeViewBtn"),
  viewWork: document.getElementById("viewWork"),
  viewDetail: document.getElementById("viewDetail"),
  detailLayout: document.getElementById("detailLayout"),
  viewAbout: document.getElementById("viewAbout"),
  galleryGrid: document.getElementById("galleryGrid"),
  detailMediaWrap: document.getElementById("detailMediaWrap"),
  detailEyebrow: document.getElementById("detailEyebrow"),
  detailTitle: document.getElementById("detailTitle"),
  detailField: document.getElementById("detailField"),
  detailTools: document.getElementById("detailTools"),
  detailDesc: document.getElementById("detailDesc"),
  detailIgLink: document.getElementById("detailIgLink"),
  toast: document.getElementById("toast"),
};

function cleanFilenameTitle(filename, category, idx) {
  const base = filename.replace(/\.[^.]+$/, "");
  if (/^\d{10,}$/.test(base)) {
    if (category === "Assignment") return `HAPPY 24`;
    return `개인 일러스트 ${String(idx + 1).padStart(2, "0")}`;
  }
  if (/^2024820052 박선유 (\d+)/.test(base)) {
    const num = base.match(/(\d+)$/)?.[1] || idx + 1;
    return `과제 시리즈 ${String(num).padStart(2, "0")}`;
  }
  if (/^20\d{6}_\d+/.test(base)) {
    const y = base.slice(0, 4);
    const m = base.slice(4, 6);
    const d = base.slice(6, 8);
    return `일상·풍경 기록 ${y}.${m}.${d}`;
  }
  return base.replace(/[_-]+/g, " ").trim();
}

function normalizeFigmaTransform(t) {
  if (!Array.isArray(t) || t.length < 2) return null;
  const a = Number(t[0][0]);
  const b = Number(t[0][1]);
  const tx = Number(t[0][2]);
  const c = Number(t[1][0]);
  const d = Number(t[1][1]);
  const ty = Number(t[1][2]);

  let sx, sy, ntx, nty;

  // Standard 0-deg crop
  if (Math.abs(a) > 0.001 && Math.abs(d) > 0.001 && a > 0 && d > 0) {
    sx = a;
    sy = d;
    ntx = tx;
    nty = ty;
  } else if (Math.abs(a) > 0.001 && Math.abs(d) > 0.001 && a < 0 && d < 0) {
    // 180-deg rotated (EXIF=3 compensated in Figma -> upright in browser)
    sx = -a;
    sy = -d;
    ntx = 1 - tx;
    nty = 1 - ty;
  } else if (Math.abs(b) > 0.001 && Math.abs(c) > 0.001 && b > 0 && c < 0) {
    // 90-deg CW rotated (EXIF=6 compensated in Figma -> upright in browser)
    sx = -c;
    sy = b;
    ntx = 1 - ty;
    nty = tx;
  } else if (Math.abs(b) > 0.001 && Math.abs(c) > 0.001 && b < 0 && c > 0) {
    // 270-deg CW rotated (EXIF=8 compensated in Figma -> upright in browser)
    sx = c;
    sy = -b;
    ntx = ty;
    nty = 1 - tx;
  } else {
    return null;
  }

  // Clamp cleanly into valid UV bounds [0..1]
  sx = Math.max(0.05, Math.min(1, sx));
  sy = Math.max(0.05, Math.min(1, sy));
  ntx = Math.max(0, Math.min(1 - sx, ntx));
  nty = Math.max(0, Math.min(1 - sy, nty));
  return { sx, sy, tx: ntx, ty: nty };
}

const TRANSPARENT_OVERRIDES = {
  "학교 작업 모음/Parksunyu_Anxiety.jpg": "assets/anxiety-nobg.png",
  "학교 작업 모음/이름 디자인.png": "assets/name-design-nobg.png",
};

const THUMB_OVERRIDES = {
  "학교 작업 모음/북커버 리디자인.png": {
    src: "assets/bookcover-thumb.jpg",
    ar: "338 / 340",
    zoom: 1.0,
    origin: "50% 0%",
  },
  "개인 작업 모음/video/둥실레밍.mp4": {
    src: "assets/posters/personal-leming.png",
    ar: "338 / 240",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "개인 작업 모음/video/미쿠.mp4": {
    src: "assets/posters/personal-miku.png",
    ar: "338 / 240",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "개인 작업 모음/video/화비설휘 리메이크.mp4": {
    src: "assets/posters/personal-hwabi.png",
    ar: "338 / 260",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "개인 작업 모음/video/훈민정음.mp4": {
    src: "assets/posters/personal-hunmin.png",
    ar: "338 / 260",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "학교 작업 모음/Parksunyu_Micro_Cosmos편집본.mp4": {
    src: "assets/posters/vid-micro-cosmos.jpg",
    ar: "338 / 191",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "풍경사진이나 영상/20240806_213520.mp4": {
    src: "assets/posters/vid-20240806.jpg",
    ar: "338 / 260",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "풍경사진이나 영상/20241228_194117.mp4": {
    src: "assets/posters/vid-20241228.jpg",
    ar: "338 / 260",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "풍경사진이나 영상/20260104_085349.mp4": {
    src: "assets/posters/vid-20260104.jpg",
    ar: "338 / 260",
    zoom: 1.0,
    origin: "50% 50%",
  },
  "풍경사진이나 영상/20260523_205948.mp4": {
    src: "assets/posters/vid-20260523.jpg",
    ar: "338 / 260",
    zoom: 1.0,
    origin: "50% 50%",
  },
};

function extractSortTime(filename, yearStr) {
  const base = String(filename || "").replace(/\.[^.]+$/, "");
  const dtMatch = base.match(/^(20\d{2})(\d{2})(\d{2})(?:_(\d{2})(\d{2})(\d{2}))?/);
  if (dtMatch) {
    const y = Number(dtMatch[1]);
    const mo = Math.max(1, Math.min(12, Number(dtMatch[2]))) - 1;
    const d = Math.max(1, Math.min(31, Number(dtMatch[3])));
    const hh = Number(dtMatch[4] || 0);
    const mm = Number(dtMatch[5] || 0);
    const ss = Number(dtMatch[6] || 0);
    return Date.UTC(y, mo, d, hh, mm, ss);
  }
  if (/^\d{13}$/.test(base)) {
    return Number(base);
  }
  const yNum = Number(yearStr) || 2024;
  return Date.UTC(yNum, 6, 1);
}

function enrichWork(raw, idx, figmaCropsMap) {
  const preset = FIGMA_PC_CROPS.find((m) => raw.file.includes(m.match));
  const figmaEntry = figmaCropsMap ? figmaCropsMap[raw.src] : null;
  const fb = FALLBACK_CROPS[idx % FALLBACK_CROPS.length];

  const defaultFields = {
    Assignment: "그래픽 디자인 · 시각미디어디자인 과제",
    Personal: raw.type === "video" ? "개인 일러스트 · 영상 작업" : "개인 일러스트레이션 · 캐릭터 아트워크",
    Photo: raw.type === "video" ? "일상 · 풍경 영상" : "일상 · 풍경 사진",
  };
  const defaultTools = {
    Assignment: "Adobe Illustrator, Adobe Photoshop",
    Personal: raw.type === "video" ? "Clip Studio Paint, Adobe Premiere Pro" : "Clip Studio Paint",
    Photo: "Camera",
  };
  const defaultDescs = {
    Assignment: "시각미디어디자인 전공 수업에서 진행한 그래픽·조형 실험 작업입니다.",
    Personal: raw.type === "video" ? "개인 일러스트 작업 과정 및 모션을 담은 영상 아카이브입니다." : "상상 속 캐릭터와 장면을 차분하게 쌓아 완성한 개인 일러스트레이션 작업입니다.",
    Photo: "일상 속에서 시선이 머문 빛과 풍경의 순간을 기록한 아카이브입니다.",
  };

  let exactCrop = null;
  let ar = fb.ar;
  let order = preset?.order ?? 500 + idx;
  let title = preset?.title || cleanFilenameTitle(raw.file, raw.category, idx);

  if (figmaEntry) {
    const norm = normalizeFigmaTransform(figmaEntry.t);
    if (norm && figmaEntry.w > 0 && figmaEntry.h > 0) {
      exactCrop = { ...norm, w: figmaEntry.w, h: figmaEntry.h };
      ar = `${figmaEntry.w} / ${figmaEntry.h}`;
    }
    if (figmaEntry.title) title = figmaEntry.title;
    if (typeof figmaEntry.order === "number") {
      const catOffset = figmaEntry.category === "Assignment" ? 0 : figmaEntry.category === "Personal" ? 100 : 200;
      order = catOffset + figmaEntry.order;
    }
  } else if (preset?.crop) {
    exactCrop = preset.crop;
    ar = `${preset.crop.w} / ${preset.crop.h}`;
  }

  const overrideSrc = TRANSPARENT_OVERRIDES[raw.src] || null;
  const thumbOverride = THUMB_OVERRIDES[raw.src] || null;
  const autoThumbSrc = !thumbOverride && !overrideSrc && window.THUMBS_MAP ? window.THUMBS_MAP[raw.src] : null;
  const year = figmaEntry?.year || preset?.year || (raw.file.match(/202[0-6]/)?.[0] || "2025");

  return {
    id: `w-${idx}`,
    ...raw,
    displaySrc: overrideSrc || raw.src,
    thumbSrc: thumbOverride ? thumbOverride.src : (autoThumbSrc || overrideSrc || raw.src),
    hasCustomThumb: Boolean(thumbOverride),
    isTransparent: Boolean(overrideSrc),
    title,
    year,
    sortYear: Number(year) || 0,
    sortTime: extractSortTime(raw.file, year),
    field: figmaEntry?.field || preset?.field || defaultFields[raw.category],
    tools: figmaEntry?.tools || preset?.tools || defaultTools[raw.category],
    desc: figmaEntry?.desc || preset?.desc || defaultDescs[raw.category],
    crop: thumbOverride ? null : exactCrop,
    detailVideo: preset?.detailVideo || null,
    figmaCol: typeof figmaEntry?.col === "number" ? figmaEntry.col : null,
    figmaRow: typeof figmaEntry?.row === "number" ? figmaEntry.row : null,
    zoom: thumbOverride ? thumbOverride.zoom : (raw.type === "video" ? 1.35 : (preset?.zoom || fb.zoom)),
    origin: thumbOverride ? thumbOverride.origin : (preset?.origin || fb.origin),
    ar: thumbOverride ? thumbOverride.ar : ar,
    order,
    featured: Boolean(preset?.featured),
  };
}

function isMobile() {
  return window.innerWidth <= 768;
}

function getFilteredWorks() {
  const cat = state.category;
  return cat === "All" ? state.works : state.works.filter((w) => w.category === cat);
}

function getCategoryCounts() {
  const counts = { All: state.works.length, Assignment: 0, Personal: 0, Photo: 0 };
  for (const w of state.works) {
    if (counts[w.category] !== undefined) counts[w.category]++;
  }
  return counts;
}

const FILTER_CATS = ["All", "Assignment", "Personal", "Photo"];
let tabSwitchTimer = null;

function updateFilterIndicator(immediate = false) {
  const indicator = els.pcFilters.querySelector(".filter-indicator");
  const activeBtn = els.pcFilters.querySelector(".filter-pill.active");
  if (!indicator || !activeBtn) return;

  if (immediate) {
    indicator.style.transition = "none";
  }
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
  indicator.classList.add("is-ready");

  if (immediate) {
    void indicator.offsetWidth;
    indicator.style.transition = "";
  }
}

function formatFilterLabel(cat, count, isActive) {
  if (isMobile()) {
    return isActive ? `${cat} (${count})` : cat;
  }
  return `${cat} (${count})`;
}

function updateActiveFilterPills() {
  const counts = getCategoryCounts();
  els.pcFilters.querySelectorAll(".filter-pill").forEach((btn) => {
    const cat = btn.dataset.cat;
    const isActive = cat === state.category;
    btn.classList.toggle("active", isActive);
    btn.textContent = formatFilterLabel(cat, counts[cat], isActive);
  });
  updateFilterIndicator(false);
}

function switchCategoryTab(nextCat) {
  state.category = nextCat;
  updateActiveFilterPills();

  const grid = els.galleryGrid;
  clearTimeout(tabSwitchTimer);
  grid.classList.remove(
    "tab-out-left",
    "tab-out-right",
    "tab-out-fade",
    "tab-in-prep-left",
    "tab-in-prep-right",
    "tab-in-prep-up"
  );

  grid.classList.add("tab-out-fade");

  tabSwitchTimer = setTimeout(() => {
    window.scrollTo(0, 0);
    grid.classList.remove("tab-out-fade");
    renderGallery(true);
  }, 200);
}

function renderFilters() {
  const counts = getCategoryCounts();

  els.pcFilters.innerHTML =
    `<span class="filter-indicator" aria-hidden="true"></span>` +
    FILTER_CATS.map(
      (cat) => `
      <button class="filter-pill ${state.category === cat ? "active" : ""}" data-cat="${cat}" type="button">
        ${formatFilterLabel(cat, counts[cat], state.category === cat)}
      </button>`
    ).join("");

  els.pcFilters.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => switchCategoryTab(btn.dataset.cat));
  });

  requestAnimationFrame(() => updateFilterIndicator(true));
}

function createCardElement(work, customAspect) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "work-card";
  card.dataset.id = work.id;

  const encodedSrc = (work.thumbSrc || work.displaySrc || work.src).split("/").map(encodeURIComponent).join("/");
  const boxAr = customAspect || work.ar;

  let thumbBoxStyle = `--thumb-ar:${boxAr};`;
  let mediaClass = "thumb-media-cover";

  if (work.crop && work.type !== "video") {
    mediaClass = "thumb-media-exact";
    thumbBoxStyle += `--sx:${work.crop.sx};--sy:${work.crop.sy};--tx:${work.crop.tx};--ty:${work.crop.ty};`;
  } else {
    thumbBoxStyle += `--crop-zoom:${work.zoom};--crop-origin:${work.origin};`;
  }

  const isGif = work.file.toLowerCase().endsWith(".gif");

  // Video cards with custom thumbnails render crisp poster images; others use #t=1 video preview
  let mediaHtml;
  if (work.type === "video" && work.hasCustomThumb) {
    mediaHtml = `<img class="${mediaClass}" src="${encodedSrc}" alt="${work.title}" loading="lazy" decoding="async" />
         <span class="video-badge">VIDEO</span>`;
  } else if (work.type === "video") {
    mediaHtml = `<video class="${mediaClass}" src="${encodedSrc}#t=1" muted loop playsinline preload="metadata"></video>
         <span class="video-badge">VIDEO</span>`;
  } else if (work.detailVideo) {
    mediaHtml = `<img class="${mediaClass}" src="${encodedSrc}" alt="${work.title}" loading="lazy" decoding="async" />
         <span class="video-badge">VIDEO</span>`;
  } else if (isGif) {
    mediaHtml = `<canvas class="${mediaClass}" aria-label="${work.title}"></canvas>
         <span class="video-badge">GIF</span>`;
  } else {
    mediaHtml = `<img class="${mediaClass}" src="${encodedSrc}" alt="${work.title}" loading="lazy" decoding="async" />`;
  }

  const subText = isMobile() ? work.ig : `#${work.category}  ${work.ig}`;

  card.innerHTML = `
    <div class="thumb-box ${work.isTransparent ? "is-transparent" : ""}" style="${thumbBoxStyle}">
      ${mediaHtml}
    </div>
    <div class="card-caption">
      <div class="card-title">${work.title}</div>
      <div class="card-sub">${subText}</div>
    </div>
  `;

  if (isGif) {
    const canvas = card.querySelector("canvas");
    if (canvas) {
      const staticImg = new Image();
      staticImg.onload = () => {
        canvas.width = staticImg.naturalWidth || 600;
        canvas.height = staticImg.naturalHeight || 600;
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.drawImage(staticImg, 0, 0);
      };
      staticImg.src = encodedSrc;
    }
  }

  if (work.type === "video") {
    const vid = card.querySelector("video");
    if (vid) {
      vid.addEventListener("loadedmetadata", () => {
        if (vid.currentTime < 0.5 && vid.duration > 1) {
          vid.currentTime = 1;
        }
      });
      card.addEventListener("mouseenter", () => vid.play().catch(() => { }));
      card.addEventListener("mouseleave", () => vid.pause());
    }
  }

  card.addEventListener("click", () => openDetail(work.id));
  return card;
}

function estimateCardHeight(work) {
  const parts = String(work.ar || "338 / 320").split("/").map((v) => parseFloat(v.trim()));
  const w = parts[0] > 0 ? parts[0] : 338;
  const h = parts[1] > 0 ? parts[1] : 320;
  // Normalized height at 338px column width + caption (~72px) + row gap (20px)
  return (338 * h) / w + 92;
}

let cardRevealObserver = null;

function revealCardBatch(cards) {
  cards.sort((a, b) => Number(a.dataset.revealIdx || 0) - Number(b.dataset.revealIdx || 0));
  cards.forEach((card, idx) => {
    const delayMs = Math.min(idx, 14) * 48;
    card.style.setProperty("--reveal-delay", `${delayMs}ms`);
    card.classList.remove("card-pending");
    card.classList.add("card-entering");
    card.addEventListener(
      "animationend",
      () => {
        card.classList.remove("card-entering");
        card.style.removeProperty("--reveal-delay");
      },
      { once: true }
    );
  });
}

function setupCardReveal(cards) {
  if (cardRevealObserver) {
    cardRevealObserver.disconnect();
    cardRevealObserver = null;
  }

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof IntersectionObserver === "undefined") {
    cards.forEach((card) => card.classList.remove("card-pending"));
    return;
  }

  cardRevealObserver = new IntersectionObserver(
    (entries) => {
      const visibleCards = [];
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleCards.push(entry.target);
          cardRevealObserver.unobserve(entry.target);
        }
      });
      if (visibleCards.length > 0) {
        revealCardBatch(visibleCards);
      }
    },
    { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
  );

  cards.forEach((card) => cardRevealObserver.observe(card));
}

function renderGallery(animate = true) {
  const grid = els.galleryGrid;
  grid.innerHTML = "";

  const items = getFilteredWorks();
  const colCount = window.innerWidth <= 768 ? 2 : window.innerWidth <= 1200 ? 3 : 4;
  const colHeights = new Array(colCount).fill(0);
  const cols = Array.from({ length: colCount }, () => {
    const col = document.createElement("div");
    col.className = "masonry-col";
    grid.appendChild(col);
    return col;
  });

  const createdCards = [];

  // Always place each shuffled card into the currently shortest column for balanced heights
  items.forEach((work, idx) => {
    let bestCol = 0;
    for (let c = 1; c < colCount; c++) {
      if (colHeights[c] < colHeights[bestCol]) bestCol = c;
    }
    const card = createCardElement(work);
    if (animate) {
      card.dataset.revealIdx = String(idx);
      card.classList.add("card-pending");
      createdCards.push(card);
    }
    cols[bestCol].appendChild(card);
    colHeights[bestCol] += estimateCardHeight(work);
  });

  if (animate && createdCards.length > 0) {
    requestAnimationFrame(() => setupCardReveal(createdCards));
  }
}

function updateChrome() {
  const inWork = state.view === "work";
  const inDetail = state.view === "detail";
  const inAbout = state.view === "about";

  document.documentElement.classList.toggle("overlay-open", !inWork);

  els.viewDetail.classList.toggle("is-open", inDetail);
  els.viewDetail.setAttribute("aria-hidden", String(!inDetail));

  els.viewAbout.classList.toggle("is-open", inAbout);
  els.viewAbout.setAttribute("aria-hidden", String(!inAbout));

  els.pcFilters.classList.toggle("hidden", !inWork);
  els.closeViewBtn.classList.toggle("hidden", inWork);
  if (els.headerRight) {
    els.headerRight.classList.toggle("hidden", inWork);
  }

  if (inWork) requestAnimationFrame(() => updateFilterIndicator(true));
}

let detailCleanupTimer = null;
function stopDetailMedia(immediateClear = false) {
  clearTimeout(detailCleanupTimer);
  els.detailMediaWrap.querySelectorAll("video").forEach((v) => {
    v.pause();
    v.muted = true;
  });
  if (immediateClear) {
    els.detailMediaWrap.querySelectorAll("video").forEach((v) => {
      v.removeAttribute("src");
      v.load();
    });
    els.detailMediaWrap.innerHTML = "";
  } else {
    detailCleanupTimer = setTimeout(() => {
      if (state.view !== "detail") {
        els.detailMediaWrap.querySelectorAll("video").forEach((v) => {
          v.removeAttribute("src");
          v.load();
        });
        els.detailMediaWrap.innerHTML = "";
      }
    }, 650);
  }
}

function openWorkView() {
  stopDetailMedia(false);
  state.view = "work";
  updateChrome();
}

function openAboutView() {
  stopDetailMedia(false);
  state.view = "about";
  els.viewAbout.scrollTop = 0;
  updateChrome();
}

function populateDetailContent(work) {
  stopDetailMedia(true);
  const encodedSrc = (work.displaySrc || work.src).split("/").map(encodeURIComponent).join("/");
  const encodedThumb = work.hasCustomThumb
    ? work.thumbSrc.split("/").map(encodeURIComponent).join("/")
    : "";
  els.detailMediaWrap.classList.toggle("is-transparent", Boolean(work.isTransparent));
  if (work.detailVideo) {
    const encodedVid = work.detailVideo.split("/").map(encodeURIComponent).join("/");
    els.detailMediaWrap.innerHTML = `<video src="${encodedVid}" poster="${encodedSrc}" controls controlsList="nodownload noplaybackrate" disablePictureInPicture autoplay muted loop playsinline></video>`;
  } else if (work.type === "video") {
    const posterAttr = encodedThumb ? ` poster="${encodedThumb}"` : "";
    els.detailMediaWrap.innerHTML = `<video src="${encodedSrc}"${posterAttr} controls controlsList="nodownload noplaybackrate" disablePictureInPicture autoplay muted loop playsinline></video>`;
  } else {
    els.detailMediaWrap.innerHTML = `<img src="${encodedSrc}" alt="${work.title}" draggable="false" />`;
  }

  els.detailEyebrow.textContent = `${work.category} · ${work.year}`;
  els.detailTitle.textContent = work.title;
  els.detailField.textContent = work.field;
  els.detailTools.textContent = work.tools;
  els.detailDesc.textContent = work.desc;
  els.detailIgLink.textContent = `${work.ig} 게시물 바로가기`;
  els.detailIgLink.href = work.igUrl;
}

function openDetail(workId) {
  const work = state.works.find((w) => w.id === workId);
  if (!work) return;
  const alreadyOpen = state.view === "detail";
  state.activeWorkId = workId;
  state.view = "detail";

  if (alreadyOpen && els.detailLayout) {
    els.detailLayout.classList.add("is-switching");
    setTimeout(() => {
      populateDetailContent(work);
      els.viewDetail.scrollTop = 0;
      requestAnimationFrame(() => els.detailLayout.classList.remove("is-switching"));
    }, 220);
  } else {
    populateDetailContent(work);
    els.viewDetail.scrollTop = 0;
    updateChrome();
  }
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2200);
}

els.logoBtn.addEventListener("click", () => {
  if (state.view === "about") openWorkView();
  else openAboutView();
});

els.closeViewBtn.addEventListener("click", openWorkView);

document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
      showToast("이메일 주소가 복사되었습니다.");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});

// Protect artwork images and videos from casual right-click / drag saving
function isProtectedMediaTarget(target) {
  if (!target) return false;
  if (target.tagName === "IMG" || target.tagName === "VIDEO" || target.tagName === "CANVAS") return true;
  return Boolean(target.closest && target.closest(".thumb-box, .detail-media-wrap, .about-profile-wrap"));
}

document.addEventListener("contextmenu", (e) => {
  if (isProtectedMediaTarget(e.target)) {
    e.preventDefault();
  }
});

document.addEventListener("dragstart", (e) => {
  e.preventDefault();
});

document.addEventListener("selectstart", (e) => {
  e.preventDefault();
});

// Auto-orient mobile fullscreen videos: landscape for horizontal videos, portrait for vertical videos
function syncFullscreenVideoOrientation() {
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (!screen.orientation || typeof screen.orientation.lock !== "function") return;

  if (fsEl) {
    const vid = fsEl.tagName === "VIDEO" ? fsEl : fsEl.querySelector && fsEl.querySelector("video");
    if (vid && vid.videoWidth > 0 && vid.videoHeight > 0) {
      const targetOrient = vid.videoWidth > vid.videoHeight ? "landscape" : "portrait";
      screen.orientation.lock(targetOrient).catch(() => {});
    }
  } else if (typeof screen.orientation.unlock === "function") {
    try {
      screen.orientation.unlock();
    } catch {}
  }
}

document.addEventListener("fullscreenchange", syncFullscreenVideoOrientation);
document.addEventListener("webkitfullscreenchange", syncFullscreenVideoOrientation);

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.view !== "work") {
    openWorkView();
  }
});

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    updateActiveFilterPills();
    updateChrome();
    updateFilterIndicator(true);
    if (state.view === "work") renderGallery(false);
  }, 150);
});

async function init() {
  try {
    let rawList = window.WORKS_MANIFEST;
    let figmaCropsMap = window.FIGMA_CROPS;

    if (!rawList) {
      const [res, cropsRes] = await Promise.all([
        fetch("works-manifest.json"),
        fetch("figma-crops.json").catch(() => null),
      ]);
      rawList = await res.json();
      figmaCropsMap = cropsRes && cropsRes.ok ? await cropsRes.json() : {};
    }

    const hasFigmaMap = figmaCropsMap && Object.keys(figmaCropsMap).length > 0;
    const filteredRaw = hasFigmaMap
      ? rawList.filter((item) => Boolean(figmaCropsMap[item.src]) || item.category === "Assignment" || item.type === "video")
      : rawList;

    const enriched = filteredRaw.map((item, idx) => enrichWork(item, idx, figmaCropsMap || {}));
    state.works = buildChronologicalMixedWorks(enriched);
    renderFilters();
    renderGallery();
    updateChrome();
  } catch (err) {
    els.galleryGrid.innerHTML = `<p style="color:#5a606e;font-size:14px;">작업 목록을 불러오는 중 오류가 발생했습니다.</p>`;
  }
}

init();
