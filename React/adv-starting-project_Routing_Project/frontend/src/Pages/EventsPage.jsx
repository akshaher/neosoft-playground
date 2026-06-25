import React from 'react'
import { useNavigate, Link } from 'react-router-dom';

export default function EventsPage() {
const navigate=useNavigate();


function navigateNewEvent(){
  navigate("/events/new");
}


const EVENTS= [
  {id: 1, title : 'Event 90'},
  {id: 2, title : 'Event 12'},
  {id: 3, title : 'Event 3'},
  {id: 4, title : 'Event 4'},
 ]


  return (
    <>
  <ul>
    {EVENTS.map((event)=> (
      <li key={event.id}>
       <Link to={`/events/${event.id}`}>{event.title}</Link>
      </li>
    ))}
  </ul>



    <button onClick={navigateNewEvent}>Go to New Event Page </button>
    </>
  )
}
