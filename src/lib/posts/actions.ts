'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Post, PostWithAuthor, PostWithDetails, Tag, Profile } from '@/types/database'

// Anonymous author ID for public posts (you can change this to any UUID)
const ANONYMOUS_AUTHOR_ID = '00000000-0000-0000-0000-000000000000'

// Get all published posts
export async function getPublishedPosts(): Promise<PostWithAuthor[]> {
    const supabase = await createClient()

    const { data, error } = await supabase
        .from('posts')
        .select(`
      *,
      author:profiles(id, username, full_name, avatar_url)
    `)
        .eq('status', 'published')
        .order('published_at', { ascending: false })

    if (error) {
        console.error('Error fetching posts:', error)
        return []
    }

    return (data as PostWithAuthor[]) || []
}

// Get a single post by slug
export async function getPostBySlug(slug: string): Promise<PostWithDetails | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
        .from('posts')
        .select(`
      *,
      author:profiles(id, username, full_name, avatar_url),
      post_tags(tag_id, tags(id, name, slug))
    `)
        .eq('slug', slug)
        .single()

    if (error || !data) {
        console.error('Error fetching post:', error)
        return null
    }

    // Cast data to work with it
    const post = data as Post & {
        author: Profile
        post_tags?: Array<{ tags: Tag }>
    }

    // Get comments count
    const { count } = await supabase
        .from('comments')
        .select('*', { count: 'exact', head: true })
        .eq('post_id', post.id)

    // Transform tags from nested structure
    const tags = post.post_tags?.map((pt) => pt.tags) || []

    return {
        ...post,
        tags,
        comments_count: count || 0,
    } as PostWithDetails
}

// Get all posts for admin
export async function getAllPosts(): Promise<PostWithAuthor[]> {
    const supabase = await createClient()

    const { data, error } = await supabase
        .from('posts')
        .select(`
      *,
      author:profiles(id, username, full_name, avatar_url)
    `)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching posts:', error)
        return []
    }

    return (data as PostWithAuthor[]) || []
}

// Create a new post (public - no auth required)
export async function createPost(formData: FormData) {
    const supabase = await createClient()

    const title = formData.get('title') as string
    const content = formData.get('content') as string
    const excerpt = formData.get('excerpt') as string
    const status = formData.get('status') as 'draft' | 'published'
    const coverImage = formData.get('coverImage') as string

    // Generate slug from title
    const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        + '-' + Date.now() // Add timestamp to avoid duplicates

    const { data, error } = await supabase
        .from('posts')
        .insert({
            title,
            slug,
            content,
            excerpt: excerpt || null,
            cover_image: coverImage || null,
            author_id: ANONYMOUS_AUTHOR_ID,
            status,
            published_at: status === 'published' ? new Date().toISOString() : null,
        })
        .select()
        .single()

    if (error) {
        console.error('Error creating post:', error)
        return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/admin/posts')
    revalidatePath('/posts')

    return { data }
}

// Update a post
export async function updatePost(id: string, formData: FormData) {
    const supabase = await createClient()

    const title = formData.get('title') as string
    const content = formData.get('content') as string
    const excerpt = formData.get('excerpt') as string
    const status = formData.get('status') as 'draft' | 'published'
    const coverImage = formData.get('coverImage') as string

    // Get current post to check if we need to update published_at
    const { data: currentPost } = await supabase
        .from('posts')
        .select('status, published_at')
        .eq('id', id)
        .single()

    const currentStatus = (currentPost as { status: string } | null)?.status
    const currentPublishedAt = (currentPost as { published_at: string | null } | null)?.published_at

    const publishedAt = status === 'published' && currentStatus !== 'published'
        ? new Date().toISOString()
        : currentPublishedAt

    const { error } = await supabase
        .from('posts')
        .update({
            title,
            content,
            excerpt: excerpt || null,
            cover_image: coverImage || null,
            status,
            published_at: publishedAt,
        })
        .eq('id', id)

    if (error) {
        console.error('Error updating post:', error)
        return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/admin/posts')
    revalidatePath('/posts')

    return { success: true }
}

// Delete a post
export async function deletePost(id: string) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id)

    if (error) {
        console.error('Error deleting post:', error)
        return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/admin/posts')
    revalidatePath('/posts')

    return { success: true }
}

// Get post by ID
export async function getPostById(id: string): Promise<Post | null> {
    const supabase = await createClient()

    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching post:', error)
        return null
    }

    return data as Post
}
