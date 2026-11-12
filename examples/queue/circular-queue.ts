import { CircularQueue } from '../../src/index.ts';

const circularQueue = new CircularQueue<number>(3);
circularQueue.enqueue(1);
circularQueue.enqueue(2);
circularQueue.enqueue(3);

console.log("Enqueue 4 (Full) :", circularQueue.enqueue(4));
console.log("Dequeued         :", circularQueue.dequeue());

circularQueue.enqueue(4);
console.log("Peek Front       :", circularQueue.peek());
console.log("Length           :", circularQueue.length);