export interface LodashExample {
  id: string;
  category: string;
  name: string;
  description: string;
  code: string;
}

export const lodashCategories = [
  'Array',
  'Collection',
  'Date',
  'Function',
  'Lang',
  'Math',
  'Number',
  'Object',
  'String',
  'Util',
  'Seq'
];

export const lodashExamples: LodashExample[] = [
  // Array Methods
  {
    id: 'chunk',
    category: 'Array',
    name: '_.chunk',
    description: 'Creates an array of elements split into groups the length of size',
    code: `const array = ['a', 'b', 'c', 'd', 'e', 'f'];
const chunked = _.chunk(array, 2);

console.log('Original:', array);
console.log('Chunked by 2:', chunked);
// Output: [['a', 'b'], ['c', 'd'], ['e', 'f']]

const chunked3 = _.chunk(array, 3);
console.log('Chunked by 3:', chunked3);
// Output: [['a', 'b', 'c'], ['d', 'e', 'f']]

return chunked;`
  },
  {
    id: 'compact',
    category: 'Array',
    name: '_.compact',
    description: 'Creates an array with all falsey values removed',
    code: `const array = [0, 1, false, 2, '', 3, null, undefined, NaN];
const compacted = _.compact(array);

console.log('Original:', array);
console.log('Compacted:', compacted);
// Removes: false, null, 0, "", undefined, NaN

return compacted;`
  },
  {
    id: 'concat',
    category: 'Array',
    name: '_.concat',
    description: 'Creates a new array concatenating array with any additional arrays and/or values',
    code: `const array = [1];
const result = _.concat(array, 2, [3], [[4]]);

console.log('Original:', array);
console.log('Concatenated:', result);

return result;`
  },
  {
    id: 'difference',
    category: 'Array',
    name: '_.difference',
    description: 'Creates an array of values not included in the other given arrays',
    code: `const array1 = [2, 1, 3, 4];
const array2 = [2, 3];
const diff = _.difference(array1, array2);

console.log('Array 1:', array1);
console.log('Array 2:', array2);
console.log('Difference:', diff);
// Output: [1, 4]

return diff;`
  },
  {
    id: 'drop',
    category: 'Array',
    name: '_.drop',
    description: 'Creates a slice of array with n elements dropped from the beginning',
    code: `const array = [1, 2, 3, 4, 5];
const dropped1 = _.drop(array);
const dropped2 = _.drop(array, 2);
const dropped3 = _.drop(array, 5);

console.log('Original:', array);
console.log('Drop 1 (default):', dropped1);
console.log('Drop 2:', dropped2);
console.log('Drop 5:', dropped3);

return dropped2;`
  },
  {
    id: 'fill',
    category: 'Array',
    name: '_.fill',
    description: 'Fills elements of array with value from start up to, but not including, end',
    code: `const array = [1, 2, 3, 4, 5];
const filled = _.fill([...array], 'x', 1, 3);

console.log('Original:', array);
console.log('Filled with "x" from index 1 to 3:', filled);

const allFilled = _.fill([...array], '*');
console.log('All filled with "*":', allFilled);

return filled;`
  },
  {
    id: 'findIndex',
    category: 'Array',
    name: '_.findIndex',
    description: 'Returns the index of the first element predicate returns truthy for',
    code: `const users = [
  { user: 'barney', active: false },
  { user: 'fred', active: false },
  { user: 'pebbles', active: true }
];

const index1 = _.findIndex(users, (o) => o.user === 'fred');
const index2 = _.findIndex(users, { active: true });
const index3 = _.findIndex(users, ['active', false]);

console.log('Users:', users);
console.log('Index of fred:', index1);
console.log('Index of first active:', index2);
console.log('Index of first inactive:', index3);

return index2;`
  },
  {
    id: 'flatten',
    category: 'Array',
    name: '_.flatten',
    description: 'Flattens array a single level deep',
    code: `const array = [1, [2, [3, [4]], 5]];
const flattened = _.flatten(array);
const deepFlattened = _.flattenDeep(array);

console.log('Original:', array);
console.log('Flatten (1 level):', flattened);
console.log('Flatten deep (all levels):', deepFlattened);

return { flattened, deepFlattened };`
  },
  {
    id: 'fromPairs',
    category: 'Array',
    name: '_.fromPairs',
    description: 'Returns an object composed from key-value pairs',
    code: `const pairs = [['a', 1], ['b', 2], ['c', 3]];
const object = _.fromPairs(pairs);

console.log('Pairs:', pairs);
console.log('Object:', object);
// Output: { a: 1, b: 2, c: 3 }

return object;`
  },
  {
    id: 'intersection',
    category: 'Array',
    name: '_.intersection',
    description: 'Creates an array of unique values that are included in all given arrays',
    code: `const arr1 = [2, 1, 3, 4];
const arr2 = [1, 2, 5];
const arr3 = [2, 3, 1];
const result = _.intersection(arr1, arr2, arr3);

console.log('Array 1:', arr1);
console.log('Array 2:', arr2);
console.log('Array 3:', arr3);
console.log('Intersection:', result);

return result;`
  },
  {
    id: 'join',
    category: 'Array',
    name: '_.join',
    description: 'Converts all elements in array into a string separated by separator',
    code: `const array = ['a', 'b', 'c'];
const joined1 = _.join(array, '~');
const joined2 = _.join(array, ', ');

console.log('Array:', array);
console.log('Joined with ~:', joined1);
console.log('Joined with comma:', joined2);

return joined1;`
  },
  {
    id: 'pull',
    category: 'Array',
    name: '_.pull',
    description: 'Removes all given values from array',
    code: `const array = ['a', 'b', 'c', 'a', 'b', 'c'];
const result = _.pull([...array], 'a', 'c');

console.log('Original:', array);
console.log('After pulling "a" and "c":', result);

return result;`
  },
  {
    id: 'reverse',
    category: 'Array',
    name: '_.reverse',
    description: 'Reverses array so that the first element becomes the last',
    code: `const array = [1, 2, 3, 4, 5];
const reversed = _.reverse([...array]);

console.log('Original:', array);
console.log('Reversed:', reversed);

return reversed;`
  },
  {
    id: 'sortedUniq',
    category: 'Array',
    name: '_.sortedUniq',
    description: 'Returns the new duplicate free array',
    code: `const array = [1, 1, 2, 2, 3, 3, 4];
const unique = _.sortedUniq(array);

console.log('Original (sorted):', array);
console.log('Unique values:', unique);

return unique;`
  },
  {
    id: 'take',
    category: 'Array',
    name: '_.take',
    description: 'Creates a slice of array with n elements taken from the beginning',
    code: `const array = [1, 2, 3, 4, 5];
const taken1 = _.take(array);
const taken2 = _.take(array, 2);
const taken3 = _.take(array, 5);

console.log('Original:', array);
console.log('Take 1 (default):', taken1);
console.log('Take 2:', taken2);
console.log('Take 5:', taken3);

return taken2;`
  },
  {
    id: 'union',
    category: 'Array',
    name: '_.union',
    description: 'Creates an array of unique values, in order, from all given arrays',
    code: `const arr1 = [2, 1];
const arr2 = [2, 3];
const result = _.union(arr1, arr2);

console.log('Array 1:', arr1);
console.log('Array 2:', arr2);
console.log('Union:', result);

return result;`
  },
  {
    id: 'uniq',
    category: 'Array',
    name: '_.uniq',
    description: 'Creates a duplicate-free version of an array',
    code: `const array = [2, 1, 2, 3, 1, 4, 3];
const unique = _.uniq(array);

console.log('Original:', array);
console.log('Unique:', unique);

return unique;`
  },
  {
    id: 'zip',
    category: 'Array',
    name: '_.zip',
    description: 'Creates an array of grouped elements',
    code: `const arr1 = ['a', 'b', 'c'];
const arr2 = [1, 2, 3];
const arr3 = [true, false, true];
const zipped = _.zip(arr1, arr2, arr3);

console.log('Array 1:', arr1);
console.log('Array 2:', arr2);
console.log('Array 3:', arr3);
console.log('Zipped:', zipped);

return zipped;`
  },
  {
    id: 'zipObject',
    category: 'Array',
    name: '_.zipObject',
    description: 'Returns an object composed from arrays of keys and values',
    code: `const keys = ['a', 'b', 'c'];
const values = [1, 2, 3];
const object = _.zipObject(keys, values);

console.log('Keys:', keys);
console.log('Values:', values);
console.log('Object:', object);

return object;`
  },

  // Collection Methods
  {
    id: 'countBy',
    category: 'Collection',
    name: '_.countBy',
    description: 'Creates an object composed of keys generated from the results of running each element through iteratee',
    code: `const array = [6.1, 4.2, 6.3, 4.4];
const counted = _.countBy(array, Math.floor);

console.log('Array:', array);
console.log('Count by Math.floor:', counted);
// Output: { '4': 2, '6': 2 }

const users = ['alice', 'bob', 'charlie', 'anna'];
const byFirstLetter = _.countBy(users, (name) => name[0]);
console.log('By first letter:', byFirstLetter);

return counted;`
  },
  {
    id: 'every',
    category: 'Collection',
    name: '_.every',
    description: 'Checks if predicate returns truthy for all elements of collection',
    code: `const users = [
  { user: 'barney', age: 36, active: false },
  { user: 'fred', age: 40, active: false }
];

const result1 = _.every(users, { active: false });
const result2 = _.every(users, ['active', false]);
const result3 = _.every(users, (u) => u.age > 30);

console.log('Users:', users);
console.log('All inactive?', result1);
console.log('All inactive (alt)?', result2);
console.log('All age > 30?', result3);

return result1;`
  },
  {
    id: 'filter',
    category: 'Collection',
    name: '_.filter',
    description: 'Iterates over elements, returning an array of all elements predicate returns truthy for',
    code: `const users = [
  { user: 'barney', age: 36, active: true },
  { user: 'fred', age: 40, active: false },
  { user: 'pebbles', age: 1, active: true }
];

const active = _.filter(users, (o) => o.active);
const young = _.filter(users, (o) => o.age < 40);

console.log('Users:', users);
console.log('Active users:', active);
console.log('Young users:', young);

return active;`
  },
  {
    id: 'find',
    category: 'Collection',
    name: '_.find',
    description: 'Returns the first element predicate returns truthy for',
    code: `const users = [
  { user: 'barney', age: 36, active: true },
  { user: 'fred', age: 40, active: false },
  { user: 'pebbles', age: 1, active: true }
];

const found1 = _.find(users, (o) => o.age < 40);
const found2 = _.find(users, { active: false });
const found3 = _.find(users, ['active', true]);

console.log('Users:', users);
console.log('First age < 40:', found1);
console.log('First inactive:', found2);
console.log('First active:', found3);

return found1;`
  },
  {
    id: 'forEach',
    category: 'Collection',
    name: '_.forEach',
    description: 'Iterates over elements of collection invoking iteratee for each element',
    code: `const array = [1, 2, 3, 4];
const results = [];

_.forEach(array, (value) => {
  results.push(value * 2);
  console.log(value, '->', value * 2);
});

console.log('Original:', array);
console.log('Results:', results);

return results;`
  },
  {
    id: 'groupBy',
    category: 'Collection',
    name: '_.groupBy',
    description: 'Creates an object composed of keys generated from the results of running each element through iteratee',
    code: `const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 25 },
  { name: 'David', age: 30 }
];

const grouped = _.groupBy(users, 'age');
console.log('Users:', users);
console.log('Grouped by age:', grouped);

const numbers = [6.1, 4.2, 6.3];
const byFloor = _.groupBy(numbers, Math.floor);
console.log('Grouped by floor:', byFloor);

return grouped;`
  },
  {
    id: 'includes',
    category: 'Collection',
    name: '_.includes',
    description: 'Checks if value is in collection',
    code: `const array = [1, 2, 3, 4];
const result1 = _.includes(array, 2);
const result2 = _.includes(array, 5);
const result3 = _.includes(array, 3, 2);

console.log('Array:', array);
console.log('Includes 2?', result1);
console.log('Includes 5?', result2);
console.log('Includes 3 from index 2?', result3);

const string = 'hello world';
const result4 = _.includes(string, 'world');
console.log('String includes "world"?', result4);

return result1;`
  },
  {
    id: 'keyBy',
    category: 'Collection',
    name: '_.keyBy',
    description: 'Creates an object composed of keys generated from the results of running each element through iteratee',
    code: `const array = [
  { id: 'a1', title: 'First' },
  { id: 'b2', title: 'Second' },
  { id: 'c3', title: 'Third' }
];

const keyed = _.keyBy(array, 'id');
console.log('Array:', array);
console.log('Keyed by id:', keyed);

const keyedByTitle = _.keyBy(array, (o) => o.title.toLowerCase());
console.log('Keyed by title:', keyedByTitle);

return keyed;`
  },
  {
    id: 'map',
    category: 'Collection',
    name: '_.map',
    description: 'Creates an array of values by running each element through iteratee',
    code: `const users = [
  { user: 'barney', age: 36 },
  { user: 'fred', age: 40 }
];

const names = _.map(users, 'user');
const ages = _.map(users, (u) => u.age * 2);

console.log('Users:', users);
console.log('Names:', names);
console.log('Ages doubled:', ages);

const numbers = [4, 8];
const squared = _.map(numbers, (n) => n * n);
console.log('Numbers squared:', squared);

return names;`
  },
  {
    id: 'orderBy',
    category: 'Collection',
    name: '_.orderBy',
    description: 'Creates an array of elements sorted in specified order',
    code: `const users = [
  { user: 'fred', age: 48 },
  { user: 'barney', age: 34 },
  { user: 'fred', age: 40 },
  { user: 'barney', age: 36 }
];

const sorted1 = _.orderBy(users, ['user', 'age'], ['asc', 'desc']);
console.log('Users:', users);
console.log('Sorted by user asc, age desc:', sorted1);

const sorted2 = _.orderBy(users, ['age'], ['desc']);
console.log('Sorted by age desc:', sorted2);

return sorted1;`
  },
  {
    id: 'partition',
    category: 'Collection',
    name: '_.partition',
    description: 'Creates an array of elements split into two groups',
    code: `const users = [
  { user: 'barney', age: 36, active: false },
  { user: 'fred', age: 40, active: true },
  { user: 'pebbles', age: 1, active: false }
];

const [active, inactive] = _.partition(users, (o) => o.active);
console.log('Users:', users);
console.log('Active:', active);
console.log('Inactive:', inactive);

const numbers = [1, 2, 3, 4, 5, 6];
const [even, odd] = _.partition(numbers, (n) => n % 2 === 0);
console.log('Even:', even);
console.log('Odd:', odd);

return { active, inactive };`
  },
  {
    id: 'reduce',
    category: 'Collection',
    name: '_.reduce',
    description: 'Reduces collection to a value which is the accumulated result of running each element through iteratee',
    code: `const array = [1, 2, 3, 4];
const sum = _.reduce(array, (sum, n) => sum + n, 0);

console.log('Array:', array);
console.log('Sum:', sum);

const objects = [{ n: 1 }, { n: 2 }, { n: 3 }];
const total = _.reduce(objects, (result, obj) => result + obj.n, 0);
console.log('Objects:', objects);
console.log('Total:', total);

return sum;`
  },
  {
    id: 'reject',
    category: 'Collection',
    name: '_.reject',
    description: 'The opposite of filter; returns elements predicate does NOT return truthy for',
    code: `const users = [
  { user: 'barney', age: 36, active: false },
  { user: 'fred', age: 40, active: true }
];

const inactive = _.reject(users, (o) => o.active);
console.log('Users:', users);
console.log('Inactive users:', inactive);

const numbers = [1, 2, 3, 4, 5];
const notEven = _.reject(numbers, (n) => n % 2 === 0);
console.log('Not even:', notEven);

return inactive;`
  },
  {
    id: 'sample',
    category: 'Collection',
    name: '_.sample',
    description: 'Gets a random element from collection',
    code: `const array = [1, 2, 3, 4, 5];
const random1 = _.sample(array);
const random2 = _.sample(array);

console.log('Array:', array);
console.log('Random sample 1:', random1);
console.log('Random sample 2:', random2);

const randomMultiple = _.sampleSize(array, 2);
console.log('Random 2 samples:', randomMultiple);

return random1;`
  },
  {
    id: 'shuffle',
    category: 'Collection',
    name: '_.shuffle',
    description: 'Creates an array of shuffled values',
    code: `const array = [1, 2, 3, 4, 5];
const shuffled = _.shuffle(array);

console.log('Original:', array);
console.log('Shuffled:', shuffled);

const letters = ['a', 'b', 'c', 'd'];
const shuffled2 = _.shuffle(letters);
console.log('Shuffled letters:', shuffled2);

return shuffled;`
  },
  {
    id: 'size',
    category: 'Collection',
    name: '_.size',
    description: 'Gets the size of collection',
    code: `const array = [1, 2, 3];
const object = { a: 1, b: 2, c: 3 };
const string = 'hello';

console.log('Array size:', _.size(array));
console.log('Object size:', _.size(object));
console.log('String size:', _.size(string));

return {
  array: _.size(array),
  object: _.size(object),
  string: _.size(string)
};`
  },
  {
    id: 'some',
    category: 'Collection',
    name: '_.some',
    description: 'Checks if predicate returns truthy for any element of collection',
    code: `const array = [null, 0, 'yes', false];
const result1 = _.some(array, Boolean);

console.log('Array:', array);
console.log('Some truthy?', result1);

const users = [
  { user: 'barney', active: true },
  { user: 'fred', active: false }
];
const result2 = _.some(users, { active: false });
console.log('Some inactive?', result2);

return result1;`
  },
  {
    id: 'sortBy',
    category: 'Collection',
    name: '_.sortBy',
    description: 'Creates an array of elements sorted in ascending order by the results of running each element through iteratee',
    code: `const users = [
  { user: 'fred', age: 48 },
  { user: 'barney', age: 36 },
  { user: 'fred', age: 40 }
];

const sorted1 = _.sortBy(users, [(o) => o.user]);
console.log('Sorted by user:', sorted1);

const sorted2 = _.sortBy(users, ['user', 'age']);
console.log('Sorted by user and age:', sorted2);

return sorted2;`
  },

  // Date Methods
  {
    id: 'now',
    category: 'Date',
    name: '_.now',
    description: 'Gets the timestamp of the number of milliseconds that have elapsed since the Unix epoch',
    code: `const timestamp = _.now();

console.log('Current timestamp:', timestamp);
console.log('As date:', new Date(timestamp));

// Useful for measuring time
const start = _.now();
// ... some operation ...
const end = _.now();
console.log('Operation took:', end - start, 'ms');

return timestamp;`
  },

  // Function Methods
  {
    id: 'debounce',
    category: 'Function',
    name: '_.debounce',
    description: 'Creates a debounced function that delays invoking func until after wait milliseconds have elapsed',
    code: `let callCount = 0;
const expensive = () => {
  callCount++;
  console.log('Expensive operation called', callCount, 'times');
  return callCount;
};

const debounced = _.debounce(expensive, 100);

// Simulate multiple rapid calls
debounced(); // Not executed immediately
debounced(); // Cancels previous
debounced(); // Cancels previous

console.log('Calls initiated: 3');
console.log('Note: Only last call executes after 100ms delay');

return 'Debounced function created';`
  },
  {
    id: 'throttle',
    category: 'Function',
    name: '_.throttle',
    description: 'Creates a throttled function that only invokes func at most once per every wait milliseconds',
    code: `let callCount = 0;
const expensive = () => {
  callCount++;
  console.log('Operation executed', callCount, 'times');
  return callCount;
};

const throttled = _.throttle(expensive, 100);

// First call executes immediately
throttled();
throttled(); // Ignored (within throttle period)
throttled(); // Ignored (within throttle period)

console.log('Immediate execution count:', callCount);
console.log('Note: Only first call executes immediately');

return 'Throttled function created';`
  },
  {
    id: 'once',
    category: 'Function',
    name: '_.once',
    description: 'Creates a function that is restricted to invoking func once',
    code: `let callCount = 0;
const initialize = _.once(() => {
  callCount++;
  console.log('Initialization executed');
  return 'Initialized';
});

const result1 = initialize();
const result2 = initialize();
const result3 = initialize();

console.log('Call 1 result:', result1);
console.log('Call 2 result:', result2);
console.log('Call 3 result:', result3);
console.log('Total executions:', callCount);

return result1;`
  },
  {
    id: 'memoize',
    category: 'Function',
    name: '_.memoize',
    description: 'Creates a function that memoizes the result of func',
    code: `let callCount = 0;
const fibonacci = _.memoize((n) => {
  callCount++;
  console.log('Computing fib(' + n + ')');
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
});

const result = fibonacci(10);
console.log('Result:', result);
console.log('Function called:', callCount, 'times');
console.log('Without memoization would be ~177 calls');

return result;`
  },
  {
    id: 'delay',
    category: 'Function',
    name: '_.delay',
    description: 'Invokes func after wait milliseconds',
    code: `console.log('Starting delayed execution...');

// Note: In this synchronous environment,
// we'll demonstrate the concept
const delayedFunc = () => {
  console.log('This would execute after delay');
  return 'Delayed result';
};

// _.delay(delayedFunc, 1000, 'arg1', 'arg2');
console.log('Delay scheduled for 1000ms');
console.log('Function will receive: arg1, arg2');

return 'Delay demonstration';`
  },

  // Lang Methods
  {
    id: 'cloneDeep',
    category: 'Lang',
    name: '_.cloneDeep',
    description: 'Creates a deep clone of value',
    code: `const original = {
  name: 'John',
  address: {
    city: 'New York',
    zip: '10001'
  },
  hobbies: ['reading', 'coding']
};

const deepClone = _.cloneDeep(original);
const shallowClone = _.clone(original);

// Modify deep clone
deepClone.address.city = 'Los Angeles';
deepClone.hobbies.push('gaming');

console.log('Original:', original);
console.log('Deep clone:', deepClone);

return { original, deepClone };`
  },
  {
    id: 'isEqual',
    category: 'Lang',
    name: '_.isEqual',
    description: 'Performs a deep comparison between two values',
    code: `const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { a: 1, b: { c: 2 } };
const obj3 = { a: 1, b: { c: 3 } };

console.log('obj1 == obj2:', obj1 == obj2); // false
console.log('_.isEqual(obj1, obj2):', _.isEqual(obj1, obj2)); // true
console.log('_.isEqual(obj1, obj3):', _.isEqual(obj1, obj3)); // false

const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];
console.log('Arrays equal:', _.isEqual(arr1, arr2));

return _.isEqual(obj1, obj2);`
  },
  {
    id: 'isEmpty',
    category: 'Lang',
    name: '_.isEmpty',
    description: 'Checks if value is an empty object, collection, map, or set',
    code: `console.log('Empty object:', _.isEmpty({}));
console.log('Empty array:', _.isEmpty([]));
console.log('Empty string:', _.isEmpty(''));
console.log('null:', _.isEmpty(null));
console.log('Non-empty object:', _.isEmpty({ a: 1 }));
console.log('Non-empty array:', _.isEmpty([1, 2, 3]));
console.log('Non-empty string:', _.isEmpty('hello'));
console.log('Number:', _.isEmpty(1));

return {
  emptyObj: _.isEmpty({}),
  nonEmptyObj: _.isEmpty({ a: 1 })
};`
  },
  {
    id: 'isArray',
    category: 'Lang',
    name: '_.isArray',
    description: 'Checks if value is classified as an Array object',
    code: `console.log('Array:', _.isArray([1, 2, 3]));
console.log('Object:', _.isArray({ a: 1 }));
console.log('String:', _.isArray('abc'));
console.log('null:', _.isArray(null));

// Array-like vs actual array
console.log('arguments would be:', false);
console.log('NodeList would be:', false);

return _.isArray([1, 2, 3]);`
  },
  {
    id: 'isObject',
    category: 'Lang',
    name: '_.isObject',
    description: 'Checks if value is the language type of Object',
    code: `console.log('Object literal:', _.isObject({}));
console.log('Array:', _.isObject([1, 2, 3]));
console.log('Function:', _.isObject(() => {}));
console.log('null:', _.isObject(null));
console.log('String:', _.isObject('abc'));
console.log('Number:', _.isObject(123));

return {
  object: _.isObject({}),
  array: _.isObject([])
};`
  },
  {
    id: 'isString',
    category: 'Lang',
    name: '_.isString',
    description: 'Checks if value is classified as a String primitive or object',
    code: `console.log('String literal:', _.isString('abc'));
console.log('String object:', _.isString(new String('abc')));
console.log('Number:', _.isString(123));
console.log('Array:', _.isString(['a', 'b']));

return _.isString('hello');`
  },
  {
    id: 'isNumber',
    category: 'Lang',
    name: '_.isNumber',
    description: 'Checks if value is classified as a Number primitive or object',
    code: `console.log('Number:', _.isNumber(123));
console.log('Number object:', _.isNumber(new Number(123)));
console.log('NaN:', _.isNumber(NaN));
console.log('Infinity:', _.isNumber(Infinity));
console.log('String number:', _.isNumber('123'));

return _.isNumber(123);`
  },
  {
    id: 'isBoolean',
    category: 'Lang',
    name: '_.isBoolean',
    description: 'Checks if value is classified as a boolean primitive or object',
    code: `console.log('true:', _.isBoolean(true));
console.log('false:', _.isBoolean(false));
console.log('Boolean object:', _.isBoolean(new Boolean(true)));
console.log('null:', _.isBoolean(null));
console.log('Number 1:', _.isBoolean(1));

return _.isBoolean(true);`
  },
  {
    id: 'isNull',
    category: 'Lang',
    name: '_.isNull',
    description: 'Checks if value is null',
    code: `console.log('null:', _.isNull(null));
console.log('undefined:', _.isNull(undefined));
console.log('false:', _.isNull(false));
console.log('0:', _.isNull(0));
console.log('Empty string:', _.isNull(''));

return _.isNull(null);`
  },
  {
    id: 'isUndefined',
    category: 'Lang',
    name: '_.isUndefined',
    description: 'Checks if value is undefined',
    code: `console.log('undefined:', _.isUndefined(undefined));
console.log('null:', _.isUndefined(null));
console.log('false:', _.isUndefined(false));

let notDefined;
console.log('Uninitialized variable:', _.isUndefined(notDefined));

return _.isUndefined(undefined);`
  },
  {
    id: 'isFunction',
    category: 'Lang',
    name: '_.isFunction',
    description: 'Checks if value is classified as a Function object',
    code: `console.log('Function:', _.isFunction(() => {}));
console.log('Arrow function:', _.isFunction((x) => x * 2));
console.log('Class:', _.isFunction(class {}));
console.log('Object:', _.isFunction({}));
console.log('null:', _.isFunction(null));

return _.isFunction(() => {});`
  },

  // Math Methods
  {
    id: 'add',
    category: 'Math',
    name: '_.add',
    description: 'Adds two numbers',
    code: `const result1 = _.add(6, 4);
const result2 = _.add(-5, 10);
const result3 = _.add(1.5, 2.5);

console.log('6 + 4 =', result1);
console.log('-5 + 10 =', result2);
console.log('1.5 + 2.5 =', result3);

return result1;`
  },
  {
    id: 'subtract',
    category: 'Math',
    name: '_.subtract',
    description: 'Subtracts two numbers',
    code: `const result1 = _.subtract(6, 4);
const result2 = _.subtract(10, 15);
const result3 = _.subtract(5.5, 2.2);

console.log('6 - 4 =', result1);
console.log('10 - 15 =', result2);
console.log('5.5 - 2.2 =', result3);

return result1;`
  },
  {
    id: 'multiply',
    category: 'Math',
    name: '_.multiply',
    description: 'Multiplies two numbers',
    code: `const result1 = _.multiply(6, 4);
const result2 = _.multiply(-5, 3);
const result3 = _.multiply(2.5, 4);

console.log('6 * 4 =', result1);
console.log('-5 * 3 =', result2);
console.log('2.5 * 4 =', result3);

return result1;`
  },
  {
    id: 'divide',
    category: 'Math',
    name: '_.divide',
    description: 'Divides two numbers',
    code: `const result1 = _.divide(6, 4);
const result2 = _.divide(10, 2);
const result3 = _.divide(7, 2);

console.log('6 / 4 =', result1);
console.log('10 / 2 =', result2);
console.log('7 / 2 =', result3);

return result1;`
  },
  {
    id: 'sum',
    category: 'Math',
    name: '_.sum',
    description: 'Computes the sum of the values in array',
    code: `const numbers = [4, 2, 8, 6];
const total = _.sum(numbers);

console.log('Numbers:', numbers);
console.log('Sum:', total);

const decimals = [1.5, 2.5, 3.0];
console.log('Decimals sum:', _.sum(decimals));

return total;`
  },
  {
    id: 'mean',
    category: 'Math',
    name: '_.mean',
    description: 'Computes the mean of the values in array',
    code: `const numbers = [4, 2, 8, 6];
const average = _.mean(numbers);

console.log('Numbers:', numbers);
console.log('Mean:', average);

const scores = [85, 90, 78, 92, 88];
console.log('Scores:', scores);
console.log('Average score:', _.mean(scores));

return average;`
  },
  {
    id: 'min',
    category: 'Math',
    name: '_.min',
    description: 'Computes the minimum value of array',
    code: `const numbers = [4, 2, 8, 6];
const minimum = _.min(numbers);

console.log('Numbers:', numbers);
console.log('Minimum:', minimum);

const mixed = [-5, 10, 0, 3, -2];
console.log('Mixed:', mixed);
console.log('Min:', _.min(mixed));

return minimum;`
  },
  {
    id: 'max',
    category: 'Math',
    name: '_.max',
    description: 'Computes the maximum value of array',
    code: `const numbers = [4, 2, 8, 6];
const maximum = _.max(numbers);

console.log('Numbers:', numbers);
console.log('Maximum:', maximum);

const mixed = [-5, 10, 0, 3, -2];
console.log('Mixed:', mixed);
console.log('Max:', _.max(mixed));

return maximum;`
  },
  {
    id: 'round',
    category: 'Math',
    name: '_.round',
    description: 'Computes number rounded to precision',
    code: `const num1 = 4.006;
const num2 = 4.094;
const num3 = 1234.5678;

console.log('4.006 rounded:', _.round(num1, 2));
console.log('4.094 rounded:', _.round(num2, 2));
console.log('1234.5678 to 2 decimals:', _.round(num3, 2));
console.log('1234.5678 to whole:', _.round(num3));

return _.round(num1, 2);`
  },
  {
    id: 'ceil',
    category: 'Math',
    name: '_.ceil',
    description: 'Computes number rounded up to precision',
    code: `const num1 = 4.006;
const num2 = 6.004;
const num3 = 1234.5678;

console.log('4.006 ceil:', _.ceil(num1));
console.log('4.006 ceil to 2:', _.ceil(num1, 2));
console.log('6.004 ceil to 2:', _.ceil(num2, 2));
console.log('1234.5678 ceil:', _.ceil(num3));

return _.ceil(num1, 2);`
  },
  {
    id: 'floor',
    category: 'Math',
    name: '_.floor',
    description: 'Computes number rounded down to precision',
    code: `const num1 = 4.006;
const num2 = 0.046;
const num3 = 1234.5678;

console.log('4.006 floor:', _.floor(num1));
console.log('4.006 floor to 2:', _.floor(num1, 2));
console.log('0.046 floor to 2:', _.floor(num2, 2));
console.log('1234.5678 floor:', _.floor(num3));

return _.floor(num1, 2);`
  },

  // Number Methods
  {
    id: 'clamp',
    category: 'Number',
    name: '_.clamp',
    description: 'Clamps number within the inclusive lower and upper bounds',
    code: `console.log('Clamp -10 between -5 and 5:', _.clamp(-10, -5, 5));
console.log('Clamp 10 between -5 and 5:', _.clamp(10, -5, 5));
console.log('Clamp 3 between -5 and 5:', _.clamp(3, -5, 5));

// Useful for keeping values in range
const userInput = 150;
const clamped = _.clamp(userInput, 0, 100);
console.log('User input', userInput, 'clamped to 0-100:', clamped);

return clamped;`
  },
  {
    id: 'inRange',
    category: 'Number',
    name: '_.inRange',
    description: 'Checks if n is between start and up to, but not including, end',
    code: `console.log('3 in range 2-4:', _.inRange(3, 2, 4));
console.log('4 in range 2-4:', _.inRange(4, 2, 4));
console.log('2 in range 2-4:', _.inRange(2, 2, 4));
console.log('1 in range 2-4:', _.inRange(1, 2, 4));

console.log('3 in range 0-5:', _.inRange(3, 5)); // start defaults to 0
console.log('-3 in range -2 to 2:', _.inRange(-3, -2, 2));

return _.inRange(3, 2, 4);`
  },
  {
    id: 'random',
    category: 'Number',
    name: '_.random',
    description: 'Produces a random number between the inclusive lower and upper bounds',
    code: `const rand1 = _.random(0, 5);
const rand2 = _.random(5); // 0 to 5
const rand3 = _.random(1.2, 5.2);
const rand4 = _.random(5, true); // floating point

console.log('Random 0-5:', rand1);
console.log('Random 0-5 (alt):', rand2);
console.log('Random 1.2-5.2:', rand3);
console.log('Random 0-5 float:', rand4);

return rand1;`
  },

  // Object Methods
  {
    id: 'assign',
    category: 'Object',
    name: '_.assign',
    description: 'Assigns own enumerable properties of source objects to the destination object',
    code: `const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const obj3 = { c: 5, d: 6 };

const result = _.assign({}, obj1, obj2, obj3);

console.log('Object 1:', obj1);
console.log('Object 2:', obj2);
console.log('Object 3:', obj3);
console.log('Assigned:', result);
console.log('Note: Later sources overwrite earlier ones');

return result;`
  },
  {
    id: 'defaults',
    category: 'Object',
    name: '_.defaults',
    description: 'Assigns own enumerable properties of source objects for all destination properties that resolve to undefined',
    code: `const obj1 = { a: 1 };
const obj2 = { a: 2, b: 2 };
const obj3 = { b: 3, c: 3 };

const result = _.defaults({}, obj1, obj2, obj3);

console.log('Object 1:', obj1);
console.log('Object 2:', obj2);
console.log('Object 3:', obj3);
console.log('With defaults:', result);
console.log('Note: Earlier sources take precedence');

return result;`
  },
  {
    id: 'get',
    category: 'Object',
    name: '_.get',
    description: 'Gets the value at path of object. If the resolved value is undefined, the defaultValue is returned',
    code: `const object = {
  a: [{ b: { c: 3 } }],
  x: { y: { z: 'deep' } }
};

const value1 = _.get(object, 'a[0].b.c');
const value2 = _.get(object, 'x.y.z');
const value3 = _.get(object, 'a.b.c', 'default');

console.log('Object:', object);
console.log('Get a[0].b.c:', value1);
console.log('Get x.y.z:', value2);
console.log('Get a.b.c (with default):', value3);

return value1;`
  },
  {
    id: 'has',
    category: 'Object',
    name: '_.has',
    description: 'Checks if path is a direct property of object',
    code: `const object = { a: { b: 2 } };

console.log('Has "a":', _.has(object, 'a'));
console.log('Has "a.b":', _.has(object, 'a.b'));
console.log('Has "a.b.c":', _.has(object, 'a.b.c'));

const array = [1, 2, 3];
console.log('Array has index 1:', _.has(array, 1));
console.log('Array has index 5:', _.has(array, 5));

return _.has(object, 'a.b');`
  },
  {
    id: 'keys',
    category: 'Object',
    name: '_.keys',
    description: 'Creates an array of the own enumerable property names of object',
    code: `function Foo() {
  this.a = 1;
  this.b = 2;
}
Foo.prototype.c = 3;

const obj = { x: 1, y: 2, z: 3 };
const keys = _.keys(obj);

console.log('Object:', obj);
console.log('Keys:', keys);

const fooKeys = _.keys(new Foo());
console.log('Foo instance keys:', fooKeys);
console.log('Note: Does not include inherited properties');

return keys;`
  },
  {
    id: 'values',
    category: 'Object',
    name: '_.values',
    description: 'Creates an array of the own enumerable property values of object',
    code: `function Foo() {
  this.a = 1;
  this.b = 2;
}
Foo.prototype.c = 3;

const obj = { x: 10, y: 20, z: 30 };
const values = _.values(obj);

console.log('Object:', obj);
console.log('Values:', values);

const fooValues = _.values(new Foo());
console.log('Foo instance values:', fooValues);

return values;`
  },
  {
    id: 'omit',
    category: 'Object',
    name: '_.omit',
    description: 'Creates an object composed of properties that are not omitted',
    code: `const object = { a: 1, b: '2', c: 3 };

const omitted1 = _.omit(object, ['a', 'c']);
const omitted2 = _.omit(object, 'b');

console.log('Original:', object);
console.log('Omit a and c:', omitted1);
console.log('Omit b:', omitted2);

return omitted1;`
  },
  {
    id: 'pick',
    category: 'Object',
    name: '_.pick',
    description: 'Creates an object composed of the picked object properties',
    code: `const object = { a: 1, b: '2', c: 3 };

const picked1 = _.pick(object, ['a', 'c']);
const picked2 = _.pick(object, 'b');

console.log('Original:', object);
console.log('Pick a and c:', picked1);
console.log('Pick b:', picked2);

return picked1;`
  },
  {
    id: 'merge',
    category: 'Object',
    name: '_.merge',
    description: 'Recursively merges own and inherited enumerable properties',
    code: `const obj1 = {
  a: [{ b: 2 }, { d: 4 }]
};

const obj2 = {
  a: [{ c: 3 }, { e: 5 }]
};

const merged = _.merge({}, obj1, obj2);

console.log('Object 1:', obj1);
console.log('Object 2:', obj2);
console.log('Merged:', merged);
console.log('Note: Recursively merges arrays and objects');

return merged;`
  },
  {
    id: 'mapKeys',
    category: 'Object',
    name: '_.mapKeys',
    description: 'Creates an object with the same values as object and keys generated by running each own enumerable property through iteratee',
    code: `const object = { a: 1, b: 2 };

const mapped = _.mapKeys(object, (value, key) => key + value);

console.log('Original:', object);
console.log('Mapped keys:', mapped);

const users = {
  user1: { name: 'Alice' },
  user2: { name: 'Bob' }
};
const byName = _.mapKeys(users, (value) => value.name);
console.log('Mapped by name:', byName);

return mapped;`
  },
  {
    id: 'mapValues',
    category: 'Object',
    name: '_.mapValues',
    description: 'Creates an object with the same keys as object and values generated by running each own enumerable property through iteratee',
    code: `const users = {
  fred: { user: 'fred', age: 40 },
  pebbles: { user: 'pebbles', age: 1 }
};

const ages = _.mapValues(users, (o) => o.age);
const doubled = _.mapValues({ a: 1, b: 2 }, (n) => n * 2);

console.log('Users:', users);
console.log('Ages only:', ages);
console.log('Doubled values:', doubled);

return ages;`
  },
  {
    id: 'invert',
    category: 'Object',
    name: '_.invert',
    description: 'Creates an object composed of the inverted keys and values',
    code: `const object = { a: 1, b: 2, c: 1 };
const inverted = _.invert(object);

console.log('Original:', object);
console.log('Inverted:', inverted);
console.log('Note: Duplicate values get overwritten');

const colors = { red: '#FF0000', blue: '#0000FF' };
const byHex = _.invert(colors);
console.log('By hex:', byHex);

return inverted;`
  },
  {
    id: 'toPairs',
    category: 'Object',
    name: '_.toPairs',
    description: 'Creates an array of own enumerable property key-value pairs',
    code: `function Foo() {
  this.a = 1;
  this.b = 2;
}
Foo.prototype.c = 3;

const pairs = _.toPairs(new Foo());

console.log('Object pairs:', pairs);

const obj = { x: 1, y: 2, z: 3 };
const objPairs = _.toPairs(obj);
console.log('Simple object pairs:', objPairs);

return objPairs;`
  },

  // String Methods
  {
    id: 'camelCase',
    category: 'String',
    name: '_.camelCase',
    description: 'Converts string to camel case',
    code: `const str1 = 'Foo Bar';
const str2 = '--foo-bar--';
const str3 = '__FOO_BAR__';

console.log('Foo Bar ->', _.camelCase(str1));
console.log('--foo-bar-- ->', _.camelCase(str2));
console.log('__FOO_BAR__ ->', _.camelCase(str3));

return _.camelCase(str1);`
  },
  {
    id: 'capitalize',
    category: 'String',
    name: '_.capitalize',
    description: 'Converts the first character to upper case and the remaining to lower case',
    code: `const str1 = 'FRED';
const str2 = 'hello world';
const str3 = 'fOoBaR';

console.log('FRED ->', _.capitalize(str1));
console.log('hello world ->', _.capitalize(str2));
console.log('fOoBaR ->', _.capitalize(str3));

return _.capitalize(str1);`
  },
  {
    id: 'kebabCase',
    category: 'String',
    name: '_.kebabCase',
    description: 'Converts string to kebab case',
    code: `const str1 = 'Foo Bar';
const str2 = 'fooBar';
const str3 = '__FOO_BAR__';

console.log('Foo Bar ->', _.kebabCase(str1));
console.log('fooBar ->', _.kebabCase(str2));
console.log('__FOO_BAR__ ->', _.kebabCase(str3));

return _.kebabCase(str1);`
  },
  {
    id: 'lowerCase',
    category: 'String',
    name: '_.lowerCase',
    description: 'Converts string to lower case with spaces',
    code: `const str1 = 'Foo Bar';
const str2 = 'fooBar';
const str3 = '--FOO-BAR--';

console.log('Foo Bar ->', _.lowerCase(str1));
console.log('fooBar ->', _.lowerCase(str2));
console.log('--FOO-BAR-- ->', _.lowerCase(str3));

return _.lowerCase(str1);`
  },
  {
    id: 'snakeCase',
    category: 'String',
    name: '_.snakeCase',
    description: 'Converts string to snake case',
    code: `const str1 = 'Foo Bar';
const str2 = 'fooBar';
const str3 = '--FOO-BAR--';

console.log('Foo Bar ->', _.snakeCase(str1));
console.log('fooBar ->', _.snakeCase(str2));
console.log('--FOO-BAR-- ->', _.snakeCase(str3));

return _.snakeCase(str1);`
  },
  {
    id: 'startCase',
    category: 'String',
    name: '_.startCase',
    description: 'Converts string to start case',
    code: `const str1 = 'foo bar';
const str2 = 'fooBar';
const str3 = '--foo-bar--';

console.log('foo bar ->', _.startCase(str1));
console.log('fooBar ->', _.startCase(str2));
console.log('--foo-bar-- ->', _.startCase(str3));

return _.startCase(str1);`
  },
  {
    id: 'upperCase',
    category: 'String',
    name: '_.upperCase',
    description: 'Converts string to upper case with spaces',
    code: `const str1 = 'Foo Bar';
const str2 = 'fooBar';
const str3 = '--foo-bar--';

console.log('Foo Bar ->', _.upperCase(str1));
console.log('fooBar ->', _.upperCase(str2));
console.log('--foo-bar-- ->', _.upperCase(str3));

return _.upperCase(str1);`
  },
  {
    id: 'trim',
    category: 'String',
    name: '_.trim',
    description: 'Removes leading and trailing whitespace or specified characters',
    code: `const str1 = '  abc  ';
const str2 = '-_-abc-_-';

console.log('"  abc  " ->', '"' + _.trim(str1) + '"');
console.log('"-_-abc-_-" trim("-_") ->', '"' + _.trim(str2, '-_') + '"');

const trimStart = _.trimStart('  abc  ');
const trimEnd = _.trimEnd('  abc  ');
console.log('Trim start:', '"' + trimStart + '"');
console.log('Trim end:', '"' + trimEnd + '"');

return _.trim(str1);`
  },
  {
    id: 'truncate',
    category: 'String',
    name: '_.truncate',
    description: 'Truncates string if it is longer than the given maximum length',
    code: `const str = 'hi-diddly-ho there, neighborino';

const truncated1 = _.truncate(str);
const truncated2 = _.truncate(str, { length: 24 });
const truncated3 = _.truncate(str, {
  length: 24,
  separator: ' '
});

console.log('Original:', str);
console.log('Default (30):', truncated1);
console.log('Length 24:', truncated2);
console.log('Length 24 (word boundary):', truncated3);

return truncated3;`
  },
  {
    id: 'pad',
    category: 'String',
    name: '_.pad',
    description: 'Pads string on the left and right sides if it is shorter than length',
    code: `const str = 'abc';

const padded1 = _.pad(str, 8);
const padded2 = _.pad(str, 8, '_-');
const padStart = _.padStart(str, 6, '0');
const padEnd = _.padEnd(str, 6, '0');

console.log('Original:', str);
console.log('Pad to 8:', '"' + padded1 + '"');
console.log('Pad with "_-":', '"' + padded2 + '"');
console.log('Pad start:', '"' + padStart + '"');
console.log('Pad end:', '"' + padEnd + '"');

return padded1;`
  },
  {
    id: 'repeat',
    category: 'String',
    name: '_.repeat',
    description: 'Repeats the given string n times',
    code: `const str = 'abc';

const repeated1 = _.repeat(str, 2);
const repeated2 = _.repeat(str, 3);
const repeated3 = _.repeat('*', 5);

console.log('abc x 2:', repeated1);
console.log('abc x 3:', repeated2);
console.log('* x 5:', repeated3);

return repeated1;`
  },
  {
    id: 'replace',
    category: 'String',
    name: '_.replace',
    description: 'Replaces matches for pattern in string with replacement',
    code: `const str = 'Hi Fred! Hi Barney!';

const replaced1 = _.replace(str, 'Fred', 'Wilma');
const replaced2 = _.replace(str, /hi/i, 'Hello');

console.log('Original:', str);
console.log('Replace Fred:', replaced1);
console.log('Replace Hi (regex):', replaced2);

return replaced1;`
  },
  {
    id: 'split',
    category: 'String',
    name: '_.split',
    description: 'Splits string by separator',
    code: `const str = 'a-b-c';

const parts1 = _.split(str, '-');
const parts2 = _.split(str, '-', 2);

console.log('Original:', str);
console.log('Split by "-":', parts1);
console.log('Split by "-" (limit 2):', parts2);

const csv = 'apple,banana,cherry';
const fruits = _.split(csv, ',');
console.log('CSV split:', fruits);

return parts1;`
  },

  // Util Methods
  {
    id: 'times',
    category: 'Util',
    name: '_.times',
    description: 'Invokes the iteratee n times, returning an array of the results',
    code: `const result1 = _.times(3, (i) => i);
const result2 = _.times(4, (i) => i * 2);
const result3 = _.times(5, () => 'x');

console.log('Times 3 (index):', result1);
console.log('Times 4 (index * 2):', result2);
console.log('Times 5 ("x"):', result3);

return result1;`
  },
  {
    id: 'uniqueId',
    category: 'Util',
    name: '_.uniqueId',
    description: 'Generates a unique ID',
    code: `const id1 = _.uniqueId();
const id2 = _.uniqueId();
const id3 = _.uniqueId('user_');
const id4 = _.uniqueId('user_');

console.log('Unique ID 1:', id1);
console.log('Unique ID 2:', id2);
console.log('With prefix 1:', id3);
console.log('With prefix 2:', id4);

return id3;`
  },
  {
    id: 'range',
    category: 'Util',
    name: '_.range',
    description: 'Creates an array of numbers progressing from start up to, but not including, end',
    code: `const range1 = _.range(4);
const range2 = _.range(1, 5);
const range3 = _.range(0, 20, 5);
const range4 = _.range(0, -4, -1);

console.log('Range(4):', range1);
console.log('Range(1, 5):', range2);
console.log('Range(0, 20, 5):', range3);
console.log('Range(0, -4, -1):', range4);

return range2;`
  },
  {
    id: 'random-util',
    category: 'Util',
    name: '_.random (Util)',
    description: 'Produces a random number between min and max',
    code: `const num1 = _.random(0, 5);
const num2 = _.random(5);
const float1 = _.random(1.2, 5.2);
const float2 = _.random(5, true);

console.log('Random 0-5:', num1);
console.log('Random 0-5 (alt):', num2);
console.log('Random float 1.2-5.2:', float1);
console.log('Random float 0-5:', float2);

return num1;`
  },
  {
    id: 'template',
    category: 'Util',
    name: '_.template',
    description: 'Creates a compiled template function',
    code: `// Simple interpolation
const compiled1 = _.template('hello <%= user %>!');
const result1 = compiled1({ user: 'fred' });

console.log('Template 1:', result1);

// With evaluation
const compiled2 = _.template(
  '<% _.forEach(users, function(user) { %><li><%- user %></li><% }); %>'
);
const result2 = compiled2({ users: ['fred', 'barney'] });

console.log('Template 2:', result2);

return result1;`
  },

  // Seq Methods
  {
    id: 'chain',
    category: 'Seq',
    name: '_.chain',
    description: 'Creates a lodash wrapper instance that wraps value with explicit method chain sequences',
    code: `const users = [
  { user: 'barney', age: 36 },
  { user: 'fred', age: 40 },
  { user: 'pebbles', age: 1 }
];

const youngest = _.chain(users)
  .sortBy('age')
  .map((o) => o.user + ' is ' + o.age)
  .head()
  .value();

console.log('Users:', users);
console.log('Youngest:', youngest);

const result = _.chain([1, 2, 3])
  .map((n) => n * n)
  .sum()
  .value();
console.log('Sum of squares:', result);

return youngest;`
  },
];
