import axios from "axios"
import clsx from "clsx"
import { useState, type SubmitEvent } from "react"
import { useNavigate } from "react-router-dom"
import { FaRegStar, FaSpinner } from "react-icons/fa"

const LOGIN_ENDPOINT = ''

export const Login = () => {
    const [focusedField, setFocusedField] = useState<'username' | 'password' | null>(null)
    const [username, setUsername] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [errorMessage, setErrorMessage] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const navigate = useNavigate()

    const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setErrorMessage('')

        if (!LOGIN_ENDPOINT) {
            setErrorMessage('Configure o endpoint de login para continuar.')
            return
        }

        setIsLoading(true)
        try {
            const response = await axios.post<{ access_token?: string }>(LOGIN_ENDPOINT, {
                username,
                password
            })
            const accessToken = response.data.access_token

            if (!accessToken) {
                throw new Error('A resposta do login não contém um token de acesso.')
            }

            localStorage.setItem('access_token', accessToken)
            navigate('/dashboard')
        } catch (error) {
            console.error(error)
            setErrorMessage('Não foi possível entrar. Verifique suas credenciais e tente novamente.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="min-h-[calc(100vh-192px)] flex justify-center items-center pt-20">
            <form
                onSubmit={handleLogin}
                aria-busy={isLoading}
                className="flex flex-col gap-6 w-full max-w-140 mx-auto bg-form-background shadow-form border border-purple-300/20 backdrop-blur-md rounded-3xl p-7 sm:p-10"
            >
                <div className="text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-purple-500/10 px-4 py-1 text-[10px] font-medium tracking-wide text-purple-200">
                        <FaRegStar aria-hidden="true" className="text-yellow-300" />
                        SUA JORNADA CONTINUA
                    </span>
                    <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-white">Bem-vindo de volta!</h1>
                    <p className="mt-2 text-xs sm:text-sm text-white/70">
                        Entre na sua conta e continue avançando pelos módulos.
                    </p>
                </div>
                <div>
                    <label htmlFor="username" className="mb-2 block text-xs sm:text-sm font-medium text-purple-100">Nome de usuário</label>
                    <div className={clsx(
                        "relative h-11 rounded-lg p-0.5 overflow-hidden w-full transition-shadow duration-300",
                        focusedField !== 'username' && 'bg-secondary-gradient',
                        focusedField === 'username' && 'shadow-button-purple-glow'
                    )}>
                        <div className={clsx(
                            "absolute -inset-full bg-[conic-gradient(from_0deg,transparent_0%,transparent_64%,#7e22ce_72%,#d946ef_77%,#ffffff_80%,#d946ef_83%,transparent_90%,transparent_100%)] drop-shadow-[0_0_10px_#e879f9] animate-rotate-border",
                            focusedField !== 'username' && 'hidden'
                        )}></div>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            autoComplete="username"
                            required
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value)
                                setErrorMessage('')
                            }}
                            placeholder="Nome de usuário"
                            className="relative h-full w-full bg-[#0a0a1a] rounded-lg px-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/60"
                            onFocus={() => setFocusedField('username')}
                            onBlur={() => setFocusedField((current) => current === 'username' ? null : current)}
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="password" className="mb-2 block text-xs sm:text-sm font-medium text-purple-100">Senha</label>
                    <div className={clsx(
                        "relative h-11 rounded-lg p-0.5 overflow-hidden w-full transition-shadow duration-300",
                        focusedField !== 'password' && 'bg-secondary-gradient',
                        focusedField === 'password' && 'shadow-button-purple-glow'
                    )}>
                        <div className={clsx(
                            "absolute -inset-full bg-[conic-gradient(from_0deg,transparent_0%,transparent_64%,#7e22ce_72%,#d946ef_77%,#ffffff_80%,#d946ef_83%,transparent_90%,transparent_100%)] drop-shadow-[0_0_10px_#e879f9] animate-rotate-border",
                            focusedField !== 'password' && 'hidden'
                        )}></div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                                setErrorMessage('')
                            }}
                            placeholder="Senha"
                            className="relative h-full w-full bg-[#0a0a1a] rounded-lg px-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/60"
                            onFocus={() => setFocusedField('password')}
                            onBlur={() => setFocusedField((current) => current === 'password' ? null : current)}
                        />
                    </div>
                </div>
                {errorMessage && (
                    <p id="login-error" role="alert" aria-live="assertive" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                        {errorMessage}
                    </p>
                )}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-1 h-11 w-full sm:w-50 sm:mx-auto rounded-lg bg-button-primary-gradient text-sm font-semibold text-white transition duration-300 hover:animate-gradient-flow hover:bg-size-[150%_100%] hover:scale-[1.02] hover:shadow-button-purple-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {isLoading ? (
                        <span className="inline-flex items-center gap-2">
                            <FaSpinner aria-hidden="true" className="animate-spin" />
                            Entrando...
                        </span>
                    ) : 'Entrar'}
                </button>
            </form>
        </main>
    )
}