interface TaskPropType{
    name: string,
    isDone: boolean
}


// export default function Task({name, isDone} : TaskPropType){
    // return isDone === true ? <li>Completed: {name}</li> : <li>Pending: {name}</li>
    // return isDone === true && <li>Complete: {name}</li>
    // if(isDone === true){
    //     return <li>Complete: {name}</li>
    // }else{
    //     return <li>Panding: {name}</li>
    // }
// }
// export default function Task({name, isDone} : TaskPropType){
//     if(isDone === true){
//         return <li>Complete: {name}</li>
//     }
//     return <li>Panding: {name}</li>
// }

export default function Task({name, isDone} : TaskPropType){
    let list;
    if(isDone === true){
        list = <li>Done: {name}</li>
    }else{
        list = <li>Not Done: {name}</li>
    }
    return list
}