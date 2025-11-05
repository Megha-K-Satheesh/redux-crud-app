

import { Field, Form, Formik } from "formik";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { createUsers } from "../app/userslice";

function CreateUser() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email required"),
    gender: Yup.string().required("Gender required"),
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Create User
        </h2>

        <Formik
          initialValues={{ name: "", email: "", gender: "" }}
          validationSchema={validationSchema}
          onSubmit={async (values, formikHelpers) => {
            console.log("Sending:", values);
            try {
              await dispatch(createUsers(values)).unwrap();
              alert("User added successfully!");
              formikHelpers.resetForm();
              navigate("/UserList");
            } catch (error) {
              console.error("Failed to create user:", error);
              alert("Error creating user. Please try again.");
            }
          }}
        >
          {(formik) => (
            <Form className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Name
                </label>
                <Field
                  name="name"
                  placeholder="Enter name"
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                {formik.touched.name && formik.errors.name && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.name}
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Email
                </label>
                <Field
                  name="email"
                  placeholder="Enter email"
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.email}
                  </div>
                )}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Gender
                </label>
                <div className="flex space-x-6">
                  <label className="flex items-center space-x-2">
                    <Field
                      name="gender"
                      type="radio"
                      value="male"
                      className="text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Male</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <Field
                      name="gender"
                      type="radio"
                      value="female"
                      className="text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Female</span>
                  </label>
                </div>
                {formik.touched.gender && formik.errors.gender && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.gender}
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-300"
              >
                Add User
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default CreateUser;
