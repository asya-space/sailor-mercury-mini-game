import { ctx } from '../utils/canvas.js';
import { GROUND_Y } from '../constants.js';
import { cameraX } from '../game/camera.js';
import { basic } from '../../assets/images.js';

const ground = [];
/* const holes = [
        {x: 990, w: 50, h:10},
        {x: 2650, w: 50, h:10},
        {x: 4250, w: 50, h:10}
    ]; */

function drawHoleHints() {
    holes.forEach(hole => {
        ctx.save();

        ctx.globalAlpha = 0.25;
        ctx.fillStyle = '#8b12e1';

        ctx.fillRect(
            hole.x - cameraX,
            GROUND_Y,
            hole.w,
            10
        );

        ctx.restore();
    });
}

const createGround = () => {
    ground.length = 0;
    ground.push(
        { x: 0, y: GROUND_Y, w: 950, h: 45 },
        { x: 1300, y: GROUND_Y, w: 1355, h: 45 },
        { x: 2900, y: GROUND_Y, w: 1350, h: 45 },
        { x: 4500, y: GROUND_Y, w: 1000, h: 45 }
    );
};

function drawGround() {
   const tileSize = 45;
   ground.forEach(segment => {
        for (let x = segment.x; x < segment.x + segment.w; x += tileSize) {
            ctx.drawImage(basic, x - cameraX, GROUND_Y, tileSize, tileSize);
        };

        // drawHoleHints();
   });
}

export { createGround, drawGround, ground }
