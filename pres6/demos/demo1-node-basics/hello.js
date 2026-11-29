// demos/demo1-node-basics/hello.js
// Run: npm run demo1   (or: node demos/demo1-node-basics/hello.js)

// The same JavaScript we wrote in the browser - now running on the OS
const course = { id: 10266, name: 'Web Platform Development' };
console.log(`Hello from Node.js! Course ${course.id}: ${course.name}`);

// Node has no browser objects:
console.log('typeof window   =', typeof window);    // "undefined"
console.log('typeof document =', typeof document);  // "undefined"

// ...but it has access to the operating system
console.log('Node version :', process.version);
console.log('Platform     :', process.platform);
console.log('Working dir  :', process.cwd());
