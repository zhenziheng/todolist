import type { TaskFilters, SortField, SortOrder, Priority } from '../../utils/types';

const STATUS_OPTIONS = [
  { label: '全部任务', value: undefined },
  { label: '未完成', value: 'active' as const },
  { label: '已完成', value: 'completed' as const },
];

const PRIORITY_OPTIONS = [
  { label: '全部优先级', value: undefined },
  { label: '高', value: 'high' as Priority },
  { label: '中', value: 'medium' as Priority },
  { label: '低', value: 'low' as Priority },
];

const SORT_FIELDS = [
  { label: '创建时间', value: 'created_at' as SortField },
  { label: '优先级', value: 'priority' as SortField },
  { label: '截止日期', value: 'due_date' as SortField },
];

const SORT_ORDERS = [
  { label: '降序', value: 'desc' as SortOrder },
  { label: '升序', value: 'asc' as SortOrder },
];

function labelsOf<T>(opts: { label: string; value: T }[]): string[] {
  return opts.map((o) => o.label);
}

Component({
  properties: {
    filters: {
      type: Object,
      value: { sort_by: 'created_at', order: 'desc' } as TaskFilters,
    },
  },

  data: {
    statusLabels: labelsOf(STATUS_OPTIONS),
    priorityLabels: labelsOf(PRIORITY_OPTIONS),
    sortFieldLabels: labelsOf(SORT_FIELDS),
    sortOrderLabels: labelsOf(SORT_ORDERS),
    statusIndex: 0,
    priorityIndex: 0,
    sortByIndex: 0,
    orderIndex: 0,
  },

  observers: {
    filters(f: TaskFilters) {
      if (!f) return;
      const statusIdx = STATUS_OPTIONS.findIndex((o) => o.value === f.status);
      const priIdx = PRIORITY_OPTIONS.findIndex((o) => o.value === f.priority);
      const sortIdx = SORT_FIELDS.findIndex((o) => o.value === f.sort_by);
      const orderIdx = SORT_ORDERS.findIndex((o) => o.value === f.order);
      this.setData({
        statusIndex: statusIdx >= 0 ? statusIdx : 0,
        priorityIndex: priIdx >= 0 ? priIdx : 0,
        sortByIndex: sortIdx >= 0 ? sortIdx : 0,
        orderIndex: orderIdx >= 0 ? orderIdx : 0,
      });
    },
  },

  methods: {
    onStatusChange(e: WechatMiniprogram.PickerChange) {
      const idx = Number(e.detail.value);
      this.setData({ statusIndex: idx });
      this.triggerEvent('filterchange', {
        status: STATUS_OPTIONS[idx].value,
      } as Partial<TaskFilters>);
    },

    onPriorityChange(e: WechatMiniprogram.PickerChange) {
      const idx = Number(e.detail.value);
      this.setData({ priorityIndex: idx });
      this.triggerEvent('filterchange', {
        priority: PRIORITY_OPTIONS[idx].value,
      } as Partial<TaskFilters>);
    },

    onSortByChange(e: WechatMiniprogram.PickerChange) {
      const idx = Number(e.detail.value);
      this.setData({ sortByIndex: idx });
      this.triggerEvent('filterchange', {
        sort_by: SORT_FIELDS[idx].value,
      } as Partial<TaskFilters>);
    },

    onOrderChange(e: WechatMiniprogram.PickerChange) {
      const idx = Number(e.detail.value);
      this.setData({ orderIndex: idx });
      this.triggerEvent('filterchange', {
        order: SORT_ORDERS[idx].value,
      } as Partial<TaskFilters>);
    },
  },
});
