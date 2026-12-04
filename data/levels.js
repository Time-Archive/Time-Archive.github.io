/* 난이도 (KAI 기준, 2026-12-04)
   - beginner: 입문 추천 — groups 의 순서대로 입문자 추천 페이지(beginner.html)에 묶여 나옵니다.
   - adv: 고급 — 벌브가 없고 잎이 얇아 수분 저장이 어려운 착생 난초
   - 나머지 식물(코덱스 제외)은 중급 이상.
   사진이 없는 식물은 입문자 추천 페이지에 나오지 않습니다 (사진을 올리면 자동으로 나옴).
   식물을 새로 올리면 속(genus)이나 id 를 아래 목록에 넣으면 됩니다. */
window.TA_LEVELS = {
  groups: [
    {
      key: "dry-ok", title: "덜 습해도 버티는 정글플랜츠",
      place: "비바리움 중단 · 일반적인 습도",
      note: "습도가 조금 내려가도 잘 버팁니다. 처음 비바리움을 꾸밀 때 메인으로 쓰기 좋아요.",
      genera: ["Labisia", "Ardisia", "Emblemantha", "Strobilanthes", "Ficus", "Piper", "Pterisanthes"],
    },
    {
      key: "wet-ok", title: "과습해도 괜찮은 물가 식물",
      place: "비바리움 하단 · 물가 · 습도 높게",
      note: "습도는 높아야 하지만, 뿌리가 계속 젖어 있어도 잘 자랍니다. 물가 연출에 좋아요.",
      genera: ["Bucephalandra", "Homalomena", "Ceratostylis"],
      ids: ["anb"], // 아누비아스 나나
    },
    {
      key: "bromeliad", title: "브로멜리아드",
      place: "어디든",
      note: "브로멜리아드는 대부분 입문용으로 추천합니다.",
      categories: ["bromeliad"],
      except: ["Billbergia", "Dyckia"],
    },
    {
      key: "bulb-orchid", title: "벌브가 있는 난초",
      place: "어디든 괜찮아요",
      note: "수분을 저장하는 벌브가 있어서 물주기를 한두 번 놓쳐도 잘 버팁니다.",
      genera: ["Bulbophyllum", "Dendrobium", "Epidendrum"],
    },
    {
      key: "dry-orchid", title: "건조한 곳에 붙이는 착생 난초",
      place: "비바리움 상단 · 통풍이 잘되고 물이 바로 마르는 곳",
      note: "뿌리가 빨리 마르는 자리를 좋아합니다. 유목 위쪽에 붙여 주세요.",
      genera: ["Aerangis", "Phalaenopsis", "Vanda", "Schoenorchis"], // Schoenorchis fragrans = 소양시란
    },
    {
      key: "fern", title: "자생 고사리 · 석송",
      place: "비바리움 중·하단",
      note: "우리나라 자생 고사리 중 튼튼한 종류입니다. 잎이 얇고 작고 하늘하늘한 고사리는 조금 어려울 수 있어요.",
      ids: ["asc", "at", "dl", "drf", "pc", "ld", "hs", "lt", "ne", "pos", "pyp", "pl"], // pj 피로시아 sp. '재팬'은 어려운 석위라 제외,
    },
  ],
  extra: "셀라기넬라 중에서는 운시나타(Selaginella uncinata)가 가장 쉽습니다.",
  adv: {
    genera: ["Lepanthes", "Pleurothallis", "Stelis", "Dracula", "Masdevallia", "Dryadella", "Scaphosepalum"],
    note: "벌브가 없고 잎이 얇아 수분을 저장하기 어려운 착생 난초입니다. 건조해도 안 되고 너무 습해도 안 되며, 통풍과 일교차가 필요합니다.",
  },
  mid: { note: "셀라기넬라를 포함한 나머지 대부분의 식물은 중급 이상입니다." },
  skip: ["caudex"], // 난이도를 표시하지 않는 대분류
};
