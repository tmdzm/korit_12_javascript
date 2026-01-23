let sum00 = sum(10,5);// 오류 , 함수를 변수에 저장하니까 순서를 지키게됨
console.log(sum00);

//함수 표현식
let sum = function(a,b){
    return a+b;
}
//함수 호출
let sum1 = sum(1,2);
console.log(sum1);