import React, { useState } from "react";
import { ShieldCheck, ChevronDown } from "lucide-react";
import "./sentinelai.css";

export default function SentinelAI() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="sentinelai" className="sentinel-section">
      <div className="sentinel-container">
        <button
          type="button"
          className={`sentinel-preview ${expanded ? "is-expanded" : ""}`}
          aria-expanded={expanded}
          aria-controls="sentinelai-details"
          onClick={() => setExpanded((value) => !value)}
        >
          <span className="sentinel-preview-icon">
            <ShieldCheck size={26} />
          </span>

          <span className="sentinel-preview-copy">
            <span className="sentinel-eyebrow">INDEPENDENT RESEARCH PROJECT</span>
            <strong>Sentinel<span>AI</span></strong>
            <span className="sentinel-preview-title">
              Explainable AI for Network Intrusion Detection
            </span>
            <span className="sentinel-status">
              <span className="status-dot" />
              In Development
            </span>
            <span className="sentinel-preview-action">
              {expanded ? "Hide project details" : "View project details"}
              <ChevronDown size={18} className="sentinel-preview-chevron" />
            </span>
          </span>
        </button>

        {expanded && (
          <div id="sentinelai-details" className="sentinel-details">
            <p>
              Developing an AI-powered cybersecurity research platform
              combining machine learning-based network intrusion detection,
              SHAP explainability, and RAG-assisted cybersecurity
              investigation.
            </p>

            <ul>
              <li>
                Exploring cross-dataset generalisation using CICIDS2017 and
                UNSW-NB15.
              </li>
              <li>
                Integrating cybersecurity knowledge from MITRE ATT&CK and
                NIST SP 800-61 Rev.3.
              </li>
              <li>
                Developing an explainable and evidence-grounded approach to
                cybersecurity investigation.
              </li>
            </ul>

            <p>
              <strong>Technologies:</strong> Python, Machine Learning,
              Scikit-learn, SHAP, RAG, FastAPI.
            </p>
          </div>
        )}
      </div>

      <style>{`
        .sentinel-preview {
          width: 100%;
          display: flex;
          align-items: flex-start;
          gap: 22px;
          padding: clamp(24px, 4vw, 46px);
          text-align: left;
          color: inherit;
          cursor: pointer;
          border: 1px solid rgba(75,157,255,.28);
          border-radius: 24px;
          background: radial-gradient(ellipse at 85% 10%, rgba(20,91,190,.24), transparent 42%), linear-gradient(135deg,#071426,#0b1b32 55%,#081323);
          transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
        }
        .sentinel-preview:hover {
          transform: translateY(-3px);
          border-color: rgba(90,180,255,.7);
          box-shadow: 0 20px 55px rgba(0,0,0,.22);
        }
        .sentinel-preview-icon {
          flex: 0 0 54px;
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          color: #68baff;
          border: 1px solid rgba(104,186,255,.3);
          border-radius: 16px;
          background: rgba(49,156,255,.12);
        }
        .sentinel-preview-copy {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }
        .sentinel-preview-copy > strong {
          color: #f5f8ff;
          font-size: clamp(36px,5vw,58px);
          line-height: 1;
          letter-spacing: -.05em;
        }
        .sentinel-preview-copy > strong span { color: #319cff; }
        .sentinel-preview-title {
          color: #dceaff;
          font-size: clamp(16px,1.8vw,21px);
          line-height: 1.5;
          font-weight: 600;
        }
        .sentinel-preview-action {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 5px;
          color: #58b4ff;
          font-size: 13px;
          font-weight: 750;
          letter-spacing: .04em;
        }
        .sentinel-preview-chevron { transition: transform .25s ease; }
        .sentinel-preview.is-expanded .sentinel-preview-chevron {
          transform: rotate(180deg);
        }
        .sentinel-details {
          margin-top: 18px;
          padding: clamp(22px, 3vw, 34px);
          border: 1px solid rgba(75,157,255,.2);
          border-radius: 18px;
          background: rgba(9,25,45,.72);
          color: #bfd0e7;
          font-size: 15px;
          line-height: 1.75;
          animation: sentinelReveal .3s ease both;
        }
        .sentinel-details p { margin: 0 0 16px; }
        .sentinel-details p:last-child { margin-bottom: 0; }
        .sentinel-details ul { margin: 0 0 18px; padding-left: 21px; }
        .sentinel-details li { margin: 7px 0; }
        .sentinel-details strong { color: #f5f8ff; }
        @keyframes sentinelReveal {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 600px) {
          .sentinel-preview { gap: 14px; padding: 22px 17px; }
          .sentinel-preview-icon {
            flex-basis: 42px;
            width: 42px;
            height: 42px;
          }
        }
      `}</style>
    </section>
  );
}
