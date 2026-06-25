import React from 'react'

export default function SearchableList({places}) {
  return (
    <>
    <div>
        
    </div>
    <input type="text" placeholder='Search Place'  />
    <ul>
       {places.map((place)=>{
        <li key={place.id}>{place}</li>
       })}
    </ul>
  </>
  )
}
