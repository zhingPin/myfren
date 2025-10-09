import { getAllMessages } from "@/actions/api-actions";
import { ChatProvider } from "@/context/chat/chatProvider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Assistant Chat",
    description: "Talk to your assistant",
};

// `params` comes from the Next.js router in the app directory
export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ threadId: string }>; // adjust based on your route
}) {
    const { threadId } = await params;
    if (!threadId) {
        return <div>Error: Thread ID is missing</div>;
    }

    // ✅ You can fetch initial messages or any other data here
    const initialMessages = await getAllMessages(threadId);
    // console.log("Initial messages in layout received");
    // console.log("Initial messages in layout received", initialMessages);
    if (!initialMessages) {
        return <div>Loading...</div>;
    }
    return (
        <ChatProvider threadId={threadId} initialMessages={initialMessages.messages}>
            {children}
        </ChatProvider>
    );
}
