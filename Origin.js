let scene = "first"
let level = "zero"
let xPos = 200
let yPos = 300
let health = 10
let leftX = 0
let rightX = 400
let leftSpeed = 4
let rightSpeed = 4
let topY = 0
let randomInt
let leftHit = false
let velocityY = 0
let gravity = .5
let rightHit = false
let topHit = false
let chicken; 

let boxes = []
let scenes = [
	"my first scene",
	"my second scene",
	"my third scene "
]


	

function keyPressed() {
	if (keyCode === 37) {
		xPos -= 10
	}
	if (keyCode === 39) {
		xPos += 10
	}
	if (keyCode === 32 && yPos == 300) {
		jump()
	}
}

function jump() {
	velocityY = -10
}

async function setup() {
	chicken = await loadImage("Chicken_Feed.gif")
	katana = await loadImage("Katana_Pixel.png")
	testgrade = await loadImage("1542970573.png")
	anvil = await loadImage("anvil-64x64-gray.png")
	flame = await loadImage("Pixel Flame 32x32.gif")
	createCanvas(400, 400);

}

function draw() {

	background('white');
	if (keyIsDown(LEFT_ARROW)) {
		xPos -= 4
	}
	if (keyIsDown(RIGHT_ARROW)) {
		xPos += 4
	}
	yPos += velocityY
	velocityY += gravity

	if (yPos > 300) {
		yPos = 300
		velocityY = 0
		//use of chatGPT for code tutoring when programming jump mechanics //
	}
	if (scene == "first") {

		image(chicken, xPos, yPos, 20, 20)

		image(katana, leftX, 290, 40, 40)

		leftX += leftSpeed

		if (leftX + 20 > xPos &&
			leftX < xPos + 20 &&
			310 > yPos &&
			310 < yPos + 20 &&
			leftHit == false) {
			health -= 1
			leftHit = true

			boxes.push(random(0, 370))

		}
		if(boxes.length == 15){
			scene = "second"
		}
			
		
		if (leftX > xPos + 20) {
			leftHit = false
		}
		if (rightX + 20 > xPos &&
			rightX < xPos + 20 &&
			305 > yPos &&
			305 < yPos + 20 &&
			rightHit == false) {
			health -= 1
			rightHit = true
			boxes.push(random(0, 370))
		}

		if (rightX + 20 < xPos) {
			rightHit = false
		}
		if (randomInt + 20 > xPos
    && randomInt < xPos + 20
    && topY > yPos
    && topY < yPos + 20
    && topHit == false) {

    health -= 1
    topHit = true
    boxes.push(random(0,370))
}
		if (topY > yPos + 20) {
    topHit = false
} 
		image(testgrade,rightX, 290 , 35, 35)
		rightX -= rightSpeed

		image(anvil,randomInt, topY, 35, 35)
		topY += 5

		if (leftX > 400) {
			leftX = 0
			leftSpeed = random(3, 6)
		}
		if (rightX < 20) {
			rightX = 400
			rightSpeed = random(3, 6)
		}
		if (topY > 400) {
			topY = 0
			randomInt = random(20, 380)
		}

		for (let i = 0; i < boxes.length; i++) {
			image(flame,boxes[i], 350, 50, 50)

		}
	}
if(scene == "second"){
	
}
}