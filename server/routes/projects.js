import express from 'express';
import Project from '../models/Project.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all projects
router.get('/', async (req,res)=>{
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

// Create project (protected)
router.post('/', auth, async (req,res)=>{
  try {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
  } catch(err){
    res.status(400).json({ message: err.message });
  }
});

// Delete project (protected)
router.delete('/:id', auth, async (req,res)=>{
  try {
    const removed = await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted', removed });
  } catch(err){
    res.status(400).json({ message: err.message });
  }
});

export default router;
