import { useEffect, useState } from 'react'
import logoDetail from '../../../assets/images/logo-detail.svg'
import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'

export const Header = () => {
    const [scrolled, setScrolled] = useState<boolean>(false)
    const { pathname } = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 100)
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])


    const headerDivClasses = clsx(
        'flex gap-1 sm:gap-4 w-fit max-w-[calc(100%-4rem)] mx-auto transition-all items-center',
        scrolled ? 'my-1' : 'my-2'
    )

    const titleClasses = clsx(
        'font-medium z-1 transition-all max-sm:text-lg',
        scrolled ? 'text-2xl max-sm:text-base' : 'text-[42px]'
    )

    const imgClasses = clsx(
        'max-sm:w-10',
        scrolled && 'w-30 max-sm:w-8'
    )

    return (
        <header className='fixed w-full z-2 transition-all noise bg-primary-gradient'>
            <div className={ headerDivClasses }>
                <img src={logoDetail} alt="Logo details" className={imgClasses}/>
                <h2 className={titleClasses}><Link to={'/'}>Code <span className='text-gradient'>Journey</span></Link></h2>
                <img src={logoDetail} alt="Logo details" className={`transform rotate-y-180 ${imgClasses}`}/>
            </div>
            {pathname !== '/login' && (
                <Link to={'/login'} className='absolute right-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-secondary-gradient px-2 py-1 text-xs sm:right-[4%] sm:px-3 sm:py-1 sm:text-base'>Entrar</Link>
            )}
        </header>
    )
}