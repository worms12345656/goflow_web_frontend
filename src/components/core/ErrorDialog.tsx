import { Error as ErrorIcon } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

const ErrorDialog = ({ open, onClose, message }: any) => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} sx={{ zIndex: theme.zIndex.drawer + 1000 }} fullWidth={true}>
      <DialogTitle sx={{ pb: 1, pr: 1 }} color="error">
        {t("Oops !! There is an error")}
        <IconButton sx={{ float: "right" }} aria-label="close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ display: "flex" }}>
        <ErrorIcon color="error" />
        <DialogContentText sx={{ paddingLeft: "15px" }}>{message}</DialogContentText>
      </DialogContent>

      <Divider></Divider>
      <DialogActions sx={{ justifyContent: "center" }}>
        <Button color="error" onClick={onClose}>
          {t("OK")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ErrorDialog;
