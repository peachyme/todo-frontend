import { Box, CircularProgress, Typography, Divider } from '@mui/material';
import AddTask from './AddTask';
import TaskItem from './TaskItem';
import { useGetTasksQuery } from '../tasksApi';
import type { Task } from '../../../types';

const TaskList = () => {
  const { data: tasks, isLoading, isError } = useGetTasksQuery();

  if (isLoading)
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );

  if (isError)
    return (
      <Typography color="error" textAlign="center" mt={10}>
        Failed to load tasks 😔
      </Typography>
    );

  // sort: completed at bottom
  const sortedTasks = tasks
    ? [...tasks].sort((a, b) => (a.status === 'DONE' ? 1 : b.status === 'DONE' ? -1 : 0))
    : [];

  return (
    <Box
      sx={{
        backgroundColor: '#121212',
        color: '#fff',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pt: 6,
      }}
    >
      <Typography variant="h4" mb={3} color="#FFBDBD">
        My To Do List
      </Typography>

      <Box width="100%" maxWidth="500px" px={2}>
        {sortedTasks.map((task: Task) => (
          <TaskItem key={task.id} task={task} />
        ))}
        <Divider sx={{ my: 2, borderColor: '#FFBDBD' }} />
        <AddTask />
      </Box>
    </Box>
  );
};

export default TaskList;
