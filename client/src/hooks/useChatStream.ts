export function useChatStream() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  const sendMessage = async (message: string, onChunk: (c: string) => void) => {
    const res = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const reader = res.body!.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      onChunk(decoder.decode(value));
    }
  };

  return { sendMessage };
}
