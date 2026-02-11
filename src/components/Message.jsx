import { useState, useEffect } from "react";
function Message() {
  const [data, setData] = useState("message goes here");
  function loadData() {
    fetch("http://localhost:5000/test")
      .then((r) => r.json())
      .then((data) => {
        setData(data);
      });
  }
  return (
    <>
      <p>{data.msg}</p>
      {data.things ? (
        <ul className="text-start">
          {data.things.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ) : null}
      <button className="btn btn-warning m-2" onClick={loadData}>
        Load
      </button>
    </>
  );
}
export default Message;
