import React, { Component } from "react";
// import "./GenderForm.css";

type Gender = "Nam" | "Nữ" | "Khác";

type State = {
    gender: Gender | ""; // chưa chọn
};

export default class GenderForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = { gender: "" };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ gender: e.target.value as Gender });
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { gender } = this.state;

        // Trước khi submit (chuỗi thô)
        console.log(`{ gender: '${gender}' }`);

        // Sau khi submit (object)
        console.log("gender:", { gender });

        // Reset nếu muốn:
        // this.setState({ gender: "" });
    };

    render() {
        const { gender } = this.state;

        return (
            <div className="card small">
                <h3>Giới tính:</h3>
                <form onSubmit={this.handleSubmit} className="radio-group">
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Nam"
                            checked={gender === "Nam"}
                            onChange={this.handleChange}
                        />
                        Nam
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Nữ"
                            checked={gender === "Nữ"}
                            onChange={this.handleChange}
                        />
                        Nữ
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Khác"
                            checked={gender === "Khác"}
                            onChange={this.handleChange}
                        />
                        Khác
                    </label>

                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
}
