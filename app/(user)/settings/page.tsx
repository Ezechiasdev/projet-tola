'use client'

import { useState } from 'react'

const sideNav = [
  {
    label: 'Compte',
    items: [
      { id: 'profile',       icon: '👤', label: 'Profil & Identité' },
      { id: 'security',      icon: '🔐', label: 'Sécurité & Connexion' },
      { id: 'email',         icon: '📧', label: 'Email & Communications' },
      { id: 'notifications', icon: '🔔', label: 'Notifications', badge: 3 },
    ],
  },
  {
    label: 'Plateforme',
    items: [
      { id: 'language',   icon: '🌐', label: 'Langue & Région' },
      { id: 'appearance', icon: '🎨', label: 'Apparence' },
      { id: 'apps',       icon: '🔗', label: 'Applications liées' },
      { id: 'privacy',    icon: '🔒', label: 'Confidentialité' },
    ],
  },
  {
    label: 'Facturation',
    items: [
      { id: 'plan',     icon: '💳', label: 'Abonnement & Plan' },
      { id: 'invoices', icon: '📄', label: 'Factures' },
      { id: 'payments', icon: '💰', label: 'Paiements' },
    ],
  },
  {
    label: 'Danger',
    items: [
      { id: 'delete', icon: '🚫', label: 'Supprimer le compte', danger: true },
    ],
  },
]

// Initial toggle states: [profilePublic, msgEmail, msgPush, coursEmail, coursPush, contestEmail, contestPush, newsletterEmail, newsletterPush, darkMode, autoRenew]
const INIT_TOGGLES = [true, true, true, true, false, true, true, false, false, false, true]
// gold toggles are indices 5,6 (contest email+push)
const GOLD_INDICES = new Set([5, 6])

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile')
  const [toggles, setToggles] = useState(INIT_TOGGLES)
  const [firstName, setFirstName] = useState('Jean')
  const [lastName, setLastName]   = useState('Dupont')
  const [username, setUsername]   = useState('jean-dupont')
  const [hasChanges, setHasChanges] = useState(false)

  const tog = (i: number) => {
    setToggles((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
    setHasChanges(true)
  }

  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 57px - 48px)', background: '#F4F6FB' }}>
      <div className="flex flex-1">

        {/* ── Internal side nav ── */}
        <div className="bg-white border-r border-[#E8ECF4] py-5 shrink-0" style={{ width: 240 }}>
          {/* User */}
          <div className="flex items-center gap-2.5 px-5 pb-4 mb-3 border-b border-[#E8ECF4]">
            <div
              className="w-[40px] h-[40px] rounded-full flex items-center justify-center text-[14px] font-extrabold text-white shrink-0"
              style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}
            >
              JD
            </div>
            <div>
              <p className="text-[13px] font-bold text-navy">Jean Dupont</p>
              <p className="text-[10px] font-semibold" style={{ color: '#C9922A' }}>🚀 TOLA Pro</p>
            </div>
          </div>

          {sideNav.map((group) => (
            <div key={group.label} className="mb-1.5">
              <p className="text-[9px] font-bold text-muted uppercase tracking-[2px] px-5 mb-1.5">{group.label}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className="w-full flex items-center gap-2.5 px-5 py-2.5 text-[12px] text-left transition-colors border-l-[3px]"
                  style={{
                    color: activeSection === item.id ? '#1A2B6B' : item.danger ? '#C0392B' : '#6B7A99',
                    fontWeight: activeSection === item.id ? 600 : 400,
                    background: activeSection === item.id ? 'rgba(26,43,107,0.05)' : 'transparent',
                    borderLeftColor: activeSection === item.id ? '#C9922A' : 'transparent',
                  }}
                >
                  <span className="text-[15px] w-[18px] text-center">{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-bold text-white px-1.5 py-0.5 rounded-[10px]" style={{ background: '#C0392B' }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* ── Content ── */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="mb-5">
            <h1 className="text-[18px] font-extrabold text-navy mb-1">Paramètres du compte</h1>
            <p className="text-[12px] text-muted">Gérez vos informations personnelles, préférences et sécurité</p>
          </div>

          {/* Profil & Identité */}
          <Section icon="👤" iconBg="rgba(26,43,107,0.08)" title="Profil & Identité" sub="Vos informations publiques et personnelles">
            {/* Avatar editor */}
            <div className="flex items-center gap-4 px-5 py-4 border-b border-[#F0F4F8]">
              <div
                className="relative w-[64px] h-[64px] rounded-full flex items-center justify-center text-[22px] font-extrabold text-white cursor-pointer group shrink-0"
                style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}
              >
                JD
                <div className="absolute inset-0 rounded-full flex items-center justify-center text-[16px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(0,0,0,0.4)' }}>
                  📷
                </div>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-navy mb-1">Photo de profil</p>
                <p className="text-[11px] text-muted mb-2">JPG, PNG ou GIF — Max 5 Mo. Recommandé : 400×400px.</p>
                <div className="flex gap-1.5">
                  <button className="text-[11px] font-semibold text-navy px-3 py-1.5 rounded-[6px] border border-[#E8ECF4]" style={{ background: '#F4F6FB' }}>📷 Changer</button>
                  <button className="text-[10px] font-semibold px-2.5 py-1.5 rounded-[6px] border" style={{ background: '#FDE8E8', borderColor: 'rgba(192,57,43,0.2)', color: '#C0392B' }}>Supprimer</button>
                </div>
              </div>
            </div>

            <SettingRow label="Prénom" desc="Votre prénom tel qu'il apparaît sur votre profil public">
              <input
                className="text-[12px] text-navy px-3 py-2 rounded-[7px] border border-[#E2E8F0] outline-none"
                style={{ background: '#FAFBFD', width: 200 }}
                value={firstName}
                onChange={(e) => { setFirstName(e.target.value); setHasChanges(true) }}
              />
              <BtnSave />
            </SettingRow>

            <SettingRow label="Nom de famille" desc="Votre nom de famille">
              <input
                className="text-[12px] text-navy px-3 py-2 rounded-[7px] border border-[#E2E8F0] outline-none"
                style={{ background: '#FAFBFD', width: 200 }}
                value={lastName}
                onChange={(e) => { setLastName(e.target.value); setHasChanges(true) }}
              />
              <BtnSave />
            </SettingRow>

            <SettingRow label="Nom d'utilisateur" desc={<>tola.io/profile/<strong>{username}</strong> — visible publiquement</>}>
              <input
                className="text-[12px] text-navy px-3 py-2 rounded-[7px] border border-[#E2E8F0] outline-none"
                style={{ background: '#FAFBFD', width: 200 }}
                value={username}
                onChange={(e) => { setUsername(e.target.value); setHasChanges(true) }}
              />
              <BtnSave />
            </SettingRow>

            <SettingRow label="Biographie" desc="Courte description visible sur votre profil public (max 300 caractères)">
              <BtnChange>✏️ Modifier</BtnChange>
            </SettingRow>

            <SettingRow label="Pays">
              <select className="text-[12px] text-muted px-3 py-2 rounded-[7px] border border-[#E2E8F0] outline-none cursor-pointer" style={{ background: '#FAFBFD' }}>
                <option>🇧🇯 Bénin</option>
                <option>🇨🇮 Côte d&apos;Ivoire</option>
                <option>🇸🇳 Sénégal</option>
                <option>🇫🇷 France</option>
              </select>
            </SettingRow>

            <SettingRow label="Profil public" desc="Permettre aux non-membres de voir votre profil TOLA">
              <Toggle active={toggles[0]} gold={false} onClick={() => tog(0)} />
            </SettingRow>
          </Section>

          {/* Sécurité */}
          <Section icon="🔐" iconBg="rgba(14,122,80,0.08)" title="Sécurité & Connexion" sub="Mot de passe, 2FA et sessions actives">
            <SettingRow label="Adresse email" desc="jean.dupont@email.com">
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-[20px]" style={{ background: '#DCF5E9', color: '#0E7A50' }}>✓ Vérifiée</span>
              <BtnChange>Modifier</BtnChange>
            </SettingRow>
            <SettingRow label="Mot de passe" desc="Dernière modification il y a 3 mois">
              <BtnChange>🔑 Changer</BtnChange>
            </SettingRow>
            <SettingRow label="Authentification à deux facteurs (2FA)" desc="Protégez votre compte avec une vérification en deux étapes via SMS ou application">
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-[20px]" style={{ background: '#FDE8E8', color: '#C0392B' }}>Non activée</span>
              <button className="text-[11px] font-semibold text-white px-3 py-1.5 rounded-[6px]" style={{ background: '#C9922A' }}>Activer</button>
            </SettingRow>
            <SettingRow label="Connexions sociales" desc="Google et LinkedIn connectés">
              <BtnChange>Gérer</BtnChange>
            </SettingRow>
            <SettingRow label="Sessions actives" desc="2 appareils connectés — Chrome / Windows · Safari / iPhone">
              <BtnDanger>Déconnecter tout</BtnDanger>
            </SettingRow>
          </Section>

          {/* Notifications */}
          <Section icon="🔔" iconBg="rgba(201,146,42,0.1)" title="Notifications" sub="Choisissez ce que vous souhaitez recevoir et par quel canal">
            {[
              { label: 'Nouveaux messages',   desc: 'Recevoir une notification pour chaque nouveau message reçu', ei: 1, pi: 2, gold: false },
              { label: 'Mises à jour de cours', desc: 'Nouvelles leçons, quiz et contenu ajoutés à vos cours',    ei: 3, pi: 4, gold: false },
              { label: 'Rappels de concours',  desc: 'Délais d\'inscription, dates de phases et résultats',        ei: 5, pi: 6, gold: true  },
              { label: 'Newsletter TOLA',      desc: 'Actualités, événements et conseils hebdomadaires',           ei: 7, pi: 8, gold: false },
            ].map((n) => (
              <SettingRow key={n.label} label={n.label} desc={n.desc}>
                <span className="text-[10px] text-muted">Email</span>
                <Toggle active={toggles[n.ei]} gold={n.gold && toggles[n.ei]} onClick={() => tog(n.ei)} />
                <span className="text-[10px] text-muted">Push</span>
                <Toggle active={toggles[n.pi]} gold={n.gold && toggles[n.pi]} onClick={() => tog(n.pi)} />
              </SettingRow>
            ))}
          </Section>

          {/* Langue & Apparence */}
          <Section icon="🌐" iconBg="rgba(108,59,213,0.08)" title="Langue & Apparence" sub="Personnalisez votre expérience visuelle et linguistique">
            <SettingRow label="Langue de l'interface" desc="La langue utilisée pour toute la plateforme TOLA">
              <select className="text-[12px] text-muted px-3 py-2 rounded-[7px] border border-[#E2E8F0] outline-none cursor-pointer" style={{ background: '#FAFBFD' }}>
                <option>🇫🇷 Français</option>
                <option>🇬🇧 English</option>
                <option>🇵🇹 Português</option>
              </select>
            </SettingRow>
            <SettingRow label="Fuseau horaire">
              <select className="text-[12px] text-muted px-3 py-2 rounded-[7px] border border-[#E2E8F0] outline-none cursor-pointer" style={{ background: '#FAFBFD' }}>
                <option>Africa/Porto-Novo (GMT+1)</option>
                <option>Europe/Paris (GMT+2)</option>
                <option>America/Montreal (GMT-4)</option>
              </select>
            </SettingRow>
            <SettingRow label="Mode sombre" desc="Basculer vers un thème sombre pour réduire la fatigue oculaire">
              <Toggle active={toggles[9]} gold={false} onClick={() => tog(9)} />
            </SettingRow>
          </Section>

          {/* Abonnement */}
          <Section icon="💳" iconBg="rgba(201,146,42,0.1)" title="Abonnement & Plan" sub="Gérez votre plan TOLA et vos informations de facturation">
            <div className="px-5 pt-4 pb-3">
              <div className="flex items-center gap-3 px-3 py-3 rounded-[8px]" style={{ background: '#1A2B6B' }}>
                <span className="text-[20px]">🚀</span>
                <div className="flex-1">
                  <p className="text-[12px] font-bold text-white">Plan TOLA Pro — Actif</p>
                  <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Renouvellement le 15 juin 2025 · 25&nbsp;000 FCFA/mois · Visa ••••4242</p>
                </div>
                <button className="text-[11px] font-bold text-white px-3 py-1.5 rounded-[6px] shrink-0" style={{ background: '#C9922A' }}>
                  Passer à Master →
                </button>
              </div>
            </div>
            <SettingRow label="Renouvellement automatique" desc="Renouveler automatiquement votre abonnement chaque mois">
              <Toggle active={toggles[10]} gold={false} onClick={() => tog(10)} />
            </SettingRow>
            <SettingRow label="Moyen de paiement" desc="Visa ••••4242 — Principal">
              <BtnChange>Modifier</BtnChange>
              <BtnChange>+ Ajouter</BtnChange>
            </SettingRow>
            <SettingRow label="Annuler l'abonnement" desc="Votre accès reste actif jusqu'à la fin de la période payée">
              <BtnDanger>Annuler l&apos;abonnement</BtnDanger>
            </SettingRow>
          </Section>

          {/* Danger zone */}
          <div className="rounded-[12px] overflow-hidden border-[1.5px] mb-4" style={{ background: '#fff', borderColor: 'rgba(192,57,43,0.2)' }}>
            <div className="flex items-center gap-2 px-5 py-3.5 border-b" style={{ background: '#FDE8E8', borderColor: 'rgba(192,57,43,0.1)' }}>
              <span className="text-[16px]">⚠️</span>
              <span className="text-[13px] font-bold" style={{ color: '#C0392B' }}>Zone de danger — Actions irréversibles</span>
            </div>
            <SettingRow
              label={<span style={{ color: '#C0392B' }}>Désactiver temporairement mon compte</span>}
              desc="Votre profil sera masqué mais vos données seront conservées"
            >
              <BtnDanger>Désactiver</BtnDanger>
            </SettingRow>
            <SettingRow
              label={<span style={{ color: '#C0392B' }}>Supprimer définitivement mon compte</span>}
              desc="Toutes vos données, certificats et historiques seront effacés. Cette action est irréversible."
            >
              <BtnDanger>Supprimer mon compte</BtnDanger>
            </SettingRow>
          </div>
        </div>
      </div>

      {/* ── Save bar ── */}
      {hasChanges && (
        <div className="bg-white border-t border-[#E8ECF4] px-6 py-3.5 flex items-center justify-between shrink-0">
          <p className="text-[12px] text-muted">
            Modifications non sauvegardées — <span className="font-semibold" style={{ color: '#C9922A' }}>3 champs modifiés</span>
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setHasChanges(false)}
              className="text-[12px] font-medium text-muted px-5 py-2.5 rounded-[7px] border border-[#E8ECF4] bg-white"
            >
              Annuler
            </button>
            <button
              onClick={() => setHasChanges(false)}
              className="text-[12px] font-bold text-white px-6 py-2.5 rounded-[7px]"
              style={{ background: '#C9922A' }}
            >
              💾 Sauvegarder les modifications
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Sub-components ── */

function Section({ icon, iconBg, title, sub, children }: {
  icon: string; iconBg: string; title: string; sub: string; children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-[12px] border border-[#E8ECF4] overflow-hidden mb-4">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[#E8ECF4]">
        <div className="w-[32px] h-[32px] rounded-[8px] flex items-center justify-center text-[15px] shrink-0" style={{ background: iconBg }}>
          {icon}
        </div>
        <div>
          <p className="text-[13px] font-bold text-navy">{title}</p>
          <p className="text-[11px] text-muted mt-0.5">{sub}</p>
        </div>
      </div>
      <div>{children}</div>
    </div>
  )
}

function SettingRow({ label, desc, children }: {
  label: React.ReactNode; desc?: React.ReactNode; children?: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3.5 px-5 py-3.5 border-b border-[#F0F4F8] last:border-0">
      <div className="flex-1">
        <p className="text-[13px] font-medium text-navy mb-0.5">{label}</p>
        {desc && <p className="text-[11px] text-muted leading-[1.5]">{desc}</p>}
      </div>
      <div className="flex items-center gap-2 shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ active, gold, onClick }: { active: boolean; gold: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative shrink-0 transition-colors"
      style={{
        width: 44, height: 24, borderRadius: 12,
        background: active ? (gold ? '#C9922A' : '#1A2B6B') : '#E8ECF4',
      }}
    >
      <div
        className="absolute top-[3px] w-[18px] h-[18px] rounded-full bg-white transition-transform"
        style={{
          transform: active ? 'translateX(23px)' : 'translateX(3px)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
        }}
      />
    </button>
  )
}

function BtnChange({ children }: { children: React.ReactNode }) {
  return (
    <button className="text-[11px] font-semibold text-navy px-3 py-1.5 rounded-[6px] border border-[#E8ECF4]" style={{ background: '#F4F6FB' }}>
      {children}
    </button>
  )
}

function BtnSave() {
  return (
    <button className="text-[11px] font-bold text-white px-4 py-1.5 rounded-[6px]" style={{ background: '#1A2B6B' }}>
      Sauver
    </button>
  )
}

function BtnDanger({ children }: { children: React.ReactNode }) {
  return (
    <button className="text-[11px] font-semibold px-3 py-1.5 rounded-[6px] border" style={{ background: '#FDE8E8', borderColor: 'rgba(192,57,43,0.2)', color: '#C0392B' }}>
      {children}
    </button>
  )
}
