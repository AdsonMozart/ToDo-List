import Button from "../components/button";
import MaisIcon from "../assets/icons/mais.svg?react"
import TaskItem from "./task-item";
import useTasks from "../hooks/use-tasks";

export default function TasksList() {
    const { tasks } = useTasks();

    console.log(tasks);

    return (
        <>
            <section>
                <Button icon={MaisIcon} className="w-full"> Nova Tarefa</Button>
            </section>
            <section className="space-y-2">
                <TaskItem/>
                <TaskItem/>
                <TaskItem/>
                <TaskItem/>
            </section>
        </>
    )
}