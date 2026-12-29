import { Toast } from "@base-ui/react";
import { LuTrash2 } from "react-icons/lu";
import { RxDotsVertical } from "react-icons/rx";
import { useDeleteMessageByIdsMutation } from "../../../apiSlice/directMessages/deleteMessageByIdsApi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";

export default function MessageDropdownMenu({
  conversationId,
  messageId,
}: {
  conversationId: number;
  messageId: number;
}) {
  const [deleteMessage, { isLoading }] = useDeleteMessageByIdsMutation();
  const toastManager = Toast.useToastManager();

  const handleDelete = async () => {
    try {
      await deleteMessage({ id: conversationId, messageId }).unwrap();
      toastManager.add({
        title: "Xabar o'chirildi",
        type: "success",
      });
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
          <button
            type="button"
            aria-label="Message options"
            disabled={isLoading}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 opacity-0 transition hover:bg-gray-100 focus-visible:opacity-100 disabled:opacity-50 group-hover:opacity-100 data-popup-open:opacity-100 pointer-coarse:opacity-100"
          >
            <RxDotsVertical className="size-4" />
          </button>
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
