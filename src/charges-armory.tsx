/**
 * Draws arms, armor, ships and regalia for the charge library.
 * Each armory-* record pairs a stable ID and field note with a 100 × 100 SVG drawing.
 * The paths inherit the selected tincture and outline from the charge renderer.
 * A small inset leaves room for the stroke at blade tips and mastheads.
 * See src/README.md for catalog integration.
 */
import type { ReactNode } from 'react';

type Charge = {
  id: string;
  name: string;
  category: string;
  note: string;
  source: string;
  art: ReactNode;
};
const source = {
  pole: 'https://mistholme.com/dictionary/pole-arm/',
  swords: 'https://mistholme.com/page/2/?type=weapons',
  blades: 'https://mistholme.com/?type=weapons',
  knife: 'https://mistholme.com/dictionary/knife/',
  missile: 'https://mistholme.com/page/4/?type=weapons',
  gear: 'https://mistholme.com/page/3/?type=weapons',
  mace: 'https://mistholme.com/dictionary/mace/',
  helm: 'https://mistholme.com/dictionary/helm/',
  wrist: 'https://mistholme.com/dictionary/wristguard/',
  sea: 'https://mistholme.com/?type=nautical',
  horse: 'https://mistholme.com/?type=equestrian',
  crown: 'https://mistholme.com/dictionary/crown-coronet/',
};
function item(
  id: string,
  name: string,
  category: string,
  note: string,
  reference: string,
  art: ReactNode,
): Charge {
  return {
    id: `armory-${id}`,
    name,
    category,
    note,
    source: reference,
    art: <g transform="translate(3 3) scale(.94)">{art}</g>,
  };
}
const haft = (
  <>
    <path d="M47 35h6v56h-6Z" />
    <path d="M47 72h6m-6 7h6m-6 7h6" fill="none" />
  </>
);
const grip = (
  <>
    <path d="M45 72h10v15H45Z" fill="#c83b37" />
    <path d="M45 77h10m-10 5h10" fill="none" />
    <circle cx="50" cy="90" r="4" fill="#f5c34a" />
  </>
);
export const armory: Charge[] = [
  item(
    'scimitar',
    'Heraldic scimitar',
    'Weapons',
    'The heraldic form exaggerates the sweeping curve of a slashing blade.',
    source.blades,
    <>
      {grip}
      <path d="M44 69Q13 34 35 8Q26 41 57 59L58 69Z" />
      <path d="M35 70q15-8 31 0" fill="none" strokeWidth="5" />
      <path d="M37 26q0 19 15 31" fill="none" />
    </>,
  ),
  item(
    'seax',
    'Heraldic seax',
    'Weapons',
    'A semicircular notch interrupts the back of this stylized heraldic blade.',
    source.blades,
    <>
      {grip}
      <path d="M44 69L29 28Q25 13 34 8Q31 29 49 39Q43 49 56 52L59 69Z" />
      <path d="M36 70h29" fill="none" strokeWidth="5" />
    </>,
  ),
  item(
    'rapier-swept',
    'Swept-hilt rapier',
    'Weapons',
    'Looping guards surround the grip of this late-period thrusting sword.',
    'https://mistholme.com/dictionary/sword-rapier/',
    <>
      <path d="M50 6L54 23L53 60H47L46 23Z" />
      <path d="M50 17V56" fill="none" strokeWidth="1.2" />
      <path d="M46 64H54V86H46Z" fill="#c83b37" />
      <path d="M46 70H54M46 76H54M46 82H54" fill="none" />
      <path d="M27 57Q38 63 50 59Q63 55 75 61L73 65Q61 60 50 64Q37 68 25 61Z" />
      <path d="M42 62C24 68 27 84 47 89L48 85C32 81 30 71 43 67ZM57 62C80 66 76 81 54 86L53 82C70 79 73 71 57 67Z" />
      <path d="M39 65C32 75 48 79 65 70L67 73C48 86 27 78 36 65Z" />
      <path d="M46 86H54L57 91L50 95L43 91Z" />
    </>,
  ),
  item(
    'rapier-cup',
    'Cup-hilt rapier',
    'Weapons',
    'A bowl-shaped guard and knuckle bow distinguish this Society sword variant.',
    'https://mistholme.com/dictionary/sword-rapier/',
    <>
      <path d="M50 6L54 23L53 57H47L46 23Z" />
      <path d="M50 17V53" fill="none" strokeWidth="1.2" />
      <path d="M55 66C77 66 81 86 55 91L54 87C74 83 71 72 55 71Z" />
      <path d="M45 67H55V86H45Z" fill="#c83b37" />
      <path d="M45 73H55M45 79H55" fill="none" />
      <path d="M27 58H73Q71 74 50 75Q29 74 27 58Z" />
      <path d="M23 55H77V60H23Z" />
      <path d="M35 63Q50 73 65 63" fill="none" />
      <path d="M45 87H55L57 92L50 95L43 92Z" />
    </>,
  ),
  item(
    'ken',
    'Ken blade',
    'Weapons',
    'The Japanese temple blade broadens near its point in the cited Mon form.',
    source.blades,
    <>
      <path d="M50 7L67 27 58 43 56 77H44L42 43 33 27Z" />
      <path d="M50 16v62M42 43h16" fill="none" />
      <path d="M39 78h22v8H39Z" fill="#f5c34a" />
      <path d="M45 86h10v6H45Z" />
    </>,
  ),
  item(
    'katana',
    'Katana',
    'Weapons',
    'The small guard and gently curved edge follow the artifact, not a medieval European charge.',
    source.blades,
    <>
      <path d="M35 70Q56 49 64 8Q72 41 43 75Z" />
      <path d="M32 70l8 5-13 18-8-5Z" fill="#c83b37" />
      <path d="M31 79l5 4m-9 2 5 4M29 67l16 13" fill="none" strokeWidth="3" />
      <path d="M43 65q17-26 20-43" fill="none" />
    </>,
  ),
  item(
    'gladius',
    'Roman gladius',
    'Weapons',
    'This short Roman sword uses a compact grip without long quillons.',
    source.swords,
    <>
      <path d="M50 7L65 28 59 63H41L35 28Z" />
      <path d="M50 13v49" fill="none" />
      <path d="M37 63q13-7 26 0v6H37Z" fill="#f5c34a" />
      <path d="M45 69h10v16H45Z" fill="#c83b37" />
      <ellipse cx="50" cy="88" rx="11" ry="5" />
    </>,
  ),
  item(
    'flamberge',
    'Flamberge',
    'Weapons',
    'Its undulating blade is the defining feature of the heraldic sword wavy.',
    'https://mistholme.com/dictionary/sword-flamberge/',
    <>
      <path d="M50 6C52 13 61 15 57 22C53 28 45 29 49 35C53 40 61 42 56 49C52 54 47 55 53 61L55 68H45L43 62C37 56 42 51 47 47C52 42 44 40 41 35C37 28 45 24 49 20C53 16 47 14 50 6Z" />
      <path d="M50 22C40 30 44 34 50 39Q57 43 49 50Q42 56 49 62" fill="none" strokeWidth="1.1" />
      <path d="M44 69H56V86H44Z" fill="#c83b37" />
      <path d="M27 66Q38 70 50 67Q62 64 73 68L71 73Q62 69 51 72Q38 75 26 71Z" />
      <path d="M45 77H55M45 82H55" fill="none" />
      <path d="M45 87H55L57 92L50 95L43 92Z" />
    </>,
  ),
  item(
    'falchion',
    'Falchion',
    'Weapons',
    'The broad single-edged blade curves outward toward its cutting tip.',
    source.swords,
    <>
      {grip}
      <path d="M43 69V17L61 8Q76 40 56 69Z" />
      <path d="M49 22v37M34 71h32" fill="none" strokeWidth="3" />
    </>,
  ),
  item(
    'dussack',
    'Dussack',
    'Weapons',
    'An integral pierced grip replaces the separate hilt on this Society fencing-sword form.',
    source.swords,
    <>
      <path d="M61 8Q78 46 56 75L47 91H27V65L39 59Q54 33 61 8Z" />
      <path d="M35 72l12-6-9 17h-3Z" fill="#fff5d9" />
      <path d="M45 57q16-22 17-39" fill="none" />
    </>,
  ),
  item(
    'cutlass',
    'Cutlass',
    'Weapons',
    'A short heavy blade makes this heraldic sword distinct from a slender rapier.',
    source.swords,
    <>
      <path d="M36 63Q30 27 68 8Q44 38 52 62Z" />
      <path d="M29 65h31q22 21-11 25" fill="none" strokeWidth="5" />
      <path d="M38 66h12v23H38Z" fill="#c83b37" />
      <path d="M37 72h13m-13 7h13" fill="none" />
    </>,
  ),
  item(
    'claymore',
    'Scottish claymore',
    'Weapons',
    'Angled trefoil-ended guards identify the sixteenth-century form used in Society armory.',
    'https://mistholme.com/dictionary/sword-claymore/',
    <>
      <path d="M50 5L57 19L55 59H45L43 19Z" />
      <path d="M50 14V57" fill="none" strokeWidth="1.2" />
      <path d="M45 60H55V85H45Z" fill="#c83b37" />
      <path d="M27 67L46 56H54L73 67L70 72L52 62H48L30 72Z" />
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(100 0) scale(-1 1)' : undefined}>
          <path d="M29 66Q24 58 20 64Q14 60 12 66Q10 72 18 73Q17 80 23 79Q30 78 27 73L32 71Z" />
        </g>
      ))}
      <path d="M45 67H55M45 73H55M45 79H55" fill="none" />
      <circle cx="50" cy="90" r="6" />
      <circle cx="50" cy="90" r="2" fill="none" />
    </>,
  ),
  item(
    'estoc',
    'Estoc',
    'Weapons',
    'A narrow stiff blade serves thrusting rather than a broad cutting edge.',
    source.swords,
    <>
      <path d="M50 7l3 57h-6Z" />
      <path d="M29 65q21-9 42 0" fill="none" strokeWidth="4" />
      {grip}
      <path d="M50 64v10" fill="none" />
    </>,
  ),
  item(
    'zulfikar',
    'Zulfikar',
    'Weapons',
    'The Islamic heraldic sword is distinguished by its deeply forked blade.',
    source.blades,
    <>
      {grip}
      <path d="M42 69L32 9 46 23 50 47 54 23 68 9 58 69Z" />
      <path d="M33 70h34" fill="none" strokeWidth="5" />
    </>,
  ),
  item(
    'dagger',
    'Dagger',
    'Weapons',
    'A short pointed blade and compact hilt form the traditional poignard charge.',
    source.knife,
    <>
      <path d="M50 8L65 32 57 61H43L35 32Z" />
      <path d="M50 15v46" fill="none" />
      <path d="M28 63q22-9 44 0l-3 5H31Z" fill="#f5c34a" />
      <path d="M45 67H55V74H45Z" fill="#c83b37" />
      {grip}
    </>,
  ),
  item(
    'cinquedea',
    'Cinquedea',
    'Weapons',
    'This Society dagger has the notably broad triangular blade of its Italian namesake.',
    source.knife,
    <>
      <path d="M50 8L73 61H27Z" />
      <path d="M50 19v36M42 39l-5 16m21-16 5 16" fill="none" />
      <path d="M27 62q23 12 46 0v7q-23 12-46 0Z" fill="#f5c34a" />
      {grip}
    </>,
  ),
  item(
    'kris',
    'Kris',
    'Weapons',
    'A short waving blade follows the Malay artifact accepted in Society armory.',
    source.knife,
    <>
      <path d="M50 8q-11 9-2 17t-1 15 0 16L34 65h28q-13-11-7-20t-3-16 3-13Z" />
      <path d="M40 67l12 3 4 14 14 2-2 7H49Z" fill="#c83b37" />
      <path d="M43 74l10 2m-8 5 10 2" fill="none" />
    </>,
  ),
  item(
    'berdiche',
    'Berdiche',
    'Polearms',
    'The tall swept blade meets its haft at two separated attachments.',
    source.pole,
    <>
      {haft}
      <path d="M46 12Q16 27 29 60L46 53V46Q35 38 46 29Z" />
      <path d="M47 20h6v40h-6Z" />
      <path d="M31 29q-7 14 3 23" fill="none" />
    </>,
  ),
  item(
    'billhook',
    'Military billhook',
    'Polearms',
    'A hooked cutting blade rises beside the pointed pole weapon.',
    source.pole,
    <>
      {haft}
      <path d="M47 39V8h6v16q20-13 27 3l-8 16-6-1 4-13q-10-4-17 12Z" />
      <path d="M47 46h6" fill="none" />
    </>,
  ),
  item(
    'halberd',
    'Halberd',
    'Polearms',
    'A thrusting spike crowns the upswept axe blade and rear beak.',
    source.pole,
    <>
      {haft}
      <path d="M47 40V26L50 7l5 19v8l20-5-6 12-14 2v9h-8V39L27 51Q19 36 26 23Z" />
      <path d="M28 29q-3 9 1 15" fill="none" />
    </>,
  ),
  item(
    'bec-de-corbin',
    'Bec de corbin',
    'Polearms',
    'A curved beak balances the hammer face on this Society polearm.',
    source.pole,
    <>
      {haft}
      <path d="M47 34V10l6 10v9h18l7 8-8 8-7-5H53l-3 9-4-12Q26 32 17 48q-2-22 30-21Z" />
      <path d="M65 29v12" fill="none" />
    </>,
  ),
  item(
    'corsica',
    'Corsica',
    'Polearms',
    'Broad side blades branch upward from the central spear blade.',
    source.pole,
    <>
      {haft}
      <path d="M50 7l8 21-4 14 15-8 9-19-1 28-23 12h-8L23 43l-1-28 9 19 15 8-4-14Z" />
      <path d="M50 16v36" fill="none" />
    </>,
  ),
  item(
    'fauchard',
    'Fauchard',
    'Polearms',
    'The head has a broad falchion-like cutting edge above its long haft.',
    source.pole,
    <>
      {haft}
      <path d="M46 48L38 22 61 8Q71 32 54 49Z" />
      <path d="M48 26l2 15M45 51h10" fill="none" />
    </>,
  ),
  item(
    'glaive',
    'Glaive',
    'Polearms',
    'Its single cutting blade ends in a backward-curving point.',
    source.pole,
    <>
      {haft}
      <path d="M47 47Q27 29 36 8Q41 26 62 34L54 48Z" />
      <path d="M40 22l14 19M45 51h10" fill="none" />
    </>,
  ),
  item(
    'naginata',
    'Naginata',
    'Polearms',
    'A curved Japanese blade is shown as an artifact-based Society charge.',
    source.pole,
    <>
      {haft}
      <path d="M47 47Q59 26 54 8Q75 23 54 49Z" />
      <path d="M54 41q10-15 5-24M45 52h10" fill="none" />
    </>,
  ),
  item(
    'partisan',
    'Partisan',
    'Polearms',
    'Short hooked wings flank the base of the double-edged point.',
    source.pole,
    <>
      {haft}
      <path d="M50 7L59 29 54 43 67 39 72 28 76 47 55 55H45L24 47l4-19 5 11 13 4-5-14Z" />
      <path d="M50 15v37" fill="none" />
    </>,
  ),
  item(
    'war-scythe',
    'War scythe',
    'Polearms',
    'A scythe-shaped fighting blade is aligned with a straight shaft.',
    source.pole,
    <>
      {haft}
      <path d="M46 50Q24 22 67 8Q40 25 54 49Z" />
      <path d="M45 50h10v6H45Z" fill="#f5c34a" />
    </>,
  ),
  item(
    'voulge',
    'Swiss voulge',
    'Polearms',
    'The broad cleaver-like blade is fastened along one side of its haft.',
    source.pole,
    <>
      {haft}
      <path d="M47 15L28 8Q18 29 25 53L47 45Z" />
      <path d="M47 15h7v39h-7ZM27 24v18" />
      <path d="M46 21h9m-9 25h9" fill="none" />
    </>,
  ),
  item(
    'bow',
    'Strung longbow',
    'Missile arms',
    'The traditional bow charge stands upright with its string taut.',
    'https://mistholme.com/dictionary/bow/',
    <>
      <path d="M68 8Q8 50 68 92Q24 50 68 8Z" />
      <path d="M68 9v82" fill="none" />
      <path d="M30 43l8 1-1 13-8-1Z" fill="#c83b37" />
      <path d="M66 10l5-3m-5 83 5 3" fill="none" />
    </>,
  ),
  item(
    'crossbow',
    'Cocked crossbow',
    'Missile arms',
    'The stock points downward beneath a transverse bow ready to shoot.',
    source.missile,
    <>
      <path d="M45 25h10l6 62-12 5-7-9Z" />
      <path d="M9 43Q50 3 91 43L87 48Q50 18 13 48Z" />
      <path d="M12 44l38 17 38-17M50 21v39" fill="none" />
      <path d="M48 67q18 2 6 14" fill="none" />
      <path d="M47 30h6v13h-6Z" fill="#fff5d9" />
    </>,
  ),
  item(
    'quiver',
    'Filled quiver',
    'Missile arms',
    'An upright arrow case is explicitly shown containing arrows.',
    'https://mistholme.com/dictionary/quiver/',
    <>
      <path d="M66 42C88 8 96 60 80 78L65 89L63 85L76 74C90 58 84 21 69 48Z" />
      <ellipse cx="49" cy="43" rx="21" ry="6" />
      <path d="M37 45V10H41V45ZM56 45V7H60V45Z" />
      <path d="M37 11L28 18V31L37 25ZM41 11L49 18V31L41 25ZM56 8L47 15V28L56 22ZM60 8L69 15V28L60 22Z" fill="#fff5d9" />
      <path d="M30 23L36 19M43 19L47 23M49 20L55 16M62 16L67 20" fill="none" strokeWidth="1.2" />
      <path d="M28 43Q49 52 70 43L64 87Q49 96 34 87Z" />
      <path d="M29 45Q49 53 69 45L68 53Q49 61 30 53ZM34 80Q49 87 65 80L64 87Q49 95 34 87Z" />
      <path d="M37 57L40 78M61 57L58 78M45 59L53 73M54 59L45 73" fill="none" />
    </>,
  ),
  item(
    'hand-sling',
    'Hand sling',
    'Missile arms',
    'Two thongs rise from a pouch holding the projectile.',
    source.gear,
    <>
      <path d="M28 9Q11 32 36 62M72 9Q89 32 64 62" fill="none" strokeWidth="5" />
      <path d="M32 60q18-13 36 0L60 84q-10 14-20 0Z" />
      <ellipse cx="50" cy="63" rx="12" ry="9" fill="#fff5d9" />
      <path d="M39 78q11 8 22 0" fill="none" />
    </>,
  ),
  item(
    'slingstaff',
    'Slingstaff',
    'Missile arms',
    'The sling is suspended from a staff rather than held directly.',
    source.gear,
    <>
      <path d="M24 90l8-71 6 1-8 71Z" />
      <path d="M35 20q26-22 43 0M35 20l28 43m15-43L69 63" fill="none" strokeWidth="3" />
      <path d="M57 60q10-10 20 0l-4 18H61Z" />
      <ellipse cx="67" cy="62" rx="8" ry="6" fill="#fff5d9" />
    </>,
  ),
  item(
    'flail',
    'Articulated war flail',
    'Weapons',
    'An elongated striking club hangs from the handle through a short joint.',
    source.missile,
    <>
      <path d="M23 38h9v53h-9Z" />
      <path d="M28 38V22q13-19 27 0" fill="none" strokeWidth="4" />
      <path d="M52 19l12-2 13 47-12 4Z" />
      <path d="M57 30l12-3m-10 14 12-3m-9 14 12-3M23 72h9m-9 8h9" fill="none" />
    </>,
  ),
  item(
    'spiked-mace',
    'Spiked mace',
    'Weapons',
    'A fixed spiked head is specified rather than a flanged head.',
    source.mace,
    <>
      {haft}
      <path d="M50 8l7 13 15-6-2 15 16 6-15 8 2 16-16-7-7 14-7-14-16 7 2-16-15-8 16-6-2-15 15 6Z" />
      <circle cx="50" cy="37" r="13" />
      <path d="M43 33l5 5m7-10-2 7" fill="none" />
    </>,
  ),
  item(
    'flanged-mace',
    'Flanged mace',
    'Weapons',
    'Radiating metal flanges create the characteristic lobed striking head.',
    source.mace,
    <>
      {haft}
      <path d="M48 9h4l8 8 9 6v21l-10 9-7 7h-4l-7-7-10-9V23l9-6Z" />
      <path d="M40 17v36M50 11v47M60 17v36" fill="none" />
      <path d="M43 61h14v5H43Z" fill="#f5c34a" />
    </>,
  ),
  item(
    'morningstar',
    'Chain morningstar',
    'Weapons',
    'The spiked ball connects to the handle by a chain.',
    source.mace,
    <>
      <path d="M19 41h10v51H19Z" />
      <path d="M24 41V27q2-14 17-14t20 19" fill="none" strokeWidth="4" />
      <path d="M65 28l6 9 11-3-1 12 11 6-10 7 2 12-12-2-6 11-7-10-12 3 1-12-11-6 10-8-2-12 12 2Z" />
      <circle cx="65" cy="54" r="10" />
      <path d="M19 73h10m-10 8h10" fill="none" />
    </>,
  ),
  item(
    'cannon',
    'Siege cannon',
    'Siege arms',
    'A heavy barrel rests on its simple siege cradle.',
    source.missile,
    <>
      <path d="M11 38h66l11 8v15H11Z" />
      <ellipse cx="13" cy="50" rx="6" ry="12" />
      <ellipse cx="13" cy="50" rx="2" ry="6" fill="#161924" />
      <path d="M30 36v27m37-25v23" fill="none" />
      <path d="M28 63h48l12 18H16Z" fill="#c83b37" />
      <path d="M28 69h48M29 76h47" fill="none" />
    </>,
  ),
  item(
    'mortar',
    'Mortar',
    'Siege arms',
    'A short upward-facing barrel distinguishes the high-angle artillery charge.',
    'https://mistholme.com/dictionary/cannon/',
    <>
      <path d="M28 75L36 59H72L81 75Z" fill="#c83b37" />
      <path d="M27 24L52 13L75 57Q83 74 66 79Q53 84 45 69Z" />
      <path d="M31 32L58 21L62 29L35 40ZM45 61L70 49L74 57L49 69Z" />
      <ellipse cx="39" cy="19" rx="16" ry="8" transform="rotate(-24 39 19)" />
      <ellipse cx="39" cy="19" rx="10" ry="4" transform="rotate(-24 39 19)" fill="#161924" />
      <circle cx="60" cy="67" r="6" />
      <circle cx="60" cy="67" r="2" fill="#161924" />
      <path d="M20 77H83L89 90H12ZM29 71H40V77H29ZM72 69H80V77H72Z" fill="#c83b37" />
      <path d="M22 84H79M41 44L47 56" fill="none" />
    </>,
  ),
  item(
    'chaine-shot',
    'Chaine shot',
    'Siege arms',
    'Weighted chains extend from the central projectile used against rigging.',
    source.missile,
    <>
      <circle cx="50" cy="50" r="15" />
      <path d="M50 35V17M65 50h18M50 65v18M35 50H17" fill="none" strokeWidth="4" />
      <circle cx="50" cy="12" r="5" />
      <circle cx="88" cy="50" r="5" />
      <circle cx="50" cy="88" r="5" />
      <circle cx="12" cy="50" r="5" />
      <path d="M39 39l-9-9 4 14m27-5 9-9-4 14M39 61l-9 9 4-14m27 5 9 9-4-14" />
      <circle cx="50" cy="50" r="5" />
    </>,
  ),
  item(
    'grenade',
    'Heraldic grenade',
    'Siege arms',
    'A single flame rises above the spherical bomb.',
    source.missile,
    <>
      <path d="M43 37q-14-13 3-28-2 14 9 16 1-10 8-12 11 18-5 24Z" fill="#c83b37" />
      <path d="M47 35q-4-8 3-13l7 13" fill="#f5c34a" />
      <path d="M40 35h20v10H40Z" />
      <circle cx="50" cy="66" r="26" />
      <path d="M35 57q7-9 15-9" fill="none" />
    </>,
  ),
  item(
    'fireball',
    'Heraldic fireball',
    'Siege arms',
    'Flames issue around the ball rather than only from its top.',
    source.missile,
    <>
      <path
        d="M42 29Q30 16 45 7l5 13 8-12q8 13-1 21M71 42q13-12 22 3l-13 5 12 8q-13 8-21-1M42 71Q30 84 45 93l5-13 8 12q8-13-1-21M29 42Q16 30 7 45l13 5-12 8q13 8 21-1"
        fill="#c83b37"
      />
      <circle cx="50" cy="50" r="24" />
      <circle cx="50" cy="50" r="12" fill="#f5c34a" />
    </>,
  ),
  item(
    'caltrap',
    'Caltrap',
    'Weapons',
    'Four spikes form the anti-cavalry device, with one point upward.',
    source.missile,
    <>
      <path d="M48 8l8 42 35 31-41-17-39 17 33-31Z" />
      <path d="M50 56l5 8-5 27-6-27Z" />
      <path d="M50 23v33l29 19M50 56L23 75" fill="none" />
    </>,
  ),
  item(
    'battering-ram',
    'Battering ram',
    'Siege arms',
    'A ram-headed beam is shown horizontally as in the historical charge.',
    'https://mistholme.com/dictionary/battering-ram/',
    <>
      <path d="M28 43h63v19H28Z" />
      <path d="M42 43v19m29-19v19" fill="none" strokeWidth="4" />
      <path d="M32 40l-12-6-11 9 5 7-5 8 21 11 9-12Z" />
      <path d="M29 44q-10-20-18-8-5 9 7 11l3-6" fill="none" strokeWidth="5" />
      <circle cx="19" cy="51" r="2" fill="#161924" />
      <path d="M36 49h48" fill="none" />
    </>,
  ),
  item(
    'morion',
    'Morion',
    'Armor',
    'The high comb and upturned brim define this late-period helmet.',
    source.helm,
    <>
      <path d="M25 62Q24 28 50 28t26 34L91 48q-1 30-40 30T9 49Z" />
      <path d="M42 31Q35 12 56 8l5 26" />
      <path d="M24 63q26 11 52 0M50 33v30" fill="none" />
      <circle cx="39" cy="60" r="2" fill="#f5c34a" />
      <circle cx="61" cy="60" r="2" fill="#f5c34a" />
    </>,
  ),
  item(
    'kettle-helm',
    'Kettle helm',
    'Armor',
    'A broad brim surrounds the simple infantry helmet, viewed from the front.',
    source.helm,
    <>
      <path d="M27 57V41q0-24 23-24t23 24v16" />
      <path d="M26 54L8 70q42 20 84 0L74 54Z" />
      <path d="M50 18v38M17 69q33 10 66 0" fill="none" />
      <path d="M40 78v12h20V78" fill="none" strokeWidth="4" />
    </>,
  ),
  item(
    'barbute',
    'Barbute',
    'Armor',
    'The open face is framed by the cheek plates of this named helm form.',
    source.helm,
    <>
      <path d="M24 88V41Q23 12 51 10q30 3 27 31v47H60L58 63l7-10V39H35v14l8 10-3 25Z" />
      <path d="M49 13v24M28 76l10-3m24 0 12 3" fill="none" />
      <path d="M35 41h30v12L53 61v26h-7V61L35 53Z" fill="#161924" />
    </>,
  ),
  item(
    'sallet',
    'Sallet',
    'Armor',
    'A swept rear neck plate and narrow visor distinguish the sallet profile.',
    source.helm,
    <>
      <path d="M17 55Q11 21 42 15q27-2 32 27l16 35-31-9-7 18H25L18 66Z" />
      <path d="M16 49l40-7 5 11-41 8Z" fill="#161924" />
      <path d="M59 44l12 20 16 10M25 71h23" fill="none" />
      <circle cx="61" cy="40" r="4" fill="#f5c34a" />
    </>,
  ),
  item(
    'norman-helm',
    'Nasal helmet',
    'Armor',
    'A metal cap carries a projecting nasal guard in this Society form.',
    source.helm,
    <>
      <path d="M17 62C19 37 26 21 50 9C74 21 81 37 83 62Z" />
      <path d="M46 12H54L57 60H43Z" />
      <path d="M29 32Q25 45 25 59M71 32Q75 45 75 59M39 20Q33 34 33 58M61 20Q67 34 67 58" fill="none" />
      <path d="M17 57Q50 63 83 57V67Q50 73 17 67Z" />
      <path d="M45 61H55L57 86L50 92L43 86Z" />
      <path d="M50 67V84" fill="none" />
      {[24, 35, 65, 76].map((x) => <circle key={x} cx={x} cy={x === 24 || x === 76 ? 63 : 65} r="1.7" fill="#161924" stroke="none" />)}
      <circle cx="50" cy="23" r="1.7" fill="#161924" stroke="none" />
      <circle cx="50" cy="44" r="1.7" fill="#161924" stroke="none" />
    </>,
  ),
  item(
    'roman-helm',
    'Roman helmet',
    'Armor',
    'A classical helmet is admitted as an artifact-based Society charge.',
    source.helm,
    <>
      <path d="M23 49Q18 24 45 21t29 26l14 9-23 8-8 25H37l-8-25-12-8Z" />
      <path d="M31 25V12q27-12 48 7l-8 13Q48 22 31 25Z" fill="#c83b37" />
      <path d="M24 49h47M34 58l8 24h9l7-24" fill="none" />
      <path d="M37 14v10m10-11v11m10-9v10m10-7v10" fill="none" />
    </>,
  ),
  item(
    'cuirass',
    'Cuirass',
    'Armor',
    'The front-facing torso armor includes overlapping protection at the hips.',
    'https://mistholme.com/dictionary/cuirass/',
    <>
      <path d="M25 15l14-5q11 12 22 0l14 5-7 22 7 29-8 24H33l-8-24 7-29Z" />
      <path d="M50 23v39M30 58q20 9 40 0M28 68q22 10 44 0M30 78q20 10 40 0" fill="none" />
      <path d="M32 17l-3 16m39-16 3 16" fill="none" strokeWidth="4" />
    </>,
  ),
  item(
    'camail',
    'Camail',
    'Armor',
    'This mail neck curtain appears independently as a historical badge.',
    'https://mistholme.com/dictionary/camail/',
    <>
      <path d="M34 21h32l8 20 16 9-9 34H19L10 50l16-9Z" />
      <ellipse cx="50" cy="23" rx="16" ry="7" fill="#161924" />
      <path
        d="M22 52q5 8 10 0t10 0 10 0 10 0 10 0M18 63q5 8 10 0t10 0 10 0 10 0 10 0 10 0M24 74q5 8 10 0t10 0 10 0 10 0 10 0M34 36q5 8 10 0t10 0 10 0"
        fill="none"
      />
    </>,
  ),
  item(
    'vambrace',
    'Vambrace',
    'Armor',
    'The forearm guard is an upright Society charge based on surviving armor.',
    source.wrist,
    <>
      <path d="M31 13q19-8 38 0l-6 69q-13 14-26 0Z" />
      <path d="M31 24q19 8 38 0M34 60q16 8 32 0M36 74q14 8 28 0M50 28v32" fill="none" />
      <path d="M62 34h12v9H63m-3 22h12v9H60" fill="#c83b37" />
    </>,
  ),
  item(
    'elbow-guard',
    'Coudiere',
    'Armor',
    'The pointed elbow defense is documented as a separate armorial badge.',
    source.wrist,
    <>
      <path d="M28 24q17-12 37 0l-9 17 29 13-29 15 9 15q-20 10-37-1l10-24-21-7 21-7Z" />
      <ellipse cx="49" cy="54" rx="18" ry="15" />
      <path d="M27 27l30 4M27 79l30-4M65 53h13" fill="none" />
      <circle cx="49" cy="54" r="5" fill="#f5c34a" />
    </>,
  ),
  item(
    'lymphad',
    'Lymphad',
    'Ships',
    'The heraldic galley has a furled sail and working oars.',
    'https://mistholme.com/dictionary/ship/',
    <>
      <path d="M47 10H52V69H47Z" />
      <path d="M52 11H75L68 17L75 23H52Z" fill="#c83b37" />
      <path d="M24 31L17 65M76 31L84 65M49 26L29 66M50 26L70 66" fill="none" strokeWidth="1.4" />
      <path d="M21 29Q49 24 79 29V36Q49 43 21 36Z" fill="#fff5d9" />
      <path d="M29 28L31 38M41 27L43 39M55 27L57 39M68 28L70 38M25 33Q49 30 75 33" fill="none" strokeWidth="1.3" />
      <path d="M10 54L22 66H78L90 54L84 77Q80 84 70 84H30Q20 83 16 74Z" />
      <path d="M11 55H25V62H15ZM75 55H89L85 62H75Z" />
      <path d="M23 71H78M28 78H74" fill="none" />
      {[33, 47, 61, 75].map((x) => <path key={x} d={`M${x} 70L${x+3} 72L${x-7} 89L${x-9} 94L${x-14} 92L${x-11} 87Z`} />)}
      {[33, 47, 61, 75].map((x) => <circle key={x} cx={x+1} cy="72" r="2" />)}
    </>,
  ),
  item(
    'dhow',
    'Dhow',
    'Ships',
    'A large triangular sail distinguishes this Society vessel.',
    source.sea,
    <>
      <path d="M10 69q38 7 78-6L74 86H27Z" />
      <path d="M44 12v57M18 18l65 43" fill="none" strokeWidth="3" />
      <path d="M22 21l57 38-48 2Z" fill="#fff5d9" />
      <path d="M36 28l-2 26m14-17-8 19M26 78h49" fill="none" />
    </>,
  ),
  item(
    'gondola',
    'Gondola',
    'Ships',
    'The shallow Venetian boat has prominently raised ends.',
    'https://mistholme.com/dictionary/ship/',
    <>
      <path d="M12 56Q34 71 77 56L89 38L90 49L82 69Q52 88 22 72Z" />
      <path d="M29 59L33 44Q46 34 61 44L68 59Z" fill="#c83b37" />
      <path d="M36 44V60M58 44L61 60M33 48H62" fill="none" />
      <path d="M7 44L14 48L22 63Q50 77 80 62L85 48H91L85 70Q53 89 21 75L11 60Z" />
      <path d="M84 50L86 31L80 24L87 20L94 26L91 50ZM86 32H77V36H86M85 40H77V44H85" />
      <path d="M21 68Q48 81 79 67M66 58L71 49L74 53" fill="none" />
      <path d="M72 49L75 51L39 88L32 94L28 90L36 83Z" fill="#fff5d9" />
    </>,
  ),
  item(
    'coracle',
    'Coracle',
    'Ships',
    'The hide-covered round boat differs from planked sailing vessels.',
    source.sea,
    <>
      <ellipse cx="50" cy="54" rx="39" ry="28" />
      <ellipse cx="50" cy="45" rx="34" ry="19" fill="#205498" />
      <path
        d="M20 42q30 31 60 0M26 31q24 31 48 0M33 29v32m17-35v38m17-35v32M28 71l4 5m13 1 5 4m13-6 6-3"
        fill="none"
      />
      <path d="M39 14l5-4 36 69-8 7-8-17Z" fill="#fff5d9" />
    </>,
  ),
  item(
    'ark',
    'Ark',
    'Ships',
    'A roofed structure stands on a mastless hull in the heraldic ark.',
    source.sea,
    <>
      <path d="M12 64h76L75 87H26Z" />
      <path d="M25 62V35l25-19 25 19v27Z" />
      <path d="M17 37l33-25 33 25Z" fill="#c83b37" />
      <path d="M32 39h9v12h-9Zm27 0h9v12h-9Z" fill="#205498" />
      <path d="M46 45h9v17h-9ZM20 71h59M26 79h48" fill="none" />
    </>,
  ),
  item(
    'trireme',
    'Trireme',
    'Ships',
    'This Society warship is identified by three rows of oars.',
    source.sea,
    <>
      <path d="M12 35h72l5 22-13 13H23L10 53Z" />
      <path d="M15 43h65M17 51h63M21 59h55" fill="none" />
      <path
        d="M26 40l-12 24m24-24L26 64m24-24L38 64m24-24L50 64m24-24L62 64M32 49L20 76m24-27L32 76m24-27L44 76m24-27L56 76M38 58L26 87m24-29L38 87m24-29L50 87"
        fill="none"
        strokeWidth="2.7"
      />
      <path d="M80 35l-4-14h10v25" fill="#c83b37" />
    </>,
  ),
  item(
    'hulk',
    'Dismasted hulk',
    'Ships',
    'The bare hull lacks the mast, sail and oars of a lymphad.',
    source.sea,
    <>
      <path d="M11 32l14 14h49l15-14-9 45q-29 20-60 0Z" />
      <path d="M19 49q31 12 63 0M20 61q30 12 60 0M22 73q29 10 57 0M34 50v30m30-30v30" fill="none" />
      <path d="M12 32l5 9m71-9-5 9" fill="none" strokeWidth="4" />
    </>,
  ),
  item(
    'oar',
    'Oar',
    'Maritime',
    'The broad blade points upward when the oar is an independent charge.',
    source.sea,
    <>
      <path d="M40 10q10-5 20 0v35L54 57v34h-8V57l-6-12Z" />
      <path d="M50 14v39M46 81h8" fill="none" />
    </>,
  ),
  item(
    'rudder',
    'Rudder',
    'Maritime',
    'The steering blade is shown with hinge fittings and a tiller.',
    source.sea,
    <>
      <path d="M28 18h10v74H28Z" />
      <path d="M38 41h22l15 19-6 28H38Z" />
      <path d="M28 18H79v8H38Z" />
      <path d="M22 48h24v7H22Zm0 26h24v7H22Z" fill="#f5c34a" />
      <path d="M54 45v36m7-26 7 10" fill="none" />
    </>,
  ),
  item(
    'sail',
    'Sail on yardarm',
    'Maritime',
    'A triangular canvas hangs from the mast and sloping yard.',
    source.sea,
    <>
      <path d="M45 9h7v82h-7Z" />
      <path d="M15 19l71 44" fill="none" strokeWidth="5" />
      <path d="M18 22l64 39-58 12Z" fill="#fff5d9" />
      <path d="M30 31l3 32m11-25 1 22m13-14-1 12M38 91h22" fill="none" />
    </>,
  ),
  item(
    'grappling-iron',
    'Grappling iron',
    'Maritime',
    'Three flukes spread below the shaft of the ship-boarding hook.',
    'https://mistholme.com/dictionary/grappling-iron/',
    <>
      <circle cx="50" cy="16" r="8" fill="none" strokeWidth="5" />
      <path d="M47 25h6v39q20 4 24-21l-10 5 13-21 11 21-10-4q-1 36-28 33l-3 15-3-15q-27 3-28-33l-10 4 11-21 13 21-10-5q4 25 24 21Z" />
      <path d="M50 57v30" fill="none" />
    </>,
  ),
  item(
    'gondola-prow',
    'Gondola prow',
    'Maritime',
    'The shaped Venetian bow fitting appears separately in Society armory.',
    source.sea,
    <>
      <path d="M41 90V56L22 32l16-21h22l13 17-17-4-9 9 10 14h24v6H60v6h21v6H60v6h21v6H60v13Z" />
      <path d="M49 57v27M31 30l9 10" fill="none" />
    </>,
  ),
  item(
    'mariners-astrolabe',
    'Mariner astrolabe',
    'Maritime',
    'The navigation instrument has an open plate; medieval armorial use is unconfirmed.',
    source.sea,
    <>
      <circle cx="50" cy="14" r="6" fill="none" strokeWidth="3" />
      <circle cx="50" cy="55" r="35" fill="none" strokeWidth="7" />
      <path d="M50 20v70M16 55h68" fill="none" strokeWidth="5" />
      <path d="M25 77l50-44" fill="none" strokeWidth="6" />
      <circle cx="50" cy="55" r="5" fill="#c83b37" />
      <path d="M50 23v5m17 0-3 5m16 9-5 2M24 71l5-2m37 13-2-5M22 41l5 2" fill="none" />
    </>,
  ),
  item(
    'mural-coronet',
    'Mural coronet',
    'Regalia',
    'Battlements and masonry make this a wall-shaped coronet, not a grant of rank.',
    source.crown,
    <>
      <path d="M14 76V31h15v13h13V23h16v21h13V31h15v45Z" />
      <path d="M14 59h72M29 44v15m21-15v15m21-15v15M25 59v17m25-17v17m25-17v17" fill="none" />
      <path d="M12 76h76v8H12Z" />
    </>,
  ),
  item(
    'vallary-crown',
    'Crown vallary',
    'Regalia',
    'The pointed projections resemble a defensive palisade.',
    source.crown,
    <>
      <path d="M16 72V32l9-14 9 14v28h8V24l8-15 8 15v36h8V32l9-14 9 14v40Z" />
      <path d="M13 69h74v16H13Z" />
      <path d="M25 34v35m25-43v43m25-35v35M14 77h72" fill="none" />
    </>,
  ),
  item(
    'eastern-crown',
    'Eastern crown',
    'Regalia',
    'Long triangular rays distinguish the antique crown from a rounded coronet.',
    source.crown,
    <>
      <path d="M19 75L10 25l22 29 1-41 17 37 17-37 1 41 22-29-9 50Z" />
      <path d="M18 72h64v13H18Z" />
      <path d="M24 78h52" fill="none" />
      <path d="M45 73l5 5-5 5-5-5Zm21 0 5 5-5 5-5-5Z" fill="#c83b37" />
    </>,
  ),
  item(
    'pearled-coronet',
    'Pearled coronet',
    'Regalia',
    'Pearls on upright stems characterize a rank-associated coronet form.',
    source.crown,
    <>
      <path d="M19 77l-4-34h9l8 23 5-30h9l4 31 5-31h9l5 30 8-23h9l-5 34Z" />
      <circle cx="19" cy="37" r="7" fill="#fff5d9" />
      <circle cx="41" cy="28" r="8" fill="#fff5d9" />
      <circle cx="60" cy="28" r="8" fill="#fff5d9" />
      <circle cx="81" cy="37" r="7" fill="#fff5d9" />
      <path d="M17 74h66v12H17Z" />
      <path d="M26 80h48" fill="none" />
    </>,
  ),
  item(
    'ducal-coronet',
    'Ducal coronet',
    'Regalia',
    'Trilobed ornaments decorate this coronet; their use can imply regulated rank.',
    source.crown,
    <>
      <path d="M17 75L12 49q-10-10 0-15 6-2 9 7 6-7 12-2 7 7-7 17l12 11 7-16q-22-11-13-21 6-6 12 1-1-19 7-19t7 19q6-7 12-1 9 10-13 21l7 16 12-11q-14-10-7-17 6-5 12 2 3-9 9-7 10 5 0 15l-5 26Z" />
      <path d="M16 73h68v13H16Z" />
      <path d="M42 79h16" fill="none" />
      <circle cx="28" cy="79" r="3" fill="#c83b37" />
      <circle cx="72" cy="79" r="3" fill="#205498" />
    </>,
  ),
  item(
    'saddle',
    'Tournament saddle',
    'Equestrian',
    'High supporting ends characterize the medieval riding seat shown as a charge.',
    source.horse,
    <>
      <path d="M18 19h11l6 29q15 12 30-1l6-24h12v39q-7 16-31 16T17 62Z" />
      <path d="M25 60q27 25 50-1l7 24q-31 16-63 0Z" fill="#c83b37" />
      <path d="M30 55q22 17 42 0M23 25l3 25m49-20-3 20" fill="none" />
    </>,
  ),
  item(
    'stirrup',
    'Leathered stirrup',
    'Equestrian',
    'The flat footrest hangs below a short leather strap.',
    'https://mistholme.com/dictionary/stirrup/',
    <>
      <path d="M43 9h14v32H43Z" fill="#c83b37" />
      <path d="M39 36h22l18 46H21Z" fill="none" strokeWidth="7" />
      <path d="M19 80h62v10H19Z" />
      <path d="M28 85h44M48 14v17" fill="none" />
    </>,
  ),
  item(
    'roweled-spur',
    'Roweled spur',
    'Equestrian',
    'A toothed wheel is attached to the curved heel frame.',
    source.horse,
    <>
      <path d="M25 83V53q0-21 25-21t25 21v30H65V54q0-12-15-12T35 54v29Z" />
      <path d="M46 34V24h8v10Z" />
      <path d="M50 7l4 7 8-1-4 7 4 7-8-1-4 7-4-7-8 1 4-7-4-7 8 1Z" fill="#f5c34a" />
      <path d="M20 78h20v12H20Zm40 0h20v12H60Z" fill="#c83b37" />
    </>,
  ),
  item(
    'snaffle-bit',
    'Jointed snaffle bit',
    'Equestrian',
    'Two mouthpiece arms meet at a joint between the rein fittings.',
    source.horse,
    <>
      <ellipse cx="18" cy="50" rx="10" ry="18" fill="none" strokeWidth="5" />
      <ellipse cx="82" cy="50" rx="10" ry="18" fill="none" strokeWidth="5" />
      <path d="M25 27v46m50-46v46M27 50l20 12 6-5 20-7" fill="none" strokeWidth="7" />
      <circle cx="50" cy="60" r="5" fill="#f5c34a" />
    </>,
  ),
  item(
    'chamfron',
    'Chamfron',
    'Equestrian',
    'This front-facing plate protects the head of a horse.',
    'https://mistholme.com/dictionary/chamfron/',
    <>
      <path d="M26 10l14 16h20l14-16 5 29-13 16-5 35H39l-5-35-13-16Z" />
      <path d="M30 36l11 5-4 9-10-6Zm40 0-11 5 4 9 10-6Z" fill="#161924" />
      <path d="M50 30v48M40 79h20" fill="none" />
      <circle cx="44" cy="83" r="2" fill="#161924" />
      <circle cx="56" cy="83" r="2" fill="#161924" />
    </>,
  ),
  item(
    'hames',
    'Pair of hames',
    'Equestrian',
    'The two curved horse-collar pieces are documented as an independent badge.',
    'https://mistholme.com/page/3/?type=clothing-jewelry',
    <>
      <path d="M39 13q-28 28-16 62l15 15 6-7-12-13q-8-23 15-51Z" />
      <path d="M61 13q28 28 16 62L62 90l-6-7 12-13q8-23-15-51Z" />
      <path d="M39 14h22M35 78h30" fill="none" strokeWidth="4" />
      <circle cx="42" cy="14" r="6" fill="#f5c34a" />
      <circle cx="58" cy="14" r="6" fill="#f5c34a" />
    </>,
  ),
  item(
    'civic-mace',
    'Civic mace',
    'Regalia',
    'A richly ornamented mace serves as an emblem of secular office.',
    source.mace,
    <>
      <path d="M45 42h10v48H45Z" />
      <path d="M31 22h38l-5 21H36Z" />
      <path d="M31 22V12l11 7 8-11 8 11 11-7v10Z" />
      <path d="M37 43h26v8H37ZM40 81h20v9H40Z" fill="#f5c34a" />
      <path d="M40 25v12m10-12v12m10-12v12M46 58h8m-8 8h8m-8 8h8" fill="none" />
    </>,
  ),
  item(
    'scabbard',
    'Empty scabbard',
    'Weapons',
    'The empty sword sheath points down, with its mouth and chape visible.',
    source.gear,
    <>
      <path d="M37 10h26l-6 71-7 11-7-11Z" />
      <path d="M35 10h30v13H35ZM42 73h16l-1 8-7 11-7-11Z" fill="#f5c34a" />
      <path d="M40 31h20m-20 9h19M49 27v42" fill="none" />
      <path d="M38 29h-7v14h7" fill="none" strokeWidth="3" />
    </>,
  ),
  item(
    'boar-spear',
    'Boar spear',
    'Polearms',
    'A transverse stop sits below the broad spearhead.',
    source.gear,
    <>
      {haft}
      <path d="M50 8L63 29 50 47 37 29Z" />
      <path d="M29 50h42v6H29Z" />
      <path d="M50 16v24" fill="none" />
    </>,
  ),
  item(
    'tilting-lance',
    'Tilting lance',
    'Equestrian',
    'The tournament spear carries a flared hand guard above the grip.',
    source.gear,
    <>
      <path d="M50 7L56 66H44Z" />
      <path d="M42 62h16l15 14H27Z" />
      <path d="M44 76h12v15H44Z" fill="#c83b37" />
      <path d="M47 21h7m-6 11h7m-7 11h8m-9 11h10M44 82h12m-12 5h12" fill="none" />
    </>,
  ),
  item(
    'banner',
    'Square banner',
    'Standards',
    'The rectangular flag hangs from a staff as an independent heraldic charge.',
    'https://mistholme.com/dictionary/flag/',
    <>
      <path d="M77 9h6v82h-6Z" />
      <path d="M77 20Q46 7 17 23v44q29-16 60-3Z" />
      <path d="M67 21v41M27 27v32" fill="none" />
      <path d="M17 29q29-16 60-3v8q-31-13-60 3Z" fill="#c83b37" />
      <path d="M72 91h16" fill="none" strokeWidth="4" />
    </>,
  ),
  item(
    'gonfanon',
    'Gonfanon',
    'Standards',
    'Two suspension ropes support the upper corners of the hanging cloth.',
    'https://mistholme.com/dictionary/flag/',
    <>
      <path d="M24 31Q25 12 42 10m34 21Q75 12 58 10" fill="none" strokeWidth="3" />
      <path d="M20 29h60v52L65 91V74l-15 17-15-17v17L20 81Z" />
      <path d="M20 29h60v11H20Z" fill="#c83b37" />
      <path d="M29 45v21m42-21v21M40 45v22m20-22v22" fill="none" />
    </>,
  ),
  item(
    'vexillum',
    'Roman vexillum',
    'Standards',
    'A transverse bar supports the cloth of this Roman military standard.',
    'https://mistholme.com/dictionary/flag/',
    <>
      <path d="M47 17h6v75h-6Z" />
      <path d="M21 25h58v7H21Z" fill="#f5c34a" />
      <path d="M27 32h46v41H27Z" />
      <path d="M27 73h46v8H27Z" fill="#c83b37" />
      <path d="M31 81v6m8-6v6m8-6v6m8-6v6m8-6v6m7-6v6M33 39h34v27H33Z" fill="none" />
      <path d="M50 7l7 7-7 7-7-7Z" fill="#f5c34a" />
    </>,
  ),
  item(
    'wyn',
    'Wyn vane',
    'Standards',
    'A rigid triangular vane is used as a canting heraldic charge.',
    'https://mistholme.com/dictionary/flag/',
    <>
      <path d="M73 12h7v80h-7Z" />
      <path d="M73 23L10 45l63 22Z" />
      <path d="M68 31L28 45l40 14Z" fill="#c83b37" />
      <path d="M73 13l3-6 4 6M66 91h21" fill="none" strokeWidth="3" />
    </>,
  ),
];
