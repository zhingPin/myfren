import { use } from "react";
import { ChatContext } from "./chatProvider";

export const useChat = () => {
    const context = use(ChatContext);
    if (!context) {
        throw new Error("useChat must be used within a ChatProvider");
    }
    return context;
};