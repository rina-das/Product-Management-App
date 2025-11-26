import React from 'react'
import {
  Box,
  TextField,
  Button,
  ButtonGroup,
  InputAdornment,
} from '@mui/material'
import {
  ViewModule,
  ViewList,
  Add,
  Search,
} from '@mui/icons-material'

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  currentView, 
  onViewChange, 
  onAddProduct 
}) => {
  const handleSearchInputChange = (e) => {
    onSearchChange(e.target.value)
  }

  const handleCardView = () => {
    onViewChange('card')
  }

  const handleListView = () => {
    onViewChange('list')
  }

  return (
    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
      <TextField
        placeholder="Search products by name..."
        value={searchTerm}
        onChange={handleSearchInputChange}
        sx={{ flexGrow: 1, minWidth: 300 }}
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search color="action" />
            </InputAdornment>
          ),
        }}
      />
      
      <ButtonGroup variant="outlined" aria-label="View toggle">
        <Button
          variant={currentView === 'card' ? 'contained' : 'outlined'}
          onClick={handleCardView}
          startIcon={<ViewModule />}
        >
          Card
        </Button>
        <Button
          variant={currentView === 'list' ? 'contained' : 'outlined'}
          onClick={handleListView}
          startIcon={<ViewList />}
        >
          List
        </Button>
      </ButtonGroup>

      <Button
        variant="contained"
        color="primary"
        startIcon={<Add />}
        onClick={onAddProduct}
        sx={{ minWidth: 140 }}
      >
        Add Product
      </Button>
    </Box>
  )
}

export default SearchBar