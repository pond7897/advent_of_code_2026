const ids = Bun.file("./day_1/ids.txt")

ids.text().then((text) => {
  const lines = text.split("\n").map((line) => parseInt(line, 10));

  //part 1
  const mostCommonIds = findThreeMostCommonIds(lines);
  const multiplyofMostCommon = mostCommonIds.reduce((acc, id) => acc * id, 1);

  console.log(multiplyofMostCommon);

  //part 2 
  const leastCommonIds = findThreeLeastCommonIds(lines);
  const multiplyofLeastCommon = leastCommonIds.reduce((acc, id) => acc * id, 1);

  console.log(multiplyofLeastCommon);
})

function findThreeMostCommonIds(ids: number[]): number[] {
  const most: number[] = []; 

  for (const id of ids) {
    const findCount = ids.filter((i) => i === id).length;
    if (findCount > 1 && !most.includes(id)) {
      most.push(id);
    }
  }

  return most.sort((a, b) => {
    const countA = ids.filter((i) => i === a).length;
    const countB = ids.filter((i) => i === b).length;
    return countB - countA;
  }).slice(0, 3);
}

function findThreeLeastCommonIds(ids: number[]): number[] {
  const most: number[] = []; 

  for (const id of ids) {
    if (!most.includes(id)) {
      most.push(id);
    }
  }

  return most.sort((a, b) => {
    const countA = ids.filter((i) => i === a).length;
    const countB = ids.filter((i) => i === b).length;
    return countB - countA;
  }).slice(most.length - 3);
}

