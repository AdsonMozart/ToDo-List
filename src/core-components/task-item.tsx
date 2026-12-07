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

interface TaskItemProps {
    task: Task;
}

export default function TaskItem({task}: TaskItemProps) {
    const [isEditing, setIsEditing] = React.useState(task?.state === TaskState.Creating);

    function handleEditTask() {
        setIsEditing(true);
    }

    function exitEditTask() {
        setIsEditing(false);
    }

    return(
        <Card size="md" className="flex items-center gap-4">
            {!isEditing ? (
                <>
                    <InputCheckbox value={task?.concluded?.toString()} checked={task?.concluded}/>
                    <Text className={cx("flex-1", {"line-through": task?.concluded})}>{task?.title}</Text>
                    <div className="flex gap-1">
                        <ButtonIcon icon={LixeiraIcon} variant="tertiary"/>
                        <ButtonIcon icon={LapisIcon} variant="tertiary" onClick={handleEditTask}/>
                    </div>
                </>
            ) : (
                <>
                    <InputText className="flex-1"/>
                    <div className="flex gap-1">
                        <ButtonIcon icon={XIcon} variant="secondary" onClick={exitEditTask}/>
                        <ButtonIcon icon={CheckIcon} variant="primary"/>
                    </div>
                </>
            )} 
        </Card>
    );
}