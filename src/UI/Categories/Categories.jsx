import React, { use } from 'react';
import Main from '../../Components/Categories/Main';
import Sidebar from '../../Components/Categories/Sidebar';
import { useLoaderData } from 'react-router';

const Categories = () => {
    const {categoriesPromise} = useLoaderData()
    const  data = use(categoriesPromise)
    console.log(data)
    return (
        <>
          <div className='mt-20 select-none'>
             <main className='grid grid-cols-5'>

                <aside className='bg-red-400'>
                    <Sidebar></Sidebar>
                </aside>

                <section className='col-span-4 bg-amber-400'>
                    <Main></Main>
                </section>
            </main>
           </div>
        </>
    );
};

export default Categories;