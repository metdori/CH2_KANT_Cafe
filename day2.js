// 호이스팅(Hoisting) = 코드 실행 전, 변수 선언부분을 먼저 처리하는 동작, 선언만 먼저하고 할당은 남음
// var: 호이스팅 undefined, var a 선언만 위로 올라가므로 a 에는 기본값 undefined 출력
console.log(a);
var a = "전역변수";

// 2. let / const : 호이스팅되고 초기화 안됨
// console.log(bb); // ReferenceError
// let bb = 20;

// 3. function : 함수 전체가 호이스팅 된다. 정상 실행
getData();
function getData() {
    console.log("Data...");
}

// 4. Arrow Function : Hoisting 불가
// login();
// const login = () => {
//     console.log("로그인 성공");
// };

// 함수 Function

// function 함수명(파라메터명, ....) {
// return 변환값;
// }

function getWeatherData() {
    const b = "오늘 날씨";
    console.log(b);
    if (true) {
        const c = "if문 내에서 선언된 변수";
        // console.log(b); // function내 어디서든 가능, 밖에서만 인식 X
        console.log(c);
    }
}

getWeatherData();
// console.log(b); funtion 내에 파라메터이므로 함수 밖에선 인식 X



console.clear();
// 함수 파라메터
function add(a, b) {
    let sum = a + b;
    return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

console.clear();
// 함수 표현식
const sub = function (a, b) {
    return a - b;
};

console.log("뺄셈 연산 : 함수표현식", sub(10, 5));

console.clear();
// 화살표 함수 (Arrow Function)
const mul = (a, b) => a * b;
console.log("화살표 함수: ", mul(5, 5));

// 기본값
function login(userId = "방문자") {
    console.log(userId, "로그인 성공했습니다.");
}
login("zack");
login(); // 파라메터값 없으면 기본값(방문자)으로 적용

function divide(a, b) {
    if (b === 0) return null;
    return a / b;
}

// 널 병합 연산자 ?? 왼쪽 값이 null 이면 오른쪽 값 출력
console.log(divide(10, 0) ?? "0으로 나눌 수 없습니다.");

console.clear();

// 콜백 함수 (Callback Function) 함수를 파라메터로 전달
function repeat(time, action) {
    for (let i = 0; i < time; i++) {
        action(i);
    }
}

// repeat(5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`));

function actionFunc(n) {
    console.log(`${n}번째 실행`);
}

repeat(10, actionFunc);
actionFunc(10);

console.clear();

// =======================
const fruits = ["사과", "바나나"];
console.log(fruits);

fruits.push("포도"); // Array 맨뒤에 추가
console.log(fruits);
fruits.unshift("딸기"); // Array 맨앞에 추가
console.log(fruits); // 딸기 사과 바나나 포도
console.log(fruits.length, fruits[2], fruits.at(-1)); // [] 불가능
// indexOf("검색할값") 없는 경우 -1 이 리턴
console.log(fruits.indexOf("사과")); // 2번째 자리라서 1 리턴
console.log(fruits.indexOf("망고")); // 없는 값이라서 -1 리턴
console.log(fruits.includes("포도")); // 포함여부 t/f 확인이라서 true 리턴
// slice(from, to) : 특정 영역을 잘라서 새로운 배열(from, to-1)로 반환
const copyArray = fruits.slice(1, 3); // 사과부터 바나나까지 새로운 배열로 리턴
console.log(copyArray);

console.clear();

// 객체
const user = {
    name: "김민재",
    age: "30",
    skills: ["HTML", "Javascript", "DB"]
};

// 객체(object) => JSON 문자열 변경 : stringity (직렬화 Serialize)
const jsonStr = JSON.stringify(user);
console.log(jsonStr);

// JSON 문자열 => 객체(object) 변경 : parse (역직렬화 Deserialize)
const back0bj = JSON.parse(jsonStr);
console.log(back0bj.name, back0bj.age, back0bj.skills[1]);


console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
user.email = "mykmj@aaa.com"; // 추가
user.age = 28;                // 수정
delete user.email;            // 삭제

user.skills.push("TS");       // 객체의 배열속성에 추가

console.log(user.skills);

const products = [
    { name: "키보드", price: 3000, stock: 3 },
    { name: "마우스", price: 5000, stock: 0 },
    { name: "모니터", price: 12000, stock: 10 },
];

let total = 0;
const soldOut = [];

for (const p of products) {
    total += p.price * p.stock;
    if (p.stock === 0) soldOut.push(p.name);
}

console.log(`재고 금액 합계: ${total.toLocaleString()}원`); // toLocalString 현재 환경의 형식에 맞춰 문자열 변환하는 메서드
console.log(`품절 상품: ${soldOut}`);