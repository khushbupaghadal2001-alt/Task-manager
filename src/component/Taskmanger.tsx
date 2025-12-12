import { useState } from "react";
import "./css/taskManger.css";
import AddTaskManager from "./Modal/AddTaskManager";
import { useDispatch, useSelector } from "react-redux";

const Taskmanger = () => {
    const [openModal, setOpenModal] = useState(false);
    const data = useSelector((state: any) => state.taskManager.taskManager);
    console.log("🚀 ~ Taskmanger ~ data:", data)
    const [editData, setEditData] = useState({});
    const dispatch = useDispatch();
    
    const handleUpdate = (item: any) => () => {
      setEditData(item);
      setOpenModal(true);
    }
    const handleDelete =(item: any) => () => {
      console.log(item);
      dispatch({type: "taskManager/deleteTask", payload: item});
    }
  return (
    <div className={`mainTask`}>
      <button className="addTask" onClick={() => setOpenModal(true)}>Add Task</button>

      <div>
        {data.length <= 0  ?  
        <div className="noData">No data found</div> 
        :
         <table border={1} cellPadding={10} width={100} cellSpacing={0} className="taskTable">
          <thead className="taskTableHead">
            <tr className="taskTableHead">
              <th>Id</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((item: any ,index: number) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.description}</td>
                  <td>{item.status}</td>
                  <td className="actionButton">
                    <button className="updateButton" onClick={handleUpdate(item)}>Update</button>
                    <button className="deleteButton" onClick={handleDelete(item)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>}
      </div>

      {
        openModal && <AddTaskManager openModal={openModal} setOpenModal={setOpenModal} editData={editData} setEditData={setEditData} />
      }
    </div>
  )
}

export default Taskmanger
