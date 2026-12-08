/**
 * DataTable.tsx - 表格骨架。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 *
 * 列由 `columns` 描述，单元格取值由 `cell` 回调给出——DS 不认业务字段，只认形状。
 *
 * 三态一次定齐：加载中出骨架行（保持表格高度，不让页面跳），空态出 `EmptyState`，
 * 有数据出行。原实现三者是三段各写各的 markup，加载与空态都只有一行居中文字。
 *
 * 选择态由本件出复选框，`selectedKeys` 受控——`BulkActionBar` 要的就是这个集合，
 * 两件对得上才不会各自实现一遍全选/半选。表头那个复选框的半选态必须走
 * `indeterminate`，不能靠给它换个图标。表头复选框只加减**本页**的 key，
 * 页外选中项不动（见 `toggleAll`）。
 *
 * 相对原实现：删 `className` / `headerClassName` / `cellClassName` 三个列级逃生口
 * （列的对齐由 `align` 表达，其余交给单元格内容）与 `getRowClassName`——按行改样式
 * 等于把行的视觉状态交回调用方，行选中与行禁用本件自己画。
 *
 * 透明模式（workplan §1 V5）：表格不套容器卡。它直接浮在页面底色上，结构由
 * 三条线定义——顶边实线开区块，表头下实线，行间虚线。首末列内边距归零，
 * 让表格文字与上下文的左右缘对齐（admin 的表格就是靠这个嵌进页面的）。
 *
 * 列的对齐是一条**约定**，不是每张表各自决定（2026-08-05 owner 定，
 * 2026-09-07 owner 重订为下表）：
 *
 * | 列                        | 宽       | 数据格                              |
 * | ------------------------- | -------- | ----------------------------------- |
 * | 选择 / 展开 / 占位        | 64px     | 居中（三者同轴，同时只出现一个）    |
 * | 序号                      | 64px     | 居中，表头写 `#`                    |
 * | 首列（标题列）            | 自适应   | 居左——`TableTitleCell` 两行主副     |
 * | 金额                      | 自适应   | 居中的定宽块，块内右对齐（`align:"money"`）|
 * | 纯数值（计数/用量/大小）  | 自适应   | 同上一档，不带货币符号（`align:"numeric"`）|
 * | 其余列（含短数字）        | 自适应   | 居中（**默认值**，不必写）          |
 * | 操作                      | 64px     | 右对齐；见 `ACTION_COL`             |
 *
 * **默认值随位置**（2026-09-07）：首列 `left`、其余 `center`。规范因此由本件结构性
 * 保证，调用方一行 `align` 都不必写；首列不是标题的表自己写 `align:"center"` 覆盖。
 * 此前默认是 `left`，等于把"其余列居中"这条规范摊派给每一个调用点去记。
 *
 * **表头一律居中，且是常规字重的正文字号**，与该列数据的 `align` 无关：列名是
 * 框架信息，不是展示重点，不该比它标注的数据更重、也不必跟着数据摆。序号列的
 * 列名写 `#`——"序号"三个字比它下面的数字还长。
 * （这一条 2026-08 起就已经是代码的实际行为，但上面曾同时写着"表头与数据行共用
 * 同一个 align 轴"——两句互相矛盾，读注释的人会以为表头跟着 `align` 走。删掉那句。）
 *
 * 三根固定列（选择 / 序号 / 操作）都是 `w-table-col-fixed`（64px，三档密度一致）+
 * 居中，两端等宽，表格不会因为最右侧靠右对齐而在视觉上偏出去。
 *
 * **宽度与下限一起给**（`w-` + `min-w-`，12.8.1）。自动表格布局里 `width` 只是建议值：
 * 列多、内容宽的表放不下时，浏览器按各列 min-content 回收宽度，只有一个复选框或一个
 * 序号的固定列最先被压扁。2026-09-15 opera 线上实测：接入凭据（9 列）序号列 40px、
 * 选择列 48px，能力注册、任务调度、Atlas 请求日志同样被压到 44～48px。下限钉住 64px，
 * 挤不下时由表格自己的横向滚动兜住，而不是牺牲这三根列。
 *
 * （2026-09-15 以前借的是 `w-control-3xl`：控件高度族，随密度 48 / 56 / 64。默认密度
 * 下选择列、序号列实测 56px，操作列被按钮撑到 64px——三根「同宽」的列并不同宽，
 * 上表的 64px 只在宽松密度成立。列宽是版面结构，不是控件尺寸，故另立一档。）
 *
 * 三根固定列**不**参与首末列零边距——`first:` 选择器认的是 DOM 里真实的第一个
 * `<td>`，选择列一旦存在就是它，零边距会把复选框顶到容器边界外观（2026-08-03
 * owner 实测抓到）。零边距的意图仍在：没有选择/序号列时，业务首列照常贴边
 * 对齐上下文。
 *
 * **行不表达业务语气。** 曾短暂给过 `rowTone`（行首 2px 色缘），实测很难看：
 * 一屏几十行，左缘的彩色短线读成一列断续的碎点，既不成列也不成块。业务语气
 * 由**状态列**表达——需要语气的表格约定必须有一列状态，用 `StatusBadge` 出标，
 * 那里的语气有形状、有文字、可读可筛。行只表达交互态（hover / 选中）。
 *
 * hover / 选中的底色只在**每个单元格自己**身上画一遍，`<tr>` 本体不着色。
 * `accent` / `surface-selected` 都是半透明 token（品牌色 8–15% alpha）——如果
 * `<tr>` 也画一层、锁定列再在其上画一层，两层半透明会叠加合成，锁定列的颜色
 * 会比其余单元格明显更深（2026-08-03 owner 实测抓到：同一个 token 画了两遍，
 * 不是两个不同的颜色在打架）。改法：`<tr>` 只留 `group` 作为 hover 触发源，
 * 每个 `<td>`（含锁定列）各自订阅一次 `group-hover:` / `isSelected`，全表只有
 * 一层色。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import { hairline, interactive } from "../../../styles/recipes";
import { Icon } from "../../../icons";
import { Checkbox } from "../../base/form/Checkbox";
import { Skeleton } from "../../base/display/Skeleton";
import { EmptyState } from "../../base/display/EmptyState";

/**
 * 单元格对齐。
 *
 * **默认值随列的位置**（owner 2026-09-07）:首列 `left`,其余 `center`。对齐规范
 * 因此由本件结构性地保证,调用方一行 `align` 都不必写;首列不是标题的表自己写
 * `align: "center"` 覆盖即可。
 *
 * **数值列分三种，别混**（owner 2026-09-07 逐轮定稿）：
 *
 * | 值的形态                       | 档位        | 为什么 |
 * | ------------------------------ | ----------- | ------ |
 * | 金额（带货币符号）             | `"money"`   | 个位要对齐；符号由调用方给 |
 * | 纯数值（计数、用量、大小）     | `"numeric"` | 个位要对齐；不带符号 |
 * | 短数字（枚举、单位数、百分比） | 默认居中    | 不需要对齐；套定宽块只会让左边空一大截 |
 *
 * `money` 与 `numeric` **当前渲染完全相同**（同一个定宽块，见 `ALIGN` / `NUMBER_CELL`），
 * 但它们不是同一件事：分开命名是为了「这一列是钱」这个事实在代码里可见，也让两者日后
 * 能各自演进（比如金额将来可能由件统一补符号或按币种排版）。**不要因为渲染一样就把
 * 它们合成一个**——合了以后再想分开，就得回头翻每一个调用点判断它是不是钱。
 */
export type DataTableAlign = "left" | "center" | "right" | "numeric" | "money";

export type DataTableSortDirection = "asc" | "desc";

/**
 * 内容列的宽度分档——不是自由值。文件头"删 className 逃生口"针对的是任意 CSS，
 * 不是受控词表：`align` 一直是词表，`width` 只是把"占多少横向空间"也收进同一种
 * 形状，而不是任由浏览器的表格 auto 布局按单元格内容宽度乱分（2026-08-12，起因
 * 是 atlas 六张表各自 auto 出不同比例，肉眼看不出"同一套表"）。省下来的空间由
 * 浏览器自动分给没设 `width` 的列——约定上那应该是主列（标题/描述），所以只给
 * 状态、类型、计数这类短内容列标宽度，主列永远留 `"auto"`（不设）。
 *
 * 是**最小宽度**，不是定宽（2026-08-12 由固定 `w-*` 改过来，runos 板块核对时
 * 发现原先的固定宽度太窄，个别列内容比列宽本身还长）。同档的列对齐后视觉宽度
 * 一致是常态，但某一行内容一旦超出这个下限，列跟着撑开，不强行截断——状态、
 * 类型这类值域本就有限的列不会触发，真触发的多半是本该给更宽档位的列，撑开
 * 是暴露问题而不是掩盖它。
 */
export type DataTableColumnWidth = "auto" | "xs" | "sm" | "md" | "lg";

/**
 * `money` / `numeric` 要的是「别贴着列的右缘」（owner 2026-09-07，让步后的口径：可以
 * 不严格居中，但不能挤在右边），同时一列数值之间个位对个位。两者用同一个块。
 *
 * **做法：列宽不动，列内放一个居中的定宽块，值在块内右对齐**（见 `NUMBER_CELL`）。
 * 单元格本身 `text-center`，块因此在列内居中、永远碰不到右缘；块内 `text-right`
 * 让各行的个位落在同一条线上；块定宽保证各行的块等宽、右缘同线。
 *
 * 走过两条弯路，都记在这里免得再走：
 * - `pr-2xl`（只加右内边距）：左 16 右 40 的不对称把数字整体推向右侧，更靠右了。
 * - `px-2xl` + `w-px`（让列收缩到内容宽）：**方向错了**——`w-px` 是把富余宽度推给
 *   其它列，等于用别的列的宽度换这一列的观感，整表的列比例被这一列绑架。列宽该由
 *   内容与布局决定，观感问题在**列内**解决。
 *
 * **短数字**（枚举、单位数、百分比）不走这两档，走默认的居中：它们不需要个位对齐，
 * 套上定宽块只会让左边空出一大截。要不要对齐看的是「这一列的值会不会差出量级」，
 * 不是「它是不是数字」。
 */
const ALIGN: Record<DataTableAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  // 两档同轴：居中的是块，值在块内右对齐（见 NUMBER_CELL）。
  numeric: "text-center",
  money: "text-center",
};

/** 走定宽块的两个档。加档位时改这里，渲染分支不必跟着散开。 */
const BLOCK_ALIGNS = new Set<DataTableAlign>(["numeric", "money"]);

/** Numeric blocks share the widest rendered formatted value in their column.
 * Measure text ranges rather than the styled span width, avoiding feedback loops.
 * Resize/font changes remeasure; pagination/data changes replace the measured set.
 * Cell layout remains centered and the shared inner block remains right aligned.
 */
const NUMBER_CELL = "inline-block text-right tabular-nums whitespace-nowrap";

/** 首列是标题列,居左;其余居中。`align` 显式给了就以显式的为准。 */
const defaultAlign = (columnIndex: number): DataTableAlign =>
  columnIndex === 0 ? "left" : "center";

/**
 * 可排序表头的方向标：**上下一对箭头，按当前方向高亮其中一支**（owner 2026-09-07）。
 *
 * 此前是**单个** `arrow-up` / `arrow-down`：未排序时画一个淡的向上箭头——那是在说
 * 「点了会升序」，可它看起来更像「现在是升序」。一个箭头没法同时表达「可排序」与
 * 「当前按哪个方向」，于是两件事挤在一个字形上，读起来含混（owner：箭头太丑）。
 *
 * 一对箭头把两件事分开：**两支都在** = 这一列可排序；**哪支亮** = 当前是哪个方向；
 * 都不亮 = 可排序但当前没按它排。用 `chevron` 而不是 `arrow`：箭杆在 10px 上糊成
 * 一团，只留箭头更干净。合体的 `caret-up-down` 是一个字形，分不开着色，做不到按需高亮。
 *
 * 整块 `aria-hidden`：方向已由 `<th aria-sort>` 报给读屏器（就在上面），这里再报一遍
 * 是重复信息。
 */
function SortMarker({
  direction,
}: {
  readonly direction: DataTableSortDirection | null;
}) {
  return (
    <span className="inline-flex flex-col leading-none" aria-hidden="true">
      <Icon
        name="chevron-up"
        size={10}
        className={direction === "asc" ? "text-foreground" : "opacity-muted"}
      />
      <Icon
        name="chevron-down"
        size={10}
        className={direction === "desc" ? "text-foreground" : "opacity-muted"}
      />
    </span>
  );
}

const WIDTH: Record<Exclude<DataTableColumnWidth, "auto">, string> = {
  xs: "min-w-table-col-xs", // 短徽标：状态、类型这类二选几枚举
  sm: "min-w-table-col-sm", // 数字、日期一类定长信息
  md: "min-w-table-col-md", // 中等信息列，多个短字段并排、或多枚徽标
  lg: "min-w-table-col-lg", // 需要比 md 更宽、但仍希望与同档列对齐的列
};

/** 选择列 / 序号列 / 操作列共用：固定 64px（不随密度）、居中，不吃首末列零边距。 */
const EDGE_COL =
  "w-table-col-fixed min-w-table-col-fixed px-table-inset text-center";

/**
 * 操作列：与选择列 / 序号列**同一个定宽** `w-table-col-fixed`，三根固定列两端等宽。
 *
 * 2026-08-21 曾改成 `min-w-`，本意是让「主操作按钮 + ⋯ 菜单」并排的形态能撑开。
 * 但 `min-w` 在 `w-full` 的自动布局里还有一个没预料到的后果：**这一列会去分表格的
 * 富余宽度**，于是只有一个汇聚菜单时列宽也远不止 64px，钉在右侧的锁定列显得又宽又空
 * （owner 2026-09-07 在预览页看出来）。
 *
 * 回到定宽同时保住并排形态：自动布局里 `width` 是**建议值**，内容的 min-content 更宽
 * 时列照样撑开（`min-w-table-col-fixed` 只管下限，不挡撑开）。所以单个图标 → 正好 64px；两三个按钮 → 按需撑开。定宽的真正作用是
 * **不再参与富余分配**。
 *
 * **右对齐而不是居中**（owner 2026-09-07）。两种形态下要求**汇聚按钮落在同一个 x**，
 * 否则一屏里既有单按钮行又有多按钮行时，最右那个菜单在各行之间左右跳。居中做不到
 * ——多按钮时整组居中，汇聚按钮被前面的按钮推着往右；右对齐做得到：最后一个元素永远
 * 贴同一条右内缘。而只有一个按钮时，64px 减去两侧 `px-md` 后它正好填满内容盒，
 * **看起来仍是居中的**。两个要求由同一条规则满足，调用方不必声明自己是哪种形态；
 * 前提是把汇聚菜单放在最后——这本就是既有惯例。
 */
const ACTION_COL =
  "w-table-col-fixed min-w-table-col-fixed px-table-inset text-right";

/**
 * `Checkbox` 自己的命中区外扩默认给的是 `after:-inset-x-lg`（表单场景够宽，
 * 撑不出问题）。选择列只有 `EDGE_COL` 减去左右 `px-md` 那点内容宽——下面的数字
 * 是列宽还随密度变化时（2026-08-12）量的；2026-09-15 起列宽固定 64px，内容宽只会
 * 更宽，结论不变。当时 default 密度下量出来是 24px，checkbox 本体 16px 居中，两侧各只剩 4px 富余，`-lg`
 * 要 24px 每侧，实测（2026-08-12 浏览器量的，不是算的）命中区两侧各溢出
 * EDGE_COL 边界 4px，蹭进相邻的序号列/表格外沿。缩到 `-md`（16px）三档密度
 * 下都有正富余（default 4px、compact 16px、comfortable 8px），仍比 16px 的框
 * 本身宽得多，没有退回"点不中"的老问题。 */
const EDGE_CHECKBOX_CLASS = "after:-inset-x-md";

export interface DataTableColumn<TRow> {
  readonly id: string;
  readonly header: React.ReactNode;
  readonly cell: (row: TRow, rowIndex: number) => React.ReactNode;
  /**
   * 数据单元格对齐：首业务列默认left，其余默认center；numeric/money使用列内居中、内部右对齐的统一数值块。表头始终居中。
   */
  readonly align?: DataTableAlign;
  /**
   * 列宽分档，默认 `"auto"`（不设宽度，交给浏览器按内容分配）。主列（标题/
   * 描述）留默认；状态、类型、计数这类短内容列标一档，把空间让给主列。
   */
  readonly width?: DataTableColumnWidth;
  /** 可排序。排序本身由调用方做，本件只出表头控件与方向指示。 */
  readonly sortable?: boolean;
}

export interface DataTableSort {
  readonly columnId: string;
  readonly direction: DataTableSortDirection;
}

export interface DataTableProps<TRow> {
  readonly columns: readonly DataTableColumn<TRow>[];
  readonly rows: readonly TRow[];
  readonly rowKey: (row: TRow, rowIndex: number) => string;
  readonly loading?: boolean;
  /** 加载态渲染多少条骨架行。取列表常用页长的一半即可，只为撑住高度。 */
  readonly loadingRows?: number;
  /**
   * 无数据时铺在表体里的内容，通常是一个 `EmptyState`。不传出 DS 默认空态。
   *
   * 是一个槽而不是 `emptyTitle` / `emptyDescription` / `emptyAction` 三件：本件管
   * 空态**摆在哪**，不管它长什么样——与 `footer` 同一个道理。三件式那版让本件替
   * `EmptyState` 转发参数，`EmptyState` 每加一个能力这里就要跟着加一个 props。
   */
  readonly empty?: React.ReactNode;
  readonly sort?: DataTableSort;
  readonly onSortChange?: (sort: DataTableSort) => void;
  /** 给了才出复选框列。 */
  readonly selectedKeys?: readonly string[];
  readonly onSelectionChange?: (keys: readonly string[]) => void;
  /**
   * 哪些行可勾选。缺省全部可选。
   *
   * 为**一张表里混着两级行**的场合而有：父行是对象、子行是它的附属明细，勾选一条
   * 附属明细没有意义。返回 `false` 的行不出复选框（而不是出一个点了没反应的），
   * 也不参与表头全选的计数——否则"全选"会因为几条永远选不上的行而永远显示半选。
   */
  readonly isRowSelectable?: (row: TRow, rowIndex: number) => boolean;
  /**
   * 非选择表给了才出序号列；选择表始终合并序号/复选框，indexStart指定起点（缺省1）。值为本页首行的序号——
   * 翻页时由调用方递进（`(page-1)*pageSize+1`），本件不认分页。
   */
  readonly indexStart?: number;
  /**
   * 给了才出行操作列：固定 64px、钉在最右、横向滚动时锁定不动（admin 列锁定
   * 惯例），内容居中——放的是单个图标触发器（`ActionMenu`），不是一排按钮。
   */
  readonly rowActions?: (row: TRow, rowIndex: number) => React.ReactNode;
  /** Single 32px icon target or externally visible action buttons (128px column). */
  readonly rowActionsMode?: "icon" | "buttons";
  /**
   * 展开一行时在它**正下方**渲染的内容，占满整行宽度。返回 `null` = 这一行不可
   * 展开，折叠列上不出箭头（而不是给一个点了没反应的箭头）。
   *
   * 用在"一级是汇总、二级是它的成员"这种归属关系上：二级内容与一级同处一张表，
   * 缩进对齐，比另开一页或弹抽屉更能说明"这些属于那个"。
   *
   * 三个属性一起给才生效，且展开态是**受控**的——由调用方持有，因为"全部展开 /
   * 全部收起"这类操作要能从表格外面按。
   */
  readonly expandedContent?: (row: TRow, rowIndex: number) => React.ReactNode;
  readonly expandedKeys?: readonly string[];
  readonly onExpandedChange?: (keys: readonly string[]) => void;
  /**
   * 行首留一格空位，宽度与选择／折叠列相同，**不提供任何功能**。
   *
   * 给嵌在展开行里的二级表用：它靠这一格与父表的行首对齐，于是"这些属于上面那
   * 一行"是从**列的对齐**读出来的，而不是靠一个缩进的盒子。二级表因此仍然是一张
   * 正常的表——选择列位置、序号列、操作列各就各位，只是选择那一格空着。
   */
  readonly leadingSpacer?: boolean;
  /* 没有 rowTone / getRowClassName：行不表达业务语气，见文件头。 */
  /** 表尾：分页、总数一类。渲染在虚线上边框之下，左右两端由调用方内容自摆。 */
  readonly footer?: React.ReactNode;
  /** 覆盖件自带的四处文案，见 `DataTableLabels`。只写要改的那几条。 */
  readonly labels?: DataTableLabels;
  readonly className?: string;
}

/**
 * 表格自带的四处文案。字符串多于两条的件在本仓一律收成 `labels` 对象
 * （`ShellSearchBox` / `ShellSidebarNav` / `ShellChrome` 同款），与两条以内
 * 走独立 prop 的做法分工。全部可缺省，只覆盖要改的那几条。
 *
 * 其中 `rowActions` 是**可见表头**，其余三条只给读屏——但读屏听见的也是文案，
 * 双语产品同样得能改。
 */
export interface DataTableLabels {
  /** 折叠列表头的隐藏列名。默认「展开」。 */
  readonly expand?: string;
  /** 表头复选框未全选时的可访问名。默认「全选本页」。 */
  readonly selectAll?: string;
  /** 表头复选框已全选时的可访问名。默认「取消本页全选」。 */
  readonly deselectAll?: string;
  /** 行内复选框的可访问名。默认「选择本行」。 */
  readonly selectRow?: string;
  /** 行操作列的表头文字（可见）。默认「操作」。 */
  readonly rowActions?: string;
}

const DEFAULT_LABELS: Required<DataTableLabels> = {
  expand: "Expand",
  selectAll: "Select all rows on this page",
  deselectAll: "Deselect all rows on this page",
  selectRow: "Select row",
  rowActions: "Actions",
};

function nextDirection(
  sort: DataTableSort | undefined,
  columnId: string,
): DataTableSortDirection {
  return sort?.columnId === columnId && sort.direction === "asc"
    ? "desc"
    : "asc";
}

function DataTable<TRow>({
  columns,
  rows,
  rowKey,
  loading = false,
  loadingRows = 5,
  empty,
  sort,
  onSortChange,
  selectedKeys,
  onSelectionChange,
  isRowSelectable,
  indexStart,
  rowActions,
  rowActionsMode = "icon",
  expandedContent,
  expandedKeys,
  onExpandedChange,
  leadingSpacer = false,
  footer,
  labels,
  className,
}: DataTableProps<TRow>) {
  const tableRef = React.useRef<HTMLTableElement>(null);
  const [numericWidths, setNumericWidths] = React.useState<
    Record<string, number>
  >({});
  React.useEffect(() => {
    const table = tableRef.current;
    if (!table) return;
    let frame = 0;
    const measure = () => {
      const widths: Record<string, number> = {};
      for (const cell of table.querySelectorAll<HTMLElement>(
        "[data-numeric-column]",
      )) {
        const range = document.createRange();
        if (typeof range.getBoundingClientRect !== "function") return;
        range.selectNodeContents(cell);
        const id = cell.dataset.numericColumn!;
        widths[id] = Math.max(
          widths[id] ?? 0,
          Math.ceil(range.getBoundingClientRect().width),
        );
      }
      setNumericWidths((previous) =>
        JSON.stringify(previous) === JSON.stringify(widths) ? previous : widths,
      );
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(table);
    // Typography can change while the table's outer box remains unchanged.
    const preferences = new MutationObserver(schedule);
    preferences.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    document.fonts?.addEventListener("loadingdone", schedule);
    return () => {
      observer.disconnect();
      preferences.disconnect();
      cancelAnimationFrame(frame);
      document.fonts?.removeEventListener("loadingdone", schedule);
    };
  }, [columns, rows, loading]);
  const text = { ...DEFAULT_LABELS, ...labels };
  const selectable = selectedKeys !== undefined;
  const indexed = indexStart !== undefined;
  const actionColumn =
    rowActionsMode === "buttons"
      ? "w-table-col-actions min-w-table-col-actions px-table-inset text-right"
      : ACTION_COL;
  const expandable =
    expandedContent !== undefined && onExpandedChange !== undefined;
  const expanded = React.useMemo(
    () => new Set(expandedKeys ?? []),
    [expandedKeys],
  );
  const selected = React.useMemo(
    () => new Set(selectedKeys ?? []),
    [selectedKeys],
  );
  const keys = rows.map((row, i) => rowKey(row, i));
  /** 全选 / 半选只数**可选的**那些行。 */
  const selectableKeys = rows
    .map((row, i) =>
      (isRowSelectable?.(row, i) ?? true) ? rowKey(row, i) : null,
    )
    .filter((k): k is string => k !== null);
  const allSelected =
    selectableKeys.length > 0 && selectableKeys.every((k) => selected.has(k));
  const someSelected =
    !allSelected && selectableKeys.some((k) => selected.has(k));
  const colSpan =
    columns.length +
    (selectable ? 1 : 0) +
    (indexed && !selectable ? 1 : 0) +
    (expandable ? 1 : 0) +
    (leadingSpacer ? 1 : 0) +
    (rowActions ? 1 : 0);

  const toggleExpanded = (key: string) => {
    const next = new Set(expanded);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onExpandedChange?.([...next]);
  };

  /**
   * 只加减本页的 key，页外的选中项原样留着——本件拿到的 `rows` 只有当前页，
   * 把整个集合替换成 `keys`（或清成 `[]`）会把用户在别页选的一并抹掉，而
   * `BulkActionBar` 消费的正是这个跨页集合。
   */
  const toggleAll = () => {
    const next = new Set(selected);
    for (const key of selectableKeys) {
      if (allSelected) next.delete(key);
      else next.add(key);
    }
    onSelectionChange?.([...next]);
  };

  const toggleRow = (key: string) => {
    const next = new Set(selected);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onSelectionChange?.([...next]);
  };

  return (
    <div className={cn("border-t", hairline.block, className)}>
      <div className="overflow-x-auto">
        <table
          ref={tableRef}
          className="group/table w-full border-collapse text-body-default"
        >
          <thead
            className={cn(
              "border-b",
              hairline.block,
              // 常规字重的正文字号：列名是框架信息，不该比它标注的数据更重。
              "text-body-default font-normal text-muted-foreground",
            )}
          >
            <tr>
              {/* 折叠列在最前：它是"这一行还有下一层"的指示，读在行的开头才成立。
                  表头这一格空着——列名要标注的是数据，而这一列没有数据。 */}
              {expandable ? (
                <th scope="col" className={cn(EDGE_COL, "py-sm font-normal")}>
                  <span className="sr-only">{text.expand}</span>
                </th>
              ) : null}
              {leadingSpacer ? (
                <th scope="col" className={cn(EDGE_COL, "py-sm font-normal")} />
              ) : null}
              {selectable ? (
                <th scope="col" className={cn(EDGE_COL, "py-sm font-normal")}>
                  <div
                    data-slot="table-select-all"
                    className={cn(
                      "flex items-center justify-center",
                      selected.size === 0 &&
                        "opacity-0 group-hover/table:opacity-100 focus-within:opacity-100",
                    )}
                  >
                    <Checkbox
                      className={EDGE_CHECKBOX_CLASS}
                      checked={allSelected}
                      indeterminate={!allSelected && someSelected}
                      onCheckedChange={toggleAll}
                      aria-label={
                        allSelected ? text.deselectAll : text.selectAll
                      }
                    />
                  </div>
                </th>
              ) : null}
              {indexed && !selectable ? (
                <th
                  scope="col"
                  className={cn(
                    EDGE_COL,
                    "py-sm font-normal whitespace-nowrap",
                  )}
                >
                  #
                </th>
              ) : null}
              {columns.map((column) => {
                const active = sort?.columnId === column.id;
                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={
                      active
                        ? sort.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : undefined
                    }
                    className={cn(
                      "whitespace-nowrap px-md py-sm font-normal",
                      "first:pl-table-inset last:pr-table-inset",
                      // 表头一律居中，与列的 align 无关——align 说的是数据。
                      "text-center",
                      column.width && column.width !== "auto"
                        ? WIDTH[column.width]
                        : undefined,
                    )}
                  >
                    {column.sortable && onSortChange ? (
                      <button
                        type="button"
                        onClick={() =>
                          onSortChange({
                            columnId: column.id,
                            direction: nextDirection(sort, column.id),
                          })
                        }
                        className={cn(
                          "inline-flex items-center gap-2xs rounded-sm",
                          interactive,
                          active ? "text-foreground" : "hover:text-foreground",
                        )}
                      >
                        {column.header}
                        <SortMarker
                          direction={active ? sort.direction : null}
                        />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
              {rowActions ? (
                <th
                  scope="col"
                  className={cn(
                    actionColumn,
                    // 表头一律居中(与全表同规则),数据格才右对齐——ACTION_COL 带的是
                    // 数据格要的 text-right,这里覆盖回来。
                    "text-center",
                    "sticky right-0 whitespace-nowrap py-sm font-normal",
                    // 与下方数据格同一个可覆写遮罩色。表头当初写死 `bg-background`，
                    // 于是二级表的「操作」表头在浅色展开区里单独白一格——数据格改对了
                    // 而表头没改，接缝正好落在最显眼的那一行上。
                    "bg-[var(--vx-table-sticky-bg,var(--background))]",
                  )}
                >
                  <span
                    className="block truncate"
                    title={text.rowActions}
                    style={{
                      width: `calc(var(--spacing-table-col-${rowActionsMode === "buttons" ? "actions" : "fixed"}) - var(--spacing-table-inset) * 2)`,
                    }}
                  >
                    {text.rowActions}
                  </span>
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: loadingRows }, (_, i) => (
                <tr key={`skeleton-${i}`} aria-hidden="true">
                  {Array.from({ length: colSpan }, (_, c) => (
                    <td
                      key={c}
                      className="px-md py-sm first:pl-table-inset last:pr-table-inset"
                    >
                      <Skeleton className="h-control-xs w-full" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="p-lg">
                  {empty ?? <EmptyState icon="list" title="No data" />}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => {
                const key = keys[rowIndex] as string;
                const isSelected = selected.has(key);
                /* 单层色：每个 <td> 各画一次，不假手 <tr>（见文件头注）。 */
                const cellSurface = cn(
                  "transition-colors duration-fast ease-standard",
                  isSelected ? "bg-surface-selected" : "group-hover:bg-accent",
                );
                const sub = expandable ? expandedContent(row, rowIndex) : null;
                const isExpanded = expanded.has(key);
                return (
                  <React.Fragment key={key}>
                    <tr
                      {...(selectable ? { "aria-selected": isSelected } : {})}
                      onClick={(event) => {
                        if (
                          (event.target as Element).closest(
                            'button,a,input,select,textarea,[role="button"],[role="checkbox"],[role="link"],[role="menuitem"],[contenteditable="true"]',
                          )
                        )
                          return;
                        if (
                          selectable &&
                          (isRowSelectable?.(row, rowIndex) ?? true)
                        )
                          toggleRow(key);
                        else if (sub !== null) toggleExpanded(key);
                      }}
                      {...(selectable &&
                      (isRowSelectable?.(row, rowIndex) ?? true)
                        ? {
                            tabIndex: 0,
                            onKeyDown: (
                              event: React.KeyboardEvent<HTMLTableRowElement>,
                            ) => {
                              if (
                                event.target === event.currentTarget &&
                                event.key === " "
                              ) {
                                event.preventDefault();
                                toggleRow(key);
                              }
                            },
                          }
                        : {})}
                      className={cn(
                        "group border-b last:border-b-0",
                        hairline.field,
                        (selectable || sub !== null) && "cursor-pointer",
                      )}
                    >
                      {expandable ? (
                        <td
                          className={cn(
                            EDGE_COL,
                            "py-md align-middle",
                            cellSurface,
                          )}
                        >
                          {/* 不可展开的行不给箭头：一个点了没反应的控件，比没有控件
                            更让人怀疑是不是坏了。 */}
                          {sub === null ? null : (
                            <button
                              type="button"
                              onClick={() => toggleExpanded(key)}
                              aria-expanded={isExpanded}
                              className={cn(
                                "flex size-control-xs items-center justify-center",
                                "rounded-sm text-muted-foreground",
                                "hover:bg-accent hover:text-foreground",
                              )}
                            >
                              <Icon
                                name={
                                  isExpanded ? "chevron-down" : "chevron-right"
                                }
                                size="sm"
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </td>
                      ) : null}
                      {leadingSpacer ? (
                        <td
                          className={cn(
                            EDGE_COL,
                            "py-md align-middle",
                            cellSurface,
                          )}
                        />
                      ) : null}
                      {selectable ? (
                        <td
                          className={cn(
                            EDGE_COL,
                            indexed && "px-xs",
                            "py-md align-middle",
                            cellSurface,
                          )}
                        >
                          {(isRowSelectable?.(row, rowIndex) ?? true) ? (
                            <div className="relative mx-auto flex size-control-md items-center justify-center">
                              {!isSelected ? (
                                <span
                                  aria-hidden="true"
                                  className="text-body-sm text-muted-foreground tabular-nums group-hover:opacity-0 group-focus-within:opacity-0 pointer-coarse:opacity-0"
                                >
                                  {(indexStart ?? 1) + rowIndex}
                                </span>
                              ) : null}
                              <span
                                className={cn(
                                  "absolute inset-0 flex items-center justify-center",
                                  !isSelected &&
                                    "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-100",
                                )}
                              >
                                <Checkbox
                                  className={EDGE_CHECKBOX_CLASS}
                                  checked={isSelected}
                                  onCheckedChange={() => toggleRow(key)}
                                  aria-label={text.selectRow}
                                />
                              </span>
                            </div>
                          ) : (
                            <span className="text-body-sm text-muted-foreground tabular-nums">
                              {(indexStart ?? 1) + rowIndex}
                            </span>
                          )}
                        </td>
                      ) : null}
                      {indexed && !selectable ? (
                        <td
                          className={cn(
                            EDGE_COL,
                            "py-md align-middle whitespace-nowrap text-body-small text-muted-foreground",
                            cellSurface,
                          )}
                        >
                          {indexStart + rowIndex}
                        </td>
                      ) : null}
                      {columns.map((column, columnIndex) => (
                        <td
                          key={column.id}
                          className={cn(
                            "px-md py-md align-middle text-foreground",
                            "first:pl-table-inset last:pr-table-inset",
                            ALIGN[column.align ?? defaultAlign(columnIndex)],
                            column.width && column.width !== "auto"
                              ? WIDTH[column.width]
                              : undefined,
                            cellSurface,
                          )}
                        >
                          {/* money / numeric 列由本件包一层定宽块（见 NUMBER_CELL）：
                              块在居中的单元格里居中、碰不到右缘，值在块内右对齐。包在
                              件里而不是让每个调用方自己写，是因为这条是**规范**——散在
                              几十个调用点上写，迟早各写各的。 */}
                          {BLOCK_ALIGNS.has(
                            column.align ?? defaultAlign(columnIndex),
                          ) ? (
                            <span
                              className={NUMBER_CELL}
                              data-numeric-column={column.id}
                              style={
                                numericWidths[column.id]
                                  ? { minWidth: numericWidths[column.id] }
                                  : undefined
                              }
                            >
                              {column.cell(row, rowIndex)}
                            </span>
                          ) : (
                            column.cell(row, rowIndex)
                          )}
                        </td>
                      ))}
                      {rowActions ? (
                        /* 锁定列自己铺底：横向滚动时业务列从其下方经过，需要
                         不透明底色遮住。背景色直接落在 td 本体上，不借内层
                         div——`<td>` 在表格布局里的盒子天然与整行同高，div 的
                         `height:100%` 在表格单元格里解析不出结果（父 td 高度
                         由内容撑出，百分比高度按 CSS 规范退回 auto，即"只随
                         内容撑高"），h-full 因此不生效：行内别的单元格更高时
                         （如两行主列），背景条矮一截，上下露出容器底色
                         （2026-08-03 owner 实测抓到，h-full 那版没修对）。
                         垂直居中交给 `align-middle`（对真实 td 有效，不受
                         百分比高度限制）；水平位置交给 ACTION_COL 的 `text-right`
                         （ActionMenu 触发按钮是 inline-flex，服从文本对齐）——
                         见 ACTION_COL 的注释：右对齐让汇聚按钮在"单按钮"与
                         "外放按钮 + 汇聚"两种形态下落在同一个 x，而单按钮时
                         64px 列宽减去 px-md 后它仍在列中央。 */
                        <td
                          className={cn(
                            actionColumn,
                            "sticky right-0 whitespace-nowrap align-middle",
                            // 未选中态补一层不透明底：横向滚动时业务列从它下方
                            // 经过，需要遮住。选中态的 surface-selected 本身也是
                            // 半透明 token，遮不住滚动内容——与其余选中行同样的
                            // 已知小缺口，不在本次两个 bug 的范围内。
                            //
                            // 遮罩色**可被祖先覆写**（`--vx-table-sticky-bg`）：嵌在
                            // 展开行里的二级表坐在一层浅色底上，而这一格如果硬涂
                            // `--background`，就会在那层浅色里戳出一个白洞——一列白的
                            // 操作格贯穿整个二级区，看起来像没渲染完。缺省仍是
                            // `--background`，独立使用的表格不受影响。
                            !isSelected &&
                              "bg-[var(--vx-table-sticky-bg,var(--background))]",
                            cellSurface,
                          )}
                        >
                          {rowActions(row, rowIndex)}
                        </td>
                      ) : null}
                    </tr>
                    {/* 展开行：占满整行，不参与列对齐——它装的是**另一层**数据，
                      硬套父表的列宽只会让两层都难读。 */}
                    {isExpanded && sub !== null ? (
                      <tr
                        className={cn(
                          "border-b last:border-b-0",
                          hairline.field,
                        )}
                      >
                        {/* 底色**必须不透明**，这是这一格的硬约束，有两个各自独立
                          的理由：
                          1. sticky 的操作格画在展开区**之上**。两层都半透明的话，
                             同一个颜色会叠两遍——声明值一模一样，渲染出来却更深。
                          2. sticky 的本职就是遮住横向滚动时从下面经过的业务列，
                             半透明遮不住。
                          用 `--primary-muted`：实心的极浅品牌蓝（亮色 brand-50，暗色
                          自动切到 brand-950），与页面底色同色系、只深一档。
                          **不用 `--accent`**——它是半透明的悬停色，拿它当底必然叠加；
                          **也不用 `--surface-1`**——那是中性灰，压在一片浅蓝界面里显得脏。

                          变量只算一次，展开区与里面的 sticky 格共用同一个来源：写成
                          两个字面量迟早分叉，而分叉的表现就是那一列颜色对不上。 */}
                        <td
                          colSpan={colSpan}
                          className="bg-primary-muted p-0"
                          style={
                            {
                              "--vx-table-sticky-bg": "var(--primary-muted)",
                            } as React.CSSProperties
                          }
                        >
                          {sub}
                        </td>
                      </tr>
                    ) : null}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {footer ? (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-sm border-t py-md",
            hairline.field,
          )}
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}

export { DataTable };
