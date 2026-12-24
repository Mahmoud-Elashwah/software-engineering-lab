//CHAPTER2
//////////////////////////////////////////////////[707.Design linked list]///////////////////////////////////////////////////////
function Node(val) {
  this.val = val;
  this.next = null;
}

let MyLinkedList = function () {
  this.head = null;
  this.size = 0;
};

MyLinkedList.prototype.get = function (index) {
  if (index < 0 || index >= this.size) {
    return -1;
  }
  let current = this.head;

  for (let i = 0; i < index; i++) {
    current = current.next;
  }
  return current.val;
};

MyLinkedList.prototype.addAtHead = function (val) {
  let newNode = new Node(val);
  let oldHead = this.head;
  newNode.next = oldHead;
  this.head = newNode;
  this.size++;
};

MyLinkedList.prototype.addAtTail = function (val) {
  let newNode = new Node(val);
  if (this.head === null) {
    this.head = newNode;
  } else {
    let current = this.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode;
  }
  this.size++;
};

MyLinkedList.prototype.addAtIndex = function (index, val) {
  if (index < 0 || index > this.size) {
    return;
  }

  if (index === 0) {
    this.addAtHead(val);
    return;
  }

  let newNode = new Node(val);
  let current = this.head;

  for (let i = 0; i < index - 1; i++) {
    current = current.next;
  }
  newNode.next = current.next;
  current.next = newNode;

  this.size++;
};

MyLinkedList.prototype.deleteAtIndex = function (index) {
  if (index < 0 || index >= this.size) {
    return;
  }
  let current = this.head;
  if (index === 0) {
    this.head = current.next;
    this.size--;
    return;
  }
  for (let i = 0; i < index - 1; i++) {
    current = current.next;
  }
  if (current.next !== null) {
    current.next = current.next.next;
    this.size--;
  }
};

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * var obj = new MyLinkedList()
 * var param_1 = obj.get(index)
 * obj.addAtHead(val)
 * obj.addAtTail(val)
 * obj.addAtIndex(index,val)
 * obj.deleteAtIndex(index)
 */

let myLinkedList = new MyLinkedList();
myLinkedList.addAtHead(1);
myLinkedList.deleteAtIndex(0);
myLinkedList.addAtTail(2);
// console.log(myLinkedList.get(0));

//////////////////////////////////////////////////[206.Reverse Linked List]/////////////////////////////////////////////////////

function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

// build a linked list from an array
function build(arr) {
  let head = null;
  for (let i = arr.length - 1; i >= 0; i--) {
    head = new ListNode(arr[i], head);
  }
  return head;
}

// turn a linked list back into an array (to print it)
function toArray(head) {
  const res = [];
  while (head !== null) {
    res.push(head.val);
    head = head.next;
  }
  return res;
}

// ---- YOUR SOLUTION GOES HERE ----
function reverseList(head) {
  let current = head;
  let prev = null;
  while (current !== null) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}

// ---- TESTS ----
// console.log(toArray(reverseList(build([1, 2, 3, 4, 5])))); // expect [5,4,3,2,1]☻◘

//////////////////////////////////////////////////[21. Merge Two Sorted Lists////////////////////////////////////////////////////

function mergeTwoLists(list1, list2) {
  let dummy = new ListNode(0);
  let tail = dummy;
  while (list1 !== null && list2 !== null) {
    if (list1.val < list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }
  if (list1 !== null) {
    tail.next = list1;
  } else {
    tail.next = list2;
  }
  return dummy.next;
}

// ---- TESTS ----
// console.log(toArray(mergeTwoLists(build([1, 3, 5]), build([2, 4, 6])))); // [1,2,3,4,5,6]
// console.log(toArray(mergeTwoLists(build([1, 2, 4]), build([1, 3, 4])))); // [1,1,2,3,4,4]
// console.log(toArray(mergeTwoLists(build([]), build([])))); // []
// console.log(toArray(mergeTwoLists(build([]), build([0])))); // [0]

//////////////////////////////////////////////////[203. Remove Linked List Elements]/////////////////////////////////////////////

function removeElements(head, val) {
  let dummy = new ListNode(0);
  let tail = dummy;
  let current = head;

  while (current !== null) {
    if (current.val !== val) {
      tail.next = current;
      tail = tail.next;
    }
    current = current.next;
  }
  tail.next = null;
  return dummy.next;
}

// ---- TESTS ----
// console.log(toArray(removeElements(build([1, 2, 6, 3, 4, 5, 6]), 6))); // [1,2,3,4,5]
// console.log(toArray(removeElements(build([]), 1))); // []
// console.log(toArray(removeElements(build([7, 7, 7, 7]), 7))); // []
// console.log(toArray(removeElements(build([6, 1, 2]), 6))); // [1,2]

//////////////////////////////////////////////////[283. Move Zeroes]/////////////////////////////////////////////////////////////
// ---- YOUR SOLUTION GOES HERE ----
function moveZeroes(nums) {
  let insertPos = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[insertPos] = nums[i];
      insertPos++;
    }
  }
  for (let j = insertPos; j < nums.length; j++) {
    nums[j] = 0;
  }
}

// ---- TESTS ----
let a = [0, 1, 0, 3, 12];
moveZeroes(a);
console.log(a); // [1,3,12,0,0]

let b = [0];
moveZeroes(b);
console.log(b); // [0]

let c = [1, 2, 3];
moveZeroes(c);
console.log(c); // [1,2,3]

let d = [0, 0, 1];
moveZeroes(d);
console.log(d); // [1,0,0]
