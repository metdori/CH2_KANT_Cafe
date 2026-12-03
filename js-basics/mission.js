const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

const age = Number(ageText);

console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;

if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

let d = "";

switch (day) {
  case "토":
  case "일":
    baseFee += 5000;
    d = "주말";
    break;
  default:
    d = "평일";
    break;
}

switch (isMember) {
  case true:
    m = "회원";
    break;
  default:
    m = "비회원";
    break;
}

const mem = isMember === true ? (baseFee = baseFee * 0.9) : baseFee;
const fee0 = isMember && hasCoupon === true ? (baseFee -= 5000) : baseFee;

console.log(`${course} ${d}반 - ${m} -> 월 수강료 ${baseFee}원`);
// console.log(`${course} ${d}반 - ${isMember ? "회원" : "비회원"} -> 월 수강료 ${baseFee}원`);

let fee = 0;

for (let month = 0; month < 6; month++) {
  fee += baseFee;
  console.log(`${month + 1}개월: ${fee}원`);
}

let total = 0;
let months = 0;

while (total < 300000) {
  total += baseFee;
  months++;
}

console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
];