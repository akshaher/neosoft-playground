import { Link } from "react-router-dom"

export default function Products(){

  const PRODUCTS = [
    {id:"p1", title : 'Mobile'},
    {id:"p2", title : 'TV'},
    {id:"p3", title : 'Laptop'},
    {id:"p4", title : 'Refigerator'}
  ]

    return <>
    <p>Products List</p>
    <ul>
        {PRODUCTS.map((product)=>(
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.title}</Link>
          </li>
        ))}
    </ul>
      
    </>
}