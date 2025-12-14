"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { useChatStream } from "@/hooks/useChatStream";

export default function Page() {
  const [messages, setMessages] = useState("");
  const { sendMessage } = useChatStream();

  return (
    <div className="max-w-2xl mx-auto p-4">
      <textarea
        className="w-full border p-2"
        placeholder="My PS5 fan is loud..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage(e.currentTarget.value, (chunk) =>
              setMessages((prev) => prev + chunk)
            );
          }
        }}
      />
      <ReactMarkdown>
        {messages}
      </ReactMarkdown>
    </div>
  );
}
