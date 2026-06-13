import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Navigation from './Navigation';
import MobileTopbar from './MobileTopbar';
import Particles from './Particles';
import 'react-toastify/dist/ReactToastify.css';

export default function Layout() {
  const [Day, setDay] = useState(true);
  const [navbar, setNavbar] = useState(false);

  return (
    <div className={Day ? 'container-fluid light-main-bg' : 'container-fluid dark-main-bg'}>
      <Particles Day={Day} />
      <div className='row'>
        <div className='col-md-11 col-sm-12 col-12 col-lg-11 col-xl-11'>
          <div>
            <div className='container-fluid'>
              <div className='container-fluid'>
                {navbar && <Navigation Day={Day} setDay={setDay} mobile onClose={() => setNavbar(false)} />}
                <MobileTopbar Day={Day} setDay={setDay} onNavbar={() => setNavbar(true)} />
              </div>
              <Outlet context={{ Day }} />
            </div>
            <div className={Day ? 'row mt-5 mb-0 text-col' : 'row mt-5 mb-0 text-col1'}>
              <div className={Day ? 'col-md-12 text-col' : 'col-md-12 text-col1'}>
                <p className={Day ? 'h5 text-col text-center' : 'h5 text-col1 text-center'}>@all right are reserved by Ashish Kumar</p>
              </div>
            </div>
          </div>
        </div>
        <div className='col-md-1'>
          <Navigation Day={Day} setDay={setDay} />
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
