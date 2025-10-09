import React from 'react';
import styles from './page.module.css'
import Button from '@/components/button/button';
import { AiFillFileAdd } from 'react-icons/ai';
import AssistantMenu from '@/components/assistantManager/assistantMenu/assistantMenu';
import ThreadMenu from '@/components/assistantManager/threadMenu/threadMenu';
import { redirect } from 'next/navigation';

type Props = {
    params: {
        assistantId: string;
    };
}

const createNewThread = async (assistantId: string) => {
    const res = await fetch(
        `${process.env.__NEXT_PRIVATE_ORIGIN}/api/assistants/${assistantId}`,
        {
            method: "POST",
            cache: "no-store",
        }
    );

    if (!res.ok) {
        console.error("❌ Failed to create thread");
        return null;
    }

    const data = await res.json(); // Parse the response body
    // console.log("📥 New thread response:", data);

    const threadId = data?._id;

    console.log("🆕 Created thread ID:", threadId);

    return data;
};

const Page = async (props: Props) => {
    const { assistantId } = await props.params;

    const res = await fetch(`${process.env.__NEXT_PRIVATE_ORIGIN}/api/assistants/${assistantId}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        return <div className={styles.error}>Failed to load tools.</div>;
    }

    const assistantData = await res.json();
    const assistant = assistantData.data.assistant;


    return (
        <div className={styles.page}>
            <h3>Agents</h3>
            <form action={async () => {
                "use server";
                const data = await createNewThread(assistantId);
                redirect(`/assistants/${assistantId}/${data?._id}`);
            }}>
                <Button btnName="Create Thread" variant="primary" icon={<AiFillFileAdd />} />For {assistant.name}
            </form>

            <div className="container_grid">

                <AssistantMenu
                    type='my'
                    selectedAssistant={assistantId}
                />

                <ThreadMenu assistantId={assistantId} />

            </div>

        </div>

    )
}

export default Page