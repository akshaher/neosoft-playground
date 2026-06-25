import React from 'react'
import { useAccordionContext } from './Accordion'

export default function AccordionContent({children}) {

    const {openItemId}=useAccordionContext();

    const isOpen=
  return (
    <div className={isOpen ? 'accordion-item-content open' : 'accordion-item-content'}>{children}</div>
  )
}
