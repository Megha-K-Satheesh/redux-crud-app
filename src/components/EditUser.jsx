

import { Field, Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import { updateUser } from "../app/userslice";

function EditUser() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.user);
  const singleUser = users.find((user) => user.id === String(id));

  const schema = Yup.object({
    name: Yup.string().min(3, "Min 3 letters").required("Name required"),
    email: Yup.string().email("Invalid email").required("Email required"),
    gender: Yup.string().required("Gender required"),
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
           Update User
        </h2>

        <Formik
          initialValues={{
            name: singleUser?.name || "",
            email: singleUser?.email || "",
            gender: singleUser?.gender || "",
          }}
          validationSchema={schema}
          onSubmit={async (values, formikHelpers) => {
            try {
              await dispatch(updateUser({ id, values })).unwrap();
              alert("User updated successfully!");
              formikHelpers.resetForm();
              navigate("/UserList");
            } catch (error) {
              console.error("Update failed:", error);
              alert("Error updating user. Please try again.");
            }
          }}
        >
          {({ errors, touched }) => (
            <Form className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block font-medium text-gray-700 mb-1">
                  Name
                </label>
                <Field
                  name="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {touched.name && errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label className="block font-medium text-gray-700 mb-1">
                  Email
                </label>
                <Field
                  name="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {touched.email && errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Gender Field */}
              <div>
                <label className="block font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center gap-2">
                    <Field type="radio" name="gender" value="male" />
                    <span>Male</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <Field type="radio" name="gender" value="female" />
                    <span>Female</span>
                  </label>
                </div>
                {touched.gender && errors.gender && (
                  <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Update
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default EditUser;

