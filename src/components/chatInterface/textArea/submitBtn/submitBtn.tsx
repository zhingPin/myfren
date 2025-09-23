"use client"
import { useFormStatus } from "react-dom"
import styles from "./submitBtn.module.css"
import { useChat } from "@/context/chat/useChat"
import { useEffect } from "react"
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

  const { setIsLoading, setCurrentContent } = useChat()

  // Handle user message updates
  useEffect(() => {
    if (type === "sendUserMessage") {

      if (pending) {
        const content = data?.get("content") as string | undefined
        if (content) setCurrentContent(content)
        setIsLoading(true)
      } else {
        setIsLoading(false)
      }
    }
  }, [pending, data, type])

  // Handle assistant creation
  useEffect(() => {
    const create = async () => {
      if (type === "createAssistant" && pending && data) {
        try {
          // const name = data.get("name") as string
          // const prompt = data.get("prompt") as string
          // const toolNames = data.getAll("toolNames") as string[]

          // const res = await fetch("/api/assistants", {
          //   method: "POST",
          //   headers: { "Content-Type": "application/json" },
          //   body: JSON.stringify({ name, prompt, toolNames }),
          // })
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
    <button
      className={styles.sendButton}
      type="submit"
      disabled={pending}
    >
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
