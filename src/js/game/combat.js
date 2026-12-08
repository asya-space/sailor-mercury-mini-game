import { heroProjectiles } from '../hero/heroAttack';
import { enemies } from '../enemies/createEnemies';
import { spawnParticles } from '../effects/particles';
import { removeItem } from '../utils/functions';
import { spawnHeroDeath } from '../effects/particles';
import { boss } from '../boss/boss';

function enemiesTakeDamage() {
    const ballsToRemove = [],
          deadEnemies = [];

    const projectileHitsTarget = (ball, target) =>
        ball.x + 6 > target.x
        && ball.x - 6 < target.x + target.w
        && ball.y + 6 > target.y
        && ball.y - 6 < target.h + target.y;

    heroProjectiles.forEach(ball => {
        for (const enemy of enemies) {
            if (projectileHitsTarget(ball, enemy)) {
                enemy.hp -= ball.damage;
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

        if (projectileHitsTarget(ball, boss)) {
            boss.hp -= Math.ceil(ball.damage / 5); // good. that's enough difficult
            ballsToRemove.push(ball);
            if (boss.hp <= 0) {
                boss.alive = false;
                deadEnemies.push(boss);
            }
        }
    });

    console.log(boss.hp);
    removeItem(ballsToRemove, heroProjectiles); // delete used hero's balls
    removeItem(deadEnemies, enemies, boss);     // delete death enemies
};

// enemies attacking
function heroTakesDamage(projectiles, hero) {
    const attackToRemove = [];
    projectiles.forEach(attack => {
        if (attack.x < hero.x + hero.w
            && attack.x + attack.w > hero.x
            && attack.y < hero.y + hero.h
            && attack.y + attack.h > hero.y) {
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