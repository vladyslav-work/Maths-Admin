import React from 'react';
// import { TailSpin } from 'react-loader-spinner';
// // theme config import
// import themeConfig from '@configs/themeConfig';

export const LoaderComponent = () => {
  return (
    <div className="loader-component">
      <div id="loader" className="fallback-spinner app-loader" style={{ display: 'none', width: '100vw' }}>
        {/* <img className="fallback-logo" src={themeConfig.app.appIcon} height="60px" alt="logo" /> */}
        <div className="loading">
          <div className="effect-1 effects"></div>
          <div className="effect-2 effects"></div>
          <div className="effect-3 effects"></div>
        </div>
      </div>
    </div>
    // <TailSpin
    //   height="80"
    //   width="80"
    //   color="#4fa94d"
    //   ariaLabel="tail-spin-loading"
    //   radius="1"
    //   wrapperStyle={{}}
    //   wrapperClass=""
    //   visible={true}
    // />
  );
};

var pendingRequest = 0;
const showLoader = (loading) => {
  const loader = document.getElementById('loader');
  if (loader) {
    if (loading === true) {
      pendingRequest++;
      loader.classList.add('d-flex');
    } else {
      pendingRequest--;
      if (pendingRequest <= 0) {
        loader.classList.remove('d-flex');
      }
    }
  }
};

export default showLoader;
