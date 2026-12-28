---
title: "线性筛：从埃氏筛到欧拉筛"
description: "为什么每个合数只需要被它最小的质因子筛掉一次？从朴素筛法出发，整理欧拉筛的状态设计与复杂度证明。"
publishedAt: 2026-12-24
updatedAt: 2026-12-26
category: "学习笔记"
tags: ["数论", "线性筛", "C++"]
cover: "/assets/covers/linear-sieve.webp"
---

## 问题

给定 $n$，求 $1\ldots n$ 中的所有质数。这个问题足够经典，但它也是理解“如何用线性时间做重复劳动合并”的好入口。

朴素的做法是：对每个数 $i$，枚举 $2\ldots\sqrt{i}$ 试除。单个数的代价是 $O(\sqrt i)$，总代价约 $O(n\sqrt n)$。数字一大就不好看了。

## 埃拉托斯特尼筛

埃氏筛换了一个角度：一个质数的倍数一定是合数。

```cpp
vector<bool> is_prime(n + 1, true);
is_prime[0] = is_prime[1] = false;
for (int i = 2; 1LL * i * i <= n; ++i) {
    if (!is_prime[i]) continue;
    for (int j = i * i; j <= n; j += i) {
        is_prime[j] = false;
    }
}
```

它的复杂度是 $O(n\log\log n)$，日常使用已经非常快。不过，有些合数会被重复标记：例如 $30$ 会先后被 $2,3,5$ 标记三次。

## 让每个合数只被标记一次

欧拉筛的想法是给每个合数指定**唯一**的产生方式：

> 每个合数 $x$，都只被它最小的质因子 $p$ 标记。

维护一个质数表 `primes`。当外层枚举到 $i$ 时，从小到大枚举其中的质数 $p$：

- 必须保证 $p \le \text{lpf}(i)$，其中 $\text{lpf}(i)$ 是 $i$ 的最小质因子；
- 一旦 $i \times p > n$，立即停止；
- 用 $i \times p$ 标记合数，然后继续看下一个质数。

这里的限制写成数学语言，就是筛掉 $i \times p$ 时，$p$ 必须是这个新数的最小质因子。

## 模板代码

```cpp
vector<int> primes;
vector<bool> composite(n + 1, false);

for (int i = 2; i <= n; ++i) {
    if (!composite[i]) primes.push_back(i);
    for (int p : primes) {
        if (p > n / i) break;      // 防止 i * p 溢出
        composite[i * p] = true;
        if (i % p == 0) break;     // p 已是 i 的最小质因子
    }
}
```

注意 `if (i % p == 0) break;`：当 $p$ 第一次整除 $i$ 时，它已经是 $i$ 的最小质因子。再继续枚举更大的质数，得到的 $i \times p$ 就一定会被更小的质因子重复标记。

## 为什么是线性的

设 $x = i \times p$ 被标记，$p$ 是 $x$ 的最小质因子。那么 $i = x / p$，并且 $p \le \text{lpf}(i)$，所以这一对 $(i,p)$ 一定会被枚举到。

反过来，循环里产生的每个 $x$ 都满足 $p$ 是它的最小质因子，因此 $x$ 至多被产生一次。每个合数贡献 $O(1)$ 次操作，总复杂度就是 $O(n)$。

| 筛法 | 时间复杂度 | 空间复杂度 | 合数是否可能重复标记 |
| --- | --- | --- | --- |
| 试除 | $O(n\sqrt n)$ | $O(n)$ | 不涉及 |
| 埃氏筛 | $O(n\log\log n)$ | $O(n)$ | 可能 |
| 欧拉筛 | $O(n)$ | $O(n)$ | 不会 |

> **小结**：线性筛真正优化的不是“每个数试一遍”，而是给每一次标记都找到一个唯一的负责人。这个“唯一性”的思路，在后面学莫比乌斯反演和筛法求积性函数时还会反复遇到。
