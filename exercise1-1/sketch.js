function setup () {
    createCanvas(400, 400);
}

function draw () {
background(0);
let i = 10;
while(i<mouseX) {
    circle (i, 200, 20);
    i += 20;
}


}