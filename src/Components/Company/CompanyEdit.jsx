import { useNavigate, useParams } from 'react-router-dom';
import { useState,useEffect } from 'react';
import  axios  from 'axios';
const CompanyEdit = () => {
  
  const [compName, setCompName] = useState('');
  const [compYear, setCompYear] = useState('');
  const navigate = useNavigate();
  const { id } = useParams(); 

  useEffect(() => {
    // Fetch the company data to edit
    axios.get(`http://localhost:3000/company/${id}`).then((response) => {
        setCompName(response.data.compName);
        setCompYear(response.data.compYear);
      })
      .catch((error) => {
        console.error("Error fetching company details:", error);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create the company object from the form data
    const newComp = { compName, compYear };

    try {
      const response = await axios.put(`http://localhost:3000/company/${id}`, newComp);
      
      if (response.status === 200) {
        alert(`Company Details:\nName: ${newComp.compName}\nYear: ${newComp.compYear}`);

        navigate('/company');
      }
    } catch (error) {
      console.error('Error editing company:', error);
    }
  };


  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Edit Company Details</h1>
  
        <form onSubmit={handleSubmit}>
          {/* Company Name Input */}
          <div className="mb-4">
            <label htmlFor="compName" className="block text-sm font-medium text-gray-700">Company Name</label>
            <input
              type="text"
              id="compName"
              value={compName}
              onChange={(e) => setCompName(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
  
          {/* Company Year Input */}
          <div className="mb-4">
            <label htmlFor="compYear" className="block text-sm font-medium text-gray-700">Company Year</label>
            <input
              type="number"
              id="compYear"
              value={compYear}
              onChange={(e) => setCompYear(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
  
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600">Save Changes
          </button>
        </form>
  
      </div>
  )
}

export default CompanyEdit