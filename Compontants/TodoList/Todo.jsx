import { useState } from 'react'
import './Todo.css'

let id = 5;
export default function Todo() {
    const [InputText,SetInputText] = useState("")
    const [TodoList,SetTodoList] = useState([
        {
            Id:1,
            Task:"Hello",
        },
        {
            Id:2,

            Task:"Hello",
        },
        {
            Id:3,

            Task:"Hello",
        },
        {
            Id:4,

            Task:"Hello",
        }
    ])
    let TodoListInHtml = TodoList.map((e,index)=>{
        return(<li key={e.Id}><h3>{index+1}</h3>{e.Task}<button onClick={()=>{HandlerRemover(e.Id)}}>Delete</button></li>)
    })
    function HandlerRemover(id){
        
        SetTodoList(TodoList.filter((e)=>{
            
         
            return e.Id !== id 
            

        }))
        
    }
        let HandlerAdder = ()=>{
           if(InputText.trim() !== ""){

               SetTodoList([...TodoList,{Task:InputText,Id:id}])

               id++
               SetInputText("")
           }
           else{alert("Please Dont Make Input Empty!!")}
        }
    

  return (
    <div>

        <section>
            <div className="top">
                <h1>ToDo List</h1>
                <div className="inside-top">
                    <input type="text"  value={InputText} onChange={(event)=>SetInputText(event.target.value)}/>
                    <button onClick={HandlerAdder}>Add</button>
                </div>
                <ul>
                    {TodoListInHtml}
                </ul>
            </div>
        </section>







    </div>
  )
}
