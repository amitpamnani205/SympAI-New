import { useEffect, useMemo, useRef, useState } from "react";
import "./ProfilePage.css";
import api from "../lib/api";
import { useAuth } from "../lib/AuthContext.jsx";

export function ProfilePage() {
  const { user } = useAuth();
  const fileRef = useRef(null);
  const [name, setName] = useState("Krupa Parmar");
  const [avatarSrc, setAvatarSrc] = useState("https://i.pravatar.cc/150?u=med_user");
  const [syncState, setSyncState] = useState("idle"); // idle | syncing | done
  const [sexAtBirth, setSexAtBirth] = useState("Female");
  const [dateOfBirth, setDateOfBirth] = useState("1995-06-15");
  const [registryLanguage, setRegistryLanguage] = useState("English (UK)");
  const [bloodGroup, setBloodGroup] = useState("O Positive (O+)");
  const [allergicReactions, setAllergicReactions] = useState("Lactose, Dust Pollen");
  const [criticalMedications, setCriticalMedications] = useState("Paracetamol 500mg, Omega-3 Supplements.");

  const syncLabel = useMemo(() => {
    if (syncState === "syncing") return "Encrypting & Saving...";
    if (syncState === "done") return "Records Updated";
    return "Synchronize Health Profile";
  }, [syncState]);

  async function onPickImage(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setAvatarSrc(String(event.target?.result ?? avatarSrc));
    reader.readAsDataURL(file);
  }

  function onSync() {
    if (syncState !== "idle") return;
    setSyncState("syncing");
    api
      .put("/profile", {
        userId: user?._id,
        legalName: name,
        sexAtBirth,
        dateOfBirth,
        registryLanguage,
        bloodGroup,
        allergicReactions: allergicReactions
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        criticalMedications
      })
      .then(() => {
        setSyncState("done");
        window.setTimeout(() => setSyncState("idle"), 2000);
      })
      .catch((err) => {
        console.error("Failed to save profile", err);
        setSyncState("idle");
      });
  }

  useEffect(() => {
    if (!user?._id) return;
    api
      .get("/profile")
      .then((res) => {
        const data = res.data || {};
        setName(data.legalName || "Krupa Parmar");
        setSexAtBirth(data.sexAtBirth || "Female");
        setDateOfBirth(data.dateOfBirth ? String(data.dateOfBirth).slice(0, 10) : "1995-06-15");
        setRegistryLanguage(data.registryLanguage || "English (UK)");
        setBloodGroup(data.bloodGroup || "O Positive (O+)");
        setAllergicReactions((data.allergicReactions || []).join(", ") || "Lactose, Dust Pollen");
        setCriticalMedications(data.criticalMedications || "Paracetamol 500mg, Omega-3 Supplements.");
      })
      .catch((err) => {
        console.error("Failed to load profile", err);
      });
  }, [user]);

  return (
    <div className="profile-container">
      <div className="profile-banner">
        <div className="user-info-wrapper">
          <div className="avatar-box">
            <img className="avatar-image" src={avatarSrc} alt="User" />
            <button
              type="button"
              className="upload-trigger"
              onClick={() => fileRef.current?.click()}
              aria-label="Upload profile image"
            >
              ✎
            </button>
            <input
              ref={fileRef}
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => onPickImage(e.target.files?.[0])}
            />
          </div>
          <div className="name-meta">
            <h1>{name}</h1>
            <div className="role-tag">CLINICAL ID: SYM-78422-026</div>
            <p className="sync-text">Last sync: 2 mins ago from Mumbai, IN</p>
          </div>
        </div>
        <div className="desktop-stats">
          <p className="completion-rate">98% Complete</p>
          <p className="score-label">Health Score Intelligence</p>
        </div>
      </div>

      <div className="settings-main">
        <div className="glass-card">
          <div className="card-heading">
            <h2>Biographic Information</h2>
            <p>Verified details for insurance and hospital registry.</p>
          </div>

          <div className="form-grid">
            <div className="input-stack full-width">
              <label>Legal Name</label>
              <input
                type="text"
                className="modern-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="input-stack">
              <label>Sex at Birth</label>
              <select className="modern-field" value={sexAtBirth} onChange={(e) => setSexAtBirth(e.target.value)}>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </div>
            <div className="input-stack">
              <label>Date of Birth</label>
              <input type="date" className="modern-field" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} />
            </div>
            <div className="input-stack full-width">
              <label>Registry Language</label>
              <select className="modern-field" value={registryLanguage} onChange={(e) => setRegistryLanguage(e.target.value)}>
                <option>English (UK)</option>
                <option>English (US)</option>
                <option>Hindi (हिन्दी)</option>
                <option>Gujarati (ગુજરાતી)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="card-heading">
            <h2>Clinical Baseline</h2>
            <p>Critical data for emergency responders.</p>
          </div>

          <div className="input-stack spacing-v">
            <label>Blood Group</label>
            <select className="modern-field blood-type" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
              <option>O Positive (O+)</option>
              <option>A Positive (A+)</option>
              <option>B Positive (B+)</option>
              <option>AB Positive (AB+)</option>
            </select>
          </div>

          <div className="input-stack spacing-v">
            <label>Allergic Reactions</label>
            <input
              type="text"
              className="modern-field"
              value={allergicReactions}
              onChange={(e) => setAllergicReactions(e.target.value)}
            />
          </div>

          <div className="input-stack">
            <label>Critical Medications</label>
            <textarea
              className="modern-field text-area-fixed"
              rows={3}
              value={criticalMedications}
              onChange={(e) => setCriticalMedications(e.target.value)}
            />
          </div>

          <button
            className={`btn-sync ${syncState === "done" ? "btn-sync-done" : ""}`}
            onClick={onSync}
            disabled={syncState === "syncing"}
            type="button"
          >
            {syncState === "syncing" ? "⏳ " : syncState === "done" ? "✓ " : "⟳ "}
            {syncLabel}
          </button>
        </div>
      </div>
    </div>
  );
}


