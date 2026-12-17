import { useDispatch } from 'react-redux'
import { useAppSelector } from '../store/hooks'
import {
  selectFilteredSorted,
  selectPaginated,
  selectPagination,
  selectSort,
  selectVisibleColumns,
  selectSelectedIds,
  selectTotals,
  selectFilters,
} from '../store/selectors/materialsSelectors'
import {
  setSort,
  setFilter,
  resetFilters,
  setPage,
  setPageSize,
  toggleColumn,
  toggleSelect,
  selectAll,
  clearSelection,
} from '../store/slices/materialsSlice'

import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TablePagination from '@mui/material/TablePagination'
import Checkbox from '@mui/material/Checkbox'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import FormControlLabel from '@mui/material/FormControlLabel'
import TableSortLabel from '@mui/material/TableSortLabel'

const ALL_COLUMNS = [
  { key: 'id', label: 'Id' },
  { key: 'title', label: 'Название' },
  { key: 'subject', label: 'Дисциплина' },
  { key: 'author', label: 'Автор' },
  { key: 'type', label: 'Тип' },
  { key: 'year', label: 'Год' },
]

const typeColor = (type) => {
  switch (type) {
    case 'Учебник': return 'primary'
    case 'Методичка': return 'success'
    case 'Презентация': return 'warning'
    case 'Лабораторная': return 'secondary'
    default: return 'default'
  }
}

function MaterialTable({ onDeleteMaterial, onDeleteSelected }) {
  const dispatch = useDispatch()

  const sort = useAppSelector(selectSort)
  const filters = useAppSelector(selectFilters)
  const pagination = useAppSelector(selectPagination)
  const visibleColumns = useAppSelector(selectVisibleColumns)
  const selectedIds = useAppSelector(selectSelectedIds)
  const filtered = useAppSelector(selectFilteredSorted)
  const pageItems = useAppSelector(selectPaginated)
  const totals = useAppSelector(selectTotals)

  const totalPages = Math.max(1, Math.ceil(filtered.length / pagination.pageSize))

  function handleSort(field) {
    const direction = sort.field === field && sort.direction === 'asc' ? 'desc' : 'asc'
    dispatch(setSort({ field, direction }))
  }

  function handleSelectAll(e) {
    if (e.target.checked) dispatch(selectAll(pageItems.map((m) => m.id)))
    else dispatch(clearSelection())
  }

  const allOnPageSelected = pageItems.length > 0 && pageItems.every((m) => selectedIds.includes(m.id))
  const someSelected = selectedIds.length > 0

  return (
    <Card elevation={2}>
      <CardContent sx={{ p: 2 }}>
        {/* Фильтры */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
          <TextField size="small" label="Название" value={filters.title}
            onChange={(e) => dispatch(setFilter({ title: e.target.value }))} />
          <TextField size="small" label="Дисциплина" value={filters.subject}
            onChange={(e) => dispatch(setFilter({ subject: e.target.value }))} />
          <TextField size="small" label="Автор" value={filters.author}
            onChange={(e) => dispatch(setFilter({ author: e.target.value }))} />
          <TextField size="small" label="Год" value={filters.year}
            onChange={(e) => dispatch(setFilter({ year: e.target.value }))} />
          <Button variant="outlined" onClick={() => dispatch(resetFilters())}>Сбросить</Button>
        </Box>

        {/* Колонки */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          {ALL_COLUMNS.map((c) => (
            <FormControlLabel
              key={c.key}
              control={<Checkbox size="small" checked={visibleColumns.includes(c.key)}
                onChange={() => dispatch(toggleColumn(c.key))} />}
              label={c.label}
            />
          ))}
        </Box>

        {someSelected && (
          <Box sx={{ mb: 2 }}>
            <Button color="error" variant="contained" size="small"
              onClick={() => onDeleteSelected(selectedIds)}>
              Удалить выбранные ({selectedIds.length})
            </Button>
          </Box>
        )}

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={allOnPageSelected}
                    indeterminate={someSelected && !allOnPageSelected}
                    onChange={handleSelectAll}
                  />
                </TableCell>
                {ALL_COLUMNS.filter((c) => visibleColumns.includes(c.key)).map((c) => (
                  <TableCell key={c.key}>
                    <TableSortLabel
                      active={sort.field === c.key}
                      direction={sort.field === c.key ? sort.direction : 'asc'}
                      onClick={() => handleSort(c.key)}
                    >
                      {c.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell>Действие</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {pageItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={visibleColumns.length + 2} align="center">
                    Пока нет ни одного материала
                  </TableCell>
                </TableRow>
              ) : (
                pageItems.map((m) => (
                  <TableRow key={m.id} hover selected={selectedIds.includes(m.id)}>
                    <TableCell padding="checkbox">
                      <Checkbox checked={selectedIds.includes(m.id)}
                        onChange={() => dispatch(toggleSelect(m.id))} />
                    </TableCell>
                    {visibleColumns.includes('id') && <TableCell>{m.id}</TableCell>}
                    {visibleColumns.includes('title') && <TableCell>{m.title}</TableCell>}
                    {visibleColumns.includes('subject') && <TableCell>{m.subject}</TableCell>}
                    {visibleColumns.includes('author') && <TableCell>{m.author}</TableCell>}
                    {visibleColumns.includes('type') && (
                      <TableCell>
                        <Chip label={m.type} color={typeColor(m.type)} size="small" />
                      </TableCell>
                    )}
                    {visibleColumns.includes('year') && <TableCell>{m.year}</TableCell>}
                    <TableCell>
                      <Button size="small" color="error" variant="outlined"
                        onClick={() => onDeleteMaterial(m.id)}>
                        Удалить
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>

            <TableFooter>
              <TableRow>
                <TableCell colSpan={visibleColumns.length + 1} align="right">
                  <strong>Итого записей:</strong>
                </TableCell>
                <TableCell colSpan={2}>
                  <strong>{totals.count}</strong> (сумма годов: {totals.totalYear})
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>

        {/* Пагинация */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mt: 2, gap: 2 }}>
          <TextField
            select
            size="small"
            label="На странице"
            value={pagination.pageSize}
            onChange={(e) => dispatch(setPageSize(Number(e.target.value)))}
            SelectProps={{ native: true }}
          >
            {[5, 10, 20].map((n) => <option key={n} value={n}>{n}</option>)}
          </TextField>
          <Button disabled={pagination.page <= 1}
            onClick={() => dispatch(setPage(pagination.page - 1))}>Назад</Button>
          <Box>Страница {pagination.page} из {totalPages}</Box>
          <Button disabled={pagination.page >= totalPages}
            onClick={() => dispatch(setPage(pagination.page + 1))}>Вперёд</Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default MaterialTable