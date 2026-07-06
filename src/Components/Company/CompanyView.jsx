
import { useState, useEffect } from "react";
  import { useParams } from "react-router-dom";
  import axios from "axios";
  const CompanyView = () => {
  
    const { id } = useParams();  // Extract car ID from URL using useParams
    const [comp, setComp] = useState(''); 
  
    useEffect(() => {
      // Fetch company details based on the id from the URL
      axios.get(`http://localhost:3000/company/${id}`).then(response => {
          setComp(response.data);  // Set company data in state
        })
        .catch(error => {
          console.error('Error fetching company details:', error);
        });
    }, [id]);  // Run the effect when the component mounts or the id changes
  
    return (
      <div className="float-start m-10 text-start">
        <h1 className="text-3xl font-semibold py-3">Company Details</h1>
        <p className="mt-4">Id: {comp.id}</p>
        <p className="mt-2">Name: {comp.compName}</p>
        <p className="mt-2">Year: {comp.compYear}</p>
      </div>
    )
  }
  
  export default CompanyView