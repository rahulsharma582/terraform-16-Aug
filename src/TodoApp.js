import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Checkbox,
  Container,
  Divider,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

const STORAGE_KEY = "taskflow.todos.v1";

function readTasks() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function TodoApp() {
  const [tasks, setTasks] = useState(readTasks);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((task) => !task.completed);
    if (filter === "completed") return tasks.filter((task) => task.completed);
    return tasks;
  }, [filter, tasks]);

  function addTask(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [
      { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, title, completed: false },
      ...current,
    ]);
    setDraft("");
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 7 } }}>
      <Stack spacing={3}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            color: "white",
            overflow: "hidden",
            position: "relative",
            background: "linear-gradient(120deg, #312e81 0%, #4f46e5 52%, #0891b2 100%)",
          }}
        >
          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <AutoAwesomeRoundedIcon />
              <Typography variant="overline" sx={{ letterSpacing: 2, fontWeight: 800 }}>
                TASKFLOW • PERSONAL PLANNER
              </Typography>
            </Stack>
            <Typography variant="h4" sx={{ maxWidth: 560, mb: 1 }}>
              Your day, under control.
            </Typography>
            <Typography sx={{ opacity: 0.88, maxWidth: 540 }}>
              Capture the next step, stay focused, and make steady progress.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 3 }} flexWrap="wrap" useFlexGap>
              <Chip label={`${activeCount} active`} sx={{ color: "white", bgcolor: "rgba(255,255,255,.16)" }} />
              <Chip label={`${completedCount} completed`} sx={{ color: "white", bgcolor: "rgba(255,255,255,.16)" }} />
            </Stack>
          </Box>
          <TaskAltRoundedIcon
            sx={{ position: "absolute", right: { xs: -12, md: 24 }, bottom: -28, fontSize: 180, opacity: 0.12 }}
          />
        </Paper>

        <Paper component="form" onSubmit={addTask} elevation={0} sx={{ p: { xs: 2, md: 3 }, border: "1px solid", borderColor: "divider" }}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>Add a task</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <TextField
              fullWidth
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="e.g. Review the deployment plan"
              inputProps={{ "aria-label": "Task title", maxLength: 140 }}
              size="medium"
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<AddRoundedIcon />}
              disabled={!draft.trim()}
              sx={{ minWidth: { sm: 150 }, px: 2.5 }}
            >
              Add task
            </Button>
          </Stack>
        </Paper>

        <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, border: "1px solid", borderColor: "divider" }}>
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "stretch", sm: "center" }} spacing={2}>
            <Box>
              <Typography variant="h6">Your tasks</Typography>
              <Typography variant="body2" color="text.secondary">
                {completedCount} of {tasks.length} completed
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {["all", "active", "completed"].map((value) => (
                <Button
                  key={value}
                  size="small"
                  variant={filter === value ? "contained" : "outlined"}
                  onClick={() => setFilter(value)}
                  aria-pressed={filter === value}
                >
                  {value[0].toUpperCase() + value.slice(1)}
                </Button>
              ))}
            </Stack>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ height: 8, borderRadius: 10, my: 2.5, bgcolor: "action.hover" }}
          />

          <Divider />
          <Stack spacing={1.25} sx={{ pt: 2 }}>
            {visibleTasks.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 5 }}>
                <TaskAltRoundedIcon color="disabled" sx={{ fontSize: 42, mb: 1 }} />
                <Typography fontWeight={700}>
                  {tasks.length === 0 ? "Nothing on your list yet" : "No tasks in this view"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {tasks.length === 0 ? "Add one small task to get started." : "Choose another filter to see your tasks."}
                </Typography>
              </Box>
            ) : (
              visibleTasks.map((task) => (
                <Stack
                  key={task.id}
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{ p: 1, borderRadius: 2, bgcolor: "background.default" }}
                >
                  <Checkbox
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    inputProps={{ "aria-label": `Mark ${task.title} ${task.completed ? "active" : "completed"}` }}
                  />
                  <Typography
                    sx={{ flex: 1, wordBreak: "break-word" }}
                    color={task.completed ? "text.secondary" : "text.primary"}
                    style={{ textDecoration: task.completed ? "line-through" : "none" }}
                  >
                    {task.title}
                  </Typography>
                  {task.completed && <Chip size="small" color="success" label="Done" />}
                  <Tooltip title="Delete task">
                    <IconButton aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task.id)} size="small">
                      <DeleteOutlineRoundedIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              ))
            )}
          </Stack>

          {completedCount > 0 && (
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
              <Button color="inherit" size="small" onClick={clearCompleted}>
                Clear completed
              </Button>
            </Box>
          )}
        </Paper>

        <Typography variant="caption" color="text.secondary" textAlign="center">
          Your tasks are saved in this browser on this device.
        </Typography>
      </Stack>
    </Container>
  );
}
