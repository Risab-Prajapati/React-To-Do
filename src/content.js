import ItemList from "./itemList";
const Content = ({ items, handleDelete, handleCheck }) => {
  // const [name, setName] = useState("Bob");
  // let [num, setNum] = useState(0);

  // const changeName = () => {
  //   const names = ["Raj", "Rabi", "Dev"];
  //   let int = Math.floor(Math.random() * 3);
  //   setName(names[int]);
  // };
  // const changeNum = () => {
  //   setNum(num + 1);

  return (
    <main>
      {/* <p>Hello {name}</p>
      <button onClick={changeName}>SetName</button>
      <p>{num}</p>
      <button onClick={changeNum}>Increase</button> */}
      <ItemList
        items={items}
        handleDelete={handleDelete}
        handleCheck={handleCheck}
      />
    </main>
  );
};
export default Content;
