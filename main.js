


////////////////// Part 1

// Part 1.1

console.log('////////////////// Part 1');
console.log('\n');

function sum(arr){
    let total=0;
    for(let i=0;i<arr.length;i++){
        total+=arr[i];
    }
    return total;
}

let nums = [3,5,6,7,1,34,54];
console.log('Total sum of the numbers in the array: ', sum(nums));

// Part 1.2

function avg(arr){
    let total=0;
    for(let i=0;i<arr.length;i++){
        total+=arr[i];
    }
    return total/arr.length;
}

let nums1 = [3,5,6,7,1,34,54];
console.log('Total average of the numbers in the array: ', avg(nums1));

// Part 1.3

function longestString(arr){
    let longestStrLength=0;
    let longestStr="";
    for(let i=0;i<arr.length;i++){
        if(arr[i].length>=longestStrLength){
            longestStrLength=arr[i].length;
            longestStr=arr[i];
        }
    }
    return longestStr;
}

let str = ['erfdf','45refddf','gfgsd','f', 'dfdfsfsfsdffd', 'rrtedd'];
console.log('The longest string in the array is: ', longestString(str));

// Part 1.4

function stringLongerThanNum(arr, num){
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(arr[i].length>num){
            result.push(arr[i]);
        }
    }
    return result;
}

let str1 = ['erfdf','45refddf','gfgsd','f', 'dfdfsfsfsdffd', 'rrtedd'];
let num1 = 5;
console.log(`The strings in the array that are longer than number ${num1} in the array are: `);
console.log(stringLongerThanNum(str1, num1));

console.log('\n');
console.log('//////////////////');
console.log('\n');

////////////////// Part 2

console.log('////////////////// Part 2');
console.log('\n');




console.log('\n');
console.log('//////////////////');
console.log('\n');

////////////////// Part 3

console.log('////////////////// Part 3');
console.log('\n');



console.log('\n');
console.log('//////////////////');
console.log('\n');

////////////////// Part 4

console.log('////////////////// Part 4');
console.log('\n');



console.log('\n');
console.log('//////////////////');
console.log('\n');

////////////////// Part 5

console.log('////////////////// Part 5');
console.log('\n');

