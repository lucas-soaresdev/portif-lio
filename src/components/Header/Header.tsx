
const Header = () => {
    return (
        <header className="fixed top-0 flex w-full h-[50px] justify-between items-center p-8 bg-transparent">
            <span className="text-[32px] font-bold">Portifólio</span>
            <nav className="flex gap-[15px] font-medium text-xl">
                <a href="">SOBRE</a>
                <a href="">PROJETOS</a>
                <a href="">CONTATO</a>
            </nav>
        </header>
    )
}

export default Header