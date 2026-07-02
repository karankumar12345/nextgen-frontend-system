import { apiSlice } from "../../../API/main.api";



export const roomApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        CreateRoom: builder.mutation<
            { success: boolean; message: string; data: { room_id: string } },
            { room_name: string; description: string; room_type: string; is_private: boolean; }
        >({
            query: (data) => ({
                url: "/room/create-room",
                method: "POST",
                body: data,
            }),
        }),
        UpdateRoom: builder.mutation<
            { success: boolean; message: string },
            { id: string; room_name?: string; description?: string; room_type?: string; is_private?: boolean }
        >({
            query: (data) => ({
                url: `/room/update-room/${data.id}`,
                method: "PUT",
                body: data,
            }),
        }),
     GetById: builder.query<
  {
    success: boolean;
    message: string;
    data: {
      room_id: string;
      room_name: string;
      room_type: string;
      created_by: number;
      created_at: string;
      is_private: boolean;
      creator?: {
        id: number;
        name: string;
        email?: string;
        profile_pic?: string | null;
      };
    };
  },
  { id: string }
>({
  query: (data) => ({
    url: `/room/get-room/${data.id}`,
    method: "GET",
  }),
}),
        getAllRooms: builder.query<
            { success: boolean; message: string; data: { room_id: string; room_name: string; description: string; room_type: string; is_private: boolean; }[] },
            void
        >({
            query: () => ({
                url: "/room/get-all-rooms",
                method: "GET",   
            }),
        })

    }),
});




export const {

    useCreateRoomMutation,
    useUpdateRoomMutation,
    useGetByIdQuery,
    useGetAllRoomsQuery,
} = roomApi;