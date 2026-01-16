import { redirect } from 'next/navigation'
import { createPost } from '@/lib/posts/actions'
import styles from './editor.module.css'

export const metadata = {
    title: 'New Post - BlogSpace',
}

export default async function NewPostPage() {
    async function handleCreate(formData: FormData): Promise<void> {
        'use server'
        const result = await createPost(formData)
        if (!result.error && result.data) {
            redirect('/admin/posts')
        }
    }

    return (
        <div className={styles.editorPage}>
            <form action={handleCreate} className={styles.editorForm}>
                <div className={styles.editorHeader}>
                    <h1>Create New Post</h1>
                    <div className={styles.headerActions}>
                        <button type="submit" name="status" value="draft" className="btn btn-secondary">
                            Save Draft
                        </button>
                        <button type="submit" name="status" value="published" className="btn btn-primary">
                            Publish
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
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <textarea
                                name="excerpt"
                                placeholder="Write a brief excerpt (optional)..."
                                className={styles.excerptInput}
                                rows={2}
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <textarea
                                name="content"
                                placeholder="Write your post content in Markdown..."
                                className={styles.contentInput}
                                rows={20}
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
