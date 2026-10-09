import { TaskBoard } from './TaskBoard';

export default function App() {
  return (
    <main className="shell">
      <h1>Team tasks</h1>
      <p className="sub">What the team is working on this week.</p>
      <TaskBoard />
    </main>
  );
}
