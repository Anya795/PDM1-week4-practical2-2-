function setup () {
    createCanvas(400, 400);
}

function draw () {
background(0);
fill(255);
let i = 10;
while(i<400) {
    circle (i, 200, 20);
    i += 20;
}

let c = 10;
while (c < mouseX) {
    fill (0, 0, 255);
    circle (c, 200, 20);
    c += 20
    }

} 
