function adjacencyListToMatrix(adjList) {
  const n = Object.keys(adjList).length;
  const matrix = Array.from({length: n}, () => Array(n).fill(0));

  for (const [node, neighbours] of Object.entries(adjList)) {
    for (const value of neighbours) {
      matrix[Number(node)][value] = 1;
    }
  }

  for (const array of matrix) {
    console.log(array);
  }
  return matrix;
};