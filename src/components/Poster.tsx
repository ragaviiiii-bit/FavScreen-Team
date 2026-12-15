import type { CatalogueItem } from '../lib/catalogue'

function ArtworkScene({ item }: { item: CatalogueItem }) {
  switch (item.artwork) {
    case 'walls':
      return <><path d="M0 324h320v156H0z" fill="#c6a889" opacity=".8"/><path d="M0 355h320M0 393h320M0 432h320M52 324v156m72-156v156m74-156v156m70-156v156" stroke="#483f42" strokeWidth="4" opacity=".7"/><path d="M142 325V170q0-30 20-30t20 30v155m35 0V119q0-34 25-34t25 34v206" fill="#171b27"/><path d="M0 324h320" stroke="#f1d7ad" strokeWidth="7"/></>
    case 'mountain':
      return <><path d="m0 335 72-112 35 44 63-135 86 135 33-50 31 43v220H0z" fill="#314b60"/><path d="m52 252 55 15 63-135 41 65-42-17-23 32-19-16-25 57-28-15zm155 42 48-69 34 44-31-16-45 63-31-11z" fill="#e1e8e4"/><path d="m204 393 31-105 20-29 12 35 42 99z" fill="#171a27"/><path d="m249 314 58-111" stroke="#f0e9db" strokeWidth="4"/><path d="m301 212 11-22" stroke="#d7a975" strokeWidth="8"/></>
    case 'cursed-eye':
      return <><path d="M18 224q69-94 138 0-69 94-138 0" fill="#f2d3d8" opacity=".92"/><ellipse cx="87" cy="224" rx="18" ry="39" fill="#6b244a"/><circle cx="87" cy="224" r="8" fill="#fff2dc"/><path d="M167 144q54-72 108 0l-15 76h-78z" fill="#dec4bd"/><path d="M163 169q55 19 112 0l-8 29q-49 14-99 0z" fill="#151522"/><path d="M173 298q44-51 88 0l43 182H130z" fill="#171a2a"/><path d="M0 340 320 178m-320 280 320-280" stroke="#e87391" strokeWidth="3" opacity=".38"/></>
    case 'ship':
      return <><path d="M0 322q60-18 120 0t120 0 80 0v158H0z" fill="#20566b"/><path d="M0 360q55-14 110 0t110 0 100 0m-320 45q55-14 110 0t110 0 100 0m-320 46q55-14 110 0t110 0 100 0" fill="none" stroke="#b1d5cd" strokeWidth="3" opacity=".45"/><path d="M71 314q90-27 180 0-40 66-90 66t-90-66z" fill="#151a27"/><path d="M150 316V127m69 189V181" stroke="#151a27" strokeWidth="8"/><path d="M143 145q-47 21-55 104 31-25 63-17zm15-5q48 21 56 104-31-25-63-17z" fill="#ede5d0"/><path d="M219 194q34 17 42 66-24-18-45-11z" fill="#c95d53"/></>
    case 'notebook':
      return <><path d="m47 318 155-69 109 57-160 79z" fill="#242530" stroke="#958994" strokeWidth="2"/><path d="m47 318 104 67v11L47 329zm155-69 1 127 108-70v-10z" fill="#10121b"/><path d="m100 329 113-49" stroke="#a9a0a0" strokeWidth="2"/><text x="114" y="338" fill="#dfd5cf" fontSize="13" fontFamily="Georgia,serif" fontStyle="italic" transform="rotate(-20 114 338)">DEATH NOTE</text><path d="M258 283q-34-8-38-34 3-27 31-33 30 4 35 31-6 28-28 36z" fill="#a72f42"/><path d="M255 220q2-16 13-21" stroke="#6b754a" strokeWidth="6" strokeLinecap="round"/><path d="M34 235q47-59 94 0-31-16-48 12-21-19-46-12z" fill="#090b12"/></>
    case 'bathhouse':
      return <><path d="M0 340q65-20 130 0t130 0 60 0v140H0z" fill="#294359"/><path d="M57 317V188h34v-46h220v175z" fill="#65394a"/><path d="M44 190h280v22H44zm18-53h246v19H62z" fill="#d58c68"/><path d="M78 231h220v81H78z" fill="#814453"/><path d="M92 229v-66h43v66m29 0v-66h43v66m28 0v-66h43v66" fill="#e3a873" stroke="#45303d" strokeWidth="7"/><path d="M0 378q55-14 110 0t110 0 100 0m-320 57q55-14 110 0t110 0 100 0" fill="none" stroke="#d0b1a1" strokeWidth="3" opacity=".48"/><circle cx="112" cy="198" r="27" fill="#ffe2a5" opacity=".6"/><circle cx="193" cy="198" r="27" fill="#ffe2a5" opacity=".6"/><circle cx="273" cy="198" r="27" fill="#ffe2a5" opacity=".6"/></>
    case 'desert':
      return <><circle cx="232" cy="165" r="60" fill="#f1c179" opacity=".82"/><path d="M0 317q79-113 174-25t146 8v180H0z" fill="#8d5949"/><path d="M0 365q110-113 213-15t107 19v111H0z" fill="#d0935f"/><path d="M0 408q84-64 171-9t149 16v65H0z" fill="#453342"/><path d="M58 319v86m-13-57h28m168-42v91m-14-61h28" stroke="#181d2b" strokeWidth="8"/><path d="M84 294q-17 19-17 38m158-51q-19 20-18 45" stroke="#e9b879" strokeWidth="3" opacity=".7"/></>
    case 'atomic':
      return <><circle cx="178" cy="217" r="75" fill="#edb46b" opacity=".75"/><circle cx="178" cy="217" r="47" fill="#f5d69c" opacity=".78"/><path d="M157 257q21-39 42 0l22 96h-86z" fill="#d37950"/><path d="M178 300V88m0 354V331m-112-114h95m34 0h105M98 137l59 60m43 43 75 75M267 133l-62 64m-53 53-73 74" stroke="#f3c383" strokeWidth="5" opacity=".8"/><path d="M0 361h320v119H0z" fill="#171922"/><path d="M0 398q80-37 160 0t160 0" fill="none" stroke="#b76550" strokeWidth="4"/></>
    case 'gotham':
      return <><circle cx="235" cy="145" r="62" fill="#d7c6a7" opacity=".45"/><path d="M0 278h36v-45h30v45h31v-82h30v82h20v-54h35v54h30v-96h36v96h30v-64h32v202H0z" fill="#18202c"/><path d="M0 403h320v77H0z" fill="#11151e"/><path d="M62 275v105m84-51v49m77-81v92m65-59v59" stroke="#e59c62" strokeWidth="6" opacity=".65"/><path d="M23 255 50 212l27 43m112-4 23-38 25 38" fill="#10141e"/></>
    case 'mirror':
      return <><path d="M0 342q48-85 95 0t96 0 129 0v138H0z" fill="#35304e"/><circle cx="160" cy="223" r="112" fill="none" stroke="#f4a478" strokeWidth="12" opacity=".7"/><circle cx="160" cy="223" r="81" fill="none" stroke="#97c3d1" strokeWidth="8" opacity=".75"/><circle cx="160" cy="223" r="48" fill="none" stroke="#e6c1d9" strokeWidth="6"/><path d="M0 104 320 362M320 84 26 394" stroke="#f1d8dd" strokeWidth="2" opacity=".24"/><circle cx="92" cy="164" r="12" fill="#f3cf9b"/><circle cx="239" cy="285" r="9" fill="#f3cf9b"/></>
    case 'space':
      return <><circle cx="236" cy="170" r="73" fill="#c98f71" opacity=".76"/><path d="M0 329q65-59 126-8t119-7 75 2v164H0z" fill="#3e5069"/><path d="M0 377q81-70 160-5t160-4v112H0z" fill="#152339"/><path d="M42 130h8m72 37h6m108-80h7m24 115h6M81 264h7m151-29h6" stroke="#f7e6c1" strokeWidth="4" strokeLinecap="round"/><path d="M20 418q126-49 280-4" fill="none" stroke="#d19b77" strokeWidth="3" opacity=".5"/></>
    case 'web':
      return <><path d="M0 370 320 93m-320 98 220 289m-83-480 183 480M19 48l282 252M0 293l319-74M41 422l234-286M78 480 320 12" stroke="#e9b8cb" strokeWidth="2" opacity=".42"/><path d="M0 330q45-49 90 0t90 0 140 0v150H0z" fill="#17192e"/><path d="M157 480q-7-125 21-160 17-22 35 0 27 35 21 160z" fill="#141826"/><circle cx="197" cy="286" r="21" fill="#e7b4a3"/><path d="M164 301q33-27 66 0l-7 17h-52z" fill="#dd4659"/></>
    case 'gate':
      return <><path d="M0 315h320v165H0z" fill="#17192c"/><path d="M161 183q0-86 78-96-43 50 8 83-47 52-28 108-58-20-58-95" fill="#d33e48" opacity=".84"/><path d="M0 260 65 212l37 28 59-66 59 59 38-41 62 48v111H0z" fill="#22263d"/><path d="M20 365h280" stroke="#ef7656" strokeWidth="4" opacity=".75"/><path d="M95 185v201m130-239v239" stroke="#d54a4d" strokeWidth="3" opacity=".45"/><circle cx="257" cy="114" r="16" fill="#e34548"/></>
    case 'fungus':
      return <><path d="M0 338q80-39 160 0t160 0v142H0z" fill="#26342e"/><path d="M42 344q5-126 76-153 69 36 66 153zm133 0q1-99 57-127 59 34 62 127z" fill="#415045"/><path d="M60 271q58-31 114 0m-88 30q34-30 74 0m77-3q30-21 62 0" stroke="#d2a276" strokeWidth="4" opacity=".6"/><path d="M94 410q17-42 34 0v70H94zm117-15q16-45 32 0v85h-32z" fill="#171a23"/><circle cx="26" cy="117" r="5" fill="#d5aa74"/><circle cx="266" cy="83" r="4" fill="#d5aa74"/></>
    case 'kitchen':
      return <><path d="M0 115h320v365H0z" fill="#302b29"/><path d="M25 128h82v132H25zm103 0h80v132h-80zm102 0h65v132h-65z" fill="#55504b"/><path d="M0 280h320v17H0zM0 390h320v19H0z" fill="#a2684b"/><path d="M52 297v88m71-88v88m68-88v88m70-88v88" stroke="#ddd0ba" strokeWidth="5" opacity=".74"/><path d="M98 386V298m-14 34h28m60-34v88m-13-56h26" stroke="#d1c6b1" strokeWidth="4"/><path d="M0 430q80-26 160 0t160 0" fill="none" stroke="#e3a46b" strokeWidth="4" opacity=".65"/></>
    case 'corridor':
      return <><path d="M0 96h320v384H0z" fill="#293644"/><path d="M38 129h244v270H38z" fill="#7f9b9f" opacity=".7"/><path d="m38 129 122 90 122-90M38 399l122-180 122 180" fill="none" stroke="#d7d9d3" strokeWidth="5" opacity=".6"/><path d="M121 300h78v99h-78z" fill="#202c39"/><path d="M160 300v99" stroke="#d9d4c7" strokeWidth="3"/><circle cx="250" cy="155" r="18" fill="#e7c181" opacity=".9"/><path d="M22 428h276" stroke="#a9c5be" strokeWidth="3" opacity=".5"/></>
    case 'gothic':
      return <><circle cx="224" cy="123" r="57" fill="#d9cbdf" opacity=".65"/><path d="M0 339 51 215l49 124 55-168 52 168 61-132 52 132v141H0z" fill="#262234"/><path d="M117 480V300q0-65 43-65t43 65v180z" fill="#171720"/><path d="M131 335h21v25h-21zm37 0h21v25h-21z" fill="#d3a9c0"/><path d="M38 135q27-30 54 0-27 28-54 0m190 81q25-27 50 0-25 27-50 0" fill="#10131d"/></>
    case 'fog-city':
      return <><path d="M0 295h44v-82h40v82h38V165h49v130h34v-68h43v68h38v-112h34v297H0z" fill="#303a44"/><path d="M0 340q70-51 140 0t180 0v140H0z" fill="#1b2530"/><path d="M0 355h320M0 391h320M0 428h320" stroke="#aebbc0" strokeWidth="3" opacity=".22"/><circle cx="170" cy="198" r="10" fill="#edc58e"/><path d="M0 119h320" stroke="#cfdae0" strokeWidth="8" opacity=".12"/></>
  }
}

export default function Poster({ item, wide = false }: { item: CatalogueItem; wide?: boolean }) {
  return (
    <div
      className={`poster poster-fallback poster-art${wide ? ' poster-wide' : ''}`}
      role="img"
      aria-label={`${item.title} artwork`}
    >
      <svg viewBox="0 0 320 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="320" height="480" fill={item.colors[0]} />
        <circle cx="246" cy="154" r="112" fill={item.colors[1]} opacity=".3" />
        <path d="M0 0h320v480H0z" fill="url(#poster-shade)" />
        <defs>
          <linearGradient id="poster-shade" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#05070c" stopOpacity=".02" />
            <stop offset=".58" stopColor="#05070c" stopOpacity=".05" />
            <stop offset="1" stopColor="#05070c" stopOpacity=".86" />
          </linearGradient>
        </defs>
        <ArtworkScene item={item} />
      </svg>
      <div className="poster-art-copy">
        <span>{item.kind} · {item.year}</span>
        <strong>{item.title}</strong>
      </div>
    </div>
  )
}
