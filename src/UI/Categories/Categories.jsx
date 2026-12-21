import React, { use } from 'react';
import Main from '../../Components/Categories/Main';
import Sidebar from '../../Components/Categories/Sidebar';
import { useLoaderData } from 'react-router';

const Categories = () => {
    const {categoriesPromise} = useLoaderData()
    const  data = use(categoriesPromise)

    return (
        <>
          <div className='mt-20 select-none'>
             <main className='grid grid-cols-1 md:grid-cols-5 items-start'>

                <aside className='bg-red-400 md:col-span-1 md:sticky md:top-20 md:h-[calc(100vh-5rem)]'>
                    <Sidebar></Sidebar>
                </aside>

                <section className='md:col-span-4 mocha min-h-screen'>
                    <Main data={data}></Main>
                </section>
            </main>
           </div>
        </>
    );
};

export default Categories;