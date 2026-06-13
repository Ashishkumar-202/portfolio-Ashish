import { useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Contact() {
  const { Day } = useOutletContext();
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const receiverEmail = 'ashishsaini5494@gmail.com';

  const openMailDraft = () => {
    const data = new FormData(form.current);
    const name = data.get('user_name') || '';
    const email = data.get('user_email') || '';
    const subject = data.get('subject') || 'Portfolio enquiry';
    const message = data.get('message') || '';
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    window.location.href = `mailto:${receiverEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSending(true);

    const data = new FormData(form.current);
    data.append('_subject', data.get('subject') || 'Portfolio enquiry');
    data.append('_template', 'table');
    data.append('_captcha', 'false');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${receiverEmail}`, {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('FormSubmit request failed');
      }

      toast.success('Message sent! Please check inbox/spam.');
      form.current.reset();
    } catch (error) {
      console.log('FAILED...', error);
      toast.info('Opening your email app to send the message.');
      openMailDraft();
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-8 col-sm-12 col-12 mt-5'>
          <p className='h1 poppins-bold'>Leave us your info</p>
          <div className={Day ? 'container text-col mt-5' : 'container text-col1 mt-5'}>
            <form ref={form} onSubmit={sendEmail}>
              <input type='hidden' name='to_email' value={receiverEmail} />
              <div className={Day ? 'row text-col p-2' : 'row text-col1 p-2'}>
                <div className={Day ? 'text-col' : 'text-col1'}>
                  <p className={Day ? 'h5 poppins-bold text-col mt-4 text-muted' : 'h5 poppins-bold text-col1 mt-4 dark-text'}>Your Full Name(required)*</p>
                  <input type='text' name='user_name' className={Day ? 'contact-inp' : 'contact-inp-dark'} required />
                </div>
                <div className={Day ? 'text-col' : 'text-col1'}>
                  <p className={Day ? 'h5 poppins-bold text-col mt-4 text-muted' : 'h5 poppins-bold text-col1 mt-4 dark-text'}>Your Email(required)*</p>
                  <input type='email' name='user_email' className={Day ? 'contact-inp' : 'contact-inp-dark'} required />
                </div>
                <div className={Day ? 'text-col' : 'text-col1'}>
                  <p className={Day ? 'h5 poppins-bold text-col mt-4 text-muted' : 'h5 poppins-bold text-col1 mt-4 dark-text'}>Subject</p>
                  <input type='text' name='subject' className={Day ? 'contact-inp' : 'contact-inp-dark'} required />
                </div>
                <div className={Day ? 'text-col' : 'text-col1'}>
                  <p className={Day ? 'h5 poppins-bold text-col mt-4 text-muted' : 'h5 poppins-bold text-col1 mt-4 dark-text'}>your message</p>
                  <textarea name='message' className={Day ? 'contact-inp1' : 'contact-inp1-dark'} required />
                </div>
                <button className='message-btn poppins-bold' type='submit' value='send' disabled={isSending}>{isSending ? 'Sending...' : 'Send Message'}</button>
              </div>
            </form>
          </div>
        </div>
        <div className='col-md-4 col-sm-12 col-12 mt-5'>
          <p className='h1 poppins-bold'>Contact Info</p>
          <div className={Day ? 'row text-col mt-5' : 'row text-col1 mt-5'}>
            <div className={Day ? 'contact-cen contact-siz text-col' : 'contact-cen contact-siz text-col1'}><img className='contact-img' src='./images/map.png' alt='map' /></div>
            <div className={Day ? 'row m-0 text-col' : 'row m-0 text-col1'}>
              <div className={Day ? 'col-md-6 col-sm-6 col-6 text-col' : 'col-md-6 col-sm-6 col-6 text-col1'}>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>Country:-</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>City:-</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>Streat:-</p>
              </div>
              <div className={Day ? 'col-md-6 col-sm-6 col-6 text-col' : 'col-md-6 col-sm-6 col-6 text-col1'}>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>INDIA</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>Haryana</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>Sirsa</p>
              </div>
            </div>
          </div>
          <div className={Day ? 'row text-col mt-5' : 'row text-col1 mt-5'}>
            <div className={Day ? 'contact-cen contact-siz text-col' : 'contact-cen contact-siz text-col1'}><img className='contact-img' src='./images/link.png' alt='links' /></div>
            <div className={Day ? 'row m-0 text-col' : 'row m-0 text-col1'}>
              <div className={Day ? 'col-md-5 col-sm-6 col-5 text-col' : 'col-md-5 col-sm-6 col-5 text-col1'}>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>Email:-</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>LinkedIN:-</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>GitHUB:-</p>
              </div>
              <div className={Day ? 'col-md-7 col-sm-6 col-7 text-col' : 'col-md-7 col-sm-6 col-7 text-col1'}>
              <Link
  className="text-decoration-none"
  onClick={() => (window.location = `mailto:${receiverEmail}`)}
>
  <p
    className={Day ? 'h6 text-dark text-col' : 'h6 dark-text text-col1'}
    style={{
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '100%',
      margin: 0,
    }}
  >
    Ashishsaini5494@gmail.com
  </p>
</Link>
                <Link className='text-decoration-none' to='https://www.linkedin.com/in/ashish-k-924779299/' target='./'><p className={Day ? 'h6 text-dark text-col' : 'h6 dark-text text-col1'}>Linkedin</p></Link>
                <Link className='text-decoration-none' to='https://github.com/Ashishkumar-202' target='./'><p className={Day ? 'h6 text-dark text-col' : 'h6 dark-text text-col1'}>GitHub</p></Link>
              </div>
            </div>
          </div>
          <div className={Day ? 'row text-col mt-5' : 'row text-col1 mt-5'}>
            <div className={Day ? 'contact-cen contact-siz text-col' : 'contact-cen contact-siz text-col1'}><img className='contact-img' src='./images/phone-call.png' alt='phone' /></div>
            <div className={Day ? 'row m-0 text-col' : 'row m-0 text-col1'}>
              <div className={Day ? 'col-md-6 col-sm-6 col-6 text-col' : 'col-md-6 col-sm-6 col-6 text-col1'}>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>Phone no:-</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>WhatSapp no:-</p>
              </div>
              <div className={Day ? 'col-md-6 col-sm-6 col-6 text-col contact-mr' : 'col-md-6 col-sm-6 col-6 text-col1 contact-mr'}>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>+919996918732</p>
                <p className={Day ? 'h6 text-col' : 'h6 text-col1'}>+919996918732</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
