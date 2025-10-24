// 1-masala
// https://leetcode.com/problems/merge-two-sorted-lists/

// function mergeTwoLists(list1, list2) {
//   let res = { first: -1, next: null };
//   let current = res;
//   while (list1 && list2) {
//     if (list1.val < list2.val) {
//       current.next = list1;
//       list1 = list1.next;
//     } else {
//       current.next = list2;
//       list2 = list2.next;
//     }
//     current = current.next;
//   }
//   current.next = list1 || list2;
//   return res.next;
// }
// console.log(mergeTwoLists([1, 3, 4, 6], [1, 4, 5, 2]));



// 2-masala
// https://leetcode.com/problems/add-binary/

// function addBinary(a, b) {
//   let i = a.length - 1;
//   let j = b.length - 1;
//   let num = 0;
//   let result = [];
//   while (i >= 0 || j >= 0 || num) {
//     let sum = num;
//     if (i >= 0) {
//       sum += parseInt(a[i--]);
//     }
//     if (j >= 0) {
//       sum += parseInt(b[j--]);
//     }
//     result.push(sum % 2);
//     num = Math.floor(sum / 2);
//   }
//   return result.reverse().join("");
// }
// console.log(addBinary("1010", "1011"));



// 3-masala
// https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/

// function hasSameDigits(s) {
//   if (s.length === 2) {
//     return s[0] === s[1];
//   }
//   while (s.length > 2) {
//     let next = "";
//     for (let i = 0; i < s.length - 1; i++) {
//       let a = Number(s[i]);
//       let b = Number(s[i + 1]);
//       next += (a + b) % 10;
//     }
//     s = next;
//   }
//   return s[0] === s[1];
// }
// console.log(hasSameDigits("1231"));



// 4-masala
// https://leetcode.com/problems/maximum-product-of-three-numbers/

// function maximumProduct(nums) {
//   nums.sort((a, b) => a - b);
//   let n = nums.length;
//   return Math.max(
//     nums[n - 1] * nums[n - 2] * nums[n - 3],
//     nums[0] * nums[1] * nums[n - 1]
//   );
// }
// console.log(maximumProduct([-10, -10, 5, 2]));



// 5-masala
https://leetcode.com/problems/divisor-game/

function divisorGame(n) {
  if (n % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(divisorGame(2));
