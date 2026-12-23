import Banner from '../../Components/Home/Banner';
import Card from '../../Components/Home/Card';
import BigImage from '../../Components/Home/BigImage';
import Corausel from '../../Components/Home/Corausel';
import Design from '../../Components/Home/Design';
import About from '../../Components/Home/About';
import SplitCards from '../../Components/Home/SplitCards';
import { Suspense } from 'react';

const data = fetch('http://localhost:3000/home').then(res => res.json())

const Home = () => {


    return (
        <>
            <div className='select-none '>
                <Suspense>
                    <Banner></Banner>
                    <div >
                        <p className='mea-culpa-regular text-3xl mt-20 text-center'>Bites & Bliss</p>
                        <div  className="w-[80%] m-auto flex py-20 flex-wrap justify-center gap-x-6 gap-y-6">
                            <Card data={data}></Card>
                        </div>
                    </div>
                    <div>
                        <div>
                             <p className='text-3xl my-20 text-center mea-culpa-regular'>Maison Doré</p>
                            <BigImage data={data}></BigImage>
                        </div>
                    </div>
                    <div>
                        <div>
                             <p className='text-3xl my-20 text-center mea-culpa-regular'>Cocoa & Crust</p>
                             <div className='mt-20'><Corausel data={data}></Corausel></div>
                        </div>
                    </div>
                    <div>
                        <SplitCards data={data}></SplitCards>
                    </div>
                    <div className='mt-40'><Design data={data}></Design></div>
                    <div className='mt-30'><About data={data}></About></div>
                </Suspense>
            </div>
        </>
    );
};

export default Home;