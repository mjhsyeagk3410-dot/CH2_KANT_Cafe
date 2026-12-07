// 문제1 메뉴판 DOM 다루기 (JS)

// TODO: querySelector로 제목(#cafe-title)을,
// querySelectorALL로 메뉴(.menu) 전체를 가져오세요.
// const menus = document.querySelectorAll(".menu");
// console.log(menus);
// console.log(menus.length);
// TODO: 제목의 textContent와 메뉴 개수(length)를
// 콘솔에 출력하세요
const title = document.querySelector("#menu-title");
const menus = document.querySelectorAll(".menu");
console.log("제목:", titleEl.textContent.trim());
console.log("메뉴 개수:", menus.length);
console.log(`${titleCafe.textContent.trim()} - 총 ${menus.length}개`);
// TODO: forEach로 메뉴를
// 1. 아메리카노 형식으로 출력하세요.
// 힌트: forEach((menu, index)=>...)처럼
// 두 번째 매개변수로 순서(0부터 시작)를
// 받을 수 있습니다.
menus.forEach((menu, index) => {
  const manuName = menu.textContent.trim();
  console.log(`${index + 1}, ${menuName}`);
});
// TODO: 제목을 "KANT 카페 메뉴판"으로 바꾸세요
console.log(titleCafe.textContent);
console.log(DataTransferItemList.length);
items.forEach((item) => console.log(item.textContent));
titleCafe.textContent = "KANT 카페 메뉴판";
menus[0].classList.add("active");
menus[1].classList.toggle("active");
console.log(menus[1].classList.contains("active"));
// TODO: 카페라떼(두번째 메뉴)에 classicList.add()로
// best클래스를 추가하세요
menus[0].classList.add("active");
// TODO: 녹차라떼(네번째 메뉴)에
// classicList.toggle()로 soldout클래스를 붙이고
// classList.contains()로 결과를 출력하세요.
// TODO: createElement로 class="menu"인
// <li>아이스티</li>를 만들어 목록 맨 뒤에 추가하세요
const menu = document.querySelector(".menu");
const li = document.createElement("li");
li.className = "menu";
li.textContent = "아이스티";
// TODO: 바닐라라떼(세 번째 메뉴)를 remove()로
// 삭제하세요
menus[2].remove();
// TODO: #notice에 innerHTML로
// "<b>NEW</b> 아이스티 출시!"를 넣으세요
// TODO: .menu를 다시 선택해 최종 메뉴 수를
// 출력하세요
