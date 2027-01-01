/**
 * Draws tools, clothing, vessels, buildings and household objects on a 100 × 100 grid.
 * SymbolArt supplies the tincture and outline. An inset keeps the outer stroke in bounds.
 * Each craft-* entry combines the SVG drawing with its label, category and field note.
 * See src/README.md for the charge library and export workflow.
 */
import type { ReactNode } from 'react';

type CraftCharge = {
  id: string;
  name: string;
  category: string;
  note: string;
  source: string;
  art: ReactNode;
};
const charge = (
  id: string,
  name: string,
  category: string,
  source: string,
  note: string,
  art: ReactNode,
): CraftCharge => ({
  id: `craft-${id}`,
  name,
  category,
  note,
  source: `https://mistholme.com/dictionary/${source}/`,
  art: <g transform="translate(3 3) scale(.94)">{art}</g>,
});

export const craft: CraftCharge[] = [
  charge(
    'adze',
    'Woodworker’s adze',
    'Craft tools',
    'adze',
    'A timber-dressing tool with a transverse hooked blade, shown head upward in Society armory.',
    <g>
      <path d="M53 27L63 28L55 90H44Z" />
      <path d="M20 20Q43 11 75 22L79 35L65 47L52 43L60 30Q40 25 20 31Z" />
      <path d="M24 24Q43 18 69 26M48 78L56 79" fill="none" />
      <path d="M65 30L73 36L64 43L58 40Z" fill="#fff5d9" />
    </g>,
  ),
  charge(
    'chisel',
    'Wood chisel',
    'Craft tools',
    'chisel',
    'The handled wood chisel occurs in medieval arms and is shown with its cutting edge upward.',
    <g>
      <path d="M32 10H68L61 51H39Z" />
      <path d="M32 10H68L65 19H35Z" fill="#fff5d9" />
      <path d="M43 51H57V61H43Z" fill="#f5c34a" />
      <path d="M39 61Q50 57 61 61L59 86Q50 94 41 86Z" />
      <path d="M45 24V43M47 67V84M54 67V84" fill="none" />
    </g>,
  ),
  charge(
    'drawknife',
    'Carpenter’s drawknife',
    'Craft tools',
    'drawknife',
    'A two-handled shaving blade used as a charge by von Schaben, with its edge toward the base.',
    <g>
      <path d="M14 30Q50 18 86 30L81 44Q50 39 19 44Z" />
      <path d="M20 35Q50 28 80 35" fill="none" />
      <path d="M20 44L18 60H28L30 42M70 42L72 60H82L80 44" />
      <path d="M14 59H31L29 83Q22 88 15 82ZM69 59H86L85 82Q78 88 71 83Z" />
      <path d="M19 66V79M77 66V79" fill="none" />
    </g>,
  ),
  charge(
    'float',
    'Bowyer’s float',
    'Craft tools',
    'float',
    'A multi-bladed wood-shaving tool appears in the Bowyers’ arms, with its handle uppermost.',
    <g>
      <path d="M43 10Q50 6 57 10L55 33H45Z" />
      <path d="M35 33H65L71 83H29Z" />
      <path d="M32 83H68V90H32Z" fill="#f5c34a" />
      <path d="M38 39L35 78M44 39L42 78M50 39V78M56 39L58 78M62 39L65 78" fill="none" />
      <path d="M44 25H56M35 48H65M33 65H67" fill="none" />
    </g>,
  ),
  charge(
    'mallet',
    'Craftsman’s mallet',
    'Craft tools',
    'hammer',
    'A blunt wooden mallet is a medieval canting charge, including the arms of Mailly.',
    <g>
      <path d="M44 35H56L59 89H41Z" />
      <path d="M18 13Q50 8 82 13L77 44Q50 49 23 44Z" />
      <path d="M26 14L30 44M74 14L70 44M45 18H59M47 28H66" fill="none" />
      <path d="M43 78H57V85H43Z" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'plane',
    'Block plane',
    'Craft tools',
    'plane',
    'A carpenter’s plane appears as the badge of John the Fearless, shown in side profile.',
    <g>
      <path d="M10 62H90L83 81H15Z" />
      <path d="M12 73H86M24 62V81M75 62V81" fill="none" />
      <path d="M18 62V42Q10 35 18 25Q26 18 33 26L29 34Q21 31 24 39L34 62Z" />
      <path d="M44 62L55 28L65 32L58 62Z" fill="#fff5d9" />
      <path d="M64 62L70 47Q76 43 80 49L79 62Z" />
      <path d="M51 50L60 53M40 69H68" fill="none" />
    </g>,
  ),
  charge(
    'frame-saw',
    'Frame saw',
    'Craft tools',
    'saw',
    'The heraldic frame saw is normally horizontal with its toothed cutting edge downward.',
    <g>
      <path d="M16 18H25V82H16ZM75 18H84V82H75Z" />
      <path d="M25 29H75V37H25Z" />
      <path
        d="M25 65H75V74L70 79L65 74L60 79L55 74L50 79L45 74L40 79L35 74L30 79L25 74Z"
        fill="#fff5d9"
      />
      <path d="M25 18H75M50 12V25M11 45H89" fill="none" />
      <path d="M12 43H28V51H12M72 43H88V51H72" />
    </g>,
  ),
  charge(
    'nail',
    'Tiler’s nail',
    'Craft tools',
    'nail',
    'A construction nail is blazoned point downward; medieval heraldry includes nails of several head shapes.',
    <g>
      <path d="M31 12H69L64 26H36Z" />
      <path d="M41 26H59L54 74L50 91L46 74Z" />
      <path d="M37 18H63M49 31L48 67" fill="none" />
      <path d="M50 30H58L53 74L50 86Z" fill="#fff5d9" stroke="none" />
    </g>,
  ),
  charge(
    'square',
    'Carpenter’s square',
    'Craft tools',
    'square-carpenters',
    'The L-shaped measuring square occurs in arms with one arm vertical and the other horizontal.',
    <g>
      <path d="M15 12H32V69H87V87H15Z" />
      <path
        d="M22 20H31M22 30H27M22 40H31M22 50H27M22 60H31M39 78V86M49 82V86M59 78V86M69 82V86M79 78V86"
        fill="none"
      />
      <path d="M22 70V79H30" fill="none" />
    </g>,
  ),
  charge(
    'anvil',
    'Blacksmith’s anvil',
    'Craft tools',
    'anvil',
    'The smith’s anvil is a documented period object and heraldic charge, with its horn extending sideways.',
    <g>
      <path d="M9 28H91V40H75Q65 42 64 55V67L80 77V86H30V77L43 66V54L36 43Q16 43 9 28Z" />
      <path d="M11 29H90M38 39H74M43 64H64M35 78H75" fill="none" />
      <path d="M75 29H83V35H75Z" fill="#205498" />
      <path d="M48 48L48 63M54 47V62" fill="none" />
    </g>,
  ),
  charge(
    'graver',
    'Engraver’s graver',
    'Craft tools',
    'graver',
    'This metal-engraving tool is accepted in Society armory as a period artifact, here point downward.',
    <g>
      <path d="M26 24Q26 9 50 9Q74 9 74 24L63 40H37Z" />
      <path d="M39 38H61V47H39Z" fill="#f5c34a" />
      <path d="M45 47H55L61 78L50 92L43 79Z" />
      <path d="M34 23Q50 15 66 23M41 28L38 35M59 28L62 35M50 49L55 78L50 86" fill="none" />
    </g>,
  ),
  charge(
    'punch',
    'Coiner’s punch',
    'Craft tools',
    'punch',
    'A steel punch used to stamp coins is accepted in Society armory from evidence of the historical tool.',
    <g>
      <path d="M34 12H66L62 26H38Z" />
      <path d="M39 26H61L58 68L65 81V89H35V81L42 68Z" />
      <path d="M39 21H61M44 32L45 63M56 32L55 63M39 81H61M43 73H57" fill="none" />
      <path d="M38 84H62V89H38Z" fill="#fff5d9" />
    </g>,
  ),
  charge(
    'tongs',
    'Smith’s tongs',
    'Craft tools',
    'tongs',
    'Smith’s tongs are found in medieval canting arms, normally with the long handles downward.',
    <g>
      <path d="M21 11L34 12L35 28L50 44L58 53L77 85L68 91L46 56L25 34Z" />
      <path d="M79 11L66 12L65 28L50 44L42 53L23 85L32 91L54 56L75 34Z" />
      <circle cx="50" cy="49" r="6" fill="#f5c34a" />
      <path d="M27 17L30 29M73 17L70 29M30 82L43 61M70 82L57 61" fill="none" />
    </g>,
  ),
  charge(
    'broach',
    'Embroiderer’s broach',
    'Textile tools',
    'broach-embroiderers',
    'The Broderers’ charge combines a bodkin and spindle, with a forked end at the top.',
    <g>
      <path d="M40 9L46 21L50 15L54 21L60 9L57 37H43Z" />
      <path d="M43 37Q29 49 36 68Q50 77 64 68Q71 49 57 37Z" />
      <path d="M45 72H55L50 92Z" />
      <path d="M37 45L63 55M35 53L64 63M37 62L57 70M41 39L62 47" fill="none" />
      <path d="M43 32H57" fill="none" />
    </g>,
  ),
  charge(
    'drop-spindle',
    'Threaded drop-spindle',
    'Textile tools',
    'drop-spindle',
    'The historical spindle charge carries an oval load of thread above a small whorl.',
    <g>
      <path d="M47 9H53V89L50 94L47 89Z" />
      <path d="M50 24Q72 28 66 55Q62 68 50 72Q38 68 34 55Q28 28 50 24Z" />
      <path d="M31 75H69L65 83H35Z" />
      <path d="M38 32L65 43M34 42L65 55M36 53L60 64M42 28L61 35M40 63L53 69" fill="none" />
      <path d="M50 10Q67 13 69 26" fill="none" />
    </g>,
  ),
  charge(
    'hempbreak',
    'Hempbreak',
    'Textile tools',
    'hempbreak',
    'A hinged flax-crushing tool appears in the badge of Bray and other period armory.',
    <g>
      <path d="M16 60H83V70H16Z" />
      <path d="M22 70H31L27 91H18ZM69 70H78L83 91H74Z" />
      <path d="M19 56L78 17L84 25L73 32L74 40L64 39L65 47L55 46L56 54L46 53L47 61L37 60L31 65Z" />
      <path d="M18 57H30V70H18Z" />
      <circle cx="24" cy="63" r="3" fill="#f5c34a" />
      <path d="M39 66H75M27 54L75 24" fill="none" />
    </g>,
  ),
  charge(
    'loom',
    'Weaver’s harness loom',
    'Textile tools',
    'loom',
    'A foot-operated harness loom is accepted in Society armory from Renaissance depictions of weaving.',
    <g>
      <path d="M15 13H23V90H15ZM77 13H85V90H77ZM23 16H77V24H23ZM23 73H77V81H23Z" />
      <path d="M28 30H72V64H28Z" fill="#fff5d9" />
      <path d="M35 25V64M42 25V64M49 25V64M56 25V64M63 25V64M28 39H72M28 47H72M28 55H72" fill="none" />
      <path d="M24 62H76V69H24Z" />
      <path d="M40 81L34 90H46L50 81M57 81L53 90H64L68 81" />
      <path d="M10 31H21M79 31H90" fill="none" />
    </g>,
  ),
  charge(
    'shears',
    'Spring shears',
    'Textile tools',
    'shears-scissors',
    'Medieval shears join their opposing blades by a spring, here with the blades open downward.',
    <g>
      <path d="M27 46V29Q27 8 50 8Q73 8 73 29V46H64V29Q64 17 50 17Q36 17 36 29V46Z" />
      <path d="M27 42H38L46 87L18 92ZM62 42H73L82 92L54 87Z" />
      <path d="M30 49L25 81M70 49L75 81M38 34Q50 27 62 34" fill="none" />
      <path d="M38 47L45 86L39 82M62 47L55 86L61 82" fill="#fff5d9" />
    </g>,
  ),
  charge(
    'scissors',
    'Tailor’s scissors',
    'Textile tools',
    'shears-scissors',
    'Pivoted scissors occur in medieval tailors’ arms and are shown with the blades open upward.',
    <g>
      <path d="M26 9L49 43L57 57L46 63L35 39ZM74 9L51 43L43 57L54 63L65 39Z" />
      <path d="M44 55L38 67Q22 59 16 74Q10 90 27 93Q42 94 44 79L53 62ZM56 55L62 67Q78 59 84 74Q90 90 73 93Q58 94 56 79L47 62Z" />
      <ellipse cx="28" cy="79" rx="7" ry="8" fill="#fff5d9" />
      <ellipse cx="72" cy="79" rx="7" ry="8" fill="#fff5d9" />
      <circle cx="50" cy="55" r="4" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'wool-comb',
    'Wool comb',
    'Textile tools',
    'comb',
    'The rake-like wool comb, used to prepare fibers for spinning, occurs in the arms of Bromley.',
    <g>
      <path d="M18 12H24V39H29V12H35V39H40V12H46V39H51V12H57V39H62V12H68V39H73V12H79V49H18Z" />
      <path d="M43 49H55V64H43Z" />
      <path d="M39 64H59L57 88Q49 95 41 88Z" />
      <path d="M22 44H75M46 70V85M53 70V85" fill="none" />
    </g>,
  ),
  charge(
    'needle',
    'Threaded sewing needle',
    'Textile tools',
    'needle',
    'A sewing needle can appear threaded in arms and normally points toward the base.',
    <g>
      <path d="M43 19Q50 5 57 19L54 68L50 92L46 68Z" />
      <path d="M49 20H52V33H49Z" fill="#fff5d9" />
      <path
        d="M51 25C78 17 89 35 80 52C72 67 17 43 18 68C19 81 34 86 41 77"
        fill="none"
        stroke="#c83b37"
        strokeWidth="4"
      />
      <path d="M48 43L49 71" fill="none" />
    </g>,
  ),
  charge(
    'shuttle',
    'Weaver’s shuttle',
    'Textile tools',
    'shuttle-weavers',
    'The boat-shaped shuttle carries weft thread and is normally displayed horizontally in heraldry.',
    <g>
      <path d="M7 50Q26 23 50 27Q74 23 93 50Q74 77 50 73Q26 77 7 50Z" />
      <path d="M24 50Q33 36 50 38Q67 36 76 50Q67 64 50 62Q33 64 24 50Z" fill="#fff5d9" />
      <path d="M39 39H61V61H39Z" />
      <path d="M44 39V61M49 39V61M54 39V61M59 40V60M14 50H23M77 50H86" fill="none" />
    </g>,
  ),
  charge(
    'spool',
    'Spool of thread',
    'Textile tools',
    'spool-thread',
    'The flanged thread bobbin is accepted in Society armory from a sixteenth-century spinning scene.',
    <g>
      <path d="M28 21H72V79H28Z" />
      <path d="M20 12H80V25H20ZM20 76H80V89H20Z" />
      <path d="M29 29L71 42M29 39L71 52M29 49L71 62M29 59L71 72M43 26L71 35M29 69L49 76" fill="none" />
      <path d="M72 67Q90 68 86 86" fill="none" stroke="#c83b37" strokeWidth="3" />
    </g>,
  ),
  charge(
    'hayfork',
    'Hayfork',
    'Agricultural tools',
    'fork',
    'The agricultural fork occurs in canting arms and has its prongs directed upward.',
    <g>
      <path d="M47 49H55L58 91H44Z" />
      <path d="M22 9L29 12V34Q29 42 46 42V9H55V42Q72 42 72 34V12L79 9V36Q79 51 55 54H46Q22 51 22 36Z" />
      <path d="M46 61H56M45 81H57M50 18V35" fill="none" />
    </g>,
  ),
  charge(
    'harrow',
    'Field harrow',
    'Agricultural tools',
    'harrow',
    'The harrow is a medieval agricultural charge, normally with its towing loop uppermost.',
    <g>
      <path d="M43 16Q43 7 50 7Q57 7 57 16V25H43Z" fill="none" />
      <path d="M23 25H32V88H23ZM45 25H54V88H45ZM67 25H76V88H67Z" />
      <path d="M15 31H84V40H15ZM15 53H84V62H15ZM15 75H84V84H15Z" />
      <path
        d="M27 35L22 44M49 35L44 44M71 35L66 44M27 57L22 66M49 57L44 66M71 57L66 66M27 79L22 88M49 79L44 88M71 79L66 88"
        fill="none"
        stroke="#fff5d9"
        strokeWidth="3"
      />
    </g>,
  ),
  charge(
    'hoe',
    'Garden hoe',
    'Agricultural tools',
    'hoe',
    'The hoe’s transverse blade is a canting charge in German arms; this depiction places the blade below.',
    <g>
      <path d="M53 10H63L58 70L47 73Z" />
      <path d="M19 66L58 62L76 72L67 88L20 84Z" />
      <path d="M20 77L69 80L67 88L20 84Z" fill="#fff5d9" />
      <path d="M58 17L53 57M28 70L53 68" fill="none" />
    </g>,
  ),
  charge(
    'plough',
    'Plough',
    'Agricultural tools',
    'plough',
    'A period agricultural charge shown in profile, with its long handles toward the viewer’s right.',
    <g>
      <path d="M10 43H65L70 52H10Z" />
      <path d="M42 48L51 69L25 86H55L64 75L56 49Z" />
      <path d="M54 48L71 17H78L63 50ZM64 53L83 24H91L73 58Z" />
      <path d="M27 47V72M15 72H39" fill="none" />
      <circle cx="27" cy="72" r="13" />
      <circle cx="27" cy="72" r="4" fill="#f5c34a" />
      <path d="M27 59V68M27 76V85M14 72H23M31 72H40M52 69L57 75L38 82" fill="none" />
    </g>,
  ),
  charge(
    'pruning-hook',
    'Pruning hook',
    'Agricultural tools',
    'pruning-hook',
    'A long-handled curved pruning tool is documented as a charge in sixteenth-century arms.',
    <g>
      <path d="M49 43H59L55 91H45Z" />
      <path d="M49 47Q77 39 76 23Q73 10 56 14Q36 18 24 34Q31 9 54 7Q84 5 87 26Q89 49 59 58Z" />
      <path d="M59 21Q71 18 70 27Q67 37 54 42M49 72H56M48 83H55" fill="none" />
    </g>,
  ),
  charge(
    'rake',
    'Hay rake',
    'Agricultural tools',
    'rake',
    'The rake appears in medieval canting arms, with its long handle extending toward the base.',
    <g>
      <path d="M46 37H54V91H46Z" />
      <path d="M12 23H88V34H12Z" />
      <path d="M16 34H22V49H16ZM29 34H35V49H29ZM42 34H48V49H42ZM55 34H61V49H55ZM68 34H74V49H68ZM81 34H87V49H81Z" />
      <path d="M18 28H82M47 78H53" fill="none" />
    </g>,
  ),
  charge(
    'scythe',
    'Harvest scythe',
    'Agricultural tools',
    'scythe',
    'The scythe is an early heraldic farming tool with a curved blade uppermost and a bent shaft.',
    <g>
      <path d="M66 22H74L65 53L70 90H60L55 53Z" />
      <path d="M70 15Q35 8 10 43Q36 25 69 29L79 25Z" />
      <path d="M20 35Q42 19 66 22M59 58L43 54M64 77L79 73" fill="none" />
      <path d="M39 49L46 51L43 61L36 59ZM77 68L84 67L87 78L80 79Z" />
    </g>,
  ),
  charge(
    'sickle',
    'Reaping sickle',
    'Agricultural tools',
    'sickle',
    'A medieval reaping hook is usually shown with its crescent blade above the short grip.',
    <g>
      <path d="M35 60L48 64L41 90Q33 94 27 86Z" />
      <path d="M40 64Q81 57 82 31Q81 8 54 10Q31 11 22 30Q39 18 56 23Q68 27 63 40Q58 49 38 50Z" />
      <path d="M38 57Q65 52 71 38M34 70L42 73M32 79L39 82" fill="none" />
      <path d="M35 59L48 63L46 69L33 65Z" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'spade',
    'Digging spade',
    'Agricultural tools',
    'spade-shovel',
    'The pointed digging spade is a period charge, commonly reinforced along its cutting edge.',
    <g>
      <path d="M36 9H64V23Q62 35 54 35V59H46V35Q38 35 36 23Z" />
      <path d="M43 16H57V23Q57 28 50 28Q43 28 43 23Z" fill="#fff5d9" />
      <path d="M28 58H72L68 79L50 93L32 79Z" />
      <path d="M31 70L36 79L50 89L64 79L69 70M50 62V78" fill="none" />
    </g>,
  ),
  charge(
    'trowel',
    'Mason’s trowel',
    'Craft tools',
    'trowel',
    'The Plaisterers’ arms include a trowel, conventionally shown blade-on with its grip below.',
    <g>
      <path d="M50 8L77 50Q64 61 50 57Q36 61 23 50Z" />
      <path d="M50 19V49M31 49L45 53" fill="none" />
      <path d="M47 57H55V66H47Z" fill="#f5c34a" />
      <path d="M40 66H60L58 87Q50 93 42 87Z" />
      <path d="M46 73V85M54 73V85" fill="none" />
    </g>,
  ),
  charge(
    'brewers-scoop',
    'Brewer’s scoop',
    'Household',
    'brewers-scoop',
    'A sampling bucket on a long pole is a sixteenth-century charge, with the bucket above the shaft.',
    <g>
      <path d="M45 43H55V92H45Z" />
      <path d="M24 15H76L69 49Q50 57 31 49Z" />
      <path d="M24 15Q50 7 76 15Q50 25 24 15Z" fill="#fff5d9" />
      <path d="M30 28Q50 35 72 28M32 40Q50 47 70 40M38 23L41 48M61 23L58 48M46 80H54" fill="none" />
    </g>,
  ),
  charge(
    'frying-pan',
    'Frying pan',
    'Household',
    'frying-pan',
    'A shallow skillet occurs in medieval arms and is displayed with its handle downward.',
    <g>
      <path d="M44 57H56L59 86Q50 95 41 86Z" />
      <circle cx="50" cy="35" r="28" />
      <circle cx="50" cy="35" r="20" fill="none" />
      <path d="M36 22Q43 17 50 17M47 72V82M53 72V82" fill="none" />
      <circle cx="50" cy="87" r="2" fill="#fff5d9" />
    </g>,
  ),
  charge(
    'mash-rake',
    'Brewer’s mash rake',
    'Household',
    'mash-rake',
    'The cross-barred mash rake is accepted as a brewing-tool charge, associated with stirring the mash.',
    <g>
      <path d="M46 10H54V54H46Z" />
      <path d="M25 49H32V88H25ZM46 49H54V88H46ZM68 49H75V88H68Z" />
      <path d="M20 55H80V62H20ZM20 74H80V81H20Z" />
      <path d="M47 19H53M47 39H53M29 59H71M29 78H71" fill="none" />
    </g>,
  ),
  charge(
    'spoon',
    'Heraldic spoon',
    'Household',
    'spoon-ladle',
    'The spoon is a medieval canting charge, with its bowl uppermost and facing the viewer.',
    <g>
      <path d="M43 49H57L54 68L58 85Q50 96 42 85L46 68Z" />
      <path d="M50 8C17 9 18 56 50 55C82 56 83 9 50 8Z" />
      <path d="M50 16C30 17 29 45 50 47M48 61L50 78" fill="none" />
      <circle cx="50" cy="85" r="3" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'ladle',
    'Serving ladle',
    'Household',
    'spoon-ladle',
    'The long-handled ladle occurs in period canting arms, with its hooked handle uppermost.',
    <g>
      <path d="M48 67V24Q48 8 63 8Q78 8 77 23L69 25Q72 16 63 16Q57 16 57 25V69Z" />
      <path d="M19 65H79L74 81Q50 98 25 81Z" />
      <path d="M19 65Q49 55 79 65Q50 77 19 65Z" fill="#fff5d9" />
      <path d="M30 78Q48 87 66 78M52 29V58" fill="none" />
    </g>,
  ),
  charge(
    'strainer',
    'Long-handled strainer',
    'Household',
    'strainer',
    'A perforated cooking strainer is accepted in Society armory from a medieval manuscript depiction.',
    <g>
      <path d="M44 55H56V87Q50 95 44 87Z" />
      <circle cx="50" cy="35" r="28" />
      <circle cx="50" cy="35" r="21" fill="none" />
      <path
        d="M39 24H41M49 24H51M59 24H61M34 34H36M44 34H46M54 34H56M64 34H66M39 44H41M49 44H51M59 44H61M48 69H52M48 81H52"
        fill="none"
        strokeWidth="3"
      />
    </g>,
  ),
  charge(
    'sieve',
    'Miller’s sieve',
    'Household',
    'sieve',
    'The shallow sieve is a medieval canting charge, its perforated mesh used to identify the implement.',
    <g>
      <path d="M10 36H90V61Q89 80 50 80Q11 80 10 61Z" />
      <ellipse cx="50" cy="36" rx="40" ry="19" />
      <ellipse cx="50" cy="36" rx="31" ry="12" fill="#fff5d9" />
      <path
        d="M24 32H76M21 39H79M33 25V47M44 24V48M55 24V48M66 26V46M15 59Q50 77 85 59M28 55V69M72 55V69"
        fill="none"
      />
    </g>,
  ),
  charge(
    'pick',
    'Miner’s pick',
    'Craft tools',
    'pick',
    'The single-pointed pick occurs in medieval arms, with its point facing heraldic dexter.',
    <g>
      <path d="M52 32H62L57 91H46Z" />
      <path d="M10 35Q26 12 58 17L82 25L87 39L67 36L60 29Q34 26 10 35Z" />
      <path d="M22 28Q40 20 57 23M51 78H58M50 85H57M69 28L80 32" fill="none" />
    </g>,
  ),
  charge(
    'ladder',
    'Craft ladder',
    'Craft tools',
    'ladder',
    'A ladder is a medieval canting charge; its side rails and rungs are normally shown upright.',
    <g>
      <path d="M28 10H37L30 91H20ZM63 10H72L80 91H70Z" />
      <path d="M35 22H65V29H35ZM33 42H67V49H33ZM31 62H69V69H31ZM29 82H71V89H29Z" />
      <path d="M28 28H34M66 28H73M26 48H32M68 48H75M24 68H30M70 68H77" fill="none" />
    </g>,
  ),
  charge(
    'brush',
    'Haberdasher’s brush',
    'Craft tools',
    'brush',
    'The hand-brush appears in the Haberdashers’ arms, with its bristles directed upward.',
    <g>
      <path d="M19 14L26 10L32 14L38 10L44 14L50 10L56 14L62 10L68 14L74 10L81 14L75 49H25Z" />
      <path d="M25 46H75V59H25Z" fill="#f5c34a" />
      <path d="M30 59H70L59 70L57 88Q50 95 43 88L41 70Z" />
      <path d="M28 20L32 43M39 19L42 43M50 18V43M61 19L58 43M72 20L68 43M48 73V86" fill="none" />
    </g>,
  ),
  charge(
    'grozing-iron',
    'Glazier’s grozing iron',
    'Craft tools',
    'grozing-iron',
    'A notched iron for trimming glass occurs in the arms of Kaylewaye and of the Glaziers.',
    <g>
      <path d="M9 32H26L31 43H69L74 32H91V43H82V57H91V68H74L69 57H31L26 68H9V57H18V43H9Z" />
      <path d="M33 48H67V52H33Z" fill="#fff5d9" />
      <path d="M22 38V62M78 38V62" fill="none" />
    </g>,
  ),
  charge(
    'curriers-shave',
    'Currier’s shave',
    'Craft tools',
    'shave-curriers',
    'The Curriers’ arms show a two-handled hide-scraping blade, with its cutting edge downward.',
    <g>
      <path d="M21 30Q50 22 79 30V58Q50 72 21 58Z" />
      <path d="M21 52Q50 63 79 52V58Q50 72 21 58Z" fill="#fff5d9" />
      <path d="M9 26H21V55H9ZM79 26H91V55H79Z" />
      <path d="M15 32V49M85 32V49M30 35Q50 30 70 35" fill="none" />
    </g>,
  ),
  charge(
    'belt',
    'Buckled belt',
    'Clothing',
    'belt',
    'Leather belts occur in several medieval arrangements, including a loose loop suspended from the buckle.',
    <g>
      <path d="M21 17H34V59Q34 76 50 76Q66 76 66 59V20H79V60Q79 89 50 89Q21 89 21 60Z" />
      <path d="M18 9H38V31H18Z" fill="#f5c34a" />
      <path d="M24 15H32V25H24Z" fill="#fff5d9" />
      <path d="M28 21H40M72 33V36M72 43V46M72 53V56M29 61Q29 82 50 82Q71 82 72 65" fill="none" />
    </g>,
  ),
  charge(
    'breeches',
    'Pair of breeches',
    'Clothing',
    'breeches',
    'Breeches appear in the canting arms of van Abbenbroeke and are displayed from the front.',
    <g>
      <path d="M25 13H75L82 77L60 88L50 54L40 88L18 77Z" />
      <path d="M25 13H75V25H25Z" fill="#f5c34a" />
      <path d="M30 29L27 68M70 29L73 68M50 25V46M23 75L39 81M61 81L77 75" fill="none" />
      <path d="M43 16L57 23M57 16L43 23" fill="none" />
    </g>,
  ),
  charge(
    'chemise',
    'Linen chemise',
    'Clothing',
    'chemise',
    'The chemise is a shirtlike garment found as a sixteenth-century charge, shown facing forward.',
    <g>
      <path d="M36 14L23 20L8 46L23 55L33 42L27 90H73L67 42L77 55L92 46L77 20L64 14Q50 32 36 14Z" />
      <path
        d="M40 18Q50 33 60 18M34 39L38 29M66 39L62 29M39 51L36 82M61 51L64 82M29 83H71M14 40L27 48M73 48L86 40"
        fill="none"
      />
      <path d="M49 30V43" fill="none" />
    </g>,
  ),
  charge(
    'habit',
    'Monk’s habit',
    'Clothing',
    'habit-monks',
    'A hooded and girdled monastic robe is accepted in Society armory as a historical garment.',
    <g>
      <path d="M35 17Q50 5 65 17L71 29L90 53L76 65L66 48L73 90H27L34 48L24 65L10 53L29 29Z" />
      <path d="M35 17Q50 43 65 17L62 37L50 46L38 37Z" fill="#fff5d9" />
      <path d="M39 20Q50 12 61 20L50 35Z" />
      <path
        d="M32 55Q50 61 68 55M35 60L65 60M60 60L58 80M58 80L54 85M58 80L62 85M39 68L36 86M50 66V87M63 68L66 86"
        fill="none"
      />
    </g>,
  ),
  charge(
    'jester-cap',
    'Jester’s cap',
    'Clothing',
    'hat',
    'The bell-tipped fool’s cap is an accepted Society charge derived from historical headwear.',
    <g>
      <path d="M22 64Q16 39 12 30Q27 29 39 47Q40 19 50 12Q61 26 63 47Q76 29 88 30Q82 45 78 64Z" />
      <path d="M22 61H78V78Q50 88 22 78Z" fill="#c83b37" />
      <path d="M29 64L33 79M41 64L43 82M55 64L55 82M67 64L65 80" fill="none" />
      <circle cx="12" cy="27" r="5" fill="#f5c34a" />
      <circle cx="50" cy="11" r="5" fill="#f5c34a" />
      <circle cx="88" cy="27" r="5" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'hood',
    'Monk’s hood',
    'Clothing',
    'hood',
    'The enclosed monk’s hood is a documented charge, conventionally facing heraldic dexter.',
    <g>
      <path d="M28 19Q48 5 65 17Q80 32 72 55L89 77Q68 92 34 87L15 73L29 58L20 37Z" />
      <path d="M28 22Q45 18 51 34Q54 47 35 59L25 52Q33 39 28 22Z" fill="#fff5d9" />
      <path
        d="M50 17Q67 30 62 49M36 61Q48 65 62 61M30 70L23 75M43 70L40 82M56 70L59 84M68 69L76 80"
        fill="none"
      />
    </g>,
  ),
  charge(
    'hose',
    'Hose',
    'Clothing',
    'hose',
    'A single stocking or hose appears as a canting charge from the thirteenth century.',
    <g>
      <path d="M42 10H72L68 63Q71 75 65 86H17Q8 82 17 74L38 65Q44 42 42 10Z" />
      <path d="M42 10H72V22H43Z" fill="#f5c34a" />
      <path d="M50 28L49 58Q48 70 39 73M19 80H59M60 69L61 79" fill="none" />
    </g>,
  ),
  charge(
    'jerkin',
    'Sleeveless jerkin',
    'Clothing',
    'jerkin',
    'The fitted sleeveless jerkin is accepted in Society heraldry as a sixteenth-century garment.',
    <g>
      <path d="M34 11L46 17H54L66 11L79 28L69 42L73 88L50 81L27 88L31 42L21 28Z" />
      <path
        d="M34 11L40 31L50 23L60 31L66 11M50 26V81M31 65L47 62M53 62L69 65M32 39L36 56M68 39L64 56"
        fill="none"
      />
      <circle cx="55" cy="38" r="2" fill="#f5c34a" />
      <circle cx="55" cy="48" r="2" fill="#f5c34a" />
      <circle cx="55" cy="58" r="2" fill="#f5c34a" />
      <circle cx="55" cy="71" r="2" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'mantle',
    'Ceremonial mantle',
    'Clothing',
    'mantle',
    'The Merchant Taylors’ arms include a mantle, conventionally shown slightly open from the front.',
    <g>
      <path d="M32 17Q50 8 68 17L88 84Q70 95 50 84Q30 95 12 84Z" />
      <path d="M38 17L50 27L62 17L69 85L50 75L31 85Z" fill="#fff5d9" />
      <path d="M38 17L50 27L40 53L31 85M62 17L50 27L60 53L69 85" fill="none" />
      <path d="M33 33L20 78M67 33L80 78M47 28L39 62M53 28L61 62" fill="none" />
      <circle cx="46" cy="28" r="3" fill="#f5c34a" />
      <circle cx="54" cy="28" r="3" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'theatre-mask',
    'Theatrical mask',
    'Clothing',
    'mask',
    'A Greek comedy mask is accepted in Society armory and is shown face-on with exaggerated features.',
    <g>
      <path d="M17 15Q50 5 83 15L79 58Q70 83 50 92Q30 83 21 58Z" />
      <path d="M26 36Q37 26 45 37Q36 45 26 36ZM55 37Q63 26 74 36Q64 45 55 37Z" fill="#fff5d9" />
      <path d="M49 35L44 54L54 54M27 23L41 26M59 26L73 23" fill="none" />
      <path d="M29 61Q50 75 71 61Q64 85 50 83Q36 85 29 61Z" fill="#fff5d9" />
      <path d="M35 67Q50 76 65 67" fill="none" />
    </g>,
  ),
  charge(
    'maunch',
    'Maunch sleeve',
    'Clothing',
    'maunch',
    'The highly stylized sleeve is an ancient heraldic charge, with its wrist to dexter and elbow lowered.',
    <g>
      <path d="M11 23H29L36 39L50 33L61 10L81 16L91 80Q72 93 56 83L39 62L26 49L13 48Z" />
      <path
        d="M13 23H25L27 48H13ZM60 14L68 30Q76 21 81 16L79 71Q68 77 60 70L49 51L39 56"
        fill="#fff5d9"
      />
      <path d="M36 43L43 57M57 75L65 82M71 77L76 85" fill="none" />
    </g>,
  ),
  charge(
    'slipper',
    'Medieval slipper',
    'Clothing',
    'shoe',
    'The low shoe is a medieval canting charge and normally has its toe facing heraldic dexter.',
    <g>
      <path d="M10 66Q20 59 36 60L53 43L59 30L85 33L88 74Q62 85 15 80Q7 76 10 66Z" />
      <path d="M59 30Q56 49 77 53L85 33Z" fill="#fff5d9" />
      <path d="M12 73Q51 80 87 68M39 61L49 66M47 53L57 60M55 45L64 53" fill="none" />
    </g>,
  ),
  charge(
    'boot',
    'Long boot',
    'Clothing',
    'shoe',
    'Long boots occur as named charges in fifteenth-century arms, with the toe toward heraldic dexter.',
    <g>
      <path d="M44 12H78L74 66L83 78V88H60V83Q35 91 13 85L10 76L39 63Z" />
      <path d="M40 10H82V27H40Z" fill="#f5c34a" />
      <path d="M13 80Q39 84 62 77M51 33L47 61M65 30L62 60M40 65L51 72M60 82V88" fill="none" />
    </g>,
  ),
  charge(
    'amphora',
    'Two-handled amphora',
    'Vessels',
    'amphora',
    'The ancient two-handled storage jar is accepted in Society armory, here with a flat pedestal base.',
    <g>
      <path d="M34 26Q10 14 12 45Q12 62 30 60L33 50Q21 52 21 39Q21 29 34 36ZM66 26Q90 14 88 45Q88 62 70 60L67 50Q79 52 79 39Q79 29 66 36Z" />
      <path d="M36 12H64V32Q82 49 73 70Q67 81 58 83V88H66V93H34V88H42V83Q33 81 27 70Q18 49 36 32Z" />
      <path d="M33 10H67V18H33Z" fill="#f5c34a" />
      <path d="M31 46H69M28 59H72M35 74H65M41 22V30M59 22V30" fill="none" />
    </g>,
  ),
  charge(
    'apothecary-jar',
    'Apothecary jar',
    'Vessels',
    'apothecary-jar',
    'The covered ointment jar occurs in medieval armory and as an attribute of Mary Magdalen.',
    <g>
      <path d="M26 28H74L77 85Q50 94 23 85Z" />
      <path d="M21 27L28 18H43V11H57V18H72L79 27V34H21Z" fill="#f5c34a" />
      <path d="M28 44H72V70H28Z" fill="#fff5d9" />
      <path d="M36 52H64M36 61H64M26 78H74M31 24H69" fill="none" />
      <path d="M44 46V68M56 46V68" fill="none" />
    </g>,
  ),
  charge(
    'bottle',
    'Wine bottle',
    'Vessels',
    'bottle',
    'Bottles occur as medieval charges; their bodies are solidly tinctured and their mouths point upward.',
    <g>
      <path d="M40 13H60V31Q62 38 73 44L76 80Q73 92 50 92Q27 92 24 80L27 44Q38 38 40 31Z" />
      <path d="M37 9H63V19H37Z" fill="#f5c34a" />
      <path d="M32 50H68V74H32Z" fill="#fff5d9" />
      <path d="M45 24H55M35 82Q50 87 65 82M39 56H61M39 63H61M39 69H55" fill="none" />
    </g>,
  ),
  charge(
    'flask',
    'Alchemical flask',
    'Vessels',
    'flask',
    'The broad laboratory flask is a documented heraldic vessel, including sixteenth-century canting arms.',
    <g>
      <path d="M40 12H60V40L83 77Q88 91 73 91H27Q12 91 17 77L40 40Z" />
      <path d="M36 9H64V19H36Z" fill="#f5c34a" />
      <path d="M27 68H73M31 61H69M45 25V43L28 77M25 83H75" fill="none" />
      <path d="M47 59H56V67H47Z" fill="#c83b37" />
    </g>,
  ),
  charge(
    'retort',
    'Alchemist’s retort',
    'Vessels',
    'flask',
    'The distilling flask with a long descending spout is accepted in Society heraldry, spout to dexter.',
    <g>
      <path d="M55 20Q52 9 63 9Q73 9 72 20V29Q89 38 87 58Q85 78 67 84Q44 90 33 71Q24 55 37 40L9 75L8 61Q25 29 55 26Z" />
      <path d="M55 19H73M59 31Q74 36 77 49M42 72Q52 81 66 77M39 40L55 31" fill="none" />
      <path d="M33 59Q56 63 85 57" fill="none" />
    </g>,
  ),
  charge(
    'ink-bottle',
    'Writer’s ink bottle',
    'Writing',
    'ink-bottle',
    'The squat ink vessel can appear alone in arms, although often paired with a pen case.',
    <g>
      <path d="M35 25H65V39L79 50V80Q50 92 21 80V50L35 39Z" />
      <path d="M32 15H68V29H32Z" fill="#f5c34a" />
      <path d="M27 55H73V72H27Z" fill="#fff5d9" />
      <path d="M38 35H62M29 79Q50 85 71 79M36 62H64M43 68H57" fill="none" />
      <path d="M40 9H60V15H40Z" />
    </g>,
  ),
  charge(
    'pitcher',
    'Pouring pitcher',
    'Vessels',
    'pitcher-ewer',
    'The pitcher is a medieval charge, conventionally shown with its pouring lip to heraldic dexter.',
    <g>
      <path d="M64 30Q88 18 91 42Q94 67 72 67L67 56Q82 59 82 44Q82 34 67 40Z" />
      <path d="M19 17L63 20L65 34Q79 48 73 73Q69 87 49 90Q25 90 22 72Q20 53 32 35Z" />
      <path d="M20 17Q40 9 63 20L58 28H29Z" fill="#f5c34a" />
      <path d="M31 45Q47 51 66 43M28 68Q49 77 71 66M36 39L30 56M33 82H62" fill="none" />
    </g>,
  ),
  charge(
    'saltcellar',
    'Saltcellar shedding salt',
    'Vessels',
    'saltcellar',
    'The Salters’ covered saltcellar is distinguished in heraldry by salt spilling from both sides.',
    <g>
      <path d="M31 35H69L64 59L55 67V78L68 84V91H32V84L45 78V67L36 59Z" />
      <path d="M25 34L37 24H45V17H55V24L75 34V40H25Z" fill="#f5c34a" />
      <path d="M35 45H65M37 55H63M39 84H61" fill="none" />
      <path
        d="M25 42L19 49M20 55L15 62M17 69L11 77M75 42L81 49M80 55L85 62M83 69L89 77"
        fill="none"
        strokeWidth="4"
      />
      <circle cx="50" cy="12" r="4" />
    </g>,
  ),
  charge(
    'tankard',
    'Lidded tankard',
    'Vessels',
    'tankard',
    'The cylindrical drinking mug occurs in period arms; the hinged lid is a documented historical option.',
    <g>
      <path d="M65 35H79Q92 35 92 55Q92 73 78 73H65V64H77Q82 64 82 55Q82 45 77 45H65Z" />
      <path d="M18 29H68V84Q42 95 18 84Z" />
      <path d="M14 22Q40 10 70 22V31H14Z" fill="#f5c34a" />
      <path d="M64 22V11H73V27M26 41V76M39 41V78M53 41V78M19 75Q42 84 67 75" fill="none" />
    </g>,
  ),
  charge(
    'tub',
    'Washing tub',
    'Vessels',
    'tub',
    'The low stave-built washing tub is found as a charge in medieval arms.',
    <g>
      <path d="M10 32H90L82 79Q50 91 18 79Z" />
      <ellipse cx="50" cy="32" rx="40" ry="13" />
      <ellipse cx="50" cy="32" rx="31" ry="7" fill="#fff5d9" />
      <path
        d="M14 50Q50 62 86 50M17 68Q50 80 83 68M25 43L29 80M41 46L42 84M59 46L58 84M75 43L71 80"
        fill="none"
      />
    </g>,
  ),
  charge(
    'vase',
    'Decorative vase',
    'Vessels',
    'vase',
    'The tall ornamental vase occurs in Renaissance arms, with handles optional in its depiction.',
    <g>
      <path d="M31 11H69L64 25L58 37Q82 56 73 74Q67 84 57 85L65 91H35L43 85Q33 84 27 74Q18 56 42 37L36 25Z" />
      <path d="M34 19H66M39 29H61M30 53Q50 61 70 53M28 65Q50 74 72 65M38 80H62" fill="none" />
      <path d="M48 44L55 50L50 56L43 50Z" fill="#c83b37" />
    </g>,
  ),
  charge(
    'bowl',
    'Footed bowl',
    'Vessels',
    'bowl',
    'The footed bowl is a documented canting charge and is commonly depicted from the side.',
    <g>
      <path d="M10 32H90Q86 65 57 70V79L72 85V91H28V85L43 79V70Q14 65 10 32Z" />
      <ellipse cx="50" cy="32" rx="40" ry="12" />
      <ellipse cx="50" cy="32" rx="31" ry="6" fill="#fff5d9" />
      <path d="M22 49Q50 65 78 49M35 85H65M43 70H57" fill="none" />
    </g>,
  ),
  charge(
    'bucket',
    'Wooden bucket',
    'Vessels',
    'bucket',
    'The wooden water bucket is a late-medieval charge, its bail handle raised above the body.',
    <g>
      <path d="M23 43V31Q23 8 50 8Q77 8 77 31V43" fill="none" strokeWidth="6" />
      <path d="M19 38H81L74 87Q50 95 26 87Z" />
      <path d="M21 47H79M24 72H76M32 40L37 88M44 40L46 90M56 40L54 90M68 40L63 88" fill="none" />
      <circle cx="23" cy="43" r="4" fill="#f5c34a" />
      <circle cx="77" cy="43" r="4" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'mortar',
    'Mortar and pestle',
    'Vessels',
    'mortar-pestle',
    'The grinding bowl and club-like pestle occur together in sixteenth-century arms.',
    <g>
      <path d="M47 53L66 17Q73 9 81 16Q86 22 80 29L60 62Z" />
      <path d="M14 45H86L76 72Q71 82 60 84H40Q29 82 24 72Z" />
      <path d="M10 40H90V51H10ZM29 83H71V91H29Z" fill="#f5c34a" />
      <path d="M30 58L35 74M44 58V77M57 58L55 77M70 58L65 74M66 27L74 32" fill="none" />
    </g>,
  ),
  charge(
    'water-bouget',
    'Water-bouget',
    'Vessels',
    'water-bouget',
    'The stylized pair of water bags on a yoke is an early charge, recorded in the de Ros arms.',
    <g>
      <path d="M16 24Q50 9 84 24L80 32Q50 20 20 32Z" />
      <path d="M20 28H30L35 53Q43 58 40 75Q36 91 20 90Q7 88 9 72L16 50Z" />
      <path d="M70 28H80L84 50L91 72Q93 88 80 90Q64 91 60 75Q57 58 65 53Z" />
      <path d="M29 30Q30 43 50 45Q70 43 71 30M50 45V63" fill="none" strokeWidth="4" />
      <path d="M15 69Q23 64 34 68M66 68Q77 64 85 69M20 78L29 80M71 80L80 78" fill="none" />
    </g>,
  ),
  charge(
    'cauldron',
    'Bail-handled cauldron',
    'Vessels',
    'pot-cauldron',
    'The rounded cooking cauldron is a medieval charge identified by its arching bail handle.',
    <g>
      <path d="M22 45V32Q22 9 50 9Q78 9 78 32V45" fill="none" strokeWidth="6" />
      <path d="M21 41H79Q93 66 76 82Q65 92 50 92Q35 92 24 82Q7 66 21 41Z" />
      <path d="M18 38H82V48H18Z" fill="#f5c34a" />
      <path d="M26 57Q20 73 36 81M45 84Q62 87 72 76" fill="none" />
      <circle cx="22" cy="43" r="4" />
      <circle cx="78" cy="43" r="4" />
    </g>,
  ),
  charge(
    'fleshpot',
    'Three-legged fleshpot',
    'Vessels',
    'pot-cauldron',
    'The default medieval fleshpot has two side handles and three feet, unlike the bail-handled cauldron.',
    <g>
      <path d="M24 31Q6 20 8 43Q8 58 25 54V45Q16 47 16 38Q17 31 24 38ZM76 31Q94 20 92 43Q92 58 75 54V45Q84 47 84 38Q83 31 76 38Z" />
      <path d="M23 26H77L80 63Q77 75 67 77L71 91H62L58 79H54V93H46V79H42L38 91H29L33 77Q23 75 20 63Z" />
      <path d="M19 23H81V33H19Z" fill="#f5c34a" />
      <path d="M27 45H73M25 59Q50 71 75 59M32 38V54M68 38V54" fill="none" />
    </g>,
  ),
  charge(
    'arch',
    'Masoned arch',
    'Architecture',
    'arch',
    'The single stone arch is a medieval canting charge, with two pillars supporting a curved opening.',
    <g>
      <path d="M15 88V46Q15 10 50 10Q85 10 85 46V88H68V46Q68 28 50 28Q32 28 32 46V88Z" />
      <path d="M10 81H37V91H10ZM63 81H90V91H63Z" />
      <path
        d="M16 48H32M15 64H32M68 48H85M68 64H85M18 31L34 38M29 17L40 31M50 10V28M71 17L60 31M82 31L66 38"
        fill="none"
      />
    </g>,
  ),
  charge(
    'bridge',
    'Stone bridge',
    'Architecture',
    'bridge',
    'Multi-span stone bridges occur in medieval arms; the spans distinguish them from a castle.',
    <g>
      <path d="M8 31H92V73H81V57Q81 47 72 47Q63 47 63 57V73H58V57Q58 47 50 47Q42 47 42 57V73H37V57Q37 47 28 47Q19 47 19 57V73H8Z" />
      <path d="M8 24H92V34H8Z" fill="#f5c34a" />
      <path
        d="M9 40H91M15 34V40M31 34V40M47 34V40M63 34V40M79 34V40M9 58H18M82 58H91M11 81Q20 75 29 81T47 81T65 81T83 81T92 81M11 89Q20 83 29 89T47 89T65 89T83 89"
        fill="none"
      />
    </g>,
  ),
  charge(
    'church',
    'Parish church',
    'Architecture',
    'church',
    'Churches occur in period canting arms and are often depicted lengthwise beside a bell tower.',
    <g>
      <path d="M10 39L25 10L40 39ZM15 39H35V87H15ZM35 52H84V87H35Z" />
      <path d="M33 52L48 34H76L91 52Z" fill="#c83b37" />
      <path
        d="M21 50Q25 43 29 50V59H21ZM44 65Q48 58 52 65V74H44ZM67 65Q71 58 75 65V74H67ZM23 87V73Q28 65 32 73V87"
        fill="#fff5d9"
      />
      <path d="M11 88H91M17 65H34M37 80H83M49 38L41 49M60 38L52 49M71 38L63 49" fill="none" />
    </g>,
  ),
  charge(
    'column',
    'Ionic column',
    'Architecture',
    'column',
    'The classical column occurs in medieval arms; its architectural order is an artistic specification.',
    <g>
      <path d="M37 31H63L67 78H33Z" />
      <path d="M23 13H77V23H23ZM30 78H70V85H30ZM24 85H76V92H24Z" />
      <path
        d="M35 32Q19 34 19 24Q19 16 28 19Q37 20 33 26M65 32Q81 34 81 24Q81 16 72 19Q63 20 67 26"
        fill="none"
        strokeWidth="5"
      />
      <path d="M41 38L39 72M50 38V72M59 38L61 72M36 29H64" fill="none" />
    </g>,
  ),
  charge(
    'dolmen',
    'Trilithon dolmen',
    'Architecture',
    'dolmen',
    'The two upright stones and capstone are accepted in Society armory as an ancient constructed monument.',
    <g>
      <path d="M21 36L36 33L39 84L31 91L16 87Z" />
      <path d="M64 32L81 36L85 87L67 91L61 83Z" />
      <path d="M9 21L28 14L68 16L91 23L88 39L59 42L28 38L9 40Z" />
      <path d="M17 27L37 23L72 27M27 45L24 77M72 44L76 75M44 32L65 34" fill="none" />
    </g>,
  ),
  charge(
    'dome',
    'Architectural dome',
    'Architecture',
    'dome',
    'A domed roof with little supporting structure is an accepted Society charge based on historical architecture.',
    <g>
      <path d="M18 64Q20 31 43 23H57Q80 31 82 64Z" />
      <path d="M43 15H57V26H43ZM39 15L50 7L61 15Z" fill="#f5c34a" />
      <path d="M14 64H86V74H14ZM20 74H80V89H20Z" />
      <path
        d="M47 27Q34 44 33 64M53 27Q66 44 67 64M50 27V64M27 78H33V87H27ZM46 78H54V87H46ZM67 78H73V87H67Z"
        fill="none"
      />
    </g>,
  ),
  charge(
    'door',
    'Studded door',
    'Architecture',
    'door',
    'Doors are medieval charges, often shown with visible hinges and a ring handle.',
    <g>
      <path d="M23 89V32Q23 9 50 9Q77 9 77 32V89Z" />
      <path d="M34 17V88M45 11V88M56 11V88M67 17V88" fill="none" />
      <path d="M24 31H59V38H24ZM24 69H59V76H24Z" fill="#f5c34a" />
      <circle cx="63" cy="53" r="7" fill="none" />
      <circle cx="63" cy="46" r="2" />
      <path d="M28 34H31M50 34H53M28 72H31M50 72H53" fill="none" />
    </g>,
  ),
  charge(
    'drawbridge',
    'Raised drawbridge',
    'Architecture',
    'drawbridge',
    'The hinged bridge deck is a period charge; heraldic examples commonly show the planked surface from above.',
    <g>
      <path d="M24 17H76L83 87H17Z" />
      <path d="M21 70H79V79H21ZM25 27H75V35H25Z" fill="#f5c34a" />
      <path d="M34 19L30 86M45 19L43 86M56 19L57 86M67 19L71 86M21 89H79" fill="none" />
      <path d="M25 22L12 9M75 22L88 9" fill="none" strokeWidth="4" />
      <circle cx="26" cy="83" r="4" fill="#fff5d9" />
      <circle cx="74" cy="83" r="4" fill="#fff5d9" />
    </g>,
  ),
  charge(
    'wattle-fence',
    'Wattle fence',
    'Architecture',
    'fence',
    'Woven wattle fencing occurs in period armory and may also be blazoned a weir.',
    <g>
      <path d="M16 18L21 10L26 18V89H16ZM45 18L50 10L55 18V89H45ZM74 18L79 10L84 18V89H74Z" />
      <path d="M9 28Q23 20 36 28T64 28T91 28V35Q77 43 64 35T36 35T9 35ZM9 48Q23 40 36 48T64 48T91 48V55Q77 63 64 55T36 55T9 55ZM9 68Q23 60 36 68T64 68T91 68V75Q77 83 64 75T36 75T9 75Z" />
      <path d="M21 25V36M50 45V56M79 65V76" fill="none" stroke="#fff5d9" strokeWidth="3" />
    </g>,
  ),
  charge(
    'fireplace',
    'Fireplace with fire',
    'Architecture',
    'fireplace',
    'The masonry fireplace with explicitly depicted flames is accepted in Society armory as a historical fixture.',
    <g>
      <path d="M19 26H81V88H65V45H35V88H19Z" />
      <path d="M12 17H88V29H12ZM12 86H88V93H12Z" />
      <path
        d="M35 77Q33 65 42 59Q40 69 47 69Q53 58 50 50Q67 64 64 78Q58 88 48 86Q39 86 35 77Z"
        fill="#c83b37"
      />
      <path d="M45 81Q43 75 50 68Q56 76 54 83Z" fill="#f5c34a" />
      <path
        d="M20 41H34M20 57H34M20 73H34M66 41H80M66 57H80M66 73H80M35 29V39M50 29V44M65 29V39"
        fill="none"
      />
    </g>,
  ),
  charge(
    'fountain',
    'Tiered fountain',
    'Architecture',
    'fountain',
    'A natural fountain denotes a spouting architectural structure in period arms, distinct from the heraldic roundel.',
    <g>
      <path d="M46 17H54V74H46Z" />
      <path d="M28 28H72Q68 42 50 43Q32 42 28 28ZM16 53H84Q77 70 50 70Q23 70 16 53ZM39 76H61L73 86V92H27V86Z" />
      <circle cx="50" cy="14" r="6" fill="#f5c34a" />
      <path
        d="M42 19Q23 10 23 27M58 19Q77 10 77 27M38 42Q21 36 21 50M62 42Q79 36 79 50M35 68Q17 65 15 77M65 68Q83 65 85 77"
        fill="none"
        stroke="#205498"
        strokeWidth="3"
      />
      <path d="M36 34H64M26 59H74M37 85H63" fill="none" />
    </g>,
  ),
  charge(
    'gate',
    'Field gate',
    'Architecture',
    'gate',
    'The default heraldic gate is a barred farm gate, documented in the arms of von Haxthausen.',
    <g>
      <path d="M11 18H21V89H11ZM79 18H89V89H79Z" />
      <path d="M21 25H79V34H21ZM21 48H79V57H21ZM21 71H79V80H21Z" />
      <path d="M25 34L70 71H78L33 34Z" />
      <path d="M12 37H27V43H12ZM12 65H27V71H12Z" fill="#f5c34a" />
      <path d="M77 45H89V59H77Z" fill="#fff5d9" />
      <path d="M81 49V55" fill="none" />
    </g>,
  ),
  charge(
    'house',
    'Gabled house',
    'Architecture',
    'house',
    'The domestic house occurs in medieval canting arms, often with a sloped roof and a forward-facing door.',
    <g>
      <path d="M19 44H81V90H19Z" />
      <path d="M12 44L50 9L88 44Z" fill="#c83b37" />
      <path d="M66 11H77V31L66 21Z" />
      <path d="M43 90V64Q50 55 57 64V90ZM27 53H37V67H27ZM63 53H73V67H63Z" fill="#fff5d9" />
      <path d="M23 81H41M59 81H77M32 53V67M63 60H73M49 66V88M29 39L50 20L71 39" fill="none" />
      <circle cx="53" cy="77" r="1.5" />
    </g>,
  ),
  charge(
    'pavilion',
    'Tournament pavilion',
    'Architecture',
    'pavilion',
    'The circular pavilion is a period charge, conventionally displaying its tied-open front flaps.',
    <g>
      <path d="M15 42L50 11L85 42L82 87Q50 95 18 87Z" />
      <path d="M15 42Q50 50 85 42L50 11Z" fill="#c83b37" />
      <path d="M42 47L30 88H70L58 47Z" fill="#fff5d9" />
      <path
        d="M42 47L37 72L21 61M58 47L63 72L79 61M50 13V43M32 28L29 43M68 28L71 43M25 68L22 84M75 68L78 84"
        fill="none"
      />
      <path d="M50 11V6M16 47L7 88M84 47L93 88" fill="none" />
      <circle cx="37" cy="72" r="3" fill="#f5c34a" />
      <circle cx="63" cy="72" r="3" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'portcullis',
    'Chained portcullis',
    'Architecture',
    'portcullis',
    'The heavy gate grille is a medieval badge, commonly shown with its suspension chains on both sides.',
    <g>
      <path d="M24 16H32V79L28 91L24 79ZM46 16H54V79L50 91L46 79ZM68 16H76V79L72 91L68 79Z" />
      <path d="M21 23H79V31H21ZM21 45H79V53H21ZM21 67H79V75H21Z" />
      <path d="M14 20V75M86 20V75" fill="none" strokeWidth="4" />
      <path
        d="M11 20Q8 10 16 10Q22 10 21 20M89 20Q92 10 84 10Q78 10 79 20M10 31H18M10 43H18M10 55H18M10 67H18M82 31H90M82 43H90M82 55H90M82 67H90"
        fill="none"
      />
      <path
        d="M28 27H29M50 27H51M72 27H73M28 49H29M50 49H51M72 49H73M28 71H29M50 71H51M72 71H73"
        fill="none"
        stroke="#f5c34a"
        strokeWidth="3"
      />
    </g>,
  ),
  charge(
    'well',
    'Open masonry well',
    'Architecture',
    'well',
    'An open well is a period charge depicting the protective stone curb around the water shaft.',
    <g>
      <path d="M12 36H88V73Q87 92 50 92Q13 92 12 73Z" />
      <ellipse cx="50" cy="36" rx="38" ry="21" />
      <ellipse cx="50" cy="36" rx="26" ry="12" fill="#fff5d9" />
      <path
        d="M13 57Q50 76 87 57M13 73Q50 92 87 73M31 53V65M50 57V70M69 53V65M22 64V79M40 69V87M60 69V87M78 64V79M20 22L30 28M50 15V24M80 22L70 28"
        fill="none"
      />
    </g>,
  ),
  charge(
    'windmill',
    'Four-sailed windmill',
    'Architecture',
    'windmill',
    'The windmill is a documented Tudor badge, with four working sails arranged diagonally.',
    <g>
      <path d="M36 36H64L74 91H26Z" />
      <path d="M30 37L50 17L70 37Z" fill="#c83b37" />
      <path d="M43 91V75Q50 66 57 75V91M35 60H65M32 76H41M60 76H69" fill="none" />
      <path d="M46 42L14 10L8 17L40 49ZM54 42L86 10L92 17L60 49ZM54 50L83 79L90 72L60 43ZM46 50L17 79L10 72L40 43Z" />
      <path
        d="M20 17L13 24M28 25L21 32M36 33L29 40M80 17L87 24M72 25L79 32M64 33L71 40M73 61L66 68M81 69L74 76M27 61L34 68M19 69L26 76"
        fill="none"
      />
      <circle cx="50" cy="46" r="7" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'bagpipe',
    'Single-drone bagpipe',
    'Musical instruments',
    'bagpipe',
    'The period bagpipe charge has a windbag and at most two drones; this example uses one drone.',
    <g>
      <path d="M56 48L62 10H71L65 50ZM31 51L12 21L18 16L39 48ZM27 62L11 87L20 91L39 66Z" />
      <path d="M62 17H71M59 31H68M20 30L27 25M18 80L26 85" fill="none" />
      <path d="M25 48Q38 33 57 39Q82 38 84 60Q87 80 67 84Q48 88 38 74Q19 69 25 48Z" />
      <path d="M34 51Q48 44 58 49M48 71Q64 82 76 68" fill="none" />
      <path d="M57 39L60 30L75 36L72 45Z" fill="#c83b37" />
    </g>,
  ),
  charge(
    'clarion',
    'Heraldic clarion',
    'Musical instruments',
    'clarion',
    'The ancient clarion charge is usually interpreted as a mouth organ, although its original identity is debated.',
    <g>
      <path d="M14 15H31V31H24V53H41V15H59V53H76V31H69V15H86V63Q86 72 75 72H59V87H41V72H25Q14 72 14 63Z" />
      <path d="M21 22H24M48 22H52M76 22H79M48 34H52M48 46H52M22 61H78M48 73V80" fill="none" />
      <path d="M35 84H65V92H35Z" fill="#f5c34a" />
    </g>,
  ),
  charge(
    'cornetto',
    'Curved cornetto',
    'Musical instruments',
    'cornetto',
    'The curved wooden cornetto combines finger holes with a brass-style mouthpiece and occurs in medieval arms.',
    <g>
      <path d="M66 9H77Q74 53 48 76L29 91L14 76Q51 64 61 28Z" />
      <path d="M63 8H81V18H63ZM14 75L29 91L37 85L21 70Z" fill="#f5c34a" />
      <path
        d="M67 24L70 25M63 34L66 35M59 44L62 45M53 54L56 56M46 63L49 66M37 71L40 74"
        fill="none"
        strokeWidth="3"
      />
      <path d="M18 78L28 87" fill="none" />
    </g>,
  ),
  charge(
    'drum',
    'Rope-tension side drum',
    'Musical instruments',
    'drum',
    'The side drum is a Renaissance heraldic charge, with its upper drumhead directed toward the chief.',
    <g>
      <path d="M17 30H83V77Q50 92 17 77Z" />
      <ellipse cx="50" cy="30" rx="33" ry="12" fill="#fff5d9" />
      <path d="M17 37L28 76L39 42L50 82L61 42L72 76L83 37M17 70Q50 85 83 70" fill="none" />
      <path d="M17 30Q50 46 83 30V39Q50 55 17 39ZM17 72Q50 87 83 72V80Q50 95 17 80Z" fill="#c83b37" />
      <path d="M25 10L66 27M75 10L34 27" fill="none" strokeWidth="4" />
    </g>,
  ),
  charge(
    'flute',
    'Transverse flute',
    'Musical instruments',
    'flute',
    'The transverse flute is mentioned in early heraldic writing; this horizontal depiction exposes its blowing and finger holes.',
    <g>
      <path d="M8 40H92V59H8Z" />
      <path d="M8 40H16V59H8ZM84 40H92V59H84Z" fill="#f5c34a" />
      <ellipse cx="24" cy="49" rx="4" ry="5" fill="#fff5d9" />
      <path d="M39 48V51M47 48V51M55 48V51M63 48V51M71 48V51M79 48V51" fill="none" strokeWidth="4" />
      <path d="M18 56H81" fill="none" />
    </g>,
  ),
  charge(
    'guitar',
    'Renaissance guitar',
    'Musical instruments',
    'guitar',
    'The fretted Renaissance guitar is accepted in Society armory, strings forward and neck uppermost.',
    <g>
      <path d="M43 8H57L59 24L55 28V47Q72 41 76 56Q77 62 70 66Q83 81 70 90Q50 99 30 90Q17 81 30 66Q23 62 24 56Q28 41 45 47V28L41 24Z" />
      <circle cx="50" cy="61" r="8" fill="#fff5d9" />
      <path d="M45.5 28V83M48.5 28V83M51.5 28V83M54.5 28V83" fill="none" strokeWidth="1" />
      <path d="M40 83H60M45 34H55M45 41H55M45 19H55M39 13H43M57 13H61M39 21H43M57 21H61" fill="none" />
    </g>,
  ),
  charge(
    'hautboy',
    'Hautboy or shawm',
    'Musical instruments',
    'hautboy',
    'The double-reed hautboy appears in early heraldic writing and normally has its flared bell below.',
    <g>
      <path d="M47 8H53V21H47Z" />
      <path d="M42 21H58L59 66L72 88Q50 96 28 88L41 66Z" />
      <path d="M40 20H60V28H40ZM33 80H67L72 88Q50 96 28 88Z" fill="#f5c34a" />
      <path d="M49 36H51M49 45H51M49 54H51M49 63H51M43 73H45" fill="none" strokeWidth="3" />
      <path d="M38 85Q50 89 62 85" fill="none" />
    </g>,
  ),
  charge(
    'hurdy-gurdy',
    'Hurdy-gurdy',
    'Musical instruments',
    'hurdy-gurdy',
    'This crank-driven string instrument is accepted in Society armory; its orientation must be stated in blazon.',
    <g>
      <path d="M34 28Q50 18 66 28L78 48Q88 76 67 89Q50 98 33 89Q12 76 22 48Z" />
      <path d="M36 30H64V72H36Z" fill="#fff5d9" />
      <path
        d="M50 30V18H65V9H74V18H65M29 41H36M29 49H36M29 57H36M29 65H36M43 31V80M50 31V80M57 31V80M30 80H70"
        fill="none"
      />
      <path d="M42 63H58V75H42Z" />
      <path d="M28 71Q21 82 34 86M72 71Q79 82 66 86" fill="none" />
    </g>,
  ),
  charge(
    'krummhorn',
    'Krummhorn',
    'Musical instruments',
    'krummhorn',
    'The J-shaped capped-reed woodwind is accepted in Society armory, with its mouthpiece above.',
    <g>
      <path d="M56 10H73V65Q73 91 47 91Q21 91 23 66L25 56H41L39 68Q38 77 48 77Q56 77 56 65Z" />
      <path d="M54 10H75V21H54ZM24 54H43V64H24Z" fill="#f5c34a" />
      <path d="M63 29H66M63 39H66M63 49H66M62 59H65M34 76Q37 86 50 85" fill="none" strokeWidth="3" />
    </g>,
  ),
  charge(
    'lute',
    'Renaissance lute',
    'Musical instruments',
    'lute',
    'The lute is a period heraldic charge, with a rounded body and an angled pegbox above the strings.',
    <g>
      <path d="M45 24H55V43Q75 49 79 70Q82 91 50 94Q18 91 21 70Q25 49 45 43Z" />
      <path d="M43 10L62 6L66 20L55 26H45Z" />
      <circle cx="50" cy="65" r="10" fill="#fff5d9" />
      <path d="M45.5 27V84M48.5 27V84M51.5 27V84M54.5 27V84" fill="none" strokeWidth="1" />
      <path
        d="M43 58L57 72M57 58L43 72M40 84H60M43 33H57M43 40H57M39 14H45M60 9H68M40 21H46M63 16H70"
        fill="none"
      />
    </g>,
  ),
  charge(
    'organ-pipe',
    'Organ pipe',
    'Musical instruments',
    'organ-pipe',
    'The organ pipe is a period charge, normally upright with its tapered lower end toward the base.',
    <g>
      <path d="M34 10H66V66L58 76L53 92H47L42 76L34 66Z" />
      <path d="M34 10H66V19H34Z" fill="#f5c34a" />
      <path d="M40 52H60V63H40Z" fill="#fff5d9" />
      <path d="M42 20V47M58 20V47M41 64L50 70L59 64M47 76H53M47 83H53" fill="none" />
    </g>,
  ),
  charge(
    'psaltery',
    'Plucked psaltery',
    'Musical instruments',
    'psaltery',
    'The historical plucked psaltery is accepted in Society armory and displays strings across a shallow soundbox.',
    <g>
      <path d="M50 9L90 89H10Z" />
      <path d="M50 22L79 82H21Z" fill="none" />
      <path
        d="M46 29H54M42 38H58M37 47H63M32 56H68M28 65H72M23 74H77"
        fill="none"
        stroke="#fff5d9"
        strokeWidth="2.5"
      />
      <circle cx="50" cy="60" r="8" fill="none" />
      <path d="M16 85H84M29 62L23 65M71 62L77 65" fill="none" />
    </g>,
  ),
  charge(
    'rackett',
    'Renaissance rackett',
    'Musical instruments',
    'rackett',
    'The compact double-reed rackett is accepted in Society armory from evidence of the sixteenth-century instrument.',
    <g>
      <path d="M27 37H73V83Q50 96 27 83Z" />
      <ellipse cx="50" cy="37" rx="23" ry="9" fill="#f5c34a" />
      <path d="M47 32V13H54L57 32Z" />
      <path d="M27 76Q50 88 73 76M35 47V72M65 47V72" fill="none" />
      <path d="M42 49H44M56 49H58M42 59H44M56 59H58M42 69H44M56 69H58" fill="none" strokeWidth="3" />
      <path d="M32 35H38M62 35H68" fill="none" />
    </g>,
  ),
  charge(
    'recorder',
    'Alto recorder',
    'Musical instruments',
    'recorder',
    'The fipple recorder is accepted in Society armory, with finger holes facing forward and the mouthpiece above.',
    <g>
      <path d="M43 8H57L60 24L55 37L56 71L63 87Q50 95 37 87L44 71L45 37L40 24Z" />
      <path d="M44 19H56V28H44Z" fill="#fff5d9" />
      <path d="M43 33H57M43 74H57M39 83H61" fill="none" />
      <path d="M49 41H51M49 48H51M49 55H51M49 62H51M49 69H51M48 78H50" fill="none" strokeWidth="3" />
    </g>,
  ),
  charge(
    'sackbut',
    'Sackbut',
    'Musical instruments',
    'sackbut',
    'The Renaissance slide brass instrument is accepted in Society heraldry, conventionally with its bell toward the base.',
    <g>
      <path d="M26 10H34V67Q34 77 43 77Q52 77 52 67V27Q52 10 68 10Q84 10 84 27V66H75V27Q75 19 68 19Q61 19 61 27V67Q61 86 43 86Q26 86 26 67Z" />
      <path d="M75 62H84L92 90H66Z" fill="#f5c34a" />
      <path d="M20 9H39V18H20ZM26 43H60V50H26Z" />
      <path d="M71 85H87M31 57V67M78 29V54" fill="none" />
    </g>,
  ),
  charge(
    'trumpet',
    'Straight trumpet',
    'Musical instruments',
    'trumpet',
    'The straight flared trumpet appears in the medieval canting arms of Trumpington, bell uppermost.',
    <g>
      <path d="M23 10H77Q61 29 57 48L54 79H46L43 48Q39 29 23 10Z" />
      <path d="M20 8H80V17H20ZM40 79H60V88H40Z" fill="#f5c34a" />
      <path d="M43 45H57M44 55H56M45 67H55M32 18Q43 25 47 39M68 18Q57 25 53 39" fill="none" />
    </g>,
  ),
  charge(
    'viol',
    'Six-string viol',
    'Musical instruments',
    'viol',
    'The fretted viol is a medieval heraldic instrument, shown strings forward with the neck uppermost here.',
    <g>
      <path d="M44 8H56V36Q72 33 75 46Q76 55 65 58Q83 68 76 84Q70 94 50 93Q30 94 24 84Q17 68 35 58Q24 55 25 46Q28 33 44 36Z" />
      <path d="M42 81H58M43 27H57M43 20H57M42 12H38M58 12H62M42 20H38M58 20H62" fill="none" />
      <path d="M34 65Q40 61 38 70Q35 78 30 75M66 65Q60 61 62 70Q65 78 70 75" fill="none" />
      <path d="M43 72H57V76H43Z" fill="#f5c34a" />
      <path d="M45 28V81M47 28V81M49 28V81M51 28V81M53 28V81M55 28V81" fill="none" strokeWidth="1" />
    </g>,
  ),
  charge(
    'zither',
    'Fretted zither',
    'Musical instruments',
    'zither',
    'The long narrow Renaissance zither is accepted in Society heraldry, its frets and strings facing the viewer.',
    <g>
      <path d="M33 12L62 8L68 88L32 92Z" />
      <path d="M39 17L56 14L61 83L38 86Z" fill="none" />
      <circle cx="49" cy="66" r="8" fill="#fff5d9" />
      <path
        d="M42 18L43 84M47 17L48 84M52 16L53 83M57 15L58 83M38 27H58M38 35H58M38 43H59M38 51H60M36 80H63"
        fill="none"
      />
      <path d="M35 18H30M63 22H69M35 27H30M64 31H70" fill="none" />
    </g>,
  ),

  charge(
    'beacon', 'Fire-basket beacon', 'Architecture', 'beacon',
    'A ladder reaches the elevated burning basket; this signal device was a badge of Henry V.',
    <g>
      <path d="M46 44H55V91H46ZM36 88H65V94H36Z" />
      <path d="M29 36Q22 25 36 16Q32 28 42 28Q39 16 53 6Q49 23 62 25Q68 18 66 13Q83 27 72 36Z" fill="#c83b37" />
      <path d="M43 35Q39 29 47 22Q49 31 58 33L60 37Z" fill="#f5c34a" />
      <path d="M25 35H76L68 50H34Z" />
      <path d="M37 36L40 48M50 36V49M63 36L60 48" fill="none" strokeWidth="3" />
      <g transform="rotate(28 33 69)">
        <path d="M24 46H29V94H24ZM37 46H42V94H37ZM29 53H37V57H29ZM29 66H37V70H29ZM29 79H37V83H29Z" />
      </g>
    </g>,
  ),
  charge(
    'bellows', 'Smith’s bellows', 'Craft tools', 'bellows',
    'The air nozzle points downward; bellows appear in the arms of von Beilentz in 1413.',
    <g>
      <path d="M31 29L25 9L33 6L42 27M58 27L67 6L75 9L69 29" />
      <path d="M43 68H57L54 92H46Z" fill="#fff5d9" />
      <path d="M50 24Q29 16 21 35Q15 52 35 66L43 74H57L65 66Q85 52 79 35Q71 16 50 24Z" />
      <path d="M50 31Q33 24 28 38Q24 49 40 60L46 66H54L60 60Q76 49 72 38Q67 24 50 31Z" fill="none" />
      <circle cx="50" cy="46" r="7" fill="#fff5d9" />
      <path d="M45 79H55M24 46L30 47M31 57L36 56M76 46L70 47M69 57L64 56" fill="none" />
    </g>,
  ),
  charge(
    'handbasket', 'Woven handbasket', 'Vessels', 'basket',
    'The arched carrying handle identifies this round basket, a charge recorded for Littleborn around 1480.',
    <g>
      <path d="M24 46V34Q24 8 50 8Q76 8 76 34V46H68V34Q68 17 50 17Q32 17 32 34V46Z" />
      <path d="M13 44H87L79 78Q73 91 50 92Q27 91 21 78Z" />
      <path d="M12 42H88V50H12Z" fill="#f5c34a" />
      <path d="M19 59H81M22 69H78M26 79H74M29 51L36 87M42 51L45 90M58 51L55 90M71 51L64 87" fill="none" />
    </g>,
  ),
  charge(
    'pilgrims-scrip', 'Pilgrim’s scrip', 'Clothing', 'scrip-purse',
    'A broad shoulder strap carries this flap-front pilgrim satchel; Palmer arms use the charge in the late fifteenth century.',
    <g>
      <path d="M24 53V33Q24 7 50 7Q76 7 76 33V53H69V33Q69 15 50 15Q31 15 31 33V53Z" />
      <path d="M18 44H82L86 80Q82 93 50 93Q18 93 14 80Z" />
      <path d="M18 42H82L76 63Q50 75 24 63Z" />
      <path d="M44 59H56V80H44Z" fill="#f5c34a" />
      <path d="M48 65H52V72H48ZM21 73L23 82Q50 91 77 82L79 73" fill="none" />
    </g>,
  ),
  charge(
    'cushion', 'Tasselled cushion', 'Household', 'cushion',
    'Four corner tassels distinguish the heraldic cushion, recorded in Redman arms around 1255.',
    <g>
      <path d="M18 26Q50 18 82 26Q75 50 82 74Q50 82 18 74Q25 50 18 26Z" />
      <path d="M25 32Q50 27 75 32Q70 50 75 68Q50 73 25 68Q30 50 25 32Z" fill="none" />
      <path d="M18 26L12 20M82 26L88 20M18 74L12 80M82 74L88 80" fill="none" />
      <path d="M8 13L18 16L12 24L5 22ZM82 16L92 13L95 22L88 24ZM5 78L12 76L18 84L8 87ZM88 76L95 78L92 87L82 84Z" fill="#f5c34a" />
      <path d="M8 17L13 20M87 20L92 17M8 83L13 80M87 80L92 83M45 50H55M50 45V55" fill="none" />
    </g>,
  ),
  charge(
    'chess-rook', 'Heraldic chess rook', 'Household', 'chess-pieces',
    'This fork-headed medieval rook is distinct from a modern chess tower; the charge occurs in FitzSimon arms around 1285.',
    <g>
      <path d="M32 76Q40 59 39 44L24 33L19 12L36 18L50 32L64 18L81 12L76 33L61 44Q60 59 68 76Z" />
      <path d="M27 76H73V84H27ZM22 84H78V92H22Z" />
      <path d="M28 22L33 30L45 39M72 22L67 30L55 39M42 47H58M41 65H59M33 81H67" fill="none" />
    </g>,
  ),
  charge(
    'millstone', 'Grooved millstone', 'Craft tools', 'rock-stone',
    'A round grinding stone with a central eye and cut grooves; the charge appears in Spiser arms around 1340.',
    <g>
      <path d="M50 8A42 42 0 1 1 49.99 8ZM50 38A12 12 0 1 0 50.01 38Z" fillRule="evenodd" />
      <path d="M55 16L55 31L65 36M73 24L65 37L70 45M84 45H69L64 55M76 73L63 65L55 70M45 84V69L35 64M27 76L35 63L30 55M16 55H31L36 45M24 27L37 35L45 30" fill="none" strokeWidth="2.5" />
    </g>,
  ),
  charge(
    'millrind', 'Pierced millrind', 'Craft tools', 'millrind',
    'The millstone support is shown as a pierced iron brace with curved ends, one of the later forms distinct from a cross moline.',
    <g>
      <path d="M19 16Q33 11 40 25L44 36H56L60 25Q67 11 81 16L85 31L75 29L71 39L64 45V55L71 61L75 71L85 69L81 84Q67 89 60 75L56 64H44L40 75Q33 89 19 84L15 69L25 71L29 61L36 55V45L29 39L25 29L15 31ZM45 44V56H55V44Z" fillRule="evenodd" />
      <path d="M26 21L35 35M74 21L65 35M26 79L35 65M74 79L65 65" fill="none" />
    </g>,
  ),
  charge(
    'double-comb', 'Double-sided comb', 'Household', 'comb',
    'Opposing rows of teeth flank the solid spine of the standard heraldic comb, used by Tunstall around 1295.',
    <g>
      <path d="M15 39H85V61H15Z" />
      {[16, 27, 38, 49, 60, 71, 82].map((x) => <path key={x} d={`M${x} 39V16H${x + 4}V39M${x} 61V84H${x + 4}V61`} />)}
      <path d="M22 46H78M22 54H78" fill="none" />
    </g>,
  ),
  charge(
    'padlock', 'Medieval padlock', 'Household', 'padlock',
    'The closed iron shackle and visible keyhole identify this lock; a golden padlock was a badge of Viscount Lovel.',
    <g>
      <path d="M27 47V30Q27 8 50 8Q73 8 73 30V47H63V30Q63 18 50 18Q37 18 37 30V47Z" />
      <path d="M18 42H82V79L72 90H28L18 79Z" />
      <path d="M25 50H75V76L68 83H32L25 76Z" fill="none" />
      <path d="M44 61A6 6 0 1 1 55 64L58 75H42L45 64Z" fill="#fff5d9" />
      <path d="M30 56H32M68 56H70M30 76H32M68 76H70" fill="none" strokeWidth="3" />
    </g>,
  ),
  charge(
    'horn-lantern', 'Horn-pane hanging lantern', 'Household', 'lantern',
    'The framed horn-pane candle lantern is a Society adaptation based on late medieval artifacts, rather than a modern camping lantern.',
    <g>
      <path d="M39 21V15A11 11 0 0 1 61 15V21H56V15A6 6 0 0 0 44 15V21Z" />
      <path d="M22 36L39 21H61L78 36Z" />
      <path d="M24 36H76V84H24Z" fill="#fff5d9" />
      <path d="M43 62H57V82H43Z" />
      <path d="M44 58Q38 48 51 40Q49 48 56 51Q61 60 51 64Z" fill="#c83b37" />
      <path d="M24 36H32V84H24ZM68 36H76V84H68ZM20 84H80V91H20Z" />
      <path d="M24 40H76M24 79H76M37 30H63M50 64V68" fill="none" />
    </g>,
  ),
  charge(
    'arming-buckle', 'Lozenge arming buckle', 'Clothing', 'buckle',
    'A tongue crosses the open diamond frame of an arming buckle; buckles occur in Malet arms around 1275.',
    <g>
      <path d="M50 8L92 50L50 92L8 50ZM50 23L23 50L50 77L77 50Z" fillRule="evenodd" />
      <path d="M14 46H62L71 50L62 54H14Z" />
      <path d="M25 35L35 25M65 25L75 35M25 65L35 75M65 75L75 65" fill="none" />
      <circle cx="19" cy="50" r="5" fill="#f5c34a" />
    </g>,
  ),
];
