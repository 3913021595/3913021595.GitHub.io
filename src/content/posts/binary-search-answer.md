---
title: "二分答案：把最优化问题变成判定问题"
description: "什么时候可以二分答案？如何写出一份不越界、不卡死的模板？用最大化最小值问题串起单调性、边界与复杂度。"
publishedAt: 2026-12-18
category: "算法题解"
tags: ["二分", "算法", "C++"]
cover: "/assets/covers/binary-search-answer.webp"
---

## 什么时候能二分答案

看到“最大值最小”或者“最小值最大”，很多题的第一反应就是二分答案。

但真正重要的并不是这些字眼，而是问题能否改写成：

> 是否存在一种方案，使答案不小于 $x$？

如果这个判定问题的真假随 $x$ 增大而单调变化，我们就可以在答案的值域上二分。设答案为 $A$，那么通常会出现这两种形式之一：

- 判定“能否让答案至少为 $x$”对 $x \le A$ 为真；
- 判定“能否在代价不超过 $x$ 时完成”对 $x \ge A$ 为真。

前者找最后一个为真的位置，后者找第一个为真的位置。

## 一个典型模型

有 $n$ 段长度为正整数的绳子，要从中剪出 $k$ 段长度相同的绳子，问每段最长是多少。

对于长度 $x$，每根绳子可以贡献 $\lfloor L_i / x \rfloor$ 段。因此检查“能否至少剪出 $k$ 段”只需要扫一遍：

$$
\sum_{i=1}^{n}\left\lfloor\frac{L_i}{x}\right\rfloor \ge k
$$

这个条件显然随着 $x$ 的增大而越来越难成立。于是可以二分 $x$。

```cpp
bool check(long long x) {
    long long cnt = 0;
    for (long long len : a) {
        cnt += len / x;
        if (cnt >= k) return true;
    }
    return false;
}

long long lo = 1, hi = *max_element(a.begin(), a.end()), ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (check(mid)) {
        ans = mid;       // mid 可行，试着把答案变大
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

## 两种好用的循环写法

### 寻找最后一个满足条件的值

```cpp
while (lo < hi) {
    long long mid = lo + (hi - lo + 1) / 2;
    if (check(mid)) lo = mid;
    else hi = mid - 1;
}
// 循环结束时 lo 就是答案
```

这里中点要向上取整。否则当 $lo+1=hi$ 时，若 `check(lo)` 为真，区间长度不会缩小，程序就会死循环。

### 寻找第一个满足条件的值

```cpp
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (check(mid)) hi = mid;
    else lo = mid + 1;
}
```

这一种向下取整即可。两种写法不要混用。

## 边界与复杂度

先确定一个**必然在答案范围内**的区间，再让每次检查都在这个闭区间内进行。

- 如果答案可能为 $0$，下界就要从 $0$ 开始；
- 上界取“任何合法答案都不可能超过的值”，宁可稍大，不要偏小；
- 计算中点时使用 `lo + (hi - lo) / 2`，避免两个大数相加溢出。

若值域大小为 $V$，一次判定通常需要 $O(n)$，那么总复杂度为 $O(n\log V)$。二分只负责把寻找答案的代价从 $V$ 次判定压到 $\log V$ 次，**判定函数本身的正确性仍然是关键**。

> **易错点**：不是所有“最优化”都能二分。先验证单调性，再去写二分；也不要看到最大值最小就直接套模板，有时贪心或动态规划会更直接。
