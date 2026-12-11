function setup() {
  createCanvas(400, 600);
  background(100);
}

function draw() {
  // Neck
  noFill();
  stroke(50, 180, 70);
  strokeWeight(35);
  strokeCap(ROUND);

  bezier(170, 130, 230, 130, 230, 180, 270, 320);



	 noFill();
  stroke(130, 0, 220);
  strokeWeight(35);
  strokeCap(ROUND);

  // Left leg
  bezier(
    200, 340,  
    190, 340,  
    180, 400,  
    190, 440    
  );

  // Right leg
  bezier(
    255, 320,  
    285, 340,  
305, 390,  
    290, 440   
  );

	fill(255, 210, 0);
noStroke();
rect(180, 190, 40, 150);
	rect(250, 190, 40, 150)
	fill(230, 185, 0);
  rect(220, 190, 30, 150)
	  // Sleeves
  fill(255, 210, 0);
  noStroke();

  // Left sleeve
  push();
  translate(180, 203);
  rotate(PI / 4);
  rect(-12, -10, 35, 65, 8);
  pop();

  // Right sleeve
  push();
  translate(285, 210);
  rotate(-PI / 4);
  rect(-12, -10, 35, 65, 8);
  pop();

	fill('red')
triangle(115,130,115,131,65,130)
	stroke('red');
strokeWeight(.04);
line(66, 130, 58, 126);
line(66, 130, 58, 134);

	
  noStroke();
  fill(50, 180, 70);
  ellipse(150, 120, 90, 60);

	noStroke();
  fill(130, 0, 220);

  // Left foot
  triangle(185,430,195,450,150,450);
	triangle(185,440,195,455,150,460)
triangle(285,440,295,455,250,460)
	triangle(285,435,295,450,250,450)
	
  
  ellipse(120,110,5,5)

	push();
translate(120, 110);
rotate(PI / 4);
noFill();
stroke(0);
strokeWeight(3);
ellipse(0, 0, 10, 19);
pop();
	


}