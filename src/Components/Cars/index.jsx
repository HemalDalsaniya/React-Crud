import { useNavigate } from 'react-router-dom';
import axios from 'axios' 
import { useState, useEffect } from 'react';
const Cars = () => {

  const [cars, setCars] = useState([]);
  const navigate = useNavigate();

    useEffect(() => {
    axios.get('http://localhost:3000/cars')
      .then(response => {
        setCars(response.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
    }, []);
 /* useEffect (() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://localhost:3000/cars');
        setCars(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchCars();
  }, []); */

  const handleSubmit = () => {
    navigate('/cars/carsadd'); // Redirects to the page
  };

  // Handle editing
  const handleEdit = (car) => {
   navigate(`/cars/carsedit/${car.id}`);
  };

  // Handle view
  const handleView = (car) => {
    alert(`Car Details:\nId: ${car.id}\nName: ${car.carName}\nModel: ${car.carModel}\nYear: ${car.carYear}`);
    navigate(`/cars/carsview/${car.id}`);
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/cars/${id}`);
      setCars(cars.filter(car => car.id !== id));
    } catch (error) {
      console.error('Error deleting car:', error);
    }
  };

  return (
    <div className="p-6 bg-slate-400 h-screen">
       <div className="p-6 mb-10">
        <h1 className="inline-block text-3xl font-bold text-slate-700 float-start">Cars List</h1>
        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg float-end hover:bg-blue-900 transition-all">Add Cars
        </button>
       </div>
       <div className="p-6">
        <table className="min-w-full table-auto border-separate border-slate-600">
          <thead>
            <tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Model</th>
              <th className="px-4 py-2 border">Year</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td className="px-4 py-2 border">{car.id}</td>
                <td className="px-4 py-2 border">{car.carName}</td>
                <td className="px-4 py-2 border">{car.carModel}</td>
                <td className="px-4 py-2 border">{car.carYear}</td>
                <td className="px-4 py-2 border">
                  <button
                    onClick={() => handleView(car)}
                    className="px-4 py-2 bg-green-600 text-white font-bold rounded-md hover:bg-green-900 mr-2">View
                  </button>
                  <button
                    onClick={() => handleEdit(car)}
                    className="px-4 py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-900 mr-2">Edit
                  </button>
                  <button
                    onClick={() => handleDelete(car.id)}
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

export default Cars