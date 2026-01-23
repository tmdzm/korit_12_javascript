let data = {
  "employees" : [
    {"fName" : "영", "lName" : "김"},
    {"fName" : "일", "lName" : "김"},
    {"fName" : "이", "lName" : "김"}
  ]
}

console.log(data.employees[0].lName + data.employees[2].fName)
console.log(data);

let stringValue = JSON.stringify(data);//객체를 스트링으로 바꾼다.
console.log(stringValue);

let text = '{"employees" : [{"fName" : "영", "lName" : "김"},{"fName" : "일", "lName" : "김"{"fName" : "이", "lName" : "김"}]}';

let jsObj = JSON.parse(text);
console.log(jsObj);

/*
js오브젝트 <-> JSON으로 왔다갔다 하는 부분은 매우매우 자주 일어난다.
JSON.parse(JSONString); 과
*/