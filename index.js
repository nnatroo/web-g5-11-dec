// let index = 0;
//
// while (index < 3) { // shows 0, then 1, then 2
//     console.log( index );
//     index++;
// }
//
// console.log( index );


// let i = 3;
// while (i) { // when i becomes 0, the condition becomes falsy, and the loop stops
//     console.log( i );
//     i--;
// }

// let i = 0;
// do {
//     console.log( i );
//     i++;
// } while (i < 3);

// for (let i = 0; i < 100; i++) {
//     console.log(i + 1);
// }

let index = 0;
while (index < 10) {
    index++;
    if (index % 2 === 0) {
        continue;
    }
    console.log(index);
}

