// Datatypes Revision: 

import { backup } from "node:sqlite";

const customerId : number = 61604929;
let balance : number = 25000.89;
const emi : number = 9000 ; 
console.log("Customer Id number is " + customerId);
console.log(`Customer Id is ${customerId}, account balance is ${balance} and emi is ${emi}`);



let name : string = "Vinay" ;
const surName : string = "Manthena" ;
let nickName : string = "Rana" ;
console.log("Full name is " + name + surName  + nickName) ; 
console.log(`Full nume is ${name} ${surName}. Nickname is ${nickName}`);


let isPromoted : boolean = true;
let isPresent : boolean = true ;


let empAddress: string | number | boolean;
empAddress = true;
empAddress = "Hyderabad";
empAddress = 500081;
console.log("Address is: " + empAddress) ; 


let ranaDetails : undefined ;
console.log(ranaDetails);
ranaDetails = "Nickname of Vinay" ;
console.log("Rana is " +ranaDetails);


let ranaName : null = null ;
// ranaName = "Vinay" ;
console.log(ranaName);


// Object:
interface personalDetails {
    name : string ;
    panNumber : number ;
    phoneNumber : number ;
    nickName : string ;
    isIndian : boolean ;
    isGraduated ?: boolean ;
    Address : {
        village : string ;
        mandal : string ;
        district : string;
        pincode : number ;
    }
}

let basicInfo : personalDetails = {
    name : "Vinay", 
    panNumber : 7583735 ,
    phoneNumber : 9550123535 ,
    nickName : "Rana" ,
    isIndian : true ,
    Address : {
        village : "Malkapur" ,
        mandal : "Chilpur" ,
        district : "Jangaon" ,
        pincode : 506145 
    }

};
console.log(basicInfo) ;
console.log(basicInfo.Address); 


// Array:
let subjects : string [] = ["Maths" , "Telugu" , "Social" , "Science" , "Hindi"];
console.log(subjects.length) ;
console.log(subjects[1]);
console.log(`Subject 1 is ${subjects[0]}, Subject 2 is ${subjects[1]}`);
let marks : number [] = [45 , 55, 65, 67, 60, 64, 69, 90, 50, 8, 78, 90] ;
console.log(marks.length) ;
let subjectAndMarks : (String | number) [] = ["Maths" , 99 , "Telugu" , 90, "Social" , 89,  "Science" , 80,  "Hindi", 88]
console.log(subjectAndMarks.length);
console.log(`Marks obtained in ${subjectAndMarks[0]} subject are: ${subjectAndMarks[1]}`) ;

// Tuple:
let address : [string,string,number] = [ "Flat No. 101", "Balaji Grand Apt", 500030] ;
console.log("Address: ", address);


// Funstion: 
function loginIntoApplication(BrowserName:string, Username:string, Password:string):void { //void meaning no data returned
    console.log(`Launch the ${BrowserName} Browser`);
    console.log("Enter the URL: https://www.icici.com/");
    console.log(`Enter the username as ${Username} and password as ${Password}`);
    console.log("Click on the login button");
}
loginIntoApplication("Chrome", "Vinay" , "Rana123");

function getAccountBalance() :number {
    console.log("Navigate to the account balance page");
    let accountBalance :number= 100000;
    return accountBalance;
}
console.log(getAccountBalance());


// Map:
let employeeMap:Map<string,string> = new Map();
employeeMap.set("empId", "101");
employeeMap.set("empName", "John Doe");
employeeMap.set("havingVisa", "true");
employeeMap.set("empName", "Bharath");
employeeMap.delete("havingVisa"); //deleting key havingVisa
console.log("Employee Map: ", employeeMap);
console.log(employeeMap.size);



let currentDate = new Date();
console.log(currentDate);

console.log(currentDate.getHours());











