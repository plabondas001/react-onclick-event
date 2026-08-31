import './App.css'

function App() {

  const handleClick = () => {
    alert("Button Clicked...")
  }
  
  return (
    <>
    <button className='btn' onClick={handleClick}>Click Me</button>
    </>
  )
}

export default App
