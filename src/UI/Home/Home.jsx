import Banner from '../../Components/Home/Banner';
import Card from '../../Components/Home/Card';
import BigImage from '../../Components/Home/BigImage';
import Corausel from '../../Components/Home/Corausel';
import Design from '../../Components/Home/Design';
import About from '../../Components/Home/About';
import Demo from '../../Components/Home/Demo';
import { Suspense } from 'react';

const data = fetch('http://localhost:3000/home').then(res => res.json())

const Home = () => {


    return (
        <>
            <div>
                <Suspense>
                    <Banner></Banner>
                    <div>
                        <p className='text-3xl mt-20 text-center'>Fresh & Crisp</p>
                        <div  className="w-[80%] m-auto flex py-20 flex-wrap justify-center gap-x-6 gap-y-6">
                            <Card data={data}></Card>
                        </div>
                    </div>
                    <div>
                        <div>
                             <p className='text-3xl my-20 text-center'>Fresh & Crisp</p>
                            <BigImage data={data}></BigImage>
                        </div>
                    </div>
                    <div>
                        <div>
                             <p className='text-3xl my-20 text-center'>Fresh & Crisp</p>
                             <div className='mt-20'><Corausel data={data}></Corausel></div>
                        </div>
                    </div>
                    <div className='mt-40'><Design></Design></div>
                    <div className='mt-30'><About></About></div>
                    <div className='bg-white'>hellop</div>
                    <Demo></Demo>
                </Suspense>
            </div>
        </>
    );
};

export default Home;