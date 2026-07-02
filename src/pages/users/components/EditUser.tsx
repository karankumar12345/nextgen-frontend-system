import React, {  useState } from "react";
import type { User } from "../../../types/user";
import { useUpdateProfileMutation } from "../../../redux/services/auth/authApi";
import toast from "react-hot-toast";

interface EditUserProps {
  editUserData: User;
  handleCloseModal: () => void;
}

const EditUser = ({
  editUserData,
  handleCloseModal,
}: EditUserProps) => {
  const [formData, setFormData] = useState<Partial<User>>({
    full_name: editUserData?.full_name ?? "",
    email: editUserData?.email ?? "",
    role_id: editUserData ? Number(editUserData.role_id) : 2,
  });
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "role_id" ? Number(value) : value,
    }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await updateProfile({
      id: editUserData.id,
      full_name: formData.full_name,
      email: formData.email,
      role_id: formData.role_id,
    }).unwrap();

    toast.success("User updated successfully");

    handleCloseModal();
  } catch (error) {
    console.error(error);
    toast.error("Failed to update user");
  }
};

  return (
    <div className="bg-white dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-gray-800 p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          Edit User
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium dark:text-white">
              Full Name
            </label>

            <input
              type="text"
              name="full_name"
              value={formData.full_name || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium dark:text-white">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium dark:text-white">
              Role
            </label>

            <select
              name="role_id"
              value={formData.role_id || 2}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value={1}>Admin</option>
              <option value={2}>User</option>
            </select>
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={handleCloseModal}
              className="px-5 py-2 bg-gray-500 rounded-lg text-white"
            >
              Cancel
            </button>

            <button
            disabled={isLoading}
              type="submit"
              className="px-5 py-2 bg-blue-600 rounded-lg text-white"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;