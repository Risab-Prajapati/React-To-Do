import { FaPlus } from "react-icons/fa";
const AddItem = ({ newItem, setNewItem, handleSubmit }) => {
  return (
    <form className="addForm" onSubmit={handleSubmit}>
      <label htmlFor="addItem">Add Items</label>
      <input
        placeholder="Add Item"
        type="text"
        id="addItem"
        required
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />

      <button type="submit">
        <FaPlus />
      </button>
    </form>
  );
};

export default AddItem;
