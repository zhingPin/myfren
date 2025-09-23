// helpers/chatHelpers.ts
import { getAllMessages } from "@/actions/api-actions";

export const getLastMessage = async (threadId: string) => {
    const messages = await getAllMessages(threadId);
    return messages.length > 0 ? messages[messages.length - 1] : null;
};

export async function syncMessages(threadId: string, clientMessages: Message[]) {
    // Fetch the latest from the server
    const serverMessages = await getAllMessages(threadId)

    // Filter only new ones that the client doesn't have yet
    const newOnes = serverMessages.filter(
        (serverMsg: Message) => !clientMessages.some((clientMsg) => clientMsg._id === serverMsg._id),
    )

    console.log("Sync found new messages:", newOnes.length)
    return { serverMessages, newOnes }
}
