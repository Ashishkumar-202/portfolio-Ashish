import { useOutletContext } from 'react-router-dom';
import { miniProjects } from '../data/portfolioData';

export default function Portfolio() {
  const { Day } = useOutletContext();

  return (
    <>
      <style>{`
        .mini-project-card {
          border-radius: 16px;
          overflow: hidden;
          height: 100%;
        }

        .blog-img {
          width: 100%;
          height: 220px;
          object-fit: cover;
        }

        .zoom {
          transition: all 0.3s ease;
        }

        .zoom:hover {
          transform: translateY(-8px);
        }

        .mini-stack {
          font-size: 14px;
          font-weight: 600;
        }
      `}</style>

      <div className='container'>
        <div className='row mt-5'>
          <p className='h2 text-center poppins-bold'>Portfolio</p>
        </div>

        <div className='row'>
          <div className='col-md-2' />

          <div className='col-md-8'>
            <p
              className={
                Day
                  ? 'text-center text-muted poppins-light mb-4'
                  : 'text-center dark-text text-muted poppins-light mb-4'
              }
            >
              Discover the innovative projects that showcase my development
              skills. Scroll down to see how I bring ideas to life through code.
            </p>
          </div>

          <div className='col-md-2' />
        </div>

        <div className='row mt-4'>
          <div className='col-12'>
            <p className='h3 text-center poppins-bold'>Mini Projects</p>

            <p
              className={
                Day
                  ? 'text-center text-muted poppins-light mb-4'
                  : 'text-center dark-text text-muted poppins-light mb-4'
              }
            >
              Small builds that focus on clean UI, practical features, and fast
              user-friendly experiences.
            </p>
          </div>

          {miniProjects.map((project) => (
            <div
              key={project.title}
              className='col-md-4 col-lg-4 col-xl-4 col-sm-6 col-12 mt-4 d-flex'
            >
              <div
                className={`${
                  Day
                    ? 'mini-project-card text-col'
                    : 'mini-project-card text-col1'
                } zoom h-100 d-flex flex-column w-100`}
              >
                <img
                  className='blog-img'
                  src={project.image}
                  alt={project.title}
                />

                <div
                  className={`${
                    Day ? 'text-col' : 'text-col1'
                  } p-3 d-flex flex-column flex-grow-1`}
                >
                  <p
                    className={
                      Day
                        ? 'h4 text-col mb-2'
                        : 'h4 text-col1 mb-2'
                    }
                  >
                    {project.title}
                  </p>

                  <p
                    className={
                      Day
                        ? 'text-muted mb-3'
                        : 'text-muted dark-text mb-3'
                    }
                  >
                    {project.description}
                  </p>

                  <p
                    className={`${
                      Day
                        ? 'mini-stack text-col'
                        : 'mini-stack text-col1'
                    } mb-0 mt-auto`}
                  >
                    {project.stack}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
