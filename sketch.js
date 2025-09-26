let columns = 6;
let rows = 6;
let colSize, rowSize;
let specialI, specialJ; 

function setup() {
  createCanvas(600, 400);
  colSize = width / columns;
  rowSize = height / rows;

 specialI = floor(random(columns));
  specialJ = floor(random(rows));
}

function draw() {
  background(0);

  let size = min(colSize, rowSize);

  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * colSize + colSize / 2;
      let y = j * rowSize + rowSize / 2;

      if (i === specialI && j === specialJ) {
        fill(400,200,400)
        drawHexagon(x, y, size * 0.6);
      } else {
        circle(x, y, size * 0.9);
      }
    }
  }
}


function drawHexagon(x, y, radius) {
  beginShape();
  for (let a = 0; a < TWO_PI; a += TWO_PI / 6) {
    let sx = x + cos(a) * radius;
    let sy = y + sin(a) * radius;
    vertex(sx, sy);
  }
  endShape(closed)
}




