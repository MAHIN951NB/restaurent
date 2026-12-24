import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import Home from '../UI/Home/Home';
import Categories from '../UI/Categories/Categories';
import Login from '../Validation/Login';
import Registration from '../Validation/Registration';
import Details from '../Components/Details/Details';
import Filter from '../Components/Categories/Filter';
import Cart from '../Components/Cart/Cart';
import Private from './Private';
import Dashboard from '../UI/Dashboard/Dashboard';

export const router = createBrowserRouter([
  {
    path: '/home', Component: Root, children: [
      { index: true, Component: Home },
      {
        path: 'categories', Component: Categories, loader: () => ({
          categoriesPromise: fetch('http://localhost:3000/categories')
            .then(res => res.json())
        })
      },
      {path:"/home/categories/details/:id",Component:Details,loader:({params})=>fetch(`http://localhost:3000/details/product/${params.id}`)},
      {
        path: "/home/categories/filter/:name",
        Component: Filter,
        loader: ({ params }) =>
          Promise.all([
            fetch(`http://localhost:3000/category/filter/${encodeURIComponent(params.name)}`).then((res) => res.json()),
            fetch('http://localhost:3000/categories').then((res) => res.json()),
          ]).then(([filteredData, allData]) => ({ filteredData, allData })),
      },
      { path: 'cart', Component: Cart },
      { path: 'dashboard', element: <Private><Dashboard /></Private> }
    ]
  },
  { path: '/signin', Component: Login },
  { path: '/signup', Component: Registration }
])