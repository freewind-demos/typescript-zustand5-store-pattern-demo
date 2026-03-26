# TypeScript + Zustand 5 Store Pattern

## 简介

本 Demo 演示如何在 TypeScript 中使用 Zustand 5 创建 store、读取状态、修改状态、订阅变化。Zustand 是一个轻量级的状态管理库，Zustand 5 使用新的 `createStore` API。

## 快速开始

### 环境要求

- Node.js 18+
- TypeScript

### 运行

```bash
npm install
npm run dev
```

## 概念讲解

### 第一部分：创建 Store

Zustand 5 使用 `createStore` 函数创建 vanilla store：

```typescript
import { createStore } from 'zustand/vanilla';

interface CounterState {
  count: number;
  name: string;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setName: (name: string) => void;
}

const counterStore = createStore<CounterState>((set) => ({
  count: 0,
  name: 'Alice',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setName: (name: string) => set({ name }),
}));
```

`createStore` 接收一个回调函数，回调函数的参数是 `set`，用来定义如何更新状态。`set` 函数接收一个函数或对象来更新状态。

### 第二部分：读取状态

使用 `getState()` 方法获取当前状态：

```typescript
const currentState = counterStore.getState();
console.log(currentState.count); // 0
console.log(currentState.name);  // 'Alice'
```

### 第三部分：修改状态

通过解构获取 action 直接调用：

```typescript
counterStore.getState().increment();
counterStore.getState().setName('Bob');
```

### 第四部分：订阅变化

使用 `subscribe` 方法订阅状态变化：

```typescript
const unsubscribe = counterStore.subscribe((state, prevState) => {
  console.log(`count: ${prevState.count} -> ${state.count}`);
});

counterStore.getState().increment(); // 触发订阅
unsubscribe(); // 取消订阅
```

`subscribe` 返回一个 `unsubscribe` 函数，调用它可以取消订阅。

### 第五部分：带 Selector 的订阅

Zustand 5 支持只订阅特定字段变化：

```typescript
const unsubscribeSelector = counterStore.subscribe(
  (state) => state.name,  // selector：只关心 name 字段
  (name, prevName) => {
    console.log(`name: "${prevName}" -> "${name}"`);
  }
);
```

## 完整示例

完整代码在 `src/index.ts`：

```typescript
import { createStore } from 'zustand/vanilla';

interface CounterState {
  count: number;
  name: string;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setName: (name: string) => void;
}

const counterStore = createStore<CounterState>((set) => ({
  count: 0,
  name: 'Alice',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setName: (name: string) => set({ name }),
}));

// 读取状态
console.log(counterStore.getState());

// 修改状态
counterStore.getState().increment();

// 订阅变化
const unsubscribe = counterStore.subscribe((state, prevState) => {
  console.log('状态变化:', prevState, '->', state);
});

counterStore.getState().increment();
unsubscribe();
```

## 完整讲解

Zustand 5 的核心是 `createStore` 函数，它返回一个 store 实例。Store 包含：

- `getState()`：获取当前状态
- `set()`：更新状态的内部方法（在 action 中使用）
- `subscribe()`：订阅状态变化

在 Zustand 5 中，状态和 action 都放在同一个对象里，通过 `set` 函数来更新状态。`set` 可以接收一个函数，函数接收当前状态返回新状态，也可以直接接收一个对象合并到状态。

订阅机制使用发布-订阅模式，当状态变化时，所有订阅者都会收到通知。`subscribe` 返回的函数可以用来取消订阅。

如果只想监听某个特定字段的变化，可以传入 selector 函数作为第一个参数，这样只有选中的字段变化时才会触发回调。

在 React 中使用时，配合 `useStore` hook 可以实现响应式更新，但本 Demo 聚焦于 vanilla store 的用法。
