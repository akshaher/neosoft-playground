export async function fetchPlaces(){
    const response =await fetch('http://localhost:3000/places');
      const resData=await response.json();
    

      if(!response.ok){
        throw new Error('Failed to Fetch the places!');
      }
     
      return resData.places;
}

export async function fetchUserPlace(){
    const response =await fetch('http://localhost:3000/user-places');
      const resData=await response.json();
    

      if(!response.ok){
        throw new Error('Failed to Fetch the places!');
      }
     
      return resData.places;
}

export async function updateUserPlaces(places){
    const response=await fetch('http://localhost:3000/user-places',{
        method: 'PUT',
        headers:{
            'content-type':'application/json'
        },
        body: JSON.stringify({places})
    })

    const resData=await response.json();

    if(!response.ok){
        throw new Error('Failed to update the user places!');
      }
      return resData.message;
}