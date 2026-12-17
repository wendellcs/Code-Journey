import logo from '../../../assets/images/logo-detail.svg'
export const Footer = () => {
    return (
        <footer className="h-48 flex flex-col items-center justify-center gap-1 text-center py-4 bg-primary-gradient-transparent">
            <img src={logo} alt="Nossa logo" className='w-full max-w-40' />
            <h2 className='text-2xl font-medium z-1'>Code <span className='text-gradient'>Journey</span></h2>
            <p className='text-sm'>Code Journey &copy; Todos os direitos reservados</p>
            <p className='text-sm'>v1.0.0</p>
        </footer>
    )
}