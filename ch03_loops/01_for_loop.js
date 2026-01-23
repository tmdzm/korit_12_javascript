let brands =["a","g","m","h","c"];
console.log(brands);

for(let i=0;i<brands.length;i++){
  console.log(brands[i]);
}

let productList = [
  {
    name : '솔의 눈',
    price : 700,
  },
  {
    name : '레쓰비',
    price : 700,
  },
  {
    name : '파워에이드',
    price : 1200,
  },
  {
    name : '미닛메이드',
    price : 1000,
  },
  {
    name : '코카콜라',
    price : 800,
  },
  {
    name : '삼다수',
    price : 500,
  }
];

for(let i=0;i<productList.length;i++){
  console.log(productList[i].name);
}


let inputCoin = 800;
let outputList = [];//.push
for(let i = 0; i<productList.length;i++){
  if(productList[i].price <= inputCoin){
    outputList.push(productList[i].name);
  }
}

console.log(outputList);