import { Link, Navigate, Outlet, useNavigate, useParams } from 'react-router-dom';

import Header from '../Header.jsx';

import { useMutation, useQuery } from '@tanstack/react-query';
import { deleteEvent, fetchEvent, queryClient } from '../../util/http.js';
import { useState } from 'react';
import Modal from '../UI/Modal.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';

export default function EventDetails() {
 const [isDeleting, setDeleting]=useState(false);

 const {id}= useParams(); 
 const navigate=useNavigate();

  const {data, isPending, isError, error}=useQuery({
   queryKey : ['event', {id:id}],
   queryFn: ({signal}) => fetchEvent({signal, id})
  })

  const {mutate, isPending: isPendingDeletion, isError : isErrorDeletion, error: deleteError}=useMutation({
    mutationFn: deleteEvent,
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey : ['events'], refetchType: 'none'})
      navigate('/events')
    }
  })

  console.log(data);
function handleStartDeleting(){
 setDeleting(true);
}

function handleStopDeleting(){
  setDeleting(false);
}

  function handleDeleteEvent(){
    mutate({id});
  }


  
  return (
    <>
      <Outlet />
      {isDeleting && <Modal  onClose={handleStopDeleting}>
        <h1>Are you sure ?</h1>
        <p>Are you really want to delete the event, this cannot be undone</p>
     <div className="form-actions">
        {
          isPendingDeletion && <p>Deleting, Plaese Wait....</p>
        }
      {
        !isPendingDeletion && 
         <>
          <button onClick={handleStopDeleting}>Cancel</button>
          <button onClick={handleDeleteEvent}>Yes</button>
    </>}
        </div>
       {isErrorDeletion && <ErrorBlock title="Something wentvwrong while deleting the event"  message={deleteError.info?.message || 'Failed to delete the event'}/>}
      </Modal>}
      <Header>
        <Link to="/events" className="nav-item">
          View all Events
        </Link>
      </Header>
      {data &&  <article id="event-details">
        <header>
          <h1>{data.title}</h1>
          <nav>
            <button onClick={handleStartDeleting}>Delete</button>
            <Link to="edit">Edit</Link>
          </nav>
        </header>
        <div id="event-details-content">
          <img src={`http://localhost:3000/${data.image}`} alt={data.title} />
          <div id="event-details-info">
            <div>
              <p id="event-details-location">{data.location}</p>
              <time dateTime={`Todo-DateT$Todo-Time`}>{data.date} {data.time}</time>
            </div>
            <p id="event-details-description">{data.description}</p>
          </div>
        </div>
      </article>}
     
    </>
  );
}
