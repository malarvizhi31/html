function changetext(){
    document.getElementById("heading").innerHTML="text changed sucesssfully";
}
function changecolor(){
document.getElementById("heading").style.color="red";
}
function showalert(){
    alert("welcome to js");
}
function hidetext(){
    document.getElementById("para").style.display="none";
}
function showtext(){
    document.getElementById("para").style.display="block";
}
function displayname(){
    let name=document.getElementById("username").value;
    document.getElementById("result").innerHTML="hello"+name;

}   
 function addno(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    let total=a+b;
    document.getElementById("answer").innerHTML=total;
    
}
console.log("for loop");

for(let i=0;i<5;i++){
    console.log(i)
}
console.log("array loop");
const l=["a","b","c","d"];
for( let i=0;i<l.length;i++){
    console.log (l[i]);
}

 let no=10;
 console.log("while loop");
while(no>=5){
    console.log(no);
    no=no-1;
}
console.log("do while");
let i=0;
do{
    console.log(i);
    i++;
}
while(i<=5);

console.log("for in loop");
const stu={
    name:"malar",
    grade:"1"
};
for(let key in stu){
    console.log(key);
}
console.log("for of loop");
const s=["a","b"];
for(let val of s){
    console.log(val);
} 

let name="malar";
let city="mayiladuthurai";

let a="hello";
let b='hello';
let c=`a`;

// console.log(a[0]);

console.log(a);

let n1="2";
let n2=2;

console.log(n1+n2);
console.log(typeof(n1));
console.log(typeof(n2));

console.log("my name is:${name}");


console.log(a[0]);

let arr=["apple","mango","banana"];
console.log(arr[0]);
console.log("update");
arr[1]="orange";
console.log(arr);

console.log("loop");
for(let i=0;i<arr.length;i++)
{
    console.log(arr[i]);
}

for(let arrs of arr){
    console.log(arrs);
}

let m=new Set([1,2,3,4,1]);
console.log(m);

m.clear();
console.log(m);

let ma=new Set([1,2,3,4,1]);
for(let ms of ma){
    console.log([...ma].join(" "));
}

let ss= new Map();
ss.set("apple",90);
ss.set("bb",80);
console.log(ss);

for(sa of ss){
    console.log(sa);
}

function* call(){
    yield 1;
    yield 2;
    
}
let x=call();
console.log(x.next());
console.log(x.next());
console.log(x.next());

console.log("math operations");

console.log(Math.floor(30.5));
console.log(Math.min(2,20));
console.log(Math.max(23,0));
console.log(Math.random());

console.log("Date object");
let d=new Date();
console.log(d);

console.log(d.getDate());
console.log(d.getHours());
console.log(d.getSeconds());
console.log(d.getMinutes());

let dd=new Date();
dd.setDate(11);
dd.setMonth(10);
dd.setFullYear(2011);
console.log(dd);

console.log(" find your age");
let by=2003;
let cy=new Date().getFullYear();
let age=cy-by;
console.log(age);

console.log(" error handling");
let aa="21";
try{
if(aa<18){
    throw new Error("not elgiable");
}
   console.log("eligiable");
}
catch(error){
    console.log(error.message);
}
let myPromise = new Promise((resolve, reject) => {

    let age = 15;

    if(age >= 18) {
        resolve("Eligible");
    }
    else {
        reject("Not eligible");
    }

});

myPromise
.then((result) => {
    console.log("Success:", result);
})
.catch((error) => {
    console.log("Error:", error);
})
.finally(() => {
    console.log("Process completed");
});


function orderFood() {

    return new Promise((resolve, reject) => {

        resolve("Food is ready");

    });

}

async function getFood() {

    let result = await orderFood();

    console.log(result);

}

getFood();