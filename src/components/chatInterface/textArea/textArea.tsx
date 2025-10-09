import React from 'react'
import SubmitBtn from './submitBtn/submitBtn';
import styles from './textArea.module.css'
import { createMessage, getAllMessages } from '@/actions/api-actions';

interface TextAreaProps {
    params: Promise<{ threadId: string }>;
}
// Ensure user cannot send two messages before assistant responds
const canSendUserMessage = async (threadId: string): Promise<boolean> => {
    const allMessages = await getAllMessages(threadId)
    const lastMsg = allMessages[allMessages.length - 1]
    return !lastMsg || lastMsg.sender === "assistant"
}

const TextArea = (props: TextAreaProps) => {
    const sendMessage = async (formData: FormData) => {
        "use server"

        const { threadId } = await props.params
        const canSend = await canSendUserMessage(threadId)

        if (!canSend) {
            console.log("[TextArea] Cannot send — waiting for assistant reply.")
            return
        }

        const content = formData.get("content")
        if (!content) return

        // Persist the message server-side (DB)
        const newMessage = await createMessage(content as string, threadId)
        console.log("[TextArea] New message persisted:", newMessage)

        return newMessage
    }

    return (
        <form action={sendMessage} className={styles.textAreaContainer}>

            <textarea
                className={styles.textArea}
                placeholder="Type your message..."
                name="content"
                required
            />
            <SubmitBtn type="sendUserMessage" />
        </form>
    )
}

export default TextArea