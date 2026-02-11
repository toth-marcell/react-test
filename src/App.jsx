import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Paragraph from "./Paragraph";
import ImgItem from "./components/ImgItem";
import ImgFig from "./components/ImgFig";
import Message from "./components/Message";

function test() {
  console.log("hi there");
}

function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    return test;
  }, []);
  return (
    <>
      <Paragraph text="21. századi iskola" />
      <Paragraph text="A modern iskolában nem működnek a számítógépek, ellopták a projektorokat (és elbarikádozták a helyüket lámpákkal, nehogy visszategyék), ezzel segítve a technikusi nemoktatást." />
      <ImgFig
        src="a"
        alt=""
        figcaption="A törvény ami csak a diákokra szól, nem az iskolára, mert most építkezés"
      />
      <Message />
      <div className="card">
        <button
          className="btn btn-primary"
          onClick={() => setCount((count) => count + 1)}
        >
          count is {count}
        </button>
      </div>
    </>
  );
}

export default App;
