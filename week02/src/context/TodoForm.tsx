import { useState, type FormEvent } from "react";
import { useTodo } from "../components/TodoContext";
import { useTheme } from "./ThemeContext";

const TodoForm = () => {
    const [input, setInput] = useState<string>("");
    const { addTodo } = useTodo();
    const { isDarkMode } = useTheme();

    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        const text = input.trim();
        if (!text) return;

        addTodo(text);
        setInput("");
    };

    return (
        <form onSubmit={handleSubmit} className="todo-container__form">
            <input
                value={input}
                onChange={(e): void => setInput(e.target.value)}
                type="text"
                className={`todo-container__input ${
                isDarkMode ? "bg-gray-700 text-white placeholder-gray-300" : ""
                }`}
                placeholder="할 일 입력"
                required
            />
            <button type="submit" className="todo-container__button">
                할 일 추가
            </button>
        </form>
    );
};

export default TodoForm;