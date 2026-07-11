# 📝 Todo App — React + localStorage

Aplikasi Todo List sederhana menggunakan React dan localStorage untuk persistensi data. Project ini dibuat sebagai latihan fundamental Full Stack Developer.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-brightgreen) ![CSS](https://img.shields.io/badge/CSS-Custom-ff69b4)

---

## ✨ Fitur

- **Add Todo** — Tambah task baru
- **Toggle Complete** — Tandai task selesai / belum
- **Edit Todo** — Double-click untuk edit langsung
- **Delete Todo** — Hapus task yang tidak diperlukan
- **Filter** — Filter berdasarkan All / Active / Completed
- **Clear Completed** — Hapus semua task yang sudah selesai sekaligus
- **Persistence** — Data tersimpan di localStorage (survive saat refresh)
- **Responsive** — Tampilan mobile-friendly

---

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js v18+
- npm atau yarn

### Installation

```bash
# Clone / navigate ke project
cd ~/project-references/todo-app-react

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output akan ada di folder `dist/`

---

## 📁 Struktur Project

```
src/
├── components/
│   ├── TodoForm.jsx      # Form input untuk menambah todo
│   ├── TodoItem.jsx      # Komponen individual todo (view + edit mode)
│   ├── TodoList.jsx      # Container list + empty state
│   └── TodoFilter.jsx    # Tombol filter All/Active/Completed
├── hooks/
│   └── useLocalStorage.js  # Custom hook untuk persistensi localStorage
├── App.jsx              # Main component, semua state logic di sini
├── App.css              # Styling lengkap (tanpa framework)
└── main.jsx             # Entry point React
```

---

## 🧠 Konsep yang Dipelajari

### 1. Component Architecture
Setiap komponen punya tanggung jawab tunggal:
- `TodoForm` — hanya handle input dan submit
- `TodoItem` — hanya handle tampilan dan interaksi satu todo
- `TodoList` — hanya render list dan handle empty state
- `TodoFilter` — hanya render filter buttons

### 2. Custom Hook (`useLocalStorage`)
```javascript
const [todos, setTodos] = useLocalStorage('todos', initialValue);
```
- Hook ini reusable untuk menyimpan state apapun ke localStorage
- Handle JSON parse/stringify
- Handle error cases (localStorage penuh, dll)

### 3. State Management
- Semua state ada di `App.jsx` (single source of truth)
- Child components terima props dan callback functions
- `useMemo` dipakai untuk computed values (filtered todos, counts)

### 4. localStorage Persistence
```javascript
// Key: 'todos'
// Value: Array of { id, text, completed }
// Data survive page refresh dan browser restart
```

---

## 🎯 Alur Data (Data Flow)

### Mermaid Diagram — User Flow

```mermaid
flowchart TD
    Start([👤 User Opens App]) --> LoadData[📦 Load from localStorage]
    LoadData --> CheckData{Data exists?}
    CheckData -->|Yes| UseData[Use stored todos]
    CheckData -->|No| UseInitial[Use initial sample todos]

    UseData --> RenderUI[🎨 Render UI]
    UseInitial --> RenderUI

    RenderUI --> WaitUser[⏳ Wait for User Action]

    WaitUser -->|Type + Enter| AddTodo[➕ Add New Todo]
    AddTodo --> UpdateState[📝 Update State]
    UpdateState --> SaveLS[💾 Save to localStorage]
    SaveLS --> ReRender[🔄 Re-render UI]

    WaitUser -->|Click Checkbox| ToggleTodo[☑️ Toggle Complete]
    ToggleTodo --> UpdateState

    WaitUser -->|Double Click| EditMode[✏️ Enter Edit Mode]
    EditMode --> WaitSave{User Submit?}
    WaitSave -->|Save| UpdateTodo[📝 Update Todo Text]
    WaitSave -->|Cancel/Esc| CancelEdit[❌ Cancel Edit]
    UpdateTodo --> UpdateState
    CancelEdit --> ReRender

    WaitUser -->|Click Trash| DeleteTodo[🗑️ Delete Todo]
    DeleteTodo --> UpdateState

    WaitUser -->|Click Filter| FilterTodos[🔍 Filter Todos]
    FilterTodos --> ApplyFilter[Apply Filter Logic]
    ApplyFilter --> ReRender

    WaitUser -->|Click Clear Done| ClearCompleted[🧹 Clear Completed]
    ClearCompleted --> UpdateState

    WaitUser -->|Refresh Page| LoadData

    style Start fill:#6366f1,color:#fff
    style LoadData fill:#f59e0b,color:#fff
    style SaveLS fill:#22c55e,color:#fff
    style ReRender fill:#6366f1,color:#fff
```

### Mermaid Diagram — State Management

```mermaid
stateDiagram-v2
    [*] --> AppMounted: App loads

    AppMounted --> HasLocalStorage: Check localStorage
    HasLocalStorage -->|Data exists| LoadTodos: Parse JSON
    HasLocalStorage -->|Empty| UseInitial: Use default todos

    LoadTodos --> TodosReady
    UseInitial --> TodosReady

    state TodosReady {
        [*] --> AllTodos: Full todo list
        AllTodos --> FilteredByAll: filter = 'all'
        AllTodos --> FilteredByActive: filter = 'active'
        AllTodos --> FilteredByCompleted: filter = 'completed'
    }

    TodosReady --> UserInteracts: User acts

    state UserInteracts {
        [*] --> Idle
        Idle --> Adding: Type + Enter
        Adding --> Idle: New todo added
        Idle --> Toggling: Click checkbox
        Toggling --> Idle: Toggle complete
        Idle --> Editing: Double click text
        Editing --> Saving: Submit edit
        Editing --> Canceling: Press Esc/Cancel
        Saving --> Idle: Text updated
        Canceling --> Idle: No change
        Idle --> Deleting: Click trash
        Deleting --> Idle: Todo removed
    }

    UserInteracts --> TodosReady: State changes

    TodosReady --> [*]: Page unmounts
```

### Mermaid Diagram — localStorage Operations

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant React as ⚛️ React App
    participant Hook as 🪝 useLocalStorage
    participant LS as 💾 localStorage
    participant Browser as 🌐 Browser

    Browser->>React: App mounts
    React->>Hook: Initialize useLocalStorage('todos')
    Hook->>LS: window.localStorage.getItem('todos')
    LS-->>Hook: Return stored JSON or null
    Hook-->>React: Return initial state

    User->>React: Add todo
    React->>Hook: setTodos(newTodos)
    Hook->>LS: window.localStorage.setItem('todos', JSON.stringify(newTodos))
    LS-->>Hook: Success
    Hook-->>React: Trigger re-render
    React-->>User: UI updates

    User->>React: Refresh page
    React->>Hook: Re-initialize
    Hook->>LS: getItem('todos')
    LS-->>Hook: Return persisted data
    Hook-->>React: Restored state
    React-->>User: Same todos shown ✓
```

### Data Structure Flow

```mermaid
graph LR
    subgraph TodoObject["📝 Todo Object"]
        A1["id: string<br/>'123-abc'"] --> A["Todo"]
        A2["text: string<br/>'Buy milk'"] --> A
        A3["completed: boolean<br/>false"] --> A
    end

    subgraph TodoArray["📋 Todos Array (localStorage)"]
        B1["Todo 1"] --> B["[Todo, Todo, Todo]"]
        B2["Todo 2"] --> B
        B3["Todo 3"] --> B
    end

    subgraph localStorage["💾 localStorage"]
        C["'todos'"] --> D["JSON String"]
    end

    B --> C
    D -->|JSON.parse| B

    style A fill:#6366f1,color:#fff
    style B fill:#22c55e,color:#fff
    style C fill:#f59e0b,color:#fff
```

---

## 📝 Sample Data Structure

```javascript
// localStorage key: 'todos'
[
  {
    "id": "1234567890-abc123",
    "text": "Learn React fundamentals",
    "completed": true
  },
  {
    "id": "1234567890-def456",
    "text": "Build a Todo App",
    "completed": false
  }
]
```

---

## 🔧 Potensi Upgrade / Improvements

Kalau mau latihan lebih, beberapa fitur yang bisa ditambahkan:

| Fitur | Complexity | Deskripsi |
|-------|------------|-----------|
| Priority Levels | 🟢 Easy | High / Medium / Low priority dengan warna |
| Due Dates | 🟢 Easy | Tanggal deadline dengan visual indicator |
| Categories/Tags | 🟡 Medium | Group todos berdasarkan kategori |
| Drag & Drop | 🟡 Medium | Urutkan todos dengan drag |
| Dark Mode | 🟢 Easy | Toggle dark/light theme |
| Multiple Lists | 🟡 Medium | Pisahkan todos ke beberapa list |
| Keyboard Shortcuts | 🟡 Medium | Enter untuk submit, Esc untuk cancel |
| Animated Transitions | 🟡 Medium | Animasi saat add/remove/edit |
| Sync ke Backend | 🔴 Hard | Replace localStorage dengan API call |

---

## 📚 Referensi Belajar

- [React Docs — Thinking in React](https://react.dev/learn/thinking-in-react)
- [MDN — localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Vite — Getting Started](https://vitejs.dev/guide/)

---

## 👤 Author

Project latihan Full Stack Developer — Rons

---

*Last updated: Juli 2026*
