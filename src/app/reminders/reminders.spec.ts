import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RemindersComponent } from './reminders';

describe('RemindersComponent', () => {
  let component: RemindersComponent;
  let fixture: ComponentFixture<RemindersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemindersComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(RemindersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the reminders component', () => {
    expect(component).toBeTruthy();
  });

  it('should add a new reminder', () => {
    component.newReminder = 'Test reminder';
    component.newDue = '2025-12-31';
    component.addReminder();

    expect(component.reminders.length).toBe(1);
    expect(component.reminders[0].text).toBe('Test reminder');
    expect(component.reminders[0].due).toBe('2025-12-31');
    expect(component.reminders[0].completed).toBeFalse();
  });

  it('should compute the correct priority', () => {
    const today = new Date();
    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    expect(component.getAutomaticPriority(formatDate(today))).toBe('High');

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(component.getAutomaticPriority(formatDate(tomorrow))).toBe('High');

    const threeDaysLater = new Date(today);
    threeDaysLater.setDate(threeDaysLater.getDate() + 3);
    expect(component.getAutomaticPriority(formatDate(threeDaysLater))).toBe('Medium');

    const fiveDaysLater = new Date(today);
    fiveDaysLater.setDate(fiveDaysLater.getDate() + 5);
    expect(component.getAutomaticPriority(formatDate(fiveDaysLater))).toBe('Low');

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    expect(component.getAutomaticPriority(formatDate(yesterday))).toBe('Overdue');
  });

  it('should mark a reminder as completed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    component.addReminder();
    component.newReminder = 'Done task';
    component.newDue = '2025-12-31';

    component.markComplete(0);
    expect(component.reminders[0].completed).toBeTrue();
  });

  it('should delete a reminder', () => {
    component.addReminder();
    component.newReminder = 'Delete task';
    component.newDue = '2025-12-31';

    component.deleteReminder(0);
    expect(component.reminders.length).toBe(0);
  });
});
