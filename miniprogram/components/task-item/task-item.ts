import type { Task, TaskUpdate, Priority } from '../../utils/types';

const priorityLabels: Record<string, string> = { high: '高', medium: '中', low: '低' };
const priorityIndexMap: Record<number, string> = { 0: 'high', 1: 'medium', 2: 'low' };

function parseLocalDate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatLocalDate(s: string): string {
  const d = parseLocalDate(s);
  if (isNaN(d.getTime())) return '';
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}

function isOverdue(dueDate: string | null, completed: boolean): boolean {
  if (!dueDate || completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parseLocalDate(dueDate) < today;
}

Component({
  properties: {
    task: {
      type: Object,
      value: null,
    },
  },

  data: {
    editing: false,
    saving: false,
    confirmDelete: false,
    editForm: {} as TaskUpdate,
    editPriorityIndex: 1,
    priorities: ['高', '中', '低'] as string[],
    overdue: false,
    priorityLabel: '',
    dateText: '',
  },

  observers: {
    task(task: Task | null) {
      if (!task || task.id == null) return;

      // On successful save (parent re-fetched), exit edit mode
      if (this.data.saving) {
        this.setData({ editing: false, saving: false, editForm: {} });
      }

      this.setData({
        overdue: isOverdue(task.due_date, task.completed),
        priorityLabel: priorityLabels[task.priority] || '',
        dateText: task.due_date ? formatLocalDate(task.due_date) : '',
      });
    },
  },

  methods: {
    onToggle() {
      this.triggerEvent('toggle', { id: this.properties.task!.id });
    },

    onStartEdit() {
      const t = this.properties.task!;
      this.setData({
        editing: true,
        editForm: {
          title: t.title,
          description: t.description,
          priority: t.priority,
          due_date: t.due_date,
        },
        editPriorityIndex: t.priority === 'high' ? 0 : t.priority === 'low' ? 2 : 1,
      });
    },

    onCancel() {
      this.setData({ editing: false, saving: false, editForm: {} });
    },

    onSave() {
      const { editForm, editPriorityIndex } = this.data;
      this.setData({ saving: true });

      this.triggerEvent('update', {
        id: this.properties.task!.id,
        data: {
          ...editForm,
          priority: priorityIndexMap[editPriorityIndex] as Priority,
        },
      });
    },

    // Called by parent on API failure
    onUpdateError() {
      this.setData({ saving: false });
    },

    onEditTitle(e: WechatMiniprogram.Input) {
      this.setData({ 'editForm.title': e.detail.value });
    },

    onEditDesc(e: WechatMiniprogram.Input) {
      this.setData({ 'editForm.description': e.detail.value });
    },

    onEditPriority(e: WechatMiniprogram.PickerChange) {
      this.setData({ editPriorityIndex: Number(e.detail.value) });
    },

    onEditDate(e: WechatMiniprogram.PickerChange) {
      this.setData({ 'editForm.due_date': e.detail.value as string });
    },

    onDelete() {
      const { confirmDelete } = this.data;
      if (confirmDelete) {
        this.triggerEvent('delete', { id: this.properties.task!.id });
        this.setData({ confirmDelete: false });
      } else {
        this.setData({ confirmDelete: true });
        setTimeout(() => {
          this.setData({ confirmDelete: false });
        }, 3000);
      }
    },
  },
});
