



let img;
let px=0;
let py=0;

function preload(){
  img=loadImage('verano.JPG');
}

function setup(){createCanvas(400 , 400);}

function draw() {
 background(200);
  if (keyIsDown(LEFT_ARROW)==true) px -= 5;
if (keyIsDown(RIGHT_ARROW)==true) px += 5;

  tint(230,230,0);
  image(img,px,0,200,200);
  tint(0,255,255);
  image(img,180+px,150,200,200)
  tint(255,255,255);
  image(img,px,210,190,190);
}
