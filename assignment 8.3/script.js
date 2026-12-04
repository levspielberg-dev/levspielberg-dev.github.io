function setup(){

	let cnv = createCanvas (windowWidth, windowHeight)
	cnv.parent('p5Canvas')
}
function draw(){
	background(220)

	noFill()
	stroke("violet")
	rect(mouseX, mouseY, 20,10)
}

