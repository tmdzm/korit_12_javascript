let sum00 = add(10,5);
console.log(sum00);


function add(a,b){
  let sum = a+b;
  return sum;
}

function calcSum(array){
  let aSum = 0;
  for(let i=0;i<array.length;i++){
    aSum += array[i];
  }
  console.log(aSum);
}
function calcAvg(array){
  let aSum = 0;
  for(let i=0;i<array.length;i++){
    aSum += array[i];
  }
  aSum /= array.length;
  console.log(aSum);
}

let sumNum = add(1,2);
console.log(sumNum);

scores = [1,2,3,4,5,6,7,8,9,10];
/*

*/
calcSum(scores);
calcAvg(scores);

//함수 하나당 기능은 하나