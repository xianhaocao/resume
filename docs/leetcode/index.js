class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(val) {
    const node = new TreeNode(val);

    if (!this.root) {
      this.root = node;
      return;
    }

    let current = this.root;
    while (true) {
      if (val < current.val) {
        if (!current.left) {
          current.left = node;
          return;
        }
        console.log(current.left);
        current = current.left;

      } else {
        if (!current.right) {
          current.right = node;
          return;
        }
        current = current.right;
      }
    }
  }

  preOrderTraversal() {
    const result = [];
    function traver(node, res) {
      if (!node) return;
      res.push(node.val);
      traver(node.left, res);
      traver(node.right, res);
    }
    traver(this.root, result);
    return result;
  }

  levelOrderTraversal() {
    const result = [];
    if (!this.root) return result;

    const queue = [this.root];
    while(queue.length) {
      const node = queue.shift();
      result.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    return result;
  }
}

const tree = new BinaryTree();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
tree.insert(12);
tree.insert(18);

console.log(tree);

console.log(tree.preOrderTraversal());
console.log(tree.levelOrderTraversal());