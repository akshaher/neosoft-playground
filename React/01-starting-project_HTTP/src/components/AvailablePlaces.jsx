import Places from "./Places.jsx";
import { useState, useEffect } from "react";
import Error from "./Error.jsx";
import { sortPlacesByDistance } from "../loc.js";
import { fetchPlaces } from "./http.js";

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [isPlacesFetched, setIsPlacesFetched] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAvailablePlaces() {
      try {
        setIsPlacesFetched(true);
        const places = await fetchPlaces();
        navigator.geolocation.getCurrentPosition((poistion) => {
          const sortedPlaces = sortPlacesByDistance(
            places,
            poistion.coords.latitude,
            poistion.coords.longitude,
          );
          setAvailablePlaces(sortedPlaces);
          setIsPlacesFetched(false);
        });
      } catch (error) {
        setError({
          message:
            error.message || "Something went wrong while fetching the places!",
        });
        setIsPlacesFetched(false)
      }
    }
    fetchAvailablePlaces();
  }, []);

  if (error) {
    return <Error title="An Error has Occured!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isPlacesFetched}
      loadingPlaceholder="Places are Loading..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
