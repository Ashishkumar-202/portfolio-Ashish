import { useOutletContext } from 'react-router-dom';
import { services } from '../data/portfolioData';

export default function Services() {
  const { Day } = useOutletContext();

  return (
    <div className='zin'>
      <div className='row mt-5'>
        <h2 className='text-center mb-3 poppins-bold'>My Services</h2>
      </div>
      <div className='row'>
        <div className='col-md-2' />
        <div className='col-md-8'>
          <p className={Day ? 'text-center text-muted poppins-light mb-4' : 'text-center dark-text text-muted poppins-light mb-4'}>Providing a range of services to meet your needs, using the latest technologies to deliver high-quality solutions.</p>
        </div>
        <div className='col-md-2' />
      </div>
      <div className='row siz'>
        {services.map((service) => (
          <div key={service.title} className='col-md-4 col-lg-4 col-xl-4 col-sm-6 col-6'>
            <div className={Day ? 'col zoom my-responsive-height' : 'dark-col zoom my-responsive-height'}>
              <img className={Day ? 'icon-image' : 'icon-dark-image'} src={service.image} alt={service.title} />
              <div className={Day ? 'text-col' : 'text-col1'}>
                <p className={Day ? 'h6 text-center text-col poppins-semibold' : 'h6 text-center text-col1 poppins-semibold'}>{service.title}</p>
                <p className={Day ? 'text-muted text-center text-col poppins-regular' : 'text-muted dark-text text-center text-col1 poppins-regular'}>{service.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
