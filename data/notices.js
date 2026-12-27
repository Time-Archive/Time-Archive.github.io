/* 공지사항 · 행사 일정 (notice.html 달력)
   - 식물 입고·업데이트는 식물 데이터의 사진 날짜로 자동 계산되므로 여기에 적지 않습니다.
     (그 식물의 첫 사진 날짜 = 신규 입고, 그 뒤 날짜 = 사진 업데이트)
   - 여기에는 행사·휴무·알림처럼 사람이 직접 적는 일정만 넣습니다.
   형식: { start: "YYYY-MM-DD", end: "YYYY-MM-DD"(여러 날일 때), type: "event" | "notice" | "closed",
          title: "제목", place: "장소", link: "주소(선택)", note: "한 줄 설명(선택)" } */
window.TA_NOTICES = [
  { start: "2026-12-05", end: "2026-12-06", type: "event", title: "파충류동반자 in 부산", place: "부산 벡스코" },
  { start: "2026-12-08", type: "notice", title: "스마트스토어 할인 쿠폰", note: "스토어 알림받기 10% · 첫 구매 10% 할인 쿠폰 (각각 최대 2,000원)", link: "https://smartstore.naver.com/plantimalxkai" },
  { start: "2026-12-12", end: "2026-12-13", type: "event", title: "공룡 파충류 박람회", place: "인천 송도 컨벤시아", link: "https://www.instagram.com/p/Dgq-ZqYn7x6/" },
  { start: "2026-12-19", type: "event", title: "풀판다 in 역삼", place: "역삼 타우너스 에스프레소 바" },
  { start: "2026-12-25", end: "2026-12-26", type: "event", title: "나없쇼 9회", place: "수원 나만없어 도마뱀" },
  { start: "2027-01-09", end: "2027-01-10", type: "event", title: "공룡 파충류 박람회", place: "수원컨벤션센터" },
  { start: "2027-01-30", end: "2027-01-31", type: "event", title: "라스트페어", place: "서울 모나코" },
  { start: "2027-02-13", end: "2027-02-14", type: "event", title: "렙타일 써밋", place: "스페이스쉐어 삼성역" },
  { start: "2027-02-27", end: "2027-02-28", type: "event", title: "파충류동반자 in 대전", place: "대전컨벤션센터 (DCC)" },
];
/* 사업자 정보 · 연락처 (푸터, Contact 페이지 공통) */
window.TA_BIZ = {
  name: "플랜티멀X카이", nameEn: "PLANTIMAL X KAI", ceo: "탁지훈",
  tel: "0507-1491-5457", email: "wwwpp10011@gmail.com",
  bizNo: "425-33-01434", mailOrderNo: "2024-인천연수구-3896",
  address: "인천광역시 연수구 송도동 2-5 위드프리상뜨 상가 1층 117호",
  hours: "화~금 18:00 – 22:00 (네이버 톡톡)",   // 상담 시간
  open: [["평일 (화~금)", "18:00 – 22:00"], ["주말 (토·일)", "13:00 – 20:00"], ["휴무", "월요일"]],   // 매장 운영 시간
  visitNote: "예약 없이 방문하실 수 있습니다. 주말에는 행사로 자리를 비우는 날이 있으니, 오시기 전에 네이버 톡톡으로 한 번 확인해 주세요.",
  parking: "건물 지하주차장 이용, 주차 무료",
  directions: "지상 주차장에서 바로 보이는 호실로, 건물 입구 바로 옆입니다. 지하주차장에서 엘리베이터로 올라오시면 오른쪽으로 쭉 돌아 나오세요.",
  links: {
    smartstore: "https://smartstore.naver.com/plantimalxkai",
    instagram: "https://www.instagram.com/plantimal_kai/",
    blog: "https://blog.naver.com/thekaiexotics",
    place: "https://naver.me/FTXbGxIo",
    talk: "https://talk.naver.com/profile/w5wvem",
    kakao: "https://open.kakao.com/o/ggHMIxUg",
  },
};
