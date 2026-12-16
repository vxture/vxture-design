/**
 * components/composite/index.ts - 组合组件层导出入口。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Index
 *
 * 本目录放**零业务的组合件**：由 base 单件拼装、直接给 props 可用（"可被产品侧
 * 二次封装"是允许项不是门槛）。收录门槛是产品实据，不是设想：一个件要进来，
 * 得先在多个消费方里被各自重写过。
 *
 * 两条硬边界：
 * 1. **零业务**。组合件只认形状不认业务含义——`DataTable` 有列定义，没有
 *    "租户列表"。带业务归属的面板（UserPanel / TenantPanel 一类）不进本包，
 *    由 Framework 的平台适配层组合；DS 只保留展示结构与数据插槽。
 * 2. **不带产品专名**（D16）。没有 console-* / admin-* / platform-* 前缀。
 */

export * from "./data/ActionMenu";
export * from "./data/BulkActionBar";
export * from "./form/Combobox";
export * from "./form/SearchSelect";
export * from "./data/DataTable";
export * from "./form/DatePicker";
export * from "./form/DialogForm";
export * from "./form/DestructiveButton";
export * from "./overlay/ConfirmDestructive";
export * from "./form/FieldTier";
export * from "./data/BarChart";
export * from "./data/FilterBar";
export * from "./data/FilterPopover";
export * from "./data/ViewModeSwitch";
export * from "./data/EntryCard";
export * from "./data/MetricCard";
export * from "./data/MetricListCard";
export * from "./data/MetricGrid";
export * from "./data/MetricSummary";
export * from "./data/TableTitleCell";
export * from "./data/ListCard";
export * from "./data/LabeledValue";
export * from "./data/FactList";
export * from "./structure/DetailList";
export * from "./structure/EditableRow";
export * from "./structure/PanelCard";
export * from "./structure/PanelList";
export * from "./structure/PanelItem";
export * from "./structure/Section";
export * from "./structure/SectionHeader";
export * from "./structure/SectionNav";
export { ViewHeader } from "./structure/ViewHeader";
export type { PageHeaderProps } from "./structure/ViewHeader";

export * from "./data/PhoneNumber";

export * from "./data/DataPagination";

export * from "./form/FileTrigger";
export * from "./structure/HeroBanner";
export * from "./data/StageProgress";
export * from "./data/WorkCard";
