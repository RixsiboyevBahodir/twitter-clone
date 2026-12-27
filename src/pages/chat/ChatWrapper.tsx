import Chat from "./Chat";
import UsersChats from "./UsersChats";

export default function ChatWrapper() {
  return (
    <div className="flex h-full">
      <UsersChats />
      <Chat />
    </div>
  );
}
