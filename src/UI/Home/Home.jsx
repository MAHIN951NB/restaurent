import Banner from '../../Components/Home/Banner';
import Card from '../../Components/Home/Card';
import BigImage from '../../Components/Home/BigImage';
import Corausel from '../../Components/Home/Corausel';
import Design from '../../Components/Home/Design';
import About from '../../Components/Home/About';
import SplitCards from '../../Components/Home/SplitCards';
import SectionHeader from '../../Components/Home/SectionHeader';
import EditorialBridge from '../../Components/Home/EditorialBridge';
import CulinaryMarquee from '../../Components/Home/CulinaryMarquee';
import { Suspense } from 'react';

const data = fetch('http://localhost:3000/home').then(res => res.json())

const Home = () => {


    return (
        <>
            <div className='select-none '>
                <Suspense
                    fallback={
                        <div className="espresso flex min-h-screen items-center justify-center text-cream">
                            <span className="loading loading-spinner loading-lg text-[#c9a063]" />
                        </div>
                    }
                >
                    <Banner></Banner>
                    <div>
                        <SectionHeader variant="signatures" />
                        <div className="w-[80%] m-auto flex py-14 flex-wrap justify-center gap-x-6 gap-y-6">
                            <Card data={data}></Card>
                        </div>
                    </div>
                    <div>
                        <div>
                            <SectionHeader variant="atelier" />
                            <BigImage data={data}></BigImage>
                        </div>
                    </div>
                    <div>
                        <div>
                            <SectionHeader variant="patisserie" />
                            <div><Corausel data={data}></Corausel></div>
                        </div>
                    </div>
                    <div>
                        <SplitCards data={data}></SplitCards>
                    </div>
                    <EditorialBridge />
                    <div className='mt-20'><Design data={data}></Design></div>
                    <CulinaryMarquee />
                    <div className='mt-20'><About data={data}></About></div>
                </Suspense>
            </div>
        </>
    );
};

export default Home;