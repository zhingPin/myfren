"use client";
import React, { useEffect, useRef } from "react";

const MessageEnd = ({ messages }: { messages: Message[] }) => {
    const messageEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return <div ref={messageEndRef} style={{ height: "1px" }} />;
};

export default MessageEnd;
