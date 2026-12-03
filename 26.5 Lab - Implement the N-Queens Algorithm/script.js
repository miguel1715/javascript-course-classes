function dfsNQueens(n) {
  if (n < 1) {
    return [];
  }

  const solutions = [];

  function isSafe(queens, row, col) {
    for (let r = 0; r < row; r++) {
      const c = queens[r];
      if (c === col) {
        return false;
      }
      if (Math.abs(r - row) === Math.abs(c - col)) {
        return false;
      }
    }

    return true;
  }

  function place(row, queens) {
    if (row === n) {
      return solutions.push([...queens]);
    }

    for (let col = 0; col < n; col++) {
      if (isSafe(queens, row, col)) {
        queens.push(col);
        place(row + 1, queens);
        queens.pop();
      }
    }
  }

  place(0, []);
  return solutions;
}

console.log(dfsNQueens(4));
