import { redirect, notFound } from 'next/navigation'
import { getPostById, updatePost } from '@/lib/posts/actions'
import styles from '../../new/editor.module.css'

interface EditPostPageProps {
    params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: EditPostPageProps) {
    const { id } = await params
    const post = await getPostById(id)
    return {
        title: post ? `Edit: ${post.title} - BlogSpace` : 'Edit Post - BlogSpace',
    }
}

export default async function EditPostPage({ params }: EditPostPageProps) {
    const { id } = await params
    const post = await getPostById(id)

    if (!post) {
        notFound()
    }

    async function handleUpdate(formData: FormData): Promise<void> {
        'use server'
        const result = await updatePost(id, formData)
        if (!result.error) {
            redirect('/admin/posts')
        }
    }

    return (
        <div className={styles.editorPage}>
            <form action={handleUpdate} className={styles.editorForm}>
                <div className={styles.editorHeader}>
                    <h1>Edit Post</h1>
                    <div className={styles.headerActions}>
                        <button type="submit" name="status" value="draft" className="btn btn-secondary">
                            Save as Draft
                        </button>
                        <button type="submit" name="status" value="published" className="btn btn-primary">
                            {post.status === 'published' ? 'Update' : 'Publish'}
                        </button>
                    </div>
                </div>

                <div className={styles.editorBody}>
                    <div className={styles.mainEditor}>
                        <div className={styles.inputGroup}>
                            <input
                                type="text"
                                name="title"
                                placeholder="Post title..."
                                className={styles.titleInput}
                                defaultValue={post.title}
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <textarea
                                name="excerpt"
                                placeholder="Write a brief excerpt (optional)..."
                                className={styles.excerptInput}
                                rows={2}
                                defaultValue={post.excerpt || ''}
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <textarea
                                name="content"
                                placeholder="Write your post content in Markdown..."
                                className={styles.contentInput}
                                rows={20}
                                defaultValue={post.content}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.sidebar}>
                        <div className={styles.sidebarSection}>
                            <h3>Cover Image</h3>
                            <input
                                type="url"
                                name="coverImage"
                                placeholder="Image URL..."
                                className="input"
                                defaultValue={post.cover_image || ''}
                            />
                            <p className={styles.helpText}>
                                Enter a URL for your post&apos;s cover image
                            </p>
                        </div>

                        <div className={styles.sidebarSection}>
                            <h3>Writing Tips</h3>
                            <ul className={styles.tips}>
                                <li>Use <code># Heading</code> for headings</li>
                                <li>Use <code>**bold**</code> for bold text</li>
                                <li>Use <code>*italic*</code> for italics</li>
                                <li>Use <code>```code```</code> for code blocks</li>
                                <li>Use <code>[text](url)</code> for links</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
