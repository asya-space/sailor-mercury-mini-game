import '../scss/main.scss'
import { images } from '../assets/images.js';
import { preload } from './utils/preload.js';
import { createGround } from './world/ground.js';
import { createPlatforms } from './world/platforms.js';
import { createEnemy } from './enemies/createEnemies.js';
import { initStarsBackground } from './starsBackground.js';
import { gameLoop } from './game/loop.js';
import './game/input.js';

let gameRunning = false;
// how to follow by state of the game

initStarsBackground();
function initGame() {
        preload(images, () => {
        createGround();
        createGround();
        createPlatforms();
        createEnemy();
        gameLoop();
    });
};
initGame();
