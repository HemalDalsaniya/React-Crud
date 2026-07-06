import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
const CarsView = () => {

  const { id } = useParams();  // Extract car ID from URL using useParams
  const [car, setCar] = useState(''); 

  useEffect(() => {
    // Fetch car details based on the id from the URL
    axios.get(`http://localhost:3000/cars/${id}`).then(response => {
        setCar(response.data);  // Set car data in state
      })
      .catch(error => {
        console.error('Error fetching car details:', error);
      });
  }, [id]);  // Run the effect when the component mounts or the id changes

  return (
    <div className="float-start m-10 text-start">
      <h1 className="text-3xl font-semibold py-3">Car Details</h1>
      <p className="mt-4">Id: {car.id}</p>
      <p className="mt-2">Name: {car.carName}</p>
      <p className="mt-2">Model: {car.carModel}</p>
      <p className="mt-2">Year: {car.carYear}</p>
    </div>
  )
}

export default CarsView