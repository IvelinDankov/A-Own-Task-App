import { Component } from "@angular/core";
import { NewTaskComponent } from "./new-task/new-task.component";
import { TaskListComponent } from "./task-list/task-list.component";
import { Task } from "./task.model.js";

@Component({
  selector: "app-tasks",
  imports: [NewTaskComponent, TaskListComponent],
  templateUrl: "./tasks.component.html",
  styleUrl: "./tasks.component.css",
  host: {
    class: "app",
  },
})
export class TasksComponent {
  addNewTask(event: MouseEvent) {
    console.log(event);
  }
}
