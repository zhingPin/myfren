"use client"
import { createContext, type FC, useCallback, useEffect, useState } from "react"
import { createMessage, getAllMessages, pollLoop } from "@/actions/api-actions"

export const ChatContext = createContext<ChatContextType | null>(null)

export const ChatProvider: FC<ChatProviderProps> = ({ children, initialMessages = [], threadId }) => {
    const [messages, setMessages] = useState<Message[]>(initialMessages)
    const [newMessages, setNewMessages] = useState<Message[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [shouldStream, setShouldStream] = useState(false)
    const [isActive, setIsActive] = useState(false)
    const [currentContent, setCurrentContent] = useState("")

    const addMessage = (msg: Message) => {
        setMessages((prev) => [...prev, msg])
    }

    const addNewMessage = (msg: Message) => {
        setNewMessages((prev) => [...prev, msg])
    }

    // /** Poll server and add any new messages */
    // const syncServerMessages = async () => {
    //     const { serverMessages, newOnes } = await syncMessages(threadId, messages)
    //     if (newOnes.length > 0) {
    //         // Replace the full message list with server state and add new ones to newMessages
    //         setMessages(serverMessages)
    //         setNewMessages((prev) => [...prev, ...newOnes])
    //     }
    //     return newOnes
    // }

    // /** If you want streaming instead of polling */
    // const sendAndStream = async (content: string) => {
    //     setShouldStream(true)

    //     const latestUser = await getLastMessage(threadId)
    //     if (latestUser) {
    //         addMessage(latestUser)
    //         addNewMessage(latestUser)
    //     }

    //     try {
    //         const runId = await pollSendUntilReady(threadId, content)
    //         startStream(
    //             threadId,
    //             (chunk) => {
    //                 console.log("Stream chunk:", chunk)
    //                 // Optionally update last assistant message incrementally
    //             },
    //             () => setIsLoading(false),
    //         )
    //     } catch (err) {
    //         console.error(err)
    //         setIsLoading(false)
    //     }
    // }
    /** Send user message + poll assistant response */
    const sendAndPoll = useCallback(
        async () => {
            setIsLoading(true);

            // Add the user’s just-sent message directly to UI
            const userMsg: Message = {
                _id: Date.now().toString(),

                sender: "user",
                content: [
                    {
                        type: "text",
                        text: { value: currentContent }, // annotations optional
                    },
                ],
                // content:  [{
                //     text: { value: currentContent },
                // }],
                threadId: threadId,
                timestamp: new Date(),
            }



            addNewMessage(userMsg); // show immediately

            try {
                // Poll until assistant responds
                const assistantResponse = await pollLoop(threadId, currentContent);

                // Add the assistant response to UI
                addNewMessage(assistantResponse);
            } catch (err) {
                console.error("Error during polling:", err);
            } finally {
                setIsLoading(false);
            }
        },
        [threadId, currentContent])

    useEffect(() => {
        // When loading starts & we have a currentContent, poll for assistant:
        if (isLoading && currentContent !== "") {
            sendAndPoll();
        }
    }, [isLoading, currentContent, sendAndPoll]);





    useEffect(() => {
        const updateMessages = async () => {
            const allMessages = await getAllMessages(threadId)
            setMessages(allMessages)

            const lastMsg = allMessages[allMessages.length - 1]

            // New user message detected
            if (lastMsg?.sender === "user") {
                console.log("Detected last user message, initiating sendAndPoll...", lastMsg.content[0].text)

                // // Persist user message in DB (if needed)
                await createMessage(lastMsg.content[0].text, threadId)

                // Start polling for assistant
                await sendAndPoll()
                return
            }

            // New assistant message detected
            if (lastMsg?.sender === "assistant") {
                addMessage(lastMsg)
                setIsLoading(false)
                return
            }
        }

        updateMessages()
    }, [sendAndPoll, threadId]) // re-run when loading finishes or threadId changes

    // /** Detect when a new user message arrives and start polling */
    // useEffect(() => {
    //     const fetchAndMaybePoll = async () => {
    //         const newOnes = await syncServerMessages();
    //         const allMessages = await getAllMessages(threadId);
    //         setMessages(allMessages);

    //         const lastMsg = allMessages[allMessages.length - 1];

    //         if (lastMsg?.sender === "user" && newOnes.length > 0) {
    //             console.log("New user message detected → starting assistant poll…");

    //             setIsLoading(true);
    //             const userContent = lastMsg.content?.[0]?.text?.value || "";
    //             const assistantResponse = await pollLoop(threadId, userContent);

    //             addMessage(assistantResponse);
    //             addNewMessage(assistantResponse);
    //             setIsLoading(false);
    //         }
    //     };

    //     fetchAndMaybePoll();
    // }, [threadId, isLoading]); // Run when threadId changes or loading finishes

    return (
        <ChatContext.Provider
            value={{
                messages,
                setMessages,
                newMessages,
                setNewMessages,
                addMessage,
                isLoading,
                setIsLoading,
                shouldStream,
                setShouldStream,
                setIsActive,
                isActive,
                setCurrentContent,
            }}
        >
            {children}
        </ChatContext.Provider>
    )
}
