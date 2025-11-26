import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Box,
  Typography,
} from '@mui/material'
import {
  Edit,
  Delete,
} from '@mui/icons-material'

const ProductTable = ({ products, onEdit, onDelete }) => {
  const handleEdit = (product) => {
    onEdit(product)
  }

  const handleDelete = (productId) => {
    onDelete(productId)
  }

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table sx={{ minWidth: 650 }} aria-label="products table">
        <TableHead>
          <TableRow sx={{ backgroundColor: 'primary.main' }}>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Name</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Price</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Category</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Stock</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.id}
              sx={{ 
                '&:last-child td, &:last-child th': { border: 0 },
                '&:hover': { backgroundColor: 'action.hover' }
              }}
            >
              <TableCell>
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {product.name}
                  </Typography>
                  {product.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {product.description}
                    </Typography>
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body1" fontWeight={600} color="primary">
                  ₹{product.price.toLocaleString()}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip label={product.category} variant="outlined" color="primary" size="small" />
              </TableCell>
              <TableCell>
                <Typography variant="body1">
                  {product.stock}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip
                  label={product.isActive ? 'Active' : 'Inactive'}
                  color={product.isActive ? 'success' : 'default'}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton
                    onClick={() => handleEdit(product)}
                    color="primary"
                    size="small"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDelete(product.id)}
                    color="error"
                    size="small"
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default ProductTable