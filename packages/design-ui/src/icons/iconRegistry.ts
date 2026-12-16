/**
 * iconRegistry.ts - 图标注册中心
 * @package @vxture/design-ui
 *
 * 功能：图标注册中心，唯一直接 import Phosphor 的文件
 *       业务层和其他模块不得直接引用 Phosphor，统一通过此文件访问
 *       新增图标：在此文件和 iconDictionary.ts 中同时添加
 *
 * ⚠️ 只能引 `@phosphor-icons/react/ssr`，不能引裸入口（#347）：裸入口是 CSR 构建，
 *    在模块作用域调用 createContext，而 react-server 运行时的 react 不导出它——
 *    任何在 RSC 里静态导入 /server 子集的消费方，next dev（无 DCE）会直接 500。
 *    SSR 构建是同一套图标的无 context 版本，`weight` 等仍是普通 prop（本仓未用
 *    IconContext，故无功能损失），且让 Icon 真正可在 RSC 渲染而不止于可求值。
 *
 * @copyright Vxture Team
 * @layer Infrastructure
 * @category Registry
 */

// Per-icon SSR modules avoid eagerly compiling the complete upstream icon barrel in development.
import { SmileyIcon } from "@phosphor-icons/react/dist/ssr/Smiley";
import { SmileySadIcon } from "@phosphor-icons/react/dist/ssr/SmileySad";
import { TrademarkIcon } from "@phosphor-icons/react/dist/ssr/Trademark";
import { ToggleLeftIcon } from "@phosphor-icons/react/dist/ssr/ToggleLeft";
import { HouseIcon } from "@phosphor-icons/react/dist/ssr/House";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowsLeftRight";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowUp";
import { ArrowLineUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowLineUp";
import { ArrowLineDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowLineDown";
import { PushPinSlashIcon } from "@phosphor-icons/react/dist/ssr/PushPinSlash";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { CaretUpIcon } from "@phosphor-icons/react/dist/ssr/CaretUp";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretDoubleUpIcon } from "@phosphor-icons/react/dist/ssr/CaretDoubleUp";
import { CaretDoubleDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDoubleDown";
import { CaretDoubleLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretDoubleLeft";
import { CaretDoubleRightIcon } from "@phosphor-icons/react/dist/ssr/CaretDoubleRight";
import { CaretLineLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLineLeft";
import { CaretLineRightIcon } from "@phosphor-icons/react/dist/ssr/CaretLineRight";
import { CaretUpDownIcon } from "@phosphor-icons/react/dist/ssr/CaretUpDown";
import { ArrowsDownUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowsDownUp";
import { ArrowsHorizontalIcon } from "@phosphor-icons/react/dist/ssr/ArrowsHorizontal";
import { ArrowsOutLineHorizontalIcon } from "@phosphor-icons/react/dist/ssr/ArrowsOutLineHorizontal";
import { ArrowBendUpLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowBendUpLeft";
import { ArrowBendUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowBendUpRight";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr/ArrowSquareOut";
import { LinkIcon } from "@phosphor-icons/react/dist/ssr/Link";
import { SortAscendingIcon } from "@phosphor-icons/react/dist/ssr/SortAscending";
import { SortDescendingIcon } from "@phosphor-icons/react/dist/ssr/SortDescending";
import { PushPinIcon } from "@phosphor-icons/react/dist/ssr/PushPin";
import { SidebarSimpleIcon } from "@phosphor-icons/react/dist/ssr/SidebarSimple";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { DotsNineIcon } from "@phosphor-icons/react/dist/ssr/DotsNine";
import { DotsThreeVerticalIcon } from "@phosphor-icons/react/dist/ssr/DotsThreeVertical";
import { GearSixIcon } from "@phosphor-icons/react/dist/ssr/GearSix";
import { BellIcon } from "@phosphor-icons/react/dist/ssr/Bell";
import { PencilIcon } from "@phosphor-icons/react/dist/ssr/Pencil";
import { KeyIcon } from "@phosphor-icons/react/dist/ssr/Key";
import { LockIcon } from "@phosphor-icons/react/dist/ssr/Lock";
import { EyeIcon } from "@phosphor-icons/react/dist/ssr/Eye";
import { EyeSlashIcon } from "@phosphor-icons/react/dist/ssr/EyeSlash";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr/Trash";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { CopyIcon } from "@phosphor-icons/react/dist/ssr/Copy";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { StopIcon } from "@phosphor-icons/react/dist/ssr/Stop";
import { TextIndentIcon } from "@phosphor-icons/react/dist/ssr/TextIndent";
import { TextOutdentIcon } from "@phosphor-icons/react/dist/ssr/TextOutdent";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import { UploadSimpleIcon } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowCounterClockwise";
import { FunnelIcon } from "@phosphor-icons/react/dist/ssr/Funnel";
import { ShareNetworkIcon } from "@phosphor-icons/react/dist/ssr/ShareNetwork";
import { ArchiveIcon } from "@phosphor-icons/react/dist/ssr/Archive";
import { ProhibitIcon } from "@phosphor-icons/react/dist/ssr/Prohibit";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { DotsThreeIcon } from "@phosphor-icons/react/dist/ssr/DotsThree";
import { DotsSixVerticalIcon } from "@phosphor-icons/react/dist/ssr/DotsSixVertical";
import { PrinterIcon } from "@phosphor-icons/react/dist/ssr/Printer";
import { PowerIcon } from "@phosphor-icons/react/dist/ssr/Power";
import { SignInIcon } from "@phosphor-icons/react/dist/ssr/SignIn";
import { QrCodeIcon } from "@phosphor-icons/react/dist/ssr/QrCode";
import { FloppyDiskIcon } from "@phosphor-icons/react/dist/ssr/FloppyDisk";
import { TextTIcon } from "@phosphor-icons/react/dist/ssr/TextT";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { TargetIcon } from "@phosphor-icons/react/dist/ssr/Target";
import { PercentIcon } from "@phosphor-icons/react/dist/ssr/Percent";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { XCircleIcon } from "@phosphor-icons/react/dist/ssr/XCircle";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { CircleNotchIcon } from "@phosphor-icons/react/dist/ssr/CircleNotch";
import { CircleDashedIcon } from "@phosphor-icons/react/dist/ssr/CircleDashed";
import { FlagIcon } from "@phosphor-icons/react/dist/ssr/Flag";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";
import { RobotIcon } from "@phosphor-icons/react/dist/ssr/Robot";
import { TimerIcon } from "@phosphor-icons/react/dist/ssr/Timer";
import { FlowArrowIcon } from "@phosphor-icons/react/dist/ssr/FlowArrow";
import { PlayCircleIcon } from "@phosphor-icons/react/dist/ssr/PlayCircle";
import { DatabaseIcon } from "@phosphor-icons/react/dist/ssr/Database";
import { CloudIcon } from "@phosphor-icons/react/dist/ssr/Cloud";
import { PlugIcon } from "@phosphor-icons/react/dist/ssr/Plug";
import { EraserIcon } from "@phosphor-icons/react/dist/ssr/Eraser";
import { CubeIcon } from "@phosphor-icons/react/dist/ssr/Cube";
import { BuildingIcon } from "@phosphor-icons/react/dist/ssr/Building";
import { BankIcon } from "@phosphor-icons/react/dist/ssr/Bank";
import { CpuIcon } from "@phosphor-icons/react/dist/ssr/Cpu";
import { HardDrivesIcon } from "@phosphor-icons/react/dist/ssr/HardDrives";
import { RocketLaunchIcon } from "@phosphor-icons/react/dist/ssr/RocketLaunch";
import { TerminalWindowIcon } from "@phosphor-icons/react/dist/ssr/TerminalWindow";
import { PlugsConnectedIcon } from "@phosphor-icons/react/dist/ssr/PlugsConnected";
import { PuzzlePieceIcon } from "@phosphor-icons/react/dist/ssr/PuzzlePiece";
import { BrainIcon } from "@phosphor-icons/react/dist/ssr/Brain";
import { MagicWandIcon } from "@phosphor-icons/react/dist/ssr/MagicWand";
import { LightningIcon } from "@phosphor-icons/react/dist/ssr/Lightning";
import { FadersIcon } from "@phosphor-icons/react/dist/ssr/Faders";
import { PackageIcon } from "@phosphor-icons/react/dist/ssr/Package";
import { ChartBarIcon } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { TableIcon } from "@phosphor-icons/react/dist/ssr/Table";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { PiIcon } from "@phosphor-icons/react/dist/ssr/Pi";
import { GitForkIcon } from "@phosphor-icons/react/dist/ssr/GitFork";
import { LightbulbIcon } from "@phosphor-icons/react/dist/ssr/Lightbulb";
import { SparkleIcon } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { ChartLineUpIcon } from "@phosphor-icons/react/dist/ssr/ChartLineUp";
import { ChartPieSliceIcon } from "@phosphor-icons/react/dist/ssr/ChartPieSlice";
import { TreeStructureIcon } from "@phosphor-icons/react/dist/ssr/TreeStructure";
import { GitBranchIcon } from "@phosphor-icons/react/dist/ssr/GitBranch";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { KanbanIcon } from "@phosphor-icons/react/dist/ssr/Kanban";
import { FileIcon } from "@phosphor-icons/react/dist/ssr/File";
import { FileTextIcon } from "@phosphor-icons/react/dist/ssr/FileText";
import { FolderIcon } from "@phosphor-icons/react/dist/ssr/Folder";
import { FolderOpenIcon } from "@phosphor-icons/react/dist/ssr/FolderOpen";
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { NewspaperIcon } from "@phosphor-icons/react/dist/ssr/Newspaper";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { HandshakeIcon } from "@phosphor-icons/react/dist/ssr/Handshake";
import { ReceiptIcon } from "@phosphor-icons/react/dist/ssr/Receipt";
import { WalletIcon } from "@phosphor-icons/react/dist/ssr/Wallet";
import { CoinsIcon } from "@phosphor-icons/react/dist/ssr/Coins";
import { CurrencyCnyIcon } from "@phosphor-icons/react/dist/ssr/CurrencyCny";
import { TicketIcon } from "@phosphor-icons/react/dist/ssr/Ticket";
import { GiftIcon } from "@phosphor-icons/react/dist/ssr/Gift";
import { ScalesIcon } from "@phosphor-icons/react/dist/ssr/Scales";
import { GaugeIcon } from "@phosphor-icons/react/dist/ssr/Gauge";
import { TrendUpIcon } from "@phosphor-icons/react/dist/ssr/TrendUp";
import { TrendDownIcon } from "@phosphor-icons/react/dist/ssr/TrendDown";
import { ChartLineIcon } from "@phosphor-icons/react/dist/ssr/ChartLine";
import { ChartPieIcon } from "@phosphor-icons/react/dist/ssr/ChartPie";
import { ShieldIcon } from "@phosphor-icons/react/dist/ssr/Shield";
import { ShieldWarningIcon } from "@phosphor-icons/react/dist/ssr/ShieldWarning";
import { FingerprintIcon } from "@phosphor-icons/react/dist/ssr/Fingerprint";
import { CertificateIcon } from "@phosphor-icons/react/dist/ssr/Certificate";
import { LockOpenIcon } from "@phosphor-icons/react/dist/ssr/LockOpen";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { UserSwitchIcon } from "@phosphor-icons/react/dist/ssr/UserSwitch";
import { BuildingsIcon } from "@phosphor-icons/react/dist/ssr/Buildings";
import { BuildingOfficeIcon } from "@phosphor-icons/react/dist/ssr/BuildingOffice";
import { BuildingApartmentIcon } from "@phosphor-icons/react/dist/ssr/BuildingApartment";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import { MedalIcon } from "@phosphor-icons/react/dist/ssr/Medal";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { UserPlusIcon } from "@phosphor-icons/react/dist/ssr/UserPlus";
import { UserCircleIcon } from "@phosphor-icons/react/dist/ssr/UserCircle";
import { EnvelopeIcon } from "@phosphor-icons/react/dist/ssr/Envelope";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { WechatLogoIcon } from "@phosphor-icons/react/dist/ssr/WechatLogo";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { ChatCircleIcon } from "@phosphor-icons/react/dist/ssr/ChatCircle";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/ssr/PaperPlaneTilt";
import { MegaphoneIcon } from "@phosphor-icons/react/dist/ssr/Megaphone";
import { HeadsetIcon } from "@phosphor-icons/react/dist/ssr/Headset";
import { VideoCameraIcon } from "@phosphor-icons/react/dist/ssr/VideoCamera";
import { MicrophoneIcon } from "@phosphor-icons/react/dist/ssr/Microphone";
import { PaperclipIcon } from "@phosphor-icons/react/dist/ssr/Paperclip";
import { ImageIcon } from "@phosphor-icons/react/dist/ssr/Image";
import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleDots";
import { WaveformIcon } from "@phosphor-icons/react/dist/ssr/Waveform";
import { TranslateIcon } from "@phosphor-icons/react/dist/ssr/Translate";
import { CalendarIcon } from "@phosphor-icons/react/dist/ssr/Calendar";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ClockCounterClockwise";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { CityIcon } from "@phosphor-icons/react/dist/ssr/City";
import { HospitalIcon } from "@phosphor-icons/react/dist/ssr/Hospital";
import { HouseLineIcon } from "@phosphor-icons/react/dist/ssr/HouseLine";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { ArrowsOutSimpleIcon } from "@phosphor-icons/react/dist/ssr/ArrowsOutSimple";
import { ArrowsInSimpleIcon } from "@phosphor-icons/react/dist/ssr/ArrowsInSimple";
import { CornersOutIcon } from "@phosphor-icons/react/dist/ssr/CornersOut";
import { CornersInIcon } from "@phosphor-icons/react/dist/ssr/CornersIn";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { ListBulletsIcon } from "@phosphor-icons/react/dist/ssr/ListBullets";
import { RowsIcon } from "@phosphor-icons/react/dist/ssr/Rows";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr/SignOut";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/ssr/DeviceMobile";
import { DesktopIcon } from "@phosphor-icons/react/dist/ssr/Desktop";
import { ThumbsUpIcon } from "@phosphor-icons/react/dist/ssr/ThumbsUp";
import { ThumbsDownIcon } from "@phosphor-icons/react/dist/ssr/ThumbsDown";
import { CaretLeftIcon as CaretLeftBoldIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon as CaretRightBoldIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { QuestionIcon } from "@phosphor-icons/react/dist/ssr/Question";

// 类型从裸入口取：`import type` 在编译期被完全擦除，不进运行时模块图，因此
// 不会把 CSR 构建的 createContext 带回 server 图（值导入必须走 /ssr，见上）。
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { IconName } from "./iconDictionary";

// ============================================================================
// 图标注册表
// ============================================================================

/**
 * Phosphor 图标组件映射
 *
 * 这是设计系统中唯一直接依赖 Phosphor Icons 的地方。
 * 每个语义 key 对应唯一的图标组件，无同义重复 key。
 */
export const iconRegistry: Record<IconName, PhosphorIcon> = {
  // ==========================================================================
  // 通用交互 - 导航
  // ==========================================================================
  home: HouseIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-left-right": ArrowsLeftRightIcon,
  "arrow-up": ArrowUpIcon,
  "arrow-line-up": ArrowLineUpIcon,
  "arrow-line-down": ArrowLineDownIcon,
  "push-pin-slash": PushPinSlashIcon,
  "arrow-down": ArrowDownIcon,
  "arrow-long-right": ArrowRightIcon,
  "chevron-left": CaretLeftIcon,
  "chevron-right": CaretRightIcon,
  "chevron-up": CaretUpIcon,
  "chevron-down": CaretDownIcon,
  "caret-double-up": CaretDoubleUpIcon,
  "caret-double-down": CaretDoubleDownIcon,
  "caret-double-left": CaretDoubleLeftIcon,
  "caret-double-right": CaretDoubleRightIcon,
  "caret-line-left": CaretLineLeftIcon,
  "caret-line-right": CaretLineRightIcon,
  "caret-up-down": CaretUpDownIcon,
  "arrows-down-up": ArrowsDownUpIcon,
  "arrows-horizontal": ArrowsHorizontalIcon,
  "content-width": ArrowsOutLineHorizontalIcon,
  "arrow-bend-up-left": ArrowBendUpLeftIcon,
  "arrow-bend-up-right": ArrowBendUpRightIcon,
  "squares-four": SquaresFourIcon,
  "external-link": ArrowSquareOutIcon,
  link: LinkIcon,
  "sort-ascending": SortAscendingIcon,
  "sort-descending": SortDescendingIcon,
  "push-pin": PushPinIcon,
  sidebar: SidebarSimpleIcon,

  // ==========================================================================
  // 通用交互 - 操作
  // ==========================================================================
  search: MagnifyingGlassIcon,
  "app-grid": DotsNineIcon,
  settings: GearSixIcon,
  help: QuestionIcon,
  bell: BellIcon,
  "more-vertical": DotsThreeVerticalIcon,
  edit: PencilIcon,
  key: KeyIcon,
  lock: LockIcon,
  eye: EyeIcon,
  "eye-slash": EyeSlashIcon,
  trash: TrashIcon,
  plus: PlusIcon,
  minus: MinusIcon,
  x: XIcon,
  check: CheckIcon,
  "check-circle": CheckCircleIcon,
  copy: CopyIcon,
  play: PlayIcon,
  stop: StopIcon,
  "text-indent": TextIndentIcon,
  "text-outdent": TextOutdentIcon,
  download: DownloadSimpleIcon,
  upload: UploadSimpleIcon,
  refresh: ArrowsClockwiseIcon,
  undo: ArrowCounterClockwiseIcon,
  filter: FunnelIcon,
  share: ShareNetworkIcon,
  archive: ArchiveIcon,
  prohibit: ProhibitIcon,
  pause: PauseIcon,
  "dots-three": DotsThreeIcon,
  smiley: SmileyIcon,
  "smiley-sad": SmileySadIcon,
  drag: DotsSixVerticalIcon,
  printer: PrinterIcon,
  power: PowerIcon,
  "sign-in": SignInIcon,
  "qr-code": QrCodeIcon,
  save: FloppyDiskIcon,
  "text-t": TextTIcon,
  "list-checks": ListChecksIcon,
  target: TargetIcon,
  timer: TimerIcon,
  percent: PercentIcon,

  // ==========================================================================
  // 通用交互 - 状态
  // ==========================================================================
  success: CheckCircleIcon,
  error: XCircleIcon,
  warning: WarningCircleIcon,
  info: InfoIcon,
  spinner: CircleNotchIcon,
  "circle-dashed": CircleDashedIcon,
  flag: FlagIcon,
  trademark: TrademarkIcon,
  "toggle-left": ToggleLeftIcon,
  "seal-check": SealCheckIcon,

  // ==========================================================================
  // 云服务/智能体 - 平台
  // ==========================================================================
  agent: RobotIcon,
  // 曾与 timer 三语义共挂 TimerIcon（遗留错配），2026-08-02 各归其形。
  workflow: FlowArrowIcon,
  // 触发＝启动一段流程；与 play（媒体播放）分形。
  trigger: PlayCircleIcon,
  database: DatabaseIcon,
  cloud: CloudIcon,
  plug: PlugIcon,
  server: EraserIcon,
  cube: CubeIcon,
  // 柱廊建筑＝馆藏/机构，与 building（单体楼宇）分形。
  "building-library": BankIcon,
  cpu: CpuIcon,
  "hard-drive": HardDrivesIcon,
  rocket: RocketLaunchIcon,
  terminal: TerminalWindowIcon,
  "plugs-connected": PlugsConnectedIcon,
  puzzle: PuzzlePieceIcon,
  brain: BrainIcon,
  "magic-wand": MagicWandIcon,
  lightning: LightningIcon,
  faders: FadersIcon,
  package: PackageIcon,

  // ==========================================================================
  // 云服务/智能体 - 数据
  // ==========================================================================
  "chart-bar": ChartBarIcon,
  table: TableIcon,
  code: CodeIcon,
  api: PiIcon,
  graph: GitForkIcon,
  lightbulb: LightbulbIcon,
  sparkles: SparkleIcon,
  "shield-check": ShieldCheckIcon,
  "chart-line-up": ChartLineUpIcon,
  "chart-pie-slice": ChartPieSliceIcon,
  "tree-structure": TreeStructureIcon,
  "git-branch": GitBranchIcon,
  stack: StackIcon,
  kanban: KanbanIcon,

  // ==========================================================================
  // 文件与文档
  // ==========================================================================
  file: FileIcon,
  "file-text": FileTextIcon,
  folder: FolderIcon,
  "folder-open": FolderOpenIcon,
  clipboard: ClipboardTextIcon,
  "book-open": BookOpenIcon,
  newspaper: NewspaperIcon,
  "graduation-cap": GraduationCapIcon,

  // ==========================================================================
  // 商业与账务
  // ==========================================================================
  "credit-card": CreditCardIcon,
  handshake: HandshakeIcon,
  receipt: ReceiptIcon,
  wallet: WalletIcon,
  coins: CoinsIcon,
  "currency-cny": CurrencyCnyIcon,
  ticket: TicketIcon,
  gift: GiftIcon,
  scales: ScalesIcon,
  gauge: GaugeIcon,
  "trend-up": TrendUpIcon,
  "trend-down": TrendDownIcon,
  "chart-line": ChartLineIcon,
  "chart-pie": ChartPieIcon,

  // ==========================================================================
  // 安全与凭证
  // ==========================================================================
  shield: ShieldIcon,
  "shield-warning": ShieldWarningIcon,
  fingerprint: FingerprintIcon,
  certificate: CertificateIcon,
  "lock-open": LockOpenIcon,

  // ==========================================================================
  // 用户/组织
  // ==========================================================================
  user: UserIcon,
  role: UsersIcon,
  "user-switch": UserSwitchIcon,
  buildings: BuildingsIcon,
  workspace: CubeIcon,
  users: UsersIcon,
  medal: MedalIcon,
  star: StarIcon,
  "user-plus": UserPlusIcon,
  "user-circle": UserCircleIcon,
  building: BuildingIcon,
  // 带门脸的办公楼＝个人租户的主体标识，与 building（朴素单体楼）分形。
  "building-office": BuildingOfficeIcon,
  "building-apartment": BuildingApartmentIcon,

  // ==========================================================================
  // 通讯/联系
  // ==========================================================================
  mail: EnvelopeIcon,
  phone: PhoneIcon,
  wechat: WechatLogoIcon,
  github: GithubLogoIcon,
  linkedin: LinkedinLogoIcon,
  "chat-circle": ChatCircleIcon,
  "paperplane-tilt": PaperPlaneTiltIcon,
  megaphone: MegaphoneIcon,
  headset: HeadsetIcon,
  "video-camera": VideoCameraIcon,
  microphone: MicrophoneIcon,
  paperclip: PaperclipIcon,
  image: ImageIcon,
  "chat-dots": ChatCircleDotsIcon,
  waveform: WaveformIcon,
  translate: TranslateIcon,

  // ==========================================================================
  // 时间/日历
  // ==========================================================================
  calendar: CalendarIcon,
  clock: ClockIcon,
  "clock-counter-clockwise": ClockCounterClockwiseIcon,

  // ==========================================================================
  // 地图/位置
  // ==========================================================================
  "map-pin": MapPinIcon,
  city: CityIcon,
  hospital: HospitalIcon,
  "house-line": HouseLineIcon,

  // ==========================================================================
  // 主题/显示
  // ==========================================================================
  sun: SunIcon,
  moon: MoonIcon,
  globe: GlobeIcon,
  maximize: ArrowsOutSimpleIcon,
  minimize: ArrowsInSimpleIcon,
  "corners-out": CornersOutIcon,
  "corners-in": CornersInIcon,
  list: ListIcon,
  "list-bullets": ListBulletsIcon,
  rows: RowsIcon,
  "sign-out": SignOutIcon,
  "device-mobile": DeviceMobileIcon,
  desktop: DesktopIcon,

  // ==========================================================================
  // 反馈与互动
  // ==========================================================================
  "thumbs-up": ThumbsUpIcon,
  "thumbs-down": ThumbsDownIcon,

  // ==========================================================================
  // 其他
  // ==========================================================================
  "caret-left-bold": CaretLeftBoldIcon,
  "caret-right-bold": CaretRightBoldIcon,

  // ==========================================================================
  // 系统保留（勿删）
  // ==========================================================================
  placeholder: QuestionIcon,
};
