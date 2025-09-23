import Link from 'next/link';
// import styles from './assistantMenu.module.css';

interface Assistant {
    _id: string;
    name: string;
}

interface AssistantMenuProps {
    type: 'public' | 'my'; // optional prop
}

export const getAllAssistants = async (): Promise<Assistant[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants`,
        {
            method: 'GET',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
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

export default async function AssistantMenu({ type }: AssistantMenuProps) {
    // Later you can switch API call based on type
    // e.g., const assistants = type === 'my' ? await getMyAssistants() : await getAllAssistants();

    const assistants = await getAllAssistants();

    return (
        // <div className={styles.assistant_menu}>
        <div className="menu_list">
            <h3>{type === 'my' ? 'My Assistants' : 'Public Assistants'}</h3>

            <ul>
                {assistants.map((assistant) => (
                    <li key={assistant._id}>
                        <Link
                            href={`/assistants/${assistant._id}`}
                            className={assistant._id ? "font-bold text-blue-500" : ""}
                        >
                            {assistant.name}
                            {/* (ID: {assistant._id}) */}
                        </Link>
                    </li>
                ))}
            </ul>

        </div>
    );
}
