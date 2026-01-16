import { getPublishedPosts } from '@/lib/posts/actions'
import { PostCard } from '@/components/blog/PostCard'
import styles from './page.module.css'

export const metadata = {
    title: 'All Posts - BlogSpace',
    description: 'Browse all articles and stories on BlogSpace.',
}

export default async function PostsPage() {
    const posts = await getPublishedPosts()

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1>All Stories</h1>
                <p>Explore our collection of articles and insights</p>
            </header>

            {posts.length > 0 ? (
                <div className={styles.container}>
                    <div className={styles.postsGrid}>
                        {posts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                </div>
            ) : (
                <div className={styles.container}>
                    <div className={styles.emptyState}>
                        <p>No posts published yet. Check back soon!</p>
                    </div>
                </div>
            )}
        </div>
    )
}
