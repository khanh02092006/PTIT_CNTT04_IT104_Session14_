import React, { Component } from "react";

type Props = { onConfirm: () => void; onCancel: () => void };

export default class ConfirmModal extends Component<Props> {
    render() {
        const { onConfirm, onCancel } = this.props;
        return (
            <div className="modal-overlay">
                <div className="modal">
                    <h3>Xác nhận</h3>
                    <p>Bạn có chắc muốn xóa công việc này không?</p>
                    <div className="modal-actions">
                        <button onClick={onCancel}>Hủy</button>
                        <button className="confirm" onClick={onConfirm}>
                            Đồng ý
                        </button>
                    </div>
                </div>
            </div>
        );
    }
}
