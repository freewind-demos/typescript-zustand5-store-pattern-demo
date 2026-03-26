/**
 * TypeScript + Zustand 5 Store Pattern Demo
 *
 * 演示内容：
 * 1. 创建 store
 * 2. 读取状态
 * 3. 修改状态
 * 4. 订阅变化
 */

import { createStore } from 'zustand/vanilla';

// ============================================
// 1. 创建 Store（Zustand 5 风格）
// ============================================

interface CounterState {
  count: number;
  name: string;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setName: (name: string) => void;
}

// 使用 createStore 创建 vanilla store
const counterStore = createStore<CounterState>((set) => ({
  count: 0,
  name: 'Alice',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setName: (name: string) => set({ name }),
}));

console.log('=== Zustand 5 Store Pattern Demo ===\n');

// ============================================
// 2. 读取状态
// ============================================

console.log('--- 读取状态 ---');
console.log('初始状态:', counterStore.getState());

// ============================================
// 3. 修改状态
// ============================================

console.log('\n--- 修改状态 ---');

// 调用 action 修改 count
counterStore.getState().increment();
console.log('increment() 后:', counterStore.getState());

// 调用 action 修改 name
counterStore.getState().setName('Bob');
console.log('setName("Bob") 后:', counterStore.getState());

// 连续调用
counterStore.getState().increment();
counterStore.getState().increment();
counterStore.getState().decrement();
console.log('再 increment x2, decrement x1 后:', counterStore.getState());

// ============================================
// 4. 订阅变化
// ============================================

console.log('\n--- 订阅变化 ---');

// subscribe 会返回 unsubscribe 函数
const unsubscribe = counterStore.subscribe((state, prevState) => {
  console.log(`[订阅回调] count: ${prevState.count} -> ${state.count}`);
});

// 触发变化，看订阅是否生效
counterStore.getState().increment();
counterStore.getState().increment();
counterStore.getState().reset();

// 取消订阅
unsubscribe();

// 再次变化，不触发订阅（已取消）
counterStore.getState().increment();
console.log('取消订阅后 increment，不触发回调');
console.log('当前状态:', counterStore.getState());

// ============================================
// 5. 使用 subscribeWithSelector（更灵活的订阅）
// ============================================

console.log('\n--- subscribeWithSelector 订阅 ---');

// Zustand 5 的 subscribe 支持 selector
const unsubscribeSelector = counterStore.subscribe(
  (state) => state.name,
  (name, prevName) => {
    console.log(`[name 订阅] name: "${prevName}" -> "${name}"`);
  }
);

counterStore.getState().setName('Charlie');
counterStore.getState().setName('David');
counterStore.getState().increment(); // 不触发 name 订阅

unsubscribeSelector();

// ============================================
// 6. 在 React 中使用（仅示意，React 部分不运行）
// ============================================

console.log('\n--- React 中使用示意 ---');
console.log(`
// React 组件中使用（示意代码，不运行）
import { useStore } from 'zustand';

function Counter() {
  const { count, increment } = useStore(counterStore);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
}
`);

// ============================================
// 完整流程总结
// ============================================

console.log('--- 完整流程 ---');
console.log('1. createStore<接口>((set) => ({ ... })) 创建 store');
console.log('2. store.getState() 获取当前状态');
console.log('3. store.getState().action() 调用 action 修改状态');
console.log('4. store.subscribe((state, prevState) => {}) 订阅变化');
console.log('5. 返回的 unsubscribe() 取消订阅');
console.log('6. subscribe 第三个参数可以传 selector 选择监听字段');

console.log('\n=== Demo 完成 ===');
