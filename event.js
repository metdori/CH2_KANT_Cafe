// DOM Element 연결
const like = document.querySelector("#like");
const count = document.querySelector("#count");

// 좋아요 누적 변수를 likes 로 설정
let likes = 0;

// 버튼 클릭 이벤트 선언 (event = click 했다는 정보를 담은 파라미터명 설정)
like.addEventListener("click", (event) => {
  likes += 1; // likes++; 이렇게도 가능
  // 출력
  count.textContent = likes; // count 요소의 텍스트를 likes 로 지정
  console.log(event.type, event.target.id); // event 파라미터의 type, id 추출 (click, like)
});

// 텍스트 변경 이벤트 선언
const memo = document.querySelector("#memo");
const len = document.querySelector("#len");

// 입력한 이벤트에 대한 정보를 e 파라미터로 지정, len 요소값을 input된 글자수/50 으로 지정
memo.addEventListener("input", (e) => {
  len.textContent = `${e.target.value.length}/50`;
});

// 새로고침 막기
const signup = document.querySelector("#signup");
const msg = document.querySelector("#msg");

// 스코프 때문에 event 겹쳐도 됨. 원래 submit 하면 페이지 새로고침 됨
signup.addEventListener("submit", (event) => {
  event.preventDefault(); // preventDefault = 기본동작 막기 (새로고침 막기)

  // new FormData(signup) = 폼 입력값을 name 기준으로 모은 상자를 새로 만듦 [nickname, 입력값]
  // Object.fromEntries = [키, 값] 쌍을 일반 객체로 변환 → { nickname: 입력값 }
  const data = Object.fromEntries(new FormData(signup));
  msg.textContent = `${data.nickname}님 환영합니다!`;

  // 폼 태그 초기화
  signup.reset();
});
