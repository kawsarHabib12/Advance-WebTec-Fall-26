export type RegistrationMessage = {
  type: "success" | "error";
  text: string;
};

type MessageBoxProps = {
  message: RegistrationMessage | null;
};

export function MessageBox({ message }: MessageBoxProps) {
  if (!message) return null;

  const isSuccess = message.type === "success";

  return (
    <div
      role="status"
      className={`rounded-lg border px-4 py-3 text-sm font-medium ${
        isSuccess
          ? "border-green-300 bg-green-100 text-green-700"
          : "border-red-300 bg-red-100 text-red-700"
      }`}
    >
      {message.text}
    </div>
  );
}
