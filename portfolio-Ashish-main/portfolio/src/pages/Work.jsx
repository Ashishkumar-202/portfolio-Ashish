import { useOutletContext } from 'react-router-dom';
import { workItems } from '../data/portfolioData';

export default function Work() {
  const { Day } = useOutletContext();

  return (
    <div className='container'>
      <div className='row mt-5'>
        <p className='h2 text-center poppins-bold'>Work History</p>
      </div>
      <div className='row'>
        <div className='col-md-2' />
        <div className='col-md-8'>
          <p className={Day ? 'text-center text-muted poppins-light mb-4' : 'text-center dark-text text-muted poppins-light mb-4'}>Explore the hands-on experience I've gained through impactful work. Scroll down to see how I've applied my skills in real-world projects.</p>
        </div>
        <div className='col-md-2' />
      </div>
      <div className={Day ? 'container mt-3 edu' : 'container mt-3 dark-edu'}>
        <div className={Day ? 'row edu' : 'row dark-edu'}>
          {workItems.map((item) => (
            <div key={item.company} className={Day ? 'row mt-5 mb-4 edu' : 'row mt-5 mb-4 dark-edu'}>
              <div className={Day ? 'col-md-5 col-sm-12 col-12 text-col' : 'col-md-5 col-sm-12 col-12 text-col1'}>
                <p className={Day ? 'h3 mb-4 text-col' : 'h3 mb-4 text-col1'}>{item.company}</p>
                <p className={Day ? 'text-col' : 'text-col1'}>Student/Intern:- <span className={Day ? 'col1' : 'col1 dark-text'}>{item.meta}</span></p>
              </div>
              <div className={Day ? 'col-md-7 col-sm-12 col-12 text-col' : 'col-md-7 col-sm-12 col-12 text-col1'}>
                <p className={Day ? 'h3 mb-4 text-col' : 'h3 mb-4 text-col1'}>{item.title}</p>
                <p className={Day ? 'text-muted text-col' : 'text-muted text-col1 dark-text'}>{item.description}</p>
              </div>
              <div className='br' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
