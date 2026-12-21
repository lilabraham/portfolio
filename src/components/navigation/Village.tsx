const landmarks = {
  "/": (
    <>
      <path fill="#b63e20" d="M10 14h5l-1 27H8zm23 0h5l2 27h-6zM5 20h38v4H5zM4 11h40v6H4z"/>
      <path fill="#283e35" d="M1 6q23 5 46 0l-3 6H4zM8 35h6v6H8zm26 0h6v6h-6z"/>
      <path fill="#ffc368" d="M21 15h6v11l-3 3-3-3z"/>
      <path stroke="#f99d4b" d="M6 14h36M11 25l-1 9m26-9 1 9"/>
    </>
  ),
  "/about": (
    <>
      <path fill="#f5c076" d="M11 19h26l-2 21H13z"/>
      <path fill="#264039" d="M11 20h26v7H11zm9 13h8v7h-8z"/>
      <path stroke="#ffdf9c" strokeWidth="2" d="M16 21v5m5-5v5m6-5v5m5-5v5"/>
      <path fill="#b94320" d="M7 26q17 4 34 0l-4 6H11zM6 18Q18 14 19 8h10q1 6 13 10-18 6-36 0Z"/>
      <path fill="#ee792c" d="M14 9Q24-3 34 9q-10 5-20 0Z"/>
      <path stroke="#ffcd67" d="M10 18q14 4 28 0M12 29h24"/>
      <path strokeWidth="2" d="M24 1v4"/>
    </>
  ),
  "/projects": (
    <>
      <path fill="#f9d59a" d="M4 24h21v14H4zm17-8h20v24H21z"/>
      <path fill="#33615a" d="M1 25 8 15h12l8 10z"/>
      <path fill="#b94320" d="M16 18 26 7h12l8 11zM15 30l6-8h19l7 8z"/>
      <path stroke="#ffbd69" strokeWidth="2" d="M18 17h26M17 29h28"/>
      <path fill="#293c36" d="M7 28h5v5H7zm8 0h4v10h-4zm10 4h4v5h-4zm8 0h5v8h-5zM30 2h5v6h-5z"/>
    </>
  ),
};

export function Landmark({ href }: { href: string }) {
  return (
    <svg className="landmark" width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
      <circle className="village-sun" cx="23" cy="22" r="20" fill="#ffb349"/>
      <ellipse cx="24" cy="41" rx="22" ry="3" fill="#314e3838"/>
      <g stroke="#362f24" strokeWidth="1.35" strokeLinejoin="round">
        {landmarks[href as keyof typeof landmarks]}
      </g>
    </svg>
  );
}

export function Village({ current }: { current: string }) {
  return (
    <div className="village" aria-hidden="true">
      <svg viewBox="0 0 300 86" preserveAspectRatio="none">
        <path fill="#c4cfad" d="M0 44 49 16 64 18 86 5 145 44 193 25 204 26 238 8 300 40V86H0Z"/>
        <path fill="#799774" d="M0 26Q58 56 97 31T182 46Q234 18 300 32V86H0Z"/>
        <path fill="#335e48" d="M0 30Q79 70 155 49T300 44V86H0Z"/>
        <path fill="#a8b684" d="M0 70Q52 47 148 63T300 50V86H0Z"/>
        <path stroke="#fbecbd" strokeWidth="4" fill="none" d="M0 80Q37 64 61 69T151 64 245 69 300 61"/>
        <path fill="#214739" d="m7 68 10-32 10 32zm73-11 8-24 8 24zm22 5 10-32 10 32zm87 3 9-31 9 31zm19 3 7-21 7 21zm68-10 8-31 10 31z"/>
      </svg>
      {Object.keys(landmarks).map(href => (
        <span key={href} data-here={current === href}><Landmark href={href} /></span>
      ))}
    </div>
  );
}
