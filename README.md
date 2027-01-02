# Flappy Bird Game

A simple Flappy Bird clone built with HTML, CSS, and JavaScript.

<img src="docs/screenshot.png" width="240" alt="The bird flying between green pipes, with the score in the top left corner">

## How to Play

- Press the spacebar, click or tap to make the bird flap and avoid the pipes.
- Press P or the button in the top right corner to pause. The game also pauses when you switch to another tab.
- Try to get the highest score possible!

## How to Run

1. Clone or download this repository.
2. Open `index.html` in your web browser.
3. Enjoy the game!

## Features

- Classic Flappy Bird gameplay
- Score, and a best score that is remembered in the browser
- Pipes get faster and the gaps smaller as your score grows
- Same speed on every screen refresh rate
- Fits phone screens

## Tests

The collision, scoring and difficulty rules are in `gamelogic.js`. With Node.js 20 or newer:

```bash
node --test
```

They also run on GitHub after every push.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## License

This project is for educational purposes. Flappy Bird is a trademark of .GEARS.