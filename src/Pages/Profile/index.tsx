import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { FaLink, FaRegCommentDots, FaRegFolderOpen, FaRegStar, FaTrophy } from "react-icons/fa"
import { Aurora } from "../../Components/Visuals/Aurora"
import type { Student } from "../../Types/student"
import { getProfileImage } from "../../Utilities/profileImages"

const ProfileSection = ({
    icon,
    title,
    children
}: {
    icon: React.ReactNode
    title: string
    children: React.ReactNode
}) => (
    <section className="relative gradient-border rounded-2xl">
        <div className="h-full rounded-2xl bg-[#100b20]/90 p-5 sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <span className="text-purple-300">{icon}</span>
                {title}
            </h2>
            {children}
        </div>
    </section>
)

export const Profile = () => {
    const { studentId } = useParams()
    const [student, setStudent] = useState<Student | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [errorMessage, setErrorMessage] = useState<string>('')

    useEffect(() => {
        let isMounted = true

        const loadProfile = async () => {
            if (!studentId) {
                setErrorMessage('O perfil solicitado não foi encontrado.')
                setIsLoading(false)
                return
            }

            setIsLoading(true)
            setErrorMessage('')

            try {
                const studentsResponse = await axios.get<Student[]>(`${import.meta.env.VITE_API_URL}/students/all`)
                const profile = studentsResponse.data.find((item) => item.id === studentId)

                if (!profile) {
                    if (isMounted) setErrorMessage('Perfil não encontrado.')
                    return
                }

                if (isMounted) setStudent(profile)
            } catch (error) {
                console.error('Não foi possível carregar o perfil do aluno.', error)
                if (isMounted) setErrorMessage('Não foi possível carregar este perfil. Tente novamente mais tarde.')
            } finally {
                if (isMounted) setIsLoading(false)
            }
        }

        void loadProfile()

        return () => {
            isMounted = false
        }
    }, [studentId])

    const rankItems = [
        { label: 'Geral', value: '—' },
        { label: 'Turma', value: '—' },
        { label: 'Módulo', value: '—' }
    ]
    const courseTitle = student?.is_graduated ? 'Veterano' : student?.current_module
    const studentTag = student?.tag?.trim()

    if (isLoading) {
        return (
            <main className="flex min-h-[calc(100vh-192px)] items-center justify-center px-4 pt-20">
                <div className="flex items-center gap-3 text-purple-200" role="status">
                    <FaRegStar className="animate-pulse text-xl text-yellow-300" />
                    Carregando perfil...
                </div>
            </main>
        )
    }

    if (!student || errorMessage) {
        return (
            <main className="flex min-h-[calc(100vh-192px)] flex-col items-center justify-center gap-4 px-4 pt-20 text-center">
                <p role="alert" className="text-white/80">{errorMessage || 'Perfil não encontrado.'}</p>
                <Link to="/" className="text-purple-300 underline underline-offset-4 hover:text-purple-100">
                    Voltar para a página inicial
                </Link>
            </main>
        )
    }

    return (
        <main className="relative isolate overflow-hidden px-4 pb-20 pt-24 sm:px-8">
            <div
                aria-hidden="true"
                className="profile-background-footer-fade pointer-events-none absolute inset-0 z-0 bg-main-aurora"
            >
                <Aurora type="four" className="pointer-events-none left-[-12rem] top-40 opacity-40" />
                <Aurora type="three" className="pointer-events-none right-[-12rem] top-[35rem] opacity-30" />
            </div>

            <div className="relative z-1 mx-auto max-w-5xl">
                <header className="mt-15 mb-20 text-center">
                    <h1 className="text-3xl font-semibold text-white sm:text-4xl">Perfil</h1>
                    <p className="mx-auto mt-3 max-w-xl text-sm text-white/60 sm:text-base">
                        Acompanhe a jornada, as conquistas e as habilidades deste estudante.
                    </p>
                </header>

                <div className="relative mt-10 gradient-border rounded-3xl">
                    {studentTag && studentTag !== '-' && (
                        <div className="absolute -top-6 left-1/2 z-10 -translate-x-1/2">
                            <span className="block max-w-[calc(100vw-2rem)] animate-gradient-shift break-words rounded-2xl border border-purple-200/60 bg-[linear-gradient(110deg,#160821_0%,#2b0d45_35%,#3b1459_60%,#170725_100%)] bg-size-[200%] px-6 py-2 text-center text-sm font-extrabold tracking-[0.12em] shadow-[0_0_12px_rgba(147,51,234,0.65),0_0_28px_rgba(88,28,135,0.55)] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] sm:text-base">
                                <span className="animate-gradient-shift bg-size-[200%] text-gradient drop-shadow-[0_0_12px_rgba(217,70,239,0.95)] saturate-150">
                                    {studentTag}
                                </span>
                            </span>
                        </div>
                    )}

                    <div className="relative rounded-3xl bg-[#100b20]/95 p-5 pt-9 sm:p-8 sm:pt-10">
                        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                            <div className="text-center">
                                <div className="mx-auto w-full max-w-56 rounded-2xl bg-secondary-gradient p-1 shadow-[0_0_24px_rgba(168,85,247,0.3)]">
                                    <img
                                        src={getProfileImage(student.id)}
                                        alt={`Foto de ${student.first_name} ${student.last_name}`}
                                        className="aspect-square w-full rounded-[0.85rem] object-cover"
                                    />
                                </div>
                                <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
                                    {student.first_name} {student.last_name}
                                </h2>
                                <p className="mt-1 text-sm text-purple-200">{courseTitle}</p>
                            </div>

                            <div className="space-y-7">
                                <section>
                                    <h3 className="mb-2 text-center text-lg font-semibold text-white">Techs em destaque</h3>
                                    <p className="rounded-xl border border-dashed border-purple-400/25 px-4 py-5 text-center text-sm text-white/50">
                                        Nenhuma tech em destaque.
                                    </p>
                                </section>

                                <section>
                                    <h3 className="mb-3 text-center text-sm font-semibold text-white/80">Ranking</h3>
                                    <div className="grid grid-cols-3 gap-2">
                                        {rankItems.map((item) => (
                                            <div key={item.label} className="rounded-xl border border-purple-400/20 bg-purple-950/30 p-3 text-center">
                                                <p className="text-[10px] text-white/55 sm:text-xs">{item.label}</p>
                                                <p className="mt-1 text-lg font-bold text-white">{item.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>

                        <div className="my-7 h-px bg-linear-to-r from-transparent via-purple-500/60 to-transparent" />

                        <div className="grid gap-6 sm:grid-cols-2">
                            <section>
                                <h3 className="mb-3 text-sm font-semibold text-white">Redes sociais</h3>
                                <div className="flex min-h-14 items-center gap-3 rounded-xl border border-purple-400/15 bg-purple-950/20 px-4 text-sm text-white/50">
                                    <FaLink aria-hidden="true" className="shrink-0 text-purple-300/70" />
                                    Nenhuma rede social adicionada.
                                </div>
                            </section>
                            <section>
                                <h3 className="mb-3 text-sm font-semibold text-white">{student.is_graduated ? 'Título' : 'Módulo atual'}</h3>
                                <div className="flex min-h-14 items-center gap-3 rounded-xl border border-purple-400/15 bg-purple-950/20 px-4 text-sm text-white/70">
                                    <FaTrophy aria-hidden="true" className="shrink-0 text-purple-300" />
                                    {courseTitle}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
                    <ProfileSection icon={<FaRegCommentDots aria-hidden="true" />} title="Recado para os fãs">
                        <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-dashed border-purple-400/25 bg-purple-950/20 px-4 py-5 text-center">
                    <p className="text-sm text-white/55">Nenhum recado disponível.</p>
                        </div>
                    </ProfileSection>

                    <ProfileSection icon={<FaRegFolderOpen aria-hidden="true" />} title="Trabalhos e projetos">
                        <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-dashed border-purple-400/25 bg-purple-950/20 px-4 py-5 text-center">
                    <p className="text-sm text-white/55">Nenhum trabalho ou projeto cadastrado.</p>
                        </div>
                    </ProfileSection>
                </div>
            </div>
        </main>
    )
}
