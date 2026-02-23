const { pullAt } = require('lodash');
const dropTable = require('./tables/hydra');
const { parse } = require('./stats');

let sumOfRates = 0;
const consolidatedTable = dropTable.map((item) => {
    const max = sumOfRates + item.rarity;
    const min = sumOfRates;
    sumOfRates += item.rarity;
    return { name: item.name, min, max };
});

const rollTable = (table) => {
    const roll = Math.random();
    return table.find((item) => {
        return roll >= item.min && roll < item.max;
    })?.name || 'nothing';
};

const farmBoss = (goal = []) => {
    let kc = 0
    while (goal.length > 0) {
        const drop = rollTable(consolidatedTable);
        const i = goal.indexOf(drop);
        if (i > -1) pullAt(goal, i);
        kc++;
    }
    return kc;
}

const kcs = [];
for(let i = 0; i < 9999; i++) {
    const goal = ['hydra leather', 'hydra\'s claw'];
    kcs.push(farmBoss(goal));
}
console.log(parse(kcs))
