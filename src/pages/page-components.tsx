import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import Container from "../components/container";
import Icon from "../components/icon";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";
import Text from "../components/text"
import LixeiraIcon from '../assets/icons/lixeira.svg?react'
import CheckIcon from '../assets/icons/check.svg?react'
import LapisIcon from '../assets/icons/lapis.svg?react'
import MaisIcon from '../assets/icons/mais.svg?react'
import SpinnerIcon from '../assets/icons/spinner.svg?react'
import XIcon from '../assets/icons/x.svg?react'

 
 export default function PageComponents() {
    return (
        <Container>
            <div className="grid gap-10">
                <div className="flex flex-col gap-1">
                <Text variant="body-sm-bold" className="text-pink-dark">
                    Adson
                </Text>
                <Text className="text-green-base">
                    Mozart
                </Text>
                <Text variant="body-md-bold">
                    Santos
                </Text>
                <Text>
                    Paixão
                </Text>
                </div>
                
                <div className="flex gap-1">
                <Icon svg={LixeiraIcon} className="fill-green-base"/>
                <Icon svg={CheckIcon} />
                <Icon svg={LapisIcon} />
                <Icon svg={MaisIcon} />
                <Icon svg={SpinnerIcon} animate/>
                <Icon svg={XIcon} />
                </div>

                <div className="flex gap-1">
                <Badge variant="secondary">5</Badge>
                <Badge variant="primary">2 de 5</Badge>
                <Badge loading>5</Badge>
                </div>

                <div>
                <Button icon={MaisIcon}>Nova Tarefa</Button>
                <Button icon={MaisIcon} handling>Criando...</Button>
                </div>

                <div className="flex gap-1">
                <ButtonIcon icon={LixeiraIcon} variant="primary"/>
                <ButtonIcon icon={LixeiraIcon} variant="secondary"/>
                <ButtonIcon icon={LixeiraIcon} variant="tertiary"/>
                <ButtonIcon icon={LixeiraIcon} loading/>
                <ButtonIcon icon={LixeiraIcon} handling/>
                </div>

                <div>
                <InputText/>
                </div>
                
                <div>
                <InputCheckbox/>

                <InputCheckbox loading/>
                </div>

                <div>
                <Card size="md">Adson Mozart</Card>
                </div>

                <div className="space-y-2">
                <Skeleton className="h-6"/>
                <Skeleton className="h-6"/>
                <Skeleton className="w-96 h-6"/>
                </div>
            </div>
        </Container>
    );
}