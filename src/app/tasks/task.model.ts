import { InjectionToken } from "@angular/core";

export type TaskStatus = "OPEN" | "IN_PROGRESS" | "DONE";

export const TASK_INJECTOR_TOKEN = new InjectionToken<TaskTypeOptions>(
  "task-injector-token"
);

export type TaskTypeOptions = {
  value: "open" | "in-progress" | "done";
  status: TaskStatus;
  text: string;
}[];

export const taskTypeOptions: TaskTypeOptions = [
  {
    value: "open",
    status: "OPEN",
    text: "Open",
  },
  {
    value: "in-progress",
    status: "IN_PROGRESS",
    text: "In-Progress",
  },
  {
    value: "done",
    status: "DONE",
    text: "Completed",
  },
];

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
