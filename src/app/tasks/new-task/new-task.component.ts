import {
  Component,
  ElementRef,
  inject,
  output,
  viewChild,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Task } from "../task.model.js";
import { TasksService } from "../tasks.service.js";
import { ButtonComponent } from "../../shared/button/button.component";

@Component({
  selector: "app-new-task",
  imports: [FormsModule, ButtonComponent],
  templateUrl: "./new-task.component.html",
  styleUrl: "./new-task.component.css",
})
export class NewTaskComponent {
  private taskService = inject(TasksService);

  form = viewChild.required<ElementRef<HTMLFormElement>>("form");

  onSubmitTask(title: string, description: string) {
    this.taskService.addTask({ title, description });
    this.form().nativeElement.reset();
  }
}
