interface StructuredContent {
    type: "text" | "image" | "button";
    text?: { value: string; annotations?: string[] };
    image?: { url: string; alt?: string };
    button?: { label: string; action: string };
}

interface Message {
    _id: string;
    threadId: string;
    sender: "user" | "assistant";
    content: StructuredContent[];
    timestamp: Date;
    run?: {
        id: string;
        status: string;
    };
}

interface ChatBubblesProps {
    threadId: string;
    messages: Message[];
}
