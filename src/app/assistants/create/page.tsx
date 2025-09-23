import React from "react";
import styles from "./page.module.css"; // your CSS module
import { createAssistant } from "@/actions/api-actions";
// import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

interface Tool {
    name: string;
    description: string;
}

// Server Component by default
const CreateAssistantPage = async () => {
    const res = await fetch(`${process.env.__NEXT_PRIVATE_ORIGIN}/api/assistants/tools`, {
        // const res = await fetch(`/api/assistants/tools`, {

        cache: "no-store",
    });
    console.log("url", process.env.__NEXT_PRIVATE_ORIGIN)
    if (!res.ok) {
        return <div className={styles.error}>Failed to load tools.</div>;
    }

    const data = await res.json();
    const tools: Tool[] = data.data;

    const postAssistant = async (formData: FormData) => {
        "use server";

        const newAssistant = await createAssistant(formData);
        console.log('New Assistant created:', newAssistant);

        redirect("/assistant")
    }

    return (
        <div className={styles.page}>
            <h1 className={styles.heading}>Create New Assistant</h1>

            <form className={styles.form} action={postAssistant} >
                {/* Assistant Name */}
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="Assistant name"
                        className={styles.input}
                    />
                </div>

                {/* Prompt / Instructions */}
                <div className={styles.formGroup}>
                    <label htmlFor="prompt" className={styles.label}>
                        Prompt / Instructions
                    </label>
                    <textarea
                        id="prompt"
                        name="prompt"
                        rows={4}
                        required
                        placeholder="How should the assistant behave?"
                        className={styles.textarea}
                    />
                </div>

                {/* Available Tools */}
                <div className={styles.formGroup}>
                    <label className={styles.label}>Available Tools</label>
                    <div className={styles.toolsList}>
                        {tools.map((tool) => (
                            <div key={tool.name} className={styles.toolItem}>
                                <input
                                    type="checkbox"
                                    id={tool.name}
                                    name="toolNames"
                                    value={tool.name}
                                    className={styles.checkbox}
                                />
                                <label htmlFor={tool.name} className={styles.toolLabel}>
                                    <span className={styles.toolName}>{tool.name.replace(/_/g, " ")}</span>
                                    <div className={styles.toolDescription}>{tool.description}</div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className={styles.submitButton}>
                    Create Assistant
                </button>
            </form>
        </div>
    );
};

export default CreateAssistantPage;
