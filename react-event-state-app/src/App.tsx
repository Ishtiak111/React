import "./App.css";

function App() {
  function handleClick() {
    alert("Welcome to our website");
  }

  const handleClicks = () => {
    alert("fcuhde");
  };
  const handleBuy = (id) => {
    alert("Completed " + id);
  };

  function handle1() {
    alert("CLick Btn1");
  }
  const handle2 = () => {
    alert("Click Btn2");
  };

  const handle3 = (id)=>{
    alert('Click Btn 3 '+id)
  }

  return (
    <>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClicks}>Click 2</button>
      <button onClick={() => alert("Website")}>Click 3</button>

      <button onClick={() => handleBuy(20)}>Buy Now</button>
      <br />
      <button onClick={handle1}>Click Btn1</button>
      <button onClick={handle2}>Click Btn2</button>
      <button onClick={()=>handle3(10)}>Click Btn3</button>
      <button onClick={()=> alert('Click Btn 4')}>Click Btn4</button>
    </>
  );
}

export default App;
