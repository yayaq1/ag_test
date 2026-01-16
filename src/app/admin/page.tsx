import Link from 'next/link'
import { getAllPosts } from '@/lib/posts/actions'
import styles from './admin.module.css'

export const metadata = {
    title: 'Admin Dashboard - BlogSpace',
}

export default async function AdminDashboard() {
    const posts = await getAllPosts()
    const publishedPosts = posts.filter(p => p.status === 'published')
    const draftPosts = posts.filter(p => p.status === 'draft')

    return (
        <div className={styles.dashboard}>
            <div className={styles.header}>
                <div>
                    <h1>Dashboard</h1>
                    <p>Manage your blog posts</p>
                </div>
                <Link href="/admin/posts/new" className="btn btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    New Post
                </Link>
            </div>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statIcon} style={{ background: 'rgba(99, 102, 241, 0.1)' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2">
                            <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                        </svg>
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>{posts.length}</span>
                        <span className={styles.statLabel}>Total Posts</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statIcon} style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>{publishedPosts.length}</span>
                        <span className={styles.statLabel}>Published</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statIcon} style={{ background: 'rgba(251, 191, 36, 0.1)' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2">
                            <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </div>
                    <div className={styles.statInfo}>
                        <span className={styles.statValue}>{draftPosts.length}</span>
                        <span className={styles.statLabel}>Drafts</span>
                    </div>
                </div>
            </div>

            {/* Recent Posts */}
            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>Recent Posts</h2>
                    <Link href="/admin/posts" className={styles.viewAll}>View all</Link>
                </div>

                {posts.length > 0 ? (
                    <div className={styles.postsTable}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.slice(0, 5).map((post) => (
                                    <tr key={post.id}>
                                        <td>
                                            <span className={styles.postTitle}>{post.title}</span>
                                        </td>
                                        <td>
                                            <span className={`${styles.status} ${styles[post.status]}`}>
                                                {post.status}
                                            </span>
                                        </td>
                                        <td className={styles.date}>
                                            {new Date(post.created_at).toLocaleDateString()}
                                        </td>
                                        <td>
                                            <div className={styles.actions}>
                                                <Link href={`/admin/posts/${post.id}/edit`} className={styles.actionBtn}>
                                                    Edit
                                                </Link>
                                                {post.status === 'published' && (
                                                    <Link href={`/posts/${post.slug}`} className={styles.actionBtn}>
                                                        View
                                                    </Link>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className={styles.emptyState}>
                        <p>No posts yet. Create your first post to get started!</p>
                        <Link href="/admin/posts/new" className="btn btn-primary">
                            Create Post
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
