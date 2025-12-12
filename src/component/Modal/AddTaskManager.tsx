import { useEffect } from "react";
import "./css/addtaskManager.css";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

type Props = {
    openModal: boolean;
    setOpenModal: (openModal: boolean) => void;
    editData: any,
    setEditData: any
}

const taskSchema = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 characters long" }),
  description: z.string().optional(),
  status: z.enum(["Todo", "In Progress", "Done"]),
})
type TaskFormData = z.infer<typeof taskSchema>;
const AddTaskManager = (props: Props) => {
  const dispatch= useDispatch();
  const { register, handleSubmit, reset, formState: { errors }} = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "Todo"
    }
  });
  console.log("🚀 ~ AddTaskManager ~ errors:", errors)

 useEffect(() => {
    if (props.editData?.id) {
      reset({
        title: props.editData.title,
        description: props.editData.description,
        status: props.editData.status
      });
    }
  }, [props.editData, reset]);
  
  const onSubmit = (data: TaskFormData) => {
    if(props.editData.id){
      console.log("editData")
      dispatch({
        type: "taskManager/editTask",
        payload: {
          id: props.editData.id,
          ...data
        }
      });
    }
    else{
      dispatch({
        type: "taskManager/addTask",
        id: uuidv4(),
        payload: data
      });
    }
    reset();
    props.setOpenModal(false);
};
  return (
    <div className="mainContainer modal-overlay">
      <div className="modal-contant">
        <div className="modalHader">
          <h3 className="heading">Add Task</h3>
          <button className="closeModal" onClick={() => props.setOpenModal(false)}>X</button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modalContant">
          <div className="inputField">
            <label htmlFor="title" className="labelText titleField">Title <div className="fieldMandatory">*</div></label>
            <div className="fieldType">
              <input type="title" placeholder="Enter Title name" className="inputText" {...register("title")} />
              {errors?.title && <p className="errorMassage">{errors.title?.message}</p>}
            </div>
          </div>
          <div className="inputField">
            <label htmlFor="description" className="labelText">Description</label>
           <div className="fieldType">
             <textarea id="description" cols={10} rows={5} placeholder="Enter Description" {...register("description")} className="inputText"/>
             {errors?.description && <p className="errorMassage">{errors.description?.message}</p>}
           </div>
          </div>
          <div className="inputField">
            <label htmlFor="status" className="labelText">Status</label>
            <div className="fieldType">
              <select id="status" className="inputText" {...register("status")}>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            {errors?.status && <p className="errorMassage">{errors?.status?.message }</p>}
            </div>
          </div>
        </div>
          <div className="modal-footer">
            <button className="submitButton">Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTaskManager
