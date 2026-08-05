import TextField from "@mui/material/TextField";

type Props = {
  name: string;
  type: string;
  label: string;
  error?: boolean;
  helperText?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
};
const CustomizedInput = (props: Props) => {
  return (
    <TextField
      margin="normal"
      fullWidth
      sx={{ width: "100%" }}
      InputLabelProps={{ style: { color: "white" } }}
      name={props.name}
      label={props.label}
      type={props.type}
      error={props.error}
      helperText={props.helperText}
      onChange={props.onChange}
      InputProps={{
        style: {
          borderRadius: "8px",
          fontSize: 20,
          color: "white",
        },
      }}
    />
  );
};

export default CustomizedInput;
