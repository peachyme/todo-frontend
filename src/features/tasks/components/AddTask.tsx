import { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { useAddTaskMutation } from "../tasksApi";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [createTask] = useAddTaskMutation();

  const handleAdd = async () => {
    if (!title.trim()) return;
    await createTask({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      <TextField
        variant="outlined"
        placeholder="New task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        sx={{
          backgroundColor: "#1e1e1e",
          input: { color: "#fff" },
        }}
      />
      <TextField
        variant="outlined"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        sx={{
          backgroundColor: "#1e1e1e",
          input: { color: "#ccc" },
        }}
      />
      <Button
        variant="contained"
        onClick={handleAdd}
      >
        Add Task
      </Button>
    </Box>
  );
};

export default AddTask;
