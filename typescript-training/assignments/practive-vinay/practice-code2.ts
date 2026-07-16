
// normal function to generate number
function randomNumber(): number {
    return Math.random();

}

console.log(randomNumber());



// async function to generate random number which is greater than 0.8
async function getRandomNumber() : Promise<number> {

    return new Promise ((resolve, reject) => {
        const random = Math.random();
        console.log(random);
        if (random > 0.8){
            resolve(random);
                }
        else{
            reject(new Error (`Random number ${random} is less than 0.8`));

        }        
    })
}

// let value = await getRandomNumber();
// console.log(`Random number is ${value}`);


async function getRandomNumberWithTime() : Promise<Number> {

    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            const random = Math.random();
        console.log(random);
        if (random > 0.1){
            resolve(random);
                }
        else{
            reject(new Error (`Random number ${random} is less than 0.1`));

        }   
        }, 3000);     
    })
}

let value = await getRandomNumberWithTime();
console.log(`Random number is ${value}`);


let empAddress: string | number | boolean;
empAddress = "Bangalore";
empAddress = 560068;
console.log("Employee Address: ", empAddress);

