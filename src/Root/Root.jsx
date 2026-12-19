import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import { ScrollProgress } from '../Progress/Progress';


const Root = () => {
  return (
    <div className='kaushan-script-regular'>
      <ScrollProgress className='fixed top-0 left-0 right-0 z-50 bg-[#0090FF]' />

      <div className='fixed top-0 left-0 right-0 mt-10'>
        <div className='flex justify-center'>
          <Navbar />
        </div>
      </div>

      <main>
        <Outlet />
      </main>
      <footer></footer>
    </div>
  );
};
export default Root;