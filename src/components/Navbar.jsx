



import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setSearchTerm } from "../app/userslice";

function Navbar() {
  const dispatch = useDispatch();
  const { users: allUsers, searchTerm } = useSelector((state) => state.user);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Title */}
        <h4 className="text-xl font-bold text-blue-400 tracking-wide">
          RTK Dashboard
        </h4>

        {/* Links and Search */}
        <div className="flex items-center space-x-6">
          {/* Navigation Links */}
          <ul className="flex space-x-4">
            <li>
              <Link
                to="/"
                className="hover:text-blue-400 transition duration-300"
              >
                Create Post
              </Link>
            </li>
            <li>
              <Link
                to="/UserList"
                className="hover:text-blue-400 transition duration-300"
              >
                All Posts ({allUsers.length})
              </Link>
            </li>
          </ul>

          {/* Search Input */}
          <div className="flex items-center space-x-2">
            <input
              type="search"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => dispatch(setSearchTerm(e.target.value))}
              className="px-3 py-1.5 rounded-md border border-gray-600 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-sm"
            />
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-md transition duration-300">
              Search
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
