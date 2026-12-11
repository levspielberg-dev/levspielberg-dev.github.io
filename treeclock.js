
let leaves = [];
let leafColors = ["green", "orange", "yellow", "purple", "pink"];

let lastLeafTime = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);

for (let i = 0; i < 17280; i++){
    leaves.push({
      x: random(150, 700),
      y: random(70, 300),
      angle: random(TWO_PI),
      color: random(leafColors),
      sizeX: random(5, 12),
      sizeY: random(6, 14),
      falling: false,
      speed: random(1, 3),
      rotation: random(-0.04, 0.04)
    });
  }
}

function draw() {

  background("#276CF5");

  // Tree
  stroke("brown");
  strokeWeight(20);

  line(400, 300, 250, 100);
  line(625, 100, 490, 280);
  line(550, 200, 700, 100);
  line(320, 200, 150, 110);

  noStroke();
  fill("brown");
  rect(400, 280, 85, 330);

  // Make a random leaf fall every 5 seconds
  if (millis() - lastLeafTime > 5000) {

    let remainingLeaves = leaves.filter(leaf => !leaf.falling);

    if (remainingLeaves.length > 0) {
      let leaf = random(remainingLeaves);
      leaf.falling = true;
    }

    lastLeafTime = millis();
  }

  // Draw and animate leaves
  for (let leaf of leaves) {

    if (leaf.falling) {
      leaf.y += leaf.speed;
      leaf.angle += leaf.rotation;
    }

    if (leaf.y > height + 20) {
      continue;
    }

    push();

    translate(leaf.x, leaf.y);
    rotate(leaf.angle);

    fill(leaf.color);
    ellipse(0, 0, leaf.sizeX, leaf.sizeY);

    pop();
  }
}

