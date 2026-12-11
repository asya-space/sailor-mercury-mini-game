import { hero } from './hero.js';
import { WORLD_WIDTH, WORLD_HEIGHT } from '../utils/canvas.js';
import { GRAVITY, GROUND_Y } from '../constants.js';
import { platforms } from '../world/platforms.js';
import { ground } from '../world/ground.js';

import { enemies } from '../enemies/createEnemies.js';
import { boss } from '../boss/boss.js';
import { resolveCollisions } from '../game/resolveCollisions.js';
import { collidingWithArea } from '../utils/functions.js';

export function updateHero() {
    if (!hero.alive) return;
    hero.x += hero.velocityX;

    // borders by X-asix
    if (hero.x < 0) hero.x = 0;
    if (hero.x + hero.w > WORLD_WIDTH) hero.x = WORLD_WIDTH - hero.w;
    
    // borders by Y-asix
    if (hero.y < 0) hero.y = 0;
    if (hero.y + hero.h > WORLD_HEIGHT) hero.y = WORLD_HEIGHT - hero.h;
    
    hero.velocityY += GRAVITY;
    hero.y += hero.velocityY;

    if (hero.hitTimer > 0) {
        hero.hitTimer--;
    }

    // collisions hero with platforms
    collidingWithArea(ground, hero);
    collidingWithArea(platforms, hero);

    // collisions hero with enemies
    for (const enemy of enemies) {
        resolveCollisions(hero, enemy);
    };
    resolveCollisions(hero, boss);
}