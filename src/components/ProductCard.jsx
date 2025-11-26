import React from 'react'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  Divider,
} from '@mui/material'
import {
  Edit,
  Delete,
  Inventory,
  Category,
} from '@mui/icons-material'

const ProductCard = ({ product, onEdit, onDelete }) => {
  const handleEdit = () => {
    onEdit(product)
  }

  const handleDelete = () => {
    onDelete(product.id)
  }

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        }
      }}
      elevation={2}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
            {product.name}
          </Typography>
          <Chip
            label={product.isActive ? 'Active' : 'Inactive'}
            color={product.isActive ? 'success' : 'default'}
            size="small"
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
            ₹{product.price.toLocaleString()}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Category fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {product.category}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Inventory fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            Stock: {product.stock}
          </Typography>
        </Box>

        {product.description && (
          <Typography variant="body2" color="text.primary" sx={{ mb: 2 }}>
            {product.description}
          </Typography>
        )}

        {product.tags && product.tags.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {product.tags.map(tag => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                variant="outlined"
                color="primary"
              />
            ))}
          </Box>
        )}
      </CardContent>

      <Divider />

      <CardActions sx={{ p: 2, gap: 1 }}>
        <Button
          startIcon={<Edit />}
          onClick={handleEdit}
          variant="outlined"
          color="primary"
          size="small"
          fullWidth
        >
          Edit
        </Button>
        <Button
          startIcon={<Delete />}
          onClick={handleDelete}
          variant="outlined"
          color="error"
          size="small"
          fullWidth
        >
          Delete
        </Button>
      </CardActions>
    </Card>
  )
}

export default ProductCard