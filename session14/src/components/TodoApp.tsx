import React, { Component } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import type { Task } from "./TodoList";
import ConfirmModal from "./ConfirmModal";
import EditModal from "./EditModal";

type State = {
    tasks: Task[];
    showModal: boolean;
    deleteId: number | null;
    showEdit: boolean;
    editId: number | null;
};

const LS_KEY = "tasks";

function loadTasks(): Task[] {
    try {
        const raw = localStorage.getItem(LS_KEY);
        const data = raw ? JSON.parse(raw) : [];
        if (
            Array.isArray(data) &&
            data.every(
                (t) =>
                    typeof t.id === "number" &&
                    typeof t.title === "string" &&
                    typeof t.completed === "boolean"
            )
        ) {
            return data as Task[];
        }
        return [];
    } catch {
        return [];
    }
}

function saveTasks(list: Task[]) {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
}

export default class TodoApp extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            tasks: loadTasks(),
            showModal: false,
            deleteId: null,
            showEdit: false,
            editId: null,
        };
    }

    addTask = (title: string) => {
        const newTask: Task = { id: Date.now(), title, completed: false };
        const tasks = [...this.state.tasks, newTask];
        this.setState({ tasks });
        saveTasks(tasks);
    };

    toggleTask = (id: number) => {
        const tasks = this.state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.setState({ tasks });
        saveTasks(tasks);
    };

    // Xóa
    askDelete = (id: number) => this.setState({ showModal: true, deleteId: id });

    confirmDelete = () => {
        if (this.state.deleteId == null) return;
        const tasks = this.state.tasks.filter((t) => t.id !== this.state.deleteId);
        this.setState({ tasks, showModal: false, deleteId: null });
        saveTasks(tasks);
    };

    cancelDelete = () => this.setState({ showModal: false, deleteId: null });

    // Sửa
    askEdit = (id: number) => this.setState({ showEdit: true, editId: id });

    confirmEdit = (newTitle: string) => {
        if (this.state.editId == null) return;
        const tasks = this.state.tasks.map((t) =>
            t.id === this.state.editId ? { ...t, title: newTitle } : t
        );
        this.setState({ tasks, showEdit: false, editId: null });
        saveTasks(tasks);
    };

    cancelEdit = () => this.setState({ showEdit: false, editId: null });

    render() {
        const { tasks, showModal, showEdit, editId } = this.state;
        const completedCount = tasks.filter((t) => t.completed).length;

        return (
            <div className="card todo">
                <h2>Danh sách công việc</h2>

                <TodoForm onAdd={this.addTask} />

                <TodoList
                    tasks={tasks}
                    onToggle={this.toggleTask}
                    onDelete={this.askDelete}
                    onEdit={this.askEdit}
                />

                <p className="summary">
                    Công việc đã hoàn thành: {completedCount}/{tasks.length}
                </p>

                {showModal && (
                    <ConfirmModal
                        onConfirm={this.confirmDelete}
                        onCancel={this.cancelDelete}
                    />
                )}

                {showEdit && (
                    <EditModal
                        taskTitle={
                            editId ? tasks.find((t) => t.id === editId)?.title || "" : ""
                        }
                        onConfirm={this.confirmEdit}
                        onCancel={this.cancelEdit}
                    />
                )}

                {tasks.length > 0 && tasks.every((t) => t.completed) && (
                    <p className="ok">Hoàn thành công việc</p>
                )}
            </div>
        );
    }
}
