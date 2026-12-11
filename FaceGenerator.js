let headWidth = 100;
let headHeight = 140;

function setup() {
	createCanvas(400, 400);
}

function draw() {
	background(100);

	
	fill("#27F5DD");
	noStroke();
	ellipse(200, 200, headWidth, headHeight);


	fill("#F5EE27");
//eyes and mouth move with mouse//
	let eyeX = map(mouseX, 0, width, -8, 8);
	let eyeY = map(mouseY, 0, height, -8, 8)
	let eyeQ = map(mouseX, 0, height, -0, 16);
	let eyeZ = map(mouseY, 0, width, 10, 16)

	ellipse(180 + eyeX, 170 + eyeY, 20, 30);
	ellipse(220 + eyeZ, 170 + eyeQ, 20, 30);

	
	ellipse(200, 190, 13, 20);

	
	stroke(0);
	strokeWeight(8);

	let mouthY = map(mouseY, 0, height, 220, 250);
	

	line(180, mouthY, 220, mouthY);

	
	}
//Changes size and shape of head //
function mousePressed() {
	headWidth = random(80, 200);
	headHeight = random(120, 200);}