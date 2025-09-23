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

        const threadMessages = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/thread/${threadId}/messages`,
        )
        const data = await threadMessages.json()
        console.log("Received data:", data)

        return NextResponse.json(data.status === "success" ? data.data.messages : [], { status: 200 })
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
        console.log("Received body:", body)

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/thread/${threadId}/messages`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            },
        )
        const data = await response.json()
        console.log("Message sent:", data)

        return NextResponse.json(data, { status: 200 })
    } catch (error) {
        console.error("Error sending message:", error)
        return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
    }
}
