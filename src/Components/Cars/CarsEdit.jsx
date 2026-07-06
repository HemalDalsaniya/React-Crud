import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import  axios  from 'axios';
const CarsEdit = () => {
  
  const [carName, setCarName] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const navigate = useNavigate();
  const { id } = useParams(); 

  useEffect(() => {
    // Fetch the car data to edit
    axios.get(`http://localhost:3000/cars/${id}`).then((response) => {
        setCarName(response.data.carName);
        setCarModel(response.data.carModel);
        setCarYear(response.data.carYear);
      })
      .catch((error) => {
        console.error("Error fetching car details:", error);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create the car object from the form data
    const newCar = { carName, carModel, carYear };

    try {
      const response = await axios.put(`http://localhost:3000/cars/${id}`, newCar);
      
      if (response.status === 200) {
        alert(`Car Details:\nName: ${newCar.carName}\nModel: ${newCar.carModel}\nYear: ${newCar.carYear}`);

        navigate('/cars');
      }
    } catch (error) {
      console.error('Error editing car:', error);
    }
  };


  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Edit Car Details</h1>
  
        <form onSubmit={handleSubmit}>
          {/* Car Name Input */}
          <div className="mb-4">
            <label htmlFor="carName" className="block text-sm font-medium text-gray-700">Car Name</label>
            <input
              type="text"
              id="carName"
              value={carName}
              onChange={(e) => setCarName(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
  
          {/* Car Model Input */}
          <div className="mb-4">
            <label htmlFor="carModel" className="block text-sm font-medium text-gray-700">Car Model</label>
            <input
              type="text"
              id="carModel"
              value={carModel}
              onChange={(e) => setCarModel(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
  
          {/* Car Year Input */}
          <div className="mb-4">
            <label htmlFor="carYear" className="block text-sm font-medium text-gray-700">Car Year</label>
            <input
              type="number"
              id="carYear"
              value={carYear}
              onChange={(e) => setCarYear(e.target.value)}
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

export default CarsEdit