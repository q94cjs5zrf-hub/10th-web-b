import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import { useTodo } from "../components/TodoContext";
import { useTheme } from "./ThemeContext";

const Todo = () => {
    const { todos, completeTodo, deleteTodo, doneTodos } = useTodo();
    const { isDarkMode, toggleDarkMode } = useTheme();

    return (
        <div className={isDarkMode ? "dark-mode" : ""}>
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: isDarkMode ? "#111827" : "#e5eaed",
                color: isDarkMode ? "#ffffff" : "#000000",
            }}
        >
            <div
                className="todo-container"
                style={{
                    backgroundColor: isDarkMode ? "#1f2937" : "#f4f4f4",
                    color: isDarkMode ? "#ffffff" : "#000000",
                }}
            >
                <h1 className="todo-container__header">MY TODO</h1>

                <button
                    type="button"
                    onClick={toggleDarkMode}
                    style={{
                        backgroundColor: isDarkMode ? "#374151" : "#d1d5db",
                        color: isDarkMode ? "#ffffff" : "#000000",
                        border: "none",
                        borderRadius: "8px",
                        padding: "10px 16px",
                        marginBottom: "20px",
                        cursor: "pointer",
                    }}
                >
                    {isDarkMode ? "라이트모드" : "다크모드"}
                </button>

                <TodoForm />

                <div
                    className="render-container"
                    style={{
                        color: isDarkMode ? "#ffffff" : "#000000",
                    }}
                >
                    <TodoList
                        title="할 일"
                        todos={todos}
                        buttonLabel="완료"
                        buttonColor="#28a745"
                        onClick={completeTodo}
                    />
                    <TodoList
                        title="완료"
                        todos={doneTodos}
                        buttonLabel="삭제"
                        buttonColor="#dc3545"
                        onClick={deleteTodo}
                    />
                </div>
            </div>
            </div>
        </div>
    );
};

export default Todo;