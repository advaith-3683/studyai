const student = {
    id: "student-001",
    name: "Advaith",
    email: "advaith@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date(),

}
// console.log(student);

const tasks = [{ id: 1, title: "Practice template literals", subject: "JavaScript", status: "completed", priority: "low", dueDate: "2026-11-30" },
  { id: 2, title: "Build a first component", subject: "React", status: "in-progress", priority: "medium", dueDate: "2026-12-10" },
  { id: 3, title: "Study useState", subject: "React", status: "pending", priority: "high", dueDate: "2026-12-15" },]

// console.table(tasks);
// console.log(tasks.length);

function getTasksByStatus(tasks,status){
    return tasks.filter((task) => task.status === status);
}

// console.log(tasks.length);
// console.table(getTasksByStatus(tasks, "pending"));
// console.table(getTasksByStatus(tasks, "completed"));
// console.log(getTasksByStatus(tasks, "archived"));

function getStudentSummary(student, tasks){
    const pending = getTasksByStatus(tasks, "pending").length;
    const completed = getTasksByStatus(tasks, "completed").length;
    const inProgress = getTasksByStatus(tasks, "in-progress").length;
    return `Student: ${student.name} (${student.email})
Enrolled in: ${student.enrolledSubjects.join(", ")}
Total Tasks: ${tasks.length} | Pending: ${pending} | Completed: ${completed} | In-Progress: ${inProgress}`;
}
// console.log(getStudentSummary(student, tasks));

module.exports = { student, tasks };