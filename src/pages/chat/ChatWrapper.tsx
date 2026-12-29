import { useParams } from "react-router-dom";
import Chat from "./Chat";
import StartConversation from "./StartConversation";
import UsersChats from "./UsersChats";

export default function ChatWrapper() {
  const { id } = useParams();

  return (
    <div className="flex h-full">
      <UsersChats />
      {id ? <Chat /> : <StartConversation />}
    </div>
  );
}
