
import './App.css'
import Item from './components/Item';
import Cart from './components/Cart';

function App() {
 

  return (
    <>
      <Item name="Lenovo ThinkPad" description="Lenovo product" price={8999} />
      <Item name="Macbook Pro" description="Apple product" price={14999} />
      <Item name="S 24 Ultra" description="SAMSUNG product" price={7999} />
      <Cart/>
    </>
  )
}

export default App
