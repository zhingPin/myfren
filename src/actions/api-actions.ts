// import { revalidatePath } from "next/cache";

const baseUrl = process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL || "http://localhost:3001";

export async function updateAssistant(assistantId: string, formData: FormData) {
    // Extract prompt
    const prompt = formData.get("prompt") as string | undefined;



    // Build your new format for the controller:
    //   every tool present in formData = active true
    //   others = active false
    // (the controller expects [{toolName,active}])
    // You need to know all possible tools to decide active=false for missing ones.
    // Best: pass in the full tool list as hidden JSON or from server.

    // Here’s the simple version (only sends active true):
    const allTools = JSON.parse(formData.get("allTools") as string) as string[];
    const checked = new Set(formData.getAll("toolNames") as string[]);
    const tools = allTools.map((name) => ({
        toolName: name,
        active: checked.has(name),
    }));


    const res = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/${assistantId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ prompt, tools }),
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error(`Failed to update assistant: ${await res.text()}`);
    }

    return res.json();
    // revalidatePath(`/assistants/${assistantId}`)
}
export async function createAssistant(formData: FormData) {
    const name = formData.get("name") as string;
    const prompt = formData.get("prompt") as string;
    const toolNames = formData.getAll("toolNames") as string[];

    const payload = { name, prompt, toolNames };

    const res = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/custom`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        throw new Error("Failed to create assistant");
    }

    const data = await res.json();
    console.log("Assistant Created:", data); // Debugging: log the received data
    return data;

    // redirect("/assistants"); // ✅ works here because this is a server action
}
export const getAssistants = async (): Promise<Assistant[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants`,
        { cache: "no-store" }
    );
    const data = await res.json();

    return data.status === "success"
        ? data.data.assistants.map(
            (a: { _id: string; id: string; name: string }) => ({
                id: a._id,
                name: a.name,
                assistantId: a.id, // Assign `id` to `assistantId`
            })
        )
        : [];
};

export const createMessage = async (content: string, threadId: string) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/chat/${threadId}/loop`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ content, sender: "user" }), // empty content to just trigger status check
                cache: "no-store",
            }
        );

        if (!res.ok) {
            // throw new Error("Failed to send message");
            return null;
        }

        const data = await res.json();
        if (data) {
            await getAllMessages(threadId);
        }
        console.log("Message sent:", data); // Debugging: log the received data
        return data;
    } catch (error) {
        console.log("Error sending message: ", error);
        throw error; // Rethrow the error to be handled by the caller
    }
};

// Get all messages by threadId
export const getAllMessages = async (threadId: string) => {

    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/thread/${threadId}/messages`
        );
        const data = await res.json();
        // console.log("Received messages data:", data); // Debugging: log the received data
        return data.status === "success" ? data.data.messages : [];
    } catch (error) {
        console.error("Error fetching messages:", error);
        return [];
    }
};

export const getThreadsByAssistant = async (assistantId: string) => {
    if (!assistantId) {
        console.warn("⚠️ assistantId is missing");
        return [];
    }

    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/thread/${assistantId}`
        );

        if (!res.ok) {
            console.error(`❌ Failed to fetch: ${res.statusText}`);
            return [];
        }

        const data = await res.json();
        console.log("📥 Received thread data:", data);

        return data.status === "success" ? data.data : [];
    } catch (error) {
        console.error("❌ Error fetching threads:", error);
        return [];
    }
};



export const getDbThreadInfo = async (threadId: string) => {
    if (!threadId) {
        console.log("❌ Missing threadId");
        return null;
    }

    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/thread/689267df3425d3a456c0abc1/info`
        );
        const data = await res.json();
        // console.log("📥 Received thread data:", data);

        return data.status === "success" ? data.data.dbThread : null;
    } catch (error) {
        console.error("🚨 Error fetching dbThread:", error);
        return null;
    }
};
export function getStreamedResponse(threadId: string) {
    if (!threadId) {
        console.log("❌ Missing threadId");
        return;
    }

    const url = `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/chat/${threadId}/stream`;

    // SSE connection
    const es = new EventSource(url);

    es.onmessage = (event) => {
        // this fires for every "data: …\n\n"
        const parsed = JSON.parse(event.data);
        console.log("📩 SSE chunk:", parsed);

        if (parsed.done) {
            console.log("✅ Streaming complete");
            es.close();
        }
    };

    es.onerror = (err) => {
        console.error("🚨 SSE error:", err);
        es.close();
    };

    return es; // so caller can close it manually if needed
}

// option 1: loop
export async function pollLoop(
    threadId: string,
    content: string,
    maxRetries = 10,
    interval = 3000
) {
    for (let i = 0; i < maxRetries; i++) {
        const res = await fetch(`${baseUrl}/api/v1/chat/${threadId}/loop`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content, sender: "user" }),
        });

        const data = await res.json();
        console.log("pollLoop response data:", data);
        if (data.data?.assistantResponse) {
            console.log("pollLoop response received:", data.data.assistantResponse);
            return data.data.assistantResponse; // ✅ only return when we have a response
        }

        console.log(`pollLoop attempt ${i + 1}: no response yet, retrying...`);
        await new Promise((r) => setTimeout(r, interval));
    }

    // throw new Error("Assistant response not received in time.");
    return { id: "error", content: "Error: Assistant response not received in time.", sender: "assistant", threadId, timestamp: new Date() };
}


// option 2: send + stream
export async function pollSendUntilReady(threadId: string, content: string, maxRetries = 20, interval = 3000) {
    for (let i = 0; i < maxRetries; i++) {
        const res = await fetch(`${baseUrl}/api/v1/chat/${threadId}/send`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content, sender: "user" }),
        });
        const data = await res.json();
        if (data.data?.runStatus === "completed") return data.data.runId;
        await new Promise(r => setTimeout(r, interval));
    }
    throw new Error("Run not completed in time.");
}

export function startStream(threadId: string, onChunk: (delta: string) => void, onDone: () => void) {
    const es = new EventSource(`${baseUrl}/api/v1/chat/${threadId}/stream`);
    es.onmessage = (e) => {
        const parsed = JSON.parse(e.data);
        if (parsed.delta) onChunk(parsed.delta);
        if (parsed.done) {
            es.close();
            onDone();
        }
    };
}


