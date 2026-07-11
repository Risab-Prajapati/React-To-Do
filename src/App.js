import "./App.css";
import Header from "./header";
import Content from "./content";
import Footer from "./footer";
import { useState } from "react";
import AddItem from "./AddItem";

function App() {
  const [items, setItems] = useState(JSON.parse(localStorage.getItem("List")));

  const [newItem, setNewItem] = useState("");

  const setItemList = (list) => {
    setItems(list);
    localStorage.setItem("List", JSON.stringify(list));
  };

  const addItem = (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, verified: false, item };
    const listItem = [...items, myNewItem];
    setItemList(listItem);
  };

  const handleCheck = (id) => {
    const listItem = items.map((item) =>
      item.id === id ? { ...item, verified: !item.verified } : item,
    );
    setItemList(listItem);
  };

  const handleDelete = (id) => {
    let listItem = items.filter((item) => item.id !== id);
    setItemList(listItem);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem) return;
    addItem(newItem);
    setNewItem("");
  };

  return (
    <div className="App">
      <Header title="Groceries List" />

      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />

      <Content
        items={items}
        handleDelete={handleDelete}
        handleCheck={handleCheck}
      />

      <Footer desc="Copyright &copy; under section 201" />
    </div>
  );
}
export default App;
