import React, { Component } from "react";


export type Task = { id: number; title: string; completed: boolean };

type Props = {
    tasks: Task[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void; // thêm prop edit
};

export default class TodoList extends Component<Props> {
    render() {
        const { tasks, onToggle, onDelete, onEdit } = this.props;

        return (
            <ul className="todo-list">
                {tasks.map((t) => (
                    <li key={t.id}>
                        <label>
                            <input
                                type="checkbox"
                                checked={t.completed}
                                onChange={() => onToggle(t.id)}
                            />
                            <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
                                {t.title}
                            </span>
                        </label>

                        <span className="actions">
                            <button className="edit" onClick={() => onEdit(t.id)} title="Sửa">

                            </button>
                            <button className="delete" onClick={() => onDelete(t.id)} title="Xóa">

                            </button>
                        </span>
                    </li>
                ))}
            </ul>
        );
    }
}
