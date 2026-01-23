let person = {lName:'김',fName:'영',age: 20, score :4.5,}

/*
for - in 구문 형식
 for(const 변수명 in 반복가능객체){
  반복실행문
 }
*/

for(const key in person){
  console.log(key);
}

for(const key in person){
  console.log(person.key);
}
/*
위의 코드는 불가능
key는 lName같은건 있지만 person.key라고 하는 속성은 없다.
*/

for(const key in person){
  console.log(person[key]);
}