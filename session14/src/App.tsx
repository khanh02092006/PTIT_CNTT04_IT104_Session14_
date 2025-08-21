import React, { Component } from "react";
import ProductForm from "./components/ProductForm";
import GenderForm from "./components/GenderForm";
import RegisterForm from "./components/RegisterForm";
import StudentRegister from "./components/StudentRegister";
import TodoApp from "./components/TodoApp";

export default class App extends Component {
  render() {
    // return <ProductForm />;
    // return <GenderForm />;
    // return <RegisterForm />;
    // return <StudentRegister />;
    return <TodoApp />
  }
}