import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Reminder {
  text: string;
  due: string;
  priority: string;
  completed: boolean;
}

@Component({
  selector: 'app-reminders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reminders.html',
  styleUrls: ['./reminders.css'],
})
export class RemindersComponent {
  reminders: Reminder[] = [];
  newReminder: string = '';
  newDue: string = '';
  editIndex: number | null = null;
  editReminder: string = '';
  editDue: string = '';
  searchText: string = '';
  todayString: string = new Date().toISOString().split('T')[0];

  constructor() {
    this.loadReminders();
  }

  get filteredReminders(): Reminder[] {
    const order = { Overdue: 0, High: 1, Medium: 2, Low: 3 };
    return this.reminders
      .filter(r => !r.completed && r.text.toLowerCase().includes(this.searchText.toLowerCase()))
      .sort((a, b) => order[a.priority as keyof typeof order] - order[b.priority as keyof typeof order]);
  }

  getAutomaticPriority(due: string): string {
    const now = new Date();
    const dueDate = new Date(due);
    const diff = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Overdue';
    if (diff <= 1) return 'High';
    if (diff <= 3) return 'Medium';
    return 'Low';
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // zero-based
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

  loadReminders(): void {
    const saved = localStorage.getItem('reminders');
    this.reminders = saved ? JSON.parse(saved) : [];
  }

  saveReminders(): void {
    localStorage.setItem('reminders', JSON.stringify(this.reminders));
  }

  addReminder(): void {
    if (this.newReminder.trim() && this.newDue) {
      const priority = this.getAutomaticPriority(this.newDue);
      this.reminders.push({
        text: this.newReminder.trim(),
        due: this.newDue,
        priority: priority,
        completed: false
      });
      this.newReminder = '';
      this.newDue = '';
      this.saveReminders();
    }
  }

  deleteReminder(index: number): void {
    this.reminders.splice(index, 1);
    this.saveReminders();
  }

  startEdit(index: number): void {
    this.editIndex = index;
    this.editReminder = this.reminders[index].text;
    this.editDue = this.reminders[index].due;
  }

  confirmEdit(): void {
    if (this.editReminder.trim() && this.editDue && this.editIndex !== null) {
      const priority = this.getAutomaticPriority(this.editDue);
      this.reminders[this.editIndex] = {
        text: this.editReminder.trim(),
        due: this.editDue,
        priority: priority,
        completed: this.reminders[this.editIndex].completed
      };
      this.saveReminders();
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.editIndex = null;
    this.editReminder = '';
    this.editDue = '';
  }

  markComplete(index: number): void {
    if (confirm("Have you completed this task?")) {
      this.reminders[index].completed = true;
      this.saveReminders();
    }
  }
}
