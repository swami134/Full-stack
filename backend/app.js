const express = require('express');
const axios = require('axios');
const cors = require('cors')

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json())


app.get("/tasks", async (req, res) => {
  try {
    const response = await axios.get(
      'http://training.local:8004/api/resource/Training Task?fields=["*"]',
      {
        headers: {
          "Authorization": "Token 9d85af21eaca10a:ccb277adb5ff826"
        },
      }
    );

    res.json(response.data.data);
  } catch (err) {
    console.error(err.response?.data || err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

app.post('/add', async (req, res) => {

    const addFrappe = async () => {
        try {
            const res = await axios.post('http://training.local:8004/api/resource/Training Task', {
                task_name: req.body.task,
                description: 'Dummy Description'
            }, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Token 9d85af21eaca10a:ccb277adb5ff826"
                }
            })
            return res.data
        }
        catch (err) {
            console.log('Frappe Error', err)
        }
    }
    const response = await addFrappe()
    res.json(response.data)
})

app.delete('/delete/:id', async (req, res) =>{
    const id = req.params.id;
    console.log('Deleting', id)
    try{
        const response = await axios.delete(`http://training.local:8004/api/resource/Training Task/${id}`,{
            headers:{ 
                "Authorization": "Token 9d85af21eaca10a:ccb277adb5ff826"
            }
        })
        res.json(response.data)
    }
    catch(err){
        console.log(err)
    }
})

app.listen(5000, () => console.log('Server running at 5000'))