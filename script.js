// ==============================
// Queue Implementations
// ==============================

// --- Array-based Queue (Fixed size) ---
class ArrayQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.queue = new Array(capacity);
        this.front = 0;
        this.rear = -1;
        this.size = 0;
    }

    enqueue(element) {
        if (this.size === this.capacity) {
            throw new Error("Queue is full");
        }
        this.rear = (this.rear + 1) % this.capacity;
        this.queue[this.rear] = element;
        this.size++;
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        const element = this.queue[this.front];
        this.front = (this.front + 1) % this.capacity;
        this.size--;
        return element;
    }

    peek() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        return this.queue[this.front];
    }

    isEmpty() {
        return this.size === 0;
    }
}

// --- Linked List-based Queue (Dynamic size) ---
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.front = null;
        this.rear = null;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (this.rear) this.rear.next = newNode;
        this.rear = newNode;
        if (!this.front) this.front = newNode;
    }

    dequeue() {
        if (this.isEmpty()) throw new Error("Queue is empty");
        const value = this.front.value;
        this.front = this.front.next;
        if (!this.front) this.rear = null;
        return value;
    }

    peek() {
        if (this.isEmpty()) throw new Error("Queue is empty");
        return this.front.value;
    }

    isEmpty() {
        return this.front === null;
    }
}

// ==============================
// Priority Queue Implementations
// ==============================

// --- Min-Heap-based Priority Queue ---
class MinHeapPriorityQueue {
    constructor() {
        this.heap = [];
    }

    insert(element) {
        this.heap.push(element);
        this._heapifyUp(this.heap.length - 1);
    }

    extractMin() {
        if (this.isEmpty()) throw new Error("Priority Queue is empty");
        if (this.heap.length === 1) return this.heap.pop();
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this._heapifyDown(0);
        return min;
    }

    peekMin() {
        if (this.isEmpty()) throw new Error("Priority Queue is empty");
        return this.heap[0];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    _heapifyUp(index) {
        const parent = Math.floor((index - 1) / 2);
        if (index > 0 && this.heap[index] < this.heap[parent]) {
            [this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]];
            this._heapifyUp(parent);
        }
    }

    _heapifyDown(index) {
        let smallest = index;
        const left = 2 * index + 1;
        const right = 2 * index + 2;
        if (left < this.heap.length && this.heap[left] < this.heap[smallest]) smallest = left;
        if (right < this.heap.length && this.heap[right] < this.heap[smallest]) smallest = right;
        if (smallest !== index) {
            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            this._heapifyDown(smallest);
        }
    }
}

// --- Ordered Array-based Priority Queue ---
class OrderedArrayPriorityQueue {
    constructor() {
        this.queue = [];
    }

    insert(element) {
        let i = 0;
        while (i < this.queue.length && this.queue[i] < element) i++;
        this.queue.splice(i, 0, element);
    }

    extractMin() {
        if (this.isEmpty()) throw new Error("Priority Queue is empty");
        return this.queue.shift();
    }

    peekMin() {
        if (this.isEmpty()) throw new Error("Priority Queue is empty");
        return this.queue[0];
    }

    isEmpty() {
        return this.queue.length === 0;
    }
}

// ==============================
// Example Usage
// ==============================
function main() {
    console.log("=== ArrayQueue ===");
    const aq = new ArrayQueue(3);
    aq.enqueue(10);
    aq.enqueue(20);
    console.log(aq.peek()); // 10
    console.log(aq.dequeue()); // 10
    console.log(aq.isEmpty()); // false

    console.log("\n=== LinkedListQueue ===");
    const llq = new LinkedListQueue();
    llq.enqueue(1);
    llq.enqueue(2);
    console.log(llq.peek()); // 1
    console.log(llq.dequeue()); // 1
    console.log(llq.isEmpty()); // false

    console.log("\n=== MinHeapPriorityQueue ===");
    const mhpq = new MinHeapPriorityQueue();
    mhpq.insert(30);
    mhpq.insert(10);
    mhpq.insert(20);
    console.log(mhpq.peekMin()); // 10
    console.log(mhpq.extractMin()); // 10

    console.log("\n=== OrderedArrayPriorityQueue ===");
    const oapq = new OrderedArrayPriorityQueue();
    oapq.insert(50);
    oapq.insert(15);
    oapq.insert(30);
    console.log(oapq.peekMin()); // 15
    console.log(oapq.extractMin()); // 15
}

main();