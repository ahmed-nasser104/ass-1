// part 3 leet code
const array = [2, 7, 11, 8, 20];
const target = 10;
const showSum = () => {
  for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {
      if (array[i] + array[j] == target) {
        return {
          firstIndex: i,
          secondIndex: j,
        };
      }
    }
  }
};
console.log(showSum());
