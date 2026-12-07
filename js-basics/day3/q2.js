// 문제2. 수량 버튼과 글자 수 세기 (JS)

//TODO: 수량버튼(click)이벤트 1.
// 가격 PRICE = 4500과 수량 qty=0을 선언하세요
// 수량은 바뀌므로 let을 씁니다
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");

let price = 4500;
let qty = 0;

plus.addEventListener("click", (event) => {
  plus += 1;
  count.textContent = plus;
  console.log(event.type, event.target.id);
});

minus.addEventListener("click", (event) => {
  minus -= 1;
  count.textContent = minus;
  console.log(event.type, event.target.id);
});

//TODO: 수량버튼(click)이벤트 2.
// 화면의 수량(#qty)과 합게(#total)를 바꾸는 render() 함수를 만드세요
// 합계는 toLocaleString("ko-KR")로 쉼표를 넣어 9,000원 처럼 표시합니다
render(qty + total);
//TODO: 수량버튼(click)이벤트 3.
// +버튼을 누르면 수량을 1 늘리고 render()를 호출한 뒤
// 콘솔에 event.target.id와 수량을 출력하세요
//TODO: 수량버튼(click)이벤트 4.
// -버튼도 같은 방식으로 만드세요
// 단 수량이 0이면 아무것도 하지 않고 return합니다.
// 이때는 콘솔에도 출력하지 않습니다.
//TODO: 요청사항 글자 수(input 이벤트) 1.
// 요청사항을 입력할 때마다 #req-len에 현재 글자 수/30을 표시하세요
const memo = document.querySelector("#memo");
const len = document.querySelector("#len");
memo.addEventListener("input", (e) => {
  len.textContent = `${e.target.value.length}/30`;
});
//TODO: 요청사항 글자 수(input 이벤트) 2.
// 글자 수가 25이상이면 #req-len에 warm클래스를 붙이고,
// 25미만이면 떼세요
//TODO: 위 TODO힌트: classList.toggle("warm", 조건)은
// 조건이 true면 클래스를 붙이고 false면 뗍니다
//TODO: 확인 시나리오 +를 3번 누른뒤 -를 1번 누르세요.
// 이어서 -를 3번 더 누르세요
