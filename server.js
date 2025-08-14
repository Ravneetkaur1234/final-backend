const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

// ----------------------
// Middleware
// ----------------------
// Enable CORS for all origins (so anyone can use your app)
const allowedOrigins = [
    'https://final-frontend-w2yu.onrender.com',
    'http://localhost:3000'
];

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

// ----------------------
// MongoDB Connection
// ----------------------
mongoose.connect(
  'mongodb+srv://user1:1234@cluster0.wlrffzr.mongodb.net/Activity',
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(port, () => {
        console.log(`Task API Server is running on port ${port}`);
    });
})
.catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

// ----------------------
// Task Schema & Model
// ----------------------
const taskSchema = new mongoose.Schema({
    activity: { type: String, required: true }
});

const Task = mongoose.model('Task', taskSchema);

// ----------------------
// Routes
// ----------------------
const router = express.Router();
app.use('/api/tasks', router);

// Get all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// Add a task
router.post('/add', async (req, res) => {
    try {
        const { activity } = req.body;
        const newTask = new Task({ activity });
        await newTask.save();
        res.json('Task added!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// Get task by ID
router.get('/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        res.json(task);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// Update task by ID
router.put('/update/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json('Error: Task not found');

        task.activity = req.body.activity;
        await task.save();
        res.json('Task updated!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// Delete task by ID
router.delete('/delete/:id', async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) return res.status(404).json('Error: Task not found');
        res.json('Task deleted.');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});
