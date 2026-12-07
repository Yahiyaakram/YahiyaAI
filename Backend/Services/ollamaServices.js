
export const generateAIResponse = async (messages) => {
    try {
        const ollamaUrl =
            process.env.OLLAMA_URL || "http://127.0.0.1:11434";

        const model =
            process.env.OLLAMA_MODEL || "qwen2.5:0.5b";

        console.log("Connecting to Ollama:", ollamaUrl);
        console.log("Using model:", model);

        const response = await fetch(`${ollamaUrl}/api/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model,
                messages,
                stream: false,
                options: {
                    num_ctx: 1024,
                    temperature: 0.7
                }
            }),
            signal: AbortSignal.timeout(120000)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }

        const data = await response.json();

        return data.message?.content || "No response generated.";

    } catch (error) {
        console.error("Ollama Service Error:", error);
        throw error;
    }
};
