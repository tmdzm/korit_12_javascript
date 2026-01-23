let brands = ["애플","g글","m타","h","c"];

for(const brand in brands){
  console.log(brand);
  //console.log(brands[brand]);
}

for(const brand of brands){//of는 밸류만 나온다. 키가 안나온다.
  console.log(brand)
}

/*
  for-of문은 Array , Map, String 등 iterable에서 사용가능한 반복문
  for-in은 키를 뽑아내기 때문에 Js객체에서 사용되는 편이다.
  일반배열에서 돌리면 index 넘버 추출
  하지만 for of문은 밸류만 나온다.
*/

let Language = 'Javascript';

for(const l in Language){
  console.log(l)
}

for(const l of Language){
  console.log(l)
}