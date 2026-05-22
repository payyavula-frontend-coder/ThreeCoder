import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Apiproducts from "./Apiproducts";
import Counter from "./Counter";
import Todolist from "./Todolist";

function Main() {
  const [page, setPage] = useState("home");

  return (
    <>
      {page === "home" && (
        <>
          <button onClick={() => setPage("products")} style={{color:"red"}}>Apiproducts🫥🫥🫥</button> <br/><br/>
          <button onClick={() => setPage("counter")}>Counter App😎😎😎</button> <br/><br/>
          <button onClick={() => setPage("todolist")}>TodoList😶‍🌫️😶‍🌫️😶‍🌫️😶‍🌫️</button>
        </>
      )}
      {page !== "home" && (
        <button onClick={() => setPage("home")}>BacktoHome</button>
      )}

      {page === "products" && <Apiproducts />}
      {page === "counter" && <Counter />}
      {page === "todolist" && <Todolist/>}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Main />);
