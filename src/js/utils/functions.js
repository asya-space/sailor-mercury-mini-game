import { hero } from '../hero/hero.js';

import { ctx } from './canvas.js';
import { cameraX } from '../game/camera.js';

// delete elements from array after attack or when the enemy was died
function removeItem(array, array2) {
    array.forEach(el => {
        const index = array2.indexOf(el);
        if (index !== -1) {
            array2.splice(index, 1);
        };
    });
};
// balls attacks
function drawBalls(x, y, glowColor, color) {

    //if (hero.cooldown <= 0) return;
    const highlightX = x - cameraX - 2,
          highlightY = y - 2,
          highlightRadius = 2;
    ctx.save();
    ctx.shadowBlur = 18;
    ctx.shadowColor = glowColor;

    ctx.beginPath();
    ctx.arc(x - cameraX, y, 6, 0, Math.PI * 2);

    ctx.fillStyle = color;
    ctx.fill();

    // white light on the ball
    ctx.beginPath();
    ctx.arc(highlightX, highlightY, highlightRadius, 0, Math.PI * highlightRadius);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.restore();
};

function spawnAttacks(array, character, direction) {
    direction ??= getTargetHeroX() > character.x ? 1 : -1;
    array.push({
        x: (direction === 1) ? (character.x + character.w - 10) : (character.x + 10),
        y: character.y + 25,
        w: 12, 
        h: 12,
        speed: 8 * direction,
        damage: 10,
        color1: character.color1,
        color2: character.color2
    });
};

// center of hero + stars-attacks (redMonster, purpleMonster)

function getTargetHeroX() {
    return hero.x + hero.w / 2;
};

function getTargetHeroY() {
    return hero.y + hero.h / 2;
};

function weaponStartX(enemy) {
    return (enemy.direction === 1) ? (enemy.x + enemy.weaponOffsetX)
            : (enemy.x + enemy.w - enemy.weaponOffsetX);
};

function weaponStartY(enemy) {
    return enemy.y + enemy.weaponOffsetY;
};

// no needs to use curly breaks
const isColliding = (a, b) =>
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y;

function collidingWithArea(area, hero) {
    area.forEach((section) => {
        const collisionWithPlatform = 
            hero.x < section.x + section.w 
            && hero.x + hero.w > section.x 
            && hero.y + hero.h >= section.y 
            && hero.y + hero.h <= section.y + hero.velocityY;

        if (hero.velocityY > 0 && collisionWithPlatform) {
            hero.y = section.y - hero.h;
            hero.velocityY = 0;
            hero.onGround = true;
        }; 
    });
}

function drawStar(ctx, x, y, radius) {
    ctx.beginPath();

    for (let i = 0; i < 5; i++) {
        const outerAngle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        const innerAngle = outerAngle + Math.PI / 5;

        const outerX = x + Math.cos(outerAngle) * radius;
        const outerY = y + Math.sin(outerAngle) * radius;

        const innerX = x + Math.cos(innerAngle) * radius * 0.4;
        const innerY = y + Math.sin(innerAngle) * radius * 0.4;

        if (i === 0) {
            ctx.moveTo(outerX, outerY);
        } else {
            ctx.lineTo(outerX, outerY);
        }

        ctx.lineTo(innerX, innerY);
    }

    ctx.closePath();
    ctx.fill();
}

export { 
    drawBalls, 
    spawnAttacks, 
    getTargetHeroX, 
    getTargetHeroY, 
    weaponStartX, 
    weaponStartY,
    isColliding,
    removeItem,
    collidingWithArea,
    drawStar
}