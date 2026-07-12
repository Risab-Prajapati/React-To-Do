import "./App.css";
import Header from "./header";
import Content from "./content";
import Footer from "./footer";
import { useState, useEffect } from "react";
import AddItem from "./AddItem";

function App() {
  const API_URL = "http://localhost:3500/items";

  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("List")) || [],
  );

  const [newItem, setNewItem] = useState("");
  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw Error("Did not receive data");
        const listItem = await response.json();
        setItems(listItem);
        setFetchError(null);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    setTimeout(() => {
      fetchItems();
    }, 2000);
  }, []);

  const addItem = (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, verified: false, item };
    const listItem = [...items, myNewItem];
    setItems(listItem);
  };

  const handleCheck = (id) => {
    const listItem = items.map((item) =>
      item.id === id ? { ...item, verified: !item.verified } : item,
    );
    setItems(listItem);
  };

  const handleDelete = (id) => {
    let listItem = items.filter((item) => item.id !== id);
    setItems(listItem);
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

      <main>
        {isLoading && <p>Loading items...</p>}
        {fetchError && (
          <p style={{ color: "red" }}>{`Error : ${fetchError}`}</p>
        )}{" "}
        {/*  If there is Fetch Error */}
        {!fetchError && !isLoading && (
          <Content
            items={items}
            handleDelete={handleDelete}
            handleCheck={handleCheck}
          />
        )}
      </main>

      <Footer desc="Copyright &copy; under section 201" />
    </div>
  );
}
export default App;
