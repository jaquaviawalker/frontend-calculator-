export const Calculator = () =>{
    const row1 = [7, 8, 9, "del"]
    const row2 = [4, 5, 6, "+"]
    const row3 = [1,2,3,"-"]
    const row4 = ["clear", "="]

    const grid = [row1, row2, row3, row4];

for (let i = 0; i < grid.length; i++) {
  for (let j = 0; j < grid[i].length; j++) {
    console.log(`grid[${i}][${j}] = ${grid[i][j]}`);
  }
}

    return(<>'
    '
    <h1>Hello</h1>
    </>)
}