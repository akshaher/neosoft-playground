import React from 'react'

function TabButton  ({label,onSelect,isActivated}) {
  return (
    <li>
        <button  className={isActivated ? 'active' : 'null'} onClick={onSelect}>{label}</button>
    </li>
  )
}

export default TabButton