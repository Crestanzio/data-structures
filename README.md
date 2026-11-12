# Data Structures in TypeScript

A zero-dependency collection of core data structures built from scratch in strict TypeScript, with co-located Vitest unit tests and runnable CLI examples.

## Highlights

- **Strict TypeScript:** Configured with `strict`, `noUncheckedIndexedAccess`, and `noImplicitOverride`.
- **Zero Runtime Dependencies:** Pure TypeScript implementations running natively on Node.js with `--experimental-strip-types` (no build step required).
- **Tested:** Co-located Vitest suites covering edge cases, collisions, automatic resizing, and boundary conditions.
- **Idiomatic Internals:** Separate chaining with dynamic resizing (`0.75` load factor) for hash structures, bidirectional traversal in `DoubleLinkedList`, ring buffer wrap-around in `CircularQueue`, and $O(1)$ `Queue`/`Deque` built via linked-list composition.

## Implemented Data Structures

| Category | Data Structure | Implementation | Tests | Example |
| :--- | :--- | :--- | :--- | :--- |
| **Hash** | `HashMap` | [`hash-map.ts`](src/hash/hash-map.ts) | [`hash-map.test.ts`](src/hash/hash-map.test.ts) | [`hash-map.ts`](examples/hash/hash-map.ts) |
| **Hash** | `HashSet` | [`hash-set.ts`](src/hash/hash-set.ts) | [`hash-set.test.ts`](src/hash/hash-set.test.ts) | [`hash-set.ts`](examples/hash/hash-set.ts) |
| **Linked List** | `SingleLinkedList` | [`single-linked-list.ts`](src/linked-list/single-linked-list.ts) | [`single-linked-list.test.ts`](src/linked-list/single-linked-list.test.ts) | [`single-linked-list.ts`](examples/linked-list/single-linked-list.ts) |
| **Linked List** | `DoubleLinkedList` | [`double-linked-list.ts`](src/linked-list/double-linked-list.ts) | [`double-linked-list.test.ts`](src/linked-list/double-linked-list.test.ts) | [`double-linked-list.ts`](examples/linked-list/double-linked-list.ts) |
| **Linked List** | `CircularLinkedList` | [`circular-linked-list.ts`](src/linked-list/circular-linked-list.ts) | [`circular-linked-list.test.ts`](src/linked-list/circular-linked-list.test.ts) | [`circular-linked-list.ts`](examples/linked-list/circular-linked-list.ts) |
| **Queue** | `Queue` | [`queue.ts`](src/queue/queue.ts) | [`queue.test.ts`](src/queue/queue.test.ts) | [`queue.ts`](examples/queue/queue.ts) |
| **Queue** | `CircularQueue` | [`circular-queue.ts`](src/queue/circular-queue.ts) | [`circular-queue.test.ts`](src/queue/circular-queue.test.ts) | [`circular-queue.ts`](examples/queue/circular-queue.ts) |
| **Queue** | `Deque` | [`deque.ts`](src/queue/deque.ts) | [`deque.test.ts`](src/queue/deque.test.ts) | [`deque.ts`](examples/queue/deque.ts) |
| **Stack** | `Stack` | [`stack.ts`](src/stack/stack.ts) | [`stack.test.ts`](src/stack/stack.test.ts) | [`stack.ts`](examples/stack/stack.ts) |
| **Tree** | `BinaryTree` | [`binary-tree.ts`](src/tree/binary-tree.ts) | [`binary-tree.test.ts`](src/tree/binary-tree.test.ts) | [`binary-tree.ts`](examples/tree/binary-tree.ts) |
| **Tree** | `BinarySearchTree` | [`binary-search-tree.ts`](src/tree/binary-search-tree.ts) | [`binary-search-tree.test.ts`](src/tree/binary-search-tree.test.ts) | [`binary-search-tree.ts`](examples/tree/binary-search-tree.ts) |

## Project Structure

```text
├── src/
│   ├── hash/           # HashMap, HashSet + unit tests
│   ├── linked-list/    # Single, Double, Circular Linked Lists + unit tests
│   ├── queue/          # Queue, CircularQueue, Deque + unit tests
│   ├── stack/          # Stack + unit tests
│   ├── tree/           # BinaryTree, BinarySearchTree + unit tests
│   └── index.ts        # Barrel exports
├── examples/           # Runnable usage examples with ANSI-formatted output
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js `v22.6+` (for native TypeScript type stripping)
- npm

### Installation

```bash
git clone https://github.com/crestanzio/data-structures.git
cd data-structures
npm install
```

### Scripts

```bash
# Run unit tests in watch mode
npm test

# Run unit tests with verbose output
npm run test:run

# Run TypeScript type checking
npm run typecheck

# Watch entrypoint with native Node.js type stripping
npm start
```

### Running Examples

Run any example directly with Node.js:

```bash
node --experimental-strip-types examples/hash/hash-map.ts
node --experimental-strip-types examples/linked-list/double-linked-list.ts
node --experimental-strip-types examples/tree/binary-search-tree.ts
```