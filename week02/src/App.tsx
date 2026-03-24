import { TodoProvider } from './components/TodoContext';
import './App.css'
import Todo from './context/Todo';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <Todo />
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App