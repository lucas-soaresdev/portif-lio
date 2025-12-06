import lucas from '../../assets/Lucas.png'
import linkedinLogo from '../../assets/linkedin.png'
import instagramLogo from '../../assets/instagram.png'
import githubLogo from '../../assets/github.png'

const Hero = () => {
    return (
        <section className='min-h-screen bg-linear-to-r from-gradient-primary to-gradient-secundary flex justify-between items-center px-8'>
            <div className=''>
                <h1 className='text-[48px] font-bold'>Olá! Eu sou Lucas Soares</h1>
                <span className='text-4xl font-bold text-amber-400'>Desenvolvedor Front-End</span>
                <div className='my-2.5'>
                    <ul className='flex gap-6'>
                        <li className='w-8 h-8'>
                            <a href="">
                                <img className='w-full' src={githubLogo} alt="GITHUB" />
                            </a></li>
                        <li className='w-8 h-8'>
                            <a href="">
                                <img className='w-full' src={linkedinLogo} alt="LINKEDIN" />
                            </a>
                        </li>
                        <li className='w-8 h-8'>
                            <a href="">
                                <img className='w-full' src={instagramLogo} alt="INSTAGRAM" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='w-96'>
                <img className='w-full' src={lucas} alt="Avatar Lucas Soares" />
            </div>
        </section>
    )
}

export default Hero