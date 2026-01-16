import Link from 'next/link'
import Image from 'next/image'
import { PostWithAuthor } from '@/types/database'
import styles from './PostCard.module.css'

interface PostCardProps {
    post: PostWithAuthor
    featured?: boolean
}

export function PostCard({ post, featured = false }: PostCardProps) {
    const publishedDate = post.published_at
        ? new Date(post.published_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        })
        : null

    return (
        <Link href={`/posts/${post.slug}`} className={`${styles.card} ${featured ? styles.featured : ''}`}>
            <article>
                {post.cover_image && (
                    <div className={styles.imageWrapper}>
                        <Image
                            src={post.cover_image}
                            alt={post.title}
                            fill
                            className={styles.image}
                            sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                        />
                        <div className={styles.imageOverlay} />
                    </div>
                )}

                <div className={styles.content}>
                    <div className={styles.meta}>
                        {post.author?.avatar_url && (
                            <Image
                                src={post.author.avatar_url}
                                alt={post.author.full_name || 'Author'}
                                width={32}
                                height={32}
                                className={styles.avatar}
                            />
                        )}
                        <div className={styles.metaText}>
                            <span className={styles.author}>{post.author?.full_name || 'Anonymous'}</span>
                            {publishedDate && <span className={styles.date}>{publishedDate}</span>}
                        </div>
                    </div>

                    <h2 className={styles.title}>{post.title}</h2>

                    {post.excerpt && (
                        <p className={styles.excerpt}>{post.excerpt}</p>
                    )}

                    <div className={styles.readMore}>
                        <span>Read article</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </article>
        </Link>
    )
}
