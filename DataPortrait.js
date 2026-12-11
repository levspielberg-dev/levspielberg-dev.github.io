let mondayFoods = ['pork shoulder 4 oz','1 sourdough slice','1 sweetpotato','chicken 2.5 oz','pork shoulder 2 oz', 'chicken 2 oz', 'white rice 5 oz', 'grilled chicken 2.5 oz', 'pork shoulder 2 oz','1 slice sourdough', 'pork shoulder 2 oz', 'white rice 4 oz', '1 slice sourdough'];
let tuesdayFoods = ['1 slice sourdough','pork shoulder 2 oz', 'white rice 1.5 oz','2 slice sourdough','pork shoulder 2 oz','1 slice sourdough','pork shoulder 2 oz','chicken 3 oz','1 slice sourdough','chicken breast 2.5 oz','pork shoulder 1.5 oz','2 slices sourdough','2 pears']  
let mondayRatings = [1,1,3,0,0,0,0,0,0,0,1,1,1]
let tuesdayRatings = [0,0,0,1,0,0,0,0,0,0,0,0,0]
let wednesdayFoods = ['bimbimbap 10 oz','short ribs 2.5 oz','bimbimbap 4 oz', 'white rice 6 oz', 'beef brisket 4 oz', '2 pork dumpling', 'rice noodles 14 oz'
]
let wednesdayRatings = [0,0,0,0,1,1,0,]
	let thursdayFoods = ['1.5 sourdough slice', '1 tortilla', '4 eggs','bread 2 oz','8 oz pear','bread 4 oz','1 tortilla','ground beef 4 oz','bread 6.6 oz'];
let thursdayRatings = [1,1,0,0,0,0,2,2,1,1,]
	let fridayFoods = ['bread 2.5 oz',  'ground beef 1 oz', '4 eggs', 'turkey 4.2 oz', '1 red pepper', '1 tortilla', '1 pear','1 slice sourdough', '1 pear','1 slice sourdough', 'turkey 7.1 oz', '4 pieces sourdough',  '1 pear'];
let saturdayFoods = [ '2 slice sourdough', '1 pear', 'chicken cutlet', '1 slice sourdough', 'white rice 7 oz', '2 beef patties'
]
	let sundayFoods = [ 'turkey 3.5 oz','2 slice sourdough','1 red pepper','Pork shoulder 2.5 oz','white rice 4 oz','2 slice sourdough','turkey breast 3.7oz', 'white rice 6 oz','2 slice sourdough', '2 burger patties'];

let sundayRatings = [0,0,0,0,0,2,2,0,0,1];

let saturdayRatings = [1,1,3,0,0,0,]

let fridayRatings = [0,0,0,2,2,2,2,2,0,0,0,0,0]
	;
function setup() {
	createCanvas(1000, 1000);
	 
	
}

function draw() {
	background(200,300,400);
	//Day of week//
	text("Monday", 50,50);
	text("Tuesday", 170, 50)
	text("Wednesday",300, 50)
	text("Thursday", 430, 50)
	text("Friday", 570, 50)
	text("Saturday", 700,50)
	text("Sunday", 850,50)

	//Monday meals// 
	// text("pork shoulder 4 oz", 10,100)
	// text("1 sourdough slice",10,130)
	// text("1 sweet potato", 10,160)
	// text("chicken 2.5 oz", 10, 190)
	// text("pork shoulder 2 oz", 10, 220)
	// text("chicken 2 oz", 10, 250)
	// text("white rice 5 oz", 10, 280)
	// text("grilled chicken 2.5 oz", 10, 310)
	// text('pork shoulder 2 oz',10,340)
	// text('1 slice sourdough',10,370)
	// text('pork shoulder 2 oz',10,400)
	// text('white rice 4 oz',10,430)
	// text('1 slice sourdough',10,460)

	// //Tuesday meals// 
	// text("1 slice sourdough",150,100)
	// text("pork shoulder 2 oz", 150, 130)
	// text("white rice 1.5 oz", 150, 160)
	// text("2 slice sourdough",150, 190)
	// text("pork shoulder 2 oz",150, 220)
	// text("1 slice sourdough",150,250)
	// text("pork shoulder 2 oz",150,280)
	// text("chicken 3 oz", 150,310)
	// text("1 slice sourdough",150,340)
	// text("chicken breast 2.5 oz",150,370)
	// text("pork shoulder 1.5 oz",150,400)
	// text("2 slices sourdough",150,430)
	// text("2 pears",150,460)

	// //Wednesday meals//
	// text("bimbimbap 10 0z",280,100)
	// text("short ribs 2.5 oz",280,130)
	// text("bimbimbap 4 oz",280,160)
	// text("white rice 6 oz",280,190)
	// text("beef brisket 4 oz",280,220)
	// text("2 pork dumpling",280,250)
	// text("rice noodles 14 oz",280,280)
	
	// //Thursday//
	// text("1.5 sourdough slice",410,100)
	// text("1 tortilla",410,130)
	// text("4 eggs",410,160)
	// text("bread 2 oz",410,190)
	// text("8 oz pear",410,220)
	// text("bread 4 oz",410,250)
	// text("1 tortilla",410,280)
	// text("ground beed 4 oz",410, 310)
	// text("bread 6.6 oz",410,340)

	// //Friday//
	// text("bread 2.5 oz",550,100)
	// text("ground beef 1 oz",550,130)
	// text("4 eggs",550,160)
	// text("turkey 4.2 oz",550,190)
	// text("1 red pepper",550,220)
	// text("1 tortilla",550,250)
	// text("1 pear",550,280)
	// text("1 slice sourdough",550,310)
	// text("1 pear",550,340)
	// text("1 slice sourdough",550,370)
	// text("turkey 7.1 oz",550,400)
	// text("4 pieces sourdough",550,430)
	// text("1 pear",550, 460)


	// //Saturday//
	// text("2 slice sourdough",680,100)
	// text("1 pear",680,130)
	// text("chicken cutlet",680,160)
	// text("1 slice sourdough",680,180)
	// text("white rice 7 oz",680,210)
	// text("2 beef patties", 680,240)

	// //Sunday//
	// text("turkey 3.5 oz",820,100)
	// text("2 slice sourdough",820,130)
	// text("1 red pepper",820,160)
	// text("Pork shoulder 2.5 oz",820, 190)
	// text("white rice 4 oz",820,210)
	// text("2 slice sourdough",820,240)
	// text("turkey breast 3.7oz",820,270)
	// text("white rice 6 oz",820,300)
	// text("2 slice sourdough",820,330)
	// text("2 burger patties",820,360)

	
	
	
	for (let x = 0; x <mondayFoods.length; x+=1){
		let foodY = 100 + x * 30;
		text(mondayFoods[x],10,foodY)
	if (mouseX > 10 && mouseX < 140 && mouseY > foodY - 15 && mouseY < foodY + 5) {
    if (mondayRatings[x] == 0) {
    push()
		fill(255, 255, 0)
		circle(600, 600, 200)
		fill(0)
			fill(0);
circle(565, 550, 20);
circle(635, 550, 20);
noFill();
stroke(0);
strokeWeight(5);
arc(600, 620, 90, 40, 0, PI);	
								pop()
};
		if (mondayRatings[x] == 1) {
   push();
fill(255, 255, 0);
circle(600, 600, 200);
fill(0);
circle(565, 550, 20);
circle(635, 550, 20);
			stroke(0);
strokeWeight(5);
line(570, 620, 630, 620);
pop();
}

if (mondayRatings[x] == 2) {
   push()
		fill(255, 255, 0)
		circle(600, 600, 200)
		fill(0)
			fill(0);
circle(565, 550, 20);
circle(635, 550, 20);
noFill();
stroke(0);
strokeWeight(5);
arc(600, 650, 80, 50, PI, TWO_PI);	
								pop();
}

if (mondayRatings[x] == 3) {
	push()
   fill(255, 255, 0)
		circle(600, 600, 200)
		fill(0);
	circle(565, 550, 20);
circle(635, 550, 20);
	noFill();
stroke(0);
strokeWeight(5);
arc(600, 650, 80, 50, PI, TWO_PI);
	stroke(0);
strokeWeight(6);
line(560, 520, 580, 535);
line(620, 535, 640, 520);
pop();
}
}
												 
	}
	for (let x = 0; x < tuesdayFoods.length; x += 1) {
    let foodY = 100 + x * 30;
    text(tuesdayFoods[x], 150, foodY);

    if (mouseX > 150 && mouseX < 270 && mouseY > foodY - 15 && mouseY < foodY + 5) {

        if (tuesdayRatings[x] == 0) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 620, 90, 40, 0, PI);
            pop();
        }

        if (tuesdayRatings[x] == 1) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            stroke(0);
            strokeWeight(5);
            line(570, 620, 630, 620);
            pop();
        }

        if (tuesdayRatings[x] == 2) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            pop();
        }

        if (tuesdayRatings[x] == 3) {
	        push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            stroke(0);
            strokeWeight(6);
            line(560, 520, 580, 535);
            line(620, 535, 640, 520);
            pop();
        }
    }
}
	for (let x = 0; x < wednesdayFoods.length; x += 1) {
    let foodY = 100 + x * 30;
    text(wednesdayFoods[x], 280, foodY);

    if (mouseX > 280 && mouseX < 400 && mouseY > foodY - 15 && mouseY < foodY + 5) {

        if (wednesdayRatings[x] == 0) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 620, 90, 40, 0, PI);
            pop();
        }

        if (wednesdayRatings[x] == 1) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            stroke(0);
            strokeWeight(5);
            line(570, 620, 630, 620);
            pop();
        }

        if (wednesdayRatings[x] == 2) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            pop();
        }

        if (wednesdayRatings[x] == 3) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            stroke(0);
            strokeWeight(6);
            line(560, 520, 580, 535);
            line(620, 535, 640, 520);
            pop();
        }
    }
}
	for (let x = 0; x < thursdayFoods.length; x += 1) {
    let foodY = 100 + x * 30;
    text(thursdayFoods[x], 410, foodY);

    if (mouseX > 410 && mouseX < 540 && mouseY > foodY - 15 && mouseY < foodY + 5) {

        if (thursdayRatings[x] == 0) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 620, 90, 40, 0, PI);
            pop();
        }

        if (thursdayRatings[x] == 1) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            stroke(0);
            strokeWeight(5);
            line(570, 620, 630, 620);
            pop();
        }

        if (thursdayRatings[x] == 2) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            pop();
        }

        if (thursdayRatings[x] == 3) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            stroke(0);
            strokeWeight(6);
            line(560, 520, 580, 535);
            line(620, 535, 640, 520);
            pop();
        }
    }
}
	for (let x = 0; x < fridayFoods.length; x += 1) {
    let foodY = 100 + x * 30;
    text(fridayFoods[x], 550, foodY);

    if (mouseX > 550 && mouseX < 670 && mouseY > foodY - 15 && mouseY < foodY + 5) {

        if (fridayRatings[x] == 0) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 620, 90, 40, 0, PI);
            pop();
        }

        if (fridayRatings[x] == 1) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            stroke(0);
            strokeWeight(5);
            line(570, 620, 630, 620);
            pop();
        }

        if (fridayRatings[x] == 2) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            pop();
        }

        if (fridayRatings[x] == 3) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            stroke(0);
            strokeWeight(6);
            line(560, 520, 580, 535);
            line(620, 535, 640, 520);
            pop();
        }
    }
}
	for (let x = 0; x < saturdayFoods.length; x += 1) {
    let foodY = 100 + x * 30;
    text(saturdayFoods[x], 680, foodY);

    if (mouseX > 680 && mouseX < 810 && mouseY > foodY - 15 && mouseY < foodY + 5) {

        if (saturdayRatings[x] == 0) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 620, 90, 40, 0, PI);
            pop();
        }

        if (saturdayRatings[x] == 1) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            stroke(0);
            strokeWeight(5);
            line(570, 620, 630, 620);
            pop();
        }

        if (saturdayRatings[x] == 2) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            pop();
        }

        if (saturdayRatings[x] == 3) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            stroke(0);
            strokeWeight(6);
            line(560, 520, 580, 535);
            line(620, 535, 640, 520);
            pop();
        }
    }
}
	for (let x = 0; x < sundayFoods.length; x += 1) {
    let foodY = 100 + x * 30;
    text(sundayFoods[x], 820, foodY);

    if (mouseX > 820 && mouseX < 950 && mouseY > foodY - 15 && mouseY < foodY + 5) {

        if (sundayRatings[x] == 0) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 620, 90, 40, 0, PI);
            pop();
        }

        if (sundayRatings[x] == 1) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            stroke(0);
            strokeWeight(5);
            line(570, 620, 630, 620);
            pop();
        }

        if (sundayRatings[x] == 2) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            pop();
        }

        if (sundayRatings[x] == 3) {
            push();
            fill(255, 255, 0);
            circle(600, 600, 200);
            fill(0);
            circle(565, 550, 20);
            circle(635, 550, 20);
            noFill();
            stroke(0);
            strokeWeight(5);
            arc(600, 650, 80, 50, PI, TWO_PI);
            stroke(0);
            strokeWeight(6);
            line(560, 520, 580, 535);
            line(620, 535, 640, 520);
            pop();
        }
    }
}
}

//use of chat gpt to help duplicate for loops/if statements 6 more times over, before making changes by hand//