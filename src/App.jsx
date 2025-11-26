import React, { useState, useEffect } from 'react'
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Grid,
  Snackbar,
  Alert,
  Paper,
} from '@mui/material'
import ProductList from './components/ProductList'
import SearchBar from './components/SearchBar'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [currentView, setCurrentView] = useState('card')
  const [editingProduct, setEditingProduct] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [productsPerPage, setProductsPerPage] = useState(8)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    fetch('/products.json')
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        setFilteredProducts(data)
      })
      .catch(error => {
        console.error('Error loading products:', error)
        showSnackbar('Error loading products', 'error')
      })
  }, [])

  // Search functionality with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim() === '') {
        setFilteredProducts(products)
      } else {
        const filtered = products.filter(product =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
        )
        setFilteredProducts(filtered)
      }
      setCurrentPage(1)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm, products])

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Math.max(...products.map(p => p.id), 0) + 1,
      createdAt: new Date().toISOString(),
      isActive: true,
      tags: []
    }
    const updatedProducts = [...products, newProduct]
    setProducts(updatedProducts)
    setFilteredProducts(updatedProducts)
    setShowForm(false)
    showSnackbar('Product added successfully!')
  }

  const updateProduct = (updatedProduct) => {
    const updatedProducts = products.map(product => 
      product.id === updatedProduct.id ? updatedProduct : product
    )
    setProducts(updatedProducts)
    setFilteredProducts(updatedProducts)
    setEditingProduct(null)
    setShowForm(false)
    showSnackbar('Product updated successfully!')
  }

  const deleteProduct = (productId) => {
    const updatedProducts = products.filter(product => product.id !== productId)
    setProducts(updatedProducts)
    setFilteredProducts(updatedProducts)
    showSnackbar('Product deleted successfully!')
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleAddProduct = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false })
  }

  // Callback handlers for child components
  const handleSearchChange = (searchValue) => {
    setSearchTerm(searchValue)
  }

  const handleViewChange = (view) => {
    setCurrentView(view)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <Typography variant="h4" component="h1" sx={{ flexGrow: 1, fontWeight: 300 }}>
            Product Management System
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
          <SearchBar 
            searchTerm={searchTerm} 
            onSearchChange={handleSearchChange}
            currentView={currentView}
            onViewChange={handleViewChange}
            onAddProduct={handleAddProduct}
          />
        </Paper>

        <ProductForm
          product={editingProduct}
          open={showForm}
          onSave={editingProduct ? updateProduct : addProduct}
          onCancel={handleCloseForm}
        />

        <ProductList
          products={currentProducts}
          view={currentView}
          onEdit={handleEdit}
          onDelete={deleteProduct}
        />

        {filteredProducts.length > productsPerPage && (
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </Box>
        )}

        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Showing {currentProducts.length} of {filteredProducts.length} products
          </Typography>
        </Box>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default App