const title = document.querySelector("#title"); // id : #
const items = document.querySelectorAll(".item"); // class : .

console.log(title.textContent); //title 값의 텍스트 출력
console.log(items.length); // item 리스트의 길이 출력

// forEach = items의 각 요소를 임의의 값 item이라 정한 후 => 각각 텍스트로 출력
items.forEach((item) => console.log(item.textContent));

title.textContent = "제목 변경"; // 기존 html의 title값 덮어씌워짐
items[0].classList.add("active"); // add = items 리스트의 1번째 값에 active 붙임(이미 있어도 붙임)
items[1].classList.toggle("active"); // toggle = items 리스트의 2번째 값에 active 붙임(이미 있으면 제거)

console.log(items[1].classList.contains("active")); // contain = 해당 값 존재하는지 t/f 반환

const box = document.querySelector("#box"); // id=box 값을 box로 지정
box.textContent = "<b>굵게</b>"; // textContent = html 형식 텍스트 그대로 나옴
box.innerHTML = "<b><u>굵게</u></b>"; // innerHTML = html 형식 적용된 텍스트 나옴

const menu = document.querySelector(".menu");
const li = document.createElement("li"); // 새로운 li 라는 요소 생성 <li></li>
li.className = "item"; // li 요소에 class 속성 넣기 <li class="item"></li>
li.textContent = "블로그"; // li 요소에 텍스트 넣기 <li class="item">블로그</li>
menu.append(li); // append = menu(items 리스트) 맨 뒤에 li 추가, 맨 앞엔 prepend
items[2].remove(); // items 리스트에서 3번째값 삭제
