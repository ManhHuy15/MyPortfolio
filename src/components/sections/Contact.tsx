import React, { useState } from 'react';
import '@/assets/styles/Contact.scss';
import { env } from '@/config/env';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SendIcon from '@mui/icons-material/Send';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

function Contact() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [botcheck, setBotcheck] = useState<boolean>(false);
  const [toast, setToast] = useState<{
    open: boolean;
    severity: 'success' | 'error';
    message: string;
  }>({
    open: false,
    severity: 'success',
    message: '',
  });

  const showToast = (severity: 'success' | 'error', message: string) => {
    setToast({ open: true, severity, message });
  };

  const handleCloseToast = (
    _event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === 'clickaway') return;
    setToast((prev) => ({ ...prev, open: false }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const isNameEmpty = trimmedName === '';
    const isEmailEmpty = trimmedEmail === '';
    const isMsgEmpty = trimmedMessage === '';

    setNameError(isNameEmpty);
    setEmailError(isEmailEmpty);
    setMessageError(isMsgEmpty);

    if (isNameEmpty || isEmailEmpty || isMsgEmpty) {
      return;
    }

    if (!env.web3formsAccessKey) {
      showToast(
        'error',
        'Contact form is not configured yet (missing VITE_WEB3FORMS_ACCESS_KEY). Please reach out via email directly.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: env.web3formsAccessKey,
          subject: `[Portfolio] New message from ${trimmedName}`,
          from_name: 'MyPortfolio Contact Form',
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botcheck,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setName('');
        setEmail('');
        setMessage('');
        setBotcheck(false);
        showToast(
          'success',
          `Thank you, ${trimmedName}! Your message has been sent. I will get back to you soon.`
        );
      } else {
        showToast(
          'error',
          data.message || 'Failed to send message. Please try again later.'
        );
      }
    } catch {
      showToast(
        'error',
        'Network error. Please check your connection or email me directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact">
      <div className="items-container">
        <h1>Contact Me</h1>

        <div className="contact-container">
          {/* Left panel: Direct Contact & Info */}
          <div className="contact-info-panel">
            <p className="contact-intro">
              Got a project in mind, an architectural challenge, or an exciting career opportunity? 
              Feel free to reach out directly or send me a message!
            </p>

            <div className="contact-card-list">
              <a href="mailto:nguyenmanhhuy.dev@gmail.com" className="contact-info-card">
                <div className="icon-box">
                  <EmailIcon />
                </div>
                <div className="card-text">
                  <span className="card-label">Email</span>
                  <span className="card-value">nguyenmanhhuy.dev@gmail.com</span>
                </div>
              </a>
              <a href="tel:0962325643" className="contact-info-card">
                <div className="icon-box">
                  <PhoneIcon />
                </div>
                <div className="card-text">
                  <span className="card-label">Phone</span>
                  <span className="card-value">0962 325 643</span>
                </div>
              </a>
              <div className="contact-info-card">
                <div className="icon-box">
                  <LocationOnIcon />
                </div>
                <div className="card-text">
                  <span className="card-label">Location</span>
                  <span className="card-value">Thanh Liệt, Hà Nội</span>
                </div>
              </div>
            </div>

            <div className="social-links-row">
              <a 
                href="https://github.com/ManhHuy15" 
                target="_blank" 
                rel="noreferrer" 
                className="social-btn"
              >
                <GitHubIcon fontSize="small" /> GitHub
              </a>
              <a 
                href="https://www.linkedin.com/in/nguyenmanhhuy2003/" 
                target="_blank" 
                rel="noreferrer" 
                className="social-btn"
              >
                <LinkedInIcon fontSize="small" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right panel: Modern Form */}
          <div className="contact-form-panel">
            <h3 className="form-title">Send a Message</h3>

            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot field for spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
                aria-hidden="true"
              />
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name-input">Your Name *</label>
                  <input
                    id="name-input"
                    type="text"
                    placeholder="Nguyễn Văn A"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError(false);
                    }}
                    className={nameError ? 'error' : ''}
                  />
                  {nameError && <span className="error-msg">Please enter your name</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email-input">Email or Phone *</label>
                  <input
                    id="email-input"
                    type="text"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(false);
                    }}
                    className={emailError ? 'error' : ''}
                  />
                  {emailError && <span className="error-msg">Please enter your email or phone</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message-input">Message *</label>
                <textarea
                  id="message-input"
                  placeholder="Tell me about your project, ideas, or questions..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (messageError) setMessageError(false);
                  }}
                  className={messageError ? 'error' : ''}
                />
                {messageError && <span className="error-msg">Please enter your message</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <SendIcon fontSize="small" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <Snackbar
        open={toast.open}
        autoHideDuration={5000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseToast}
          severity={toast.severity}
          variant="filled"
          elevation={6}
          sx={{
            width: '100%',
            borderRadius: '10px',
            fontWeight: 500,
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default Contact;
