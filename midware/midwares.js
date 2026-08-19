const todolist = require("../model/todoSchema");

// error handling 
const errorHandler = (err) => {
  const errors = {};
  if (err.message.includes("todolist validation failed")) {
    Object.values(err.errors).forEach(({ properties }) => {
      errors[properties.path] =
        properties.message.split("`")[1] + " is Required";
    });
  }

  return errors;
};

// getting all task from th data base 
const getAllTasks = (req, res)=>{
  const userid = req.user.id;
  
    todolist.find({owner:userid})
    .then((list)=>{
        res.render("todolist", {
            result:list,
        })
    }).catch(err=>{
        console.log(err)
    })
}

// creating a new record
const createNewTask =(req,res)=>{
    var  records = req.body;
    const owner = req.user.id;
    var mainrecords  ={...records,owner}
    console.log(mainrecords);

    const newRecord = new todolist(mainrecords);
    newRecord
      .save()
      .then(() => {
        res.status(201).json({ sent: true, message: "List Created" });
      })
      .catch((err) => {
        res.status(400).json({ sent: false, message: errorHandler(err) });
      });

}

// getting all
const allRecords = (req,res)=>{
  const userid = req.user.id
     todolist
        .find({owner:userid})
        .then((resp) => {
            const notcomplete = resp.filter((e) => e.isComplated !== true).length;
            const complete = resp.filter((e) => e.isComplated === true).length;
            const total = resp.length
            
            res.status(200).json({ sent: true, message:{total,notcomplete,complete, resp} });
        })
        .catch((err) => {
          console.log(err);
        });
}


// deleting single tasks
const deleteTasks = async (req,res)=>{
      const id = req.params.id;
      try {
        const del = await todolist.findByIdAndDelete(id);
        if (del === null) {
          return res
            .status(401)
            .json({ sent: false, message: "Task not found" });
        }
        res.status(200).json({ sent: true, message: "Task Deleted" });
      } catch (err) {
        console.error(err);
      }

}

// setiing the complate and not complete task
const updateCompleteTasks = async (req, res) => {
      const id = req.params.id;
      try {
        const request = await todolist.findById(id);
        if (!request) {
          return res.status(404).json({ sent: false, message: "No Tasks" });
        }
        request.isComplated = !request.isComplated;

        await request.save();
        return res.status(200).json({ sent: true, message: "Updated " });
        console.log(request);
      } catch (err) {
        console.log(err);
      }
    
}


module.exports = {
  getAllTasks,
  createNewTask,
  allRecords,
  deleteTasks,
  updateCompleteTasks,
};
