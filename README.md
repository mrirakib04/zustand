# Zustand Implementation Practice

A simple project to learn how to manage global state using **Zustand** with **React** and **TypeScript**. This project shows how to create a store, read data, and update it without using complex tools like Context API or Redux.

## 📂 Project Structure

```text
└── 📁zustand
    └── 📁.vscode
        ├── settings.json
    └── 📁public
        ├── vite.svg
    └── 📁src
        └── 📁assets
            ├── counterStore.png
            ├── countUse.png
            ├── react.svg
            ├── setCountUse.png
        └── 📁components
            └── 📁Counter
                ├── Count.tsx
                ├── Counter.tsx
                ├── CounterContainer.tsx
                ├── CounterController.tsx
                ├── CounterFunc.tsx
        └── 📁store
            ├── useCounterStore.ts
        ├── App.css
        ├── App.tsx
        ├── index.css
        ├── main.tsx
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── tsconfig.app.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    └── vite.config.ts

```

---

## 🛠️ How it Works

### 1. Store Declaration

This is where we define our global state. We use an `interface` to tell TypeScript what our data looks like. The store holds the `count` value and a function called `setCount` to change it.

```jsx
import { create } from "zustand";

interface CounterState {
  count: number;
  setCount: (value: number) => void;
}

const useCounterStore =
  create <
  CounterState >
  ((set) => ({
    count: 0,
    setCount: (value) => set({ count: value }),
  }));

export default useCounterStore;
```

_File: `src/store/useCounterStore.ts_`

### 2. Using the Count (Visualizer)

To show the number on the screen, we use a **selector**. This tells the component to only watch the `count` variable. This makes the app faster because the component only updates when the count changes.

```jsx
import useCounterStore from "../../store/useCounterStore";

const Count = () => {
  const count = useCounterStore((state) => state.count);
  return (
    <div className="md:p-10 p-5 lg:py-20 rounded-3xl flex flex-col gap-5 items-center border-2 border-black w-full">
      <h2 className="text-2xl font-bold">Counter Visualizer</h2>
      <h3 className="text-purple-800 text-3xl font-medium">Count = {count}</h3>
    </div>
  );
};

export default Count;
```

_File: `src/components/Counter/Count.tsx_`

### 3. Updating the Count (Modifier)

To change the data, we call the `setCount` method from the store. In this example, clicking the button takes the current count and adds **+1** to it.

```jsx
import useCounterStore from "../../store/useCounterStore";

const CounterFunc = () => {
  const setCount = useCounterStore((state) => state.setCount);
  const count = useCounterStore((state) => state.count);

  return (
    <div className="md:p-10 p-5 lg:py-20 rounded-3xl flex flex-col gap-5 items-center border-2 w-full">
      <h2 className="text-2xl font-bold">Counter Modifier</h2>
      <button
        onClick={() => setCount(count + 1)}
        className="px-8 cursor-pointer py-2 rounded-xl bg-purple-700 text-white hover:bg-purple-800 text-lg font-medium"
      >
        Count +1
      </button>
    </div>
  );
};

export default CounterFunc;
```

_File: `src/components/Counter/CounterFunc.tsx_`

---

## ✨ Features

- **Simple:** No need for Providers to wrap the app.
- **Fast:** Components only re-render when the specific data they use changes.
- **Type Safe:** Uses TypeScript to prevent errors while coding.

## Conclusion

Thank you for checking out my repository. If you have any feedback or suggestions, feel free to reach out!

---

Developed by **Md Rakibul Islam Rakib**

- **Email:** [mdrakibulislam11928@gmail.com](mailto:mdrakibulislam11928@gmail.com)
- **Phone:** [+8801955151970](tel:+8801955151970)
- **LinkedIn:** [linkedin.com/in/webdev-rakib](https://www.linkedin.com/in/webdev-rakib/)
