"use client"
import { useFormStatus } from "react-dom"
import styles from "./submitBtn.module.css"
import { useChat } from "@/context/chat/useChat"
import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { createAssistant } from "@/actions/api-actions"

type Props = {
  type?: "createAssistant" | "sendUserMessage"
  redirect?: string
}

const SubmitBtn = (props: Props) => {
  const router = useRouter()
  const { pending, data } = useFormStatus()
  const { type, redirect } = props
  const { setIsLoading, setCurrentContent, sendAndPoll, addNewMessage } = useChat()

  const prevPendingRef = useRef(false)
  const sendAndPollRef = useRef(sendAndPoll)
  const contentRef = useRef<string>("")

  useEffect(() => {
    sendAndPollRef.current = sendAndPoll
  }, [sendAndPoll])

  useEffect(() => {
    const handleSendMessage = async () => {
      if (type !== "sendUserMessage") return

      if (pending && !prevPendingRef.current) {
        const content = data?.get("content") as string | undefined
        if (content) {
          console.log("[v0] [SubmitBtn] 📨 Sending message:", content)
          contentRef.current = content
          setCurrentContent(content)
          setIsLoading(true)

          addNewMessage({
            _id: Date.now().toString(),
            sender: "user",
            content: [{ type: "text", text: { value: content } }],
            threadId: "",
            timestamp: new Date(),
          })
        }
      }

      if (!pending && prevPendingRef.current) {
        console.log("[v0] [SubmitBtn] ✅ Form complete, starting poll with content:", contentRef.current)

        if (contentRef.current) {
          await sendAndPollRef.current(contentRef.current)
          contentRef.current = ""
        } else {
          console.warn("[v0] [SubmitBtn] ⚠️ No content in ref, skipping poll")
        }
      }

      prevPendingRef.current = pending
    }

    handleSendMessage()
  }, [pending, data, type, setCurrentContent, setIsLoading, addNewMessage])

  useEffect(() => {
    const create = async () => {
      if (type === "createAssistant" && pending && data) {
        try {
          const res = await createAssistant(data)

          if (!res.ok) throw new Error("Failed to create assistant")
          if (redirect) {
            router.push(redirect)
          }
        } catch (err) {
          console.error(err)
        }
      }
    }

    create()
  }, [pending, data, type, router, redirect])

  return (
    <button className={styles.sendButton} type="submit" disabled={pending}>
      {pending
        ? type === "sendUserMessage"
          ? "Sending..."
          : "Creating..."
        : type === "sendUserMessage"
          ? "Send"
          : "Create"}
    </button>
  )
}

export default SubmitBtn
