type ChatContextType = {
    initialMessages?: Message[];
    messages: Message[];
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    newMessages: Message[];
    setNewMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    addNewMessage: (msg: Message) => void;
    // addMessage: (msg: Message) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
    pollRunStatus?: (chatId: string, content: string, onComplete?: () => void) => Promise<void>; // ✅ FIXED
    // shouldStream: boolean;
    // setShouldStream: (shouldStream: boolean) => void;
    // isActive: boolean;
    // setIsActive: (active: boolean) => void;
    setCurrentContent: (content: string) => void;
    sendAndPoll: (runId: string) => Promise<void>;
};
// addMessage, shouldStream, setShouldStream, isActive, setIsActive

type ChatProviderProps = {
    children: React.ReactNode;
    threadId: string; // add this
    initialMessages?: Message[]; // ✅ allow prop
};