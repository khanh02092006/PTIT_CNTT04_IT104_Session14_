import React, { Component } from "react";

type Props = {
    taskTitle: string;
    onConfirm: (newTitle: string) => void;
    onCancel: () => void;
};

type State = { value: string; error: string };

export default class EditModal extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { value: props.taskTitle, error: "" };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ value: e.target.value, error: "" });
    };

    handleConfirm = () => {
        if (!this.state.value.trim()) {
            this.setState({ error: "Tên công việc không được để trống" });
            return;
        }
        this.props.onConfirm(this.state.value.trim());
    };

    render() {
        const { onCancel } = this.props;
        const { value, error } = this.state;
        return (
            <div className="modal-overlay">
                <div className="modal">
                    <h3>Cập nhật công việc</h3>
                    <input
                        type="text"
                        value={value}
                        onChange={this.handleChange}
                        placeholder="Tên công việc..."
                    />
                    {error && <p className="err">{error}</p>}
                    <div className="modal-actions">
                        <button onClick={onCancel}>Hủy</button>
                        <button className="confirm" onClick={this.handleConfirm}>
                            Đồng ý
                        </button>
                    </div>
                </div>
            </div>
        );
    }
}
