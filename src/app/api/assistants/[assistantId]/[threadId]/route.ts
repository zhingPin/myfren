import { type NextRequest, NextResponse } from "next/server"

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ assistantId: string; threadId: string }> },
) {
    try {
        const { threadId } = await params

        if (!threadId) {
            return NextResponse.json({ error: "Thread ID is missing" }, { status: 400 })
        }

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/thread/${threadId}/messages`,
        )
        const data = await response.json()
        console.log("Received data:", data)

        return NextResponse.json(data, { status: response.status })
    } catch (error) {
        console.log("Error:", error)
        return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ assistantId: string; threadId: string }> },
) {
    try {
        const { threadId } = await params
        const body = await request.json()
        console.log("[Next API] Received body:", body)

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/chat/${threadId}/chat`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            },
        )

        const data = await response.json().catch(() => ({}))
        console.log("[Next API] Express response:", response.status, data)

        // ⚡ Pass through the Express API’s actual status
        return NextResponse.json(data, { status: response.status })
    } catch (error) {
        console.error("[Next API] Error sending message:", error)
        return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
    }
}

