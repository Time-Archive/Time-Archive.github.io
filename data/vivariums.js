/* 비바리움 데이터 — 비바리움 1개 = 항목 1개. 사진은 images/vivariums/<id>/ 에 넣습니다.
   id·name = 사이즈코드-순번 (예: 202045-001), size = 비바리움 아카이브의 사이즈별 분류 기준
   startedAt = 제작일, plants = data/plants.js 의 식물 id 목록 */
window.TA_VIVARIUMS = [
  {
    id: "202045-001",
    name: "202045-001",
    no: "001",
    type: "",
    size: "20 × 20 × 45 cm",
    startedAt: "2026-09-09", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["fp", "lt"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-18",
    photos: [
      { src: "images/vivariums/202045-001/2026-11-17-front.jpg", date: "2026-11-17", caption: "정면" },
      { src: "images/vivariums/202045-001/2026-11-17-side.jpg", date: "2026-11-17", caption: "측면" },
    ],
  },
  {
    id: "202045-002",
    name: "202045-002",
    sold: "2026-12-26",
    no: "002",
    type: "",
    size: "20 × 20 × 45 cm",
    startedAt: "2026-11-13", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["hm", "pl", "lt", "pos", "hnsv"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-18",
    photos: [
      { src: "images/vivariums/202045-002/2026-11-17-front.jpg", date: "2026-11-17", caption: "정면" },
      { src: "images/vivariums/202045-002/2026-11-17-side-1.jpg", date: "2026-11-17", caption: "측면 1" },
      { src: "images/vivariums/202045-002/2026-11-17-side-2.jpg", date: "2026-11-17", caption: "측면 2" },
      { src: "images/vivariums/202045-002/2026-12-26-front.jpg", date: "2026-12-26", caption: "정면" },
      { src: "images/vivariums/202045-002/2026-12-26-detail-1.jpg", date: "2026-12-26", caption: "디테일 1" },
      { src: "images/vivariums/202045-002/2026-12-26-detail-2.jpg", date: "2026-12-26", caption: "디테일 2" },
      { src: "images/vivariums/202045-002/2026-12-26-detail-3.jpg", date: "2026-12-26", caption: "디테일 3" },
    ],
  },
  {
    id: "202045-003",
    name: "202045-003",
    sold: "2026-12-27",
    no: "003",
    type: "",
    size: "20 × 20 × 45 cm",
    startedAt: "2026-11-13", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["lt", "ne", "hpv"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-18",
    photos: [
      { src: "images/vivariums/202045-003/2026-11-17-front.jpg", date: "2026-11-17", caption: "정면" },
      { src: "images/vivariums/202045-003/2026-11-17-side-1.jpg", date: "2026-11-17", caption: "측면 1" },
      { src: "images/vivariums/202045-003/2026-11-17-side-2.jpg", date: "2026-11-17", caption: "측면 2" },
    ],
  },
  {
    id: "303045-001",
    name: "303045-001",
    no: "001",
    type: "",
    size: "30 × 30 × 45 cm",
    startedAt: "2026-10-08", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["hspnl", "lt", "bwg"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-18",
    photos: [
      { src: "images/vivariums/303045-001/2026-11-17-front.jpg", date: "2026-11-17", caption: "정면" },
      { src: "images/vivariums/303045-001/2026-11-17-side.jpg", date: "2026-11-17", caption: "측면" },
    ],
  },
  {
    id: "303045-002",
    name: "303045-002",
    no: "002",
    type: "",
    size: "30 × 30 × 45 cm",
    startedAt: "2026-10-30", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["pl", "drf", "pyp", "lt", "dl", "pos", "pc", "ancn"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-18",
    photos: [
      { src: "images/vivariums/303045-002/2026-11-17-front.jpg", date: "2026-11-17", caption: "정면" },
      { src: "images/vivariums/303045-002/2026-11-17-side.jpg", date: "2026-11-17", caption: "측면" },
    ],
  },
  {
    id: "202030-001",
    name: "202030-001",
    sold: "2026-12-26",
    no: "001",
    type: "",
    size: "20 × 20 × 30 cm",
    startedAt: "2026-10-21", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    animals: ["dtfg"], // data/animals.js 의 생물 id
    plants: ["pl", "ncl", "hnsv"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-21",
    photos: [
      { src: "images/vivariums/202030-001/2026-11-21-front.jpg", date: "2026-11-21", caption: "정면" },
      { src: "images/vivariums/202030-001/2026-11-21-close.jpg", date: "2026-11-21", caption: "근접" },
      { src: "images/vivariums/202030-001/2026-12-26-front.jpg", date: "2026-12-26", caption: "정면" },
      { src: "images/vivariums/202030-001/2026-12-26-side.jpg", date: "2026-12-26", caption: "측면" },
    ],
  },
  {
    id: "202030-002",
    name: "202030-002",
    no: "002",
    type: "",
    size: "20 × 20 × 30 cm",
    startedAt: "2026-11-11", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["drf"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-21",
    photos: [
      { src: "images/vivariums/202030-002/2026-11-21-front.jpg", date: "2026-11-21", caption: "정면" },
      { src: "images/vivariums/202030-002/2026-11-21-close.jpg", date: "2026-11-21", caption: "근접" },
    ],
  },
  {
    id: "202030-003",
    name: "202030-003",
    no: "003",
    type: "",
    size: "20 × 20 × 30 cm",
    startedAt: "2026-10-09", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: [], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-21",
    photos: [
      { src: "images/vivariums/202030-003/2026-11-21-front.jpg", date: "2026-11-21", caption: "정면" },
      { src: "images/vivariums/202030-003/2026-11-21-close.jpg", date: "2026-11-21", caption: "근접" },
    ],
  },
  {
    id: "202030-004",
    name: "202030-004",
    no: "004",
    type: "",
    size: "20 × 20 × 30 cm",
    startedAt: "2026-11-21", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["eus"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-21",
    photos: [{"src": "images/vivariums/202030-004/2026-11-22-01-inside.jpg", "date": "2026-11-22", "caption": ""}, {"src": "images/vivariums/202030-004/2026-11-22-02.jpg", "date": "2026-11-22", "caption": ""}, {"src": "images/vivariums/202030-004/2026-11-22-03-inside.jpg", "date": "2026-11-22", "caption": ""}, 
      { src: "images/vivariums/202030-004/2026-11-21-front.jpg", date: "2026-11-21", caption: "정면" },
      { src: "images/vivariums/202030-004/2026-11-21-close.jpg", date: "2026-11-21", caption: "근접" },
    ],
  },
  {
    id: "202030-005",
    name: "202030-005",
    no: "005",
    sold: "2026-11-23", // 판매 완료일 (판매되면 날짜를 넣어 주세요)
    type: "",
    size: "20 × 20 × 30 cm",
    startedAt: "2026-11-20", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["str", "ad"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-21",
    photos: [{"src": "images/vivariums/202030-005/2026-11-22-01-inside.jpg", "date": "2026-11-22", "caption": ""}, {"src": "images/vivariums/202030-005/2026-11-22-02-inside.jpg", "date": "2026-11-22", "caption": ""}, 
      { src: "images/vivariums/202030-005/2026-11-21-front.jpg", date: "2026-11-21", caption: "정면" },
      { src: "images/vivariums/202030-005/2026-11-21-close.jpg", date: "2026-11-21", caption: "근접" },
    ],
  },
  {
    id: "303045-003",
    name: "303045-003",
    no: "003",
    type: "",
    size: "30 × 30 × 45 cm",
    startedAt: "2026-10-31", // 제작일
    lighting: "",
    environment: "",
    inhabitants: [],
    plants: ["drf", "lt", "dl", "vf"], // data/plants.js 의 식물 id 를 넣으면 상세 페이지끼리 연결됩니다
    tags: [],
    description: "",
    addedAt: "2026-11-21",
    photos: [
      { src: "images/vivariums/303045-003/2026-11-21-front.jpg", date: "2026-11-21", caption: "정면" },
      { src: "images/vivariums/303045-003/2026-11-21-side.jpg", date: "2026-11-21", caption: "측면" },
    ],
  },
];
