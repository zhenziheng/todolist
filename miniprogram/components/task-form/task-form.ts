import type { Priority } from '../../utils/types';

const priorityMap: Record<number, string> = { 0: 'high', 1: 'medium', 2: 'low' };

Component({
  data: {
    title: '',
    description: '',
    priorityIndex: 1,
    priorities: ['高', '中', '低'] as string[],
    dueDate: '',
    submitting: false,
  },

  methods: {
    onTitleInput(e: WechatMiniprogram.Input) {
      this.setData({ title: e.detail.value });
    },

    onDescInput(e: WechatMiniprogram.Input) {
      this.setData({ description: e.detail.value });
    },

    onPriorityChange(e: WechatMiniprogram.PickerChange) {
      this.setData({ priorityIndex: Number(e.detail.value) });
    },

    onDateChange(e: WechatMiniprogram.PickerChange) {
      this.setData({ dueDate: e.detail.value as string });
    },

    onSubmit() {
      const { title, description, priorityIndex, dueDate } = this.data;
      if (!title.trim()) return;

      this.setData({ submitting: true });

      this.triggerEvent('add', {
        title: title.trim(),
        description: description.trim() || undefined,
        priority: priorityMap[priorityIndex] as Priority,
        due_date: dueDate || null,
      });
    },

    // Called by parent on API success
    reset() {
      this.setData({
        title: '',
        description: '',
        priorityIndex: 1,
        dueDate: '',
        submitting: false,
      });
    },

    // Called by parent on API failure
    onAddError() {
      this.setData({ submitting: false });
    },
  },
});
