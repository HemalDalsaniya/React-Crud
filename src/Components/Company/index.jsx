import { useNavigate } from 'react-router-dom';
import axios from 'axios' 
import { useState, useEffect } from 'react';
const Company = () => {

  const [comp, setComp] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate('/company/companyadd'); 
  };

 /* useEffect(() => {
    axios.get('http://localhost:3000/cars')
      .then(response => {
        setCars(response.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);*/
  useEffect (() => {
    const fetchComp = async () => {
      try {
        const response = await axios.get('http://localhost:3000/company');
        setComp(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchComp();
  }, []); 

  // Handle editing
  const handleEdit = (com) => {
   navigate(`/company/companyedit/${com.id}`);
  };

  // Handle view
  const handleView = (com) => {
    alert(`Company Details:\nId: ${com.id}\nName: ${com.compName}\nYear: ${com.compYear}`);
    navigate(`/company/companyview/${com.id}`);
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/company/${id}`);
      setComp(comp.filter(com => com.id !== id));
    } catch (error) {
      console.error('Error deleting car:', error);
    }
  };

  return (
    <div className="p-6  bg-slate-400 h-screen">
       <div className="p-6 mb-10">
        <h1 className="inline-block text-3xl font-bold text-slate-700 float-start">Company List</h1>
        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg float-end hover:bg-blue-900 transition-all">Add Company
        </button>
       </div>
       <div className="p-6">
        <table className="min-w-full table-auto border-separate border-slate-600">
          <thead>
            <tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Year</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {comp.map((com) => (
              <tr key={com.id}>
                <td className="px-4 py-2 border">{com.id}</td>
                <td className="px-4 py-2 border">{com.compName}</td>
                <td className="px-4 py-2 border">{com.compYear}</td>
                <td className="px-4 py-2 border">
                  <button
                    onClick={() => handleView(com)}
                    className="px-4 py-2 bg-green-600 text-white font-bold rounded-md hover:bg-green-900 mr-2">View
                  </button>
                  <button
                    onClick={() => handleEdit(com)}
                    className="px-4 py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-900 mr-2">Edit
                  </button>
                  <button
                    onClick={() => handleDelete(com.id)}
                    className="px-4 py-2 bg-red-600 text-white font-bold rounded-md hover:bg-red-900">Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
     </div>
  </div>
  )
}

export default Company