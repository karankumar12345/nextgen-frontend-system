import { apiSlice } from "../../../API/main.api";
import type { ChatMessage, CodeSnapshot, SessionData, CodeExecutionResult } from "../../../types/meeting";

export const meetingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMessages: builder.query<
      { success: boolean; message: string; data: ChatMessage[] },
      { roomId: string }
    >({
      query: ({ roomId }) => `/messages/${roomId}`,
    }),

    sendMessage: builder.mutation<
      { success: boolean; message: string; data: ChatMessage },
      { room_id: string; message: string }
    >({
      query: (body) => ({
        url: "/messages",
        method: "POST",
        body,
      }),
    }),

    getCodeSnapshot: builder.query<
      { success: boolean; message: string; data: CodeSnapshot | null },
      { roomId: string }
    >({
      query: ({ roomId }) => `/code-snapshot/${roomId}`,
    }),

    saveCodeSnapshot: builder.mutation<
      { success: boolean; message: string; data: CodeSnapshot },
      { room_id: string; code: string; language: string }
    >({
      query: (body) => ({
        url: "/code-snapshot",
        method: "POST",
        body,
      }),
    }),

    startSession: builder.mutation<
      { success: boolean; message: string; data: SessionData },
      { room_id: string }
    >({
      query: (body) => ({
        url: "/session/start",
        method: "POST",
        body,
      }),
    }),

    endSession: builder.mutation<
      { success: boolean; message: string; data: SessionData },
      { room_id: string; final_code?: string; participants?: unknown[] }
    >({
      query: (body) => ({
        url: "/session/end",
        method: "POST",
        body,
      }),
    }),

    getSession: builder.query<
      { success: boolean; message: string; data: SessionData | null },
      { roomId: string }
    >({
      query: ({ roomId }) => `/session/${roomId}`,
    }),

    executeCode: builder.mutation<
      { success: boolean; message: string; data: CodeExecutionResult },
      { source_code: string; language: string }
    >({
      query: (body) => ({
        url: "/code/execute",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetMessagesQuery,
  useSendMessageMutation,
  useGetCodeSnapshotQuery,
  useSaveCodeSnapshotMutation,
  useStartSessionMutation,
  useEndSessionMutation,
  useGetSessionQuery,
  useExecuteCodeMutation,
} = meetingApi;
