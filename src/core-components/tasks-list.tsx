import Button from "../components/button";
import MaisIcon from "../assets/icons/mais.svg?react"
import TaskItem from "./task-item";

export default function TasksList() {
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