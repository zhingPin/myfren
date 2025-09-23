import React from 'react'
import SubmitBtn from './submitBtn/submitBtn';
import styles from './textArea.module.css'
import { createMessage, getAllMessages } from '@/actions/api-actions';

interface TextAreaProps {
    params: Promise<{ threadId: string }>;
}
const canSendUserMessage = async (threadId: string): Promise<boolean> => {
    const allMessages = await getAllMessages(threadId);
    const lastMsg = allMessages[allMessages.length - 1];
    // Only allow sending a new user message if last message is from assistant or there are no messages
    return !lastMsg || lastMsg.sender === "assistant";
};

const TextArea = (props: TextAreaProps) => {

    const sendMessage = async (formData: FormData) => {

        "use server";

        const { threadId } = await props.params;

        const canSend = await canSendUserMessage(threadId);
        if (!canSend) {
            console.log("Previous user message is still pending, cannot send yet.");
            return;
        }
        const content = formData.get("content");
        const newMessage = await createMessage(content as string, threadId);
        console.log('New message created:', newMessage);

        return newMessage;

    }

    return (
        <form action={sendMessage} className={styles.textAreaContainer}>
            <textarea
                className={styles.textArea}
                placeholder="Type your message..."
                name="content"
            />
            <SubmitBtn type={"sendUserMessage"} />
        </form>
    );
};


export default TextArea;
