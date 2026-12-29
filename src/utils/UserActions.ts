import {Engine} from "../Engine.";
import {MousePosition} from "../types/types";
import {Enemy} from "../objects/Enemy";

export const calculateMousePos = (evt: any): MousePosition => {
	const rect = Engine.getCanvas().getBoundingClientRect();
	const root = document.documentElement;
	const mouseX = evt.clientX - rect.left - root.scrollLeft;
	const mouseY = evt.clientY - rect.top - root.scrollTop;

	return {
		x:mouseX,
		y:mouseY
	};
}

export const collideBulletsEnemies = () => {
	const listEnemy = Engine.getEnemyList();
	const listBullets = Engine.getBulletList();

	for (let i = 0; i < listEnemy.length; i++) {
		for (let j = listBullets.length - 1; j >= 0; j--) {
				const ex = listEnemy[i].px + listEnemy[i].sizeX / 2;
				const ey = listEnemy[i].py + listEnemy[i].sizeY / 2;

				const bx = listBullets[j].px + listBullets[j].sizeX / 2;
				const by = listBullets[j].py + listBullets[j].sizeY / 2;

				const rx = (listEnemy[i].sizeX + listBullets[j].sizeY) / 2;
				const ry = (listEnemy[i].sizeY + listBullets[j].sizeY) / 2;

				 //collision happens
				if(Math.abs(ex - bx) < rx &&
				   Math.abs(ey - by) < ry) {
						listEnemy[i].hp.value -= listBullets[j].dmg;

						// add bullet de-buff
						listEnemy[i].addEffect({effect: listBullets[j].effect,
												duration: listBullets[j].effectDuration,
												damage: listBullets[j].dmg,
											});
						listBullets.splice(j,1);
						break;
				}
		}
	}
}

export const collideAlliesEnemies = () => {
	const listEnemy = Engine.getEnemyList();
	const listAlly = Engine.getAllyList();

 	for (let i = 0; i < listEnemy.length; i++) {
 		for (let j = listAlly.length - 1; j >= 0; j--) {
 				const ex = listEnemy[i].px + listEnemy[i].sizeX / 2;
 				const ey = listEnemy[i].py + listEnemy[i].sizeY / 2;

 				const bx = listAlly[j].px + listAlly[j].sizeX / 2;
 				const by = listAlly[j].py + listAlly[j].sizeY / 2;

 				const rx = (listEnemy[i].sizeX + listAlly[j].sizeY - 60) / 2;
 				const ry = (listEnemy[i].sizeY + listAlly[j].sizeY - 30) / 2;

 				if (Math.abs(ex - bx) < rx && Math.abs(ey - by) < ry) {
 						listEnemy[i].hp.value -= listAlly[j].damage;
 						listAlly[j].hp = -1;
 						listAlly.splice(j,1);
 				}
 		}
 	}
 }

export const collideTrapsEnemies = () => {
	const listEnemy: Enemy[] = Engine.getEnemyList();
	const listTraps = Engine.getTrapList();

    for (let i = 0; i < listEnemy.length; i++) {
        for (let j = 0; j < listTraps.length; j++) {
            const ex = listEnemy[i].px + listEnemy[i].sizeX / 2;
            const ey = listEnemy[i].py + listEnemy[i].sizeY / 2;

            const bx = listTraps[j].px + listTraps[j].sizeX / 2;
            const by = listTraps[j].py + listTraps[j].sizeY / 2;

            const rx = (listEnemy[i].sizeX + listTraps[j].sizeX - 80) / 2;
            const ry = (listEnemy[i].sizeY + listTraps[j].sizeY - 20) / 2;

            if (listTraps[j].enemies.includes(listEnemy[i]) === false &&
                         listTraps[j].enemies.length < listTraps[j].numberOfEnemies) {
                 //collision happens
                if(Math.abs(ex - bx) < rx &&
                   Math.abs(ey - by) < ry) {
                        listEnemy[i].addEffect({
                            effect: listTraps[j].effect,
                            duration: listTraps[j].effectDuration,
                            damage: listTraps[j].damage,
                        });
                     listTraps[j].enemies.push(listEnemy[i]);
                }
            }
		}
	}
}

export const checkIfAllyOnFinalCp = (): void => {
	const listAlly = Engine.getAllyList();
	const checkPoints = Engine.getMap().checkPoints;
	const finalCp = checkPoints[checkPoints.length - 1];
	for (let i = listAlly.length - 1; i >= 0; i--) {
		if (Math.abs(listAlly[i].px - finalCp.x) < listAlly[i].sizeX &&
			Math.abs(listAlly[i].py - finalCp.y) < listAlly[i].sizeY) {
			listAlly.splice(i, 1);
		}
	}
}

export const eraseEnemies = (): void => {
	const listEnemy = Engine.getEnemyList();

	for (let i = listEnemy.length - 1; i >= 0; i--) {
		if (listEnemy[i].hp.value <= 0) {
			listEnemy[i].applySoundLogic();
			Engine.addMoney(listEnemy[i].bounty);
			listEnemy.splice(i,1);
		}
	}
}

export const eraseTraps = () => {
	const listTraps = Engine.getTrapList();

	for(let i = listTraps.length - 1; i >= 0; i--) {
		if(listTraps[i].enemies.length === listTraps[i].numberOfEnemies) {
			listTraps.splice(i,1);
		}
	}
}

export const eraseAllies = () => {
	const listAlly = Engine.getAllyList();

	for(let i = listAlly.length - 1; i >= 0; i--) {
		if(listAlly[i].hp <= 0) {
			listAlly.splice(i, 1);
		}
	}
}

//Collission between enemies and base
export const collideEnemiesBase = () => {
	//the last Checkpoint will be inside the base
	const baseCp = Engine.getMap().checkPoints[Engine.getMap().checkPoints.length - 1];

	//the checkpoint middle coordinates
	const bx = baseCp.x + baseCp.size/2;
	const by = baseCp.y + baseCp.size/2;

	const listEnemy: Enemy[] = Engine.getEnemyList();
	for (let i = listEnemy.length - 1; i >= 0; i--) {
		const ex = listEnemy[i].px + listEnemy[i].sizeX / 2;
		const ey = listEnemy[i].py + listEnemy[i].sizeY / 2;

		const rx = (listEnemy[i].sizeX + baseCp.size) / 2;
		const ry = (listEnemy[i].sizeY + baseCp.size) / 2;


		if(Math.abs(ex - bx) < rx &&
		   Math.abs(ey - by) < ry) {
		   		Engine.getBase().hp.value -= listEnemy[i].dmg;
				listEnemy.splice(i,1);
		}
	}

	if (Engine.getBase().hp.value <= 0) {
		Engine.getGameStateSystem().loseGame();
	}
};

