interface ChatInterfaceProps {
    threadId: string;
    //   messages: Message[];
    messages: string[];
    sending: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = () => {
    return (
        <div className="chat-interface">
            {/* <ChatBubbles threadId={threadId} messages={messages} />
      <TextArea params={{ threadId }} /> */}
        </div>
    );
};

export default ChatInterface;
