import { Box, Button, Stack, Typography } from '@mui/material'
import styles from '../../styles/admin/ProductManager.module.css'
import SearchInput from '../../components/SearchInput'

const ProductManager = () => {
  return (
    <Box
      className={styles.mainBox}
      sx={(theme) => ({
        backgroundColor: theme.palette.background.paper
      })}
    >
      <Stack direction='row' alignItems='center' className={styles.actions}>
        <Typography className={styles.boxTitle} sx={(theme) => ({
          color: theme.palette.text.primary
        })}>Products</Typography>
        <Button>Add product</Button>
        <SearchInput />
      </Stack>
    </Box>
  )
}

export default ProductManager