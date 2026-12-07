import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import InputCheckbox from "../components/input-checkbox";
import Text from "../components/text";
import LixeiraIcon from "../assets/icons/lixeira.svg?react"
import LapisIcon from "../assets/icons/lapis.svg?react"
import XIcon from "../assets/icons/x.svg?react"
import CheckIcon from "../assets/icons/check.svg?react"
import React from "react";
import InputText from "../components/input-text";
import { cx } from "class-variance-authority";
import { Task, TaskState } from "../models/task";
import useTask from "../hooks/use-task";
import Skeleton from "../components/skeleton";

interface TaskItemProps {
    task: Task;
    loading?: boolean;
}

export default function TaskItem({task, loading}: TaskItemProps) {
    const [isEditing, setIsEditing] = React.useState(task?.state === TaskState.Creating);

    const [taskTitle, setTaskTitle] = React.useState("");
    const {updateTask, updateTaskStatus, deleteTask, isUpdatingTask, isDeletingTask} = useTask();
    
    function handleEditTask() {
        setIsEditing(true);
    }

    function handleExitEditTask() {
        if (task.state === TaskState.Creating) {
            deleteTask(task.id)
        }

        setIsEditing(false);
    }

    function handleChangeTaskTitle(e: React.ChangeEvent<HTMLInputElement>) {
        setTaskTitle(e.target.value || "");
    }

    async function handleSaveTask(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(
            {
                id: task.id,
                title: taskTitle
            }
        );
        await updateTask(task.id, {title: taskTitle})
        setIsEditing(false);
    }

    function handleChangeTaskStatus(e: React.ChangeEvent<HTMLInputElement>) {
        const checked = e.target.checked;

        updateTaskStatus(task.id, checked)
    }

    async function handleDeleteTask() {
        await deleteTask(task.id);
    }

    return(
        <Card size="md">
            {!isEditing ? (
                <div className="flex items-center gap-4">
                    <InputCheckbox value={task?.concluded?.toString()} checked={task?.concluded} onChange={handleChangeTaskStatus} loading={loading}/>
                    {!loading ? (<Text className={cx("flex-1", {"line-through": task?.concluded})}>{task?.title}</Text>) : (<Skeleton className="flex-1 h-6"/>)}
                    <div className="flex gap-1">
                        <ButtonIcon type="button" icon={LixeiraIcon} variant="tertiary" onClick={handleDeleteTask} loading={loading} handling={isDeletingTask}/>
                        <ButtonIcon type="button" icon={LapisIcon} variant="tertiary" onClick={handleEditTask} loading={loading}/>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSaveTask} className="flex items-center gap-4">
                    <InputText className="flex-1" onChange={handleChangeTaskTitle} required autoFocus/>
                    <div className="flex gap-1">
                        <ButtonIcon type="button" icon={XIcon} variant="secondary" onClick={handleExitEditTask}/>
                        <ButtonIcon type="submit" icon={CheckIcon} variant="primary" handling={isUpdatingTask}/>
                    </div>
                </form>
            )} 
        </Card>
    );
}