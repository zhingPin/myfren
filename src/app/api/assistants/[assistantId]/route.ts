import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ assistantId: string }> }) {
    const { assistantId } = await params

    if (!assistantId) {
        return NextResponse.json({ error: "Assistant ID is missing" }, { status: 400 })
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/${assistantId}`)

        if (!res.ok) {
            return NextResponse.json({ error: "Assistant not found" }, { status: 404 })
        }

        const assistant = await res.json()
        return NextResponse.json(assistant)
    } catch (error) {
        console.error("Error fetching assistant:", error)
        return NextResponse.json({ error: "Failed to fetch assistant" }, { status: 500 })
    }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ assistantId: string }> }) {
    const { assistantId } = await params

    if (!assistantId) {
        return NextResponse.json({ error: "Assistant ID is missing" }, { status: 400 })
    }

    try {
        const { prompt, toolNames } = await request.json()
        console.log("prompt", prompt, "toolNames", toolNames)

        const payload = { prompt, toolNames }
        const res = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/${assistantId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload), // Fixed JSON.stringify call
        })

        if (!res.ok) {
            return NextResponse.json({ error: "Failed to update assistant" }, { status: 404 })
        }

        const updatedAssistant = await res.json()
        console.log("updatedAssistant", updatedAssistant)
        return NextResponse.json(updatedAssistant)
    } catch (error) {
        console.error("Error updating assistant:", error)
        return NextResponse.json({ error: "Failed to update assistant" }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ assistantId: string }> }) {
    const { assistantId } = await params

    if (!assistantId) {
        return NextResponse.json({ error: "Assistant ID is missing" }, { status: 400 })
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/${assistantId}`, {
            method: "DELETE",
        })

        if (!res.ok) {
            return NextResponse.json({ error: "Failed to delete assistant" }, { status: 404 })
        }

        return NextResponse.json({ message: "Assistant deleted successfully" })
    } catch (error) {
        console.error("Error deleting assistant:", error)
        return NextResponse.json({ error: "Failed to delete assistant" }, { status: 500 })
    }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ assistantId: string }> }) {
    const { assistantId } = await params

    if (!assistantId) {
        return NextResponse.json({ error: "Assistant ID is missing" }, { status: 400 })
    }

    try {
        // const body = await request.json()

        const res = await fetch(`${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/${assistantId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            // body: JSON.stringify(body),
        })

        if (!res.ok) {
            return NextResponse.json({ error: "Failed to create resource" }, { status: 404 })
        }

        const result = await res.json()
        console.log("new thread created (ID):", result.data.newThread._id)
        return NextResponse.json(result.data.newThread)
    } catch (error) {
        console.error("Error creating resource:", error)
        return NextResponse.json({ error: "Failed to create resource" }, { status: 500 })
    }
}
