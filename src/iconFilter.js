// Sumber kebenaran tunggal katalog ikon: dipakai aplikasi (IconLibrary.tsx)
// dan scripts/icon-inventory.mjs agar hitungan selalu sama.
// Paket @phosphor-icons/react mengekspor: ikon kanonis (mis. House),
// alias akhiran Icon untuk tiap ikon (HouseIcon, objek yang sama),
// 18 alias lama terdepresiasi (mis. ActivityIcon === Pulse), dan
// 3 ekspor non-ikon (IconBase, IconContext, SSR). Paket tidak mengekspor
// metadata kategori, jadi pengelompokan katalog dibuat dari nama ikon.
export const NON_ICON_EXPORTS = ['IconBase', 'IconContext', 'SSR'];

export function buildCatalog(ns) {
  const names = Object.keys(ns);
  const canonical = names.filter(
    (n) => !NON_ICON_EXPORTS.includes(n) && !n.endsWith('Icon') && /^[A-Z][A-Za-z0-9]*$/.test(n),
  );
  const byObject = new Map();
  for (const n of names) {
    const o = ns[n];
    if (!byObject.has(o)) byObject.set(o, []);
    byObject.get(o).push(n);
  }
  const catalog = canonical.sort().map((name) => ({
    name,
    aliases: (byObject.get(ns[name]) || []).filter((a) => a !== name),
  }));
  const aliasExports = names.filter((n) => n.endsWith('Icon'));
  const deprecatedAliases = aliasExports.filter((n) => !(n.slice(0, -4) in ns));
  return { catalog, totalExports: names.length, aliasExports: aliasExports.length, deprecatedAliases };
}

const GROUPS = [
  ['Logo & brand', /Logo$/],
  ['Panah & arah', /^(Arrow|Caret|Arrows|CaretCircle|Navigation|Compass|Signpost)/],
  ['File & folder', /^(File|Folder|Files|Archive|Clipboard|Note|Notebook|Book|Bookmark)/],
  ['Media & foto', /^(Camera|Image|Video|Film|Music|Play|Pause|Speaker|Microphone|Record|Vinyl|Disc|Headphones|Radio|Television|MonitorPlay)/],
  ['Komunikasi', /^(Chat|Envelope|Phone|Bell|At|PaperPlane|Mailbox|Megaphone|Chats|ChatCircle|ChatDots)/],
  ['Perangkat & teknologi', /^(Device|Desktop|Laptop|Monitor|Cpu|HardDrive|Keyboard|Mouse|Printer|Wifi|Bluetooth|Battery|Plug|Code|Terminal|Database|Cloud|Globe|Browser|AppWindow|QrCode|Barcode|Usb|SimCard)/],
  ['Orang & sosial', /^(User|Users|Person|Baby|Hand|Hands|Smiley|Mask|Gender|Heart|Thumbs|Share|SignIn|SignOut)/],
  ['Waktu & kalender', /^(Calendar|Clock|Timer|Hourglass|Alarm|Watch|History)/],
  ['Keuangan & belanja', /^(Currency|Money|Wallet|CreditCard|Bank|Shopping|Storefront|Receipt|Coins|PiggyBank|HandCoins|HandHeart|HandDeposit|HandWithdraw)/],
  ['Peta & perjalanan', /^(Map|Airplane|Car|Train|Boat|Bicycle|Bus|Taxi|Truck|Anchor|Tent|Mountains|Tree|Park|Building|House|Bed|Bathtub|Toilet)/],
  ['Cuaca & alam', /^(Sun|Moon|Cloud|Drop|Snowflake|Lightning|Rainbow|Wind|Thermometer|Leaf|Flower|Plant|Cat|Dog|Bird|Fish|Butterfly|Bug|PawPrint|Egg|Carrot|Apple|Orange)/],
  ['Bentuk & simbol', /^(Circle|Square|Triangle|Diamond|Hexagon|Pentagon|Octagon|Star|Sparkle|Seal|Check|X|Plus|Minus|Equals|Percent|Hash|Asterisk|Infinity|Math|Divide|Function)/],
  ['Editor & teks', /^(Text|Align|List|Table|Columns|Rows|Selection|Cursor|Pencil|Pen|Eraser|Highlighter|Paint|Palette|Eyedropper|Ruler|Scissors|Crop|FrameCorners)/],
  ['Keamanan & status', /^(Lock|Key|Shield|Eye|Fingerprint|Warning|Info|Question|Prohibit|CheckCircle|XCircle|SealCheck|SealWarning|SealQuestion|Identification|Password|Vault)/],
  ['Data & grafik', /^(Chart|Graph|Trend|Presentation|Gauge|Target|Crosshair|Funnel|Sort|MagnifyingGlass|Binoculars)/],
  ['Alat & pengaturan', /^(Gear|Wrench|Hammer|Screwdriver|Sliders|Toolbox|Magnet|Package|Cube|Stack|Layers|Grid|Dots|Squares|Circles|Rows|Columns)/],
];
export const GROUP_NAMES = [...GROUPS.map((g) => g[0]), 'Lainnya'];
export function groupOf(name) {
  for (const [label, re] of GROUPS) if (re.test(name)) return label;
  return 'Lainnya';
}
