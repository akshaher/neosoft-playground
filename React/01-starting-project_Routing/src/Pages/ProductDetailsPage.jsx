import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ProductDetailsPage() {
  const URLParams= useParams();
  
    return (
    <>
    <h1>Product Details</h1>
    <p>{URLParams.productId}</p>
    <Link to=".." relative='path'>BACK</Link>
    </>
  )
}
