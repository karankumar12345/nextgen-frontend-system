import React, { useState } from "react";
import { useGetAllUsersQuery, useDeleteUserMutation } from "../../redux/services/auth/authApi";
import DeleteModal from "../../components/deleteMode";
import type { User } from "../../types/user";
import Modal from "../../components/model";
import EditUser from "./components/EditUser";

const Users = () => {

    // const [ setViewUser] = React.useState<User | null>(null);
    const [edituser, setEditUser] = React.useState<User | null>(null);
    const [deleteuser, setDeleteUser] = useState<User | null>(null);
    const { data: users, isLoading, error } =
        useGetAllUsersQuery(undefined);

    const allUsers = users?.data || [];
    const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

    if (isLoading) {
        return (
            <div className="flex justify-center py-10">
                <p className="text-lg text-gray-600 dark:text-gray-300">
                    Loading Users...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center py-10">
                <p className="text-red-500">
                    Failed to load users.
                </p>
            </div>
        );
    }
    // const handleViewUser = (user: User) => {
    //     setViewUser(user);
    //     // Open view user modal
    // }
    const handleEditUser = (user: User) => {
        setEditUser(user);
        // Open edit user modal
    }
    // const handleDeleteUser = (user: User) => {
    //     setDeleteUser(user);
    //     // Open delete user modal
    // }
    const handleConfirmDeleteUser = () => {
        // Call API to delete user

        deleteUser(deleteuser?.id || "")
        setDeleteUser(null);
    }

    return (
        <div className="space-y-6">

            <div className="p-6 rounded-xl ">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Users
                </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {allUsers?.map((user: User) => (
                    <div
                        key={user.id}
                        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">

                            {/* User Info */}
                            <div className="space-y-2">
                                <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                                    {user?.full_name}
                                </h4>

                                <p className="text-gray-600 dark:text-gray-300">
                                    @{user?.username}
                                </p>

                                <p className="text-gray-500 dark:text-gray-400">
                                    {user?.email}
                                </p>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-3">
                                    <button
                                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                                        onClick={() => handleEditUser(user)}
                                    >
                                        Edit
                                    </button>

                                    {/* <button
                                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                                        onClick={() => handleDeleteUser(user)}
                                    >
                                        Delete
                                    </button> */}

                                    {/* <button
                                        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
                                        onClick={() => handleViewUser(user)}
                                    >
                                        View
                                    </button> */}
                                </div>
                            </div>

                            {/* Profile Image */}
                            <div>
                                {user?.profile_pic ? (
                                    <img
                                        src={user.profile_pic}
                                        alt={user.full_name}
                                        className="w-10 h-10 sm:w-15 sm:h-15 lg:w-20 lg:h-20 rounded-full object-cover border-4 border-blue-500"
                                    />
                                ) : (
                                    <div className="w-10 h-10 sm:w-15 sm:h-15 lg:w-20 lg:h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold">
                                        {user?.full_name?.charAt(0)?.toUpperCase()}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal
                isOpen={!!edituser}
                onClose={() => setEditUser(null)}
                title="Edit User"
                children={edituser && <EditUser editUserData={edituser} handleCloseModal={() => setEditUser(null)} />}




            />
            {/* Delete Modal */}
            <DeleteModal
                isOpen={!!deleteuser}
                onClose={() => setDeleteUser(null)}
                onConfirm={handleConfirmDeleteUser}
                title="Delete User"
                message={`Are you sure you want to delete ${deleteuser?.full_name}?`}
                loading={isDeleting}
            />
        </div>
    );
};

export default Users;