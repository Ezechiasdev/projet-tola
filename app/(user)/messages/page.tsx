'use client'

import { useState } from 'react'

const conversations = [
  {
    id: 'fatou',
    initials: 'FD',
    gradient: 'linear-gradient(135deg,#C9922A,#101E4A)',
    name: 'Fatou Diallo',
    time: '14:32',
    preview: "Félicitations pour ta candidature ! Tu es prêt...",
    online: true,
    unread: 2,
    badge: null,
  },
  {
    id: 'koffi',
    initials: 'JK',
    gradient: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)',
    name: 'Prof. Jean Koffi',
    time: '11:15',
    preview: "Votre exercice de la semaine est disponible...",
    online: true,
    unread: 1,
    badge: null,
  },
  {
    id: 'amara',
    initials: 'AK',
    gradient: 'linear-gradient(135deg,#C9922A,#E8A83A)',
    name: 'Amara Koné',
    time: 'Hier',
    preview: "Merci pour la connexion ! N'hésite pas à...",
    online: false,
    unread: 0,
    badge: null,
  },
  {
    id: 'group',
    initials: 'OA',
    gradient: 'linear-gradient(135deg,#1A2B6B,#C9922A)',
    name: 'Orateurs Afrique',
    time: 'Hier',
    preview: 'Marie-Belle: Super analyse de ce discours !',
    online: true,
    unread: 0,
    badge: 'Groupe',
  },
  {
    id: 'marie',
    initials: 'MB',
    gradient: 'linear-gradient(135deg,#0E7A50,#1A2B6B)',
    name: 'Marie-Belle Nkosi',
    time: 'Lun',
    preview: 'Tu as vu les résultats de la Phase 1 ?',
    online: false,
    unread: 0,
    badge: null,
  },
  {
    id: 'kwame',
    initials: 'KM',
    gradient: 'linear-gradient(135deg,#101E4A,#2D4A9C)',
    name: 'Kwame Mensah',
    time: 'Dim',
    preview: 'Moi aussi je participe au Grand Prix 🎤',
    online: false,
    unread: 0,
    badge: null,
  },
  {
    id: 'tola',
    initials: '📢',
    gradient: '#1A2B6B',
    name: 'TOLA — Officiel',
    time: 'Ven',
    preview: 'Rappel : deadline vidéo dans 5 jours',
    online: false,
    unread: 0,
    badge: 'Officiel',
  },
]

const CONV_TABS = ['Tous', 'Non lus', 'Groupes']

const mediaItems = ['📄', '🖼', '📹', '📄', '🖼']

const sharedFiles = [
  { icon: '📄', name: 'Conseils_Grand_Prix_2025.pdf', meta: 'PDF · 1.2 Mo · Aujourd\'hui' },
  { icon: '📊', name: 'Grille_evaluation_jury.xlsx',  meta: 'Excel · 340 Ko · Hier' },
]

export default function MessageriePage() {
  const [activeConv, setActiveConv] = useState('fatou')
  const [activeTab, setActiveTab] = useState('Tous')
  const [message, setMessage] = useState('')

  return (
    <>
      <style>{`
        @keyframes td-bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
        .td { animation: td-bounce 1.2s infinite; }
        .td:nth-child(2) { animation-delay: 0.2s; }
        .td:nth-child(3) { animation-delay: 0.4s; }
      `}</style>

      <div className="flex" style={{ height: 'calc(100vh - 57px - 48px)' }}>

        {/* ── Conversations list ── */}
        <div className="flex flex-col border-r border-[#E8ECF4]" style={{ width: 300, minWidth: 300 }}>
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E8ECF4]">
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] font-extrabold text-navy">Messages</span>
              <span className="text-[9px] font-extrabold text-white px-1.5 py-0.5 rounded-[10px]" style={{ background: '#C0392B' }}>3</span>
            </div>
            <button
              className="w-[28px] h-[28px] rounded-[7px] flex items-center justify-center text-white text-[15px]"
              style={{ background: '#1A2B6B' }}
            >
              ✏
            </button>
          </div>

          {/* Search */}
          <div className="px-3.5 py-2.5 border-b border-[#E8ECF4]">
            <input
              type="text"
              placeholder="🔍 Rechercher une conversation..."
              className="w-full px-3 py-1.5 rounded-[7px] border border-[#E8ECF4] text-[12px] text-navy outline-none"
              style={{ background: '#F4F6FB' }}
            />
          </div>

          {/* Tabs */}
          <div className="flex px-3.5 border-b border-[#E8ECF4]">
            {CONV_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 text-[11px] font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'text-navy border-gold font-bold'
                    : 'text-muted border-transparent'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveConv(c.id)}
                className="flex gap-2.5 px-3.5 py-3 cursor-pointer border-b border-[#F5F5F8] transition-colors"
                style={{
                  background: activeConv === c.id
                    ? 'rgba(26,43,107,0.05)'
                    : c.unread > 0 ? 'rgba(26,43,107,0.02)' : 'transparent',
                  borderLeft: activeConv === c.id ? '3px solid #1A2B6B' : '3px solid transparent',
                }}
              >
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div
                    className="w-[40px] h-[40px] rounded-full flex items-center justify-center text-[13px] font-bold text-white"
                    style={{ background: c.gradient }}
                  >
                    {c.initials}
                  </div>
                  <div
                    className="absolute bottom-0.5 right-0.5 w-[9px] h-[9px] rounded-full border-[1.5px] border-white"
                    style={{ background: c.online ? '#0E7A50' : '#C8D0E0' }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <span
                      className="text-[12px] text-navy truncate"
                      style={{ fontWeight: c.unread > 0 ? 800 : 600 }}
                    >
                      {c.name}
                    </span>
                    <span className="text-[10px] text-muted shrink-0 ml-1">{c.time}</span>
                  </div>
                  <p
                    className="text-[11px] truncate"
                    style={{
                      color: c.unread > 0 ? '#1A2B6B' : '#6B7A99',
                      fontWeight: c.unread > 0 ? 500 : 400,
                      maxWidth: 160,
                    }}
                  >
                    {c.preview}
                  </p>
                </div>

                {/* Badge / unread */}
                {c.unread > 0 && (
                  <span className="text-[9px] font-extrabold text-white px-1.5 py-0.5 rounded-[10px] shrink-0 self-center" style={{ background: '#1A2B6B' }}>
                    {c.unread}
                  </span>
                )}
                {c.badge === 'Groupe' && (
                  <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-[4px] shrink-0 self-center" style={{ background: 'rgba(26,43,107,0.08)', color: '#1A2B6B' }}>
                    Groupe
                  </span>
                )}
                {c.badge === 'Officiel' && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] shrink-0 self-center" style={{ background: 'rgba(201,146,42,0.1)', color: '#C9922A' }}>
                    Officiel
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Chat area ── */}
        <div className="flex flex-col flex-1 min-w-0 border-r border-[#E8ECF4]">
          {/* Chat header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[#E8ECF4] bg-white">
            <div
              className="relative w-[38px] h-[38px] rounded-full flex items-center justify-center text-[13px] font-bold text-white shrink-0"
              style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}
            >
              FD
              <div className="absolute bottom-0.5 right-0.5 w-[9px] h-[9px] rounded-full bg-[#0E7A50] border-[1.5px] border-white" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-navy">Fatou Diallo</p>
              <p className="text-[11px] font-medium" style={{ color: '#0E7A50' }}>🟢 En ligne maintenant</p>
            </div>
            <div className="ml-auto flex gap-1.5">
              {['📞', '📹', '👤', '⋯'].map((icon) => (
                <button
                  key={icon}
                  className="w-[32px] h-[32px] rounded-[7px] flex items-center justify-center text-[14px] text-muted border border-[#E8ECF4]"
                  style={{ background: '#F4F6FB' }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-4 p-5" style={{ background: '#FAFBFD' }}>
            {/* Date */}
            <div className="mx-auto text-[10px] font-semibold text-muted tracking-[1px] uppercase px-3 py-1 bg-white border border-[#E8ECF4] rounded-[20px]">
              Aujourd&apos;hui · 14 mai 2025
            </div>

            {/* FD: bonjour */}
            <div className="flex gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}>FD</div>
              <div className="max-w-[65%]">
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-navy bg-white border border-[#E8ECF4] rounded-[12px_12px_12px_2px]">
                  Bonjour Jean ! J&apos;ai vu que tu as soumis ta candidature pour le Grand Prix. Félicitations, c&apos;est courageux ! 🎉
                </div>
                <div className="flex items-center gap-1.5 mt-1"><span className="text-[10px] text-muted">13:45</span></div>
              </div>
            </div>

            {/* JD: merci */}
            <div className="flex flex-row-reverse gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}>JD</div>
              <div className="max-w-[65%]">
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-white rounded-[12px_12px_2px_12px]" style={{ background: '#1A2B6B' }}>
                  Merci beaucoup Fatou ! C&apos;était maintenant ou jamais. J&apos;espère être à la hauteur 😅
                </div>
                <div className="flex items-center justify-end gap-1.5 mt-1">
                  <span className="text-[10px] text-muted">13:47</span>
                  <span className="text-[10px] text-navy">✓✓ Lu</span>
                </div>
              </div>
            </div>

            {/* FD: tu as le niveau */}
            <div className="flex gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}>FD</div>
              <div className="max-w-[65%]">
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-navy bg-white border border-[#E8ECF4] rounded-[12px_12px_12px_2px]">
                  Tu as largement le niveau ! J&apos;ai regardé ta progression sur la plateforme — tu es à 78% au quiz de rhétorique, c&apos;est vraiment solide.
                </div>
                <div className="flex items-center gap-1.5 mt-1"><span className="text-[10px] text-muted">13:49</span></div>
              </div>
            </div>

            {/* FD: fichier PDF */}
            <div className="flex gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}>FD</div>
              <div className="max-w-[65%]">
                <div className="flex gap-2.5 items-center px-3 py-2.5 bg-white border border-[#E8ECF4] rounded-[10px]" style={{ maxWidth: 220 }}>
                  <div className="w-[32px] h-[32px] rounded-[7px] flex items-center justify-center text-[16px] shrink-0" style={{ background: 'rgba(26,43,107,0.08)' }}>📄</div>
                  <div>
                    <p className="text-[11px] font-semibold text-navy">Conseils_Grand_Prix_2025.pdf</p>
                    <p className="text-[10px] text-muted">PDF · 1.2 Mo</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-1"><span className="text-[10px] text-muted">13:50</span></div>
              </div>
            </div>

            {/* JD: wow merci */}
            <div className="flex flex-row-reverse gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}>JD</div>
              <div className="max-w-[65%]">
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-white rounded-[12px_12px_2px_12px]" style={{ background: '#1A2B6B' }}>
                  Wow merci pour le doc ! Je vais l&apos;étudier attentivement ce soir. Tu aurais aussi des conseils pour la vidéo de Phase 1 ?
                </div>
                <div className="flex items-center justify-end gap-1.5 mt-1">
                  <span className="text-[10px] text-muted">13:52</span>
                  <span className="text-[10px] text-navy">✓✓ Lu</span>
                </div>
              </div>
            </div>

            {/* FD: 3 points */}
            <div className="flex gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}>FD</div>
              <div className="max-w-[65%]">
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-navy bg-white border border-[#E8ECF4] rounded-[12px_12px_12px_2px]">
                  Bien sûr ! Les 3 points clés pour la vidéo :
                </div>
                <div className="flex items-center gap-1.5 mt-1"><span className="text-[10px] text-muted">14:10</span></div>
              </div>
            </div>

            {/* FD: liste */}
            <div className="flex gap-2 items-end">
              <div className="w-[28px] shrink-0" />
              <div style={{ maxWidth: '75%' }}>
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-navy bg-white border border-[#E8ECF4] rounded-[12px_12px_12px_2px]">
                  1️⃣ <strong>Accroche en 10 secondes</strong> — commence fort, pas d&apos;introduction banale
                  <br /><br />
                  2️⃣ <strong>Structure claire</strong> — thèse, développement, conclusion en 3 min max
                  <br /><br />
                  3️⃣ <strong>Regard caméra</strong> — pas de notes visible, parle directement au jury
                </div>
                <div className="flex items-center gap-1.5 mt-1"><span className="text-[10px] text-muted">14:11</span></div>
              </div>
            </div>

            {/* JD: merci infiniment (gold bubble) */}
            <div className="flex flex-row-reverse gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}>JD</div>
              <div className="max-w-[65%]">
                <div className="px-3.5 py-2.5 text-[12px] leading-[1.6] text-white rounded-[12px_12px_2px_12px]" style={{ background: '#C9922A' }}>
                  C&apos;est exactement ce qu&apos;il me fallait ! Merci infiniment Fatou, tu es vraiment la meilleure mentore 🙏🏾🔥
                </div>
                <div className="flex items-center justify-end gap-1.5 mt-1">
                  <span className="text-[10px] text-muted">14:30</span>
                  <span className="text-[10px] text-muted">✓ Envoyé</span>
                </div>
              </div>
            </div>

            {/* Typing indicator */}
            <div className="flex gap-2 items-end">
              <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}>FD</div>
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5 px-3 py-2 bg-white border border-[#E8ECF4] rounded-[12px_12px_12px_2px]">
                  <div className="td w-[6px] h-[6px] rounded-full" style={{ background: '#C8D0E0' }} />
                  <div className="td w-[6px] h-[6px] rounded-full" style={{ background: '#C8D0E0' }} />
                  <div className="td w-[6px] h-[6px] rounded-full" style={{ background: '#C8D0E0' }} />
                </div>
                <span className="text-[11px] text-muted italic">Fatou écrit...</span>
              </div>
            </div>
          </div>

          {/* Input area */}
          <div className="px-5 py-3.5 border-t border-[#E8ECF4] bg-white">
            <div className="flex gap-1.5 mb-2">
              {['😊', '📎', '🖼', '🎤'].map((icon) => (
                <button
                  key={icon}
                  className="w-[28px] h-[28px] rounded-[6px] flex items-center justify-center text-[13px] text-muted border border-[#E8ECF4]"
                  style={{ background: '#F4F6FB' }}
                >
                  {icon}
                </button>
              ))}
            </div>
            <div className="flex gap-2 items-end">
              <textarea
                rows={1}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Écrire un message..."
                className="flex-1 px-3.5 py-2.5 rounded-[10px] border border-[#E8ECF4] text-[12px] text-navy outline-none resize-none leading-[1.5]"
                style={{ background: '#F4F6FB', minHeight: 38 }}
                onFocus={(e) => { e.target.style.borderColor = '#1A2B6B'; e.target.style.background = '#fff' }}
                onBlur={(e) => { e.target.style.borderColor = '#E8ECF4'; e.target.style.background = '#F4F6FB' }}
              />
              <button
                className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-[16px] text-white shrink-0"
                style={{ background: '#1A2B6B' }}
              >
                ➤
              </button>
            </div>
          </div>
        </div>

        {/* ── Profile panel ── */}
        <div className="flex flex-col overflow-y-auto" style={{ width: 260, minWidth: 260 }}>
          {/* Header */}
          <div className="text-center px-4 py-4 border-b border-[#E8ECF4]">
            <div
              className="relative w-[56px] h-[56px] rounded-full flex items-center justify-center text-[18px] font-extrabold text-white mx-auto mb-2.5"
              style={{ background: 'linear-gradient(135deg,#C9922A,#101E4A)' }}
            >
              FD
              <div className="absolute bottom-0.5 right-0.5 w-[11px] h-[11px] rounded-full bg-[#0E7A50] border-2 border-white" />
            </div>
            <p className="text-[13px] font-bold text-navy mb-0.5">Fatou Diallo</p>
            <p className="text-[10px] text-muted mb-2">Mentore TOLA · Journaliste</p>
            <div className="flex gap-1.5 justify-center flex-wrap mb-2.5">
              <span className="text-[9px] font-semibold px-2 py-0.5 rounded-[20px]" style={{ background: 'rgba(14,122,80,0.1)', color: '#0E7A50' }}>✓ Certifiée</span>
              <span className="text-[9px] font-semibold px-2 py-0.5 rounded-[20px]" style={{ background: 'rgba(201,146,42,0.1)', color: '#C9922A' }}>Mentor</span>
            </div>
            <button
              className="w-full py-2 rounded-[7px] text-[11px] font-bold text-white"
              style={{ background: '#1A2B6B' }}
            >
              👤 Voir le profil
            </button>
          </div>

          {/* Infos */}
          <div className="px-4 py-3.5 border-b border-[#E8ECF4]">
            <p className="text-[10px] font-bold text-muted uppercase tracking-[1.5px] mb-2.5">Infos</p>
            {[
              { icon: '📍', val: 'Conakry, Guinée' },
              { icon: '🎓', val: 'Alumni TOLA 2023' },
              { icon: '💼', val: 'Journaliste & Coach' },
              { icon: '🟢', val: 'En ligne', green: true },
            ].map((item) => (
              <div key={item.val} className="flex items-center gap-2 mb-1.5 last:mb-0">
                <span className="text-[13px] w-4 text-center">{item.icon}</span>
                <span className="text-[11px]" style={{ color: item.green ? '#0E7A50' : '#1A2B6B' }}>{item.val}</span>
              </div>
            ))}
          </div>

          {/* Media */}
          <div className="px-4 py-3.5 border-b border-[#E8ECF4]">
            <p className="text-[10px] font-bold text-muted uppercase tracking-[1.5px] mb-2.5">Médias partagés</p>
            <div className="grid grid-cols-3 gap-1">
              {mediaItems.map((icon, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-[5px] flex items-center justify-center text-[16px] cursor-pointer border border-[#E8ECF4]"
                  style={{ background: '#F4F6FB' }}
                >
                  {icon}
                </div>
              ))}
              <div
                className="aspect-square rounded-[5px] flex items-center justify-center text-[11px] font-bold text-navy cursor-pointer border border-[#E8ECF4]"
                style={{ background: 'rgba(26,43,107,0.05)' }}
              >
                +3
              </div>
            </div>
          </div>

          {/* Files */}
          <div className="px-4 py-3.5 border-b border-[#E8ECF4]">
            <p className="text-[10px] font-bold text-muted uppercase tracking-[1.5px] mb-2.5">Fichiers partagés</p>
            {sharedFiles.map((f) => (
              <div key={f.name} className="flex gap-2 items-center py-1.5 border-b border-[#F5F5F8] last:border-0">
                <span className="text-[16px]">{f.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-medium text-navy truncate">{f.name}</p>
                  <p className="text-[9px] text-muted">{f.meta}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="px-4 py-3.5 flex flex-col gap-1.5">
            <button
              className="w-full py-2 rounded-[7px] text-[11px] font-semibold border"
              style={{ background: 'rgba(192,57,43,0.05)', borderColor: 'rgba(192,57,43,0.15)', color: '#C0392B' }}
            >
              🚫 Bloquer
            </button>
            <button
              className="w-full py-2 rounded-[7px] text-[11px] text-muted border border-[#E8ECF4]"
              style={{ background: '#F4F6FB' }}
            >
              🗑 Supprimer la conversation
            </button>
          </div>
        </div>

      </div>
    </>
  )
}
