// import Todo from "./Todo";
// import Task from "./Task";
// import Book from "./Book";
import "./App.css";
import Sports from "./Sports";
import Users from "./Users";

function App() {

  const books = ['Physics', 'Chemistry', 'Biology', 'English']

  return (
    <>
      <h1>Get started</h1>

      {/* <Users></Users> */}
      <Sports></Sports>




      {/* {
        books.map(book => <Book name={book}></Book>)
      } */}
      
      {/* {
        books.map(book => <li>{book}</li>)
      } */}

      {/* <Person></Person>
      <Gadgets></Gadgets> */}
      {/* <button disabled></button> */}
      {/* <Student name="Ishtiak" gpa="3.50"></Student>
      <Student name="Abul Kalam" gpa="3.60"></Student> */}
      {/* <Student></Student> */}
      {/* <Developer language="JS" experiance="5 Years"></Developer>
      <Developer language="Python" experiance="15 Years"></Developer>
      <Todo task="Coding" time="10 am"></Todo>
      <Todo task="Learing"></Todo> */}
      {/* <Task name="Finish Module" isDone={false}></Task>
      <Task name="Finish Module" isDone={true}></Task> */}
    </>
  );
}


function Developer(props){
  return(
    <div className="student">
      <h3>Programming Language: {props.language}</h3>
      <p>Years of experiance: {props.experiance}</p>
    </div>
  )
}


function Student (props){
  // const studentStyle = {
  //   border: '2px solid red',
  //   borderRadius: '10px',
  //   margin: '5px'
  // }
  // console.log(props);
  return(
    <div style={{
      border: '2px solid orange',
      borderRadius: '15px',
      margin: '10px'
    }}>
      <h3>Student: {props.name}</h3>
      <h3>Grade: {props.gpa}</h3>
    </div>
  )
}


function Person(){
  return <p>Engr. Ishtiak Ahmad</p>
}

function Gadgets(){
  const price = 56;
  return(
    <>
    <p>Sum: {10+20}</p>
    <p>Price: {price}</p>
    <p>Summing: </p>
    </>
  )
}


export default App;
