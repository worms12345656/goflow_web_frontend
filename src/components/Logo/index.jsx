import PropTypes from "prop-types";
import { Link } from "react-router-dom";
// material-ui
import { ButtonBase } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
// project import
import Logo from "./Logo";
import config from "@/config";
import { activeItem } from "@/store/reducers/menu";
import "@/style/component/logo/index.css";
// ==============================|| MAIN LOGO ||============================== //

const LogoSection = ({ sx, to, width, height }) => {
  const { defaultId } = useSelector((state) => state.menu);
  const dispatch = useDispatch();
  return (
    <ButtonBase
      className="logo-button"
      disableRipple
      component={Link}
      onClick={() => dispatch(activeItem({ openItem: [defaultId] }))}
      to={!to ? config.defaultPath : to}
      sx={sx}
    >
      <Logo width={width} height={height} />
    </ButtonBase>
  );
};

export default LogoSection;
