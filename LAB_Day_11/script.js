const student = ["Nivedan","Tejas","Srinjoy","vaibhav","zaid"];

console.log(student);
console.log(typeof student);

student[5]="srishti";
console.log[1];


// push - appens/insert new element at the end of the array
console.log("--------push--------");
student.push("srishti");
console.log(student);

   // we can add multiple at a single time 

// this add these as seprated elements 
student.push("sagar","manas","hardik");
console.log(student);

// this will add these as a single element
student.push(["molik","yuvraj","Sachin"]);
console.log(student);

const extraStudent = ["shreyansh","keshav","ansh"];
//spread operator - spreads the array items into individual elements
student.push(...extraStudent);
console.log(student);


// pop - removes the last element from the arrat and returns it
console.log("--------pop--------");

const lastStudent = student.pop();
console.log(student);
console.log(lastStudent);


// shift - removes the first element from the array and returns it
console.log("--------shift--------");
const firststudent = student.shift() ;
console.log(student);
console.log(firststudent);


// unshift - add/insert new element to 0th index
console.log("--------unshift--------");
student.unshift("Nivedan");
console.log(student);


// splice - it requires a start index and delete count.
// it starts from the start index and deletes element upto "delete count" number
// if delete count is not given, it deletes all the element till th end of the list 
// splice returns the deleted value too 
console.log("--------splice--------");
console.log(student);
const deletedStudent = student.splice(2,5);
console.log(deletedStudent);

//in the 3rd pos(z) in splice(x,y,z) we can write anything we want to insert after the x inedex at the same time of delete  
student.splice(1,2,"a","b","c") 
console.log(student)

// reverse indexing does not work in js so this command will not work
console.log(student[-1]);


// delete - basic deelete but in case of array the memory is still occupied even after deleting as there is showing empty in output (this is not happen in object)
console.log("--------delete--------");
console.log(student);
delete student[2];
console.log(student);


// we cant create duplicate keys in an object

const student1 = {
    name: "Rajeev",
    age:18,
} 
//This will update the name to new value

student1["name"] = "Nivedan";
console.log(student1);

//in this case the latest value of the duplicate key will be there (overwritten)

const student2 = {
    name: "rajeev",
    age:18,
    name:"Nivedan",
}
console.log(student2);