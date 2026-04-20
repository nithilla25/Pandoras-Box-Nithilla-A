/* VARIABLES */
let player, walls, playerImg, shard1, shard2, shard3, shard4, shard5, shard6, enemy1, enemy2, playButton, directionsButton, backButton, backgroundImg, fontBold, playerImage, shardImg, enemyImg, music;
let score = 0;
let screen = 0;
let cnv;
let keys = {};

function preload() {
  backgroundImg = loadImage("assets/gameBg.png");
  font = loadFont("assets/Jersey15-Regular.ttf");
  playerImage = loadImage("assets/player1.png");
  shardImg = loadImage("assets/shards2.png");
  enemyImg = loadImage("assets/enemy2.png");
  //music = loadSound("assets/Lights - Patrick Patrikios.mp3");
}

/* SETUP RUNS ONCE */
function setup() {
  //music.play();
  
  cnv = createCanvas(400, 450);
  cnv.elt.setAttribute("tabindex", "0");
  background(245, 245, 245);

  window.addEventListener("keydown", function(e) {
    keys[e.key] = true;
  });
  window.addEventListener("keyup", function(e) {
    keys[e.key] = false;
  });

  homeScreen();
}

/* DRAW LOOP REPEATS */
function draw() {
  background(0);
  //background(63, 64, 111);

  if (screen == 0) {
    textSize(90);
    textAlign(CENTER);
    textFont(font);
    fill(226, 220, 242);
    text("Pandora's",200,150);
    textSize(95);
    text("Box",200,240);
  }
  else if (screen == 1) {
    textSize(60);
    textAlign(CENTER);
    textFont(font);
    fill(226, 220, 242);
    text("Directions:",200,70);
    textAlign(LEFT);
    textSize(30);
    text("Hope has escaped Pandora's\nBox! Find your way through\nthe maze to collect shards\nof hope and help keep evil\nforces at bay. Beware of the\nenemies that lurk in the\nshadows.", 40, 110);
  }
  else if (screen == 2) {
    
    // enemy motion
    if (enemy1.position.y >= 370||enemy1.position.y <= 90) {
      enemy1.velocity.y *= -1;
    }
    else if (enemy2.position.y >= 295||enemy2.position.y <= 45) {
      enemy2.velocity.y *= -1;
    }
    
    //Move the player
    if (keys["ArrowLeft"]) {
      player.vel.x = -4;
    }
    else if (keys["ArrowRight"]) {
      player.vel.x = 4;
    }
    else if (keys["ArrowUp"]) {
      player.vel.y = -4;
    }
    else if (keys["ArrowDown"]) {
      player.vel.y = 4;
    }
    else {
      player.vel.x = 0;
      player.vel.y = 0;
    }

    //collecting shards
    if(player.collides(shard1)) {
      shard1.x = -200;
      score = score + 1;
    }
    else if(player.collides(shard2)) {
      shard2.x = -200;
      score = score + 1;
    }
    else if(player.collides(shard3)) {
      shard3.x = -200;
      score = score + 1;
    }
    else if(player.collides(shard4)) {
      shard4.x = -200;
      score = score + 1;
    }
    else if(player.collides(shard5)) {
      shard5.x = -200;
      score = score + 1;
    }
    else if(player.collides(shard6)) {
      shard6.x = -200;
      score = score + 1;
    }

    //score
    textAlign(LEFT);
    textSize(20);
    fill(255);
    text("Shards - " + score + "/6",15,425);

    //enemies
    if(player.collides(enemy1)) {
      restart();
    }
    else if(player.collides(enemy2)) {
      restart();
    }

    //Player cannot go above maze
    if (player.y > 380) {
      player.y = 380;
    }

    // Player wins
    if (player.y < 20 && score >= 6) {
      walls.y = -400;
      enemy1.y = -400;
      enemy2.y = -400;
      player.y = -400;
      backgroundImg.y = -1000;
      fill(226, 220, 242);
      textSize(150);
      textAlign(CENTER);
      text('You', 190, 190);
      text('Win!', 200, 310);
      textSize(15);
      text("You perservered through the obstacles and always kept hope!\nRemember that hope is the light in the darkness", 200,350);
      player.vel.x = 0;
      player.vel.y = 0;
    }
    else if(player.y < 20 && score < 6) {
      player.y = 20;
    }
  }

  
}

/* Handle button clicks */
function mousePressed() {
  if (screen == 0) {
    // Play button: centered at (290, 330), size 130x70
    if (mouseX >= 225 && mouseX <= 355 && mouseY >= 295 && mouseY <= 365) {
      screen = 2;
      playScreenAssets();
      cnv.elt.focus();
    }
    // Directions button: centered at (110, 330), size 130x70
    else if (mouseX >= 45 && mouseX <= 175 && mouseY >= 295 && mouseY <= 365) {
      directionsScreen();
    }
  }
  else if (screen == 1) {
    // Back button: centered at (300, 380), size 120x60
    if (mouseX >= 240 && mouseX <= 360 && mouseY >= 350 && mouseY <= 410) {
      screen = 0;
      backButton.pos = {x: -900, y: -900};
      homeScreen();
    }
  }
}

/* functions */
function restart() {
  score = 0;
  //shards
  shard1.pos = {x: 50, y: 40};
  shard2.pos = {x: 150, y: 350};
  shard3.pos = {x: 290, y: 350};
  shard4.pos = {x: 360, y: 210};
  shard5.pos = {x: 110, y: 160};
  shard6.pos = {x: 360, y: 90};

  //enemies
  enemy1.pos = {x: 40, y: 350};
  enemy2.pos = {x: 293, y: 290};

  //player
  player.pos = {x: 222, y: 370};
}

function homeScreen() {
  background(255);

  //remove old button sprites before creating new ones
  if (playButton) playButton.remove();
  if (directionsButton) directionsButton.remove();
  if (backButton) backButton.remove();

  //create buttons
  textSize(25);
  playButton = new Sprite(290,330,130,70);
  playButton.collider = "k";
  playButton.text = "play";
  playButton.color = color(180, 172, 227);
  
  directionsButton = new Sprite(110,330,130,70);
  directionsButton.collider = "k";
  directionsButton.text = "directions";
  directionsButton.color = color(180, 172, 227);
  
  backButton = new Sprite(-900,-900,120,60);
  backButton.collider = "k";
  backButton.text = "back";
  backButton.color = color(180, 172, 227);
}

function directionsScreen() {
  screen = 1;
  playButton.x = -500;
  directionsButton.x = -500;
  backButton.pos = {x: 300, y: 380};
}

function playScreenAssets() {
  playButton.x = -500;
  directionsButton.x = -500;

  strokeWeight(8);
  
  //create background
  backgroundImg.resize(400,390);
  backgroundImg = new Sprite(backgroundImg,200,200,400,400);
  backgroundImg.collider = "none";
  
  //Create player sprite
  playerImage.resize(50,0);
  player = new Sprite(playerImage,220, 370, 40, 40);
  player.rotationLock = true;

  //Create the maze
  walls = new Group();
  walls.color = color(255);
  walls.collider = "s";

  new walls.Sprite(95, 10, 150, 5); // upper wall left
  new walls.Sprite(320, 10, 150, 5); // upper wall right
  new walls.Sprite(10, 200, 5, 385); //left wall
  new walls.Sprite(102, 390, 170, 5); //bottom wall left
  new walls.Sprite(332, 390, 150, 5); //bottom wall right
  new walls.Sprite(395, 200, 5, 380); //right wall
  new walls.Sprite(75, 350, 5, 60);//bottom left vert
  new walls.Sprite(185, 350, 5, 60); //left entrance
  new walls.Sprite(260, 320, 5, 135); //right entrance
  new walls.Sprite(325, 350, 5, 60); //right of right entrance
  new walls.Sprite(160, 310, 55, 5); //1 horiz
  new walls.Sprite(235, 245, 55, 5); //2 horiz 2
  new walls.Sprite(130, 282, 5, 60); //1 vert
  new walls.Sprite(105, 250, 55, 5); //2 horiz 1
  new walls.Sprite(355, 250, 60, 5); //2 horiz 3
  new walls.Sprite(198, 217, 5, 60); //2 vert 1
  new walls.Sprite(135, 190, 115, 5); //3 horiz
  new walls.Sprite(80, 160, 5, 60); //3 vert 1
  new walls.Sprite(255, 160, 5, 50); //3 vert 2
  new walls.Sprite(167, 130, 180, 5); //4 horiz 1
  new walls.Sprite(327, 225, 5, 50); //2 vert 2
  new walls.Sprite(355, 130, 60, 5); //4 horiz 2
  new walls.Sprite(327, 100, 5, 60); //4 vert
  new walls.Sprite(248, 40, 5, 50); //exit right wall
  new walls.Sprite(168, 40, 5, 50); //exit left wall
  new walls.Sprite(50, 70, 60, 5); //5 horiz 

  //create shards
  shardImg.resize(40,0);
  shard1 = new Sprite(shardImg,50, 40, 30);
  shard1.collider = "k";
  shard2 = new Sprite(shardImg,150, 350, 30);
  shard2.collider = "k";
  shard3 = new Sprite(shardImg,290, 350, 30);
  shard3.collider = "k";
  shard4 = new Sprite(shardImg,360, 210, 30);
  shard4.collider = "k";
  shard5 = new Sprite(shardImg,110, 160, 30);
  shard5.collider = "k";
  shard6 = new Sprite(shardImg,360, 90, 30);
  shard6.collider = "k";

  //create enemies
  enemyImg.resize(40,0);
  enemy1 = new Sprite(enemyImg,40,350,30,30);
  enemy1.collider = "k";
  enemy1.velocity.y = -1;
  
  enemy2 = new Sprite(enemyImg,293,290,30,30);
  enemy2.collider = "k";
  enemy2.velocity.y = -1;
}
