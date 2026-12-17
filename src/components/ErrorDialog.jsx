import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogContentText from '@mui/material/DialogContentText'
import Button from '@mui/material/Button'

function ErrorDialog({ open, title = 'Ошибка валидации', errors = [], onClose }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        {errors.map((msg, i) => (
          <DialogContentText key={i} color="error">
            • {msg}
          </DialogContentText>
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">Понятно</Button>
      </DialogActions>
    </Dialog>
  )
}

export default ErrorDialog