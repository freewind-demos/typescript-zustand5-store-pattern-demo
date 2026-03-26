import { createStore } from 'zustand/vanilla'

// 定义状态的类型
interface State {
  count: number
  message: string
}

// 定义操作的类型
interface Actions {
  increment: () => void
  decrement: () => void
  setMessage: (message: string) => void
  reset: () => void
}

// 组合状态和操作，得到完整的 Store 类型
type Store = State & Actions

// 创建 Store 实例
const store = createStore<Store>((set) => ({
  // 初始状态
  count: 0,
  message: 'Hello Zustand 5!',

  // 操作方法
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  setMessage: (message: string) => set({ message }),
  reset: () => set({ count: 0, message: 'Hello Zustand 5!' }),
}))

export default store
