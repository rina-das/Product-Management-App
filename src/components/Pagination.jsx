import React from 'react'
import { Pagination as MuiPagination, Box } from '@mui/material'

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePageChange = (event, page) => {
    onPageChange(page)
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        showFirstButton
        showLastButton
        sx={{
          '& .MuiPaginationItem-root': {
            fontWeight: 600,
          }
        }}
      />
    </Box>
  )
}

export default Pagination