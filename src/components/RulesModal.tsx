import React from 'react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container rules-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>RULES</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close rules">
            <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div className="modal-body">
          <section className="rules-section">
            <h3>OBJECTIVE</h3>
            <p>
              Be the first player to connect <strong>4 of your discs in a row</strong> (either horizontally, vertically, or diagonally).
            </p>
          </section>

          <section className="rules-section">
            <h3>HOW TO PLAY</h3>
            <ol className="rules-list">
              <li>
                <span className="step-num">1</span>
                <p>Red plays first. Players alternate turns dropping one disc at a time into any of the 7 columns.</p>
              </li>
              <li>
                <span className="step-num">2</span>
                <p>The disc drops to the lowest available space within the chosen column.</p>
              </li>
              <li>
                <span className="step-num">3</span>
                <p>The game ends when a player gets four in a row, or if the board is full (resulting in a tie).</p>
              </li>
              <li>
                <span className="step-num">4</span>
                <p>Each turn has a <strong>30-second time limit</strong>. If you run out of time, your turn is skipped!</p>
              </li>
            </ol>
          </section>

          <section className="rules-section win-examples">
            <h3>WINNING COMBINATIONS</h3>
            <div className="diagrams-grid">
              <div className="diagram-card">
                <span className="diagram-title">Horizontal</span>
                <svg viewBox="0 0 100 40" className="diagram-svg">
                  <rect width="100" height="40" rx="6" fill="rgba(255,255,255,0.06)" />
                  <circle cx="20" cy="20" r="8" fill="#FF527B" />
                  <circle cx="40" cy="20" r="8" fill="#FF527B" />
                  <circle cx="60" cy="20" r="8" fill="#FF527B" />
                  <circle cx="80" cy="20" r="8" fill="#FF527B" />
                  <line x1="20" y1="20" x2="80" y2="20" stroke="#FF527B" strokeWidth="2.5" strokeDasharray="4,4" />
                </svg>
              </div>

              <div className="diagram-card">
                <span className="diagram-title">Vertical</span>
                <svg viewBox="0 0 100 40" className="diagram-svg">
                  <rect width="100" height="40" rx="6" fill="rgba(255,255,255,0.06)" />
                  <circle cx="50" cy="8" r="6" fill="#FDC830" />
                  <circle cx="50" cy="16" r="6" fill="#FDC830" />
                  <circle cx="50" cy="24" r="6" fill="#FDC830" />
                  <circle cx="50" cy="32" r="6" fill="#FDC830" />
                  <line x1="50" y1="8" x2="50" y2="32" stroke="#FDC830" strokeWidth="2" strokeDasharray="3,3" />
                </svg>
              </div>

              <div className="diagram-card">
                <span className="diagram-title">Diagonal</span>
                <svg viewBox="0 0 100 40" className="diagram-svg">
                  <rect width="100" height="40" rx="6" fill="rgba(255,255,255,0.06)" />
                  <circle cx="26" cy="30" r="6" fill="#FF527B" />
                  <circle cx="42" cy="23" r="6" fill="#FF527B" />
                  <circle cx="58" cy="16" r="6" fill="#FF527B" />
                  <circle cx="74" cy="9" r="6" fill="#FF527B" />
                  <line x1="26" y1="30" x2="74" y2="9" stroke="#FF527B" strokeWidth="2" strokeDasharray="3,3" />
                </svg>
              </div>
            </div>
          </section>
        </div>

        <button className="confirm-btn" onClick={onClose}>
          LET'S PLAY!
        </button>
      </div>
    </div>
  );
};
