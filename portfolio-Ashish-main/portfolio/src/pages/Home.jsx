import { useNavigate, useOutletContext } from 'react-router-dom';

export default function Home() {
  const { Day } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div className='container-fluid'>
      <div className={Day ? 'row hero rounded-4 mx-auto zoom2' : 'row hero1 rounded-4 mx-auto zoom2'}>
        <div className={Day ? 'col-md-7 col-lg-8 col-xl-8 col-sm-8 col-12 my-auto home-text poppins-regular text-col rounded-4' : 'col-md-7 col-lg-8 col-xl-8 col-sm-8 col-12 my-auto home-text poppins-regular text-col1 rounded-4'}>
          <h1 className={Day ? 'text-col' : 'text-col1'}>I'm Ashish Kumar</h1>
          <h1 className={Day ? 'text-col' : 'text-col1'}><span className='main-ani'>Full-Stack</span> Developer</h1>
          <p className={Day ? 'text-col mt-3' : 'text-col1 mt-3'}>Passionate about building innovative web applications with a focus on both front-end and back-end development. I enjoy working with the latest technologies to create seamless user experiences and efficient backend systems.</p>
          <button className='btn btn-warning mt-3' type='button' onClick={() => navigate('/contact')}>HIRE ME&#10170;</button>
        </div>
        <div className={Day ? 'col-md-5 col-lg-4 col-xl-4 col-sm-4 col-12 home-image-col text-col rounded-4' : 'col-md-5 col-lg-4 col-xl-4 col-sm-4 col-12 home-image-col text-col1 rounded-4'}>
          <img className={Day ? 'img-main text-col rounded-4' : 'img-main text-col1 rounded-4'} src='./images/Ashish.jpeg' alt='Ashish Kumar' />
        </div>
      </div>
    </div>
  );
}
