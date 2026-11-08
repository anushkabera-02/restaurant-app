// Flat vegetable illustrations drawn as inline SVG so they look the same on every device.
const art = {
  tomato: (
    <>
      <circle cx="60" cy="70" r="40" fill="#E8432E" />
      <ellipse cx="44" cy="56" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 44 56)" />
      <path d="M60 36 L45 44 L56 45 L49 56 L60 48 L71 56 L64 45 L75 44 Z" fill="#2F7D3B" />
      <rect x="57.5" y="26" width="5" height="14" rx="2.5" fill="#2F7D3B" />
    </>
  ),
  carrot: (
    <g transform="rotate(28 60 62)">
      <path d="M46 38 Q60 30 74 38 L65 106 Q60 114 55 106 Z" fill="#F28C28" />
      <path d="M51 54h9M62 68h9M53 82h8" stroke="#C96A12" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M60 38 Q48 14 38 12 Q44 28 55 38Z" fill="#3E9B4F" />
      <path d="M60 38 Q57 12 60 4 Q68 18 65 38Z" fill="#2F7D3B" />
      <path d="M60 38 Q72 14 82 12 Q76 28 65 38Z" fill="#3E9B4F" />
    </g>
  ),
  broccoli: (
    <>
      <path d="M44 80 L52 68 M76 80 L68 68" stroke="#8CC152" strokeWidth="9" strokeLinecap="round" />
      <rect x="51" y="66" width="18" height="40" rx="7" fill="#8CC152" />
      <g fill="#2E8B3D">
        <circle cx="36" cy="58" r="17" /><circle cx="84" cy="58" r="17" />
        <circle cx="60" cy="40" r="22" /><circle cx="48" cy="64" r="17" /><circle cx="72" cy="64" r="17" />
      </g>
      <g fill="#52B35C">
        <circle cx="52" cy="34" r="6" /><circle cx="32" cy="52" r="5" /><circle cx="80" cy="52" r="5" /><circle cx="64" cy="58" r="5" />
      </g>
    </>
  ),
  eggplant: (
    <>
      <path d="M72 30 C104 40 100 92 66 106 C40 116 22 94 36 70 C46 54 58 44 72 30Z" fill="#6A3FA0" />
      <path d="M48 86 Q52 96 61 100" stroke="#fff" opacity=".3" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M62 28 Q78 20 86 36 Q72 44 60 40Z" fill="#2F7D3B" />
      <path d="M74 26 Q78 12 90 8" stroke="#2F7D3B" strokeWidth="6" strokeLinecap="round" fill="none" />
    </>
  ),
  watermelon: (
    <g transform="translate(-12 -30) scale(1.2)">
      <path d="M10 56 A50 50 0 0 0 110 56 Z" fill="#2F8F4A" />
      <path d="M17 56 A43 43 0 0 0 103 56 Z" fill="#F4F1E1" />
      <path d="M22 56 A38 38 0 0 0 98 56 Z" fill="#E5476F" />
      <g fill="#21172E">
        <ellipse cx="42" cy="68" rx="3" ry="5" transform="rotate(-20 42 68)" />
        <ellipse cx="60" cy="78" rx="3" ry="5" />
        <ellipse cx="78" cy="68" rx="3" ry="5" transform="rotate(20 78 68)" />
        <ellipse cx="52" cy="62" rx="2.6" ry="4.4" transform="rotate(-10 52 62)" />
        <ellipse cx="70" cy="62" rx="2.6" ry="4.4" transform="rotate(10 70 62)" />
      </g>
    </g>
  ),
  bowl: (
    <>
      <path d="M12 58 H108 C108 90 88 106 60 106 C32 106 12 90 12 58Z" fill="#B5532A" />
      <ellipse cx="60" cy="58" rx="48" ry="12" fill="#E8862E" />
      <g fill="#FFE9B0">
        <rect x="36" y="50" width="14" height="11" rx="3" transform="rotate(-8 43 55)" />
        <rect x="62" y="53" width="14" height="11" rx="3" transform="rotate(10 69 58)" />
        <rect x="80" y="48" width="12" height="10" rx="3" transform="rotate(-12 86 53)" />
      </g>
      <g fill="#3E9B4F"><circle cx="54" cy="58" r="3" /><circle cx="78" cy="62" r="2.6" /><circle cx="30" cy="58" r="2.6" /></g>
      <path d="M44 40 q-7 -9 0 -18 M60 38 q-7 -9 0 -18 M76 40 q-7 -9 0 -18" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
    </>
  ),
  glass: (
    <>
      <path d="M68 8 L58 62" stroke="#E5476F" strokeWidth="7" strokeLinecap="round" />
      <path d="M32 24 H88 L82 106 Q81 110 77 110 H43 Q39 110 38 106 Z" fill="#fff" opacity=".7" />
      <path d="M35 44 H85 L81 104 H39 Z" fill="#FFB22E" />
      <ellipse cx="60" cy="44" rx="25" ry="5" fill="#FFD36B" />
      <path d="M44 56 V94" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".4" />
    </>
  ),
  plate: (
    <>
      <path d="M16 28V58M11 28V42M21 28V42M16 58V98" stroke="#8A8F98" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M104 28Q113 44 104 64V98" stroke="#8A8F98" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="60" cy="62" r="34" fill="#fff" />
      <circle cx="60" cy="62" r="24" fill="#F1F3EC" stroke="#D6DCCF" strokeWidth="3" />
      <path d="M48 66 Q60 42 72 66 Q60 60 48 66Z" fill="#3E9B4F" />
    </>
  ),
  pizza: (
    <>
      <path d="M60 110 L14 30 Q60 6 106 30Z" fill="#F6B93B" />
      <path d="M12 32 Q60 4 108 32" stroke="#C97A2B" strokeWidth="11" strokeLinecap="round" fill="none" />
      <g fill="#D63B2F"><circle cx="44" cy="46" r="7" /><circle cx="72" cy="46" r="7" /><circle cx="58" cy="72" r="7" /></g>
      <g fill="#3E9B4F"><circle cx="58" cy="50" r="3" /><circle cx="50" cy="66" r="2.6" /><circle cx="68" cy="64" r="2.6" /></g>
    </>
  ),
  burger: (
    <>
      <path d="M14 54Q14 16 60 16Q106 16 106 54Z" fill="#E59A3C" />
      <g fill="#FFF3D6"><ellipse cx="42" cy="34" rx="4" ry="2.4" /><ellipse cx="62" cy="28" rx="4" ry="2.4" /><ellipse cx="80" cy="36" rx="4" ry="2.4" /></g>
      <path d="M10 58q8-8 16 0t16 0t16 0t16 0t16 0t16 0V68H10Z" fill="#6BBF4A" />
      <rect x="12" y="68" width="96" height="16" rx="8" fill="#6B3A22" />
      <path d="M14 86H106Q106 106 86 106H34Q14 106 14 86Z" fill="#E59A3C" />
    </>
  ),
  bread: (
    <>
      <ellipse cx="60" cy="64" rx="50" ry="38" fill="#F2D29B" />
      <ellipse cx="60" cy="64" rx="40" ry="29" fill="none" stroke="#E2B66E" strokeWidth="3" />
      <g fill="#C98A3E"><circle cx="40" cy="54" r="5" /><circle cx="70" cy="48" r="4" /><circle cx="82" cy="70" r="5" /><circle cx="52" cy="78" r="4" /><circle cx="64" cy="66" r="3" /></g>
    </>
  ),
  cake: (
    <>
      <rect x="18" y="52" width="84" height="48" rx="7" fill="#6B3A22" />
      <rect x="18" y="70" width="84" height="8" fill="#F4E6C8" />
      <path d="M18 56q10-14 21 0t21 0t21 0t21 0V60H18Z" fill="#3E2314" />
      <circle cx="60" cy="40" r="9" fill="#D63B2F" />
      <path d="M60 31Q64 20 72 18" stroke="#2F7D3B" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  cup: (
    <>
      <path d="M44 24q-6 8 0 16M60 20q-6 8 0 16M76 24q-6 8 0 16" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
      <path d="M22 50H92V76Q92 102 57 102Q22 102 22 76Z" fill="#fff" />
      <path d="M92 58H100Q112 58 112 70Q112 82 100 82H90" fill="none" stroke="#fff" strokeWidth="7" />
      <ellipse cx="57" cy="50" rx="35" ry="7" fill="#6B3A22" />
      <ellipse cx="60" cy="108" rx="48" ry="6" fill="#D6DCCF" />
    </>
  ),
  icecream: (
    <>
      <path d="M38 62L60 112L82 62Z" fill="#E0A04A" />
      <path d="M46 70L56 90M58 66L66 94M70 70L62 92" stroke="#B9782B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="52" r="26" fill="#FFB7C9" />
      <circle cx="60" cy="28" r="19" fill="#7A4A2B" />
      <circle cx="68" cy="14" r="6" fill="#D63B2F" />
    </>
  ),
  corn: (
    <>
      <path d="M60 12 C82 12 86 40 82 70 C80 90 72 100 60 100 C48 100 40 90 38 70 C34 40 38 12 60 12Z" fill="#F6C53B" />
      <path d="M51 18V94M60 14V98M69 18V94M40 34H80M38 52H82M39 70H81M43 86H77" stroke="#D9A21B" strokeWidth="2" fill="none" />
      <path d="M60 110 C26 104 22 70 38 50 C40 76 48 92 60 100Z" fill="#4DA35A" />
      <path d="M60 110 C94 104 98 70 82 50 C80 76 72 92 60 100Z" fill="#3E8F4B" />
      <path d="M60 112 C50 100 50 88 60 80 C70 88 70 100 60 112Z" fill="#6BBF73" />
    </>
  ),
};

export default function Veg({ kind = "tomato", className = "", title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
    >
      {art[kind] || art.plate}
    </svg>
  );
}
