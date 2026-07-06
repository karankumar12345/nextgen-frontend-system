export type Participant = {
  id: number;
  name: string;
  username: string;
  profile_pic?: string | null;
  isHost: boolean;
  isOnline: boolean;
  isSpeaking: boolean;
  isHandRaised?: boolean;
  isMicMuted?: boolean;
  isCameraOff?: boolean;
  socketId?: string;
};

export type ChatMessage = {
  id: number;
  room_id: string;
  sender: number;
  message: string;
  created_at: string;
  sender_user?: {
    id: number;
    full_name: string;
    username: string;
    profile_pic?: string | null;
  };
};

export type RoomDetails = {
  room_id: string;
  room_name: string;
  room_type: string;
  created_by: number;
  created_at: string;
  createdAt?: string;
  is_private?: boolean;
  is_host?: boolean;
  can_join?: boolean;
  creator?: {
    id: number;
    name: string;
    email?: string;
    profile_pic?: string | null;
  };
};

export type CodeSnapshot = {
  id: number;
  room_id: string;
  code: string;
  language: string;
  created_at: string;
};

export type SessionData = {
  id: number;
  room_id: string;
  started_at: string;
  end_at: string | null;
  final_code?: string | null;
  whiteboard_data?: WhiteboardAction[] | null;
  participants?: Participant[];
};

export type SupportedLanguage =
  | "javascript"
  | "python"
  | "java"
  | "cpp"
  | "go"
  | "rust";

export type WhiteboardTool =
  | "pen"
  | "rectangle"
  | "circle"
  | "arrow"
  | "text"
  | "eraser";

export type WhiteboardAction = {
  id: string;
  tool: WhiteboardTool;
  color: string;
  lineWidth: number;
  points?: { x: number; y: number }[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  text?: string;
  userId: number;
};

export type RemoteCursor = {
  userId: number;
  name: string;
  line: number;
  column: number;
  color: string;
};

export type CodeExecutionResult = {
  stdout: string;
  stderr: string;
  compile_output: string;
  status: string;
  time: string | null;
  memory: number | null;
  success: boolean;
};

export type MainView = "code" | "whiteboard";

export const CURSOR_COLORS = [
  "#f87171",
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#a78bfa",
  "#f472b6",
];

export const LANGUAGE_OPTIONS: { value: SupportedLanguage; label: string }[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
];

export const DEFAULT_CODE: Record<SupportedLanguage, string> = {
  javascript: "// Start coding...\nconsole.log('Hello');\n",
  python: "# Start coding...\nprint('Hello')\n",
  java: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello");\n  }\n}\n',
  cpp: '#include <iostream>\nint main() {\n  std::cout << "Hello" << std::endl;\n  return 0;\n}\n',
  go: 'package main\nimport "fmt"\nfunc main() {\n  fmt.Println("Hello")\n}\n',
  rust: 'fn main() {\n  println!("Hello");\n}\n',
};
