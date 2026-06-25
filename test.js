/*const readline = require('readline')
const r1 =readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

    

const array =[];

function findModeWithYourLogic(arr) {
  if (arr.length === 0) return "Array is empty";

  // 1. Sort the array (ascending order)
  const sorted = [...arr].sort((a, b) => a - b);

  // 2. Group identical elements together
  const groups = [];
  let currentGroup = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      currentGroup.push(sorted[i]); // Same element, add to current group
    } else {
      groups.push(currentGroup);    // New element, save old group...
      currentGroup = [sorted[i]];   // ...and start a new one
    }
  }
  groups.push(currentGroup); // Don't forget to push the very last group!

  // 3. Count elements of each group to find the highest occurrence
  let maxCount = 0;
  let modes = [];

  groups.forEach(group => {
    const groupLength = group.length;
    const groupValue = group[0];

    if (groupLength > maxCount) {
      maxCount = groupLength;
      modes = [groupValue]; // Found a higher count, reset the modes array
    } else if (groupLength === maxCount) {
      modes.push(groupValue); // It's a tie, add to multiple modes
    }
  });

  // Handle case where all elements appear equally (no true mode)
  if (modes.length === groups.length && maxCount === 1) {
    return "No mode";
  }

  return modes.length === 1 ? modes[0] : modes;
}

console.log("The mode is:", findModeWithYourLogic(array)); 
 Output: The mode is: */
