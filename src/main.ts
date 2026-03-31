/**
 * TypeScript + Zustand 5 Store Pattern Demo
 *
 * 演示内容：
 * 1. 创建 store（见 src/store.ts 与下方 counterStore）
 * 2. 读取状态
 * 3. 修改状态
 * 4. 订阅变化
 */

import { createStore } from 'zustand/vanilla'
import sharedStore from './store'

// ============================================
// 1. 创建 Store（Zustand 5 风格）
// ============================================

interface CounterState {
  count: number
  name: string
  increment: () => void
  decrement: () => void
  reset: () => void
  setName: (name: string) => void
}

const counterStore = createStore<CounterState>((set) => ({
  count: 0,
  name: 'Alice',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setName: (name: string) => set({ name }),
}))

console.log('=== Zustand 5 Store Pattern Demo ===\n')

// ============================================
// 2. 读取状态
// ============================================

console.log('--- 读取状态 ---')
console.log('初始状态:', counterStore.getState())

// ============================================
// 3. 修改状态
// ============================================

console.log('\n--- 修改状态 ---')

// 调用 action 修改 count
counterStore.getState().increment()
console.log('increment() 后:', counterStore.getState())

// 调用 action 修改 name
counterStore.getState().setName('Bob')
console.log('setName("Bob") 后:', counterStore.getState())

// 连续调用
counterStore.getState().increment()
counterStore.getState().increment()
counterStore.getState().decrement()
console.log('再 increment x2, decrement x1 后:', counterStore.getState())

// ============================================
// 4. 订阅变化
// ============================================

console.log('\n--- 订阅变化 ---')

// subscribe 会返回 unsubscribe 函数
const unsubscribe = counterStore.subscribe((state, prevState) => {
  console.log(`[订阅回调] count: ${prevState.count} -> ${state.count}`)
})

// 触发变化，看订阅是否生效
counterStore.getState().increment()
counterStore.getState().increment()
counterStore.getState().reset()

// 取消订阅
unsubscribe()

// 再次变化，不触发订阅（已取消）
counterStore.getState().increment()
console.log('取消订阅后 increment，不触发回调')
console.log('当前状态:', counterStore.getState())

// ============================================
// 5. 监听特定字段变化
// ============================================

console.log('\n--- 监听特定字段 ---')

// 通过在回调中比较新旧值，可以监听特定字段的变化
let prevName = counterStore.getState().name
const unsubscribeName = counterStore.subscribe((state) => {
  if (state.name !== prevName) {
    console.log(`[name 监听] name: "${prevName}" -> "${state.name}"`)
    prevName = state.name
  }
})

counterStore.getState().setName('Charlie')
counterStore.getState().setName('David')
counterStore.getState().increment() // 不触发 name 监听

unsubscribeName()

// ============================================
// 完整流程总结
// ============================================

console.log('\n--- 完整流程 ---')
console.log('1. createStore<接口>((set) => ({ ... })) 创建 store')
console.log('2. store.getState() 获取当前状态')
console.log('3. store.getState().action() 调用 action 修改状态')
console.log('4. store.subscribe((state, prevState) => {}) 订阅变化')
console.log('5. 返回的 unsubscribe() 取消订阅')
console.log('6. 在回调中比较字段值来监听特定变化')

console.log('\n=== Demo 完成 ===')

// 在 DOM 上展示 + 绑定 store.ts 导出的共享 store
const app = document.getElementById('app')!
app.innerHTML = `
  <h1>Zustand 5 Store Pattern Demo</h1>
  <p>打开控制台查看 <code>createStore</code> 演示日志；页面按钮使用 <code>src/store.ts</code>。</p>
  <section id="shared-panel" style="margin:1rem 0;padding:1rem;border:1px solid #333;border-radius:8px;max-width:420px">
    <h2 style="margin-top:0">共享 Store（store.ts）</h2>
    <p id="shared-state"></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" id="btn-inc">count +1</button>
      <button type="button" id="btn-dec">count -1</button>
      <button type="button" id="btn-msg">切换 message</button>
      <button type="button" id="btn-reset">reset</button>
    </div>
  </section>
  <h2>完整代码</h2>
  <pre>${`import { createStore } from 'zustand/vanilla'

interface CounterState {
  count: number
  name: string
  increment: () => void
  decrement: () => void
  reset: () => void
  setName: (name: string) => void
}

const counterStore = createStore<CounterState>((set) => ({
  count: 0,
  name: 'Alice',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setName: (name: string) => set({ name }),
}))

// 读取状态
console.log(counterStore.getState())

// 修改状态
counterStore.getState().increment()

// 订阅变化
const unsubscribe = counterStore.subscribe((state, prevState) => {
  console.log('count:', prevState.count, '->', state.count)
})`}</pre>
`

function renderShared() {
  const el = document.getElementById('shared-state')
  if (!el) return
  const s = sharedStore.getState()
  el.textContent = `count: ${s.count} — message: ${s.message}`
}

renderShared()
sharedStore.subscribe(renderShared)

document.getElementById('btn-inc')?.addEventListener('click', () => {
  sharedStore.getState().increment()
})
document.getElementById('btn-dec')?.addEventListener('click', () => {
  sharedStore.getState().decrement()
})
document.getElementById('btn-msg')?.addEventListener('click', () => {
  const m = sharedStore.getState().message
  sharedStore.getState().setMessage(m.includes('!') ? 'Hello Zustand 5' : 'Hello Zustand 5!')
})
document.getElementById('btn-reset')?.addEventListener('click', () => {
  sharedStore.getState().reset()
})
