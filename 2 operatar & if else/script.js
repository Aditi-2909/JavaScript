//let a=7;
//let b=5;


//a *= 5;
//console.log(a);


//conditonal statement
//if satement

 //let age=26;
// if(age > 18 ){
  //  console.log(" vote");
    
// }


 // if-else satement

// let age=45;
 //if(age>18){
  //console.log("voter");
  
// }else{
 // console.log("no vote");

// }

// calculate fine

// let  helmet = false;
// let lic= true;
// let  ins= false;

// let fine = 0;
// if(helmet == false){
//   fine+=500;
// }
// if(lic == false){
//   fine+=500;
// }
// if(ins == false){
//   fine+= 500;
// }
// console.log(fine);


// let line = ""
// for(let i = 5; i >= 1; i-- ){
// for(let j = 1;  j<= i; j++){
//   line += "*"
// }
// console.log(line);
// line ="";
// }
let line =""
let n= 5;
let temp =1;
for(let i = 1; i <= n; i++){
// calculate gap
for(let j= 1; j <= (n-i);j++){
  line += " ";
}
//calculate star
for(let k = 1; k<= temp;k++){
  line+="*";
}
console.log(line);
line ="";
temp +=2;
}
