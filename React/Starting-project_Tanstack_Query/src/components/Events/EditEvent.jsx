import { Link, redirect, useNavigate, useParams,useNavigation, useSubmit } from "react-router-dom";

import Modal from "../UI/Modal.jsx";
import EventForm from "./EventForm.jsx";
import { queryOptions, useMutation, useQuery } from "@tanstack/react-query";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import { fetchEvent, queryClient, updateEvent } from "../../util/http.js";

export default function EditEvent() {
  const navigate = useNavigate();
  const value=useNavigation();
  console.log(value);
  
  const {state}=useNavigation();
  // useSubmit hook gives the submit function
  // to call the submit function
  const submit =useSubmit();
  const { id } = useParams();

  const { data, isError, error } = useQuery({
    queryKey: ["events", id],
    queryFn: ({ signal }) => fetchEvent({ signal, id }),
    staleTime: 10000
  });

  // const { mutate } = useMutation({
  //   mutationFn: updateEvent,
  //   onMutate: async (data) => {
  //     const newEvent = data.event;

  //     await queryClient.cancelQueries({ queryKey: ["events", id] });
  //     const previousEvent = queryClient.getQueryData(["events", id]);
  //     queryClient.setQueryData(["events", id], newEvent);
  //     return { previousEvent };
  //   },
  //   onError: (error, data, context) => {
  //     queryClient.setQueryData(["events, id"], content, previousEvent);
  //   },
  //   onSettled: () => {
  //     queryClient.invalidateQueries(["events", id]);
  //   },
  // });

  function handleSubmit(formData) {
    //This code doesnt trigger the API request it only calls the action function
    // 
    submit(formData,{method : 'PUT'})
    // mutate({ id, event: formData });
    // navigate("../");
  }

  function handleClose() {
    navigate("../");
  }

  let content;

  // if (isPending) {
  //   content =(
  //     <div className="center">
  //     <LoadingIndicator />
  //     </div>
  //   )
  // }

  if (isError) {
    content = (
      <>
        <ErrorBlock
          title="Failed to edit the event"
          message={error.info?.message || "Failed to fetch the editable event"}
        />
        <div className="form-actions">
          <Link to="../" className="button">
            {" "}
            Okay
          </Link>
        </div>
      </>
    );
  }

  if (data) {
    content = (
      <>      
       
      <EventForm inputData={data} onSubmit={handleSubmit}>
        {state === 'submitting' ? <p> <progress/> <br></br>Event is updating</p> :<><Link to="../" className="button-text">
          Cancel
        </Link>
        <button type="submit" className="button">
          Update
        </button></>}
      </EventForm>
      </>

    );
  }

  return <Modal onClose={handleClose}>{content}</Modal>;
}

export function loader({ params }) {
  // It return the data as promise
  // react gives params
  return queryClient.fetchQuery({
    queryKey: ["events", params.id],
    queryFn: ({ signal }) => fetchEvent({ signal, id:params.id }),
  });
}

export async function action({ request, params }) {
  //action function is call only for non get request.
  const formData = await request.formData();
  const updatedEventData = Object.fromEntries(formData);
  await updateEvent({ id: params.id, event: updatedEventData });
  await queryClient.invalidateQueries(['events']);
  return redirect('../');
}
