/*import { Link } from 'react-router-dom'
const Sidebar = () => {
  return (
    <div className="flex">
  
    <div className="w-64 bg-gray-800 text-white h-screen p-14">
      <ul>
        <li className="mb-7">
          <Link to="/" className="hover:text-gray-400 text-xl">Home</Link>
        </li>
        <li className="mb-7">
          <Link to="/cars" className="hover:text-gray-400 text-xl">Cars</Link>
        </li>
        <li className="mb-7">
          <Link to="/company" className="hover:text-gray-400 text-xl">Company</Link>
        </li>
      </ul>
    </div>
  </div>
  )
}

export default Sidebar  */

import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="flex">
      <div className="w-64 bg-gray-800 text-white h-screen p-14">
        <ul>
          <li className="mb-7">
            <NavLink
              to="/"
              className={({ isActive }) => 
                `text-xl ${isActive ? 'text-blue-400' : 'hover:text-gray-400'}`
              }
            >
              Home
            </NavLink>
          </li>
          <li className="mb-7">
            <NavLink
              to="/cars"
              className={({ isActive }) => 
                `text-xl ${isActive ? 'text-blue-400' : 'hover:text-gray-400'}`
              }
            >
              Cars
            </NavLink>
          </li>
          <li className="mb-7">
            <NavLink
              to="/company"
              className={({ isActive }) => 
                `text-xl ${isActive ? 'text-blue-400' : 'hover:text-gray-400'}`
              }
            >
              Company
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
