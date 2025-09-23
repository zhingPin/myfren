import Link from "next/link";
import styles from "./threadMenu.module.css";

interface Thread {
    id: string;
    title: string;
    threadId: string;
}

async function getThreadsByAssistant(assistantId: string): Promise<Thread[]> {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/thread/${assistantId}`,
        { cache: "no-store" }
    );

    if (!res.ok) return [];

    const data = await res.json();
    // return only the array of threads
    return data.status === "success" ? data.data : [];
}


export default async function ThreadMenu({ assistantId }: { assistantId: string }) {
    const threads = await getThreadsByAssistant(assistantId);
    // console.log("Threads for assistant", assistantId, threads);

    // if (!threads || threads.length === 0) {
    //     return (
    //         <div className={styles.thread_menu}>
    //             <h2>Threads</h2>

    //             <div className={styles.noThreads}>No threads available</div>
    //         </div>
    //     );
    // }

    return (
        <div className="menu_list">
            <h3>{"Threads"}</h3>
            <ul>
                {threads.length > 0 ? (

                    threads.map((thread: Thread, index: number) => (
                        <li key={thread.id || index} className={styles.threadItem}>
                            <Link
                                href={`/assistants/${assistantId}/${thread.id}`}
                                className="font-bold text-blue-500"
                            >
                                {thread.title || `Thread: ${thread.id.slice(0, 6)}...`}
                            </Link>
                        </li>
                    ))
                ) : (
                    <li>No threads found</li>
                )}
            </ul>
        </div>
    );
}

