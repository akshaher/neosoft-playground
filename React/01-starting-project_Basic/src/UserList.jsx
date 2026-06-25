import React from "react";
import Card from "./Card"
import data from "./assets/data";
function UserList() {

  return (
    <div>
      {data.map((item) => {
        return (
         <Card name={item.name} desc={item.desc} img={item.img} />
        );
      })}
    </div>
  );
}

export default UserList;
