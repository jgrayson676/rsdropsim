const { mean, sortBy } = require('lodash');

const parse = (nums = []) => {
    const length = nums.length;
    if (length === 0) return undefined;
    const sortedNums = sortBy(nums);
    return {
        average: mean(sortedNums),
        '20thPercentile': sortedNums[Math.round(length * .2)],
        median: sortedNums[Math.round(length * .5)],
        '80thPercentile': sortedNums[Math.round(length * .8)],
    }
}

module.exports = {
    parse
}
