//Q1
for (let i = 1; i <= 100; i++) {
  console.log(i);
}

// Q2

const findMax = (arr) => {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    console.log(max);
};

findMax([3, 5, 7, 2, 8]);


