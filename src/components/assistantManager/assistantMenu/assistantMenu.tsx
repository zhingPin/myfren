import Link from 'next/link';
import styles from './assistantMenu.module.css';

interface Assistant {
    _id: string;
    name: string;
}

interface AssistantMenuProps {
    type: 'public' | 'my'; // optional prop
    selectedAssistant?: string
}

export const getAllAssistants = async (): Promise<Assistant[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants`,
        {
            method: 'GET',

        }
    );

    const data = await res.json();
    return data.data.assistants;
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

export default async function AssistantMenu({ type, selectedAssistant }: AssistantMenuProps) {
    const assistants = await getAllAssistants();
    if (!assistants) {
        console.log("cannot read assistants");
    }

    return (
        <div className="menu_list">
            <h3>{type === "my" ? "My Assistants" : "Public Assistants"}</h3>
            <ul>
                {assistants.map((assistant) => {
                    const isSelected = assistant._id === selectedAssistant;
                    return (
                        <li
                            key={assistant._id}
                            className={`${styles.assistant_list} ${isSelected ? styles.selected : ""}`}
                        >
                            <div>
                                <Link
                                    href={`/assistants/${assistant._id}`}
                                    className={isSelected ? "font-bold text-blue-600" : "text-blue-500"}
                                >
                                    <span>{assistant.name}</span>
                                </Link>
                            </div>

                            <Link
                                href={`/assistants/${assistant._id}/edit`}
                                className={styles.edit_btn}
                            >
                                edit assistant
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
