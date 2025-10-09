// import ChatBubbles from "@/components/chat/chatBubbles/chatBubbles";
// import { getAllMessages } from "@/components/chat/helpers/api-helpers";
// import TextArea from "@/components/chat/textArea/textArea";
import ChatBubbles from "@/components/chatInterface/chatBubbles/chatBubbles";
import React from "react";
import styles from "./page.module.css";
import TextArea from "@/components/chatInterface/textArea/textArea";
import { getAllMessages } from "@/actions/api-actions";

interface PageProps {
  params: Promise<{ id: string; threadId: string }>; // Ensure params is properly awaited
}

const Page = async ({ params }: PageProps) => {
  const { threadId } = await params; // ✅ Await the entire params object
  if (!threadId) {
    return <div>Error: Assistant ID is missing</div>;
  }


  // let sending = false; // Local variable instead of state
  const messages = await getAllMessages(threadId);

  console.log("Params object: threadId:", threadId); // Debugging
  // console.log("Messages:", messages[0]); // Debugging: log the messages received
  return (
    // <main className="page">
    <div className={styles.page}>
      {/* <ChatProvider> */}

      <div className={styles.chat_interface}>
        <ChatBubbles threadId={threadId} messages={messages} />

        <TextArea
          params={params}
        />
      </div>

    </div>
  );
};

export default Page;
