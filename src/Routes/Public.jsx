import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import Home from '../UI/Home/Home';

export const router = createBrowserRouter([
    {path:'/home',Component:Root,children:[
      {index:true,Component:Home}
    ]}
])