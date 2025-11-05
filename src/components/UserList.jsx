



import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { deleteUser, fetchUsers } from "../app/userslice";

function UserList() {
  const dispatch = useDispatch();
  const [genderFilter, setGenderFilter] = useState("All");
  const [viewUser, setViewUser] = useState(null);
  const { users, loading, searchTerm } = useSelector((state) => state.user);

  const filteredUsers = users
    .filter((user) => {
      if (genderFilter === "All") return true;
      return user.gender.toLowerCase() === genderFilter.toLowerCase();
    })
    .filter((user) => {
      if (searchTerm.trim() === "") return true;
      return Object.values(user)
        .join()
        .toLowerCase()
        .startsWith(searchTerm.trim().toLowerCase());
    });

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Filter Section */}
      <div className="flex justify-center gap-6 mb-8">
        {["All", "Male", "Female"].map((gender) => (
          <label
            key={gender}
            className={`flex items-center space-x-2 cursor-pointer px-4 py-2 rounded-full border 
              ${
                genderFilter === gender
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
              } transition`}
          >
            <input
              type="radio"
              name="genderFilter"
              value={gender}
              checked={genderFilter === gender}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="hidden"
            />
            <span>{gender}</span>
          </label>
        ))}
      </div>

      {/* Users Section */}
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
          All Users
        </h1>

        {loading ? (
          <p className="text-center text-gray-600 text-lg">Loading...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">User Not Found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition"
              >
                <p className="text-lg font-semibold text-gray-800">
                  Name: <span className="font-normal">{user.name}</span>
                </p>
                <p className="text-gray-700">Email: {user.email}</p>
                <p className="text-gray-700 mb-3">Gender: {user.gender}</p>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setViewUser(user)}
                    className="px-3 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
                  >
                    View
                  </button>

                  <Link to={`/edit/${user.id}`}>
                    <button className="px-3 py-1.5 bg-green-500 text-white rounded-md hover:bg-green-600 transition">
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDelete(user.id)}
                    className="px-3 py-1.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal (View User Details) */}
      {viewUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96 text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              User Details
            </h2>
            <p className="text-gray-700 mb-2">
              <strong>Name:</strong> {viewUser.name}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Email:</strong> {viewUser.email}
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Gender:</strong> {viewUser.gender}
            </p>
            <button
              onClick={() => setViewUser(null)}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserList;
