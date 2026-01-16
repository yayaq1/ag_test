import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getPostBySlug, getPublishedPosts } from '@/lib/posts/actions'
import styles from './page.module.css'

interface PostPageProps {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { slug } = await params
    const post = await getPostBySlug(slug)

    if (!post) {
        return { title: 'Post Not Found' }
    }

    return {
        title: `${post.title} - BlogSpace`,
        description: post.excerpt || post.content.substring(0, 160),
        openGraph: {
            title: post.title,
            description: post.excerpt || post.content.substring(0, 160),
            type: 'article',
            publishedTime: post.published_at || undefined,
            authors: post.author?.full_name ? [post.author.full_name] : undefined,
            images: post.cover_image ? [post.cover_image] : undefined,
        },
    }
}

// Use dynamic rendering since we check auth
export const dynamic = 'force-dynamic'

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug)

    if (!post) {
        notFound()
    }

    const publishedDate = post.published_at
        ? new Date(post.published_at).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        })
        : null

    const readingTime = Math.ceil(post.content.split(/\s+/).length / 200)

    return (
        <article className={styles.article}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    {post.tags && post.tags.length > 0 && (
                        <div className={styles.tags}>
                            {post.tags.map((tag) => (
                                <span key={tag.id} className={styles.tag}>
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    )}

                    <h1 className={styles.title}>{post.title}</h1>

                    {post.excerpt && (
                        <p className={styles.excerpt}>{post.excerpt}</p>
                    )}

                    <div className={styles.meta}>
                        <div className={styles.author}>
                            {post.author?.avatar_url && (
                                <Image
                                    src={post.author.avatar_url}
                                    alt={post.author.full_name || 'Author'}
                                    width={48}
                                    height={48}
                                    className={styles.avatar}
                                />
                            )}
                            <div>
                                <span className={styles.authorName}>
                                    {post.author?.full_name || 'Anonymous'}
                                </span>
                                <div className={styles.metaInfo}>
                                    {publishedDate && <span>{publishedDate}</span>}
                                    <span>·</span>
                                    <span>{readingTime} min read</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Cover Image */}
            {post.cover_image && (
                <div className={styles.coverWrapper}>
                    <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        className={styles.coverImage}
                        priority
                    />
                </div>
            )}

            {/* Content */}
            <div className={styles.content}>
                <div className={styles.markdown}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {post.content}
                    </ReactMarkdown>
                </div>
            </div>

            {/* Footer */}
            <footer className={styles.footer}>
                <div className={styles.footerContent}>
                    <Link href="/posts" className={styles.backLink}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to all posts
                    </Link>
                </div>
            </footer>
        </article>
    )
}
