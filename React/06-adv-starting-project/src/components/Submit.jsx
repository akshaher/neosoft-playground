import React from 'react'
import { useFormStatus }   from 'react-dom';


export default function Submit() {
const {pending}=useFormStatus();

  return (
     <p className="actions" disable={pending}>
          <button type="submit">{pending ?"Submitting...": "Submit"}</button>
        </p>
  )
}
