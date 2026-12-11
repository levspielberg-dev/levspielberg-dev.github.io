let eyeSize = 18;
let growing = true;
let arcSize = 80;
let arcGrowing = true;

function setup() {
	createCanvas(1000,1000);
	background(100);
}

function draw() {
		background(220);
	
	if (arcGrowing == true)
	{arcSize += .1;}
	else {arcSize -= .1;}

	if (arcSize > 120)
	{arcGrowing = false;}
	else if (arcSize < 60)
	{arcGrowing = true;}
	
	if (growing == true){
		eyeSize += .2;}
	else { eyeSize -= .2;}
	
	if (eyeSize > 40) {growing = false;}
	else if (eyeSize < 10) {growing = true ;}
	for(let x =50; x <1000; x += 250){
		 for (let y = 0; y < 1000; y += 250){
		
	push();
		translate(x,y);
		scale(.5,.5)

	fill('black')
	stroke('yellow')
	strokeWeight(2)
	
	push()
	translate(50,80)
	rotate(PI * 1.5)
	arc(0,0,arcSize,arcSize,PI, HALF_PI)
	pop()

	push()
	translate(200,80)
	rotate(PI * 2)
	arc(0,0,arcSize,arcSize,PI, HALF_PI)
	pop()

	push()
	translate(50,230)
	rotate(PI * 3)
	arc(0,0,arcSize,arcSize,PI, HALF_PI)
	pop()

	push()
	translate(200,230)
	rotate(PI * 2.5)
	arc(0,0,arcSize,arcSize,PI, HALF_PI)
	pop();
			 
    // Eye in the center of the square
    push();
    translate(125, 155);
    fill('white');
    stroke('black');
    strokeWeight(3);
    ellipse(0, 0, eyeSize + 60, eyeSize + 30);

    // Pupil
    fill('black');
    noStroke();
    ellipse(0, 0, eyeSize, eyeSize);
    pop();
		pop()
	}
}
}