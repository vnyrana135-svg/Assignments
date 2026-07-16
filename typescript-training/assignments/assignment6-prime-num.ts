/* Given a number n, determine whether it is a prime number or not. 
A prime number is a number greater than 1 that has no positive divisors other than 1 and itself. */

// A Prime number is a number greater than 1
// that is divisible only by 1 and itself.
// Prime numbers start from 2.
// Example: 2, 3, 5, 7, 11, ...


const n : number = 25; // give number to check for prime

let prime : boolean = true;  // assume number is prime initially (by default )

// Check if the number is less than or equal to 1
// because prime numbers start from 2
if (n <= 1) {
    console.log(n + " is not a prime number");
    prime = false;
}

// Loop from 2 to n-1 to check if any number divides 'n'
for (let i : number = 2; i < n-1 ; i++){
    if(n % i === 0) {
        prime = false;
        break;
    }
}

// Final decision after checking all possible divisors
if (prime){
    console.log(n + "is a prime number.")
}else {
        console.log(n + " is not a prime number.")
}

