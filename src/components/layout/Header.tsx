import Link from 'next/link'
import styles from './Header.module.css'

export async function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>✦</span>
                    <span className={styles.logoText}>BlogSpace</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/posts" className={styles.navLink}>Blog</Link>
                    <Link href="/admin" className={styles.navLink}>Dashboard</Link>
                    <Link href="/admin/posts/new" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                        Write Post
                    </Link>
                </nav>
            </div>
        </header>
    )
}
