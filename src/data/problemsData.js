// problemsData.js

export const problemsData = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    acceptance: "49.2%",
    submissions: "12.5M",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: ""
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
        explanation: ""
      }
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10^4",
      "-10^9 ≤ nums[i] ≤ 10^9",
      "-10^9 ≤ target ≤ 10^9",
      "Only one valid answer exists."
    ],
    topics: ["Array", "Hash Table"],
    starterCode: {
      javascript: `function twoSum(nums, target) {
    // Write your code here
    
}`,
      python: `def twoSum(nums, target):
    # Write your code here
    pass`,
      java: `public int[] twoSum(int[] nums, int target) {
    // Write your code here
    
}`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    // Write your code here
    
}`
    }
  },
  {
    id: 2,
    title: "Valid Anagram",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    acceptance: "62.8%",
    submissions: "8.3M",
    description: "Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
    examples: [
      {
        input: 's = "anagram", t = "nagaram"',
        output: "true",
        explanation: ""
      },
      {
        input: 's = "rat", t = "car"',
        output: "false",
        explanation: ""
      }
    ],
    constraints: [
      "1 ≤ s.length, t.length ≤ 5 * 10^4",
      "s and t consist of lowercase English letters."
    ],
    topics: ["Hash Table", "String", "Sorting"],
    starterCode: {
      javascript: `function isAnagram(s, t) {
    // Write your code here
    
}`,
      python: `def isAnagram(s, t):
    # Write your code here
    pass`,
      java: `public boolean isAnagram(String s, String t) {
    // Write your code here
    
}`,
      cpp: `bool isAnagram(string s, string t) {
    // Write your code here
    
}`
    }
  },
  {
    id: 3,
    title: "Contains Duplicate",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    acceptance: "61.5%",
    submissions: "7.9M",
    description: "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    examples: [
      {
        input: "nums = [1,2,3,1]",
        output: "true",
        explanation: ""
      },
      {
        input: "nums = [1,2,3,4]",
        output: "false",
        explanation: ""
      },
      {
        input: "nums = [1,1,1,3,3,4,3,2,4,2]",
        output: "true",
        explanation: ""
      }
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10^5",
      "-10^9 ≤ nums[i] ≤ 10^9"
    ],
    topics: ["Array", "Hash Table", "Sorting"],
    starterCode: {
      javascript: `function containsDuplicate(nums) {
    // Write your code here
    
}`,
      python: `def containsDuplicate(nums):
    # Write your code here
    pass`,
      java: `public boolean containsDuplicate(int[] nums) {
    // Write your code here
    
}`,
      cpp: `bool containsDuplicate(vector<int>& nums) {
    // Write your code here
    
}`
    }
  },
  {
    id: 4,
    title: "Valid Palindrome",
    difficulty: "Easy",
    category: "Two Pointers",
    acceptance: "45.3%",
    submissions: "6.2M",
    description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise.",
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: "true",
        explanation: '"amanaplanacanalpanama" is a palindrome.'
      },
      {
        input: 's = "race a car"',
        output: "false",
        explanation: '"raceacar" is not a palindrome.'
      },
      {
        input: 's = " "',
        output: "true",
        explanation: 's is an empty string "" after removing non-alphanumeric characters. Since an empty string reads the same forward and backward, it is a palindrome.'
      }
    ],
    constraints: [
      "1 ≤ s.length ≤ 2 * 10^5",
      "s consists only of printable ASCII characters."
    ],
    topics: ["Two Pointers", "String"],
    starterCode: {
      javascript: `function isPalindrome(s) {
    // Write your code here
    
}`,
      python: `def isPalindrome(s):
    # Write your code here
    pass`,
      java: `public boolean isPalindrome(String s) {
    // Write your code here
    
}`,
      cpp: `bool isPalindrome(string s) {
    // Write your code here
    
}`
    }
  },
  {
    id: 5,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    category: "Sliding Window",
    acceptance: "54.7%",
    submissions: "9.8M",
    description: "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    examples: [
      {
        input: "prices = [7,1,5,3,6,4]",
        output: "5",
        explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5. Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell."
      },
      {
        input: "prices = [7,6,4,3,1]",
        output: "0",
        explanation: "In this case, no transactions are done and the max profit = 0."
      }
    ],
    constraints: [
      "1 ≤ prices.length ≤ 10^5",
      "0 ≤ prices[i] ≤ 10^4"
    ],
    topics: ["Array", "Dynamic Programming"],
    starterCode: {
      javascript: `function maxProfit(prices) {
    // Write your code here
    
}`,
      python: `def maxProfit(prices):
    # Write your code here
    pass`,
      java: `public int maxProfit(int[] prices) {
    // Write your code here
    
}`,
      cpp: `int maxProfit(vector<int>& prices) {
    // Write your code here
    
}`
    }
  },
  {
    id: 6,
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    acceptance: "40.1%",
    submissions: "8.7M",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order. Every close bracket has a corresponding open bracket of the same type.",
    examples: [
      {
        input: 's = "()"',
        output: "true",
        explanation: ""
      },
      {
        input: 's = "()[]{}"',
        output: "true",
        explanation: ""
      },
      {
        input: 's = "(]"',
        output: "false",
        explanation: ""
      }
    ],
    constraints: [
      "1 ≤ s.length ≤ 10^4",
      "s consists of parentheses only '()[]{}'"
    ],
    topics: ["String", "Stack"],
    starterCode: {
      javascript: `function isValid(s) {
    // Write your code here
    
}`,
      python: `def isValid(s):
    # Write your code here
    pass`,
      java: `public boolean isValid(String s) {
    // Write your code here
    
}`,
      cpp: `bool isValid(string s) {
    // Write your code here
    
}`
    }
  },
  {
    id: 7,
    title: "Binary Search",
    difficulty: "Easy",
    category: "Binary Search",
    acceptance: "55.8%",
    submissions: "5.4M",
    description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.",
    examples: [
      {
        input: "nums = [-1,0,3,5,9,12], target = 9",
        output: "4",
        explanation: "9 exists in nums and its index is 4"
      },
      {
        input: "nums = [-1,0,3,5,9,12], target = 2",
        output: "-1",
        explanation: "2 does not exist in nums so return -1"
      }
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10^4",
      "-10^4 < nums[i], target < 10^4",
      "All the integers in nums are unique.",
      "nums is sorted in ascending order."
    ],
    topics: ["Array", "Binary Search"],
    starterCode: {
      javascript: `function search(nums, target) {
    // Write your code here
    
}`,
      python: `def search(nums, target):
    # Write your code here
    pass`,
      java: `public int search(int[] nums, int target) {
    // Write your code here
    
}`,
      cpp: `int search(vector<int>& nums, int target) {
    // Write your code here
    
}`
    }
  },
  {
    id: 8,
    title: "Reverse Linked List",
    difficulty: "Easy",
    category: "Linked List",
    acceptance: "72.4%",
    submissions: "7.1M",
    description: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    examples: [
      {
        input: "head = [1,2,3,4,5]",
        output: "[5,4,3,2,1]",
        explanation: ""
      },
      {
        input: "head = [1,2]",
        output: "[2,1]",
        explanation: ""
      },
      {
        input: "head = []",
        output: "[]",
        explanation: ""
      }
    ],
    constraints: [
      "The number of nodes in the list is the range [0, 5000].",
      "-5000 ≤ Node.val ≤ 5000"
    ],
    topics: ["Linked List", "Recursion"],
    starterCode: {
      javascript: `function reverseList(head) {
    // Write your code here
    
}`,
      python: `def reverseList(head):
    # Write your code here
    pass`,
      java: `public ListNode reverseList(ListNode head) {
    // Write your code here
    
}`,
      cpp: `ListNode* reverseList(ListNode* head) {
    // Write your code here
    
}`
    }
  },
  {
    id: 9,
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    category: "Trees",
    acceptance: "74.9%",
    submissions: "6.8M",
    description: "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "3",
        explanation: ""
      },
      {
        input: "root = [1,null,2]",
        output: "2",
        explanation: ""
      }
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-100 ≤ Node.val ≤ 100"
    ],
    topics: ["Tree", "Depth-First Search", "Binary Tree"],
    starterCode: {
      javascript: `function maxDepth(root) {
    // Write your code here
    
}`,
      python: `def maxDepth(root):
    # Write your code here
    pass`,
      java: `public int maxDepth(TreeNode root) {
    // Write your code here
    
}`,
      cpp: `int maxDepth(TreeNode* root) {
    // Write your code here
    
}`
    }
  },
  {
    id: 10,
    title: "3Sum",
    difficulty: "Medium",
    category: "Two Pointers",
    acceptance: "32.6%",
    submissions: "5.9M",
    description: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets.",
    examples: [
      {
        input: "nums = [-1,0,1,2,-1,-4]",
        output: "[[-1,-1,2],[-1,0,1]]",
        explanation: "nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0. nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0. nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0. The distinct triplets are [-1,0,1] and [-1,-1,2]."
      },
      {
        input: "nums = [0,1,1]",
        output: "[]",
        explanation: "The only possible triplet does not sum up to 0."
      },
      {
        input: "nums = [0,0,0]",
        output: "[[0,0,0]]",
        explanation: "The only possible triplet sums up to 0."
      }
    ],
    constraints: [
      "3 ≤ nums.length ≤ 3000",
      "-10^5 ≤ nums[i] ≤ 10^5"
    ],
    topics: ["Array", "Two Pointers", "Sorting"],
    starterCode: {
      javascript: `function threeSum(nums) {
    // Write your code here
    
}`,
      python: `def threeSum(nums):
    # Write your code here
    pass`,
      java: `public List<List<Integer>> threeSum(int[] nums) {
    // Write your code here
    
}`,
      cpp: `vector<vector<int>> threeSum(vector<int>& nums) {
    // Write your code here
    
}`
    }
  },
  {
    id: 11,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Sliding Window",
    acceptance: "33.8%",
    submissions: "8.2M",
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The answer is "abc", with the length of 3.'
      },
      {
        input: 's = "bbbbb"',
        output: "1",
        explanation: 'The answer is "b", with the length of 1.'
      },
      {
        input: 's = "pwwkew"',
        output: "3",
        explanation: 'The answer is "wke", with the length of 3. Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.'
      }
    ],
    constraints: [
      "0 ≤ s.length ≤ 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces."
    ],
    topics: ["Hash Table", "String", "Sliding Window"],
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {
    // Write your code here
    
}`,
      python: `def lengthOfLongestSubstring(s):
    # Write your code here
    pass`,
      java: `public int lengthOfLongestSubstring(String s) {
    // Write your code here
    
}`,
      cpp: `int lengthOfLongestSubstring(string s) {
    // Write your code here
    
}`
    }
  },
  {
    id: 12,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    category: "Binary Search",
    acceptance: "38.2%",
    submissions: "3.1M",
    description: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
    examples: [
      {
        input: "nums1 = [1,3], nums2 = [2]",
        output: "2.00000",
        explanation: "merged array = [1,2,3] and median is 2."
      },
      {
        input: "nums1 = [1,2], nums2 = [3,4]",
        output: "2.50000",
        explanation: "merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5."
      }
    ],
    constraints: [
      "nums1.length == m",
      "nums2.length == n",
      "0 ≤ m ≤ 1000",
      "0 ≤ n ≤ 1000",
      "1 ≤ m + n ≤ 2000",
      "-10^6 ≤ nums1[i], nums2[i] ≤ 10^6"
    ],
    topics: ["Array", "Binary Search", "Divide and Conquer"],
    starterCode: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {
    // Write your code here
    
}`,
      python: `def findMedianSortedArrays(nums1, nums2):
    # Write your code here
    pass`,
      java: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    // Write your code here
    
}`,
      cpp: `double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
    // Write your code here
    
}`
    }
  }
];

// Helper function to get problems by category
export const getProblemsByCategory = (category) => {
  return problemsData.filter(problem => problem.category === category);
};

// Helper function to get problems by difficulty
export const getProblemsByDifficulty = (difficulty) => {
  return problemsData.filter(problem => problem.difficulty === difficulty);
};

// Helper function to get a single problem by ID
export const getProblemById = (id) => {
  return problemsData.find(problem => problem.id === id);
};