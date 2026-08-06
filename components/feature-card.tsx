import { Card, CardHeader ,CardContent,CardTitle} from "./ui/card";

export default function Feature({Icon, title, description}:{
    Icon: React.ComponentType<{className?:string}>
    title:string
    description:string
}){
    return(
        <Card className="bg-background border shadow-sm ring-1 ring-foreground/5">
            <CardHeader>
                <Icon className="text-primary mb-2"/>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    )
}