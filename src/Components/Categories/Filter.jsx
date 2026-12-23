import React, { useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import Main from './Main';
import Sidebar from './Sidebar';
import Search from './Search';

const Filter = () => {
    const loaderData = useLoaderData();
    const filteredData = Array.isArray(loaderData)
        ? loaderData
        : loaderData?.filteredData || [];
    const allData = Array.isArray(loaderData)
        ? loaderData
        : loaderData?.allData || [];

    const { name } = useParams();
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
        const list = Array.isArray(allData) ? allData : [];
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
        <div className="pt-18 mocha select-none">
            <main className="grid grid-cols-1 min-[796px]:grid-cols-5 items-start">
                <aside className="hidden min-[796px]:block mocha min-[796px]:col-span-1 min-[796px]:sticky min-[796px]:top-18 h-screen">
                    <Sidebar
                        data={allData}
                        search={search}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />
                </aside>

                <section className="col-span-1 min-[796px]:col-span-4 mocha min-h-screen">
                    {searchResults !== null ? (
                        <Search
                            data={searchResults}
                            query={searchQuery.trim()}
                            onClear={handleClearSearch}
                        />
                    ) : (
                        <>
                            <div className="px-5 pt-6 sm:px-8 lg:px-10 flex flex-wrap items-center justify-between gap-4">
                                <Link
                                    to="/home/categories"
                                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft transition-colors hover:text-gold"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    All Categories
                                </Link>

                                <span className="rounded-full border border-[#c9a063]/50 bg-[#1a110c] px-4 py-1 text-xs font-semibold tracking-wide text-goldsoft">
                                    Category: {decodeURIComponent(name || '')} ({filteredData.length})
                                </span>
                            </div>

                            {filteredData.length > 0 ? (
                                <Main data={filteredData} allData={allData} />
                            ) : (
                                <div className="px-5 py-16 text-center text-parchment sm:px-8 lg:px-10">
                                    No items found in this category.
                                </div>
                            )}
                        </>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Filter;
