// 메뉴판 DOM 다루기
const title = document.querySelector("#cafe-title");
const menuList = document.querySelector(".menu-list");
const menus = document.querySelectorAll(".menu");

console.log(title.textContent);
console.log(menus.length);

menus.forEach((menu, index) =>
  console.log(`${index + 1}. ${menu.textContent}`),
);

title.textContent = "KANT 카페 메뉴판";
menus[1].classList.add("best");
menus[3].classList.toggle("soldout");

console.log(`녹차라떼 품절 여부: ${menus[3].classList.contains("soldout")}`);

const li = document.createElement("li");
li.className = "menu";
li.textContent = "아이스티";
menuList.append(li);
menus[2].remove();

const notice = document.querySelector("#notice");
notice.innerHTML = "<b>NEW</b> 아이스티 출시!";

const finalmenu = document.querySelectorAll(".menu");
console.log(`최종 메뉴 수: ${finalmenu.length}`);
