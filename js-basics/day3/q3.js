// 문제 3. 주문 폼 제출하기(JS)

// TODO: 주문 목록을 담을 orders를 빈 배열로 선언하세요 
// 새 배열로 바꿔 넣으므로 let을 씁니다
let orders = [];
// TODO: 폼 요소를 form 변수에 저장한 뒤 
// submit 이벤트를 등록하고 event.preventDefault()로 
// 새로고침을 막으세요
const submit = document.querySelector("#sumbit");
const msg = document.querySelector("#msg");

submit.addEventListener("sumbit", (event) =>{
    event.preventDefault();
})
let form 
// TODO: Object.fromEntries(new FormData(form))로 입력값을 객체 data로 만드세요
const data Object.fromEntries(new FormData(form));
// TODO: 객체 스프레드로 data에 주문번호 no(orders.length+1)를 더한 order객체를 만드세요
data Node(orders.length+1);
// TODO: 배열 스프레드로 기존 orders에 order를 더한 새 배열을 만들어 orders에 다시 넣으세요 push()를 쓰지 않습니다
orders = order;
// TODO: #order-msg에 김칸트님, 카페라떼 2잔 주문 완료! (주문번호1) 형식으로 표시하세요
// TODO: createElement로 <li>를 만들어 #1 김칸트-카페라떼 x 2 형식으로 #order-list에 추가하세요
// TODO: 콘솔에 orders.length와 typeof order.qty를 출력하세요
// TODO: form.reset()으로 입력칸을 비우세요
// TODO: 확인 시나리오: 1. 김칸트•카페라떼•2잔 주문->2. 이자바•아메리카노•1잔 주문
