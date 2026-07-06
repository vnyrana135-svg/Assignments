interface empInfo {
    "empName": string,
    "empId": number,
    "visaStatus": boolean,
    "address": {
        "city": string,
        "state": string
    }
}

//storing the data
let empDetails : empInfo = {
    "empName" : "Bharath",
    "empId": 1234,
    "visaStatus": true,
    "address": {
        "city": "Hyderabad",
        "state": "Telangana"
    }
}

console.log(empDetails);

//6. Function with default parameters 
//Function is created with some default values so that if the user is not going to enter any value, it is going to consider the default value. 
function printEmpInto(empName: string = "Rana", empId: number = 1234, comingToMovie:boolean = false): void {
    console.log(`Employee name is  ${empName}`);
    console.log(`Employee id is  ${empId}`);
    console.log(`Employee is interested to join:  ${comingToMovie}`);
}

//calling function
// printEmpInto("Senthil", 1234);
// printEmpInto("Bharath", 1235, true);

printEmpInto();

// Prime number program:

const n : number = 14 ;
let prime : boolean = true ;

if(n<=1){
    console.log(n + " is not a prime number");
    prime = false;
}

for(let i : number = 2; i < n; i++){
    n % i === 0;
    prime = false;
    break;
}

if (prime){
    console.log(n + " is a prime number");
}else{
    console.log(n+ " is not a prime number");
}