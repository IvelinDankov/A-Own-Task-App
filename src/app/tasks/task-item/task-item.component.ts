import { Component, computed, inject, input } from "@angular/core";
import { Task, TASK_INJECTOR_TOKEN, TaskStatus } from "../task.model.js";
import { FormsModule } from "@angular/forms";
import { TasksService } from "../tasks.service.js";
import { ButtonComponent } from "../../shared/button/button.component";

@Component({
  selector: "app-task-item",
  imports: [FormsModule, ButtonComponent],
  templateUrl: "./task-item.component.html",
  styleUrl: "./task-item.component.css",
})
export class TaskItemComponent {
  taskOptions = inject(TASK_INJECTOR_TOKEN);
  private taskService = inject(TasksService);
  task = input.required<Task>();

  taskStatus = computed(() => {
    switch (this.task().status) {
      case "OPEN":
        return "Open";
      case "IN_PROGRESS":
        return "Working on it";
      case "DONE":
        return "Completed";
      default:
        return "OPEN";
    }
  });

  onChangeStatus(taskId: string, status: string) {
    let newStatus: TaskStatus = "OPEN";

    switch (status) {
      case "open":
        newStatus = "OPEN";
        break;
      case "in-progress":
        newStatus = "IN_PROGRESS";
        break;
      case "done":
        newStatus = "DONE";
        break;

      default:
        break;
    }

    this.taskService.updateTaskStatus(taskId, newStatus);
  }

  onDeleteTask(taskId: string) {
    const confirmation = window.confirm(
      "Are you sure, you want to delete this taks?"
    );

    if (confirmation) {
      this.taskService.deleteTask(taskId);
    } else {
      return;
    }
  }
}
