import React, { use, useState } from 'react';
import Main from '../../Components/Categories/Main';
import Sidebar from '../../Components/Categories/Sidebar';
import Search from '../../Components/Categories/Search';
import { useLoaderData } from 'react-router';

const Categories = () => {
    const { categoriesPromise } = useLoaderData();
    const data = use(categoriesPromise);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState(null);

    const search = (query) => {
        const trimmed = query.trim();
        setSearchQuery(query);

        if (!trimmed) {
            setSearchResults(null);
            return;
        }

        const words = trimmed.split(/\s+/).map(
            (word) => new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
        );
        const list = Array.isArray(data) ? data : [];
        const matched = list.filter((item) =>
            words.every(
                (regex) => regex.test(item.name || '') || regex.test(item.category || '')
            )
        );
        setSearchResults(matched);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        setSearchResults(null);
    };

    return (
        <>
          <div className='pt-18 mocha'>
             <main className='grid grid-cols-1 min-[796px]:grid-cols-5 items-start'>

                <aside className='hidden min-[796px]:block mocha min-[796px]:col-span-1 min-[796px]:sticky min-[796px]:top-18 h-screen'>
                    <Sidebar
                        data={data}
                        search={search}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    ></Sidebar>
                </aside>

                <section className='col-span-1 min-[796px]:col-span-4 mocha min-h-screen'>
                    {searchResults !== null ? (
                        <Search
                            data={searchResults}
                            query={searchQuery.trim()}
                            onClear={handleClearSearch}
                        />
                    ) : (
                        <Main data={data}></Main>
                    )}
                </section>
            </main>
           </div>
        </>
    );
};

export default Categories;