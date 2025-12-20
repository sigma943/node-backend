import { Router } from "express";

const router = Router();
    
router.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from API" });
});

router.get("/api/movie/:id", (req, res) => {
  const id = req.params.id;
  console.log(req.query);
  res.json({ message: "Hello, from our API", id });
});

router.post('/api/movie', (req, res) => {
    const user = req.body;
    const result = {message: "User created"};
    res.status(201).json({...user, ...result});
});

export default router;