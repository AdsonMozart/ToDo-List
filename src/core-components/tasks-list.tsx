import Button from "../components/button";
import MaisIcon from "../assets/icons/mais.svg?react"
import TaskItem from "./task-item";
import useTasks from "../hooks/use-tasks";
import useTask from "../hooks/use-task";

export default function TasksList() {
    const { tasks } = useTasks();
    const { prepareTask } = useTask();

    console.log(tasks);

    function handleNewTask() {
        prepareTask();
    }

    return (
        <>
            <section>
                <Button icon={MaisIcon} className="w-full" onClick={handleNewTask}> Nova Tarefa</Button>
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