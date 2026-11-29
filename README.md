# Pump The Balloons

![Image showing the balloon at the start and end of game and the pop image](pumpTheBalloonsImage.png)

Pump The Balloons is an interactive physical computing game built for a Tangible & Physical Computing practical at the University of St Andrews. The player holds a BBC Micro:bit and shakes it to "pump" a virtual balloon shown on screen, trying to pop as many balloons as possible in 60 seconds. Harder shakes inflate the balloon faster, and each balloon has a randomly assigned popping point. When one pops, the controller plays a sound and shows an explosion on its LED display, while the screen shows an explosion over the balloon before a new one appears. The game ends when the timer runs out, and the player can check their score with a button press on the controller.

The system is split across three parts. A hand-held Micro:bit (battery powered, programmed in Python) reads its accelerometer, maps shake strength onto three intensity levels, and sends the data over radio. A second Micro:bit, plugged into the computer by USB, receives those radio messages and passes them over Web Serial to a p5.js interface (JavaScript) that handles the graphics, timer and game logic. The main engineering challenges were an unreliable serial connection, which I handled by sending repeated characters and checking for them on receipt, and keeping the timers on the controller and screen in sync, which I solved with two-way "end game" flags. I also worked on keeping the balloon animation smooth as it grows. The repository includes the p5.js sketch, the Python code for both Micro:bits (as PDFs), the compiled .hex files to flash onto them, and setup steps for running the game.

README

This Folder contains:
- The p5.js game folder which can be uploaded to p5.js for use.
- The hex code and pdf of the python code for Micro:bit A (the hand-held controller).
- The hex code and pdf of the python code for Micro:bit B (second Micro:bit) which acts as a middle man for Micro:bit A and the p5.js code.

To run these, 
- Load the p5.js code unto p5.js
- Load the respective hex code for the Micro:bits on to two Micro:bits.
- Upon both of Micro:bit's being loaded with code, remove Micro:bit A and plug it into a battery. Keep Micro:bit B plugged into the system.
- Connect Micro:bit B to the p5.js interface (make sure p5.js is running by clicking the pay button). For p5.js also turn on auto refresh.
- Use Micro:bit A to play the game by pression Button A to start the game and shaking the Micro:bit to inflate the baloons.
- To check score at the end, press Button B.
