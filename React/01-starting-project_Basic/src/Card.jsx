import React from 'react'
import Title from './Title'

function Card ({name,desc,img})  {
  return (
     <div>
            <hr />
            <Title name={name}/>
            <h2>{desc}</h2>
            <img src={img} alt={name} />
          </div>
  )
}

export default Card