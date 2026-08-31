import './App.css'

function App() {

  const handleClick = () => {
    alert("Button Clicked...")
  }


  const handleItem = (id:number) => {
    alert(`Your price is ${id} Taka.`);
  }
  
  return (
    <>
    <button className='btn' onClick={handleClick}>Click Me</button>
    <button className='btn' onClick={() => handleItem(100)}>Buy This Item</button>
    </>
  )
}

export default App;
