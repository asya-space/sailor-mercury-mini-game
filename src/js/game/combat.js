import { heroProjectiles } from '../hero/heroAttack';
import { enemies } from '../enemies/createEnemies';
import { spawnParticles, spawnHeroDeath } from '../effects/particles';
import { removeItem, isColliding } from '../utils/functions';

import { boss } from '../boss/boss';

function enemiesTakeDamage() {
    const ballsToRemove = [],
          deadEnemies = [];

    heroProjectiles.forEach(ball => {
        for (const enemy of enemies) {
            if (isColliding(ball, enemy)) {
                enemy.hp -= ball.damage - enemy.damage;
                enemy.hpBarTimer = 100;
                ballsToRemove.push(ball);
                
                if (enemy.hp <= 0) {
                    enemy.alive = false;
                    spawnParticles(             // x, y, color, count, speed
                        enemy.x + enemy.w / 2,
                        enemy.y + enemy.h / 2,
                        enemy.deathColor,
                        15,
                        2
                    );
                    deadEnemies.push(enemy);
                };

                break;                          // one ball hit enemy - ok. that's all, look at the next ball
            };
        };

        if (boss.hp > 0 && isColliding(ball, boss)) {
            boss.hp -= ball.damage * 0.1; // good. that's enough difficult
            ballsToRemove.push(ball);
            if (boss.hp <= 0) {
                boss.alive = false;
                spawnParticles(             // x, y, color, count, speed
                        boss.x + boss.w / 2,
                        boss.y + boss.h / 2,
                        boss.deathColor,
                        15,
                        2
                );
                deadEnemies.push(boss);
            }
        }
    });

    removeItem(ballsToRemove, heroProjectiles); // delete used hero's balls
    removeItem(deadEnemies, enemies, boss);     // delete death enemies
};

// enemies attacking
function heroTakesDamage(projectiles, hero) {
    const attackToRemove = [];
    projectiles.forEach(attack => {
        if (isColliding(attack, hero)) {
                hero.hitTimer = 30;
                hero.hp -= attack.damage;
                if (hero.hp <= 0 && hero.alive) {
                    hero.alive = false;
                    spawnHeroDeath(hero);
                };
                attackToRemove.push(attack);
            };
    });
    removeItem(attackToRemove, projectiles);
};
export { enemiesTakeDamage, heroTakesDamage };