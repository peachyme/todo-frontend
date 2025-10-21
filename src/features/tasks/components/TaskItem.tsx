import { useState } from 'react';
import {
  Box,
  IconButton,
  TextField,
  Typography,
  Checkbox,
  Fade,
} from '@mui/material';
import { Edit, Delete, Save } from '@mui/icons-material';
import type { Task } from '../../../types';
import { useDeleteTaskMutation, useUpdateTaskMutation } from '../tasksApi';

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDesc, setEditedDesc] = useState(task.description || '');
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const handleToggleDone = async () => {
    await updateTask({ id: task.id, status: task.status === 'DONE' ? 'TO_DO' : 'DONE' });
  };

  const handleDelete = async () => {
    await deleteTask(task.id);
  };

  const handleSave = async () => {
    await updateTask({ id: task.id, title: editedTitle, description: editedDesc });
    setIsEditing(false);
  };

  return (
    <Fade in timeout={500}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          backgroundColor: '#1e1e1e',
          p: 2,
          borderRadius: 2,
          mb: 2,
          border: task.status === 'DONE' ? '1px solid #FFBDBD' : '1px solid #333',
        }}
      >
        <Box display="flex" alignItems="center" flex={1}>
          <Checkbox
            checked={task.status === 'DONE'}
            onChange={handleToggleDone}
            sx={{ color: '#FFBDBD' }}
          />

          <Box flex={1}>
            {isEditing ? (
              <>
                <TextField
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  fullWidth
                  variant="standard"
                  sx={{
                    input: { color: '#fff' },
                  }}
                />
                <TextField
                  value={editedDesc}
                  onChange={(e) => setEditedDesc(e.target.value)}
                  fullWidth
                  variant="standard"
                  sx={{
                    input: { color: '#ccc' },
                  }}
                />
              </>
            ) : (
              <>
                <Typography
                  variant="h6"
                  sx={{
                    textDecoration:
                      task.status === 'DONE' ? 'line-through' : 'none',
                    color: task.status === 'DONE' ? '#777' : '#fff',
                  }}
                >
                  {task.title}
                </Typography>
                {task.description && (
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#aaa',
                      textDecoration:
                        task.status === 'DONE' ? 'line-through' : 'none',
                    }}
                  >
                    {task.description}
                  </Typography>
                )}
              </>
            )}
          </Box>
        </Box>

        {isEditing ? (
          <IconButton onClick={handleSave} sx={{ color: '#FFBDBD' }}>
            <Save />
          </IconButton>
        ) : (
          <IconButton onClick={() => setIsEditing(true)} sx={{ color: '#FFBDBD' }}>
            <Edit />
          </IconButton>
        )}
        <IconButton onClick={handleDelete} sx={{ color: '#FFBDBD' }}>
          <Delete />
        </IconButton>
      </Box>
    </Fade>
  );
};

export default TaskItem;
