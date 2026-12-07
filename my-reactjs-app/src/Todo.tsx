// function Todo(props){
//     return <h1>I Love {props.task}</h1>
// }
// function Todo({task}){
//     return <h1>I Love {task}</h1>
// }


interface TodoPropType{
    task: string,
    time?: string
}

// function Todo (props: TodoPropType){
//     return <li>Work: {props.task} at {props.time}</li>
// }

// function Todo({task, time}: TodoPropType){
//     return <li>Task: {task} at {time}</li>
// }

function Todo({task, time}: {task: string, time: string}){
    return <li>Task: {task} at {time}</li>
}


export default Todo;

// const {name, age} = {name: "Ishtiak", age: "20"}