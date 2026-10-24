import React from 'react';
import { X, Shield, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-brand-mint overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-brand-forest text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' ? (
              <Shield className="w-5 h-5 text-brand-lime" />
            ) : (
              <FileText className="w-5 h-5 text-brand-lime" />
            )}
            <h3 className="text-base font-bold text-white">
              {type === 'privacy' ? 'Vilai Edge — Privacy Information' : 'Vilai Edge — Terms of Service'}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Dialog"
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-charcoal-700 leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>1. Data Collection Scope:</strong> Vilai Edge collects business contact information (name, phone, email, farm company, regional location) and self-reported shed geometry strictly for the purposes of evaluating rover feasibility, arranging pilot demonstrations, and establishing technical support.
              </p>
              <p>
                <strong>2. Farm Floor Data & Video Streams:</strong> Feather Vision executes image filtering and initial AI inference locally on the rover's offline edge hardware. Only flagged alert frames, timestamps, and climate indices are synchronized to the farmer dashboard. Unflagged inspection streams are not harvested or shared with external third parties.
              </p>
              <p>
                <strong>3. Confidentiality of Flock Metrics:</strong> Individual bird population counts, shed mortality rates, and operational layouts are treated as proprietary trade secrets of the respective poultry enterprise.
              </p>
              <p>
                <strong>4. Data Security:</strong> Information collected through this web portal is transmitted using standard transport layer encryption and stored securely. For any privacy requests or data inquiries, contact us at <a href="mailto:vilaiedge@gmail.com" className="text-brand-forest underline font-mono">vilaiedge@gmail.com</a>.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>1. Nature of the Product:</strong> Feather Vision is an automated aisle-monitoring and microclimatic screening rover developed by Vilai Edge. It provides observational indicators and alerts based on onboard sensors.
              </p>
              <p>
                <strong>2. Diagnostic Scope Disclaimer:</strong> Feather Vision is an assistance tool. It does not provide definitive avian veterinary diagnoses, nor does Vilai Edge guarantee the total prevention of bird mortality or guarantee specific commercial return on investment. Farm managers and certified veterinary professionals remain solely responsible for poultry husbandry, therapeutic treatments, and shed management.
              </p>
              <p>
                <strong>3. Commercial Terms:</strong> Hardware pricing of ₹50,000 (Basic) and ₹80,000 (Advanced) represents base hardware deployment. Subscription pricing (₹2,499 – ₹8,299) is subject to contract finalisation based on shed dimensions and deployment scale.
              </p>
              <p>
                <strong>4. Intellectual Property:</strong> All trademarks, rover designs, software architectures, and the Vilai Edge logo are protected under relevant intellectual property laws.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-brand-pale border-t border-brand-mint text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-white bg-brand-forest hover:bg-brand-dark rounded-xl transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
