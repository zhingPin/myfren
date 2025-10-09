import React from 'react'
import styles from './page.module.css'
import AssistantMenu from '@/components/assistantManager/assistantMenu/assistantMenu'
import Button from '@/components/button/button'
import { AiFillAndroid } from "react-icons/ai";
// import Link from 'next/link';

const Assistants = () => {
    return (
        <div className={styles.page}>
            <h3>Agents</h3>
            {/* <Link href="/assistants/create"> */}
            <Button
                btnName='Create Agent'
                variant='primary'
                icon={<AiFillAndroid />}
            />

            {/* <span>Create Agent</span>
                {<AiFillAndroid />} */}
            {/* </Link> */}
            <div className="container_grid">
                <AssistantMenu type='my' />
                {/* <div></div> */}
                <AssistantMenu type='public' />
            </div>

        </div>
    )
}

export default Assistants