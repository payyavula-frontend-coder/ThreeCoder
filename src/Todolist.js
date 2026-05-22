import React, { useState } from "react";

function Todolist() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  // const [list1, setList1] = useState([]);
  const Additem = () => {
    if (input === "") return;
    setList([...list, input]);
    setInput("");
  };

  const deleteItem = (index) => {
    let newList = [];

    for (let i = 0; i < list.length; i++) {
      if (i !== index) {
        newList.push(list[i]);
      }
    }

    setList(newList);
  };

  return (
    <>
      <h1>Todo List</h1>
      <input
        value={input}
        placeholder="text"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={Additem}>Additem</button>
      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {" "}
            {item}
            <button onClick={() => deleteItem(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Todolist;
