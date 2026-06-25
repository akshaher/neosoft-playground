import React from 'react';
import { useRouteError } from 'react-router-dom';
import PageContent from './pageContent';

export default function ErrorPage() {

    const error=useRouteError();

let title="An error has Occured";
let message = "Something went Wrong";


if(error.status === 500){
    message = JSON.parse(error.data).messsage;
}

if(error.status === 404){
    title= 'Not Found!'
    message= "Could not find Resource or page."
}
  return (
    <>
    <h1>Could not Fetch the data.</h1>
    <p>Something went wrong.</p>
    <PageContent title={title}
    >
        <p>{message}</p>
    </PageContent>

    </>
  )
}
