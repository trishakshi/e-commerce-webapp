import { IMaskInput } from "react-imask";
import { TextField } from "@mui/material";

const PhoneTextfield = ({ onChange, value }) => {
    return (
        <TextField
            label="Phone Number"
            fullWidth
            name="phone"
            onChange={onChange}
            value={value}
            InputProps={{
                inputComponent: IMaskInput,
                inputProps: {
                    mask: "+91 00000-00000"
                },
            }}
        />
    );
};

export default PhoneTextfield;
