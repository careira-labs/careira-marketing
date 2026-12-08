export default function Footer() {
  return (
    <>
      <footer className="footer">
        <span className="footer-item">
          © 2026 Careira Ltd. Registered in England and Wales with company number 16937993.
        </span>
        <div className="footer-right">
          <div className="footer-links">
            <a href="/faq" className="footer-item link">
              FAQ
            </a>
            <a href="/trust" className="footer-item link">
              Trust &amp; Compliance
            </a>
            <a href="/privacy" className="footer-item link">
              Privacy Policy
            </a>
            <a href="/terms" className="footer-item link">
              Terms of Service
            </a>
            <a href="mailto:info@careira.com" className="footer-item link">
              info@careira.com
            </a>
          </div>
          <a
            href="https://registry.blockmarktech.com/certificates/67dcc121-59c7-48df-8233-cc199fbd6a74/active/"
            className="cert-badge"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Cyber Essentials certified (verify certificate)"
          >
            <img
              alt="Cyber Essentials certified"
              src="https://registry.blockmarktech.com/certificates/67dcc121-59c7-48df-8233-cc199fbd6a74/email-image/?width=128&height=128"
              width={64}
              height={64}
              loading="lazy"
            />
          </a>
        </div>
      </footer>

      <style jsx>{`
        .footer {
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.85rem;
          background: #2A2D3D;
          color: rgba(255, 255, 255, 0.6);
          border-top: none;
        }

        .footer-item {
          margin: 0;
        }

        .footer-right {
          display: flex;
          align-items: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .footer-links {
          display: flex;
          gap: 1.5rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .cert-badge {
          display: block;
          flex-shrink: 0;
          line-height: 0;
        }

        .cert-badge img {
          display: block;
          width: 64px;
          height: 64px;
          opacity: 0.9;
          transition: opacity 0.15s ease;
        }

        .cert-badge:hover img {
          opacity: 1;
        }

        .link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
        }

        .link:hover {
          color: rgba(255, 255, 255, 0.95);
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
            padding: 1.5rem 1rem;
          }

          .footer-right {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  );
}
