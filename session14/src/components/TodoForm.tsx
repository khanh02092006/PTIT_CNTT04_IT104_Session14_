import React, { Component } from "react";

type Props = { onAdd: (title: string) => void };
type State = { title: string; error: string };

export default class TodoForm extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { title: "", error: "" };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ title: e.target.value, error: "" });
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!this.state.title.trim()) {
            this.setState({ error: "Tên công việc không được để trống" });
            return;
        }
        this.props.onAdd(this.state.title.trim());
        this.setState({ title: "", error: "" });
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit} className="todo-form">
                <input
                    type="text"
                    value={this.state.title}
                    onChange={this.handleChange}
                    placeholder="Nhập tên công việc..."
                />
                <button type="submit">Thêm</button>
                {this.state.error && <p className="err">{this.state.error}</p>}
            </form>
        );
    }
}
