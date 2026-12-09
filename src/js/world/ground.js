import { canvas, WORLD_WIDTH, ctx } from '../utils/canvas.js';
import { GROUND_Y } from '../constants.js';
import { cameraX } from '../game/camera.js';
import { basic } from '../../assets/images.js';

const ground = [];

export const createGround = () => {
    ground.length = 0;
    ground.push(
        { x: 0, y: GROUND_Y, w: 1000, h: 45},
        { x: 1300, y: GROUND_Y, w: 1400, h: 45 },
        { x: 2900, y: GROUND_Y, w: 500, h: 45 },
        { x: 3400, y: GROUND_Y, w: 900, h: 45 },
        { x: 4500, y: GROUND_Y, w: 1000, h: 45}
    );
};

export function drawGround() {
   const tileSize = 45;
   ground.forEach(segment => {
        for (let x = segment.x; x < segment.x + segment.w; x += tileSize) {
            ctx.drawImage(basic, x - cameraX, GROUND_Y, tileSize, tileSize);
        }
   });
}
