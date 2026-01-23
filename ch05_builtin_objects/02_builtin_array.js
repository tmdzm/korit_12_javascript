// toString
// join
let names = ['김일','김이','호올리'];
console.log(names.join(' / '));

//pop
let scores = [100,90,80];
let lastScore = scores.pop();
console.log(scores);     
console.log(lastScore); //80

//4.push()
scores.push(70);
console.log(scores);

//5.shift()
let firstScore = scores.shift();
console.log(scores);
console.log(firstScore);

//6.unshift
let newIndex = scores.unshift(4.5);//새로운 lenght값을 리턴
console.log(scores);
console.log(newIndex);

//7.배열 요소 변경
scores[2] = 'A+';
console.log(scores);

//8.splice()
scores.splice(1,0,'B+','100점',4.0);
console.log(scores);

//9.concat()
let vege = ["토마토","수박","샐러리"];
let meat = ["닭고기","소고기","양고기"];
let fruits = ["사과","딸기","망고"];
let newFoods = vege.concat(meat,fruits);

//12.filter - 딴건 넘김
let words = ['spray','limit','elite','extraordinary']
let result = words.filter(function(word){//함수명이 빠져있다. 내부에서만 쓰고 빠질거기 때문에...
//근데 함수의 가장 큰 장점은 재사용성 아닌가? 뭣하러 
  return word.length > 6;//이건 boolean 값? 아니다.
})

console.log(result); // 글자수가 6자보다 많은것들이 출력된다.


let person = [
{
  name: '승',
  point : 0,
  city : '부산',
},
{
  name: '민',
  point : 12,
  city : '진주',
},
{
  name: '찬',
  point : 81,
  city : '전',
}
];

let personResult = person.filter(function(per){//person이어도 상관없다.
  return per.point > 80;
})
console.log(personResult);//80점 이상만 출력



//13.map()

let userList = [
  {
    fName: "영",
    lName: "김",
    email: 'a@com',
  },
  {
    fName: "일",
    lName: "가",
    email: 'b@com',
  },
  {
    fName: "원",
    lName: "춘",
    email: 'd@com',
  },
  {
    fName: "둘",
    lName: "이",
    email: 'az@com',
  },
  {
    fName: "셋",
    lName: "삼",
    email: '뭐@com',
  }
];
//필터와 맵이 새로운 배열을 만들어낸다. userlist는 별개로 남아있다.
let modifiedUserList = userList.map(function(user){
  return {
    fullName: user.lName + user.fName,
    lName : user.lName,
    fName : user.fName,
    email : user.email,
  };
})

console.log(modifiedUserList);