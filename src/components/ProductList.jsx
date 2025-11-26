import React from 'react'
import { Box, Typography, Grid } from '@mui/material'
import ProductCard from './ProductCard'
import ProductTable from './ProductTable'

const ProductList = ({ products, view, onEdit, onDelete }) => {
  const handleEdit = (product) => {
    onEdit(product)
  }

  const handleDelete = (productId) => {
    onDelete(productId)
  }

  if (products.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No products found.
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      {view === 'card' ? (
        <Grid container spacing={3}>
          {products.map(product => (
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <ProductTable
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </Box>
  )
}

export default ProductList