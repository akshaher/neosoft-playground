import React from "react";
import { redirect, useLoaderData, useParams, useRouteLoaderData } from "react-router-dom";
import EventItem from "../components/EventItem";

export default function EventDetailPage() {
 const data= useRouteLoaderData('event-detail');

  return (
    <EventItem event={data.event}/>
  );
}


export async function loader({request, params}){
    const id=params.eventID;

    const response= await fetch("http://localhost:8080/events/" + id);

    if(!response.ok){
    throw new Response(JSON.stringify({message: 'Could not fetch events.'}), {status: 500});
    
    }else{
      return response;
    }
}

export async function action({params, request}){
  const id=params.eventID;

  const response =await fetch('http://localhost:8080/events/' + id, {
    method: request.method, 
  });

  if(!response.ok){
    throw new Response(JSON.stringify({message: 'could not delete the event'}), {status: 500})
  }

  return redirect('/events')
}
