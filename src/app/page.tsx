import Link from 'next/link'
import { getPublishedPosts } from '@/lib/posts/actions'
import { PostCard } from '@/components/blog/PostCard'
import styles from './page.module.css'

export default async function HomePage() {
  const posts = await getPublishedPosts()
  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Where <span className="text-gradient">Ideas</span> Come to Life
          </h1>
          <p className={styles.heroSubtitle}>
            Discover stories, ideas, and expertise from writers on any topic.
            Join our community of passionate storytellers.
          </p>
          <div className={styles.heroActions}>
            <Link href="/posts" className="btn btn-primary">
              Start Reading
            </Link>
            <Link href="/signup" className="btn btn-secondary">
              Start Writing
            </Link>
          </div>
        </div>
        <div className={styles.heroGlow} />
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Featured Story</h2>
              <p>Our editors&apos; pick for this week</p>
            </div>
            <PostCard post={featuredPost} featured />
          </div>
        </section>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className={styles.postsSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Latest Stories</h2>
              <Link href="/posts" className={styles.viewAll}>
                View all
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className={styles.postsGrid}>
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {posts.length === 0 && (
        <section className={styles.emptySection}>
          <div className={styles.container}>
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>✍️</div>
              <h2>No stories yet</h2>
              <p>Be the first to share your story with the world.</p>
              <Link href="/signup" className="btn btn-primary">
                Start Writing
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <h2>Ready to share your story?</h2>
            <p>Join thousands of writers and share your unique perspective with the world.</p>
            <Link href="/signup" className="btn btn-primary">
              Get Started — It&apos;s Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
