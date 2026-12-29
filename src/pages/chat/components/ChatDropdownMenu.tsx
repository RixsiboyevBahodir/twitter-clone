import { Toast } from "@base-ui/react";
import { LuTrash2 } from "react-icons/lu";
import { RxDotsHorizontal } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { useDeleteConversationByIdMutation } from "../../../apiSlice/directMessages/deleteConversationByIdApi";
import { Button } from "../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";

export default function ChatDropdownMenu({
  conversationId,
}: {
  conversationId: number;
}) {
  const [deleteConversation, { isLoading }] =
    useDeleteConversationByIdMutation();
  const navigate = useNavigate();
  const toastManager = Toast.useToastManager();

  const handleDelete = async () => {
    try {
      await deleteConversation(conversationId).unwrap();
      toastManager.add({
        title: "Chat o'chirildi",
        type: "success",
      });
      navigate("/chat", { replace: true });
    } catch (error) {
      const err = error as { data?: { error?: string } };
      toastManager.add({
        title: err.data?.error ?? "Xatolik yuz berdi",
        type: "error",
      });
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Chat options"
            className="cursor-pointer border-none"
            disabled={isLoading}
            variant="outline"
          >
            {isLoading ? (
              "Deleting..."
            ) : (
              <RxDotsHorizontal className="text-xl text-gray-500" />
            )}
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={handleDelete}
            className="cursor-pointer"
          >
            <LuTrash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
