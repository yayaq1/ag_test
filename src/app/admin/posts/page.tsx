import Link from 'next/link'
import { getAllPosts, deletePost } from '@/lib/posts/actions'
import styles from '../admin.module.css'

export const metadata = {
    title: 'Manage Posts - BlogSpace',
}

export default async function AdminPostsPage() {
    const posts = await getAllPosts()

    async function handleDelete(formData: FormData): Promise<void> {
        'use server'
        const id = formData.get('id') as string
        await deletePost(id)
    }

    return (
        <div className={styles.dashboard}>
            <div className={styles.header}>
                <div>
                    <h1>All Posts</h1>
                    <p>Manage your blog posts</p>
                </div>
                <Link href="/admin/posts/new" className="btn btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    New Post
                </Link>
            </div>

            <div className={styles.section}>
                {posts.length > 0 ? (
                    <div className={styles.postsTable}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                    <th>Published</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.map((post) => (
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
                                        <td className={styles.date}>
                                            {post.published_at
                                                ? new Date(post.published_at).toLocaleDateString()
                                                : '-'
                                            }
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
                                                <form action={handleDelete} style={{ display: 'inline' }}>
                                                    <input type="hidden" name="id" value={post.id} />
                                                    <button type="submit" className={styles.actionBtn} style={{ color: 'var(--error-text)', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                        Delete
                                                    </button>
                                                </form>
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
