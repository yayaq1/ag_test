import Link from 'next/link'
import { signIn } from '@/lib/auth/actions'
import styles from './auth.module.css'

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ message?: string; redirect?: string }>
}) {
    const params = await searchParams
    const message = params.message
    const redirectTo = params.redirect || '/'

    async function handleSignIn(formData: FormData): Promise<void> {
        'use server'
        formData.set('redirect', redirectTo)
        await signIn(formData)
    }

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <h1>Welcome Back</h1>
                    <p>Sign in to your account to continue</p>
                </div>

                {message && (
                    <div className={styles.message}>
                        {message}
                    </div>
                )}

                <form action={handleSignIn} className={styles.authForm}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className={styles.submitButton}>
                        Sign In
                    </button>
                </form>

                <div className={styles.authFooter}>
                    <p>
                        Don&apos;t have an account?{' '}
                        <Link href="/signup">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
