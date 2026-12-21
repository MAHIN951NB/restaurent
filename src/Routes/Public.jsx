import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import Home from '../UI/Home/Home';
import Categories from '../UI/Categories/Categories';

export const router = createBrowserRouter([
    {path:'/home',Component:Root,children:[
      {index:true,Component:Home},
      {path:'categories',Component:Categories,loader: () => ({
        categoriesPromise: fetch('http://localhost:3000/categories')
        .then(res => res.json())
}) }
    ]}
])