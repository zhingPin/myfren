// import AssistantMenu from '@/components/assistantManager/assistantMenu/assistantMenu'
import React from 'react';
import styles from './page.module.css'
// import ThreadMenu from '@/components/assistantManager/threadMenu/threadMenu';
import Button from '@/components/button/button';
import { AiFillFileAdd } from 'react-icons/ai';
import { updateAssistant } from '@/actions/api-actions';
import { revalidatePath } from 'next/cache';

type Props = {
    params: {
        assistantId: string;
    };
}

const Page = async (props: Props) => {
    const { assistantId } = await props.params;

    const res = await fetch(`${process.env.__NEXT_PRIVATE_ORIGIN}/api/assistants/${assistantId}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        return <div className={styles.error}>Failed to load tools.</div>;
    }

    const assistantData = await res.json();
    console.log("Assistant data:", assistantData);
    const assistant = assistantData.data.assistant;
    const toolsRes = await fetch(`${process.env.__NEXT_PRIVATE_ORIGIN}/api/assistants/tools`, {
        cache: "no-store",
    });
    if (!toolsRes.ok) {
        return <div className={styles.error}>Failed to load tools.</div>;
    }
    const toolsData = await toolsRes.json();
    const tools: { name: string; description: string }[] = toolsData.data;


    const patchAssistant = async (formData: FormData) => {
        "use server";
        console.log("formData", formData)
        // const allTools = JSON.parse(formData.get("allTools") as string) as string[];
        // const checked = new Set(formData.getAll("toolNames") as string[]);
        // const tools = allTools.map((name) => ({
        //     toolName: name,
        //     active: checked.has(name),
        // }));

        // const prompt = formData.get("prompt") as string | undefined;
        // const checkedToolNames = formData.getAll("toolNames") as string[];

        const updatedAssistant = await updateAssistant(assistantId, formData);
        console.log('Assistant updated:', updatedAssistant);
        // return res.json();
        revalidatePath(`/assistants/${assistantId}`)
        // redirect("/assistant")
    }
    return (
        <div className={styles.page}>

            <h3>{assistant.name.toUpperCase()}: <span>{assistant._id}</span></h3>
            {/* <Button btnName='Create New Thread' variant='primary' icon={<AiFillFileAdd />} /> */}


            <form action={patchAssistant}>
                <input type="hidden" name="allTools" value={JSON.stringify(tools.map(t => t.name))} />

                {/* <form method="POST" action={`/api/assistants/${assistantId}`}> */}
                {/* <input type="hidden" name="_method" value="PATCH" /> */}
                {/* Prompt / Instructions */}
                <div className={styles.formGroup}>
                    <label htmlFor="prompt" className={styles.label}>
                        Prompt / Instructions:
                    </label>
                    <span id="prompt" > {JSON.stringify(assistant.instructions)}</span>
                    {/* <textarea
                        id="prompt"
                        name="prompt"
                        rows={4}
                        required
                        placeholder="How should the assistant behave?"
                        className={styles.textarea}
                    /> */}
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
                                    defaultChecked={assistant.toolNames?.includes(tool.name)}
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
                    Update Assistant
                </button>
            </form>

        </div>

    )
}

export default Page