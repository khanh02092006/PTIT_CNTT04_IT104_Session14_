import React, { Component } from "react";


type Product = {
    productCode: string;
    productName: string;
    price: number;
    quantity: number;
};

type State = Product;

export default class ProductForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            productCode: "",
            productName: "",
            price: 0,
            quantity: 1,
        };
    }

    handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        // ép kiểu number cho price/quantity
        if (name === "price" || name === "quantity") {
            this.setState({ [name]: Number(value) } as unknown as Pick<State, keyof State>);
        } else {
            this.setState({ [name]: value } as unknown as Pick<State, keyof State>);
        }
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const product: Product = { ...this.state };

        // Log “trước khi submit” (chuỗi thô)
        console.log(
            `{productCode: '${product.productCode}', productName: '${product.productName}', price: ${product.price}, quantity: ${product.quantity}}`
        );

        // Log “sau khi submit” (object thật)
        console.log("product:", product);

        // nếu muốn reset form, bỏ comment dòng dưới
        // this.setState({ productCode: "", productName: "", price: 0, quantity: 1 });
    };

    render() {
        const { productCode, productName, price, quantity } = this.state;

        return (
            <div className="card">
                <h2>Thêm mới sản phẩm</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>Mã sản phẩm</label>
                    <input
                        type="text"
                        name="productCode"
                        value={productCode}
                        onChange={this.handleChange}
                        placeholder="VD: SP001"
                        required
                    />

                    <label>Tên sản phẩm</label>
                    <input
                        type="text"
                        name="productName"
                        value={productName}
                        onChange={this.handleChange}
                        placeholder="VD: Cam da xanh"
                        required
                    />

                    <label>Giá</label>
                    <input
                        type="number"
                        name="price"
                        value={price}
                        onChange={this.handleChange}
                        min={0}
                        step={1000}
                        placeholder="VD: 20000"
                        required
                    />

                    <label>Số lượng</label>
                    <select
                        name="quantity"
                        value={quantity}
                        onChange={this.handleChange}
                    >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>

                    <button type="submit">Đăng ký</button>
                </form>
            </div>
        );
    }
}
