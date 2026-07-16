let n: number = 5;

for (let i = 1; i <= n; i++) {

    //empty line
    let line: string = "";

    //Inner loop to print spaces before stars in each row
    for(let j = i; j<n; j++){
        line += " ";
    }
    // Inner loop to print stars in each row
    for (let j = 1; j <= i; j++ ){
        line += "*";
    }
    console.log(line);
 }

    