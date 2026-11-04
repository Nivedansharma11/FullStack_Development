// Function Declaration 
function greet(studentname) {
    console.log(`Hello,${studentname} Welcome to class!`);
}

//invocation / run

greet("Ajay");
greet("Nivedan");

function pp(n,p) {
    const ans=p*100;
    console.log(`${n} : ${ans}`);
}
pp("kiwi",2.50);
pp("Honey",3.14);


function add(a,b) {
    console.log(a + b);
}

let result = add(2,3);
console.log(result);     // here it is giving undefined beacause    
console.log(add(10,20)*2);   


// function add(a,b) {
//     // console.log(a + b);
//     const ans = a+b ;
//     return ans;

// }

// let result = add(2,3);
// console.log(result);         
// console.log(add(10,20)*2);   


function check() {
    return "done";
    console.log("will this print?")
}

console.log(check());


// if paramenter > argument then => Extra paramenter get the value undefined

function introduce(name,place) {
 console.log(`${name} lives in ${place}`);
}
introduce("Ajay")

// if argument > paramenter then => Extra argumnet will get discarded 

function introduce(name,place) {
 console.log(`${name} lives in ${place}`);
}
introduce("Ajay","delhi","india")

// what if we pre define some terms


function introduce(name="Nivedan",place="Gurugram") {
 console.log(`${name} lives in ${place}`);
}
introduce("Ajay")
introduce("kamal",undefined,"india")
introduce(undefined,"NCR")


//SOME TERMS
//Function , parameter , argument
//return,explicit/implicit
//defaut
//class stack
//execution
//GEC => Global Execution Context ()