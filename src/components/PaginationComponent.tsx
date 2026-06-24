
import { Container, Pagination, Stack } from '@mui/material';
// import { colors } from '../styles/theme';

interface PaginationInterface{
  totalPage: number
  nowPageNumber: number
  handlePageFunc: (targetPage: number) => void
}

const PaginationComponent = ({totalPage, nowPageNumber, handlePageFunc}: PaginationInterface) => {

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    console.log(event)
    handlePageFunc(value);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Stack spacing={2} sx={{ 
        mt: 3, 
        alignItems: "center",
        '& .MuiPagination-ul': {
          justifyContent: 'center',
        },
        '& .MuiButtonBase-root': {
          color: "#1E293B",
          fontWeight: 600,
          transition: 'all 0.3s ease',
          
          '&:hover': {
            backgroundColor: '#D4AF37' + '20',
            color: "#D4AF37",
          },
        },
        '& .Mui-selected': {
          backgroundColor: "#D4AF37" + ' !important',
          color: '#0F172A' + ' !important',
          fontWeight: 700,
          
          '&:hover': {
            backgroundColor: '#D4AF37' + ' !important',
          },
        },
      }}>
        <Pagination
          count={totalPage}
          page={nowPageNumber}
          onChange={handlePageChange}
          shape="rounded"
          sx={{
            '& .MuiPaginationItem-root': {
              borderColor: '#334155',
            },
          }}
        />
      </Stack>
    </Container>
  );
}

export default PaginationComponent