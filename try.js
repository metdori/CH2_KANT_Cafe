// 예외처리
// try catch finally

function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스트를 JSON -> JS 객체로 변환
  } catch (error) {
    console.log("읽기 실패", error.name);
    return null;
  } finally {
    console.log("JSON 파싱 작업 종료");
  }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{ name : "홍길동"}'));

console.clear();

// Error Raise : 에러 생성
// 출금 (잔액, 출금요청금액)
function withdraw(balance, amount) {
  // 잔액보다 출금요청금액이 부족한 경우
  if (amount > balance)
    throw new Error(`잔액이 부족합니다. (잔액: ${balance}원)`);
} // Error = 에러나온 값

try {
  withdraw(10000, 20000);
} catch (error) {
  console.log("실패", error.message);
}

console.clear();

// 스프레드
const nums = [1, 2, 3];

const total = [...nums, 4, 5]; // (5) [1, 2, 3, 4, 5] , (5) = 크롬 콘솔이 표시하는 배열의 길이

console.log(total);

// 객체 스프레드
const settings = { theme: "dark", fontSize: 16 };
const globalSettings = { ...settings, fontFamily: "nanum gothic" };

console.log(globalSettings);

// ? / ??
const user = { name: "김칸트", age: 23, level: 10 };
console.log(user.profile?.image); // ?. = 에러 대신 undefined
// console.log(user.getLevel()); // 에러 생김
console.log(user.getLevel?.()); // 에러 안 생김

// ?? 널 병합연산자
// A ?? B; // A 가 Null 이면 B, A 가 Null 이 아니면 A

console.log(user.level ?? 50); // 있으니까 기존 level 값 10 출력
console.log(user.nickname ?? "익명사용자"); // Null 이니까 익명사용자 출력
