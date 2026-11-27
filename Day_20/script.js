// function add(a,b) {
//     return a+b;
// }

// function calculation(a,b) {
//     const ans = add(a,b);
//     return ans;
// }

// const res = calculation(20,30);
// console.log(res)

console.log("-----------------------------------------------------------------------------------------------------------------")

function add(a,b) {
    return a+b;
}

function mutiply(a,b) {
    return a*b;
}



function calculation(a,b,cb) {
    if (a<0 || b<0) {
        alert("Invalid input");
        return 0;
    } 
    const ans = cb(a,b);
    return ans;
}

const x=20;
const y=30;

const ans = calculation(x,y,add);
console.log(ans);