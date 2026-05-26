import { useState } from "react";
import { Zap, Mail, Lock, Eye, EyeOff, Sparkles, ArrowLeft } from "lucide-react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = () => {
    if (!email || !password) { setError("Email aur password zaroor bharein!"); return; }
    if (password.length < 6) { setError("Password kam az kam 6 characters ka hona chahiye!"); return; }
    setLoading(true); setError("");
    setTimeout(() => {
      localStorage.setItem("pf_user", JSON.stringify({ email, name: email.split("@")[0] }));
      onLogin({ email, name: email.split("@")[0] });
      setLoading(false);
    }, 1500);
  };

  const handleForgot = () => {
    if (!email) { setError("Apna email enter karo!"); return; }
    setLoading(true); setError("");
    setTimeout(() => {
      setLoading(false);
      setSuccess(`✅ Password reset link bhej diya gaya: ${email}`);
    }, 1500);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse at top, #1a1040 0%, #080c1a 50%, #000510 100%)",
      position: "relative", overflow: "hidden"
    }}>
      <style>{`
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px #6366f155} 50%{box-shadow:0 0 50px #6366f199, 0 0 80px #8b5cf655} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{opacity:0.4;transform:scale(1)} 50%{opacity:0.8;transform:scale(1.05)} }
        .input-field { transition: all 0.3s ease !important; }
        .input-field:focus { border-color: #6366f1 !important; box-shadow: 0 0 0 3px #6366f122 !important; outline: none !important; }
        .login-btn { transition: all 0.3s ease !important; }
        .login-btn:hover { transform: translateY(-2px) !important; box-shadow: 0 8px 30px #6366f166 !important; }
      `}</style>

      {/* Background Blobs */}
      <div style={{ position: "absolute", top: "10%", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, #6366f133, transparent)", animation: "pulse 4s infinite", filter: "blur(40px)" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "10%", width: "250px", height: "250px", borderRadius: "50%", background: "radial-gradient(circle, #8b5cf633, transparent)", animation: "pulse 4s infinite 2s", filter: "blur(40px)" }} />

      {/* Floating Emojis */}
      <div style={{ position: "absolute", top: "15%", left: "8%", fontSize: "28px", animation: "float 6s infinite", opacity: 0.4 }}>📱</div>
      <div style={{ position: "absolute", top: "25%", right: "8%", fontSize: "24px", animation: "float2 5s infinite", opacity: 0.4 }}>📅</div>
      <div style={{ position: "absolute", bottom: "20%", left: "12%", fontSize: "22px", animation: "float 7s infinite 1s", opacity: 0.3 }}>✨</div>
      <div style={{ position: "absolute", bottom: "30%", right: "12%", fontSize: "26px", animation: "float2 6s infinite 2s", opacity: 0.3 }}>🚀</div>

      {/* Card */}
      <div style={{
        background: "linear-gradient(135deg, #141929ee, #0f1420ee)",
        backdropFilter: "blur(20px)", borderRadius: "28px", padding: "48px 40px",
        width: "100%", maxWidth: "420px",
        border: "1px solid #ffffff10",
        boxShadow: "0 25px 60px #00000088, 0 0 0 1px #6366f111",
        animation: "fadeInUp 0.6s ease", position: "relative", zIndex: 10
      }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "64px", height: "64px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "20px", marginBottom: "16px",
            animation: "glow 2s infinite", boxShadow: "0 8px 25px #6366f155"
          }}>
            <Zap size={28} color="white" />
          </div>
          <h1 style={{
            fontSize: "28px", fontWeight: "800",
            background: "linear-gradient(135deg, #ffffff, #a78bfa)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "6px"
          }}>PostFlow</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>
            {isForgot ? "🔐 Reset your password" : isSignup ? "Create your account 🎉" : "Welcome back! 👋"}
          </p>
        </div>

        {/* Error / Success */}
        {error && (
          <div style={{ background: "#ef444415", border: "1px solid #ef444433", borderRadius: "10px", padding: "10px 14px", color: "#ef4444", fontSize: "13px", marginBottom: "16px", animation: "fadeInUp 0.3s ease" }}>
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div style={{ background: "#10b98115", border: "1px solid #10b98133", borderRadius: "10px", padding: "10px 14px", color: "#10b981", fontSize: "13px", marginBottom: "16px", animation: "fadeInUp 0.3s ease" }}>
            {success}
          </div>
        )}

        {/* FORGOT PASSWORD VIEW */}
        {isForgot ? (
          <>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "6px", display: "block", fontWeight: "500" }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={16} color="#475569" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input className="input-field" type="email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="aapka@email.com"
                  style={{ width: "100%", background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: "12px", padding: "13px 14px 13px 42px", color: "#f1f5f9", fontSize: "14px" }} />
              </div>
            </div>

            <button className="login-btn" onClick={handleForgot} style={{
              width: "100%", background: loading ? "#334155" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "white", border: "none", borderRadius: "14px", padding: "14px",
              fontSize: "15px", fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
              marginBottom: "16px", boxShadow: "0 4px 20px #6366f144"
            }}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <div style={{ width: "16px", height: "16px", border: "2px solid #ffffff44", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Sending...
                </span>
              ) : "📧 Send Reset Link"}
            </button>

            <button onClick={() => { setIsForgot(false); setError(""); setSuccess(""); }} style={{
              width: "100%", background: "none", border: "none", color: "#64748b",
              cursor: "pointer", fontSize: "13px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px"
            }}>
              <ArrowLeft size={14} /> Back to Login
            </button>
          </>
        ) : (
          <>
            {/* Email */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "6px", display: "block", fontWeight: "500" }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={16} color="#475569" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input className="input-field" type="email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="aapka@email.com"
                  style={{ width: "100%", background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: "12px", padding: "13px 14px 13px 42px", color: "#f1f5f9", fontSize: "14px" }} />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: "8px" }}>
              <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "6px", display: "block", fontWeight: "500" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={16} color="#475569" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input className="input-field"
                  type={showPass ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                  placeholder="••••••••"
                  style={{ width: "100%", background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: "12px", padding: "13px 42px 13px 42px", color: "#f1f5f9", fontSize: "14px" }} />
                <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#475569" }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div style={{ textAlign: "right", marginBottom: "24px" }}>
              <button onClick={() => { setIsForgot(true); setError(""); setSuccess(""); }} style={{
                background: "none", border: "none", color: "#6366f1",
                cursor: "pointer", fontSize: "12px", fontWeight: "500"
              }}>
                🔐 Forgot Password?
              </button>
            </div>

            {/* Submit */}
            <button className="login-btn" onClick={handleSubmit} style={{
              width: "100%",
              background: loading ? "#334155" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "white", border: "none", borderRadius: "14px", padding: "14px",
              fontSize: "15px", fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
              marginBottom: "20px", boxShadow: "0 4px 20px #6366f144"
            }}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <div style={{ width: "16px", height: "16px", border: "2px solid #ffffff44", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  {isSignup ? "Creating Account..." : "Signing In..."}
                </span>
              ) : (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <Sparkles size={16} />
                  {isSignup ? "Create Account" : "Sign In"}
                </span>
              )}
            </button>

            {/* Toggle Signup/Login */}
            <p style={{ textAlign: "center", fontSize: "13px", color: "#64748b" }}>
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <button onClick={() => { setIsSignup(!isSignup); setError(""); setSuccess(""); }} style={{
                background: "none", border: "none", color: "#a78bfa",
                cursor: "pointer", fontSize: "13px", fontWeight: "600"
              }}>
                {isSignup ? "Sign In" : "Sign Up"}
              </button>
            </p>

            <p style={{ textAlign: "center", fontSize: "11px", color: "#334155", marginTop: "16px" }}>
              💡 Demo: koi bhi email/password use karo (6+ chars)
            </p>
          </>
        )}
      </div>
    </div>
  );
}