import React from 'react';
import styles from './navbar.module.css'
import Logo from './logo/logo';
import Link from 'next/link';

const Navbar = () => {
    return (
        <div className={styles.navbar}>
            <Logo />
            <div className={styles.nav_actions}>
                <nav><Link href="/assistants">Assistants</Link></nav>
                <div>signin/login</div>
                <div>connect</div>
                <div>...</div>
            </div>
        </div>
    )
}

export default Navbar