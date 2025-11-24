import { InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search';

const SearchInput = () => {
    return (
        <TextField
        placeholder='Search products'
        sx={{
            mb: 0
        }}
            InputProps={{
                startAdornment: (
                    <InputAdornment>
                        <SearchIcon sx={{ mr: 1 }} />
                    </InputAdornment>
                )
            }}
        />
    )
}

export default SearchInput