// 문제5. 커피 만들기 비동기 처리(JS)
// q5.js에 작성하고 node q5.js로 실행합니다
// 도전 과제(선택) - fetch 사용하기

/** 
예상출력(1번 코드를 주석 처리한 후 2번 코드를 실행하여 결과 확인)

커피 주문 시작
아메리카노 완성
카페라떼 완성
주문 실패: 메뉴를 선택해 주세요 
*/

/** 
1. 비동기 실행 순서 확인하기 
다음 코드를 작성하고 실행하여 출력 순서를 확인하세요. 
*/
console.log("주문 접수");

setTimeout(() => {
  console.log("커피 완성");
}, 1000);

console.log("다음 손님 받기");

/** 
2-1 async / await 사용하기 
1번 코드를 실행해 확인한 뒤 주석 처리하고, 다음 makeCoffee() 함수는 제공된 코드를 그대로 상요하세요. 
*/
// 커피를 만드는 비동기 함수
function makeCoffee(menu, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu === "") {
        //주문실패
        reject(new Error("메뉴를 선택해 주세요"));
      } else {
        //주문 성공
        resolve(`${menu} 완성`);
      }
    }, ms);
  });
}

/** 
2-2 async / await 사용하기 
2. "커피 주문 시작"을 출력하세요 
3. await를 사용해 아메리카노를 주문하고 결과를 출력하세요
*/
makeCoffee("아메리카노", 1000);

/** 
2-3 async / await 사용하기 
4. 아메리카노가 완성되면 await를 사용해 카페라떼를 주문하고 결과를 출력하세요 
*/
makeCoffee("카페라떼", 1500);

/** 
2-4 async / await 사용하기 
5. 마지막으로 await를 사용해 메뉴를 선택하지 않은 주문을 실행하세요
*/
makeCoffee("", 500);

/** 
2-5 async / await 사용하기 
6. 주문을 처리하는 코드를 try안에 작성하고 catch에서 "주문 실패:"와 error.message를 출력하세요
7. main()함수를 호출하세요 
*/

/** 
🔥 도전과제: fetch 사용하기
async/await와 fetch()를 사용해 다음 URL에서 데이터를 가져오세요 

const url = "https://jsonplaceholder.typicode.com/todos/1";
*/
