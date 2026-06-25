import { createContext, useContext, useState } from "react"
import AccorsionItem from "./AccorsionItem";

const AccordionContext=createContext();

export function useAccordionContext(){
    const ctx=useContext(AccordionContext);

    if(!ctx){
        throw new Error('Accordion related comopnents must be wrap by < Accordion> ')
    }

    return ctx;
}

export default function Accordion({className,children}) {
 const[openItemId, setOpenItemId]=useState();
 
    

function toggleItem(id){
    setOpenItemId((prevId)=>(prevId === id ? null : id));
}

    const contextValue={
    openItemId,
    toggleItem
 }


  return (
    <AccordionContext.Provider value={contextValue}>
    <ul className={className}>{children}</ul>
    </AccordionContext.Provider>
  )
}


Accordion.Item=AccorsionItem
