import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Lock,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const OtpVerificationScreen = () => {
  const { verifyOtp, setCurrentScreen, user } = useAutoGuard();
  
  const [otpDigits, setOtpDigits] = useState(['1', '2', '3', '4', '5', '6']); // Pre-filled with demo OTP for seamless testing
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifiedSuccess, setIsVerifiedSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  const handleDigitChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);
    setErrorMessage('');

    // Auto focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerify = (e) => {
    if (e) e.preventDefault();
    const code = otpDigits.join('');
    
    if (code.length !== 6) {
      setErrorMessage('Please enter a complete 6-digit OTP code.');
      return;
    }

    const isValid = verifyOtp(code);
    if (isValid) {
      setIsVerifiedSuccess(true);
      setErrorMessage('');
      try {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } catch (err) {}
    } else {
      setErrorMessage('Invalid OTP code. For demo testing, please use pass code "123456".');
    }
  };

  const handleProceedToUnlock = () => {
    setCurrentScreen('unlock');
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-6">
      
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl space-y-6 text-center">
        
        {/* Header Badge */}
        <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-xl shadow-cyan-500/20">
          <ShieldCheck className="w-9 h-9 text-black stroke-[2.5]" />
        </div>

        <div>
          <span className="px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full">
            STEP 3 OF 4 — 2FA IDENTITY VERIFICATION
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            Verify Owner Identity
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md mx-auto">
            We sent a 6-digit one-time security pass code to <span className="text-cyan-400 font-mono font-bold">{user.phone}</span>
          </p>
        </div>

        {/* Demo Hint Banner */}
        <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-xs text-cyan-300">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="font-mono text-left">Demo Pass Code: <strong className="text-white underline tracking-wider font-bold">123456</strong></span>
          </div>
          <button
            type="button"
            onClick={() => setOtpDigits(['1', '2', '3', '4', '5', '6'])}
            className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 font-bold text-[11px] border border-cyan-500/40"
          >
            Auto-Fill
          </button>
        </div>

        {/* OTP Input Fields */}
        {!isVerifiedSuccess ? (
          <form onSubmit={handleVerify} className="space-y-6">
            
            <div className="flex justify-center gap-2 sm:gap-3">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-input-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-11 h-14 sm:w-13 sm:h-16 text-center text-xl sm:text-2xl font-mono font-bold rounded-2xl bg-slate-900 border-2 border-slate-800 focus:border-cyan-400 focus:bg-slate-950 focus:outline-none text-white shadow-inner transition-all"
                  required
                />
              ))}
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* MANDATORY VERIFY OTP BUTTON */}
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-black font-extrabold text-base shadow-xl shadow-cyan-500/30 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              <KeyRound className="w-5 h-5" />
              <span>Verify OTP</span>
            </button>

          </form>
        ) : (
          /* MANDATORY CONFIRMATION STATE: Identity Verified ✓ */
          <div className="space-y-6 animate-fadeIn">
            
            <div className="p-6 rounded-3xl bg-emerald-500/10 border-2 border-emerald-500/50 text-center space-y-3">
              <div className="inline-flex p-4 rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
              </div>
              <h2 className="text-2xl font-black text-emerald-300">
                Identity Verified ✓
              </h2>
              <p className="text-xs text-slate-300">
                Security token generated. You are authorized to issue remote physical unlock command to the vehicle ESP32 servo motor.
              </p>
            </div>

            {/* PROCEED TO UNLOCK */}
            <button
              onClick={handleProceedToUnlock}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 text-black font-extrabold text-base shadow-xl shadow-emerald-500/30 hover:brightness-110 transition-all flex items-center justify-center space-x-2 pulse-ripple"
            >
              <span>Proceed to Vehicle Unlock</span>
              <ArrowRight className="w-5 h-5" />
            </button>

          </div>
        )}

      </div>

    </div>
  );
};
