import { Component, computed, inject, signal } from "@angular/core";
import { TaskItemComponent } from "../task-item/task-item.component";
import { TasksService } from "../tasks.service.js";
import { TASK_INJECTOR_TOKEN, taskTypeOptions } from "../task.model.js";

@Component({
  selector: "app-task-list",
  imports: [TaskItemComponent],
  templateUrl: "./task-list.component.html",
  styleUrl: "./task-list.component.css",
  providers: [
    {
      provide: TASK_INJECTOR_TOKEN,
      useValue: taskTypeOptions,
    },
  ],
})
export class TaskListComponent {
  taskOptions = inject(TASK_INJECTOR_TOKEN);
  private taskService = inject(TasksService);

  selectedFilter = signal("All");

  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case "open":
        return this.taskService
          .allTasks()
          .filter((task) => task.status === "OPEN");
      case "in-progress":
        return this.taskService
          .allTasks()
          .filter((task) => task.status === "IN_PROGRESS");
      case "done":
        return this.taskService
          .allTasks()
          .filter((task) => task.status === "DONE");

      default:
        return this.taskService.allTasks();
    }
  });

  onChangeTaskFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
