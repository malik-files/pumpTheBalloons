let port;
let connectBtn;
let rocketPositionX = 350;
let rocketPositionY = 700;
let increaseAmount = 0;
let balloonSize = 40;
let balloonsPopped = 0;
let startTime;
let rectangleY;
let rectangleHeight;
let gameOver = false;
let endTime;
let end = 0;
let startGame = false;

//This function stores all the other elements of the scene excluding the background
function backgroundScene() {
    
  stroke('yellow')
  fill('blue')
  circle( 25, 0, 200);
  circle(225, 0, 200);
  circle(425, 0, 200);
  circle(625, 0, 200);
  circle(825, 0, 200);
  
  stroke('blue');
  fill('yellow');
  circle( 25, 0, 100);
  circle(125, 0, 100);
  circle(225, 0, 100);
  circle(325, 0, 100);
  circle(425, 0, 100);
  circle(525, 0, 100);
  circle(625, 0, 100);
  circle(725, 0, 100);
  circle(825, 0, 100);
  
  
  //draw table
  fill('brown')
  quad(15, 400, 600, 400, 585, 500, 0, 500)
  
  //Add instructions
  textAlign(LEFT);
  textSize(11);
  fill(255);
  stroke("brown");
  strokeWeight(1);
  text("Instructions to play the game:\n- To start the game, click Button A and start shaking to pump the balloon upon seeing shake.\n- Pop as many balloons as you can in your allotted 60 seconds.\n- Some balloons need a bit more air than others.\n- At the end, see your score on the Micro:bit, but if you miss it press Button B.", 15, 430)
  
  //Add balloons to the scene 
  textSize(40);
  text('🎈', 550, 450);
  textSize(40);
  text('🎈', 525, 450);
  textSize(40);
  text('🎈', 537.5, 450);
  textSize(40);
  text('🎈', 510, 450);
  textSize(40);
  text('🎈', 530, 430);
  textSize(40);
  text('🎈', 550, 430);
  textSize(40);
  text('🎈', 500, 430);
  textSize(40);
  text('🎈', 490, 450);
}


function reset() {
  end = 0;
  startTime = second();
  frameRate(24);
  createCanvas(600, 500);
  //Light sky blue colour gotten from source: https://www.colorhexa.com/87cefa
  background(135, 206, 250);
  //frameRate(30);
  
  backgroundScene();

  //let sendBtn = createButton("Send hello");
  //sendBtn.mousePressed(sendBtnClick);

  increaseAmount = 0;
  balloonSize = 40;
  balloonsPopped = 0;
  time = 0.0;
  rectangleY = 270;
  rectangleHeight = 10;
  gameOver = false;
}

function setup() {
  
  reset();

  port = createSerial();
  connectBtn = createButton("Connect to Micro:bit");
  connectBtn.mousePressed(connectBtnClick);

  // in setup, we can open ports we have used previously
  // without user interaction
  let usedPorts = usedSerialPorts();
  if (usedPorts.length > 0) {
    //chnaged baud rate as data was getting lost
    port.open(usedPorts[0], 115200);
    connectBtn.html("Disconnect");
    //connectBtn.hide();
  }
}





function draw() {
  
  endTime = second();
  background(135, 206, 250);
  //Draw main balloon
  textSize(balloonSize);
  
  //text('🎈', 300 - (increaseAmount*2), 250 + (increaseAmount*2));
  textAlign(CENTER);
  text('🎈', width/2, height/2);
  

  
  // reads in complete lines and get's the amount of energy exerted
  let str = port.readUntil("\n");
  if (str.length > 0) {
    console.log(str);
    if (str.includes("p")) {
      balloonsPopped += 1;
      textSize(balloonSize);
      textAlign(CENTER);
      //text('💥',  300 - (increaseAmount*2), 250 + (increaseAmount*2));
      text('💥', width/2, height/2);
      balloonSize = 40;
      rectangleY -= 5;
      rectangleHeight +=5
    } else if (str.includes("r")) {
      reset();
      startGame = true;
    } else if (str.includes("g")) {
      kill();
    } else if (startGame == true) {
      //startGame = true; // this is included incase there is a reset issue
      //gameOver = false;
      increaseAmount = Math.max(Math.floor(str.match(/[0-9]*[.]?[0-9]*/)), 0);
      balloonSize = balloonSize + (increaseAmount*10);
    }
  }
  rectMode(CORNER);
  rect(10,rectangleY,80, rectangleHeight);
  textSize(20);
  textAlign(LEFT);
  text("Balloons \nPopped", 10, 300);
  //text("Balloons \nPopped: " + balloonsPopped, 10, 250)
  
  if (startGame == true) {
    var lapsedTime = 0;
    if (endTime >= startTime) {
      lapsedTime = 60 - endTime + startTime;
      if (lapsedTime == 60 && end == 1) {
        kill();
      } else if (lapsedTime == 1) {
          end = 1;
      }
      
      
    } else {
        lapsedTime = startTime - endTime;
        if (lapsedTime == 1) {
          end = 1;
        }
      }

    //Time is only visible when the game has been started
    //port.write(lapsedTime + "\n");
    textSize(20);
    textAlign(LEFT);
    text("Time:\n" + lapsedTime, 500, 200);
  }

  

  
  backgroundScene();

  if (gameOver == true) {
    startGame = false;
    rectMode(CENTER);
    fill('red');
    rect(width/2,height/2,300,200)
    textSize(25);
    fill(255)
    textAlign(CENTER);
    text("Game Over!\nCheck Micro:bit for Score\nor Press Button B", width/2, height/2);
    end = 1;
  }
}

function kill() {
  end = 1;
  gameOver = true;
  startGame = false; 
  port.write('kill\n');
}

function connectBtnClick() {
  if (connectBtn.html() != "Disconnect") {
    port.open("MicroPython", 115200);
    connectBtn.html("Disconnect");
    //connectBtn.hide();
  } else {
    port.close();
    connectBtn.html("Connect to Micro:bit");
  }
}

function sendBtnClick() {
  port.println("Hello from p5.js");
}