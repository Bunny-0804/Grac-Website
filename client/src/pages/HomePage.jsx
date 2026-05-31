import Topbar from '../components/HomeTopBar.jsx'
import '../styles/HomePage.css'
import HeroShowcase from '../components/HeroShowCase.jsx';
import AnimatedBackground from '../components/AnimatedBackground.jsx';

function Home()
{
    return(
        <>
        <AnimatedBackground variant="sharp" />
        <div className='HomePage'>
            <div className='HomePageHeader'>
                <Topbar/>
            </div>
            <div className='HomePageBody'>
                <HeroShowcase/>
            </div>
        </div>
        </>
    );
}

export default Home;